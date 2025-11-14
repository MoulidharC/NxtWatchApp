import Popup from 'reactjs-popup'
import Cookie from 'js-cookie'
import {withRouter} from 'react-router-dom'
import {useSideBar, useTheme} from '../../context/NxtwatchContext'
import {
  IconImage,
  NavBg,
  NavOptionsCon,
  ProfileImg,
  DarkIcon,
  TriggerBtn,
  PopupBody,
  Message,
  CancelBtn,
  Container,
  ListIcon,
  LogoutIcon,
  LogoutBtnCon,
  LogoutIconCon,
  Button,
  LightIcon,
  ListItem,
  LinkTag,
} from './styledComponents'

const Header = props => {
  const {isDark} = useTheme()
  const {history} = props
  const {setShowsideBar} = useSideBar()
  const {setIsDark} = useTheme()

  const websiteLogoImgUrl = isDark
    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

  const themeIcon = isDark ? <LightIcon /> : <DarkIcon />

  const onClickLogout = () => {
    Cookie.remove('jwt_token')
    history.replace('/login')
  }

  const onClickListBtn = () => {
    setShowsideBar(preveState => !preveState)
  }

  const onClickThemeBtn = () => {
    setIsDark(preveState => !preveState)
  }

  const ReactPopup = btnName => (
    <Popup modal trigger={<TriggerBtn isDark={isDark}>{btnName}</TriggerBtn>}>
      {close => (
        <>
          <PopupBody isDark={isDark}>
            <Message isDark={isDark}>Are you sure, you want to logout?</Message>
            <Container>
              <CancelBtn cancel type="button" onClick={() => close()}>
                Cancel
              </CancelBtn>
              <CancelBtn onClick={onClickLogout} type="button">
                Confirm
              </CancelBtn>
            </Container>
          </PopupBody>
        </>
      )}
    </Popup>
  )
  return (
    <NavBg isDark={isDark}>
      <LinkTag to="/">
        <IconImage src={websiteLogoImgUrl} alt="website logo" />
      </LinkTag>
      <NavOptionsCon>
        <ListItem>
          <Button data-testid="theme" type="button" onClick={onClickThemeBtn}>
            {themeIcon}
          </Button>
        </ListItem>
        <ListItem>
          <ProfileImg
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
            alt="profile"
          />
        </ListItem>
        <ListItem>
          <Button type="button" onClick={onClickListBtn}>
            <ListIcon isDark={isDark} />
          </Button>
        </ListItem>
        <ListItem>
          <LogoutBtnCon>{ReactPopup('Logout')}</LogoutBtnCon>
        </ListItem>
        <ListItem>
          <LogoutIconCon>{ReactPopup(<LogoutIcon />)}</LogoutIconCon>
        </ListItem>
      </NavOptionsCon>
    </NavBg>
  )
}

export default withRouter(Header)
