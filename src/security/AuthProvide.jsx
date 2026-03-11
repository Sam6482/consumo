import { use } from "react";
import { useState, useEffect } from "react";
import { AuthContext } from "./authContext";

function AuthProvide({children}){
    // el estado de la sesión se inicializa como null, lo que indica que no hay ningún usuario autenticado al cargar la aplicación.
    const [session, setSession] = useState(null)
    // el estado de isLoading se utiliza para indicar si la aplicación está cargando la información de sesión del usuario, 
    // y se inicializa como true para indicar que la aplicación está cargando al inicio.
   const [isLoading, setIsLoading] = useState(true)
    
    // el useEffect se utiliza para cargar el token de autenticación del localStorage al cargar la aplicación,
    //  y actualizar el estado de la sesión con el token si existe.
    useEffect(() => {
            const token = localStorage.getItem('token') // obtener el token del localStorage al cargar la aplicación
            if(token){
                setSession(token) // si el token existe, actualizar el estado de la sesión con el token
            }

            setIsLoading(false) // una vez que se ha cargado la información de sesión, se actualiza el estado de isLoading a false para indicar que la aplicación ha terminado de cargar.
         }, [])

    const login = (token) => {
        // lógica para hacer login, y actualizar el estado de la sesión con los datos del usuario logueado
        if(token){
            // guardar el token en el estado de la sesión y en el localStorage para que persista entre sesiones del navegador
            setSession(token)
            localStorage.setItem('token', token) // guardar el token en el localStorage para que persista entre sesiones del navegador

        }

       
    }

    const logout = () => {
        // lógica para hacer logout, y limpiar el estado de la sesión
        setSession(null)
        localStorage.removeItem('token') // eliminar el token del localStorage al hacer logout
    }
    return(
        // el AuthContext.Provider es el componente que se encarga de proporcionar el contexto de autenticación a toda la aplicación,
        // recibe un valor que es un objeto con la sesión actual, la función para actualizar la sesión, y las funciones de login y logout, 
        // y renderiza los componentes hijos que necesitan acceder al contexto de autenticación.
        <AuthContext.Provider value={{session, login, logout, isLoading}}>
              {children}
        </AuthContext.Provider>
    
    )
}

export default AuthProvide