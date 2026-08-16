'use client'

import { useEffect } from 'react'

export default function SecurityGuard() {
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
      return false
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'F12') {
        e.preventDefault()
        return false
      }
      if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) {
        e.preventDefault()
        return false
      }
      if (e.ctrlKey && e.key === 'u') {
        e.preventDefault()
        return false
      }
      if (e.metaKey && e.altKey && (e.key === 'i' || e.key === 'j')) {
        e.preventDefault()
        return false
      }
    }

    document.addEventListener('contextmenu', handleContextMenu)
    document.addEventListener('keydown', handleKeyDown)

    setTimeout(() => {
      console.log(
        '%cWILDARION ADVERTISEMENTS',
        'color: #D4A853; font-size: 20px; font-weight: bold; font-family: Georgia, serif;'
      )
      console.log(
        '%cThis website is protected.',
        'color: #666; font-size: 11px;'
      )
    }, 1000)

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return null
}