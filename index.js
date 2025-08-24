/**
 * @format
 */

import { AppRegistry } from 'react-native';
// import App from './App';
// import MusicScreen from './src/MusicScreen';
import App from './src/App'
import MusicScreen from './src/screens/MusicScreen';
import { name as appName } from './app.json';
import TodoScreen from './src/TodoScreen';
// import MusicCarousel from './src/MusicCarousel';

AppRegistry.registerComponent(appName, () => App);
