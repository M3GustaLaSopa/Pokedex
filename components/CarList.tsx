import React from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import CarCard from './CarCard';
import { Car } from '../types';

type CarListProps = {
  cars: Car[];
};

const CarList = ({ cars }: CarListProps) => {
  return (
    <FlatList
      data={cars}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      renderItem={({ item }) => <CarCard {...item} />}
    />
  );
};

const styles = StyleSheet.create({
  list: { padding: 16, paddingBottom: 32 },
});

export default CarList;
