import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import * as Location from 'expo-location';

export default function TA10() {
    const [ubicacion, setUbicacion] = useState(null);
    const [mensajeError, setMensajeError] = useState('');

    useEffect(() => {
        async function pedirUbicacion() {
            const { status } = await Location.requestForegroundPermissionsAsync();

            if (status !== 'granted') {
                setMensajeError('Permiso denegado: no se puede acceder a la ubicación');
                return;
            }

            try {
                const posicion = await Location.getCurrentPositionAsync({});
                setUbicacion(posicion);
            } catch (error) {
                setMensajeError('No se pudo obtener la ubicación');
            }
        }

        pedirUbicacion();
    }, []);

    return (
        <View style={styles.contenedor}>
            <Text style={styles.textoTA10}>Ubicación del dispositivo</Text>

            {mensajeError !== '' && (
                <View style={styles.cajaError}>
                    <Text style={styles.textoError}>{mensajeError}</Text>
                </View>
            )}

            {ubicacion && (
                <View style={styles.cajaInfo}>
                    <Text style={styles.texto}>Latitud: {ubicacion.coords.latitude}</Text>
                    <Text style={styles.texto}>Longitud: {ubicacion.coords.longitude}</Text>
                    <Text style={styles.texto}>Altitud: {ubicacion.coords.altitude}</Text>
                    <Text style={styles.texto}>Precisión: {ubicacion.coords.accuracy}</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 20,
        backgroundColor: '#e8f1fb',
    },
    textoTA10: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'blue',
        marginBottom: 20,
    },
    cajaInfo: {
        backgroundColor: '#fff',
        padding: 14,
        borderRadius: 5,
    },
    texto: {
        fontSize: 16,
        marginVertical: 4,
    },
    cajaError: {
        backgroundColor: 'red',
        padding: 14,
        borderRadius: 5,
    },
    textoError: {
        color: 'white',
        fontWeight: 'bold',
    },
});