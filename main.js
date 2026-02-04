document.addEventListener('DOMContentLoaded', () => {
    const themeSwitcher = document.getElementById('theme-switcher');
    const body = document.body;

    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        body.classList.add(currentTheme);
    }

    themeSwitcher.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light-mode');
        } else {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode');
        }
    });
    const competitors = [
        { name: 'aespa', img: 'https://cms.billboard.co.kr/wp-content/uploads/2025/06/feature-aespa-women-in-music-billboard-2025-sami-drasin-1548.jpg-1024x677.webp' },
        { name: 'IVE', img: 'https://dimg.donga.com/wps/NEWS/IMAGE/2025/08/01/132113470.1.jpg' },
        { name: 'NewJeans', img: 'https://www.esquirekorea.co.kr/resources/online/online_image/2025/11/17/76985028-d8fe-4632-817c-535ad6568d66.jpg' },
        { name: 'LE SSERAFIM', img: 'https://i.namu.wiki/i/OQhok_NTFZZHyTntlt4LMVjHsW02Dgj4bAb9ezU6j8e8ZbRIFLAEbw-RyqNU7bp1qgbzrxu9twx8qBy2F8CkDsZxCnuQZ6aTCE-Mfe6f__q1wLYgUFUVmhDFb1PU0OpyQRaFzdvR3oI1hqUX1ZKwTA.webp' },
        { name: '(G)I-DLE', img: 'https://linefriendssquare.com/cdn/shop/files/MO_Brand_72a4eb45-4021-4146-8c66-248fd348db62.jpg?v=1748425863' },
        { name: 'Red Velvet', img: 'https://entertainimg.kbsmedia.co.kr/cms/uploads/PERSON_20210813171919_952004ed7eb6577d88333e70044167d0.jpg' },
        { name: 'TWICE', img: 'https://cdnweb01.wikitree.co.kr/webdata/editor/202203/14/img_20220314175341_5b6b6a26.webp' },
        { name: 'BLACKPINK', img: 'https://img.news-wa.com/img/upload/2025/08/08/NWC_20250808102951.jpg.webp' },
        { name: 'ITZY', img: 'https://cdn.joongboo.com/news/photo/201902/1327223_2034486_566.jpg' },
        { name: 'NMIXX', img: 'https://i.namu.wiki/i/RNjLBz7Chu8wMH2L3zsNgsPUvszxFfkPDKARQwM66ijs_zXB7YfOFHMLbKF3xsC42_pnewFWTlaMmM68ECDPew.webp' },
        { name: 'StayC', img: 'https://photo.newsen.com/news_photo/2021/04/24/202104241502172410_1.jpg' },
        { name: 'fromis_9', img: 'https://www.harpersbazaar.co.kr/resources/online/online_image/2025/05/21/a52d8a53-ca82-4464-a7db-c30526bd2e31.jpg' },
        { name: 'Kep1er', img: 'https://talkimg.imbc.com/TVianUpload/tvian/TViews/image/2025/01/13/dbdd6a4f-6f25-4a47-a445-35fedc763174.jpg' },
        { name: 'Billlie', img: 'https://i.namu.wiki/i/sUmD9XOJl6w_7EsfmfOhS_QM660o8tLyeBqeMnQQsmniJLVHq_D2UPaoH7BE7GgqknMLauLSYq4QMP2Z5LA0Dw.webp' },
        { name: 'Oh My Girl', img: 'https://image.ytn.co.kr/general/jpg/2021/0421/202104210918353895_d.jpg' },
        { name: 'Weeekly', img: 'https://i.namu.wiki/i/9sn8vqwfckvs--kIVkgyVrim5IAdUCzZUsxaneT5rXkDKBHyj8ldz-6CyU9n9nZUDCL2mAULMbPSpB8xHJXjmw.webp' },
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