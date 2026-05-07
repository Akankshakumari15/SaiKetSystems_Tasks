// 1. Data Structure
        const quizData = [
            {
                question: "Which language runs in a web browser?",
                options: ["Java", "C", "Python", "JavaScript"],
                correct: 3
            },
            {
                question: "What does CSS stand for?",
                options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs Sailboats"],
                correct: 1
            },
            {
                question: "What year was JavaScript launched?",
                options: ["1996", "1995", "1994", "none of the above"],
                correct: 1
            }
        ];

        // 2. State Variables
        let currentQuestion = 0;
        let score = 0;
        let selectedOption = null;

        const questionEl = document.getElementById('question-text');
        const optionsContainer = document.getElementById('options-container');
        const nextBtn = document.getElementById('next-btn');
        const progressEl = document.getElementById('progress');
        const quizBody = document.getElementById('quiz-body');

        // 3. Functions
        function loadQuestion() {
            selectedOption = null;
            nextBtn.disabled = true;
            
            const currentData = quizData[currentQuestion];
            questionEl.innerText = currentData.question;
            progressEl.innerText = `Question ${currentQuestion + 1} of ${quizData.length}`;
            
            optionsContainer.innerHTML = ''; // Clear old options
            
            currentData.options.forEach((option, index) => {
                const div = document.createElement('div');
                div.classList.add('option');
                div.innerText = option;
                div.onclick = () => selectOption(index, div);
                optionsContainer.appendChild(div);
            });
        }

        function selectOption(index, element) {
            // Remove 'selected' class from all options
            const allOptions = document.querySelectorAll('.option');
            allOptions.forEach(opt => opt.classList.remove('selected'));
            
            // Add 'selected' class to clicked option
            element.classList.add('selected');
            selectedOption = index;
            nextBtn.disabled = false; // Validation: Enable button only when selected
        }

        function handleNext() {
            // Check answer
            if (selectedOption === quizData[currentQuestion].correct) {
                score++;
            }

            currentQuestion++;

            if (currentQuestion < quizData.length) {
                loadQuestion();
            } else {
                showResults();
            }
        }

        function showResults() {
            quizBody.innerHTML = `
                <div class="score-area">
                    <h2>Quiz Completed!</h2>
                    <span class="score-number">${score} / ${quizData.length}</span>
                    <p>Great effort! You have successfully finished the quiz.</p>
                    <button id="next-btn" onclick="location.reload()">Restart Quiz</button>
                </div>
            `;
        }

        // Initialize Quiz
        loadQuestion();