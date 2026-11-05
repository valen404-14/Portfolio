import { Stack, useRouter } from 'expo-router';
import { View, StyleSheet, Pressable, Text } from 'react-native';


export default function Layout() {
  return (
    <View style={styles.fondo}>
      <View style={styles.app}>
        <Stack>
          <Stack.Screen name="producto/[id]" options={{ title: 'Producto' }} />
          <Stack.Screen name="Carrito" options={{ title: 'Carrito' }} />
        </Stack>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    backgroundColor: '#e5e5e5',
    alignItems: 'center',
  },
  app: {
    flex: 1,
    width: '100%',
    maxWidth: 500,
    backgroundColor: '#f5f5f5',
  },
  botones: {
    flexDirection: 'row',
    gap: 8,
  },
  boton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    backgroundColor: 'blue',
  },
  textoBoton: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});