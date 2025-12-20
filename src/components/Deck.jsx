import Card from "./Card";
import { getCardLinks } from "../utils/utils.js";

export default function Deck({
	score,
	difficulty,
	clickedCardsIds,
	onCardClick,
}) {
	const cardLinks = getCardLinks(difficulty.cardCount, clickedCardsIds);

	return (
		<div className="deck-container">
			<h2>
				Score: {score}/{difficulty.maxRounds}
			</h2>
			<div className="deck">
				{cardLinks.map((item) => (
					<Card
						key={item.id}
						imgLink={item.link}
						onClick={onCardClick}
						imgId={item.id}
					/>
				))}
			</div>
		</div>
	);
}
