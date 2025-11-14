import styled from 'styled-components'
import {FaFireAlt} from 'react-icons/fa'

export const PlayListContainer = styled.div`
  min-height: 100%;
`

export const PlayListDetailsContainer = styled.div`
  display: flex;
  background-color: ${props => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
`
export const SavedVideosCon = styled.div`
  width: 100%;
  background-color:${props => (props.isDark ? 'transparent' : '#e2e8f0')};
`
export const SavedVideosListCon = styled.ul`
  list-style-type: none;
  display: flex;
  flex-direction: column;
  gap: 22px;
`
export const SavedHeadCon = styled.div`
  display: flex;
  align-items: center;
  background-color:${props => (props.isDark ? '#181818' : '#f1f1f1')};
  padding-left: 32px;
  padding-top: 10px;
  padding-bottom: 10px;
`
export const SavedIconCon = styled.div`
  background-color:${props => (props.isDark ? '#0f0f0f' : '#d7dfe9')};
  height: 65px;
  width: 65px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 34px;
`

export const SavedIcon = styled(FaFireAlt)`
  font-size: 40px;
  color:  #ff0000;
`
export const MainHead = styled.h1`
  font-family: "Roboto";
  font-size: 29px;
  margin-left: 16px;
  color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')}
`

export const NovideosViewCon = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  @media(max-width: 767px){
    height: 78vh;
  }
`

export const NoVideosImage = styled.img`
  width: 38%;
`

export const Heading = styled.h1`
  margin-top: 10px;
  margin-bottom: 0px;
  font-size: 22px;
  font-family: "Roboto";
  font-weight: 500;
  color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')}
`

export const Description = styled.p`
  width: 415px;
  text-align: center;
  font-family: "Roboto";
  font-weight: 400;
  color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')}
`
