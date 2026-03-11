import { useState } from "react"
import CustomInput from "../components/CustomInput"
import CustomButton from "../components/CustomButton"
import { useNavigate } from "react-router-dom"
import { httpClient } from "../api/http-client.gateway"

function CreateUser(){
    const navigate = useNavigate()
    
    const [newUser, setNewUser] = useState({
        name: "",
        email: "",
        password: ""
    })

    const handleCreateUser = async () => {
         if(!newUser.name || !newUser.email || !newUser.password){
            alert('Por favor, completa todos los campos')
            return
         }

         const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
         if(!regexEmail.test(newUser.email)){
            alert('Por favor, ingresa un email válido')
            return
         }

         const regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{6,}$/
            if(!regexPassword.test(newUser.password)){
                alert('La contraseña debe tener al menos 6 caracteres, una mayúscula, una minúscula y un número')
                return
            }

         try {
            const data = await httpClient('users','POST', newUser)

            //  Verificamos correctamente si falló la respuesta
            if(!data || !data.id){
                throw new Error('Error al crear el usuario en la API')
            }

            alert("Usuario creado correctamente");
            
            // Te redirijo a la ruta correcta que tienes en App.jsx para ver el detalle
            navigate('/usuarios/' + data.id)

        } catch (error) {
            console.log(error)
            alert(`Error: ${error.message}`)
        }
    }

    return(
        <>
        <h2>CreateUser</h2>
        
         {/* Cambiamos action por onClick y corregimos la ruta a /usuarios */}
         <CustomButton onClick={() => { navigate('/usuarios') }}>
                Listar Usuarios
         </CustomButton>
            
         {JSON.stringify(newUser)}
            
        <div>
            <CustomInput label={"name"}
             type={"text"}
             name={"name"}  
             value={newUser.name}
             onChange={(e) => setNewUser({...newUser, name: e.target.value})}
              />
              
            <CustomInput label={"email"}
            type={"email"}
            name={"email"}
            value={newUser.email}
            onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                />
            
              <CustomInput label={"Contraseña"}
             type={"password"}
             name={"password"}  
             value={newUser.password}
                onChange={(e) => setNewUser({...newUser, password: e.target.value})}
              />

          
           <CustomButton onClick={handleCreateUser}>
            Crear Usuario
           </CustomButton>
        </div>
        </>
    )
}   

export default CreateUser