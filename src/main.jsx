import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<nav>
			<div className="level">
				<span className="level-num">30 </span>Level
			</div>
			<div className="street-cred">
				<span className="cred-num">30 </span>Street Cred
			</div>
			<div className="title">memory_cards_v0.0.1</div>
		</nav>
		<div className="decor-top"></div>
		<App />
	</StrictMode>
);
