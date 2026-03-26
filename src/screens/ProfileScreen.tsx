import { View, Text, StyleSheet, Image } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/12225/12225773.png' }}
        style={styles.avatar}
      />

      <Text style={styles.name}>Carlos Silva</Text>
      <Text style={styles.subtitle}>Amante de filmes 🎬</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0F172A',
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  name: {
    fontSize: 20,
    color: '#FFF',
    marginTop: 10,
  },

  subtitle: {
    color: '#94A3B8',
  },
});