import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const LinkTag = styled(Link)`
  text-decoration: none;
`

export const VideoItem = styled.li`
  display: flex;
`

export const Thumbnail = styled.img`
  width: 35%;
`

export const VideoDetails = styled.div`
  margin-left: 16px;
`

export const Title = styled.p`
  font-family: "Roboto";
  font-size: 18px;
  font-weight: 500;
  width: 90%;
  color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')}
`

export const Description = styled.p`
  font-size: 14px;
  font-weight: 500;
  font-family: "Roboto";
  margin: 0px;
  color: ${props => (props.isDark ? '#94a3b8' : '#475569')}
`

export const Span = styled.p`
    font-size: 13px;
    font-weight: 450;
    font-family: "Roboto";
    margin-right: 10px;
    color: ${props => (props.isDark ? '#94a3b8' : '#475569')}
`
