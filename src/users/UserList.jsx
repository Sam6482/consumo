import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { httpClient } from "../api/http-client.gateway"; 
import CustomButton from "../components/CustomButton";
import CustomTable from "../components/CustomTable"; // ✅ Importamos tu componente

function UserList() {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    const getUsers = async () => {
        try {
            const data = await httpClient('users', 'GET');
            setUsers(data);
        } catch (error) {
            console.error("Error al obtener usuarios:", error);
        }
    }

    useEffect(() => { 
        getUsers();
    }, []);

    const borrarUsuario = async (id) => {
        const confirmar = window.confirm(`¿Estás seguro de que deseas borrar al usuario ${id}?`);
        
        if (confirmar) {
            try {
                await httpClient(`users/${id}`, 'DELETE');
                alert(`Usuario ${id} borrado con éxito`);
                setUsers(users.filter(user => user.id !== id));
            } catch (error) {
                console.error("Error al borrar:", error);
                alert("Hubo un error al intentar borrar el usuario.");
            }
        }
    }

    //  Definimos las columnas que queremos mostrar
    const columnasTabla = ['ID', 'Nombre', 'Email', 'Acciones'];

    //  Transformamos la respuesta de la API para que coincida con las columnas
    // Tu CustomTable busca item['nombre'] e item['acciones'] por el toLowerCase()
    const datosParaTabla = users.map((user) => ({
        id: user.id,
        nombre: `${user.name.firstname} ${user.name.lastname}`, // Aplanamos el objeto name
        email: user.email,
        acciones: ( // Guardamos los botones directamente como un dato más
            <div style={{ display: 'flex', gap: '8px' }}>
                <CustomButton onClick={() => navigate(`/usuarios/${user.id}`)}>
                    Ver
                </CustomButton>
                <CustomButton onClick={() => borrarUsuario(user.id)}>
                    Borrar
                </CustomButton>
            </div>
        )
    }));

    return(
        <>
            <h2>Lista de Usuarios</h2>
            
            <CustomButton onClick={() => navigate('/createUser')}>
                Crear Nuevo Usuario
            </CustomButton>

            <br /><br />

            {users.length === 0 ? (
                <p>Cargando usuarios...</p>
            ) : (
                /*  Pasamos las propiedades a tu CustomTable */
                <CustomTable columns={columnasTabla} data={datosParaTabla} />
            )}
        </>
    );
}

export default UserList;