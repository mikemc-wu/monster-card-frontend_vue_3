import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
	plugins: [
		vue(),
	],
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url))
		},
	},
	css: {
		modules: {
			localsConvention: "camelCaseOnly"
		},
		preprocessorOptions: {
			scss: {
				additionalData: `
				@use "/src/scss/animations.scss";
				`
			}
		}
	}
});
