document.addEventListener('DOMContentLoaded', () => {
    const competitors = [
        { name: 'aespa', img: 'https://picsum.photos/seed/1/400' },
        { name: 'IVE', img: 'https://picsum.photos/seed/2/400' },
        { name: 'NewJeans', img: 'https://picsum.photos/seed/3/400' },
        { name: 'LE SSERAFIM', img: 'https://picsum.photos/seed/4/400' },
        { name: '(G)I-DLE', img: 'https://picsum.photos/seed/5/400' },
        { name: 'Red Velvet', img: 'https://picsum.photos/seed/6/400' },
        { name: 'TWICE', img: 'https://picsum.photos/seed/7/400' },
        { name: 'BLACKPINK', img: 'https://picsum.photos/seed/8/400' },
        { name: 'ITZY', img: 'https://picsum.photos/seed/9/400' },
        { name: 'NMIXX', img: 'https://picsum.photos/seed/10/400' },
        { name: 'StayC', img: 'https://picsum.photos/seed/11/400' },
        { name: 'fromis_9', img: 'https://picsum.photos/seed/12/400' },
        { name: 'Kep1er', img: 'https://picsum.photos/seed/13/400' },
        { name: 'Billlie', img: 'https://picsum.photos/seed/14/400' },
        { name: 'Oh My Girl', img: 'https://picsum.photos/seed/15/400' },
        { name: 'Weeekly', img: 'https://picsum.photos/seed/16/400' },
    ];

    let currentRound = [];
    let nextRound = [];
    let roundNumber = 0;
    let matchNumber = 0;

    const roundTitle = document.getElementById('round-title');
    const progressBar = document.getElementById('progress-bar');
    const matchContainer = document.getElementById('match-container');
    const winnerContainer = document.getElementById('winner-container');
    const competitor1Div = document.getElementById('competitor-1');
    const competitor2Div = document.getElementById('competitor-2');
    const winnerDiv = document.getElementById('winner');
    const playAgainButton = document.getElementById('play-again');

    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function startGame() {
        shuffle(competitors);
        currentRound = [...competitors];
        roundNumber = 0;
        startRound();
    }

    function startRound() {
        matchNumber = 0;
        nextRound = [];
        let roundName = '';
        if (currentRound.length === 2) {
            roundName = 'Final';
        } else {
            roundName = `Round of ${currentRound.length}`;
        }
        roundTitle.textContent = roundName;
        updateProgressBar();
        showNextMatch();
    }

    function showNextMatch() {
        if (matchNumber * 2 >= currentRound.length) {
            currentRound = [...nextRound];
            if (currentRound.length > 1) {
                shuffle(currentRound);
                startRound();
            } else {
                showWinner();
            }
            return;
        }

        const competitor1 = currentRound[matchNumber * 2];
        const competitor2 = currentRound[matchNumber * 2 + 1];

        competitor1Div.querySelector('img').src = competitor1.img;
        competitor1Div.querySelector('p').textContent = competitor1.name;
        competitor2Div.querySelector('img').src = competitor2.img;
        competitor2Div.querySelector('p').textContent = competitor2.name;

        competitor1Div.onclick = () => selectWinner(competitor1);
        competitor2Div.onclick = () => selectWinner(competitor2);
    }

    function selectWinner(winner) {
        nextRound.push(winner);
        matchNumber++;
        updateProgressBar();
        showNextMatch();
    }

    function updateProgressBar() {
        const progress = (matchNumber * 2) / currentRound.length * 100;
        progressBar.style.width = `${progress}%`;
    }

    function showWinner() {
        matchContainer.classList.add('hidden');
        roundTitle.classList.add('hidden');
        winnerContainer.classList.remove('hidden');
        const winner = currentRound[0];
        winnerDiv.querySelector('img').src = winner.img;
        winnerDiv.querySelector('p').textContent = winner.name;
        document.getElementById('round-info').style.display = 'none';

    }

    playAgainButton.addEventListener('click', () => {
        winnerContainer.classList.add('hidden');
        matchContainer.classList.remove('hidden');
        roundTitle.classList.remove('hidden');
        document.getElementById('round-info').style.display = 'block';

        startGame();
    });

    startGame();
});