// Midlertidig forside: viser bare de hentede events som tekst,
// så vi kan se, at appen får data fra backend. Kortet kommer senere.
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { useEvents } from '../hooks/useEvents';

export default function HomeScreen() {
  const { events, loading, error } = useEvents();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>Fejl: {error.message}</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.list}
      data={events}
      keyExtractor={(event) => event.id}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={styles.title}>{item.title}</Text>
          <Text>{item.venue} · {item.category}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  list: { flex: 1, paddingTop: 60 },
  item: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  title: { fontWeight: 'bold' },
});
