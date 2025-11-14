import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const LinkTag = styled(Link)`
  text-decoration: none;
`

export const ListItem = styled.li`
  display: flex;
  flex-direction: column;
  width: 220px;
  margin-bottom: 16px;
  @media(max-width: 576px){
  width: 100%;
  }
`

export const ThumbnailImg = styled.img`
  width: 210px;
  @media(max-width: 576px){
  width: 100%;
  }
`
export const ProfileImg = styled.img`
  width: 32px;
  align-self: flex-start;
  padding-top: 8px;
  margin-right: 4px;
`

export const VideoDetailCon = styled.div`
  display: flex;
  padding-top: 8px;
`

export const DescriptionCon = styled.div``

export const VideoName = styled.p`
  font-family: "Roboto";
  font-size: 12px;
  font-weight: 600;
  margin-bottom: -2px;
  margin-top: 2px;
  color: ${props => (props.isDark ? '#94a3b8' : '#475569')}
`

export const Title = styled.p`
  margin: 0px;
  font-size: 14px;
  font-weight: 450;
  color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')}
`

export const PublishedAt = styled.p`
  font-family: "Roboto";
  font-size: 14px;
  margin-right: 15px;
  color: grey;
  color: ${props => (props.isDark ? '#94a3b8' : '#475569')}
`
