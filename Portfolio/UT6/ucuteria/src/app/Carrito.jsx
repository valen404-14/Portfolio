import { StyleSheet, Text, View, ScrollView, Image, Pressable, ActivityIndicator } from 'react-native';
import { useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import { obtenerCompras, quitarUnoDelCarrito, devolverStock } from '../manejoAPI';

export default function Carrito() {
    const [items, setItems] = useState([]);
    const [cargando, setCargando] = useState(true);

    const cargar = async () => {
        try {
            const datos = await obtenerCompras();
            setItems(datos);
        } catch (error) {
            console.error('Error al cargar el carrito:', error);
            alert('Error de conexión: ' + error.message);
        } finally {
            setCargando(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            cargar();
        }, [])
    );

    const handleEliminar = async (item) => {
        try {
            const actualizado = await quitarUnoDelCarrito(item);
            setItems((actuales) =>
                actualizado
                    ? actuales.map((i) => (i.id === item.id ? actualizado : i))
                    : actuales.filter((i) => i.id !== item.id)
            );
        } catch (error) {
            alert('No se pudo quitar: ' + error.message);
            return;
        }

        try {
            await devolverStock(item.productoId);
        } catch (error) {
            alert('Se quitó del carrito pero no se pudo devolver el stock: ' + error.message);
        }
    };

    const total = items.reduce((suma, item) => suma + item.precio * item.cantidad, 0);

    if (cargando) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;

    if (items.length === 0) {
        return (
            <View style={styles.vacio}>
                <Text style={styles.textoVacio}>Tu carrito está vacío.</Text>
            </View>
        );
    }

    return (
        <View style={styles.pantalla}>
            <ScrollView contentContainerStyle={styles.container}>
                {items.map((item) => (
                    <View key={item.id} style={styles.card}>
                        <Image source={{ uri: item.imagen }} style={styles.imagen} />
                        <View style={styles.info}>
                            <Text style={styles.nombre}>{item.nombre}</Text>
                            <Text style={styles.detalle}>
                                ${item.precio} x {item.cantidad}
                            </Text>
                            <Text style={styles.subtotal}>
                                ${item.precio * item.cantidad}
                            </Text>
                        </View>
                        <Pressable style={styles.botonEliminar} onPress={() => handleEliminar(item)}>
                            <Text style={styles.textoEliminar}>Quitar 1</Text>
                        </Pressable>
                    </View>
                ))}
            </ScrollView>

            <View style={styles.footer}>
                <Text style={styles.total}>Total: ${total}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
    },
    container: {
        padding: 16,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 12,
        marginBottom: 12,
        borderRadius: 8,
        elevation: 2,
    },
    imagen: {
        width: 70,
        height: 70,
        borderRadius: 8,
        marginRight: 12,
    },
    info: {
        flex: 1,
    },
    nombre: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    detalle: {
        color: '#666',
        marginTop: 2,
    },
    subtotal: {
        fontSize: 15,
        fontWeight: 'bold',
        marginTop: 4,
    },
    botonEliminar: {
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 6,
        backgroundColor: 'blue',
    },
    textoEliminar: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 13,
    },
    footer: {
        padding: 16,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#ddd',
    },
    total: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'right',
    },
    vacio: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textoVacio: {
        fontSize: 16,
        color: '#666',
    },
});