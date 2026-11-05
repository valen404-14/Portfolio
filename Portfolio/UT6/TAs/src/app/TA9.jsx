import { StyleSheet, Text, View, Platform } from 'react-native';

export default function TA9() {
    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>API Platform</Text>
            <Text style={styles.texto}>Sistema operativo: {Platform.OS}</Text>
            <Text style={styles.texto}>Versión: {String(Platform.Version)}</Text>

            <View style={styles.caja}>
                <Text style={styles.textoCaja}>
                    {Platform.OS==='ios'?'Estas en ios':(Platform.OS==='android'?'Estás en Android':(Platform.OS==='web'?'Estás en web':'estás en otro sistema operativo'))}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 20,
        backgroundColor: Platform.select({
            ios: '#e8f1fb',
            android: '#e8fbe9',
            web: '#fbf3e8',
        }),
    },
    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Platform.OS === 'ios' ? 'blue' : 'darkgreen',
    },
    texto: {
        fontSize: 18,
        marginVertical: 4,
    },
    caja: {
        padding: 20,
        marginTop: 20,
        borderRadius: Platform.OS === 'ios' ? 20 : 4,
        backgroundColor: Platform.select({
            ios: 'dodgerblue',
            android: 'seagreen',
            web: 'darkorange',
        }),
        alignItems: 'center',
    },
    textoCaja: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});