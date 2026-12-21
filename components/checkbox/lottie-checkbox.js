// Plays a Lottie animation for every .lottie-checkbox: forward when it gets
// checked, backward when it gets unchecked. The real <input type="checkbox">
// stays in charge of state, keyboard, focus and forms.
import lottie from 'lottie-web/build/player/lottie_light'
import animationData from './checkmark.lottie.json'

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')

export function lottieCheckboxes(root = document) {
  for (const label of root.querySelectorAll('.lottie-checkbox')) {
    const input = label.querySelector('input[type="checkbox"]')
    const animation = lottie.loadAnimation({
      container: label.querySelector('.lottie-checkbox__animation'),
      renderer: 'svg',
      loop: false,
      autoplay: false,
      animationData
    })

    const lastFrame = animation.totalFrames - 1
    const showState = () => animation.goToAndStop(input.checked ? lastFrame : 0, true)
    animation.addEventListener('DOMLoaded', showState)

    input.addEventListener('change', () => {
      if (reduceMotion.matches) return showState()
      animation.setDirection(input.checked ? 1 : -1)
      animation.play()
    })
    // A form reset changes the state without a change event
    input.form?.addEventListener('reset', () => setTimeout(showState))
  }
}
