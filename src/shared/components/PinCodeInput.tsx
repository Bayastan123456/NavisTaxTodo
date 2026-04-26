import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Colors } from '../theme/colors';

interface Props {
  code: string;
  length?: number;
}

export const PinCodeInput: React.FC<Props> = ({ code, length = 4 }) => {
  const codeArray = code.split('');
  
  return (
    <View style={styles.container}>
      {Array.from({ length }).map((_, index) => {
        const char = codeArray[index];
        const isFilled = char !== undefined;
        return (
          <View key={index} style={[styles.box, isFilled && styles.boxFilled]}>
            <Text style={styles.text}>{char || ''}</Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 20,
  },
  box: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: Colors.surfaceCard,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  boxFilled: {
    borderColor: Colors.primary,
    backgroundColor: Colors.white,
  },
  text: {
    fontSize: 24,
    fontWeight: '600',
    color: Colors.text,
  },
});
