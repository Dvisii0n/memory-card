import { useState, useEffect } from "react";

export function Cursor() {
	const [position, setPosition] = useState({ x: 0, y: 0 });

	const offset = { x: -23, y: -31 };

	useEffect(() => {
		function handleMove(e) {
			setPosition({ x: e.clientX, y: e.clientY });
		}
		window.addEventListener("pointermove", handleMove);

		return () => window.removeEventListener("pointermove", handleMove);
	}, []);

	return (
		<div
			className="cursor"
			style={{
				transform: `translate(${position.x + offset.x}px, ${
					position.y + offset.y
				}px)`,
				pointerEvents: "none",
			}}
		></div>
	);
}
