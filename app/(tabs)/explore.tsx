import { Image } from 'react-native';
import { Platform, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';


import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';
import { Button } from '@react-navigation/elements';

export default function TabTwoScreen() {

  const [img, setImg] = useState<string | null>(null);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center"}}>

      <Button onPress={async () => {

        const r = await ImagePicker.launchImageLibraryAsync();

        if (!r.canceled) setImg(r.assets[0].uri);

      }}

      style={{ width: 300, height: 100, backgroundColor: "blue", marginBottom: 50}}
      
      >Select BarCode</Button>

      <View style={{ justifyContent: "center"}}>
      {img && (
        <Image source={{ uri: img }}
        style={{ width: 300, height: 200 }}
        resizeMode="contain"
        />
      )};
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
