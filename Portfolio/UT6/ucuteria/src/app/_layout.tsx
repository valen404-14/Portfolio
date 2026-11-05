import { Stack, useRouter } from 'expo-router';
import { View, StyleSheet, Pressable, Text } from 'react-native';

function BotonesHeader({ mostrarInicio = true }: { mostrarInicio?: boolean }) {
  const router = useRouter();

  return (
    <View style={styles.botones}>
      {mostrarInicio && (
        <Pressable style={styles.boton} onPress={() => router.navigate('/')}>
          <Text style={styles.textoBoton}>Inicio</Text>
        </Pressable>
      )}
      <Pressable style={styles.boton} onPress={() => router.push('/Carrito' as any)}>
        <Text style={styles.textoBoton}>Carrito</Text>
      </Pressable>
    </View>
  );
}

export default function Layout() {
  return (
    <View style={styles.fondo}>
      <View style={styles.app}>
        <Stack
          screenOptions={{
            headerRight: () => <BotonesHeader />,
          }}
        >
          <Stack.Screen
            name="index"
            options={{
              title: 'Ucutería',
              headerRight: () => <BotonesHeader mostrarInicio={false} />,
            }}
          />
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