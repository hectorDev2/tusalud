-- Correcciones previas a la entrega.

-- 1. start_consultation: 20260921 volvió a quitar el control de identidad.
--    El advisory lock evita gastar dos veces el mismo token en llamadas simultáneas.
--    Solo asigna médicos con actividad en los últimos 15 min (no depende del cron).
create or replace function public.start_consultation(
  p_patient_id uuid,
  p_reason text,
  p_severity text default 'low',
  p_intake jsonb default '{}'
)
returns uuid
language plpgsql
security definer
set search_path = 'public'
as $$
declare
  v_balance int;
  v_doctor_id uuid;
  v_consultation_id uuid;
begin
  if auth.uid() is null or auth.uid() is distinct from p_patient_id
     or public.current_profile_role() is distinct from 'patient'::public.user_role then
    raise exception 'START_CONSULTATION_FORBIDDEN' using errcode = '42501';
  end if;

  perform pg_advisory_xact_lock(hashtext(p_patient_id::text));

  select coalesce(sum(case when type = 'credit' then amount else -amount end), 0)::int
  into v_balance
  from public.token_transactions
  where user_id = p_patient_id;

  if v_balance < 1 then
    raise exception 'SIN_TOKENS' using errcode = 'P0001';
  end if;

  select id into v_doctor_id
  from public.profiles
  where role = 'doctor' and available = true
    and last_ui_activity_at > now() - interval '15 minutes'
  order by random()
  limit 1;

  insert into public.consultations (
    patient_id, doctor_id, assigned_doctor_id, type, status,
    reason, severity, intake, assigned_at
  ) values (
    p_patient_id, v_doctor_id, v_doctor_id, 'Consulta General',
    case when v_doctor_id is not null then 'assigned'::public.consultation_status
         else 'pending'::public.consultation_status end,
    p_reason, p_severity::public.consultation_severity, p_intake,
    case when v_doctor_id is not null then now() end
  )
  returning id into v_consultation_id;

  insert into public.token_transactions (user_id, type, amount, description, detail, reference_id)
  values (p_patient_id, 'debit', 1, 'Consulta iniciada', p_reason, v_consultation_id);

  return v_consultation_id;
end;
$$;

-- 2. Las políticas que consultaban profiles desde profiles provocan
--    "infinite recursion detected". Se usa current_profile_role().
drop policy if exists "Doctors and admins can view all profiles" on public.profiles;
drop policy if exists "Admins can view all profiles" on public.profiles;
create policy "Admins can view all profiles" on public.profiles
  for select to authenticated
  using (public.current_profile_role() = 'admin'::public.user_role);

-- Cada parte ve a la otra solo si comparten una consulta.
drop policy if exists "Consultation participants can view each other" on public.profiles;
create policy "Consultation participants can view each other" on public.profiles
  for select to authenticated
  using (exists (
    select 1 from public.consultations c
    where (c.patient_id = auth.uid() and c.assigned_doctor_id = profiles.id)
       or (c.assigned_doctor_id = auth.uid() and c.patient_id = profiles.id)
  ));

-- 3. Historia clínica: antes cualquier médico veía todos los pacientes,
--    y el paciente no podía guardar la suya (no existía política de UPDATE).
drop policy if exists "Doctors and admins can view all patients" on public.patients;
drop policy if exists "Admins and assigned doctors can view patients" on public.patients;
create policy "Admins and assigned doctors can view patients" on public.patients
  for select to authenticated
  using (
    public.current_profile_role() = 'admin'::public.user_role
    or exists (
      select 1 from public.consultations c
      where c.patient_id = patients.id and c.assigned_doctor_id = auth.uid()
    )
  );

drop policy if exists "Patients can update own record" on public.patients;
create policy "Patients can update own record" on public.patients
  for update to authenticated
  using (auth.uid() = id) with check (auth.uid() = id);

-- 4. Una consulta cerrada no admite más mensajes (antes solo lo impedía la pantalla).
drop policy if exists "Users can insert messages in their consultations" on public.chat_messages;
create policy "Users can insert messages in their consultations" on public.chat_messages
  for insert to authenticated
  with check (
    auth.uid() = sender_id
    and exists (
      select 1 from public.consultations c
      where c.id = consultation_id
        and c.status::text not in ('closed', 'completed')
        and (c.patient_id = auth.uid() or c.assigned_doctor_id = auth.uid())
    )
  );

-- 5. Resto de políticas de admin que releían profiles (misma recursión).
drop policy if exists "Admins can view all consultations" on public.consultations;
create policy "Admins can view all consultations" on public.consultations
  for select to authenticated using (public.current_profile_role() = 'admin'::public.user_role);

drop policy if exists "Admins can view all transactions" on public.token_transactions;
create policy "Admins can view all transactions" on public.token_transactions
  for select to authenticated using (public.current_profile_role() = 'admin'::public.user_role);

drop policy if exists "Admins can view all agenda slots" on public.agenda_slots;
create policy "Admins can view all agenda slots" on public.agenda_slots
  for select to authenticated using (public.current_profile_role() = 'admin'::public.user_role);

drop policy if exists "Admins can manage approvals" on public.doctor_approvals;
create policy "Admins can manage approvals" on public.doctor_approvals
  for all to authenticated using (public.current_profile_role() = 'admin'::public.user_role);

drop policy if exists "Admins can read audit log" on public.audit_log;
create policy "Admins can read audit log" on public.audit_log
  for select to authenticated using (public.current_profile_role() = 'admin'::public.user_role);
