import React, { useEffect, useState } from 'react';
import { SafeAreaView, StatusBar, Text, StyleSheet } from 'react-native';
import CarList from '../components/CarList';
import { Car } from '../types';
import { REACT_APP_X_MASTER_KEY } from 'react-native-dotenv';

const HomeScreen = () => {
  const [cars, setCars] = useState<Car[]>([]);

  useEffect(() => {
    fetch('https://api.jsonbin.io/v3/b/691cb930ae596e708f613da4', {
      method: 'GET',
      headers: {
        'X-Master-Key': REACT_APP_X_MASTER_KEY,
      },
    })
      .then((response) => response.json())
      .then((result) => {
        setCars(result.record as Car[]);
      })
      .catch((error) => console.error('Error al cargar los datos:', error));
  }, []);

  if (!cars.length) {
    return <Text style={{ color: 'white', marginTop: 40, textAlign: 'center' }}>Cargando...</Text>;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>Catálogo Porsche</Text>
      <Text style={styles.subtitle}>Toca una tarjeta para ver acciones</Text>
      <CarList cars={cars} />
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  title: { color: 'white', fontSize: 24, fontWeight: '700', padding: 16, paddingBottom: 4 },
  subtitle: { color: '#c0c0c0', fontSize: 14, paddingHorizontal: 16, paddingBottom: 8 },
});

export default HomeScreen;
