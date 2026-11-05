import { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function TA12() {
    const [imagen, setImagen] = useState(null);
    const [error, setError] = useState('');

    async function sacarFoto() {
        setError('');

        if (Platform.OS === 'web') {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });

                const video = document.createElement('video');
                video.srcObject = stream;
                video.autoplay = true;
                video.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:black;z-index:9999';

                const botonFoto = document.createElement('button');
                botonFoto.textContent = 'Sacar foto';
                botonFoto.style.cssText = 'position:fixed;bottom:30px;left:calc(50% - 110px);width:100px;padding:12px;z-index:10000';

                const botonCancelar = document.createElement('button');
                botonCancelar.textContent = 'Cancelar';
                botonCancelar.style.cssText = 'position:fixed;bottom:30px;left:calc(50% + 10px);width:100px;padding:12px;z-index:10000';

                function cerrar() {
                    stream.getTracks().forEach((t) => t.stop());
                    document.body.removeChild(video);
                    document.body.removeChild(botonFoto);
                    document.body.removeChild(botonCancelar);
                }

                botonFoto.onclick = () => {
                    const canvas = document.createElement('canvas');
                    canvas.width = video.videoWidth;
                    canvas.height = video.videoHeight;
                    canvas.getContext('2d').drawImage(video, 0, 0);
                    setImagen(canvas.toDataURL('image/jpeg'));
                    cerrar();
                };

                botonCancelar.onclick = cerrar;

                document.body.appendChild(video);
                document.body.appendChild(botonFoto);
                document.body.appendChild(botonCancelar);
            } catch (e) {
                setError('Permiso denegado: no se puede acceder a la cámara');
            }
            return;
        }

        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            setError('Permiso denegado: no se puede acceder a la cámara');
            return;
        }

        const resultado = await ImagePicker.launchCameraAsync({});
        if (!resultado.canceled) {
            setImagen(resultado.assets[0].uri);
        }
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
});