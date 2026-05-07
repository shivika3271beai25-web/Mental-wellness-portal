// Positive thoughts array
const positiveThoughts = [
    "You are stronger than you know and braver than you believe.",
    "Every day is a fresh start. Take a deep breath and begin again.",
    "Your mental health is a priority. Your happiness is essential.",
    "It's okay to not be okay. You're human, and that's beautiful.",
    "You've survived 100% of your worst days. You're doing great!",
    "Be gentle with yourself. You're doing the best you can.",
    "Your feelings are valid, and so are you.",
    "Progress, not perfection. Every small step counts.",
    "You are worthy of love, especially from yourself.",
    "This too shall pass. Better days are coming.",
    "You matter. Your story matters. Keep going.",
    "It's okay to rest. You don't have to be productive all the time."
];

// Spin wheel function
function spinWheel() {
    const wheel = document.getElementById('wheel');
    const thoughtDisplay = document.getElementById('thoughtDisplay');
    const randomDeg = Math.floor(Math.random() * 360) + 1440; // At least 4 full rotations
    
    wheel.style.transform = `rotate(${randomDeg}deg)`;
    
    setTimeout(() => {
        const randomThought = positiveThoughts[Math.floor(Math.random() * positiveThoughts.length)];
        thoughtDisplay.innerHTML = `<p>"${randomThought}"</p>`;
        thoughtDisplay.style.animation = 'fadeIn 0.5s ease-in';
    }, 3000);
}
//Breathing
// let text = document.getElementById("breathText");

// function startBreathing() {
//   text.innerText = "Inhale...";
  
//   setTimeout(() => {
//     text.innerText = "Exhale...";
//   }, 3000);

//   setTimeout(startBreathing, 6000); // loop
// }
let breathingInterval = null;

function startBreathing() {
  const text = document.getElementById("breathText");

  if (!text) return;

  // prevent multiple loops
  if (breathingInterval) return;

  function cycle() {
    text.innerText = "Inhale...";

    setTimeout(() => {
      text.innerText = "Exhale...";
    }, 3000);
  }

  cycle(); // first run

  breathingInterval = setInterval(cycle, 6000);
}

function stopBreathing() {
  const text = document.getElementById("breathText");

  clearInterval(breathingInterval);
  breathingInterval = null;

  if (text) {
    text.innerText = "Click Start";
  }
}
// GAME
let randomNumber = Math.floor(Math.random() * 50) + 1;
let attempts = 0;

function checkGuess() {
  const input = document.getElementById("guessInput");
  const result = document.getElementById("guessResult");
  const attemptsText = document.getElementById("attemptsText");

  let guess = Number(input.value);

  if (!guess || guess < 1 || guess > 50) {
    result.innerText = "⚠️ Enter a number between 1 and 50";
    return;
  }

  attempts++;

  if (guess > randomNumber) {
    result.innerText = "📈 Too High!";
  } 
  else if (guess < randomNumber) {
    result.innerText = "📉 Too Low!";
  } 
  else {
    result.innerText = `🎉 Correct! Number was ${randomNumber}`;
  }

  attemptsText.innerText = `Attempts: ${attempts}`;
}

function resetGame() {
  randomNumber = Math.floor(Math.random() * 50) + 1;
  attempts = 0;

  document.getElementById("guessInput").value = "";
  document.getElementById("guessResult").innerText = "Game Reset! Start again.";
  document.getElementById("attemptsText").innerText = "";
}
// Quiz functionality
const quizQuestions = [
    {
        question: "How often have you been feeling anxious or worried lately?",
        options: ["Never", "Sometimes", "Often", "Always"],
        points: [10, 7, 4, 1]
    },
    {
        question: "How would you rate your sleep quality?",
        options: ["Excellent", "Good", "Fair", "Poor"],
        points: [10, 7, 4, 1]
    },
    {
        question: "How connected do you feel to others?",
        options: ["Very connected", "Somewhat connected", "Slightly disconnected", "Very disconnected"],
        points: [10, 7, 4, 1]
    },
    {
        question: "How often do you engage in activities you enjoy?",
        options: ["Daily", "Few times a week", "Rarely", "Never"],
        points: [10, 7, 4, 1]
    },
    {
        question: "How well are you managing stress?",
        options: ["Very well", "Well", "Struggling", "Not managing"],
        points: [10, 7, 4, 1]
    },
    {
        question: "How energetic do you feel during the day?",
        options: ["Very energetic", "Moderately energetic", "Low energy", "Exhausted"],
        points: [10, 7, 4, 1]
    },
    {
        question: "How positive do you feel about the future?",
        options: ["Very positive", "Somewhat positive", "Neutral", "Negative"],
        points: [10, 7, 4, 1]
    },
    {
        question: "How well can you concentrate on tasks?",
        options: ["Very well", "Well", "With difficulty", "Cannot concentrate"],
        points: [10, 7, 4, 1]
    },
    {
        question: "How satisfied are you with your life currently?",
        options: ["Very satisfied", "Satisfied", "Unsatisfied", "Very unsatisfied"],
        points: [10, 7, 4, 1]
    },
    {
        question: "How often do you practice self-care?",
        options: ["Daily", "Weekly", "Monthly", "Never"],
        points: [10, 7, 4, 1]
    }
];

let currentQuestion = 0;
let totalScore = 0;
let userAnswers = [];

function startQuiz() {
    currentQuestion = 0;
    totalScore = 0;
    userAnswers = [];
    document.getElementById('startBtn').style.display = 'none';
    document.getElementById('nextBtn').style.display = 'block';
    document.getElementById('quizResult').style.display = 'none';
    showQuestion();
}

function showQuestion() {
    const question = quizQuestions[currentQuestion];
    document.getElementById('questionText').textContent = `Question ${currentQuestion + 1}: ${question.question}`;
    
    const optionsHtml = question.options.map((option, index) => 
        `<button class="answer-option" onclick="selectAnswer(${index})">${option}</button>`
    ).join('');
    
    document.getElementById('answerOptions').innerHTML = optionsHtml;
    
    // Update progress bar
    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
}

function selectAnswer(index) {
    const options = document.querySelectorAll('.answer-option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[index].classList.add('selected');
    userAnswers[currentQuestion] = index;
}

function nextQuestion() {
    if (userAnswers[currentQuestion] === undefined) {
        alert('Please select an answer before proceeding.');
        return;
    }
    
    totalScore += quizQuestions[currentQuestion].points[userAnswers[currentQuestion]];
    
    currentQuestion++;
    
    if (currentQuestion < quizQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById('answerOptions').innerHTML = '';
    document.getElementById('questionText').textContent = '';
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('quizResult').style.display = 'block';
    
    const percentage = Math.round((totalScore / 100) * 100);
    document.getElementById('scoreDisplay').textContent = `${percentage}%`;
    
    let message = '';
    if (percentage >= 80) {
        message = "Excellent! You're maintaining great mental wellness. Keep up the positive habits!";
    } else if (percentage >= 60) {
        message = "Good! You're doing well, but there's room for improvement. Consider incorporating more self-care activities.";
    } else if (percentage >= 40) {
        message = "Fair. You might be experiencing some challenges. Consider reaching out to friends or exploring our resources.";
    } else {
        message = "It seems you're going through a difficult time. Please consider seeking professional support. You don't have to face this alone.";
    }
    
    document.getElementById('resultMessage').textContent = message;
}

function resetQuiz() {
    currentQuestion = 0;
    totalScore = 0;
    userAnswers = [];
    document.getElementById('startBtn').style.display = 'block';
    document.getElementById('quizResult').style.display = 'none';
    document.getElementById('questionText').textContent = 'Ready to start your wellness check?';
    document.getElementById('answerOptions').innerHTML = '';
    document.getElementById('progressFill').style.width = '0%';
}

// Smooth scroll function
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

// Add fade-in animation
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.info-card, .stat-card, .issue-card, .help-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});


// tracks list (you can replace links later)
// ============================
// 🎵 MUSIC PLAYER (FINAL CLEAN)
// ============================

// one audio player
let audio = new Audio();

// tracks for each card (order matters!)
let tracks = [
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // card 1
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", // card 2
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", // card 3
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"  // card 4
];

// all play buttons
let buttons = document.querySelectorAll(".play-button");

// keep track of current playing index
let currentIndex = -1;

for (let i = 0; i < buttons.length; i++) {
    buttons[i].onclick = function () {

        // SAME BUTTON CLICKED AGAIN → PAUSE
        if (currentIndex === i && !audio.paused) {
            audio.pause();
            this.innerText = "▶";
            currentIndex = -1;
            return;
        }

        // PLAY NEW TRACK
        audio.src = tracks[i];
        audio.play();

        // reset all buttons
        for (let j = 0; j < buttons.length; j++) {
            buttons[j].innerText = "▶";
        }

        // update current button
        this.innerText = "⏸";
        currentIndex = i;
    };
}

// when song ends → reset button
audio.onended = function () {
    if (currentIndex !== -1) {
        buttons[currentIndex].innerText = "▶";
        currentIndex = -1;
    }
};
