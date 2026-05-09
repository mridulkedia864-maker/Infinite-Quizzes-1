// Data Sources
const subCategories = {
    gaming: [
        { id: "bgmi", name: "BGMI" },
        { id: "freefire", name: "Free Fire" }
    ],
    cricket: [
        { id: "ipl", name: "IPL" },
        { id: "t20", name: "T20" }
    ],
    anime: [
        { id: "demonslayer", name: "Demon Slayer" },
        { id: "jjk", name: "Jujutsu Kaisen" }
    ],
    coding: [
        { id: "c", name: "C Language" },
        { id: "cpp", name: "C++ Language" }
    ]
};

const quizDB = {
    bgmi: [
        { q: "What does BGMI stand for?", o: ["BattleGrounds Mobile India", "Battle Games Mobile India", "Basic Ground Mobile India", "Battle Global Mobile India"], a: 0 },
        { q: "Which company developed BGMI?", o: ["Tencent", "Krafton", "EA", "Activision"], a: 1 },
        { q: "What is the maximum number of players in a classic match?", o: ["50", "100", "120", "60"], a: 1 },
        { q: "Which map is the smallest in BGMI?", o: ["Erangel", "Miramar", "Livik", "Karakin"], a: 3 },
        { q: "What is the highest tier in BGMI?", o: ["Ace", "Conqueror", "Crown", "Diamond"], a: 1 },
        { q: "Which ammo does the AWM use?", o: ["7.62mm", "5.56mm", ".300 Magnum", "9mm"], a: 2 },
        { q: "How many players are in a squad?", o: ["2", "4", "5", "6"], a: 1 },
        { q: "Which map is a desert map?", o: ["Sanhok", "Erangel", "Miramar", "Vikendi"], a: 2 },
        { q: "What is the red zone?", o: ["Safe area", "Loot area", "Bombing area", "Healing area"], a: 2 },
        { q: "Which vehicle is exclusive to Sanhok?", o: ["Buggy", "Scooter", "Mirado", "Snowmobile"], a: 1 }
    ],
    freefire: [
        { q: "Who is the default male character in Free Fire?", o: ["Adam", "Alok", "Chrono", "Maxim"], a: 0 },
        { q: "What is the maximum HP of a character normally?", o: ["100", "150", "200", "250"], a: 2 },
        { q: "Which map is NOT in Free Fire?", o: ["Bermuda", "Purgatory", "Kalahari", "Erangel"], a: 3 },
        { q: "What does EP stand for?", o: ["Energy Points", "Extra Power", "Endurance Points", "Elite Points"], a: 0 },
        { q: "Which character has the 'Drop the Beat' ability?", o: ["K", "Alok", "Skyler", "Kelly"], a: 1 },
        { q: "How many players jump from the plane in classic mode?", o: ["50", "100", "60", "40"], a: 0 },
        { q: "Which weapon is a sniper rifle?", o: ["MP40", "M1887", "AWM", "AK"], a: 2 },
        { q: "What is a 'Gloo Wall' used for?", o: ["Healing", "Damage", "Protection", "Speed"], a: 2 },
        { q: "Which pet increases inventory space?", o: ["Poring", "Night Panther", "Robo", "Shiba"], a: 1 },
        { q: "What is the highest rank in ranked mode?", o: ["Heroic", "Grandmaster", "Master", "Diamond"], a: 1 }
    ],
    ipl: [
        { q: "Which team has won the most IPL titles?", o: ["Mumbai Indians & CSK", "KKR", "RCB", "SRH"], a: 0 },
        { q: "Who is the highest run-scorer in IPL history?", o: ["Rohit Sharma", "Virat Kohli", "David Warner", "Suresh Raina"], a: 1 },
        { q: "Which player has taken the most wickets in IPL?", o: ["Lasith Malinga", "Amit Mishra", "Yuzvendra Chahal", "Piyush Chawla"], a: 2 },
        { q: "In which year did IPL start?", o: ["2007", "2008", "2009", "2010"], a: 1 },
        { q: "Who hit the longest six in IPL history?", o: ["Chris Gayle", "Albie Morkel", "MS Dhoni", "AB de Villiers"], a: 1 },
        { q: "Which team won the first IPL?", o: ["CSK", "MI", "Rajasthan Royals", "Deccan Chargers"], a: 2 },
        { q: "Who scored the most runs in a single IPL season?", o: ["Virat Kohli", "David Warner", "Jos Buttler", "Shubman Gill"], a: 0 },
        { q: "What is the maximum number of overseas players allowed in playing XI?", o: ["3", "4", "5", "2"], a: 1 },
        { q: "Which bowler has the best bowling figures in an IPL match?", o: ["Alzarri Joseph", "Sohail Tanvir", "Adam Zampa", "Anil Kumble"], a: 0 },
        { q: "Who is known as 'Mr. IPL'?", o: ["Virat Kohli", "MS Dhoni", "Suresh Raina", "Rohit Sharma"], a: 2 }
    ],
    t20: [
        { q: "Who won the first ICC T20 World Cup?", o: ["Australia", "Pakistan", "India", "West Indies"], a: 2 },
        { q: "In which year was the first T20 international played?", o: ["2003", "2005", "2007", "2008"], a: 1 },
        { q: "Who hit 6 sixes in an over in a T20 WC match?", o: ["Chris Gayle", "Yuvraj Singh", "Kieron Pollard", "Herschelle Gibbs"], a: 1 },
        { q: "Which country has won the T20 World Cup twice first?", o: ["India", "Pakistan", "West Indies", "England"], a: 2 },
        { q: "What is the maximum overs a bowler can bowl in T20?", o: ["3", "4", "5", "6"], a: 1 },
        { q: "What is the powerplay duration in T20I?", o: ["4 overs", "5 overs", "6 overs", "10 overs"], a: 2 },
        { q: "Who has the highest individual score in T20Is?", o: ["Chris Gayle", "Aaron Finch", "Hazratullah Zazai", "Rohit Sharma"], a: 1 },
        { q: "Which bowler has the most wickets in T20Is?", o: ["Rashid Khan", "Tim Southee", "Shakib Al Hasan", "Lasith Malinga"], a: 1 },
        { q: "How many fielders are allowed outside the circle during powerplay?", o: ["2", "3", "4", "5"], a: 0 },
        { q: "Which team holds the record for highest team total in T20Is?", o: ["Afghanistan", "Nepal", "India", "Australia"], a: 1 }
    ],
    demonslayer: [
        { q: "What is Tanjiro's breathing style?", o: ["Water & Sun", "Fire & Water", "Thunder & Wind", "Stone & Sun"], a: 0 },
        { q: "Who is the Flame Hashira?", o: ["Giyu", "Sanemi", "Kyojuro", "Tengen"], a: 2 },
        { q: "What is Nezuko's blood demon art?", o: ["Exploding Blood", "Ice manipulation", "Thread manipulation", "Dream manipulation"], a: 0 },
        { q: "Who turned Nezuko into a demon?", o: ["Akaza", "Douma", "Muzan", "Kokushibo"], a: 2 },
        { q: "What animal is on Inosuke's head?", o: ["Bear", "Wolf", "Boar", "Lion"], a: 2 },
        { q: "Which Hashira is blind?", o: ["Gyomei", "Obanai", "Muichiro", "Sanemi"], a: 0 },
        { q: "What color is Zenitsu's Nichirin blade?", o: ["Blue", "Red", "Yellow", "Green"], a: 2 },
        { q: "Who is the Upper Rank 1 demon?", o: ["Douma", "Akaza", "Kokushibo", "Hantengu"], a: 2 },
        { q: "What is the name of Tanjiro's sword smith?", o: ["Haganezuka", "Kanamori", "Tecchin", "Kotetsu"], a: 0 },
        { q: "Which breathing style does Zenitsu use?", o: ["Wind", "Beast", "Thunder", "Sound"], a: 2 }
    ],
    jjk: [
        { q: "Who is the main protagonist of JJK?", o: ["Megumi Fushiguro", "Yuji Itadori", "Satoru Gojo", "Yuta Okkotsu"], a: 1 },
        { q: "What is the name of the King of Curses?", o: ["Mahito", "Jogo", "Sukuna", "Kenjaku"], a: 2 },
        { q: "What is Gojo's signature technique?", o: ["Ten Shadows", "Limitless", "Blood Manipulation", "Idle Transfiguration"], a: 1 },
        { q: "How many fingers of Sukuna exist?", o: ["10", "15", "20", "25"], a: 2 },
        { q: "What is Megumi's cursed technique?", o: ["Cursed Speech", "Ten Shadows", "Straw Doll", "Ratio Technique"], a: 1 },
        { q: "Who uses Cursed Speech?", o: ["Panda", "Maki", "Toge Inumaki", "Nobara"], a: 2 },
        { q: "What weapon does Maki primarily use initially?", o: ["Sword", "Spear", "Playful Cloud", "Bow"], a: 1 },
        { q: "What is Domain Expansion?", o: ["A physical attack", "A barrier technique", "A healing technique", "A summoning"], a: 1 },
        { q: "Who is Yuji's teacher?", o: ["Nanami", "Gojo", "Principal Yaga", "Mei Mei"], a: 1 },
        { q: "Which cursed spirit can manipulate souls?", o: ["Jogo", "Hanami", "Dagon", "Mahito"], a: 3 }
    ],
    c: [
        { q: "Who invented C language?", o: ["Dennis Ritchie", "Bjarne Stroustrup", "James Gosling", "Guido van Rossum"], a: 0 },
        { q: "Which is the correct format specifier for integer?", o: ["%f", "%d", "%c", "%s"], a: 1 },
        { q: "What does 'break' statement do?", o: ["Exits the program", "Exits the loop", "Skips an iteration", "Restarts the loop"], a: 1 },
        { q: "Which operator is used to get the address of a variable?", o: ["*", "&", "->", "&&"], a: 1 },
        { q: "What is the size of 'int' in a 32-bit compiler?", o: ["2 bytes", "4 bytes", "8 bytes", "1 byte"], a: 1 },
        { q: "What is an array?", o: ["A single variable", "Collection of different data types", "Collection of similar data types", "A pointer"], a: 2 },
        { q: "Which function is used to allocate memory dynamically?", o: ["malloc()", "alloc()", "create()", "new()"], a: 0 },
        { q: "What is the return type of main() normally?", o: ["void", "int", "char", "float"], a: 1 },
        { q: "Which symbol is used for a single-line comment in C?", o: ["/*", "#", "--", "//"], a: 3 },
        { q: "What is a pointer?", o: ["A keyword", "A variable holding an address", "A function", "An array"], a: 1 }
    ],
    cpp: [
        { q: "Who developed C++?", o: ["Dennis Ritchie", "Bjarne Stroustrup", "Ken Thompson", "Linus Torvalds"], a: 1 },
        { q: "C++ is a ___ programming language.", o: ["Procedural", "Object-Oriented", "Functional", "Both Procedural and Object-Oriented"], a: 3 },
        { q: "Which concept allows you to hide internal details?", o: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"], a: 3 },
        { q: "What is used to print output in C++?", o: ["cout", "cin", "printf", "print"], a: 0 },
        { q: "Which operator is used to resolve scope?", o: ["::", "->", ".", "&"], a: 0 },
        { q: "What is a virtual function?", o: ["A function without body", "A static function", "A function overridable in derived class", "An inline function"], a: 2 },
        { q: "Which keyword is used to inherit a class?", o: ["inherits", "extends", ":", "implements"], a: 2 },
        { q: "What happens when a new object is created?", o: ["Destructor is called", "Constructor is called", "Both are called", "Nothing"], a: 1 },
        { q: "What does 'cin' stand for?", o: ["Character in", "Class in", "Console input", "Code input"], a: 2 },
        { q: "Can a C++ class have multiple base classes?", o: ["Yes", "No", "Only if abstract", "Only 2"], a: 0 }
    ]
};

// DOM Elements
const authModalOverlay = document.getElementById('authModalOverlay');
const signInModal = document.getElementById('signInModal');
const signUpModal = document.getElementById('signUpModal');
const signInBtn = document.getElementById('signInBtn');
const signUpBtn = document.getElementById('signUpBtn');
const closeModals = document.querySelectorAll('.close-modal');

const homeView = document.getElementById('homeView');
const quizView = document.getElementById('quizView');
const resultView = document.getElementById('resultView');

const categoryCards = document.querySelectorAll('.category-card');
const configPanel = document.getElementById('configPanel');
const selectedCategoryTitle = document.getElementById('selectedCategoryTitle');
const subCategorySelect = document.getElementById('subCategorySelect');
const difficultySelect = document.getElementById('difficultySelect');
const startQuizBtn = document.getElementById('startQuizBtn');

const timerDisplay = document.getElementById('timerDisplay');
const timeSpan = timerDisplay.querySelector('span');
const progressBar = document.getElementById('progressBar');
const currentQNum = document.getElementById('currentQNum');
const questionText = document.getElementById('questionText');
const optionsGrid = document.getElementById('optionsGrid');
const nextQuestionBtn = document.getElementById('nextQuestionBtn');
const quizTopicBadge = document.getElementById('quizTopicBadge');
const quizDifficultyBadge = document.getElementById('quizDifficultyBadge');

const scoreDisplay = document.getElementById('scoreDisplay');
const accuracyDisplay = document.getElementById('accuracyDisplay');
const resultMessage = document.getElementById('resultMessage');
const playAgainBtn = document.getElementById('playAgainBtn');

// State
let selectedCategory = '';
let selectedSubCategory = '';
let selectedDifficulty = '';
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 300; // 5 minutes

// Modal Logic
const openModal = (modal) => {
    authModalOverlay.classList.add('active');
    signInModal.classList.add('hidden');
    signUpModal.classList.add('hidden');
    modal.classList.remove('hidden');
};

const closeModal = () => {
    authModalOverlay.classList.remove('active');
};

signInBtn.addEventListener('click', () => openModal(signInModal));
signUpBtn.addEventListener('click', () => openModal(signUpModal));
closeModals.forEach(btn => btn.addEventListener('click', closeModal));
authModalOverlay.addEventListener('click', (e) => {
    if (e.target === authModalOverlay) closeModal();
});

// Forms mock submit
document.getElementById('signInForm').addEventListener('submit', (e) => {
    e.preventDefault();
    closeModal();
    alert('Signed in successfully!');
});

document.getElementById('signUpForm').addEventListener('submit', (e) => {
    e.preventDefault();
    closeModal();
    alert('Account created successfully!');
});

// Category Selection Logic
categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        // Remove selection from all
        categoryCards.forEach(c => c.classList.remove('selected'));
        // Add to clicked
        card.classList.add('selected');

        selectedCategory = card.dataset.category;

        // Show config panel
        configPanel.classList.remove('hidden');
        selectedCategoryTitle.textContent = `${selectedCategory} Quiz Config`;

        // Populate subcategories
        subCategorySelect.innerHTML = '<option value="" disabled selected>-- Choose Topic --</option>';
        subCategories[selectedCategory].forEach(sub => {
            const option = document.createElement('option');
            option.value = sub.id;
            option.textContent = sub.name;
            subCategorySelect.appendChild(option);
        });

        // Reset selections
        difficultySelect.value = '';
        checkStartReady();
    });
});

const checkStartReady = () => {
    if (subCategorySelect.value && difficultySelect.value) {
        startQuizBtn.removeAttribute('disabled');
    } else {
        startQuizBtn.setAttribute('disabled', 'true');
    }
};

subCategorySelect.addEventListener('change', () => {
    selectedSubCategory = subCategorySelect.value;
    checkStartReady();
});

difficultySelect.addEventListener('change', () => {
    selectedDifficulty = difficultySelect.value;
    checkStartReady();
});

// Switch Views
const switchView = (viewToShow) => {
    [homeView, quizView, resultView].forEach(view => {
        view.classList.remove('active-view');
        view.classList.add('hidden');
    });
    viewToShow.classList.remove('hidden');
    viewToShow.classList.add('active-view');
};

// Start Quiz
startQuizBtn.addEventListener('click', () => {
    // Set Theme
    document.body.className = `theme-${selectedCategory}`;

    // Set State
    currentQuestions = quizDB[selectedSubCategory];
    currentQuestionIndex = 0;
    score = 0;
    timeLeft = 120; // 2 minutes for 10 questions

    // UI Update
    quizTopicBadge.textContent = subCategorySelect.options[subCategorySelect.selectedIndex].text;
    quizDifficultyBadge.textContent = selectedDifficulty;

    switchView(quizView);
    startTimer();
    loadQuestion();
});

// Timer Logic
const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
};

const startTimer = () => {
    clearInterval(timer);
    timerDisplay.classList.remove('warning');
    timeSpan.textContent = formatTime(timeLeft);

    timer = setInterval(() => {
        timeLeft--;
        timeSpan.textContent = formatTime(timeLeft);

        if (timeLeft <= 10) {
            timerDisplay.classList.add('warning');
        }

        if (timeLeft <= 0) {
            clearInterval(timer);
            endQuiz();
        }
    }, 1000);
};

// Quiz Logic
const loadQuestion = () => {
    nextQuestionBtn.classList.add('hidden');
    const currentQ = currentQuestions[currentQuestionIndex];

    currentQNum.textContent = currentQuestionIndex + 1;
    progressBar.style.width = `${((currentQuestionIndex + 1) / 10) * 100}%`;

    questionText.textContent = currentQ.q;
    optionsGrid.innerHTML = '';

    currentQ.o.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<span>${opt}</span> <i class="fa-solid fa-circle option-icon hidden"></i>`;
        btn.addEventListener('click', () => selectOption(btn, index, currentQ.a));
        optionsGrid.appendChild(btn);
    });
};

const selectOption = (selectedBtn, selectedIndex, correctIndex) => {
    // Disable all options
    const allOptions = optionsGrid.querySelectorAll('.option-btn');
    allOptions.forEach(btn => {
        btn.disabled = true;
        btn.style.cursor = 'default';
    });

    selectedBtn.classList.add('selected');

    // Show correct/wrong
    if (selectedIndex === correctIndex) {
        score++;
        selectedBtn.classList.remove('selected');
        selectedBtn.classList.add('correct');
        selectedBtn.querySelector('i').classList.remove('hidden', 'fa-circle');
        selectedBtn.querySelector('i').classList.add('fa-check-circle');
    } else {
        selectedBtn.classList.remove('selected');
        selectedBtn.classList.add('wrong');
        selectedBtn.querySelector('i').classList.remove('hidden', 'fa-circle');
        selectedBtn.querySelector('i').classList.add('fa-times-circle');

        // Highlight correct
        allOptions[correctIndex].classList.add('correct');
        allOptions[correctIndex].querySelector('i').classList.remove('hidden', 'fa-circle');
        allOptions[correctIndex].querySelector('i').classList.add('fa-check-circle');
    }

    nextQuestionBtn.classList.remove('hidden');

    // Change button text if last question
    if (currentQuestionIndex === 9) {
        nextQuestionBtn.innerHTML = 'See Results <i class="fa-solid fa-flag-checkered"></i>';
    } else {
        nextQuestionBtn.innerHTML = 'Next Question <i class="fa-solid fa-chevron-right"></i>';
    }
};

nextQuestionBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < 10) {
        loadQuestion();
    } else {
        endQuiz();
    }
});

const endQuiz = () => {
    clearInterval(timer);

    scoreDisplay.textContent = score;
    const accuracy = (score / 10) * 100;
    accuracyDisplay.textContent = `${accuracy}%`;

    if (accuracy >= 80) {
        resultMessage.textContent = "Outstanding! You're a true master.";
    } else if (accuracy >= 50) {
        resultMessage.textContent = "Good job! But there's room for improvement.";
    } else {
        resultMessage.textContent = "Keep practicing! You'll get better.";
    }

    switchView(resultView);
};

playAgainBtn.addEventListener('click', () => {
    // Reset to home
    document.body.className = '';

    // Reset selections visually
    categoryCards.forEach(c => c.classList.remove('selected'));
    configPanel.classList.add('hidden');
    subCategorySelect.value = '';
    difficultySelect.value = '';
    startQuizBtn.setAttribute('disabled', 'true');

    switchView(homeView);
});
