import styled from 'styled-components'
import {FaFireAlt} from 'react-icons/fa'

export const TrendingContainer = styled.div`
  min-height: 100vh;
  display: flex;
  background-color: ${props => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
`
export const TrendingDetailsCon = styled.div`
  width: 100%;
  background-color: ${props => (props.isDark ? 'transparent' : '#f8fafc')};
`

export const TrendingHeadCon = styled.div`
  display: flex;
  align-items: center;
  background-color:${props => (props.isDark ? '#181818' : '#f1f1f1')};
  padding-left: 32px;
  padding-top: 10px;
  padding-bottom: 10px;
`
export const TrendingIconCon = styled.div`
  background-color:${props => (props.isDark ? '#0f0f0f' : '#d7dfe9')};
  height: 65px;
  width: 65px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 34px;
`

export const TrendingIcon = styled(FaFireAlt)`
  font-size: 40px;
  color:  #ff0000;
`
export const MainHead = styled.h1`
  font-family: "Roboto";
  font-size: 29px;
  margin-left: 16px;
  color: ${props => (props.isDark ? '#f9f9f9' : '#0f0f0f')}
`
export const TrendingList = styled.ul`
  list-style-type: none;
  padding-left: 0px;
  background-color: transparent;
  margin: 0px;
  padding-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 35px;
  padding-left: 22px;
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
export const FailureViewBg = styled.div`
  height: 85vh;
  display: flex;
  align-items: center;
`
