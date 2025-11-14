import styled from 'styled-components'
import {MdCancel} from 'react-icons/md'

export const PremiumCardBg = styled.div`
  width: 100%;
  background-image: url("https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png");
  background-size: cover;
  align-self: flex-start;
  padding-bottom: 15px;
  padding-top: 18px; 
  padding-left: 22px;
`

export const PremiumTopCon = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const CancelIcon = styled(MdCancel)`
  font-size: 26px;
  margin-right: 12px;
`

export const IconImage = styled.img`
  width: 150px;
`

export const PremiumCardDescription = styled.p`
  font-family: 'Roboto';
  font-size: 20px;
  width: 55%;
   @media(max-width: 767px){
    font-size: 17px;
  }
`

export const GetNowBtn = styled.button`
  background-color: transparent;
  font-size: 15px;
  border: 2px solid black;
  border-radius: 4px;
  padding: 6px;
`
export const Button = styled.button`
  border: none;
  background-color: transparent;
  outline: none;
  cursor: pointer;
`
