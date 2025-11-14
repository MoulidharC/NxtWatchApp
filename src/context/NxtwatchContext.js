import {createContext, useContext, useState, useEffect} from 'react'

const NxtContext = createContext()

export const NxtProvider = ({children}) => {
  const [isDark, setIsDark] = useState(false)
  const [playList, setPlayList] = useState([])
  const [showSideBar, setShowsideBar] = useState(window.innerWidth >= 768)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setShowsideBar(true)
      } else {
        setShowsideBar(false)
      }
    }

    window.addEventListener('resize', handleResize)

    handleResize()

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <NxtContext.Provider
      value={{
        showSideBar,
        setShowsideBar,
        isDark,
        setIsDark,
        playList,
        setPlayList,
      }}
    >
      {children}
    </NxtContext.Provider>
  )
}

export const useTheme = () => {
  const {isDark, setIsDark} = useContext(NxtContext)
  return {isDark, setIsDark}
}

export const usePlayList = () => {
  const {playList, setPlayList} = useContext(NxtContext)
  return {playList, setPlayList}
}

export const useSideBar = () => {
  const {showSideBar, setShowsideBar} = useContext(NxtContext)
  return {showSideBar, setShowsideBar}
}
