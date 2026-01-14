module.exports = function (api) {
  api.cache(true);
  const nativewindBabel = require('nativewind/babel');
  return {
    presets: ['module:@react-native/babel-preset'],
    plugins: [
      ...nativewindBabel().plugins,
    ],
  };
};
