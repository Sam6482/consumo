

const BASE_URL = import.meta.env.VITE_API_URL;

export async function httpClient(recurso,metodo ='GET',body,headers={}){
    // Buscar dentro del localStorage el token de autenticación
   const token = localStorage.getItem('token')

   // el token es una cadena de texto en base 64 que representa 
   // la información de autenticación del usuario, como su ID, nombre, roles, etc.

   // Si el token existe, agregarlo a las cabeceras de la solicitud
   if(token){
    headers['Authorization'] = `Bearer ${token}`
   }

   try{
    // si no hay token, no se agrega la cabecera de autenticación
   const response = await fetch(BASE_URL + recurso,{
    headers: {
        ...headers,
        'Content-Type': 'application/json'
    },
    method: metodo,
    body: JSON.stringify(body)
   })
   // JSON es para extraer el cuerpo de la respuesta y convertirlo a un objeto de JavaScript
   // Authorization: Bearer token -> para enviar un token de autenticación en la cabecera de la solicitud
   
   const data = await response.json()

   return data

   } catch(error){
    console.log(error)
   }
   
}