import { defineConfig } from '@voidzero-dev/vite-plus';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    testTimeout: 30000, // 30 seconds for API calls
  }
});
