const app = {
    currentScreen: 'main-menu',

    // Game 1 State
    g1: {
        timer: null,
        timeLeft: 30,
        level: 0,
        score: 0,
        data: [
            { word: "책", img: "https://loremflickr.com/800/800/book,library?lock=1", hint: "아이들이 공부하는 곳에 있는 것? / Хүүхдүүдийн сурдаг газар байдаг зүйл?" },
            { word: "카페", img: "https://loremflickr.com/800/800/cafe,coffee?lock=1", hint: "커피를 마시는 곳은? / Кофе уудаг газар?" },
            { word: "노래", img: "https://loremflickr.com/800/800/singing,stage?lock=1", hint: "그녀는 무엇을 하고 있습니까? / Тэр юу хийж байна вэ?" },
            { word: "선생님", img: "https://loremflickr.com/800/800/teacher,school?lock=1", hint: "학교에서 가르치는 사람은? / Хичээл заадаг хүн?" },
            { word: "미용사", img: "https://loremflickr.com/800/800/hairdresser,salon?lock=1", hint: "머리를 잘라주는 사람은? / Үс засдаг хүн?" },
            { word: "채소", img: "https://loremflickr.com/800/800/vegetables,salad?lock=1", hint: "건강에 좋은 음식은? / Эрүүл мэндэд сайн хоол хүнс?" },
            { word: "백화점", img: "https://loremflickr.com/800/800/mall,shopping?lock=1", hint: "물건을 사는 큰 가게는? / Том дэлгүүр?" },
            { word: "휴대폰", img: "https://loremflickr.com/800/800/smartphone,hand?lock=1", hint: "우리가 매일 쓰는 물건은? / Бидний байнга хэрэглэдэг зүйл?" },
            { word: "계란", img: "https://loremflickr.com/800/800/egg,breakfast?lock=1", hint: "아침으로 먹는 음식은? / Өглөөний цайнд иддэг зүйл?" },
            { word: "커피", img: "https://loremflickr.com/800/800/coffee,cup?lock=1", hint: "이것은 무엇입니까? / Энэ юу вэ?" }
        ]
    },

    // Game 2 State
    g2: {
        level: 0,
        lives: 3,
        data: [
            { word: "송혜교", missingIdxs: [1], img: "https://loremflickr.com/800/800/korean,actress?lock=1", category: "배우 / Жүжигчин" },
            { word: "이민호", missingIdxs: [2], img: "https://loremflickr.com/800/800/korean,actor?lock=1", category: "배우 / Жүжигчин" },
            { word: "박서준", missingIdxs: [1], img: "https://loremflickr.com/800/800/korean,actor?lock=2", category: "배우 / Жүжигчин" },
            { word: "차은우", missingIdxs: [1], img: "https://loremflickr.com/800/800/kpop,boy?lock=1", category: "가수, 배우 / Дуучин, Жүжигчин" },
            { word: "뉴진스", missingIdxs: [0], img: "https://loremflickr.com/800/800/kpop,girlgroup?lock=1", category: "걸그룹 / Охидын хамтлаг" },
            { word: "아이유", missingIdxs: [1], img: "https://loremflickr.com/800/800/kpop,girl?lock=1", category: "가수 / Дуучин" },
            { word: "지드래곤", missingIdxs: [1, 3], img: "https://loremflickr.com/800/800/kpop,boy?lock=2", category: "가수 / Дуучин" },
            { word: "정국", missingIdxs: [1], img: "https://loremflickr.com/800/800/kpop,boy?lock=3", category: "가수 / Дуучин" },
            { word: "방탄소년단", missingIdxs: [0, 3], img: "https://loremflickr.com/800/800/kpop,boygroup?lock=1", category: "보이그룹 / Хөвгүүдийн хамтлаг" },
            { word: "블랙핑크", missingIdxs: [1, 3], img: "https://loremflickr.com/800/800/kpop,girlgroup?lock=2", category: "걸그룹 / Охидын хамтлаг" }
        ]
    },

    // Navigation
    showScreen(id) {
        document.querySelectorAll('.screen').forEach(el => el.classList.add('hidden'));
        document.getElementById(id).classList.remove('hidden');
        this.currentScreen = id;
    },

    goHome() {
        this.clearG1Timer();
        this.showScreen('main-menu');
        document.getElementById('result-modal').classList.add('hidden');
    },

    startGame(type) {
        if (type === 1) {
            this.g1.level = 0;
            this.g1.score = 0;
            this.g1.timeLeft = 30;
            this.showScreen('game1-screen');
            this.loadG1Level();
        } else if (type === 2) {
            this.g2.level = 0;
            this.g2.lives = 3;
            this.showScreen('game2-screen');
            this.updateG2Lives();
            this.loadG2Level();
        }
    },

    showModal(title, msg) {
        const m = document.getElementById('result-modal');
        document.getElementById('result-title').innerText = title;
        document.getElementById('result-message').innerText = msg;
        m.classList.remove('hidden');
        if (title.includes("Баяр хүргэе")) {
            document.getElementById('result-title').style.color = 'var(--success)';
        } else {
            document.getElementById('result-title').style.color = 'var(--danger)';
        }
    },

    showFeedback(id, msg, isSuccess) {
        const el = document.getElementById(id);
        el.innerText = msg;
        el.className = 'feedback-message show ' + (isSuccess ? 'success' : 'error');
        setTimeout(() => {
            el.className = 'feedback-message';
        }, 1500);
    },

    // --- Game 1 Logic --- //
    loadG1Level() {
        if (this.g1.level >= this.g1.data.length) {
            this.clearG1Timer();
            this.showModal('Баяр хүргэе!', `Та бүх үеийг давлаа! Оноо: ${this.g1.score}`);
            return;
        }

        const current = this.g1.data[this.g1.level];
        document.getElementById('g1-level').innerText = (this.g1.level + 1);
        document.getElementById('g1-image').src = current.img;
        document.getElementById('g1-hint').innerText = current.hint;

        // Single Input for exact word matching
        const container = document.getElementById('g1-inputs');
        container.innerHTML = `<input type="text" id="g1-word-input" class="char-input" style="width:100%; max-width: 280px; text-transform:lowercase; font-size: 1.5rem;" placeholder="한국어로 쓰세요 / Солонгосоор бичнэ үү" autocomplete="off" />
        <button class="btn btn-primary" id="g1-submit-btn" style="margin-top: 1rem; width:100%; max-width: 280px; font-size: 1.1rem;">확인 / Шалгах</button>`;

        const input = document.getElementById('g1-word-input');
        const btn = document.getElementById('g1-submit-btn');

        input.focus();
        btn.onclick = () => this.checkG1Word(input.value.trim(), current.word, input);
        input.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') this.checkG1Word(input.value.trim(), current.word, input);
        });

        // Time decreases as level goes up (-2 sec per level min 15)
        let timeForLevel = 30 - (this.g1.level * 4);
        if (timeForLevel < 10) timeForLevel = 10;
        this.g1.timeLeft = timeForLevel;
        document.getElementById('g1-timer').innerText = this.g1.timeLeft + 's';

        this.startG1Timer();
    },

    startG1Timer() {
        this.clearG1Timer();
        this.g1.timer = setInterval(() => {
            this.g1.timeLeft--;
            document.getElementById('g1-timer').innerText = this.g1.timeLeft + 's';
            if (this.g1.timeLeft <= 0) {
                this.clearG1Timer();
                this.showModal('Цаг дууслаа!', `Таны оноо: ${this.g1.score}`);
            }
        }, 1000);
    },

    clearG1Timer() {
        if (this.g1.timer) clearInterval(this.g1.timer);
    },

    checkG1Word(val, correctWord, inputEl) {
        if (!val) return;
        if (val === correctWord) {
            inputEl.classList.add('correct');
            this.clearG1Timer();
            this.showFeedback('g1-feedback', 'Зөв байна! Дараагийн үе...', true);
            this.g1.score += 100 + (this.g1.timeLeft * 5);
            setTimeout(() => {
                this.g1.level++;
                this.loadG1Level();
            }, 1500);
        } else {
            inputEl.classList.add('wrong');
            this.showFeedback('g1-feedback', 'Буруу байна!', false);
            setTimeout(() => inputEl.classList.remove('wrong'), 500);
        }
    },

    // --- Game 2 Logic --- //
    updateG2Lives() {
        const hearts = document.querySelectorAll('.lives .heart');
        hearts.forEach((h, i) => {
            if (i < this.g2.lives) {
                h.classList.add('active');
            } else {
                h.classList.remove('active');
            }
        });
    },

    loadG2Level() {
        if (this.g2.level >= this.g2.data.length) {
            this.showModal('Сайн байна!', 'Та бүх оддыг таалаа!');
            return;
        }
        if (this.g2.lives <= 0) {
            this.showModal('Хожигдлоо', 'Таны амь дууслаа. Дахин оролдоно уу!');
            return;
        }

        const current = this.g2.data[this.g2.level];
        document.getElementById('g2-level').innerText = (this.g2.level + 1);
        document.getElementById('g2-image').src = current.img;
        document.getElementById('g2-category').innerText = current.category;

        const container = document.getElementById('g2-inputs');
        container.innerHTML = '';

        // Generate inputs
        Array.from(current.word).forEach((char, i) => {
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'char-input';
            input.maxLength = 1;
            input.dataset.idx = i;

            if (!current.missingIdxs.includes(i)) {
                input.value = char;
                input.readOnly = true;
                input.classList.add('prefilled');
            } else {
                input.dataset.correct = char;
                // Add event listener for auto-check
                input.addEventListener('keyup', (e) => {
                    if (e.key === 'Backspace' || e.key === 'Tab') return;
                    // Korean letters could take composition. Validate slightly delayed or check on Enter?
                    // Better to provide a check button, or check when all blanks are filled.
                });
            }
            container.appendChild(input);
        });

        const btn = document.createElement('button');
        btn.className = 'btn btn-secondary';
        btn.innerHTML = '확인 / Шалгах';
        btn.style.marginTop = '1rem';
        btn.onclick = () => this.checkG2Word();
        container.appendChild(btn);

        // Focus first blank
        const firstBlank = container.querySelector('input:not(.prefilled)');
        if (firstBlank) firstBlank.focus();
    },

    checkG2Word() {
        const current = this.g2.data[this.g2.level];
        const container = document.getElementById('g2-inputs');
        const inputs = container.querySelectorAll('input');

        let allCorrect = true;
        let anyEmpty = false;

        inputs.forEach((input) => {
            if (!input.classList.contains('prefilled')) {
                if (!input.value) {
                    anyEmpty = true;
                } else if (input.value !== input.dataset.correct) {
                    allCorrect = false;
                    input.classList.add('wrong');
                    setTimeout(() => input.classList.remove('wrong'), 500);
                } else {
                    input.classList.add('correct');
                }
            }
        });

        if (anyEmpty) {
            this.showFeedback('g2-feedback', 'Бүх нүдийг бөглөнө үү!', false);
            return;
        }

        if (allCorrect) {
            this.showFeedback('g2-feedback', 'Зөв байна!', true);
            setTimeout(() => {
                this.g2.level++;
                this.loadG2Level();
            }, 1500);
        } else {
            this.g2.lives--;
            this.updateG2Lives();

            if (this.g2.lives <= 0) {
                inputs.forEach((input) => {
                    if (!input.classList.contains('prefilled')) {
                        input.value = input.dataset.correct;
                        input.style.color = 'var(--danger)';
                    }
                });
                this.showFeedback('g2-feedback', 'Харамсалтай байна!', false);
                setTimeout(() => this.showModal('Хожигдлоо', `Таны амь дууслаа!\nЗөв хариу: ${current.word}`), 2000);
            } else {
                this.showFeedback('g2-feedback', 'Буруу байна!', false);
            }
        }
    }
};

window.app = app;
