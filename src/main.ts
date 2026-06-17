import "./styles.css";
import { createApp } from "./ui/app";
import { validateLocales } from "./i18n";

validateLocales();

const root = document.getElementById("app");
if (root) createApp(root);
