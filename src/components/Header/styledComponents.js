import styled from 'styled-components'
import {Link} from 'react-router-dom'

import {
  MdExitToApp,
  MdBrightness3,
  MdBrightnessHigh,
  MdMenu,
} from 'react-icons/md'

export const LinkTag = styled(Link)`
  text-decoration: None;
`

export const LightIcon = styled(MdBrightnessHigh)`
  font-size: 40px;
  color: #ffffff;
`
export const DarkIcon = styled(MdBrightness3)`
  color: black;
  font-size: 40px;
`

export const ListIcon = styled(MdMenu)`
  font-size: 28px;
  color: ${props => (props.isDark ? '#ffffff' : '#000000')}
  @media(min-width: 768px){
    display : none;
  }
`
export const LogoutIcon = styled(MdExitToApp)`
  font-size: 26px;
`

export const NavBg = styled.nav`
  padding-top: 13px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${props => (props.isDark ? '#1e293b' : '#ffffff')}
`

export const IconImage = styled.img`
  width: 160px;
  @media(max-width: 767px){
    margin-left: 10px;
    width: 120px;
  }
`

export const NavOptionsCon = styled.ul`
  width: 18%;
  display: flex;
  justify-content: space-between;
  padding-right: 8px;
  align-items: center;
   @media(max-width: 767px){
    width: 40%;
  }
  list-style-type: none;
`
export const ListItem = styled.li``

export const ProfileImg = styled.img`
  width: 34px;
  @media(max-width: 767px){
    display : none;
  }
`

export const TriggerBtn = styled.button`
  background-color: transparent;
  height: 30px;
  border: 2px solid #3b82f6;
  border-color:${props => (props.isDark ? '#ffffff' : '#3b82f6')};
  color: ${props => (props.isDark ? '#ffffff' : '#3b82f6')};
  font-family: "Roboto";
  border-radius: 4px;
`

export const LogoutIconCon = styled.div`
@media(min-width: 768px){
    display : none;
  }
`

export const LogoutBtnCon = styled.div`
@media(max-width: 767px){
    display : none;
  }
`

export const PopupBody = styled.div`
  background-color: #ffffff;
  height: 160px;
  width: 320px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  background-color: ${props => (props.isDark ? '#383838' : '#ffffff')};
`

export const Message = styled.p`
  font-family: "Roboto";
  font-size: 16px;
  color: ${props => (props.isDark ? '#ffffff' : '#00306e')};
`

export const CancelBtn = styled.button`
  color:${props => (props.cancel ? '#3b82f6' : '#ffffff')};
  background-color: ${props => (props.cancel ? 'transparent' : ' #3b82f6')};
  padding-top: 8px;
  padding-bottom: 8px;
  padding-left: 14px;
  padding-right: 14px;
  border-color:${props => (props.cancel ? '#3b82f6' : 'transparent')};
  border-radius: 8px;
`

export const Container = styled.div`
  display: flex;
  justify-content: space-around;
  width: 65%;
  margin-top: 12px;
`
export const Button = styled.button`
  background-color: transparent;
  border: none;
  outline: none;
`
