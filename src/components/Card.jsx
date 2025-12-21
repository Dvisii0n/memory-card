import Tilt from "react-parallax-tilt";

export default function Card({ imgId, imgLink, onClick }) {
	return (
		<Tilt>
			<div className="card" onClick={(e) => onClick(imgId)}>
				<img
					src={imgLink}
					alt="tarot-card"
					loading="lazy"
					width="105px"
				/>
			</div>
		</Tilt>
	);
}
