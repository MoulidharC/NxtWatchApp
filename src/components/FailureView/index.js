import {useTheme} from '../../context/NxtwatchContext'
import {
  FailureViewCon,
  FailureConImage,
  Heading,
  Description,
  RetryBtn,
} from './styledComponents'

const FailureView = props => {
  const {updateFunction} = props
  const {isDark} = useTheme()
  const failureImgUrl = isDark
    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
  return (
    <FailureViewCon>
      <FailureConImage src={failureImgUrl} alt="failure view" />
      <Heading isDark={isDark}>Oops! Something Went Wrong</Heading>
      <Description isDark={isDark}>
        We are having some trouble completing your request. Please try again.
      </Description>
      <RetryBtn type="button" onClick={updateFunction}>
        Retry
      </RetryBtn>
    </FailureViewCon>
  )
}

export default FailureView
