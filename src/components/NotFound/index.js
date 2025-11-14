import Header from '../Header'
import SideBar from '../SideBar'
import {useTheme} from '../../context/NxtwatchContext'
import {
  NotFoundPageContainer,
  NotFoundDetailCon,
  NotFoundImg,
  Head,
  Description,
} from './styledComponents'

const NotFound = () => {
  const {isDark} = useTheme()
  const notFooundImgUrl = isDark
    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
  return (
    <>
      <Header />
      <NotFoundPageContainer isDark={isDark}>
        <SideBar />
        <NotFoundDetailCon>
          <NotFoundImg src={notFooundImgUrl} alt="not found" />
          <Head isDark={isDark}>Page Not Found</Head>
          <Description isDark={isDark}>
            We are sorry, the page you requested could not be found.
          </Description>
        </NotFoundDetailCon>
      </NotFoundPageContainer>
    </>
  )
}

export default NotFound
