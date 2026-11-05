import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { useState } from 'react';

export default function TA4(){
    const listaImagenes=['https://tse3.mm.bing.net/th/id/OIP.Z2axCflGHEr7bGc_dv62qAHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
        'https://tse2.mm.bing.net/th/id/OIP.U0CCAw0ctMNkHaWbdXnB8gHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
        'https://tse1.mm.bing.net/th/id/OIP.dMkLEDmoJvE-6gAtfHJmJAHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3'
    ]
    const [imagenActual, setImagen] = useState(0);

    function handleChange(){
        let nuevoIndice = (imagenActual + 1) % listaImagenes.length;
        setImagen(nuevoIndice);
    }

    return(
        <View style={styles.container}>
            <Image source={{ uri: listaImagenes[imagenActual] }} style={styles.imagenTA4} />
            <TouchableOpacity onPress={handleChange} style={styles.boton}>
                <Text style={{ color: 'white' }}>Cambiar imagen</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginVertical: 10
    },
    imagenTA4: {
        width: 300,
        height: 200
    },
    boton: {
        backgroundColor: 'blue',
        padding: 10,
        marginTop: 10,
        borderRadius: 5
    }
});