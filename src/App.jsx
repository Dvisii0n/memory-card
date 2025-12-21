import { useState } from "react";
import DifficultySelector from "./components/DifficultySelector";
import Deck from "./components/Deck";
import useSound from "use-sound";
import { Cursor } from "./components/Cursor";
import ToggleMusic from "./components/ToggleMusic";
import Restart from "./components/Restart";

function App() {
	const difficulties = [
		{ id: 0, name: "Easy", cardCount: 4, maxRounds: 6 },
		{ id: 1, name: "Medium", cardCount: 8, maxRounds: 8 },
		{ id: 2, name: "Hard", cardCount: 12, maxRounds: 12 },
	];

	const [selectedDifficulty, setSelectedDifficulty] = useState({});
	const [gameStart, setGameStart] = useState(false);
	const [gameOver, setGameOver] = useState(false);
	const [score, setScore] = useState(0);
	const [clickedCardsIds, setClickedCardsId] = useState([]);

	const musicURL = "/music.mp3";
	const [isPlaying, setIsPlaying] = useState(false);
	const [play, { stop }] = useSound(musicURL, {
		volume: 0.25,
		onend: () => setIsPlaying(false),
	});

	const [playClick] = useSound("/click.mp3", {
		volume: 0.5,
	});

	const win = score === selectedDifficulty.maxRounds;

	function selectDifficulty(difficulty) {
		setSelectedDifficulty(difficulty);
		setGameStart(true);
	}

	function restart() {
		setGameStart(false);
		setGameOver(false);
		setScore(0);
		setClickedCardsId([]);
		setSelectedDifficulty({});
	}

	function checkClickedCards(cardId) {
		if (clickedCardsIds.includes(cardId) || win) {
			setGameOver(true);
		} else {
			setClickedCardsId([...clickedCardsIds, cardId]);
			setScore(score + 1);
		}
	}

	function playMusic() {
		play();
		setIsPlaying(true);
	}

	function stopMusic() {
		stop();
		setIsPlaying(false);
	}

	if (gameOver) {
		return (
			<>
				<Cursor />
				<div className="game-over">
					<p className="game-over-text">
						{win ? "YOU WON" : "YOU LOST"}
					</p>
					<Restart playClick={playClick} onclick={restart} />
				</div>
			</>
		);
	}

	return (
		<>
			<Cursor />

			{gameStart ? (
				<>
					<Deck
						score={score}
						difficulty={selectedDifficulty}
						clickedCardsIds={clickedCardsIds}
						onCardClick={checkClickedCards}
					/>
					<Restart playClick={playClick} onclick={restart} />
				</>
			) : (
				<>
					<ToggleMusic
						active={isPlaying}
						play={playMusic}
						stop={stopMusic}
					/>
					<DifficultySelector
						difficultiesArr={difficulties}
						onCLick={(difficulty) => {
							selectDifficulty(difficulty);
							playClick();
						}}
					/>
				</>
			)}
		</>
	);
}

export default App;
