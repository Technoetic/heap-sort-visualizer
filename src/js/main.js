import { App } from "./App.js";
import "../css/main.css";
import "../css/visualizer.css";
import "../css/code-panel.css";
import "../css/animations.css";

document.addEventListener("DOMContentLoaded", () => {
	const app = new App("#app");
	app.init();
});
