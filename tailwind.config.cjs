/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          10: "#e9edf5",
          20: "#dee4f0",
          30: "#bac8e0",
          40: "#224e9a",
          50: "#1f468b",
          60: "#1b3e7b",
        },
        neutral: {
         10:"#e9eae9",
         20:"#caccca",
         30:"#a1a3a0",
         40:"#757874",
         50:"#4b504b",
         60:"#242923"
        },
        text01: "#27303E",
        text02: "#606770",
        text03: "#969A9F",
        inputBg: "#edeef4",
        subText: "#3F4753",
        btnColor: "#F98D3E",
        btnHover: "#BB9171",
        btnDisabled: "#C9C9C9",
        whiteBg: "#FBFBFB",
        twitter: "#54ACEE",
        facebook: "#4C76BE",
        whatsapp: "#45D354",
      },
    },
    fontFamily: {
      inter: ["sans-serif"],
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false, // <== disable this!
  },
};
