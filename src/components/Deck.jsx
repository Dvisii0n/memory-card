import Card from "./Card";

export default function Deck({ cardLinksArr, onCardClick }) {
	return (
		<div className="deck">
			{cardLinksArr.map((item) => (
				<Card
					key={item.id}
					imgLink={item.link}
					onClick={onCardClick}
					imgId={item.id}
				/>
			))}
		</div>
	);
}
