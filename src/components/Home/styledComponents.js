import styled from 'styled-components'
import {IoIosSearch} from 'react-icons/io'

export const HomeContainer = styled.div`
  min-height: 100vh;
  display: flex;
  background-color: ${props => (props.isDark ? '#181818' : '#f9f9f9')}
`
export const HomeDetailsContainer = styled.div`
  width: 100%;
  background-color: transparent;
`
export const HomeSearchCon = styled.div`
  width: 100%;
  background-color: transparent;
`

export const DetailsContainer = styled.div`
width: 100%;
padding: 18px;
`

export const SearchInput = styled.input`
  width: 90%;
  height: 30px;
  border: none;
  outline: none;
  background-color: transparent;
  color: ${props => (props.isDark ? '#ffffff' : '#000000')}
`

export const SearchInputCon = styled.div`
  border: 2px solid #94a3b8;
  border-radius: 4px;
  width: 80%;
  @media(max-width: 767px){
    width: 95%;
  }
`

export const SearchBtn = styled.button`
width: 10%;
height: 32px;
border: none;
`

export const SearchIcon = styled(IoIosSearch)``
