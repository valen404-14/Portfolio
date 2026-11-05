import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useState, useCallback } from 'react';
import { useRouter, useFocusEffect } from 'expo-router';
import { getFoods } from '../manejoAPI';

export default function Menu() {
    const router = useRouter();
    const [listaComidas, setListaComidas] = useState([]);

    useFocusEffect(
        useCallback(() => {
            const cargarDatos = async () => {
                try {
                    const datos = await getFoods();
                    setListaComidas(datos);
                } catch (error) {
                    console.error('DETALLE DEL ERROR:', error);
                    alert('Error de conexión: ' + error.message);
                }
            };
            cargarDatos();
        }, [])
    );

    function handleClick(id) {
        router.push(`/producto/${id}`);
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            {listaComidas.map((z) => (
                <TouchableOpacity key={z.id} onPress={() => handleClick(z.id)}>
                    <View style={styles.card}>
                        <Image source={{ uri: z.imagen }} style={styles.imagen} />
                        <Text style={styles.nombre}>{z.nombre}</Text>
                        <Text style={styles.descripcion}>{z.descripcion}</Text>
                        <Text style={styles.precio}>${z.precio}</Text>
                        <Text style={styles.stock}>
                            {z.cantidad > 0 ? `Disponibles: ${z.cantidad}` : 'Agotado'}
                        </Text>
                    </View>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    card: {
        backgroundColor: '#fff',
        padding: 16,
        marginBottom: 12,
        borderRadius: 8,
        elevation: 2,
    },
    imagen: {
        width: '100%',
        height: 160,
        borderRadius: 8,
        marginBottom: 8,
    },
    nombre: {
        fontSize: 18,
        fontWeight: 'bold',
        marginVertical: 4,
    },
    descripcion: {
        color: '#444',
    },
    precio: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 6,
    },
    stock: {
        fontSize: 12,
        color: '#666',
        marginTop: 2,
    },
});