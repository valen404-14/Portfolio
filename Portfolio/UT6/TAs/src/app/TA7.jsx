//https://www.omdbapi.com/?t=Home+Alone&apikey=d99ab18
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Image } from 'react-native';
import { useState } from 'react';

export default function TA7() {
    const [valor, setValor] = useState('');
    const [peli, setPeli] = useState(null);
    const [error, setError] = useState('');

    async function handleBuscar() {
        if (valor.trim() === '') return;
        setError('');
        setPeli(null);
        try {
            const response = await fetch(
                `https://www.omdbapi.com/?t=${valor}&apikey=d99ab18`
            );
            const data = await response.json();
            if (data.Response === 'False') {
                setError(data.Error);
                return;
            }
            setPeli(data);
        } catch (e) {
            setError('Error de conexión: ' + e.message);
        }
    }

    function handleChange(text) {
        setValor(text);
    }

    return (
        <View style={{ padding: 16 }}>
            <Text style={{ color: '#000', fontSize: 18, fontWeight: 'bold' }}>Buscar una película (título original):</Text>
            <TextInput
                placeholder="Ingrese su texto"
                value={valor}
                onChangeText={handleChange}
                style={styles.inputTA6}
            />
            <TouchableOpacity onPress={handleBuscar} style={styles.botonTA7}>
                <Text style={{ color: 'white' }}>Buscar</Text>
            </TouchableOpacity>

            {error !== '' && <Text style={styles.error}>{error}</Text>}

            {peli && (
                <View style={styles.resultado}>
                    {peli.Poster !== 'N/A' && (
                        <Image
                            source={{ uri: peli.Poster }}
                            style={styles.poster}
                            resizeMode="contain"
                        />
                    )}
                    <Text style={styles.titulo}>
                        {peli.Title} ({peli.Year})
                    </Text>
                    <Text style={styles.dato}>Género: {peli.Genre}</Text>
                    <Text style={styles.dato}>Director: {peli.Director}</Text>
                    <Text style={styles.dato}>Rating IMDb: {peli.imdbRating}</Text>
                    <Text style={styles.dato}>{peli.Plot}</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    inputTA6: {
        backgroundColor: '#a1caf1',
        padding: 10,
        margin: 5,
        borderRadius: 5,
    },
    botonTA7: {
        backgroundColor: 'blue',
        padding: 10,
        margin: 5,
        alignItems: 'center',
        borderRadius: 5,
    },
    error: {
        color: 'red',
        margin: 5,
    },
    resultado: {
        marginTop: 16,
        padding: 12,
        backgroundColor: '#fff',
        borderRadius: 8,
    },
    poster: {
        width: '100%',
        height: 300,
        marginBottom: 12,
    },
    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 6,
    },
    dato: {
        color: '#444',
        marginTop: 4,
    },
});