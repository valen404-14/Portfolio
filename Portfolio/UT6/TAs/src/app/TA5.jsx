import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useState } from 'react';

export default function TA5() {
    const listaImagenes = [{ src: 'https://tse3.mm.bing.net/th/id/OIP.Z2axCflGHEr7bGc_dv62qAHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', descripcion: 'foto1' },
    { src: 'https://tse2.mm.bing.net/th/id/OIP.U0CCAw0ctMNkHaWbdXnB8gHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', descripcion: 'foto2' },
    { src: 'https://tse1.mm.bing.net/th/id/OIP.dMkLEDmoJvE-6gAtfHJmJAHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', descripcion: 'foto3' },
    ]
    return (
        <ScrollView>
            {listaImagenes.map((z, index) => (
                <View key={index}>
                    <Image source={{ uri: z.src }} style={styles.imagenTA5} />
                    <Text>Descripción: {z.descripcion}</Text>
                </View>
            ))}
        </ScrollView>
    )
}

const styles = StyleSheet.create(
    {
        imagenTA5: {
            width: 300,
            height: 200,
            borderWidth: 10,
            margin: 5,
            borderColor: '#006a4e'
        }
    }
)