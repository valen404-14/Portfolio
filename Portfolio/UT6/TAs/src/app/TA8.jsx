import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';

export default function TA8() {
    const [montado, setMontado] = useState(false);
    const { width, height } = useWindowDimensions();

    useEffect(() => {
        setMontado(true);
    }, []);

    if (!montado) return null;

    const esPantallaChica = width < 400;

    return (
        <View
            style={[
                styles.contenedor,
                { padding: esPantallaChica ? 10 : 30 },
            ]}
        >
            <Text style={[styles.titulo, { fontSize: esPantallaChica ? 20 : 32 }]}>
                API Dimensions
            </Text>
            <Text style={[styles.texto, { fontSize: esPantallaChica ? 14 : 20 }]}>
                Ancho: {Math.round(width)}
            </Text>
            <Text style={[styles.texto, { fontSize: esPantallaChica ? 14 : 20 }]}>
                Alto: {Math.round(height)}
            </Text>

            <View
                style={[
                    esPantallaChica ? styles.pantallaChica : styles.pantallaGrande,
                    { height: height * 0.2 },
                ]}
            >
                <Text style={esPantallaChica ? styles.textoPantallaChica : styles.textoPantallaGrande}>
                    {esPantallaChica ? 'Pantalla chica' : 'Pantalla grande'}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: '#e8f1fb',
    },
    titulo: {
        fontWeight: 'bold',
        color: 'blue',
    },
    texto: {
        marginVertical: 4,
    },
    pantallaChica: {
        width: '80%',
        backgroundColor: 'red',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        borderRadius: 8,
    },
    pantallaGrande: {
        width: '80%',
        backgroundColor: 'blue',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        borderRadius: 8,
    },
    textoPantallaChica: {
        color: 'white',
        fontSize: 14,
    },
    textoPantallaGrande: {
        color: 'white',
        fontSize: 20,
    },
});