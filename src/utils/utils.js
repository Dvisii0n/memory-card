const imgLinks = [
	{ id: 0, link: "https://i.ibb.co/dJpKHWj0/1000-92-19.jpg" },
	{ id: 1, link: "https://i.ibb.co/jvm3KLWk/1000-92-18.jpg" },
	{ id: 2, link: "https://i.ibb.co/kV34ZNvy/1000-92-17.jpg" },
	{ id: 3, link: "https://i.ibb.co/tTP3YVVS/1000-92-16.jpg" },
	{ id: 4, link: "https://i.ibb.co/RkL2m3vm/1000-92-15.jpg" },
	{ id: 5, link: "https://i.ibb.co/Mkc45SbJ/1000-92-14.jpg" },
	{ id: 6, link: "https://i.ibb.co/7Nr0xQx8/1000-92-13.jpg" },
	{ id: 7, link: "https://i.ibb.co/sdK3cn1c/1000-92-12.jpg" },
	{ id: 8, link: "https://i.ibb.co/FLB6QL05/1000-92-11.jpg" },
	{ id: 9, link: "https://i.ibb.co/R4TJ2p3s/1000-92-10.jpg" },
	{ id: 10, link: "https://i.ibb.co/vCGnvk99/1000-92-9.jpg" },
	{ id: 11, link: "https://i.ibb.co/XR8MkfV/1000-92-8.jpg" },
	{ id: 12, link: "https://i.ibb.co/Hf4HgrRR/1000-92-7.jpg" },
	{ id: 13, link: "https://i.ibb.co/ymQhwYbC/1000-92-6.jpg" },
	{ id: 14, link: "https://i.ibb.co/KzrJtxYN/1000-92-5.jpg" },
	{ id: 15, link: "https://i.ibb.co/twWndJ3W/1000-92-4.jpg" },
	{ id: 16, link: "https://i.ibb.co/m5sXrYZy/1000-92-3.jpg" },
	{ id: 17, link: "https://i.ibb.co/DHV8Hz66/1000-92-2.jpg" },
	{ id: 18, link: "https://i.ibb.co/3mwYQkN1/1000-92-1.jpg" },
	{ id: 19, link: "https://i.ibb.co/3t1Cr9G/1000-92.jpg" },
];

export function shuffle(array) {
	for (let i = array.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[array[i], array[j]] = [array[j], array[i]];
	}
	return array;
}

export function getCardLinks(cardCount, clickedCardsIds) {
	let arrIsValid = false;
	let finalArr = [];
	while (!arrIsValid) {
		const shuffledArr = shuffle(imgLinks);
		finalArr = [];

		for (let i = 0; i < cardCount; i++) {
			finalArr.push(shuffledArr[i]);
		}

		arrIsValid =
			clickedCardsIds.length === 0
				? true
				: finalArr.some((link) => !clickedCardsIds.includes(link.id));
	}

	return finalArr;
}
