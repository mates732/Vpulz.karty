const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Allow imports from the shared root src folder (e.g., ../../src/cardGenerator)
config.watchFolders = [path.resolve(__dirname, '..', 'src')];

// Resolve node_modules from both the app and the repo root for shared packages
config.resolver.nodeModulesPaths = [
	path.resolve(__dirname, 'node_modules'),
	path.resolve(__dirname, '..', 'node_modules'),
];

module.exports = config;
