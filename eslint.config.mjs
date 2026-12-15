import next from "eslint-config-next";
const config = [
  { ignores: ["legacy/**", ".next/**", "node_modules/**", "playwright-report/**", "test-results/**"] },
  ...next,
];
export default config;
