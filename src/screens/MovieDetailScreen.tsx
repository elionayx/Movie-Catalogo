import { View, Text, StyleSheet, Image } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { MOVIES } from '../data/movies';

export default function MovieDetailScreen() {
  const route: any = useRoute();

  const movie = MOVIES.find(
    (m) => m.id === route.params.movieId
  );

  if (!movie) return <Text>Filme não encontrado</Text>;

  return (
    <View style={styles.container}>
      <Image source={{ uri: movie.image }} style={styles.image} />

      <View style={styles.card}>
        <Text style={styles.title}>{movie.title}</Text>
        <Text style={styles.year}>{movie.year}</Text>
        <Text style={styles.description}>{movie.description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },

  image: {
    width: '100%',
    height: 250,
  },

  card: {
    backgroundColor: '#1E293B',
    marginTop: -20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },

  title: {
    fontSize: 22,
    color: '#FFF',
    fontWeight: 'bold',
  },

  year: {
    color: '#94A3B8',
    marginVertical: 10,
  },

  description: {
    color: '#CBD5F5',
  },
});