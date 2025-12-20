import { useState } from "react";
import DifficultySelector from "./components/DifficultySelector";
import Deck from "./components/Deck";
import { getCardLinks } from "./utils/utils.js";

function App() {
	const difficulties = [
		{ id: 0, name: "Easy", cardCount: 4, maxRounds: 6 },
		{ id: 1, name: "Medium", cardCount: 8, maxRounds: 8 },
		{ id: 2, name: "Hard", cardCount: 12, maxRounds: 10 },
	];

	const [selectedDifficulty, setSelectedDifficulty] = useState({});
	const [gameStart, setGameStart] = useState(false);
	const [gameOver, setGameOver] = useState(false);
	const [score, setScore] = useState(0);
	const [clickedCardsIds, setClickedCardsId] = useState([]);

	function selectDifficulty(difficulty) {
		setSelectedDifficulty(difficulty);
		setGameStart(true);
	}

	function checkClickedCards(cardId) {
		if (clickedCardsIds.includes(cardId)) {
			setGameOver(true);
		} else {
			setClickedCardsId([...clickedCardsIds, cardId]);
			setScore(score + 1);
		}
	}

	const cardLinks = getCardLinks(
		selectedDifficulty.cardCount,
		clickedCardsIds
	);

	if (gameOver) {
		return <h1>GAME OVER</h1>;
	} else if (score === selectedDifficulty.maxRounds) {
		return <h1>YOU WIN</h1>;
	}

	return (
		<>
			<h2>
				Score: {score}/{selectedDifficulty.maxRounds}
			</h2>
			{gameStart ? (
				<Deck
					cardLinksArr={cardLinks}
					onCardClick={checkClickedCards}
				/>
			) : (
				<DifficultySelector
					difficultiesArr={difficulties}
					onCLick={selectDifficulty}
				/>
			)}
		</>
	);
}

export default App;
