import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<nav>
			<span className="level">
				<span className="level-num">30 </span>Level
			</span>
			<span className="street-cred">
				<span className="cred-num">30 </span>Street Cred
			</span>
		</nav>
		<div className="decor-top"></div>
		<App />
	</StrictMode>
);
