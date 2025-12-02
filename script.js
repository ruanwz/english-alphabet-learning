// 字母数据 - 扩充小学三年级常用单词
const alphabetData = {
    'A': {
        phonetic: '/eɪ/',
        examples: [
            { word: 'Apple', emoji: '🍎', meaning: '苹果' },
            { word: 'Ant', emoji: '🐜', meaning: '蚂蚁' },
            { word: 'Animal', emoji: '🐾', meaning: '动物' },
            { word: 'Awesome', emoji: '🌟', meaning: '很棒的' }
        ]
    },
    'B': {
        phonetic: '/biː/',
        examples: [
            { word: 'Balloon', emoji: '🎈', meaning: '气球' },
            { word: 'Bee', emoji: '🐝', meaning: '蜜蜂' },
            { word: 'Book', emoji: '📚', meaning: '书' },
            { word: 'Beautiful', emoji: '🌺', meaning: '美丽的' }
        ]
    },
    'C': {
        phonetic: '/siː/',
        examples: [
            { word: 'Cat', emoji: '🐱', meaning: '猫' },
            { word: 'Cake', emoji: '🍰', meaning: '蛋糕' },
            { word: 'Car', emoji: '🚗', meaning: '汽车' },
            { word: 'Colorful', emoji: '🌈', meaning: '彩色的' }
        ]
    },
    'D': {
        phonetic: '/diː/',
        examples: [
            { word: 'Dog', emoji: '🐕', meaning: '狗' },
            { word: 'Duck', emoji: '🦆', meaning: '鸭子' },
            { word: 'Dance', emoji: '💃', meaning: '跳舞' },
            { word: 'Delicious', emoji: '🍕', meaning: '美味的' }
        ]
    },
    'E': {
        phonetic: '/iː/',
        examples: [
            { word: 'Egg', emoji: '🥚', meaning: '鸡蛋' },
            { word: 'Elephant', emoji: '🐘', meaning: '大象' },
            { word: 'Eye', emoji: '👁️', meaning: '眼睛' },
            { word: 'Excellent', emoji: '⭐', meaning: '优秀的' }
        ]
    },
    'F': {
        phonetic: '/ef/',
        examples: [
            { word: 'Fish', emoji: '🐟', meaning: '鱼' },
            { word: 'Flower', emoji: '🌺', meaning: '花' },
            { word: 'Friend', emoji: '👫', meaning: '朋友' },
            { word: 'Funny', emoji: '😄', meaning: '有趣的' }
        ]
    },
    'G': {
        phonetic: '/dʒiː/',
        examples: [
            { word: 'Grapes', emoji: '🍇', meaning: '葡萄' },
            { word: 'Goat', emoji: '🐐', meaning: '山羊' },
            { word: 'Game', emoji: '🎮', meaning: '游戏' },
            { word: 'Great', emoji: '👍', meaning: '很棒的' }
        ]
    },
    'H': {
        phonetic: '/eɪtʃ/',
        examples: [
            { word: 'Honey', emoji: '🍯', meaning: '蜂蜜' },
            { word: 'House', emoji: '🏠', meaning: '房子' },
            { word: 'Happy', emoji: '😊', meaning: '快乐的' },
            { word: 'Help', emoji: '🤝', meaning: '帮助' }
        ]
    },
    'I': {
        phonetic: '/aɪ/',
        examples: [
            { word: 'Ice cream', emoji: '🍦', meaning: '冰淇淋' },
            { word: 'Ice', emoji: '🧊', meaning: '冰' },
            { word: 'Idea', emoji: '💡', meaning: '想法' },
            { word: 'Interesting', emoji: '🤔', meaning: '有趣的' }
        ]
    },
    'J': {
        phonetic: '/dʒeɪ/',
        examples: [
            { word: 'Juice', emoji: '🥤', meaning: '果汁' },
            { word: 'Giraffe', emoji: '🦒', meaning: '长颈鹿' },
            { word: 'Jump', emoji: '🦘', meaning: '跳跃' },
            { word: 'Jungle', emoji: '🌴', meaning: '丛林' }
        ]
    },
    'K': {
        phonetic: '/keɪ/',
        examples: [
            { word: 'Kiwi', emoji: '🥝', meaning: '猕猴桃' },
            { word: 'King', emoji: '👑', meaning: '国王' },
            { word: 'Kite', emoji: '🪁', meaning: '风筝' },
            { word: 'Kind', emoji: '💝', meaning: '友善的' }
        ]
    },
    'L': {
        phonetic: '/el/',
        examples: [
            { word: 'Lion', emoji: '🦁', meaning: '狮子' },
            { word: 'Lemon', emoji: '🍋', meaning: '柠檬' },
            { word: 'Love', emoji: '❤️', meaning: '爱' },
            { word: 'Learn', emoji: '📖', meaning: '学习' }
        ]
    },
    'M': {
        phonetic: '/em/',
        examples: [
            { word: 'Mushroom', emoji: '🍄', meaning: '蘑菇' },
            { word: 'Mouse', emoji: '🐭', meaning: '老鼠' },
            { word: 'Moon', emoji: '🌙', meaning: '月亮' },
            { word: 'Music', emoji: '🎵', meaning: '音乐' }
        ]
    },
    'N': {
        phonetic: '/en/',
        examples: [
            { word: 'Milk', emoji: '🥛', meaning: '牛奶' },
            { word: 'Night', emoji: '🌙', meaning: '夜晚' },
            { word: 'Nest', emoji: '🪺', meaning: '鸟巢' },
            { word: 'Nice', emoji: '😊', meaning: '好的' }
        ]
    },
    'O': {
        phonetic: '/əʊ/',
        examples: [
            { word: 'Orange', emoji: '🍊', meaning: '橙子' },
            { word: 'Octopus', emoji: '🐙', meaning: '章鱼' },
            { word: 'Ocean', emoji: '🌊', meaning: '海洋' },
            { word: 'Open', emoji: '🚪', meaning: '打开' }
        ]
    },
    'P': {
        phonetic: '/piː/',
        examples: [
            { word: 'Penguin', emoji: '🐧', meaning: '企鹅' },
            { word: 'Pizza', emoji: '🍕', meaning: '披萨' },
            { word: 'Panda', emoji: '🐼', meaning: '熊猫' },
            { word: 'Play', emoji: '🎾', meaning: '玩耍' }
        ]
    },
    'Q': {
        phonetic: '/kjuː/',
        examples: [
            { word: 'Queen', emoji: '👸', meaning: '女王' },
            { word: 'Question', emoji: '❓', meaning: '问题' },
            { word: 'Quick', emoji: '⚡', meaning: '快速的' },
            { word: 'Quiet', emoji: '🤫', meaning: '安静的' }
        ]
    },
    'R': {
        phonetic: '/ɑːr/',
        examples: [
            { word: 'Rose', emoji: '🌹', meaning: '玫瑰' },
            { word: 'Robot', emoji: '🤖', meaning: '机器人' },
            { word: 'Rainbow', emoji: '🌈', meaning: '彩虹' },
            { word: 'Run', emoji: '🏃', meaning: '跑步' }
        ]
    },
    'S': {
        phonetic: '/es/',
        examples: [
            { word: 'Sun', emoji: '☀️', meaning: '太阳' },
            { word: 'Star', emoji: '⭐', meaning: '星星' },
            { word: 'Smile', emoji: '😊', meaning: '微笑' },
            { word: 'School', emoji: '🏫', meaning: '学校' }
        ]
    },
    'T': {
        phonetic: '/tiː/',
        examples: [
            { word: 'Tree', emoji: '🌳', meaning: '树' },
            { word: 'Tiger', emoji: '🐯', meaning: '老虎' },
            { word: 'Toy', emoji: '🧸', meaning: '玩具' },
            { word: 'Thank', emoji: '🙏', meaning: '谢谢' }
        ]
    },
    'U': {
        phonetic: '/juː/',
        examples: [
            { word: 'Umbrella', emoji: '☂️', meaning: '雨伞' },
            { word: 'Unicorn', emoji: '🦄', meaning: '独角兽' },
            { word: 'Under', emoji: '⬇️', meaning: '在...下面' },
            { word: 'Up', emoji: '⬆️', meaning: '向上' }
        ]
    },
    'V': {
        phonetic: '/viː/',
        examples: [
            { word: 'Violet', emoji: '💜', meaning: '紫色' },
            { word: 'Van', emoji: '🚐', meaning: '面包车' },
            { word: 'Vegetable', emoji: '🥬', meaning: '蔬菜' },
            { word: 'Visit', emoji: '🏠', meaning: '参观' }
        ]
    },
    'W': {
        phonetic: '/ˈdʌbəl.juː/',
        examples: [
            { word: 'Wolf', emoji: '🐺', meaning: '狼' },
            { word: 'Whale', emoji: '🐋', meaning: '鲸鱼' },
            { word: 'Water', emoji: '💧', meaning: '水' },
            { word: 'Wonderful', emoji: '✨', meaning: '精彩的' }
        ]
    },
    'X': {
        phonetic: '/eks/',
        examples: [
            { word: 'Xylophone', emoji: '🎵', meaning: '木琴' },
            { word: 'X-ray', emoji: '❌', meaning: 'X光' },
            { word: 'Box', emoji: '📦', meaning: '盒子' },
            { word: 'Six', emoji: '6️⃣', meaning: '六' }
        ]
    },
    'Y': {
        phonetic: '/waɪ/',
        examples: [
            { word: 'Yellow', emoji: '💛', meaning: '黄色' },
            { word: 'Yacht', emoji: '⛵', meaning: '游艇' },
            { word: 'Yummy', emoji: '😋', meaning: '美味的' },
            { word: 'Yes', emoji: '✅', meaning: '是的' }
        ]
    },
    'Z': {
        phonetic: '/zed/',
        examples: [
            { word: 'Zebra', emoji: '🦓', meaning: '斑马' },
            { word: 'Zero', emoji: '0️⃣', meaning: '零' },
            { word: 'Zoo', emoji: '🦁', meaning: '动物园' },
            { word: 'Zigzag', emoji: '⚡', meaning: '之字形' }
        ]
    }
};

// 应用状态
let currentLetterIndex = 0;
const letters = Object.keys(alphabetData);
let currentMode = 'learn';
let currentCaseMode = 'both'; // 'both', 'uppercase', 'lowercase'
let gameScore = 0;
let currentGameLetter = null;
let testQuestions = [];
let currentTestIndex = 0;
let testScore = 0;

// DOM 元素
const modeButtons = document.querySelectorAll('.mode-btn');
const modeContents = document.querySelectorAll('.mode-content');

// 初始化应用
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

function initializeApp() {
    setupModeSwitching();
    setupLearnMode();
    setupPracticeMode();
    setupGameMode();
    setupTestMode();
    createAlphabetGrid();
    updateLetterDisplay();

    // 确保语音列表已加载
    initializeSpeech();
}

function initializeSpeech() {
    if ('speechSynthesis' in window) {
        console.log('Speech synthesis supported');

        // 设置语音加载事件监听器
        speechSynthesis.onvoiceschanged = function () {
            const voices = speechSynthesis.getVoices();
            console.log('Voices loaded:', voices.length);
            if (voices.length > 0) {
                console.log('Available voices:', voices.slice(0, 3).map(v => `${v.name} (${v.lang})`));
                populateVoiceSelector(voices);
            }
        };

        // 初始获取语音列表
        const voices = speechSynthesis.getVoices();
        console.log('Initial voices count:', voices.length);
        if (voices.length > 0) {
            populateVoiceSelector(voices);
        }
    } else {
        console.log('Speech synthesis not supported - will use fallback hints');
    }
}

function populateVoiceSelector(voices) {
    const voiceSelect = document.getElementById('voice-select');
    if (!voiceSelect) return;

    // 清空现有选项
    voiceSelect.innerHTML = '<option value="">自动选择</option>';

    // 按语言分组语音
    const voicesByLanguage = {};
    voices.forEach(voice => {
        const lang = voice.lang;
        if (!voicesByLanguage[lang]) {
            voicesByLanguage[lang] = [];
        }
        voicesByLanguage[lang].push(voice);
    });

    // 按优先级排序语言
    const languageOrder = ['zh-CN', 'en-US', 'en-GB', 'zh-TW'];
    const sortedLanguages = Object.keys(voicesByLanguage).sort((a, b) => {
        const aIndex = languageOrder.indexOf(a);
        const bIndex = languageOrder.indexOf(b);
        if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
        if (aIndex !== -1) return -1;
        if (bIndex !== -1) return 1;
        return a.localeCompare(b);
    });

    // 创建选项
    sortedLanguages.forEach(lang => {
        const optgroup = document.createElement('optgroup');
        optgroup.label = getLanguageName(lang);

        voicesByLanguage[lang].forEach(voice => {
            const option = document.createElement('option');
            option.value = voice.name;
            option.textContent = `${voice.name} (${getLanguageName(lang)})`;

            // 高亮推荐的语音
            if (voice.name.toLowerCase().includes('tingting') ||
                voice.name.toLowerCase().includes('eddy') ||
                (voice.name.toLowerCase().includes('fred') && lang === 'en-US') ||
                (lang === 'en-US' && isRecommendedVoice(voice))) {
                option.textContent += ' ⭐';
                option.style.color = '#ff6b6b';
            }

            optgroup.appendChild(option);
        });

        voiceSelect.appendChild(optgroup);
    });

    // 恢复用户之前的选择
    const savedVoiceName = localStorage.getItem('preferredVoice');
    if (savedVoiceName) {
        voiceSelect.value = savedVoiceName;
    }
}

function getLanguageName(langCode) {
    const languageNames = {
        'zh-CN': '中文（普通话）',
        'zh-TW': '中文（繁体）',
        'en-US': '英语（美式）',
        'en-GB': '英语（英式）',
        'ja-JP': '日语',
        'ko-KR': '韩语',
        'fr-FR': '法语',
        'de-DE': '德语',
        'es-ES': '西班牙语',
        'it-IT': '意大利语',
        'ru-RU': '俄语'
    };
    return languageNames[langCode] || langCode;
}

function isRecommendedVoice(voice) {
    const name = voice.name.toLowerCase();
    return name.includes('samantha') ||
        name.includes('karen') ||
        name.includes('victoria') ||
        name.includes('susan') ||
        name.includes('zira') ||
        name.includes('fred') ||
        name.includes('eddy') ||
        (name.includes('google') && !name.includes('male'));
}

function handleVoiceSelection(event) {
    const selectedVoiceName = event.target.value;

    if (selectedVoiceName) {
        // 保存用户选择
        localStorage.setItem('preferredVoice', selectedVoiceName);
        console.log('User selected voice:', selectedVoiceName);

        // 测试新选择的语音
        testVoice(selectedVoiceName);
    } else {
        // 清除用户选择，使用自动选择
        localStorage.removeItem('preferredVoice');
        console.log('User cleared voice selection, using auto-selection');
    }
}

function testCurrentVoice() {
    const voiceSelect = document.getElementById('voice-select');
    const selectedVoiceName = voiceSelect.value;

    if (selectedVoiceName) {
        testVoice(selectedVoiceName);
    } else {
        // 测试当前自动选择的语音
        speakLetter('Hello');
    }
}

function testVoice(voiceName) {
    if (!('speechSynthesis' in window)) return;

    const voices = speechSynthesis.getVoices();
    const selectedVoice = voices.find(v => v.name === voiceName);

    if (!selectedVoice) {
        console.error('Voice not found:', voiceName);
        return;
    }

    const utterance = new SpeechSynthesisUtterance('Hello, this is a test of the voice.');
    utterance.voice = selectedVoice;
    utterance.lang = selectedVoice.lang;

    // 根据语言调整参数
    if (selectedVoice.lang.startsWith('zh')) {
        utterance.text = '你好，这是一个语音测试。';
        utterance.rate = 0.8;
        utterance.pitch = 1.1;
    } else {
        utterance.rate = 0.9;
        utterance.pitch = 1.0;
    }

    // 添加视觉反馈
    const testBtn = document.getElementById('test-voice');
    testBtn.textContent = '🔊 测试中...';
    testBtn.disabled = true;

    utterance.onend = () => {
        testBtn.textContent = '测试语音';
        testBtn.disabled = false;
    };

    utterance.onerror = () => {
        testBtn.textContent = '测试语音';
        testBtn.disabled = false;
    };

    speechSynthesis.speak(utterance);
}

// 模式切换功能
function setupModeSwitching() {
    modeButtons.forEach(button => {
        button.addEventListener('click', function () {
            const mode = this.dataset.mode;
            switchMode(mode);
        });
    });
}

function switchMode(mode) {
    // 更新按钮状态
    modeButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-mode="${mode}"]`).classList.add('active');

    // 更新内容显示
    modeContents.forEach(content => content.classList.remove('active'));
    document.getElementById(`${mode}-mode`).classList.add('active');

    currentMode = mode;

    // 模式特定的初始化
    if (mode === 'practice') {
        initializePracticeCanvas();
    } else if (mode === 'test') {
        initializeTest();
    }
}

// 学习模式功能
function setupLearnMode() {
    document.getElementById('prev-letter').addEventListener('click', previousLetter);
    document.getElementById('next-letter').addEventListener('click', nextLetter);
    document.getElementById('play-sound').addEventListener('click', playLetterSound);
    document.getElementById('test-voice').addEventListener('click', testCurrentVoice);
    document.getElementById('voice-select').addEventListener('change', handleVoiceSelection);

    // Case selection listeners
    document.querySelectorAll('input[name="display-case"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentCaseMode = e.target.value;
            updateLetterDisplay();

            // Sync with Game Mode controls
            const gameRadio = document.querySelector(`input[name="display-case-game"][value="${currentCaseMode}"]`);
            if (gameRadio) gameRadio.checked = true;

            updateGameLettersDisplay();
        });
    });
}

function createAlphabetGrid() {
    const grid = document.getElementById('letters-grid');
    grid.innerHTML = '';

    letters.forEach((letter, index) => {
        const button = document.createElement('button');
        button.className = 'letter-grid-item';
        button.textContent = letter;
        button.addEventListener('click', () => jumpToLetter(index));
        grid.appendChild(button);
    });
}

function updateLetterDisplay() {
    const currentLetter = letters[currentLetterIndex];
    const data = alphabetData[currentLetter];

    // Update case display classes
    const displayContainer = document.querySelector('.alphabet-display');
    displayContainer.classList.remove('show-uppercase', 'show-lowercase');
    if (currentCaseMode === 'uppercase') {
        displayContainer.classList.add('show-uppercase');
    } else if (currentCaseMode === 'lowercase') {
        displayContainer.classList.add('show-lowercase');
    }

    // 更新大小写字母显示
    document.querySelector('.letter-big.uppercase').textContent = currentLetter;
    document.querySelector('.letter-big.lowercase').textContent = currentLetter.toLowerCase();
    document.querySelector('.letter-phonetic').textContent = data.phonetic;

    const examplesContainer = document.querySelector('.letter-examples');
    examplesContainer.innerHTML = '';

    // 使用网格布局显示单词
    const gridContainer = document.createElement('div');
    gridContainer.className = 'examples-grid';

    data.examples.forEach((example, index) => {
        const div = document.createElement('div');
        div.className = 'example-item clickable';
        div.innerHTML = `
            <div class="example-emoji">${example.emoji}</div>
            <div class="example-word">${example.word}</div>
            <div class="example-meaning">${example.meaning}</div>
            <div class="example-sound-icon">🔊</div>
        `;
        div.addEventListener('click', () => speakWord(example.word));
        gridContainer.appendChild(div);
    });

    examplesContainer.appendChild(gridContainer);

    // 更新网格高亮
    document.querySelectorAll('.letter-grid-item').forEach((item, index) => {
        item.classList.toggle('active', index === currentLetterIndex);
    });
}

function previousLetter() {
    currentLetterIndex = (currentLetterIndex - 1 + letters.length) % letters.length;
    updateLetterDisplay();
    animateLetterChange();
}

function nextLetter() {
    currentLetterIndex = (currentLetterIndex + 1) % letters.length;
    updateLetterDisplay();
    animateLetterChange();
}

function jumpToLetter(index) {
    currentLetterIndex = index;
    updateLetterDisplay();
    animateLetterChange();
}

function animateLetterChange() {
    const card = document.querySelector('.letter-card');
    card.style.transform = 'scale(0.95)';
    setTimeout(() => {
        card.style.transform = 'scale(1)';
    }, 200);
}

function playLetterSound() {
    const currentLetter = letters[currentLetterIndex];

    // 播放字母发音
    speakLetter(currentLetter);

    // 添加视觉反馈
    const button = document.getElementById('play-sound');
    button.style.transform = 'scale(1.1)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 200);
}

function speakLetter(letter) {
    speakText(letter, 'letter');
}

function speakWord(word) {
    speakText(word, 'word');
}

function speakText(text, type = 'word') {
    console.log(`Trying to speak ${type}:`, text);

    if ('speechSynthesis' in window) {
        // 停止之前的语音
        speechSynthesis.cancel();

        // 创建语音合成实例
        const utterance = new SpeechSynthesisUtterance(text);

        // 基本设置
        utterance.lang = 'en-US';
        utterance.volume = 1.0;

        // 根据类型调整参数
        if (type === 'letter') {
            utterance.rate = 1.0;  // 字母用标准语速
            utterance.pitch = 1.0; // 标准音调
        } else {
            utterance.rate = 0.9;  // 单词稍慢，便于学习
            utterance.pitch = 1.0; // 标准音调
        }

        // 智能语音选择 - 包含中文语音选项
        try {
            const voices = speechSynthesis.getVoices();
            if (voices && voices.length > 0) {
                console.log('All available voices:', voices.map(v => `${v.name} (${v.lang})`));

                let selectedVoice = null;

                // 检查是否有用户保存的语音偏好
                const savedVoiceName = localStorage.getItem('preferredVoice');
                if (savedVoiceName) {
                    selectedVoice = voices.find(v => v.name === savedVoiceName);
                    if (selectedVoice) {
                        console.log('Using saved preferred voice:', selectedVoice.name);
                    }
                }

                // 如果没有保存的偏好，使用智能选择
                if (!selectedVoice) {
                    // 优先级0: Eddy (用户指定首选)
                    const eddyVoice = voices.find(voice =>
                        voice.name.toLowerCase().includes('eddy')
                    );
                    if (eddyVoice) {
                        selectedVoice = eddyVoice;
                        console.log('Using Eddy voice:', selectedVoice.name);
                    }

                    // 优先级1: Fred 英语美式语音 (如果可用)
                    if (!selectedVoice) {
                        const fredVoice = voices.find(voice =>
                            voice.name.toLowerCase().includes('fred') &&
                            voice.lang === 'en-US'
                        );
                        if (fredVoice) {
                            selectedVoice = fredVoice;
                            console.log('Using Fred US English voice:', selectedVoice.name);
                        }
                    }

                    // 优先级2: 美式英语女声 - 排除机械感强的声音
                    if (!selectedVoice) {
                        const femaleUSVoices = voices.filter(voice => {
                            const isUS = voice.lang === 'en-US';
                            const isFemale = voice.name.toLowerCase().includes('female') ||
                                voice.name.toLowerCase().includes('woman') ||
                                voice.name.toLowerCase().includes('girl') ||
                                !voice.name.toLowerCase().includes('male') &&
                                !voice.name.toLowerCase().includes('man') &&
                                !voice.name.toLowerCase().includes('albert') &&
                                !voice.name.toLowerCase().includes('alex') &&
                                !voice.name.toLowerCase().includes('daniel') &&
                                !voice.name.toLowerCase().includes('ralph');

                            // 优先选择自然的声音名称
                            const isNatural = voice.name.toLowerCase().includes('samantha') ||
                                voice.name.toLowerCase().includes('karen') ||
                                voice.name.toLowerCase().includes('susan') ||
                                voice.name.toLowerCase().includes('monica') ||
                                voice.name.toLowerCase().includes('victoria') ||
                                voice.name.includes('Microsoft') ||
                                voice.name.includes('Google');

                            return isUS && isFemale;
                        });

                        if (femaleUSVoices.length > 0) {
                            // 优先选择自然的女声
                            selectedVoice = femaleUSVoices.find(v =>
                                v.name.toLowerCase().includes('samantha') ||
                                v.name.toLowerCase().includes('karen') ||
                                v.name.toLowerCase().includes('victoria')
                            ) || femaleUSVoices[0];
                        }
                    }

                    // 优先级3: 美式英语 Google 女声
                    if (!selectedVoice) {
                        const googleFemaleUS = voices.find(voice =>
                            voice.lang === 'en-US' &&
                            voice.name.toLowerCase().includes('google') &&
                            !voice.name.toLowerCase().includes('male')
                        );
                        if (googleFemaleUS) {
                            selectedVoice = googleFemaleUS;
                        }
                    }

                    // 优先级4: Microsoft 女声
                    if (!selectedVoice) {
                        const msFemaleUS = voices.find(voice =>
                            voice.lang === 'en-US' &&
                            voice.name.toLowerCase().includes('microsoft') &&
                            (voice.name.toLowerCase().includes('female') ||
                                voice.name.toLowerCase().includes('zira') ||
                                voice.name.toLowerCase().includes('susan') ||
                                voice.name.toLowerCase().includes('jenny'))
                        );
                        if (msFemaleUS) {
                            selectedVoice = msFemaleUS;
                        }
                    }

                    // 优先级5: 其他美式英语语音（排除明显男声）
                    if (!selectedVoice) {
                        const otherUS = voices.find(voice =>
                            voice.lang === 'en-US' &&
                            !voice.name.toLowerCase().includes('albert') &&
                            !voice.name.toLowerCase().includes('alex') &&
                            !voice.name.toLowerCase().includes('daniel')
                        );
                        if (otherUS) {
                            selectedVoice = otherUS;
                        }
                    }

                    // 优先级6: 任何英语语音
                    if (!selectedVoice) {
                        selectedVoice = voices.find(voice => voice.lang.startsWith('en-'));
                    }

                    // 最后备选：第一个可用语音
                    if (!selectedVoice && voices.length > 0) {
                        selectedVoice = voices[0];
                    }
                }

                if (selectedVoice) {
                    utterance.voice = selectedVoice;
                    console.log('Selected voice:', selectedVoice.name, `(${selectedVoice.lang})`);

                    // 根据语音类型和语言微调参数
                    if (selectedVoice.lang === 'zh-CN') {
                        // 中文语音设置
                        utterance.lang = 'zh-CN';
                        utterance.rate = 0.8;  // 中文语速稍慢
                        utterance.pitch = 1.1; // 稍高音调，更清晰
                        console.log('Using Chinese voice settings');
                    } else if (selectedVoice.name.toLowerCase().includes('google')) {
                        utterance.rate = type === 'letter' ? 0.85 : 0.8; // Google 语音稍慢
                        utterance.pitch = 1.1; // 稍高音调
                    } else if (selectedVoice.name.toLowerCase().includes('microsoft')) {
                        utterance.rate = type === 'letter' ? 0.9 : 0.85; // Microsoft 语音标准语速
                        utterance.pitch = 1.0; // 标准音调
                    } else {
                        utterance.rate = type === 'letter' ? 0.9 : 0.85;
                        utterance.pitch = 1.0;
                    }

                    // 保存用户偏好
                    localStorage.setItem('preferredVoice', selectedVoice.name);
                } else {
                    console.log('Using default system voice');
                }
            }
        } catch (error) {
            console.warn('Error selecting voice:', error);
            // 继续使用默认语音
        }

        // 添加事件监听器
        utterance.onstart = () => console.log('Speech started');
        utterance.onend = () => console.log('Speech ended');
        utterance.onerror = (event) => {
            console.error('Speech error:', event);
            // 如果语音失败，显示提示
            if (type === 'letter') {
                showFallbackPronunciation(text);
            }
        };

        // 播放语音
        try {
            speechSynthesis.speak(utterance);
        } catch (error) {
            console.error('Error speaking:', error);
            if (type === 'letter') {
                showFallbackPronunciation(text);
            }
        }
    } else {
        console.error('Speech synthesis not supported');
        if (type === 'letter') {
            showFallbackPronunciation(text);
        }
    }
}

// 备用发音显示（如果语音功能不可用）
function showFallbackPronunciation(letter) {
    const phonetic = alphabetData[letter]?.phonetic || '';
    const examples = alphabetData[letter]?.examples || [];

    let message = `字母 "${letter}" 的发音提示：\n`;
    if (phonetic) {
        message += `音标: ${phonetic}\n`;
    }
    if (examples.length > 0) {
        message += `例词: ${examples.join(', ')}`;
    }

    // 使用用户友好的方式显示，而不是alert
    showPronunciationHint(letter, phonetic, examples);
}

function showPronunciationHint(letter, phonetic, examples) {
    // 创建临时的发音提示
    const hint = document.createElement('div');
    hint.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        border: 3px solid #4facfe;
        border-radius: 20px;
        padding: 2rem;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        z-index: 1000;
        text-align: center;
        min-width: 300px;
        animation: popIn 0.3s ease;
    `;

    hint.innerHTML = `
        <div style="font-size: 3rem; font-weight: bold; color: #ff6b6b; margin-bottom: 1rem;">${letter}</div>
        ${phonetic ? `<div style="font-size: 1.2rem; color: #666; margin-bottom: 1rem;">${phonetic}</div>` : ''}
        ${examples.length > 0 ? `<div style="color: #333;">${examples.join('<br>')}</div>` : ''}
        <div style="margin-top: 1.5rem; color: #666; font-size: 0.9rem;">请家长协助发音</div>
    `;

    // 添加动画样式
    const style = document.createElement('style');
    style.textContent = `
        @keyframes popIn {
            from { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
            to { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(hint);

    // 点击任意位置关闭提示
    setTimeout(() => {
        const closeHandler = () => {
            hint.remove();
            style.remove();
            document.removeEventListener('click', closeHandler);
        };
        document.addEventListener('click', closeHandler);

        // 3秒后自动关闭
        setTimeout(closeHandler, 3000);
    }, 100);
}

// 练习模式功能
function setupPracticeMode() {
    document.getElementById('clear-canvas').addEventListener('click', clearCanvas);
    document.getElementById('show-guide').addEventListener('click', showWritingGuide);
    document.getElementById('next-practice').addEventListener('click', nextPracticeLetter);

    // 大小写切换功能
    document.getElementById('uppercase-radio').addEventListener('change', function () {
        if (this.checked) {
            updatePracticeLetterDisplay('uppercase');
        }
    });

    document.getElementById('lowercase-radio').addEventListener('change', function () {
        if (this.checked) {
            updatePracticeLetterDisplay('lowercase');
        }
    });
}

function initializePracticeCanvas() {
    const canvas = document.getElementById('writing-canvas');
    const ctx = canvas.getContext('2d');

    // 设置画布尺寸
    canvas.width = 300;
    canvas.height = 300;

    // 绘画功能
    let isDrawing = false;

    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);

    // 触摸事件支持
    canvas.addEventListener('touchstart', handleTouch);
    canvas.addEventListener('touchmove', handleTouch);
    canvas.addEventListener('touchend', stopDrawing);

    function startDrawing(e) {
        isDrawing = true;
        const rect = canvas.getBoundingClientRect();
        ctx.beginPath();
        ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    }

    function draw(e) {
        if (!isDrawing) return;

        const rect = canvas.getBoundingClientRect();
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#4facfe';
        ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
        ctx.stroke();
    }

    function stopDrawing() {
        isDrawing = false;
    }

    function handleTouch(e) {
        e.preventDefault();
        const touch = e.touches[0];
        const mouseEvent = new MouseEvent(e.type === 'touchstart' ? 'mousedown' :
            e.type === 'touchmove' ? 'mousemove' : 'mouseup', {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
        canvas.dispatchEvent(mouseEvent);
    }

    updatePracticeLetter();
}

function clearCanvas() {
    const canvas = document.getElementById('writing-canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function showWritingGuide() {
    const canvas = document.getElementById('writing-canvas');
    const ctx = canvas.getContext('2d');
    const currentLetter = letters[currentLetterIndex];
    const isUppercase = document.getElementById('uppercase-radio').checked;

    clearCanvas();

    // 绘制虚线字母轮廓
    ctx.font = 'bold 120px Fredoka';
    ctx.fillStyle = '#ddd';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // 根据大小写选择显示对应的字母
    const displayLetter = isUppercase ? currentLetter.toUpperCase() : currentLetter.toLowerCase();
    ctx.fillText(displayLetter, canvas.width / 2, canvas.height / 2);

    // 添加绘制箭头提示（简化版）
    ctx.strokeStyle = '#4facfe';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);

    // 根据不同字母和大小写绘制笔画指导
    drawLetterGuide(ctx, displayLetter);
}

function drawLetterGuide(ctx, letter) {
    const centerX = 150;
    const centerY = 150;

    ctx.setLineDash([5, 5]);

    // 字母笔画指导
    switch (letter) {
        // 大写字母
        case 'A':
            // 左斜线
            ctx.beginPath();
            ctx.moveTo(centerX - 30, centerY + 40);
            ctx.lineTo(centerX, centerY - 40);
            ctx.stroke();
            // 右斜线
            ctx.beginPath();
            ctx.moveTo(centerX, centerY - 40);
            ctx.lineTo(centerX + 30, centerY + 40);
            ctx.stroke();
            // 横线
            ctx.beginPath();
            ctx.moveTo(centerX - 20, centerY);
            ctx.lineTo(centerX + 20, centerY);
            ctx.stroke();
            break;

        case 'B':
            // 竖线
            ctx.beginPath();
            ctx.moveTo(centerX - 30, centerY - 40);
            ctx.lineTo(centerX - 30, centerY + 40);
            ctx.stroke();
            // 上半圆
            ctx.beginPath();
            ctx.arc(centerX, centerY - 15, 25, Math.PI * 1.5, Math.PI * 0.5, false);
            ctx.stroke();
            // 下半圆
            ctx.beginPath();
            ctx.arc(centerX, centerY + 15, 25, Math.PI * 0.5, Math.PI * 1.5, false);
            ctx.stroke();
            break;

        case 'C':
            ctx.beginPath();
            ctx.arc(centerX, centerY, 40, Math.PI * 0.2, Math.PI * 1.8, false);
            ctx.stroke();
            break;

        case 'O':
            ctx.beginPath();
            ctx.arc(centerX, centerY, 40, 0, Math.PI * 2);
            ctx.stroke();
            break;

        // 小写字母
        case 'a':
            // 圆形部分
            ctx.beginPath();
            ctx.arc(centerX - 10, centerY, 20, Math.PI * 0.2, Math.PI * 1.8, false);
            ctx.stroke();
            // 右侧竖线
            ctx.beginPath();
            ctx.moveTo(centerX + 10, centerY - 10);
            ctx.lineTo(centerX + 10, centerY + 40);
            ctx.stroke();
            break;

        case 'b':
            // 竖线
            ctx.beginPath();
            ctx.moveTo(centerX - 25, centerY - 30);
            ctx.lineTo(centerX - 25, centerY + 30);
            ctx.stroke();
            // 两个半圆
            ctx.beginPath();
            ctx.arc(centerX - 5, centerY - 15, 20, Math.PI * 1.5, Math.PI * 0.5, false);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(centerX - 5, centerY + 15, 20, Math.PI * 0.5, Math.PI * 1.5, false);
            ctx.stroke();
            break;

        case 'c':
            ctx.beginPath();
            ctx.arc(centerX, centerY, 30, Math.PI * 0.2, Math.PI * 1.8, false);
            ctx.stroke();
            break;

        case 'd':
            // 竖线
            ctx.beginPath();
            ctx.moveTo(centerX + 25, centerY - 30);
            ctx.lineTo(centerX + 25, centerY + 30);
            ctx.stroke();
            // 半圆
            ctx.beginPath();
            ctx.arc(centerX, centerY, 30, Math.PI * 1.5, Math.PI * 0.5, false);
            ctx.stroke();
            break;

        case 'e':
            // 横线
            ctx.beginPath();
            ctx.moveTo(centerX - 20, centerY);
            ctx.lineTo(centerX + 20, centerY);
            ctx.stroke();
            // 半圆
            ctx.beginPath();
            ctx.arc(centerX, centerY, 25, Math.PI * 0.2, Math.PI * 1.8, false);
            ctx.stroke();
            break;

        case 'o':
            ctx.beginPath();
            ctx.arc(centerX, centerY, 30, 0, Math.PI * 2);
            ctx.stroke();
            break;

        case 'g':
            // C形
            ctx.beginPath();
            ctx.arc(centerX, centerY, 30, Math.PI * 0.2, Math.PI * 1.8, false);
            ctx.stroke();
            // 小尾巴
            ctx.beginPath();
            ctx.moveTo(centerX + 30, centerY);
            ctx.lineTo(centerX + 40, centerY - 10);
            ctx.stroke();
            break;

        case 'i':
            // 点
            ctx.beginPath();
            ctx.arc(centerX, centerY - 25, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            // 竖线
            ctx.beginPath();
            ctx.moveTo(centerX, centerY - 15);
            ctx.lineTo(centerX, centerY + 35);
            ctx.stroke();
            break;

        case 'n':
            // 左竖线
            ctx.beginPath();
            ctx.moveTo(centerX - 20, centerY - 30);
            ctx.lineTo(centerX - 20, centerY + 30);
            ctx.stroke();
            // 弧形
            ctx.beginPath();
            ctx.moveTo(centerX - 20, centerY);
            ctx.quadraticCurveTo(centerX + 20, centerY - 20, centerX + 25, centerY + 30);
            ctx.stroke();
            break;

        case 'p':
            // 竖线
            ctx.beginPath();
            ctx.moveTo(centerX - 20, centerY - 30);
            ctx.lineTo(centerX - 20, centerY + 30);
            ctx.stroke();
            // 半圆
            ctx.beginPath();
            ctx.arc(centerX, centerY - 10, 25, Math.PI * 1.5, Math.PI * 0.5, false);
            ctx.stroke();
            break;

        case 'q':
            // C形
            ctx.beginPath();
            ctx.arc(centerX, centerY, 30, Math.PI * 0.2, Math.PI * 1.8, false);
            ctx.stroke();
            // 小尾巴
            ctx.beginPath();
            ctx.moveTo(centerX + 30, centerY);
            ctx.lineTo(centerX + 40, centerY + 10);
            ctx.stroke();
            break;

        case 'r':
            // 竖线
            ctx.beginPath();
            ctx.moveTo(centerX - 15, centerY - 20);
            ctx.lineTo(centerX - 15, centerY + 10);
            ctx.stroke();
            // 小圆弧
            ctx.beginPath();
            ctx.arc(centerX - 5, centerY + 10, 15, Math.PI * 1.5, Math.PI * 0.5, false);
            ctx.stroke();
            // 斜线
            ctx.beginPath();
            ctx.moveTo(centerX + 5, centerY + 15);
            ctx.lineTo(centerX + 20, centerY + 35);
            ctx.stroke();
            break;

        case 's':
            // 上弧
            ctx.beginPath();
            ctx.arc(centerX - 15, centerY - 10, 20, Math.PI * 1.8, Math.PI * 0.2, false);
            ctx.stroke();
            // 下弧
            ctx.beginPath();
            ctx.arc(centerX + 15, centerY + 10, 20, Math.PI * 0.2, Math.PI * 1.8, false);
            ctx.stroke();
            break;

        case 't':
            // 横线
            ctx.beginPath();
            ctx.moveTo(centerX - 25, centerY - 20);
            ctx.lineTo(centerX + 25, centerY - 20);
            ctx.stroke();
            // 竖线
            ctx.beginPath();
            ctx.moveTo(centerX, centerY - 20);
            ctx.lineTo(centerX, centerY + 35);
            ctx.stroke();
            break;

        case 'u':
            // 左竖线
            ctx.beginPath();
            ctx.moveTo(centerX - 20, centerY - 10);
            ctx.lineTo(centerX - 20, centerY + 20);
            ctx.stroke();
            // 右竖线
            ctx.beginPath();
            ctx.moveTo(centerX + 20, centerY - 10);
            ctx.lineTo(centerX + 20, centerY + 20);
            ctx.stroke();
            // 底部曲线
            ctx.beginPath();
            ctx.arc(centerX, centerY + 20, 20, Math.PI * 0.2, Math.PI * 1.8, true);
            ctx.stroke();
            break;

        case 'v':
            // 左斜线
            ctx.beginPath();
            ctx.moveTo(centerX - 15, centerY - 30);
            ctx.lineTo(centerX, centerY);
            ctx.stroke();
            // 右斜线
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(centerX + 15, centerY - 30);
            ctx.stroke();
            break;

        case 'w':
            // 左V
            ctx.beginPath();
            ctx.moveTo(centerX - 25, centerY - 20);
            ctx.lineTo(centerX - 12, centerY);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(centerX - 12, centerY);
            ctx.lineTo(centerX, centerY + 20);
            ctx.stroke();
            // 右V
            ctx.beginPath();
            ctx.moveTo(centerX, centerY + 20);
            ctx.lineTo(centerX + 12, centerY);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(centerX + 12, centerY);
            ctx.lineTo(centerX + 25, centerY - 20);
            ctx.stroke();
            break;

        case 'x':
            // 左上到右下
            ctx.beginPath();
            ctx.moveTo(centerX - 20, centerY - 20);
            ctx.lineTo(centerX + 20, centerY + 20);
            ctx.stroke();
            // 右上到左下
            ctx.beginPath();
            ctx.moveTo(centerX + 20, centerY - 20);
            ctx.lineTo(centerX - 20, centerY + 20);
            ctx.stroke();
            break;

        case 'y':
            // 上部V
            ctx.beginPath();
            ctx.moveTo(centerX - 15, centerY - 20);
            ctx.lineTo(centerX, centerY - 5);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(centerX, centerY - 5);
            ctx.lineTo(centerX + 15, centerY - 20);
            ctx.stroke();
            // 下部V
            ctx.beginPath();
            ctx.moveTo(centerX, centerY - 5);
            ctx.lineTo(centerX, centerY + 25);
            ctx.stroke();
            break;

        case 'z':
            // 上横线
            ctx.beginPath();
            ctx.moveTo(centerX - 25, centerY - 20);
            ctx.lineTo(centerX + 25, centerY - 20);
            ctx.stroke();
            // 斜线
            ctx.beginPath();
            ctx.moveTo(centerX + 25, centerY - 20);
            ctx.lineTo(centerX - 25, centerY + 20);
            ctx.stroke();
            // 下横线
            ctx.beginPath();
            ctx.moveTo(centerX - 25, centerY + 20);
            ctx.lineTo(centerX + 25, centerY + 20);
            ctx.stroke();
            break;

        default:
            // 默认显示轮廓
            ctx.font = 'bold 100px Fredoka';
            ctx.fillStyle = '#ddd';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(letter, centerX, centerY);
            break;
    }

    ctx.setLineDash([]);
}

function updatePracticeLetter() {
    // 根据当前选择的大小写模式更新显示
    const isUppercase = document.getElementById('uppercase-radio').checked;
    updatePracticeLetterDisplay(isUppercase ? 'uppercase' : 'lowercase');
}

function updatePracticeLetterDisplay(letterCase) {
    const currentLetter = letters[currentLetterIndex];
    const displayLetter = letterCase === 'uppercase' ? currentLetter : currentLetter.toLowerCase();
    document.getElementById('practice-letter').textContent = displayLetter;
    clearCanvas();
}

function nextPracticeLetter() {
    currentLetterIndex = (currentLetterIndex + 1) % letters.length;
    updatePracticeLetter();
}

// 游戏模式功能
function setupGameMode() {
    // 字母识别游戏
    document.getElementById('start-game').addEventListener('click', startGame);
    document.getElementById('play-game-sound').addEventListener('click', playGameSound);

    // 游戏类型切换
    document.querySelectorAll('.game-type-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            switchGameType(this.dataset.game);
        });
    });

    // 贪吃蛇游戏控制
    setupSnakeGame();

    // Game Case selection listeners
    document.querySelectorAll('input[name="display-case-game"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentCaseMode = e.target.value;
            updateGameLettersDisplay();

            // Sync with Learn Mode controls if possible (optional but nice)
            const learnRadio = document.querySelector(`input[name="display-case"][value="${currentCaseMode}"]`);
            if (learnRadio) learnRadio.checked = true;

            // Also update Learn Mode display if it's in background
            updateLetterDisplay();
        });
    });
}

function startGame() {
    gameScore = 0;
    document.getElementById('score').textContent = gameScore;
    document.getElementById('start-game').style.display = 'none';
    document.getElementById('play-game-sound').style.display = 'inline-block';

    generateGameLetters();
    playGameSound();
}

function generateGameLetters() {
    const container = document.getElementById('game-letters');
    container.innerHTML = '';

    // 随机选择4个字母作为选项
    const shuffled = [...letters].sort(() => 0.5 - Math.random());
    const gameLetters = shuffled.slice(0, 4);
    currentGameLetter = gameLetters[Math.floor(Math.random() * gameLetters.length)];

    gameLetters.forEach(letter => {
        const button = document.createElement('button');
        button.className = 'game-letter-btn';
        button.dataset.letter = letter; // Store letter for updates

        // Set initial text based on mode
        button.textContent = getCaseDisplay(letter);

        button.addEventListener('click', () => checkGameAnswer(letter, button));
        container.appendChild(button);
    });
}

function getCaseDisplay(letter) {
    if (currentCaseMode === 'lowercase') {
        return letter.toLowerCase();
    } else if (currentCaseMode === 'both') {
        return `${letter}${letter.toLowerCase()}`;
    }
    return letter; // uppercase
}

function updateGameLettersDisplay() {
    const buttons = document.querySelectorAll('.game-letter-btn');
    buttons.forEach(btn => {
        const letter = btn.dataset.letter;
        if (letter) {
            btn.textContent = getCaseDisplay(letter);
        }
    });
}

function playGameSound() {
    if (currentGameLetter) {
        speakLetter(currentGameLetter);
    }
}

function checkGameAnswer(letter, button) {
    const isCorrect = letter === currentGameLetter;

    if (isCorrect) {
        button.classList.add('correct');
        gameScore++;
        document.getElementById('score').textContent = gameScore;

        setTimeout(() => {
            generateGameLetters();
            playGameSound();
        }, 1500);
    } else {
        button.classList.add('incorrect');
        setTimeout(() => {
            button.classList.remove('incorrect');
        }, 1000);
    }
}

// 测验模式功能
function setupTestMode() {
    // 测验类型选择按钮
    document.querySelectorAll('.test-type-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const testType = this.dataset.type;
            startNewTest(testType);
        });
    });

    // 字母识别测验
    document.getElementById('next-question').addEventListener('click', nextQuestion);
    document.getElementById('restart-test').addEventListener('click', resetTest);

    // 单词拼写测验
    document.getElementById('check-word').addEventListener('click', checkWordSpelling);
    document.getElementById('word-input').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            checkWordSpelling();
        }
    });

    // 听音辨字测验
    document.getElementById('play-test-sound').addEventListener('click', playTestSound);
}

// 测验状态
let currentTestType = null;
let testStartTime = 0;
let currentTestLetter = null;
let currentTestWord = null;

function startNewTest(testType) {
    currentTestType = testType;
    testQuestions = [];
    currentTestIndex = 0;
    testScore = 0;
    testStartTime = Date.now();

    // 隐藏类型选择器
    document.getElementById('test-type-selector').style.display = 'none';
    document.getElementById('test-result').style.display = 'none';

    // 根据类型生成题目
    switch (testType) {
        case 'word':
            generateWordQuestions();
            break;
        case 'phonetic':
            generatePhoneticQuestions();
            break;
        case 'picture':
            generatePictureQuestions();
            break;
    }

    // 显示测验控制
    document.getElementById('test-controls').style.display = 'flex';
    updateTestProgress();

    // 显示第一题
    showCurrentQuestion();
}


function generateWordQuestions() {
    // 隐藏所有测验内容
    document.querySelectorAll('.test-content').forEach(content => {
        content.style.display = 'none';
    });
    document.getElementById('word-test').style.display = 'block';

    // 生成5道单词拼写题
    const allWords = [];
    letters.forEach(letter => {
        alphabetData[letter].examples.forEach(example => {
            allWords.push({ letter, ...example });
        });
    });

    const shuffledWords = allWords.sort(() => 0.5 - Math.random()).slice(0, 5);
    testQuestions = shuffledWords.map(item => ({
        type: 'word',
        letter: item.letter,
        word: item.word,
        emoji: item.emoji,
        meaning: item.meaning
    }));
}

function generatePhoneticQuestions() {
    // 隐藏所有测验内容
    document.querySelectorAll('.test-content').forEach(content => {
        content.style.display = 'none';
    });
    document.getElementById('phonetic-test').style.display = 'block';

    // 生成5道听音辨字题
    const shuffledLetters = [...letters].sort(() => 0.5 - Math.random());
    for (let i = 0; i < 5; i++) {
        const correctLetter = shuffledLetters[i];
        const wrongLetters = letters.filter(l => l !== correctLetter)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3);

        testQuestions.push({
            type: 'phonetic',
            correct: correctLetter,
            options: [correctLetter, ...wrongLetters].sort(() => 0.5 - Math.random())
        });
    }
}

function generatePictureQuestions() {
    // 隐藏所有测验内容
    document.querySelectorAll('.test-content').forEach(content => {
        content.style.display = 'none';
    });
    document.getElementById('picture-test').style.display = 'block';

    // 生成5道看图选词题
    const allWords = [];
    letters.forEach(letter => {
        alphabetData[letter].examples.forEach(example => {
            allWords.push({ letter, ...example });
        });
    });

    const shuffledWords = allWords.sort(() => 0.5 - Math.random());
    for (let i = 0; i < 5 && i < shuffledWords.length; i++) {
        const correctWord = shuffledWords[i];
        const wrongWords = allWords.filter(w => w.word !== correctWord.word)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3);

        testQuestions.push({
            type: 'picture',
            correct: correctWord.word,
            emoji: correctWord.emoji,
            options: [correctWord, ...wrongWords].sort(() => 0.5 - Math.random()).map(w => w.word)
        });
    }
}

function showCurrentQuestion() {
    if (currentTestIndex >= testQuestions.length) {
        showTestResults();
        return;
    }

    const question = testQuestions[currentTestIndex];
    updateTestProgress();

    switch (question.type) {
        case 'word':
            showWordQuestion(question);
            break;
        case 'phonetic':
            showPhoneticQuestion(question);
            break;
        case 'picture':
            showPictureQuestion(question);
            break;
    }
}


function showWordQuestion(question) {
    currentTestWord = question.word;

    // 使用更具体的选择器，确保只选择word-test内的元素
    const wordTestDiv = document.getElementById('word-test');
    const emojiDisplay = wordTestDiv.querySelector('.test-emoji-display');
    emojiDisplay.textContent = question.emoji;

    // 创建单词提示（显示首字母和下划线）
    const wordHint = question.word.split('').map((char, index) =>
        index === 0 ? char : '_'
    ).join(' ');
    const wordHintElement = wordTestDiv.querySelector('.test-word-hint');
    wordHintElement.textContent = wordHint;

    // 清空输入框
    document.getElementById('word-input').value = '';
    document.getElementById('word-input').focus();
}

function showPhoneticQuestion(question) {
    currentTestLetter = question.correct;

    const optionsContainer = document.getElementById('phonetic-options');
    optionsContainer.innerHTML = '';

    question.options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'test-option-btn';
        button.textContent = option;
        button.addEventListener('click', () => checkPhoneticAnswer(option, button));
        optionsContainer.appendChild(button);
    });

    // 自动播放发音
    setTimeout(() => playTestSound(), 500);
}

function showPictureQuestion(question) {
    console.log('Showing picture question:', question); // 调试信息

    // 使用更具体的选择器，确保只选择picture-test内的元素
    const pictureTestDiv = document.getElementById('picture-test');
    const emojiDisplay = pictureTestDiv.querySelector('.test-emoji-display');
    emojiDisplay.textContent = question.emoji;

    const optionsContainer = document.getElementById('picture-options');
    optionsContainer.innerHTML = '';

    question.options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'test-option-btn';
        button.textContent = option;
        button.addEventListener('click', () => checkPictureAnswer(option, button));
        optionsContainer.appendChild(button);
    });
}


function checkWordSpelling() {
    const userInput = document.getElementById('word-input').value.trim().toUpperCase();
    const question = testQuestions[currentTestIndex];
    const isCorrect = userInput === question.word.toUpperCase();

    if (isCorrect) {
        testScore++;
        updateTestScore();
        showTestResult(true, '✅ 完全正确！');
    } else {
        showTestResult(false, `❌ 正确答案是: ${question.word}`);
    }

    setTimeout(() => {
        currentTestIndex++;
        showCurrentQuestion();
    }, 2000);
}

function checkPhoneticAnswer(answer, button) {
    const question = testQuestions[currentTestIndex];
    const isCorrect = answer === question.correct;

    // 禁用所有按钮
    document.querySelectorAll('#phonetic-options .test-option-btn').forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === question.correct) {
            btn.classList.add('correct');
        } else if (btn === button && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });

    if (isCorrect) {
        testScore++;
        updateTestScore();
    }

    setTimeout(() => {
        currentTestIndex++;
        showCurrentQuestion();
    }, 1500);
}

function checkPictureAnswer(answer, button) {
    const question = testQuestions[currentTestIndex];
    const isCorrect = answer === question.correct;

    // 禁用所有按钮
    document.querySelectorAll('#picture-options .test-option-btn').forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === question.correct) {
            btn.classList.add('correct');
        } else if (btn === button && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });

    if (isCorrect) {
        testScore++;
        updateTestScore();
    }

    setTimeout(() => {
        currentTestIndex++;
        showCurrentQuestion();
    }, 1500);
}

function playTestSound() {
    if (currentTestLetter) {
        speakLetter(currentTestLetter);
    }
}

function showTestResult(isCorrect, message) {
    const resultDiv = document.getElementById('test-result');
    const messageDiv = resultDiv.querySelector('.result-message');

    resultDiv.style.display = 'block';
    messageDiv.textContent = message;
    messageDiv.className = `result-message ${isCorrect ? 'correct' : 'incorrect'}`;
}

function nextQuestion() {
    currentTestIndex++;
    document.getElementById('test-result').style.display = 'none';
    showCurrentQuestion();
}

function updateTestProgress() {
    document.getElementById('current-question').textContent = currentTestIndex + 1;
    document.getElementById('total-questions').textContent = testQuestions.length;
}

function updateTestScore() {
    document.getElementById('test-score').textContent = testScore;
}

function showTestResults() {
    const accuracy = Math.round((testScore / testQuestions.length) * 100);
    const timeTaken = Math.round((Date.now() - testStartTime) / 1000);

    // 隐藏所有测验内容
    document.querySelectorAll('.test-content').forEach(content => {
        content.style.display = 'none';
    });

    // 显示结果
    document.getElementById('test-result').style.display = 'block';
    document.getElementById('test-controls').style.display = 'none';

    const resultDiv = document.getElementById('test-result');
    const messageDiv = resultDiv.querySelector('.result-message');
    const accuracyDiv = document.getElementById('accuracy');
    const timeDiv = document.getElementById('time-taken');

    messageDiv.textContent = `测验完成！得分: ${testScore}/${testQuestions.length}`;
    messageDiv.className = 'result-message';
    accuracyDiv.textContent = `${accuracy}%`;
    timeDiv.textContent = `${timeTaken}秒`;

    // 根据成绩显示评价
    if (accuracy >= 80) {
        messageDiv.textContent += ' 🎉 太棒了！';
    } else if (accuracy >= 60) {
        messageDiv.textContent += ' 👍 做得不错！';
    } else {
        messageDiv.textContent += ' 💪 继续努力！';
    }
}

function resetTest() {
    // 重置所有状态
    currentTestType = null;
    testQuestions = [];
    currentTestIndex = 0;
    testScore = 0;
    testStartTime = 0;
    currentTestLetter = null;
    currentTestWord = null;

    // 隐藏结果和控制
    document.getElementById('test-result').style.display = 'none';
    document.getElementById('test-controls').style.display = 'none';

    // 显示类型选择器
    document.getElementById('test-type-selector').style.display = 'block';
}

// 游戏类型切换
function switchGameType(gameType) {
    // 更新按钮状态
    document.querySelectorAll('.game-type-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-game="${gameType}"]`).classList.add('active');

    // 切换游戏内容
    document.querySelectorAll('.game-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${gameType}-game`).classList.add('active');

    // 如果切换到贪吃蛇，初始化游戏
    if (gameType === 'snake') {
        initSnakeGame();
    }
}

// ========== 贪吃蛇游戏 ==========

// 贪吃蛇游戏状态
let snakeGame = {
    canvas: null,
    ctx: null,
    gridSize: 30,
    tileCount: 20,
    snake: [{ x: 10, y: 10 }],
    direction: { x: 0, y: 0 },
    food: { x: 15, y: 15, letter: 'A' },
    score: 0,
    gameRunning: false,
    gamePaused: false,
    currentLetterIndex: 0,
    collectedLetters: [],
    animationId: null,
    lastTime: 0,
    speed: 300, // 毫秒 - 降低初始速度，更适合小朋友
    // 拖动控制
    isDragging: false,
    dragStart: null,
    dragEnd: null,
    lastDragTime: 0,
    dragThreshold: 15, // 最小拖动距离 - 稍微提高，防止误触
    dragCooldown: 200 // 拖动冷却时间（毫秒）- 增加冷却时间
};

function setupSnakeGame() {
    // 开始按钮
    document.getElementById('start-snake').addEventListener('click', function () {
        if (!snakeGame.gameRunning) {
            startSnakeGame();
        } else {
            resetSnakeGame();
        }
    });

    // 移动端控制按钮
    document.querySelectorAll('.snake-control').forEach(btn => {
        btn.addEventListener('click', function () {
            if (!snakeGame.gameRunning || snakeGame.gamePaused) return;

            const direction = this.dataset.direction;
            setSnakeDirection(direction);
        });
    });
}

// 设置蛇的方向（统一的方向设置函数）
function setSnakeDirection(direction) {
    switch (direction) {
        case 'up':
            if (snakeGame.direction.y === 0) {
                snakeGame.direction = { x: 0, y: -1 };
            }
            break;
        case 'down':
            if (snakeGame.direction.y === 0) {
                snakeGame.direction = { x: 0, y: 1 };
            }
            break;
        case 'left':
            if (snakeGame.direction.x === 0) {
                snakeGame.direction = { x: -1, y: 0 };
            }
            break;
        case 'right':
            if (snakeGame.direction.x === 0) {
                snakeGame.direction = { x: 1, y: 0 };
            }
            break;
    }
}

function initSnakeGame() {
    snakeGame.canvas = document.getElementById('snake-canvas');
    snakeGame.ctx = snakeGame.canvas.getContext('2d');

    // 根据屏幕大小调整画布尺寸
    let canvasSize, tileCount, gridSize;

    if (window.innerWidth <= 480) {
        // 小手机
        canvasSize = 320;
        tileCount = 16;
        gridSize = 20;
    } else if (window.innerWidth <= 768) {
        // 平板
        canvasSize = 350;
        tileCount = 14;
        gridSize = 25;
    } else if (window.innerWidth >= 1200) {
        // 大屏幕
        canvasSize = 700;
        tileCount = 20;
        gridSize = 35;
    } else {
        // 桌面
        canvasSize = 600;
        tileCount = 20;
        gridSize = 30;
    }

    // 设置画布尺寸
    snakeGame.canvas.width = canvasSize;
    snakeGame.canvas.height = canvasSize;
    snakeGame.tileCount = tileCount;
    snakeGame.gridSize = gridSize;

    // 添加拖动控制事件监听
    setupDragControls();

    drawSnakeGameStartScreen();
}

// 设置拖动控制
function setupDragControls() {
    // 鼠标事件
    snakeGame.canvas.addEventListener('mousedown', handleDragStart);
    snakeGame.canvas.addEventListener('mousemove', handleDragMove);
    snakeGame.canvas.addEventListener('mouseup', handleDragEnd);
    snakeGame.canvas.addEventListener('mouseleave', handleDragEnd);

    // 触摸事件
    snakeGame.canvas.addEventListener('touchstart', handleDragStart, { passive: false });
    snakeGame.canvas.addEventListener('touchmove', handleDragMove, { passive: false });
    snakeGame.canvas.addEventListener('touchend', handleDragEnd);
    snakeGame.canvas.addEventListener('touchcancel', handleDragEnd);
}

function handleDragStart(e) {
    if (!snakeGame.gameRunning || snakeGame.gamePaused) return;

    e.preventDefault();
    snakeGame.isDragging = true;

    const rect = snakeGame.canvas.getBoundingClientRect();
    const point = e.touches ? e.touches[0] : e;

    snakeGame.dragStart = {
        x: point.clientX - rect.left,
        y: point.clientY - rect.top
    };

    // 显示拖动指示器
    document.getElementById('drag-indicator').style.display = 'block';
}

function handleDragMove(e) {
    if (!snakeGame.isDragging || !snakeGame.gameRunning || snakeGame.gamePaused) return;

    e.preventDefault();

    const rect = snakeGame.canvas.getBoundingClientRect();
    const point = e.touches ? e.touches[0] : e;

    snakeGame.dragEnd = {
        x: point.clientX - rect.left,
        y: point.clientY - rect.top
    };

    // 创建拖动轨迹效果
    createDragTrail(snakeGame.dragEnd.x, snakeGame.dragEnd.y);
}

function handleDragEnd(e) {
    if (!snakeGame.isDragging || !snakeGame.gameRunning || snakeGame.gamePaused) return;

    e.preventDefault();
    snakeGame.isDragging = false;

    // 隐藏拖动指示器
    document.getElementById('drag-indicator').style.display = 'none';

    // 检查是否有足够的拖动距离和冷却时间
    const currentTime = Date.now();
    if (currentTime - snakeGame.lastDragTime < snakeGame.dragCooldown) {
        return;
    }

    if (snakeGame.dragStart && snakeGame.dragEnd) {
        const dx = snakeGame.dragEnd.x - snakeGame.dragStart.x;
        const dy = snakeGame.dragEnd.y - snakeGame.dragStart.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > snakeGame.dragThreshold) {
            // 确定主要方向
            if (Math.abs(dx) > Math.abs(dy)) {
                // 水平方向
                setSnakeDirection(dx > 0 ? 'right' : 'left');
            } else {
                // 垂直方向
                setSnakeDirection(dy > 0 ? 'down' : 'up');
            }

            snakeGame.lastDragTime = currentTime;
        }
    }

    snakeGame.dragStart = null;
    snakeGame.dragEnd = null;
}

// 创建拖动轨迹效果
function createDragTrail(x, y) {
    const trail = document.createElement('div');
    trail.className = 'drag-trail';
    trail.style.width = '20px';
    trail.style.height = '20px';
    trail.style.left = (x - 10 + snakeGame.canvas.offsetLeft) + 'px';
    trail.style.top = (y - 10 + snakeGame.canvas.offsetTop) + 'px';

    snakeGame.canvas.parentElement.appendChild(trail);

    // 自动删除轨迹元素
    setTimeout(() => {
        if (trail.parentElement) {
            trail.parentElement.removeChild(trail);
        }
    }, 500);
}

// 显示收集字母的视觉效果
function showCollectionEffect() {
    const canvas = snakeGame.canvas;
    const rect = canvas.getBoundingClientRect();
    const foodCenterX = snakeGame.food.x * snakeGame.gridSize + snakeGame.gridSize / 2;
    const foodCenterY = snakeGame.food.y * snakeGame.gridSize + snakeGame.gridSize / 2;

    // 创建收集效果
    const effect = document.createElement('div');
    effect.style.position = 'absolute';
    effect.style.left = (rect.left + foodCenterX - 30) + 'px';
    effect.style.top = (rect.top + foodCenterY - 30) + 'px';
    effect.style.width = '60px';
    effect.style.height = '60px';
    effect.style.borderRadius = '50%';
    effect.style.background = 'radial-gradient(circle, rgba(255, 107, 107, 0.8), transparent)';
    effect.style.pointerEvents = 'none';
    effect.style.animation = 'collectPulse 0.6s ease-out forwards';
    effect.style.zIndex = '100';

    // 添加字母文本
    const letterText = document.createElement('div');
    letterText.style.position = 'absolute';
    letterText.style.left = '50%';
    letterText.style.top = '50%';
    letterText.style.transform = 'translate(-50%, -50%)';
    letterText.style.color = 'white';
    letterText.style.fontSize = '24px';
    letterText.style.fontWeight = 'bold';
    letterText.style.fontFamily = 'Fredoka, sans-serif';
    letterText.textContent = snakeGame.food.letter;
    effect.appendChild(letterText);

    document.body.appendChild(effect);

    // 自动删除效果
    setTimeout(() => {
        if (effect.parentElement) {
            effect.parentElement.removeChild(effect);
        }
    }, 600);
}

function drawSnakeGameStartScreen() {
    const ctx = snakeGame.ctx;
    const canvas = snakeGame.canvas;

    // 清空画布
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 绘制标题
    ctx.fillStyle = '#ff6b6b';
    ctx.font = 'bold 24px Fredoka';
    ctx.textAlign = 'center';
    ctx.fillText('🐍 字母贪吃蛇', canvas.width / 2, 80);

    // 绘制说明
    ctx.fillStyle = '#666';
    ctx.font = '16px Fredoka';
    ctx.fillText('收集A-Z的所有字母', canvas.width / 2, 120);

    // 绘制示例蛇
    ctx.fillStyle = '#4facfe';
    ctx.fillRect(canvas.width / 2 - 40, 160, 20, 20);
    ctx.fillRect(canvas.width / 2 - 20, 160, 20, 20);
    ctx.fillRect(canvas.width / 2, 160, 20, 20);

    // 绘制示例食物
    ctx.fillStyle = '#ff6b6b';
    ctx.beginPath();
    ctx.arc(canvas.width / 2 + 40, 170, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'white';
    ctx.font = 'bold 12px Fredoka';
    ctx.fillText('A', canvas.width / 2 + 40, 174);
}

function startSnakeGame() {
    // 重置游戏状态
    snakeGame.snake = [{ x: Math.floor(snakeGame.tileCount / 2), y: Math.floor(snakeGame.tileCount / 2) }];
    snakeGame.direction = { x: 0, y: 0 };
    snakeGame.score = 0;
    snakeGame.currentLetterIndex = 0;
    snakeGame.collectedLetters = [];
    snakeGame.gameRunning = true;
    snakeGame.gamePaused = false;

    // 生成第一个食物
    generateFood();

    // 更新UI
    updateSnakeGameUI();

    // 隐藏覆盖层
    document.getElementById('game-overlay').classList.add('hidden');

    // 测试语音功能
    setTimeout(() => {
        console.log('Testing voice with first letter:', snakeGame.food.letter);
        speakLetter(snakeGame.food.letter);
    }, 500);

    // 开始游戏循环
    snakeGame.lastTime = 0;
    gameLoop(0);
}

function gameLoop(currentTime) {
    if (!snakeGame.gameRunning) return;

    // 控制游戏速度
    if (currentTime - snakeGame.lastTime < snakeGame.speed) {
        snakeGame.animationId = requestAnimationFrame(gameLoop);
        return;
    }

    snakeGame.lastTime = currentTime;

    if (!snakeGame.gamePaused) {
        updateSnakeGame();
        renderSnakeGame();
    }

    snakeGame.animationId = requestAnimationFrame(gameLoop);
}

function updateSnakeGame() {
    // 如果蛇还没有移动方向，不更新
    if (snakeGame.direction.x === 0 && snakeGame.direction.y === 0) return;

    // 计算新头部位置
    const head = { ...snakeGame.snake[0] };
    head.x += snakeGame.direction.x;
    head.y += snakeGame.direction.y;

    // 检查墙壁碰撞 - 穿越到另一边（不会结束游戏）
    if (head.x < 0) {
        head.x = snakeGame.tileCount - 1;
    } else if (head.x >= snakeGame.tileCount) {
        head.x = 0;
    }

    if (head.y < 0) {
        head.y = snakeGame.tileCount - 1;
    } else if (head.y >= snakeGame.tileCount) {
        head.y = 0;
    }

    // 检查自身碰撞
    for (let segment of snakeGame.snake) {
        if (head.x === segment.x && head.y === segment.y) {
            gameOverSnakeGame();
            return;
        }
    }

    // 添加新头部
    snakeGame.snake.unshift(head);

    // 检查是否吃到食物
    if (head.x === snakeGame.food.x && head.y === snakeGame.food.y) {
        // 吃到食物
        snakeGame.score += 10;
        snakeGame.collectedLetters.push(snakeGame.food.letter);

        // 发音当前字母，并添加视觉反馈
        console.log('Collected letter:', snakeGame.food.letter);
        speakLetter(snakeGame.food.letter);

        // 添加收集字母的视觉反馈效果
        showCollectionEffect();

        // 播放鼓励语音（每隔几个字母）
        if (snakeGame.collectedLetters.length % 3 === 0) {
            setTimeout(() => {
                speakEncouragement();
            }, 800);
        }

        // 生成下一个食物
        snakeGame.currentLetterIndex++;
        if (snakeGame.currentLetterIndex >= letters.length) {
            snakeGame.currentLetterIndex = 0; // 循环
        }
        generateFood();

        // 温和地增加游戏速度（更适合小朋友）
        if (snakeGame.speed > 150) { // 设置最低速度为150ms，不会太快
            snakeGame.speed -= 5; // 减速幅度更大，让速度增长更慢
        }

        updateSnakeGameUI();
    } else {
        // 没吃到食物，移除尾部
        snakeGame.snake.pop();
    }
}

function renderSnakeGame() {
    const ctx = snakeGame.ctx;
    const canvas = snakeGame.canvas;

    // 清空画布
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 绘制网格（可选）
    ctx.strokeStyle = '#e9ecef';
    ctx.lineWidth = 1;
    for (let i = 0; i <= snakeGame.tileCount; i++) {
        const pos = i * snakeGame.gridSize;
        ctx.beginPath();
        ctx.moveTo(pos, 0);
        ctx.lineTo(pos, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, pos);
        ctx.lineTo(canvas.width, pos);
        ctx.stroke();
    }

    // 绘制蛇
    snakeGame.snake.forEach((segment, index) => {
        if (index === 0) {
            // 蛇头
            ctx.fillStyle = '#4facfe';
        } else {
            // 蛇身
            ctx.fillStyle = '#a8edea';
        }
        ctx.fillRect(
            segment.x * snakeGame.gridSize + 2,
            segment.y * snakeGame.gridSize + 2,
            snakeGame.gridSize - 4,
            snakeGame.gridSize - 4
        );
    });

    // 绘制食物（字母）
    const foodCenterX = snakeGame.food.x * snakeGame.gridSize + snakeGame.gridSize / 2;
    const foodCenterY = snakeGame.food.y * snakeGame.gridSize + snakeGame.gridSize / 2;

    // 食物背景圆圈
    ctx.fillStyle = '#ff6b6b';
    ctx.beginPath();
    ctx.arc(foodCenterX, foodCenterY, snakeGame.gridSize / 2 - 2, 0, Math.PI * 2);
    ctx.fill();

    // 食物字母
    ctx.fillStyle = 'white';
    ctx.font = `bold ${snakeGame.gridSize * 0.6}px Fredoka`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(snakeGame.food.letter, foodCenterX, foodCenterY);
}

function generateFood() {
    // 生成不与蛇重叠的食物位置
    let newFood;
    do {
        newFood = {
            x: Math.floor(Math.random() * snakeGame.tileCount),
            y: Math.floor(Math.random() * snakeGame.tileCount),
            letter: letters[snakeGame.currentLetterIndex]
        };
    } while (snakeGame.snake.some(segment =>
        segment.x === newFood.x && segment.y === newFood.y
    ));

    snakeGame.food = newFood;
}

function updateSnakeGameUI() {
    document.getElementById('snake-score').textContent = snakeGame.score;
    document.getElementById('current-target-letter').textContent = snakeGame.food.letter;
    document.getElementById('collected-letters').textContent =
        snakeGame.collectedLetters.length > 0 ? snakeGame.collectedLetters.join(', ') : '无';
}

function togglePauseSnakeGame() {
    if (!snakeGame.gameRunning) return;

    snakeGame.gamePaused = !snakeGame.gamePaused;

    if (snakeGame.gamePaused) {
        document.getElementById('overlay-title').textContent = '游戏暂停';
        document.getElementById('overlay-message').textContent = '按空格键继续游戏';
        document.getElementById('start-snake').textContent = '▶️ 继续游戏';
        document.getElementById('game-overlay').classList.remove('hidden');
    } else {
        document.getElementById('game-overlay').classList.add('hidden');
    }
}

function gameOverSnakeGame() {
    snakeGame.gameRunning = false;

    if (snakeGame.animationId) {
        cancelAnimationFrame(snakeGame.animationId);
    }

    // 显示游戏结束界面
    const overlay = document.getElementById('game-overlay');
    const title = document.getElementById('overlay-title');
    const message = document.getElementById('overlay-message');
    const button = document.getElementById('start-snake');

    title.textContent = '游戏结束！';
    message.innerHTML = `
        得分: ${snakeGame.score}<br>
        收集的字母: ${snakeGame.collectedLetters.join(', ')}<br>
        收集了 ${snakeGame.collectedLetters.length} 个字母
    `;
    button.textContent = '🔄 重新开始';

    overlay.classList.remove('hidden');
}

function resetSnakeGame() {
    snakeGame.gameRunning = false;
    snakeGame.gamePaused = false;

    if (snakeGame.animationId) {
        cancelAnimationFrame(snakeGame.animationId);
    }

    // 重置游戏状态
    snakeGame.snake = [{ x: Math.floor(snakeGame.tileCount / 2), y: Math.floor(snakeGame.tileCount / 2) }];
    snakeGame.direction = { x: 0, y: 0 };
    snakeGame.score = 0;
    snakeGame.currentLetterIndex = 0;
    snakeGame.collectedLetters = [];
    snakeGame.speed = 300; // 重置为较慢的速度

    // 重置拖动状态
    snakeGame.isDragging = false;
    snakeGame.dragStart = null;
    snakeGame.dragEnd = null;

    // 显示开始界面
    drawSnakeGameStartScreen();

    // 更新UI
    updateSnakeGameUI();

    // 显示开始按钮
    document.getElementById('overlay-title').textContent = '字母贪吃蛇';
    document.getElementById('overlay-message').textContent = '用鼠标拖动控制蛇吃字母';
    document.getElementById('start-snake').textContent = '🎮 开始游戏';
}

// 语音鼓励功能
function speakEncouragement() {
    const encouragements = [
        "Great job!",
        "Excellent!",
        "Keep going!",
        "Wonderful!",
        "Amazing!",
        "Good work!",
        "You're doing great!",
        "Fantastic!"
    ];

    const randomEncouragement = encouragements[Math.floor(Math.random() * encouragements.length)];

    // 使用speakText函数播放鼓励语音
    const utterance = new SpeechSynthesisUtterance(randomEncouragement);
    utterance.lang = 'en-US';
    utterance.rate = 1.0;
    utterance.pitch = 1.2; // 稍微高一点的音调，更活泼
    utterance.volume = 1.0;

    // 使用相同的语音选择逻辑
    if ('speechSynthesis' in window) {
        const voices = speechSynthesis.getVoices();

        // 尝试使用用户保存的语音
        const savedVoiceName = localStorage.getItem('preferredVoice');
        if (savedVoiceName) {
            const selectedVoice = voices.find(v => v.name === savedVoiceName);
            if (selectedVoice) {
                utterance.voice = selectedVoice;
            }
        } else {
            // 尝试使用Fred语音
            const fredVoice = voices.find(voice =>
                voice.name.toLowerCase().includes('fred') && voice.lang === 'en-US'
            );
            if (fredVoice) {
                utterance.voice = fredVoice;
            }
        }

        speechSynthesis.speak(utterance);
    }
}

