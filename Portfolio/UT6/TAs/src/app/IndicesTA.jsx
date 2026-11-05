import { StyleSheet, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function IndicesTA() {
    const router = useRouter();

    return (
        <ScrollView style={styles.container}>
            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA1')}>
                <Text style={styles.texto}>TA1</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA2')}>
                <Text style={styles.texto}>TA2</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA3')}>
                <Text style={styles.texto}>TA3</Text>
            </TouchableOpacity>


            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA4')}>
                <Text style={styles.texto}>TA4</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA5')}>
                <Text style={styles.texto}>TA5</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA6')}>
                <Text style={styles.texto}>TA6</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA7')}>
                <Text style={styles.texto}>TA7</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA8')}>
                <Text style={styles.texto}>TA8</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA9')}>
                <Text style={styles.texto}>TA9</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA10')}>
                <Text style={styles.texto}>TA10</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA11')}>
                <Text style={styles.texto}>TA11</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA12')}>
                <Text style={styles.texto}>TA12</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA13')}>
                <Text style={styles.texto}>TA13</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA14')}>
                <Text style={styles.texto}>TA14</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.boton} onPress={() => router.push('/TA15')}>
                <Text style={styles.texto}>TA15</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    boton: {
        backgroundColor: 'blue',
        padding: 12,
        marginBottom: 10,
        borderRadius: 6,
        alignItems: 'center',
    },
    texto: {
        color: 'white',
        fontWeight: 'bold',
    },
});