import styled from 'styled-components'

export const LoginBg = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: ${props => (props.isDark ? '#0f0f0f' : '#ffffff')}
`

export const LoginContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center
  width: 50%;
  box-shadow: 5px 5px 10px gray;
  padding: 25px;
  background-color:${props => (props.isDark ? '#212121' : '#ffffff')};
`

export const IconImage = styled.img`
  width: 40%;
  align-self: center;
  margin-top: 30px;
  margin-bottom: 40px;
`

export const Form = styled.form`
  width: 100%;
`

export const Input = styled.input`
  height: 33px;
  width: 100%;
  border: 1px solid #94a3b8;
  border-radius: 6px;
  margin-top: 6px;
  margin-bottom: 12px;
  padding: 4px;
  color: #616e7c;
`

export const Checkbox = styled.input`
height: 15px;
width: 15px;
`

export const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  font-family: "Roboto";
  color: #64748b;
`

export const LoginBtn = styled.button`
  background-color: #3b82f6;
  width: 100%;
  height: 30px;
  font-family: 'Roboto';
  color: #ffffff;
  border: none;
  outline: none;
  cursor: pointer;
  margin-top: 18px;
  border-radius: 3px;
`

export const ErrorMsg = styled.p`
  margin: 0px;
  font-family: "Roboto";
  color: #ff0b37;
  font-size: 14px;
`
