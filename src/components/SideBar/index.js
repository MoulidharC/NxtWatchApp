import {useLocation} from 'react-router-dom'
import {useTheme} from '../../context/NxtwatchContext'
import {
  SidebarContainer,
  OptionsContainer,
  Option,
  HomeIcon,
  OptionName,
  AboutDetailsCon,
  BottomTxt,
  ImageContainer,
  ImageIcons,
  TrendingIcon,
  GameIcon,
  PlayList,
} from './styledComponents'

const SideBar = () => {
  const {isDark} = useTheme()
  const location = useLocation()
  // const history = useHistory()

  const currentPath = location.pathname

  return (
    <SidebarContainer isDark={isDark}>
      <OptionsContainer>
        <Option to="/home" active={currentPath === '/'} isDark={isDark}>
          <HomeIcon />
          <OptionName>Home</OptionName>
        </Option>

        <Option
          to="/trending"
          active={currentPath === '/trending'}
          isDark={isDark}
        >
          <TrendingIcon />
          <OptionName>Trending</OptionName>
        </Option>

        <Option to="/gaming" active={currentPath === '/gaming'} isDark={isDark}>
          <GameIcon />
          <OptionName>Gaming</OptionName>
        </Option>

        <Option
          to="/saved-videos"
          isDark={isDark}
          active={currentPath === '/saved-videos'}
        >
          <PlayList />
          <OptionName>Saved Videos</OptionName>
        </Option>
      </OptionsContainer>

      <AboutDetailsCon>
        <BottomTxt isDark={isDark}>CONTACT US</BottomTxt>
        <ImageContainer>
          <ImageIcons
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
            alt="facebook logo"
          />
          <ImageIcons
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
            alt="twitter logo"
          />
          <ImageIcons
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
            alt="linked in logo"
          />
        </ImageContainer>
        <BottomTxt isDark={isDark}>
          Enjoy! Now to see your channels and recommendations!
        </BottomTxt>
      </AboutDetailsCon>
    </SidebarContainer>
  )
}

export default SideBar
