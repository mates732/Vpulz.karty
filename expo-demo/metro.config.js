const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const { resolve } = require('metro-resolver');

const projectRoot = __dirname;
const config = getDefaultConfig(projectRoot);

// Force react-native-share to resolve to a safe shim so Expo Go doesn't look for a native module.
config.resolver = config.resolver || {};
config.resolver.alias = {
  ...(config.resolver.alias || {}),
  'react-native-share': path.resolve(projectRoot, 'shims/react-native-share.js'),
};
config.resolver.extraNodeModules = {
  ...(config.resolver.extraNodeModules || {}),
  'react-native-share': path.resolve(projectRoot, 'shims/react-native-share.js'),
};

// Hard override react-native-share resolution in case alias is ignored by cache.
const originalResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'react-native-share') {
    return {
      type: 'sourceFile',
      filePath: path.resolve(projectRoot, 'shims/react-native-share.js'),
    };
  }
  if (typeof originalResolveRequest === 'function') {
    return originalResolveRequest(context, moduleName, platform);
  }
  return resolve(context, moduleName, platform);
};

module.exports = config;
