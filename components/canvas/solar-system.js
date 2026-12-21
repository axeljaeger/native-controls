import * as THREE from 'three'
import { InteractionManager } from 'three/addons/interaction/InteractionManager.js'

// #region solar-system
export function solarSystem(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  renderer.setPixelRatio(devicePixelRatio)
  renderer.setClearColor('#0b1020') // space is dark in both modes
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100)
  camera.position.set(0, 7, 13)
  camera.lookAt(0, 0, 0)

  // Sun: a glowing sphere that also lights the planets
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(0.7, 32, 16), new THREE.MeshBasicMaterial({ color: '#fbbf24' })))
  scene.add(new THREE.PointLight('white', 3, 0, 0))
  scene.add(new THREE.AmbientLight('white', 0.4))

  // HTML elements become textures; the manager maps clicks back to them
  const interactions = new InteractionManager()
  interactions.connect(renderer, camera)

  const planets = [...canvas.querySelectorAll('.planet-label')].map((label) => {
    const orbit = Number(label.dataset.orbit)

    const ring = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(new THREE.EllipseCurve(0, 0, orbit, orbit).getPoints(128)),
      new THREE.LineBasicMaterial({ color: 'white', transparent: true, opacity: 0.2 }))
    ring.rotation.x = Math.PI / 2
    scene.add(ring)

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(Number(label.dataset.size), 32, 16),
      new THREE.MeshStandardMaterial({ color: label.dataset.color }))
    scene.add(sphere)

    // The label: a plane showing the <button>, 1 CSS pixel = 0.025 units
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(label.offsetWidth * 0.025, label.offsetHeight * 0.025),
      new THREE.MeshBasicMaterial({ map: new THREE.HTMLTexture(label), transparent: true }))
    scene.add(plane)
    interactions.add(plane)

    return { label, orbit, sphere, plane, days: Number(label.dataset.days) }
  })

  const pause = document.getElementById('solar-pause')
  let running = !matchMedia('(prefers-reduced-motion: reduce)').matches
  let day = 100 // simulated time, in Earth days

  renderer.setAnimationLoop(() => {
    if (!canvas.isConnected) return renderer.setAnimationLoop(null) // page left
    if (running) day += 1

    for (const { orbit, sphere, plane, days } of planets) {
      const angle = 2 * Math.PI * day / days
      sphere.position.set(orbit * Math.cos(angle), 0, -orbit * Math.sin(angle))
      // The label floats above its planet and always faces the camera
      plane.position.copy(sphere.position).add(new THREE.Vector3(0, sphere.geometry.parameters.radius + 0.5, 0))
      plane.quaternion.copy(camera.quaternion)
    }

    renderer.render(scene, camera)
    interactions.update() // tell the browser where each label is now
  })

  new ResizeObserver(() => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false)
    camera.aspect = canvas.clientWidth / canvas.clientHeight
    camera.updateProjectionMatrix()
  }).observe(canvas)

  const showState = () => {
    pause.lastChild.textContent = running ? ' Pause' : ' Play'
    pause.querySelector('.material-icons').textContent = running ? 'pause' : 'play_arrow'
  }
  pause.addEventListener('click', () => {
    running = !running
    showState()
  })
  showState()
}
// #endregion solar-system
