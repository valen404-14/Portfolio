import { useRef, useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function TA13() {
    const [permiso, pedirPermiso] = useCameraPermissions();
    const [imagen, setImagen] = useState(null);
    const [error, setError] = useState('');
    const [camaraAbierta, setCamaraAbierta] = useState(false);
    const camaraRef = useRef(null);

    async function sacarFoto() {
        setError('');

        if (!permiso?.granted) {
            const respuesta = await pedirPermiso();
            if (!respuesta.granted) {
                setError('Permiso denegado: no se puede acceder a la cámara');
                return;
            }
        }

        setCamaraAbierta(true);
    }

    async function tomarFoto() {
        const foto = await camaraRef.current.takePictureAsync();
        setImagen(foto.uri);
        setCamaraAbierta(false);
    }

    if (camaraAbierta) {
        return (
            <View style={styles.camaraContenedor}>
                <CameraView ref={camaraRef} style={styles.camara} facing="back" />
                <View style={styles.botones}>
                    <TouchableOpacity onPress={tomarFoto} style={styles.boton}>
                        <Text>Sacar foto</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setCamaraAbierta(false)} style={styles.boton}>
                        <Text>Cancelar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.contenedor}>
            <TouchableOpacity onPress={sacarFoto} style={styles.boton}>
                <Text>Sacar una foto</Text>
            </TouchableOpacity>
            <Text>{error}</Text>
            {imagen && <Image source={{ uri: imagen }} style={{ width: 400, height: 300 }} />}
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 20,
        backgroundColor: '#e8f1fb',
    },
    boton: {
        backgroundColor: 'gray',
        padding: 10,
        borderRadius: 15,
        borderColor: 'black',
        borderWidth: 2,
        borderStyle: 'solid',
    },
    camaraContenedor: {
        flex: 1,
        backgroundColor: 'black',
    },
    camara: {
        flex: 1,
    },
    botones: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
        padding: 20,
    },
});