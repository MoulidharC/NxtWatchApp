import {useState} from 'react'
import Cookies from 'js-cookie'
import {useTheme} from '../../context/NxtwatchContext'

import {
  LoginBg,
  LoginContainer,
  IconImage,
  Form,
  Input,
  Checkbox,
  Label,
  LoginBtn,
  ErrorMsg,
} from './styledComponents'

const token = Cookies.get('jwt_token')
const Login = props => {
  if (token !== undefined) {
    const {history} = props
    history.replace('/')
  }

  const {isDark} = useTheme()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [showErrorMsg, setShowErrorMsg] = useState(false)

  const onChangeUsername = event => setUsername(event.target.value)
  const onChangePassword = event => setPassword(event.target.value)
  const onChangeShowPassword = event => setShowPassword(event.target.checked)

  const webSiteImgUrl = isDark
    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

  const onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
    })
    const {history} = props
    history.replace('/')
  }

  const onSubmitFailure = errorMessage => {
    setErrorMsg(errorMessage)
    setShowErrorMsg(true)
  }

  const onSubmitForm = async event => {
    event.preventDefault()
    const userDetails = {username, password}
    const options = {method: 'POST', body: JSON.stringify(userDetails)}
    const url = 'https://apis.ccbp.in/login'
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      onSubmitSuccess(data.jwt_token)
    } else {
      onSubmitFailure(data.error_msg)
    }
  }

  const renderUsernameField = () => (
    <>
      <Label htmlFor='usernameId'>USERNAME</Label>
      <br />
      <Input
        onChange={onChangeUsername}
        type='text'
        value={username}
        id='usernameId'
        placeholder='Username'
      />
      <br />
    </>
  )

  const renderPasswordField = () => (
    <>
      <Label htmlFor='passwordId'>PASSWORD</Label>
      <br />
      <Input
        onChange={onChangePassword}
        type={showPassword ? 'text' : 'password'}
        value={password}
        id='passwordId'
        placeholder='Password'
      />
      <br />
    </>
  )

  const renderShowPasswordField = () => (
    <>
      <Checkbox
        type='checkbox'
        id='checkboxId'
        value={showPassword}
        onChange={onChangeShowPassword}
      />
      <Label htmlFor='checkboxId'>Show Password</Label>
      <br />
    </>
  )

  return (
    <LoginBg isDark={isDark}>
      <LoginContainer isDark={isDark}>
        <IconImage src={webSiteImgUrl} alt='website logo' />
        <Form onSubmit={onSubmitForm}>
          {renderUsernameField()}
          {renderPasswordField()}
          {renderShowPasswordField()}
          <LoginBtn type='submit'>Login</LoginBtn>
          {showErrorMsg && <ErrorMsg>{errorMsg}</ErrorMsg>}
        </Form>
      </LoginContainer>
    </LoginBg>
  )
}

export default Login
