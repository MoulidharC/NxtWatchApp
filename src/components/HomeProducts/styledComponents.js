import styled from 'styled-components'

export const UnorderedList = styled.ul`
  list-style-type: none;
  padding-left: 0px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;

`
export const LoadingContainer = styled.div`
    background-color: transparent;
    width: 100%;
    height: 78vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`
export const NoSearchViewCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const NoSearchViewConImage = styled.img`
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
export const RetryBtn = styled.button`
    background-color: #4f46e5;
    border: none;
    outline: none;
    padding-top: 10px;
    padding-bottom: 10px;
    padding-left: 26px;
    padding-right: 26px;
    border-radius: 10px;
    color: #ffffff;
    font-family: "Roboto";
`
