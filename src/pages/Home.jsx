import CustomButton from "../components/CustomButton"
import { useNavigate } from "react-router-dom"

function Home() {
  const navigate = useNavigate()

  const handleGoToLogin = () => {
    navigate('/login')
  }
  return (
    <div>
      <h1>BIENVENIDO A MI EXAMEN JAJAJA</h1>
      <p> inicia sesion para continuar </p>

      <CustomButton onClick={handleGoToLogin} >
           Ir al login
      </CustomButton>
    </div>
  )
}

export default Home