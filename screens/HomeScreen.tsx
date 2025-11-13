import React from 'react';
import { SafeAreaView, StatusBar, Text, StyleSheet } from 'react-native';
import CarList from '../components/CarList';
import { CARS } from '../data/cars';

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>Catálogo Porsche</Text>
      <Text style={styles.subtitle}>Toca una tarjeta para ver acciones</Text>
      <CarList cars={CARS} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  title: { color: 'white', fontSize: 24, fontWeight: '700', padding: 16, paddingBottom: 4 },
  subtitle: { color: '#c0c0c0', fontSize: 14, paddingHorizontal: 16, paddingBottom: 8 },
});

export default HomeScreen;
