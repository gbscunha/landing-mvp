'use client'

import { useState, useEffect } from 'react'

// Breakpoints alinhados com tailwind.config.ts
const BREAKPOINTS = {
  xs: 375,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

type Breakpoint = keyof typeof BREAKPOINTS

interface UseMobileOptions {
  /** Breakpoint abaixo do qual é considerado mobile (default: 'md') */
  breakpoint?: Breakpoint
}

interface UseMobileReturn {
  /** true se a largura da tela é menor que o breakpoint */
  isMobile: boolean
  /** true se é um dispositivo touch */
  isTouch: boolean
  /** Largura atual da janela */
  width: number
  /** Altura atual da janela */
  height: number
}

/**
 * Hook para detectar dispositivos móveis e responsividade
 * 
 * @example
 * const { isMobile, isTouch } = useMobile()
 * const { isMobile } = useMobile({ breakpoint: 'sm' })
 */
export function useMobile(options: UseMobileOptions = {}): UseMobileReturn {
  const { breakpoint = 'md' } = options
  const breakpointValue = BREAKPOINTS[breakpoint]

  const [state, setState] = useState<UseMobileReturn>(() => ({
    isMobile: false,
    isTouch: false,
    width: 0,
    height: 0,
  }))

  useEffect(() => {
    // Detecta se é um dispositivo touch
    const checkTouch = () => {
      return (
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        // @ts-expect-error - msMaxTouchPoints é específico do IE/Edge legado
        navigator.msMaxTouchPoints > 0
      )
    }

    const updateState = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      
      setState({
        isMobile: width < breakpointValue,
        isTouch: checkTouch(),
        width,
        height,
      })
    }

    // Atualiza o estado inicial
    updateState()

    // Listener para resize com debounce
    let timeoutId: ReturnType<typeof setTimeout>
    const handleResize = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(updateState, 100)
    }

    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(timeoutId)
    }
  }, [breakpointValue])

  return state
}
