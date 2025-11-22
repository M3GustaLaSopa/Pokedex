import React, { useState } from 'react';
import { View, Text, Pressable, Linking, Image, StyleSheet } from 'react-native';

type CarCardProps = {
  nombre: string;
  descripcion: string;
  url: string;
  img: string;
};

const CarCard = ({ nombre, descripcion, url, img }: CarCardProps) => {
  const [abierto, setAbierto] = useState(false);

  return (
    <Pressable
      onPress={() => setAbierto(!abierto)}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]}
    >
      <View style={styles.banner}>
        {}
        <Image source={{ uri: img }} style={styles.bannerImg} />
        <Text style={styles.bannerText}>{nombre}</Text>
      </View>

      <Text style={styles.desc}>{descripcion}</Text>

      {abierto && (
        <View style={styles.row}>
          <Pressable onPress={() => Linking.openURL(url)} style={styles.btn}>
            <Text style={styles.btnText}>Ir al configurador</Text>
          </Pressable>
          <Text style={styles.hint}>Toca la tarjeta para contraer</Text>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#1a1a1a', borderRadius: 16, padding: 12, borderWidth: 1, borderColor: '#2a2a2a' },
  banner: { height: 160, borderRadius: 12, overflow: 'hidden', justifyContent: 'flex-end' },
  bannerImg: { ...StyleSheet.absoluteFillObject, width: undefined, height: undefined },
  bannerText: { color: 'white', fontSize: 18, fontWeight: '700', padding: 12, backgroundColor: 'rgba(0,0,0,0.35)' },
  desc: { color: '#d0d0d0', marginTop: 8 },
  row: { marginTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  btn: { paddingVertical: 8, paddingHorizontal: 12, backgroundColor: '#e10600', borderRadius: 10 },
  btnText: { color: 'white', fontWeight: '700' },
  hint: { color: '#8a8a8a', fontSize: 12 },
});

export default CarCard;
