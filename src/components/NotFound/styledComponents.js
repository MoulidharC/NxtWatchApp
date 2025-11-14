import styled from 'styled-components'

export const NotFoundPageContainer = styled.div`
  display: flex;
  background-color: ${props => (props.isDark ? ' #181818' : '#f8fafc')};
`

export const NotFoundDetailCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: transparent;
  width: 100%;
`

export const NotFoundImg = styled.img`
  width: 60%;
`

export const Head = styled.h1`
    font-family: "Roboto";
    font-size: 28px;
    color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')}
`
export const Description = styled.p`
  font-size: 18px;
  font-family: "Roboto";
  color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')}
`
