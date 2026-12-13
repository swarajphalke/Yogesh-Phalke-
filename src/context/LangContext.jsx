import { createContext, useContext, useState, useEffect } from 'react'
import { translations } from '../data/translations'

const LangContext = createContext()

export function LangProvider({ children }) {
  const [lang, setLang] = useState('mr')
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  const t = translations[lang]
  const toggle = () => setLang(l => l === 'en' ? 'mr' : 'en')
  const toggleTheme = () => setTheme(curr => curr === 'dark' ? 'light' : 'dark')

  return (
    <LangContext.Provider value={{ lang, toggle, t, theme, toggleTheme }}>
      {children}
    </LangContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLang = () => useContext(LangContext)
