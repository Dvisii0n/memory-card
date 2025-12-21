export default function Restart({ playClick, onclick }) {
	return (
		<button
			className="restart-btn"
			onClick={() => {
				playClick();
				onclick();
			}}
		>
			Restart
		</button>
	);
}
