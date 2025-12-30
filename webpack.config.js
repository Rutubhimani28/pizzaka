const createExpoWebpackConfigAsync = require('@expo/webpack-config');
const crypto = require('crypto-browserify');
const stream = require('stream-browserify');

module.exports = async function (env, argv) {
    const config = await createExpoWebpackConfigAsync(env, argv);

    // Ensure config.resolve.fallback is an object if it's not defined
    config.resolve.fallback = config.resolve.fallback || {};

    // Add fallbacks for 'crypto' and 'stream' modules
    config.resolve.fallback.crypto = false;
    config.resolve.fallback.stream = false;

    return config;
};