import { ChevronUp } from "lucide-react"
import { useState } from 'react'

function ScrollUpButton() {
  const [isVisible, setIsVisible] = useState(false)

  const toggleVisibility = () => {
    if (window.scrollY > window.screen.height/2) {
      setIsVisible(true)
    } else {
      setIsVisible(false)
    }
  }

  window.addEventListener('scroll', toggleVisibility)

  if (!isVisible) {
    return null
  }

  return (
    <>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-4 right-4 p-2 bg-zinc-800 text-zinc-100 rounded-full shadow-lg hover:bg-zinc-700 focus:outline-none transition-colors duration-150 cursor-pointer"
      >
        <ChevronUp className="w-5 h-5"/>
      </button>
    </>
  )
}

export default ScrollUpButton