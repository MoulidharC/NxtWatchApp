import styled from 'styled-components'

import {Link} from 'react-router-dom'

export const Linked = styled(Link)`
  text-decoration: none;
  width: 30%;
  @media(max-width: 576px){
    width: 43%;
  }
`

export const GameListItem = styled.li``

export const ThumbnailImg = styled.img`
  width: 100%;
`
export const Title = styled.p`
  margin: 0px;
  font-size: 14px;
  font-weight: 700;
  font-family: "Roboto";
  color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')}
`

export const Span = styled.p`
  font-size: 14px;
  font-weight: 400;
  font-family: "Roboto";
  color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')}
`
