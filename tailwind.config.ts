import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1240px" },
    },
    extend: {
      /*
       * "Metroflex Uni" vem primeiro: se a licença for adquirida e o @font-face
       * adicionado, o site passa a usá-la sem nenhuma outra alteração.
       * Até lá, cai em Encode Sans Semi Condensed.
       */
      fontFamily: {
        sans: [
          "Metroflex Uni",
          "Encode Sans Semi Condensed",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "Metroflex Uni",
          "Encode Sans Semi Condensed",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        /*
         * Vermelho vivo de destaque — base rgb(232, 0, 15).
         * Saturação no máximo com a mesma luminosidade da versão anterior:
         * é o que dá vivacidade sem derrubar o contraste sobre o branco.
         */
        brand: {
          DEFAULT: "#E8000F",
          50: "#FFF1F1",
          100: "#FFD4D6",
          300: "#FF5C66",
          400: "#FF1F2B",
          500: "#E8000F",
          600: "#C0000C",
          700: "#940009",
        },
        /*
         * Cinza chumbo do manual da marca — fundo das seções escuras e
         * superfícies elevadas. Substituiu o grafite quase preto: a
         * identidade da Delservice aponta para cinza, não para preto.
         */
        ink: {
          DEFAULT: "#2A2B30",
          900: "#2A2B30",
          800: "#2F3035",
          700: "#35363C",
          600: "#3D3E45",
          500: "#4B4C55",
        },
        steel: {
          100: "#F4F4F5",
          200: "#E4E4E7",
          300: "#C9C9CE",
          400: "#9B9BA3",
          500: "#71717A",
          600: "#52525B",
          700: "#3F3F46",
        },
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "feed-scroll": {
          from: { transform: "translate3d(0, 0, 0)" },
          to: { transform: "translate3d(0, -50%, 0)" },
        },
        marquee: {
          from: { transform: "translate3d(0, 0, 0)" },
          to: { transform: "translate3d(-50%, 0, 0)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        /* Entrada da hero: subida curta com fade */
        "hero-rise": {
          from: { opacity: "0", transform: "translate3d(0, 22px, 0)" },
          to: { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
        /* Título surgindo de dentro da própria linha, atrás de máscara */
        "hero-mask": {
          from: { opacity: "0", transform: "translate3d(0, 105%, 0)" },
          to: { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
        /* Só opacidade: usada onde o elemento já tem transform próprio */
        "hero-fade": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "ring-spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        /* Luz correndo pela borda do painel de foto */
        "border-spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.35)", opacity: "0" },
          "100%": { transform: "scale(1.35)", opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.22s ease-out",
        "accordion-up": "accordion-up 0.22s ease-out",
        "feed-scroll": "feed-scroll var(--feed-duration, 48s) linear infinite",
        marquee: "marquee var(--marquee-duration, 34s) linear infinite",
        "fade-up": "fade-up 0.6s ease-out both",
        "hero-rise": "hero-rise 0.75s cubic-bezier(0.16, 1, 0.3, 1) both",
        "hero-mask": "hero-mask 0.95s cubic-bezier(0.16, 1, 0.3, 1) both",
        "hero-fade": "hero-fade 1.4s ease-out both",
        "ring-spin": "ring-spin 32s linear infinite",
        "border-spin": "border-spin 8s linear infinite",
        "pulse-ring": "pulse-ring 2.4s ease-out infinite",
      },
      boxShadow: {
        float: "0 18px 45px -18px rgba(0,0,0,0.45)",
        card: "0 24px 60px -32px rgba(0,0,0,0.35)",
        phone: "0 45px 90px -30px rgba(0,0,0,0.65)",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
