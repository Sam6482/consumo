import { httpClient } from "../api/http-client.gateway"
import CustomButton from "../components/CustomButton"
import CustomInput from "../components/CustomInput"
import { useAuth} from "../security/authContext"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {
    const navigate = useNavigate()
    const {login : guardarInformacionDeSesion} = useAuth()
   
    const [formLogin, setFormLogin] = useState({
        username: '',
        password: ''
    })
    
    const manejarlogin = async () => {
         const response = await httpClient('auth/login','POST', formLogin)
         guardarInformacionDeSesion(response.token)
         navigate('/usuarios') 
    }
    

  return (
    <div className="app-container">
      <div className="card">
        
        <h1>Login</h1>
        
        <CustomInput 
          label={"Username"}
          name={"username"}
          type={"text"}
          value={formLogin.username}
          onChange={(e) => setFormLogin({...formLogin, username: e.target.value})}
        />
      
        <CustomInput 
          label={"Password"}
          name={"password"}
          type={"password"}
          value={formLogin.password}
          onChange={(e) => setFormLogin({...formLogin, password: e.target.value})}
        />

        <CustomButton onClick={manejarlogin}>
            Iniciar Sesión
        </CustomButton> 

      </div> 
    </div> 
  )
}   

export default Login