import UserList from "./users/UserList"
import CreateUser from "./users/CreateUser"
import { Routes, Route } from "react-router-dom"
import CustomButton from "./components/CustomButton"
import {useNavigate} from "react-router-dom"
import Home from "./pages/Home";
import Login from "./pages/Login";
import ProtectedRoutes from "./routes/ProtectedRoutes";
import FindOneUser from "./users/FindOneUser"

// 2 rutas sinnsesion, home , login
//  vistas
// vista de listar usuarios, vista de crear usuario, vista de detalles de usuario

// componentes que voy a ocupar en las vistas, como botones, inputs, etc
function App() {
  const navigate = useNavigate();

  return (
    <>
    


    <Routes>
      <Route path ='/' element={<Home />} />
      <Route path ='/login' element={<Login />} />

      <Route element={<ProtectedRoutes />}>

      <Route path ='/usuarios' element={<UserList />} />
      <Route path ='/createUser' element={<CreateUser />} />
      <Route path ='/usuarios/:id' element={<FindOneUser />} />

      </Route>


      
    </Routes>
    </>
  )
}

export default App
