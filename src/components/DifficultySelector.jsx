export default function DifficultySelector({ difficultiesArr, onCLick }) {
	return (
		<div className="difficulty-selector">
			<p className="difficulty-header">Select difficulty</p>
			<div className="difficulty-btn-container">
				{difficultiesArr.map((difficulty) => {
					return (
						<button
							key={difficulty.id}
							className="difficulty-btn"
							onClick={(e) => onCLick(difficulty)}
						>
							{difficulty.name}
						</button>
					);
				})}
			</div>
		</div>
	);
}
