import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { httpClient } from "../api/http-client.gateway";
import CustomButton from "../components/CustomButton";

function FindOneUser() {
    // 1. Recibir el ID del usuario seleccionado por params
    const { id } = useParams(); 
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    // 2. Consultar su información por medio de un useEffect y el servicio de fakestore
    useEffect(() => {
        const getUser = async () => {
            try {
                const data = await httpClient(`users/${id}`, 'GET');
                setUser(data);
            } catch (error) {
                console.error("Error al obtener la información del usuario:", error);
            }
        };
        getUser();
    }, [id]); // Se ejecuta cuando el componente carga o el ID cambia

    // Mientras la API responde, mostramos un texto de carga
    if (!user) return <h2>Cargando información del usuario {id}...</h2>;

    // Cuando ya tenemos los datos, los mostramos en pantalla
    return (
        <div style={{ padding: '20px' }}>
            <h2>Detalles del Usuario</h2>
            <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
                <p><strong>ID:</strong> {user.id}</p>
                <p><strong>Nombre:</strong> {user.name.firstname} {user.name.lastname}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Teléfono:</strong> {user.phone}</p>
                <p><strong>Ciudad:</strong> {user.address.city}</p>
            </div>

            <br />
            {/* Botón para regresar a la tabla */}
            <CustomButton onClick={() => navigate('/usuarios')}>
                Regresar a la lista
            </CustomButton>
        </div>
    );
}

export default FindOneUser;