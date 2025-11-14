import styled from 'styled-components'
import {Link} from 'react-router-dom'

import {AiFillHome} from 'react-icons/ai'
import {FaFireAlt} from 'react-icons/fa'
import {SiYoutubegaming} from 'react-icons/si'
import {CgPlayListAdd} from 'react-icons/cg'

export const SidebarContainer = styled.div`
  width: 36%;
  display: flex;
  flex-direction: column;
  padding-right: 15px;
  height: 100vh;
  justify-content: space-between;
  padding-top: 25px;
  padding-left: 18px;
  @media(max-width: 767px){
    width: 42%;
  }
  background-color: ${props => (props.isDark ? '#1e293b' : '#ffffff')}
`

export const OptionsContainer = styled.div``

export const Option = styled(Link)`
  text-decoration: none;
  display: flex;
  align-items: center;
  padding: 10px 20px;
  cursor: pointer;
  color: ${({isDark, active}) => {
    if (active) return '#ff0000'
    return isDark ? ' #f8fafc' : '#0f0f0f'
  }};

  background-color: ${props => (props.active ? '#e2e8f0' : 'transparent')};
  border-radius: 8px;
  margin-bottom: 8px;
  gap: 7px;

  &:hover {
    background-color: #e2e8f0;
    }

`

export const HomeIcon = styled(AiFillHome)`
  font-size: 28px;
`
export const TrendingIcon = styled(FaFireAlt)`
  font-size: 28px;
`

export const GameIcon = styled(SiYoutubegaming)`
  font-size: 28px;
`

export const PlayList = styled(CgPlayListAdd)`
  font-size: 28px;
`

export const OptionName = styled.h1`
  margin: 0px;
  font-family: "Roboto";
  font-size: 20px;
  font-weight: 500;
`

export const AboutDetailsCon = styled.div``

export const BottomTxt = styled.p`
  font-family: "Roboto";
  font-size: medium;
  color: ${props => (props.isDark ? ' #f8fafc' : '#0f0f0f')};
`

export const ImageContainer = styled.div`
  display: flex;
  width: 69%;
  justify-content: space-around;
`

export const ImageIcons = styled.img`
  height: 42px;
`
