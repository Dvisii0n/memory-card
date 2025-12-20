export default function Card({ imgId, imgLink, onClick }) {
	return (
		<div className="card" onClick={(e) => onClick(imgId)}>
			<img src={imgLink} alt="tarot-card" width="120px" />
		</div>
	);
}
