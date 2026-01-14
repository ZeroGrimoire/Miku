import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import BarcodeSvg from '@/assets/images/barcode.svg';

type BarcodeIconProps = {
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
};

export function BarcodeIcon({ size = 24, color = '#999999', style }: BarcodeIconProps) {
  return <BarcodeSvg width={size} height={size} color={color} style={style} />;
}
