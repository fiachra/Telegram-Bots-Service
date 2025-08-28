import { config as baseConfig } from '@mai-mono/eslint-config/base';

export default [
  ...baseConfig,
  {
    rules: {
      'turbo/no-undeclared-env-vars': 'off',
    },
  },
];
