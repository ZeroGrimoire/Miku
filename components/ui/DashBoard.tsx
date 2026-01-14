import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Board from '@/assets/dashboard.svg';

type DashBoardProps = {
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
};

export default function DashBoard({ size = 24, color = '#999999', style }: DashBoardProps) {
  return <Board width={size} height={size} color={color} style={style} />;
}