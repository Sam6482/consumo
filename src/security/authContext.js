// sirve para crear un contexto de autenticación en una aplicación React.
// El contexto de autenticación es una forma de compartir información sobre el estado de 
// autenticación del usuario a lo largo de toda la aplicación, sin tener que pasar props manualmente a cada componente que lo necesite.
import { createContext, useContext } from "react";

// Creación del contexto de autenticación
export const AuthContext = createContext()

// es la función que se encarga de proporcionar el contexto 
// de autenticación a los componentes que lo necesiten,
export function useAuth(){
    return useContext(AuthContext)
}

