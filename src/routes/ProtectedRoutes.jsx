import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../security/authContext"

// el componente ProtectedRoute es un componente que se encarga de proteger las rutas de la aplicación,
// verificando si el usuario está autenticado antes de permitir el acceso a las rutas protegidas. 
// Si el usuario no está autenticado, se redirige a la página de login.
function ProtectedRoutes(){
    
    // el useAuth es un hook personalizado que se utiliza para acceder al contexto de autenticación,
    // en este caso, se utiliza para obtener la sesión actual del usuario, que se almacena en el estado de la sesión.
    const {session, isLoading} = useAuth()
    
    if(isLoading) return <p>Cargando...</p> // si la aplicación está cargando la información de sesión del usuario, se muestra un mensaje de carga.00
    
    // Si terminó de cargar y NO hay sesión, lo pateamos al login
    if (!session) {
        return <Navigate to="/login" replace />;
    }

    // Si sí hay sesión, abrimos la puerta para que vea la ruta que pidió
    return <Outlet />;
}

export default ProtectedRoutes