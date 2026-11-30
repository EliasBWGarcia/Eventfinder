import { StatusBar } from 'expo-status-bar';
import HomeScreen from './screens/HomeScreen';

// Navigation (React Navigation) kobles på her i en senere opgave.
export default function App() {
  return (
    <>
      <HomeScreen />
      <StatusBar style="auto" />
    </>
  );
}
