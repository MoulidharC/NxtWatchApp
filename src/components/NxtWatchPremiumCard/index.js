import {useState} from 'react'

import {
  PremiumCardBg,
  IconImage,
  PremiumCardDescription,
  GetNowBtn,
  PremiumTopCon,
  CancelIcon,
  Button,
} from './styledComponents'

const NxtWatchPremiumCard = () => {
  const [isVisible, setIsVisible] = useState(true)
  const onClickCancelBtn = () => {
    setIsVisible(false)
  }
  if (!isVisible) {
    return null
  }
  return (
    <PremiumCardBg data-testid="banner">
      <PremiumTopCon>
        <IconImage
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
          alt="nxt watch logo"
        />
        <Button data-testid="close" onClick={onClickCancelBtn}>
          <CancelIcon />
        </Button>
      </PremiumTopCon>
      <PremiumCardDescription>
        Buy Nxt Watch Premium prepaid plans with UPI
      </PremiumCardDescription>
      <GetNowBtn>GET IT NOW</GetNowBtn>
    </PremiumCardBg>
  )
}

export default NxtWatchPremiumCard
