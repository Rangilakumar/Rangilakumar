/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import StackNavigation from './src/navigation/StackNavigation'

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (

    <StackNavigation/>
  );
}




export default App;
