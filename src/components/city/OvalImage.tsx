import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';

interface OvalImageProps {
  uri: string;
  width: number;
  height: number;
}

export function OvalImage({ uri, width, height }: OvalImageProps) {
  return (
    <View style={[styles.container, { width, height, borderRadius: height / 2 }]}>
      <Image
        source={{ uri }}
        style={styles.image}
        contentFit="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
