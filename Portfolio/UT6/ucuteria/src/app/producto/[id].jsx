import { StyleSheet, Text, View, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useState, useCallback } from 'react';
import { useLocalSearchParams, useFocusEffect } from 'expo-router';
import { getFoodById, agregarAlCarrito, updateFoodStock } from '../../manejoAPI';

export default function Producto() {
    const { id } = useLocalSearchParams();
    const [comida, setComida] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [agregando, setAgregando] = useState(false);

    useFocusEffect(
        useCallback(() => {
            const cargar = async () => {
                try {
                    const dato = await getFoodById(id);
                    setComida(dato);
                } catch (error) {
                    console.error('Error al cargar producto:', error.message);
                } finally {
                    setCargando(false);
                }
            };
            cargar();
        }, [id])
    );

    async function handleClick() {
        if (agregando) return;
        setAgregando(true);
        try {
            const fresco = await getFoodById(id);
            if (fresco.cantidad <= 0) {
                setComida(fresco);
                return;
            }
            const nuevaCantidad = fresco.cantidad - 1;
            await updateFoodStock(id, nuevaCantidad);
            await agregarAlCarrito(fresco);
            setComida({ ...fresco, cantidad: nuevaCantidad });
        } catch (error) {
            alert('No se pudo agregar: ' + error.message);
        } finally {
            setAgregando(false);
        }
    }

    if (cargando) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;
    if (!comida) return <Text style={{ margin: 20 }}>No se encontró el producto.</Text>;

    const sinStock = comida.cantidad <= 0;

    return (
        <View style={styles.container}>
            <Image source={{ uri: comida.imagen }} style={styles.imagen} />
            <Text style={styles.nombre}>{comida.nombre}</Text>
            <Text style={styles.descripcion}>{comida.descripcion}</Text>
            <Text style={styles.precio}>${comida.precio}</Text>
            <Text style={styles.extra}>Preparación: {comida.tiempoPreparacion} min</Text>
            <Text style={styles.extra}>
                {sinStock ? 'Agotado' : `Disponibles: ${comida.cantidad}`}
            </Text>
            <TouchableOpacity
                style={[styles.agregarAlCarrito, (agregando || sinStock) && { opacity: 0.5 }]}
                onPress={handleClick}
                disabled={agregando || sinStock}
            >
                <Text style={{ color: 'white' }}>Agregar al carrito</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { padding: 16 },
    imagen: { width: '100%', height: 220, borderRadius: 8, marginBottom: 12 },
    nombre: { fontSize: 24, fontWeight: 'bold' },
    descripcion: { color: '#444', marginVertical: 8 },
    precio: { fontSize: 20, fontWeight: 'bold' },
    extra: { color: '#666', marginTop: 4 },
    agregarAlCarrito: {
        backgroundColor: 'blue',
        borderRadius: 15,
        width: '50%',
        padding: 10,
        marginTop: 16,
        alignItems: 'center',
        alignSelf: 'center',
    },
});