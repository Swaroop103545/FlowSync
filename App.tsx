import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Dashboard, FocusTimer } from './src/screens';
import MainNav from './src/navigation/MainNav';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <MainNav />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
