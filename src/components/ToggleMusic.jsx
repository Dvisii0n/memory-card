export default function ToggleMusic({ active, play, stop }) {
	return (
		<button
			style={
				active
					? { backgroundColor: "#db2e284f" }
					: { backgroundColor: "#030407" }
			}
			className="music-btn"
			onClick={active ? stop : play}
		>
			Music
		</button>
	);
}
