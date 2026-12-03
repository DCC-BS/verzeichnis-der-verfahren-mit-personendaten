import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineNuxtConfig({
  extends: [join(__dirname, "node_modules/bs-dashboard-base")],

  compatibilityDate: "2025-01-01",

  css: ["~/assets/css/header.css"],

  runtimeConfig: {
    bsApiKey: process.env.NUXT_BS_API_KEY || "",
    feedback: {
      repo: "Feedback_Datenkatalog-Tools",
      repoOwner: "DCC-BS",
      project: "VVP",
      githubToken: process.env.FEEDBACK_GITHUB_TOKEN || "",
      label: "VVP",
    },
  },

  app: {
    baseURL: "/verzeichnis-der-verfahren-mit-personendaten/",
    head: {
      title: "Verzeichnis der Verfahren mit Personendaten",
      htmlAttrs: { lang: "de" },
    },
  },
});
