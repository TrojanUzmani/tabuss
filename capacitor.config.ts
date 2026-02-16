import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.tabuss.app',
  appName: 'Tabuss',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
