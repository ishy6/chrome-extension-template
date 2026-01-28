import {
  defineConfig,
  presetUno,
  presetAttributify,
  presetIcons,
} from "unocss";

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({
      scale: 1.2,
      warn: true,
    }),
  ],
  shortcuts: {
    btn: "px-4 py-2 rounded inline-block bg-blue-600 text-white cursor-pointer hover:bg-blue-700 disabled:cursor-default disabled:bg-gray-600 disabled:opacity-50",
    "btn-primary": "bg-blue-600 hover:bg-blue-700",
    "btn-secondary": "bg-gray-600 hover:bg-gray-700",
  },
  theme: {
    colors: {
      primary: "#667eea",
      secondary: "#764ba2",
    },
  },
});
