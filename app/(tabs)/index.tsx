import { Image } from 'expo-image';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {

  const today = new Date();

  const date = today.getDate();

  let day: string;

  let nextDay: string;

  if (date % 2 === 0) {
    day = "A";
    nextDay = "B";
  } else {
    day = "B";
    nextDay = "A";
  }

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.text}>Today day: {day}</Text>
        <Text style={styles.nextText}>Next day: {nextDay}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: "#000",
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  text: {
    fontSize: 50,
    fontWeight: 700,
    marginTop: 30,
    color: '#b3ff00',
  },
  nextText: {
    fontSize: 50,
    fontWeight: 700,
    marginTop: 30,
    color: '#b3ff00', 
  },
  textContainer: {
    width: 350,
    height: 250,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    borderRadius: 10,
    backgroundColor: 'rgb(0, 0, 0)',
    overflow: 'visible',
    // iOS shadow
    shadowColor: "#ff0000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
  },
});
