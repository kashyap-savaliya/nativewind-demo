/**
 * CSS transformer for Metro
 * Handles CSS files by returning empty module
 * Babel plugin processes Tailwind classes
 */
const upstreamTransformer = require('@react-native/metro-babel-transformer');

module.exports.transform = function ({ src, filename, options }) {
  if (filename.endsWith('.css')) {
    return {
      output: [
        {
          type: 'js/module',
          data: {
            code: 'module.exports = {};',
            map: null,
          },
        },
      ],
    };
  }
  
  // Use default transformer for other files
  return upstreamTransformer.transform({ src, filename, options });
};
