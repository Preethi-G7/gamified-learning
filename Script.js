let stars = 0;

function updateStars() {
    const counter = document.getElementById('starCounter');
    if(counter) counter.innerHTML = `⭐ Stars: ${stars}`;
}

function growPlant() {
    const plant = document.querySelector('.plant-img');
    if(plant) plant.style.transform = `scale(${1 + stars*0.1})`;
}

function updateProgress(percentage) {
    const prog = document.querySelector('.progress');
    if(prog) prog.style.width = percentage + '%';
}

function startScene(sceneNumber) {
    switch(sceneNumber){
        case 1: sceneSunlight(); break;
        case 2: sceneWater(); break;
        case 3: sceneCO2(); break;
        case 4: miniQuiz(); break;
        case 5: showBadge(); break;
    }
}

function addCommonElements(html) {
    return `
        <div class="star-counter" id="starCounter">⭐ Stars: ${stars}</div>
        <div class="progress-bar"><div class="progress"></div></div>
        ${html}
    `;
}

function sceneSunlight() {
    document.body.innerHTML = addCommonElements(`
        <h2>Scene 1: Sunlight</h2>
        <img src="images/plant.png" class="plant-img">
        <p>What does the plant need to start making food?</p>
        <button onclick="correctAnswer('sun', 1)">☀️ Sunlight</button>
        <button onclick="wrongAnswer()">🍔 Burger</button>
        <button onclick="correctAnswer('sun', 1)">💧 Water</button>
    `);
    updateStars();
}

function sceneWater() {
    document.body.innerHTML = addCommonElements(`
        <h2>Scene 2: Water</h2>
        <img src="images/plant.png" class="plant-img">
        <p>What should Ria give the plant now?</p>
        <button onclick="correctAnswer('water', 2)">💧 Water</button>
        <button onclick="wrongAnswer()">🪨 Rock</button>
        <button onclick="wrongAnswer()">🌱 Soil</button>
    `);
    updateStars();
}

function sceneCO2() {
    document.body.innerHTML = addCommonElements(`
        <h2>Scene 3: Carbon Dioxide</h2>
        <img src="images/plant.png" class="plant-img">
        <p>Which gas helps the plant make food?</p>
        <button onclick="correctAnswer('co2', 3)">🌬️ Carbon Dioxide</button>
        <button onclick="wrongAnswer()">❌ Oxygen</button>
        <button onclick="wrongAnswer()">❌ Nitrogen</button>
    `);
    updateStars();
}

function correctAnswer(item, sceneNum){
    stars +=1;
    alert('Correct! 🌟');
    growPlant();
    updateStars();
    updateProgress(stars * 20); // Approx % progress
    if(sceneNum==1) startScene(2);
    else if(sceneNum==2) startScene(3);
    else if(sceneNum==3) startScene(4);
}

function wrongAnswer(){
    alert('Oops! Try again.');
}

function miniQuiz() {
    document.body.innerHTML = addCommonElements(`
        <h2>Mini Quiz</h2>
        <p>1. Plants make food using _______.</p>
        <button onclick="quizCorrect()">Photosynthesis</button>
        <button onclick="quizWrong()">Cooking</button>
        <button onclick="quizWrong()">Eating</button>
        
        <p>2. Plants release _______ during photosynthesis.</p>
        <button onclick="quizCorrect()">Oxygen</button>
        <button onclick="quizWrong()">Carbon Dioxide</button>
        
        <p>3. The green pigment in leaves is called _______.</p>
        <button onclick="quizCorrect()">Chlorophyll</button>
        <button onclick="quizWrong()">Hemoglobin</button>
    `);
    updateStars();
    updateProgress(80);
}

function quizCorrect(){
    stars += 1;
    alert('Correct! 🌟');
    updateStars();
    updateProgress(100);
    if(stars >= 6) startScene(5);
}

function quizWrong(){
    alert('Wrong! Try again.');
}

function showBadge(){
    document.body.innerHTML = `
        <h2>Congratulations! 🏅</h2>
        <p>You helped Ria teach the plant!</p>
        <p>Total Stars Earned: ${stars}</p>
        <img src="images/badge.png" class="plant-img">
        <button onclick="location.reload()">Play Again</button>
    `;
}
