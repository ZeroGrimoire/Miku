const { getDefaultConfig } = require('expo/metro-config');

/**
 * Metro configuration for React Native
 * https://docs.expo.dev/guides/customizing-metro/
 *
 * This configuration enables SVG file imports as React components
 * using react-native-svg-transformer
 */
const config = getDefaultConfig(__dirname);

// Configure SVG transformer
config.transformer = {
  ...config.transformer,
  babelTransformerPath: require.resolve('react-native-svg-transformer'),
};

// Configure resolver to treat SVG files as source files (not assets)
config.resolver = {
  ...config.resolver,
  assetExts: config.resolver.assetExts.filter((ext) => ext !== 'svg'),
  sourceExts: [...config.resolver.sourceExts, 'svg'],
};

module.exports = config;
