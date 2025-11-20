import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
} from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import RecommendationsScreen from './src/screens/RecommendationsScreen';
import MyCropsScreen from './src/screens/MyCropsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import BottomNavigation from './src/components/BottomNavigation';
import StatusBarCustom from './src/components/StatusBarCustom';
import { globalStyles as styles } from './src/styles/styles';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('home');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeScreen />;
      case 'recommendations':
        return <RecommendationsScreen />;
      case 'crops':
        return <MyCropsScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#15803d" />
      <StatusBarCustom />
      {renderScreen()}
      <BottomNavigation
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
      />
    </SafeAreaView>
  );
}