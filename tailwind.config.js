/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        wechat: {
          green: '#07C160',
          greenHover: '#06AD56',
          bg: '#EDEDED',
          sidebar: '#F7F7F7',
          sidebarDark: '#2E2E2E',
          chatBg: '#F5F5F5',
          chatBgDark: '#1E1E1E',
          bubbleSelf: '#95EC69',
          bubbleSelfDark: '#07C160',
          text: '#191919',
          textDark: '#E5E5E5',
          textSecondary: '#888888',
          border: '#E5E5E5',
          borderDark: '#3A3A3A',
        }
      },
    },
  },
  plugins: [],
}
