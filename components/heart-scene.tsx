"use client"

import { useEffect, useRef } from "react"

/** Corazón de partículas que late y gira hacia el cursor. three.js se descarga solo en esta pantalla. */
export function HeartScene({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = host.current
    if (!element) return
    let stopped = false
    let cleanup = () => {}

    import("three").then((THREE) => {
      if (stopped) return
      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
      } catch {
        return // sin WebGL la portada se ve igual, solo sin el corazón
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.domElement.style.cssText = "width:100%;height:100%"
      element.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
      camera.position.z = 44

      const count = 2600
      const positions = new Float32Array(count * 3)
      const colors = new Float32Array(count * 3)
      const inner = new THREE.Color("#6ff0dc")
      const outer = new THREE.Color("#ffffff")
      for (let i = 0; i < count; i++) {
        const t = Math.random() * Math.PI * 2
        const depth = Math.random() * 2 - 1
        // Curva paramétrica de corazón, inflada en profundidad.
        const fill = Math.pow(Math.random(), 0.25) * Math.sqrt(1 - depth * depth * 0.8)
        positions.set([
          16 * Math.sin(t) ** 3 * fill,
          (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * fill,
          depth * 6,
        ], i * 3)
        inner.clone().lerp(outer, Math.random()).toArray(colors, i * 3)
      }
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3))
      const material = new THREE.PointsMaterial({ size: 0.5, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
      const heart = new THREE.Points(geometry, material)
      scene.add(heart)

      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      let pointerX = 0
      let pointerY = 0
      const onPointer = (event: PointerEvent) => {
        pointerX = event.clientX / window.innerWidth - 0.5
        pointerY = event.clientY / window.innerHeight - 0.5
      }

      const draw = (ms: number) => {
        const seconds = ms / 1000
        const phase = (seconds % 1.2) / 1.2
        // Latido doble: dos golpes cortos y reposo.
        const beat = Math.exp(-(((phase - 0.1) * 18) ** 2)) + 0.6 * Math.exp(-(((phase - 0.3) * 18) ** 2))
        heart.scale.setScalar(1 + beat * 0.09)
        heart.rotation.y = Math.sin(seconds * 0.5) * 0.55 + pointerX * 0.9
        heart.rotation.x = pointerY * 0.5
        renderer.render(scene, camera)
      }

      const resize = new ResizeObserver(() => {
        const { clientWidth: width, clientHeight: height } = element
        if (!width || !height) return
        renderer.setSize(width, height, false)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
        renderer.render(scene, camera)
      })
      resize.observe(element)

      // Solo anima mientras está a la vista.
      const visibility = new IntersectionObserver(([entry]) => {
        renderer.setAnimationLoop(entry.isIntersecting && !still ? draw : null)
      })
      visibility.observe(element)
      if (!still) window.addEventListener("pointermove", onPointer)

      cleanup = () => {
        window.removeEventListener("pointermove", onPointer)
        visibility.disconnect()
        resize.disconnect()
        renderer.setAnimationLoop(null)
        geometry.dispose()
        material.dispose()
        renderer.dispose()
        renderer.domElement.remove()
      }
    })

    return () => {
      stopped = true
      cleanup()
    }
  }, [])

  return <div ref={host} aria-hidden className={className} />
}
