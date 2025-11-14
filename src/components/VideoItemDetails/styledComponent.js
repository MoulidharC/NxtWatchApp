import styled from 'styled-components'
import ReactPlayer from 'react-player'

import {BiLike, BiDislike} from 'react-icons/bi'
import {CgPlayListAdd} from 'react-icons/cg'

export const VideoDetailCon = styled.div`
  width: 100%;
  padding-top: 14px;
  padding-left: 16px;
  padding-right:22px;
`

export const VideoContainer = styled.div`
  display: flex;
  width: 100%;
  background-color: ${props => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
`
export const VideoPlayer = styled(ReactPlayer)`
  width: 100%;
  height: 36px;
`

export const VideoDetailBg = styled.div`
  min-height:100vh;
`
export const VideoName = styled.p`
  font-family: "Roboto";
  font-size: 16px;
  font-weight: 400;
  color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')}
`

export const ViewsLikeContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  @media(max-width:767px){
    flex-direction: column;
    align-items: flex-start;
  }
`

export const ViewsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`

export const LikesAndDislikesContainer = styled.div`
  display: flex;
  gap: 26px;
  align-items: center;
  @media(max-width:767px){
    margin-top: 8px;
  }
`

export const Views = styled.p`
color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')};
@media(max-width:767px){
    margin: 0px;
  }
`

export const LikeIcon = styled(BiLike)`
  font-size: 24px;
`

export const DisLikeIcon = styled(BiDislike)`
  font-size: 24px;
`

export const SavedListIcon = styled(CgPlayListAdd)`
  font-size: 24px;
`

export const HorizantalLine = styled.hr``

export const ProfileImag = styled.img`
  height: 60px;
  @media(max-width:767px){
    height: 38px;
  }
`

export const ChannelContainer = styled.div`
  display: flex;
`

export const ThumbnailDetailsCon = styled.div`
  margin-left: 16px;
`

export const Title = styled.p`
  margin: 0px;
  font-family: "Roboto";
  font-size: 18px;
  font-weight: 500;
  color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')};
@media(max-width:767px){
    font-size: 15px;
    font-weight: 400;
  }
      
`

export const Subscribers = styled.p`
  margin-top: 6px;
  font-size: 13px;
  font-family: "Roboto";
  color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')};
  @media(max-width:767px){
    font-size: 12px;
  }
`

export const Description = styled.p`
  font-family: "Roboto";
  font-size: 15px;
  color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')};
  font-weight: 400;
    @media(max-width:767px){
    font-size: 13px;
  }
`

export const Button = styled.button`
  cursor: pointer;
  background: transparent;
  cursor: pointer;
  border: none;
  display: flex;
  align-items: center;
  gap: 6px;
  `

export const LikeButton = styled.button`
  display: flex;
  align-items: center;
  background: transparent;
  border: none;
  color: ${props => (props.active ? '#2563eb' : '#64748b')};
  font-weight: 500;
  cursor: pointer;
  gap: 6px;
`
export const LoadingContainer = styled.div`
  background-color: transparent;
  width: 100%;
  height: 88vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
export const FailureContainer = styled.div``
