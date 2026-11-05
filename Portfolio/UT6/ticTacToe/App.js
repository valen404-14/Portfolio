import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity , Platform} from 'react-native';
import { useTicTacToe } from './TicTacToe';

export default function App() {
  const EMPTY_BOARD = Array.from({ length: 9 }).fill('_').join('');
  const game=useTicTacToe(EMPTY_BOARD);
  const board=game.board
  const player=game.activePlayer
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.titulo}>TIC TAC TOE</Text>
      {!game.isFinished&&<Text style={styles.cartel}>Jugador activo: {player}</Text>}
      {!game.isFinished&&<View style={styles.contenedor}>
        {[...board].map((element, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.casilla} 
            onPress={() => {
              if (element === '_' && !game.isFinished) {
                game.move(player, index);
              }
            }}
          >
            <Text style={styles.textoCasilla}>
              {element !== '_' ? element : ''}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      }
      {game.isFinished&&
      <View><Text style={styles.cartel}>Ganador: {game.winner||'Empate'}</Text><Text style={styles.cartel}>Perdedor: {game.loser||'Empate'}</Text>
        </View>}
      
      <TouchableOpacity onPress={() => game.restart()} style={styles.cartel}><Text>Resetear el juego.</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e2cbf1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contenedor: {
    width: 300,
    height: 300,
    backgroundColor: '#d01f87',
    flexDirection: 'row', 
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignContent: 'space-between',
  },
  casilla: {
    width: '33%',
    height: '33%',
    backgroundColor: '#ffc9e9',
    borderColor: '#d01f87',
    borderStyle: 'solid',
    borderWidth: 3,
  },
  textoCasilla: {
    fontSize: 70,
    fontWeight: 'bold',
    justifySelf: 'center',
    alignSelf: 'center',
    color: '#d01f87'
  },
  cartel:{
    borderColor: '#d01f87',
    borderStyle: 'solid',
    borderWidth: 3,
    padding: 5,
    borderRadius: 15,
    margin: 10,
    fontSize: 30,
    color: '#d01f87',
    backgroundColor: '#ffc9e9',
    fontFamily: Platform.OS === 'ios' ? 'Trebuchet MS' : 'sans-serif-medium',
  },
  titulo:{
    margin: 30,
    marginBottom:0,
    fontSize: 30,
    color: '#d01f87',
    fontWeight: '900',
    fontSize: 50,
  }
});
