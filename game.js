// ===== Math Adventure - Game Logic with User Management =====

// ===== Internationalization (i18n) =====
let currentLanguage = 'sq';

const translations = {
    en: {
        // Exercise book labels
        subjectLabel: 'Subject',
        subjectName: 'Maths',
        streakLabel: 'In a row',
        livesLabel: 'Lives',
        timeLabel: 'Time',
        livesLeft: '{count} of 5 lives left',
        soundOn: 'Turn sound on',
        soundOff: 'Turn sound off',
        circumference: 'Circumference',
        percentOf: '{percent}% of {whole} = ?',
        whatPercent: '{part} is ?% of {whole}',

        // App title and main
        appTitle: 'Math Adventure',
        funMathForKids: 'Fun Math for Kids',
        whoIsPlaying: "Who's playing today?",
        addNewPlayer: 'Add New Player',
        managePlayers: 'Manage Players',

        // Registration
        createProfile: 'Create Your Profile',
        letsGetSetup: "Let's get you set up for learning",
        whatsYourName: "What's your name?",
        enterName: 'Enter your name...',
        pickAvatar: 'Pick your avatar',
        selectGradeLevels: 'Select your grade levels:',
        canChooseMultiple: 'You can choose one or more',
        selectAllGrades: 'Select All Grades',
        createProfileBtn: 'Create Profile',
        selectLanguage: 'Choose your language:',

        // Grade levels
        grade: 'Grade',
        grades: 'Grades',
        gradeOrdinal: { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th', 5: '5th', 6: '6th', 7: '7th', 8: '8th', 9: '9th', 10: '10th', 11: '11th', 12: '12th', 13: '13th' },
        gradeDescriptions: {
            1: 'Numbers 1-20, Simple Addition',
            2: 'Numbers to 100, Add & Subtract',
            3: 'Multiplication & Division',
            4: 'Fractions & Word Problems',
            5: 'Decimals & Percentages',
            6: 'Order of Operations, Negatives',
            7: 'Pre-Algebra, Ratios',
            8: 'Two-Step Equations, Exponents',
            9: 'Linear Equations, Basic Geometry',
            10: 'Quadratics, Systems of Equations',
            11: 'Trigonometry Basics, Polynomials',
            12: 'Advanced Trig, Logarithms',
            13: 'Pre-Calculus Concepts'
        },
        // Grade group labels
        elementary: 'Elementary',
        middleSchool: 'Middle School',
        highSchool: 'High School',
        advanced: 'Advanced',

        // Edit profile
        editProfile: 'Edit Profile',
        name: 'Name',
        avatar: 'Avatar',
        gradeLevels: 'Grade Levels',
        saveChanges: 'Save Changes',

        // Manage users
        managePlayersTitle: 'Manage Players',
        editOrRemove: 'Edit or remove player profiles',
        noPlayersToManage: 'No players to manage.',
        games: 'Games',

        // Delete modal
        deletePlayer: 'Delete Player?',
        deleteConfirm: "Are you sure you want to delete this player? This cannot be undone.",
        yesDelete: 'Yes, Delete',
        cancel: 'Cancel',

        // Welcome screen
        welcomeBack: 'Welcome back,',
        yourProgress: 'Your Progress',
        totalGames: 'Games',
        totalStars: 'Total Stars',
        bestStreak: 'Best Streak',
        collectedPrizes: 'Collected Prizes',
        startAdventure: 'Start Adventure',
        switchPlayer: 'Switch Player',

        // Grade selection
        chooseLevel: 'Choose Your Level',
        pickLevel: 'Pick the level you want to practice',

        // Game mode selection
        chooseGame: 'Choose Your Game',
        fillTheGap: 'Fill the Gap',
        fillTheGapDesc: 'Find the missing number',
        quickQuiz: 'Quick Quiz',
        quickQuizDesc: 'Answer as fast as you can',
        matchGame: 'Match Game',
        matchGameDesc: 'Match problems with answers',
        bubblePop: 'Bubble Pop',
        bubblePopDesc: 'Pop the right answer',
        speedChallenge: 'Speed Challenge',
        speedChallengeDesc: 'How many can you solve?',
        memoryMatch: 'Memory Match',
        memoryMatchDesc: 'Find matching pairs',
        numberOrder: 'Number Order',
        numberOrderDesc: 'Sort the numbers',
        trueFalse: 'True or False',
        trueFalseDesc: 'Is the equation correct?',
        timedChallenge: 'Timed Challenge',
        timedChallengeDesc: 'Beat the clock',
        wordProblems: 'Word Problems',
        wordProblemsDesc: 'Real-world math',
        equationSolver: 'Equation Solver',
        equationSolverDesc: 'Solve for X',
        geometryGames: 'Geometry',
        geometryGamesDesc: 'Shapes & angles',
        true: 'True',
        false: 'False',
        sortAscending: 'Sort smallest to largest',
        sortDescending: 'Sort largest to smallest',
        timeUp: 'Time is up',
        questionsAnswered: 'Questions Answered',

        // Word problem content
        wpNames: ['Alex', 'Sam', 'Jordan', 'Taylor', 'Morgan', 'Casey'],
        wpItems: {
            apples: 'apples', books: 'books', cookies: 'cookies',
            pencils: 'pencils', stickers: 'stickers', marbles: 'marbles'
        },
        wpTemplates: {
            addition: [
                '{name} has {a} {items}. {name2} gives them {b} more. How many {items} does {name} have now?',
                'There are {a} {items} in one box and {b} in another. How many total?'
            ],
            subtraction: [
                '{name} has {a} {items}. {name} gives {b} to {name2}. How many are left?'
            ],
            multiplication: [
                'There are {a} boxes. Each has {b} {items}. How many total?',
                '{name} buys {a} {items} at ${b} each. Total cost?'
            ],
            division: [
                '{name} shares {total} {items} equally among {b} friends. Each gets?'
            ]
        },

        // Geometry content
        rectangle: 'Rectangle',
        triangle: 'Triangle',
        circle: 'Circle',
        square: 'Square',
        area: 'Area',
        perimeter: 'Perimeter',
        radius: 'Radius',
        side: 'Side',
        base: 'Base',
        height: 'Height',
        width: 'Width',
        length: 'Length',
        geoAreaQuestion: '{shape}: {dims}, Area = ?',
        geoPerimeterQuestion: '{shape}: {dims}, Perimeter = ?',

        // Equation solver
        solveForX: 'Solve for x',

        // Game screen
        back: 'Back',
        checkAnswer: 'Check Answer',
        questionOf: 'Question {current} of {total}',
        prizes: 'Prizes:',

        // Character speech
        letsDoThis: "Let's do this!",
        encouragement: [
            "You've got this!",
            "Keep going!",
            "Almost there!",
            "You're doing great!",
            "Fantastic!",
            "Way to go!"
        ],
        correct: [
            "Excellent!",
            "Perfect!",
            "Amazing!",
            "Brilliant!",
            "Superstar!",
            "Wonderful!"
        ],
        incorrect: [
            "Try again!",
            "Almost!",
            "Keep trying!",
            "You can do it!",
            "Don't give up!"
        ],
        streak: [
            "On fire!",
            "Unstoppable!",
            "Incredible streak!",
            "Math wizard!"
        ],

        // Feedback
        correctFeedback: ['Correct!', 'Awesome!', 'Perfect!', 'Great job!'],
        answerWas: 'The answer was {answer}',

        // Prize popup
        youWonPrize: 'You won a prize',
        bonusPoints: '+{points} bonus points',
        inARow: '{count} in a row',
        prizesWon: 'Prizes Won',

        // Prize names
        prizeNames: {
            'Gift Box': 'Gift Box',
            'Lollipop': 'Lollipop',
            'Cookie': 'Cookie',
            'Teddy Bear': 'Teddy Bear',
            'Balloon': 'Balloon',
            'Ice Cream': 'Ice Cream',
            'Ribbon': 'Ribbon',
            'Golden Star': 'Golden Star',
            'Medal': 'Medal',
            'Circus Ticket': 'Circus Ticket',
            'Butterfly': 'Butterfly',
            'Rainbow': 'Rainbow',
            'Paint Set': 'Paint Set',
            'Game Controller': 'Game Controller',
            'Storybook': 'Storybook',
            'Puzzle Piece': 'Puzzle Piece',
            'Music Note': 'Music Note',
            'Rocket Ship': 'Rocket Ship',
            'Crown': 'Crown',
            'Diamond': 'Diamond'
        },

        // Results screen
        amazingJob: 'Amazing Job',
        goodTry: 'Good Try',
        keepPracticing: 'Keep Practicing',
        score: 'Score',
        correctLabel: 'Correct',
        playAgain: 'Play Again',
        differentGame: 'Different Game',
        home: 'Home',

        // Achievements
        perfectScore: 'Perfect Score',
        hotStreak: 'Hot Streak',
        mathStar: 'Math Star',
        flawless: 'Flawless',
        prizeCollector: 'Prize Collector',

        // Fraction problems
        whichIsBigger: 'Which is bigger: {f1} or {f2}?',

        // Validation
        pleaseEnterName: 'Please enter your name!',
        pleaseSelectGrade: 'Please select at least one grade level!',
        noPlayersYet: 'No players yet! Click below to add your first player.',

        // PIN related
        createPin: 'Create a 4-digit PIN:',
        pinHint: 'This keeps your profile private',
        enterPin: 'Enter your PIN:',
        wrongPin: 'Wrong PIN! Try again.',
        changePin: 'Change PIN:',
        changePinHint: 'Leave empty to keep current PIN',
        pleaseEnterPin: 'Please enter a 4-digit PIN!',

        // Power of Numbers
        learnPowers: 'Learn Powers',
        powerOfNumbers: 'Power of Numbers',
        learnExponents: 'Learn about exponents and powers',
        learnTab: 'Learn',
        playTab: 'Play',
        whatArePowers: 'What are Powers?',
        powersExplanation: 'When we multiply a number by itself, we use powers! For example:',
        partsOfPower: 'Parts of a Power',
        baseLabel: 'Base',
        baseDesc: '(the number we multiply)',
        exponentLabel: 'Exponent',
        exponentDesc: '(how many times)',
        anatomyExample: '3⁴ = 3 × 3 × 3 × 3 = 81',
        squareNumbers: 'Square Numbers (²)',
        squareExplanation: 'When the exponent is 2, we call it "squared":',
        cubeNumbers: 'Cube Numbers (³)',
        cubeExplanation: 'When the exponent is 3, we call it "cubed":',
        playPowerGame: 'Play Power Game',
        chooseDifficulty: 'Choose Difficulty',
        easy: 'Easy',
        easyDesc: 'Squares (1-5)²',
        medium: 'Medium',
        mediumDesc: 'Squares (1-10)²',
        hard: 'Hard',
        hardDesc: 'Squares & Cubes',
        whatIs: 'What is',
        powerWizard: 'Power Wizard'
    },
    de: {
        // Exercise book labels
        subjectLabel: 'Fach',
        subjectName: 'Mathe',
        streakLabel: 'In Folge',
        livesLabel: 'Leben',
        timeLabel: 'Zeit',
        livesLeft: 'Noch {count} von 5 Leben',
        soundOn: 'Ton einschalten',
        soundOff: 'Ton ausschalten',
        circumference: 'Umfang',
        percentOf: '{percent}% von {whole} = ?',
        whatPercent: '{part} sind ?% von {whole}',

        // App title and main
        appTitle: 'Mathe-Abenteuer',
        funMathForKids: 'Mathe-Spaß für Kinder',
        whoIsPlaying: 'Wer spielt heute?',
        addNewPlayer: 'Neuen Spieler hinzufügen',
        managePlayers: 'Spieler verwalten',

        // Registration
        createProfile: 'Erstelle dein Profil',
        letsGetSetup: 'Lass uns alles einrichten',
        whatsYourName: 'Wie heißt du?',
        enterName: 'Gib deinen Namen ein...',
        pickAvatar: 'Wähle deinen Avatar',
        selectGradeLevels: 'Wähle deine Klassenstufen:',
        canChooseMultiple: 'Du kannst eine oder mehrere wählen',
        selectAllGrades: 'Alle Klassen auswählen',
        createProfileBtn: 'Profil erstellen',
        selectLanguage: 'Wähle deine Sprache:',

        // Grade levels
        grade: 'Klasse',
        grades: 'Klassen',
        gradeOrdinal: { 1: '1.', 2: '2.', 3: '3.', 4: '4.', 5: '5.', 6: '6.', 7: '7.', 8: '8.', 9: '9.', 10: '10.', 11: '11.', 12: '12.', 13: '13.' },
        gradeDescriptions: {
            1: 'Zahlen 1-20, Einfache Addition',
            2: 'Zahlen bis 100, Addieren & Subtrahieren',
            3: 'Multiplikation & Division',
            4: 'Brüche & Textaufgaben',
            5: 'Dezimalzahlen & Prozente',
            6: 'Rechenreihenfolge, Negative Zahlen',
            7: 'Vor-Algebra, Verhältnisse',
            8: 'Zweistufige Gleichungen, Exponenten',
            9: 'Lineare Gleichungen, Grundgeometrie',
            10: 'Quadratische Gleichungen, Systeme',
            11: 'Trigonometrie Grundlagen, Polynome',
            12: 'Fortgeschrittene Trig, Logarithmen',
            13: 'Vorkalkül-Konzepte'
        },
        // Grade group labels
        elementary: 'Grundschule',
        middleSchool: 'Mittelstufe',
        highSchool: 'Oberstufe',
        advanced: 'Fortgeschritten',

        // Edit profile
        editProfile: 'Profil bearbeiten',
        name: 'Name',
        avatar: 'Avatar',
        gradeLevels: 'Klassenstufen',
        saveChanges: 'Änderungen speichern',

        // Manage users
        managePlayersTitle: 'Spieler verwalten',
        editOrRemove: 'Spielerprofile bearbeiten oder entfernen',
        noPlayersToManage: 'Keine Spieler zum Verwalten.',
        games: 'Spiele',

        // Delete modal
        deletePlayer: 'Spieler löschen?',
        deleteConfirm: 'Bist du sicher, dass du diesen Spieler löschen möchtest? Das kann nicht rückgängig gemacht werden.',
        yesDelete: 'Ja, löschen',
        cancel: 'Abbrechen',

        // Welcome screen
        welcomeBack: 'Willkommen zurück,',
        yourProgress: 'Dein Fortschritt',
        totalGames: 'Spiele',
        totalStars: 'Sterne gesamt',
        bestStreak: 'Beste Serie',
        collectedPrizes: 'Gesammelte Preise',
        startAdventure: 'Abenteuer starten',
        switchPlayer: 'Spieler wechseln',

        // Grade selection
        chooseLevel: 'Wähle dein Level',
        pickLevel: 'Wähle das Level zum Üben',

        // Game mode selection
        chooseGame: 'Wähle dein Spiel',
        fillTheGap: 'Lücke füllen',
        fillTheGapDesc: 'Finde die fehlende Zahl',
        quickQuiz: 'Schnelles Quiz',
        quickQuizDesc: 'Antworte so schnell du kannst',
        matchGame: 'Zuordnungsspiel',
        matchGameDesc: 'Ordne Aufgaben den Lösungen zu',
        bubblePop: 'Blasen platzen',
        bubblePopDesc: 'Platze die richtige Antwort',
        speedChallenge: 'Schnelligkeitstest',
        speedChallengeDesc: 'Wie viele schaffst du?',
        memoryMatch: 'Memory-Spiel',
        memoryMatchDesc: 'Finde passende Paare',
        numberOrder: 'Zahlen ordnen',
        numberOrderDesc: 'Sortiere die Zahlen',
        trueFalse: 'Wahr oder Falsch',
        trueFalseDesc: 'Stimmt die Gleichung?',
        timedChallenge: 'Zeitchallenge',
        timedChallengeDesc: 'Schlag die Uhr',
        wordProblems: 'Textaufgaben',
        wordProblemsDesc: 'Mathe im Alltag',
        equationSolver: 'Gleichungslöser',
        equationSolverDesc: 'Löse nach X',
        geometryGames: 'Geometrie',
        geometryGamesDesc: 'Formen & Winkel',
        true: 'Wahr',
        false: 'Falsch',
        sortAscending: 'Sortiere von klein nach groß',
        sortDescending: 'Sortiere von groß nach klein',
        timeUp: 'Zeit ist um',
        questionsAnswered: 'Beantwortete Fragen',

        // Word problem content
        wpNames: ['Max', 'Anna', 'Tom', 'Lisa', 'Felix', 'Emma'],
        wpItems: {
            apples: 'Äpfel', books: 'Bücher', cookies: 'Kekse',
            pencils: 'Stifte', stickers: 'Aufkleber', marbles: 'Murmeln'
        },
        wpTemplates: {
            addition: [
                '{name} hat {a} {items}. {name2} gibt ihm/ihr {b} mehr. Wie viele {items} hat {name} jetzt?',
                'Es sind {a} {items} in einer Kiste und {b} in einer anderen. Wie viele insgesamt?'
            ],
            subtraction: [
                '{name} hat {a} {items}. {name} gibt {b} an {name2}. Wie viele bleiben übrig?'
            ],
            multiplication: [
                'Es gibt {a} Kisten. Jede hat {b} {items}. Wie viele insgesamt?',
                '{name} kauft {a} {items} für je {b}€. Gesamtkosten?'
            ],
            division: [
                '{name} teilt {total} {items} gleichmäßig unter {b} Freunden auf. Wie viele bekommt jeder?'
            ]
        },

        // Geometry content
        rectangle: 'Rechteck',
        triangle: 'Dreieck',
        circle: 'Kreis',
        square: 'Quadrat',
        area: 'Fläche',
        perimeter: 'Umfang',
        radius: 'Radius',
        side: 'Seite',
        base: 'Basis',
        height: 'Höhe',
        width: 'Breite',
        length: 'Länge',
        geoAreaQuestion: '{shape}: {dims}, Fläche = ?',
        geoPerimeterQuestion: '{shape}: {dims}, Umfang = ?',

        // Equation solver
        solveForX: 'Löse nach x',

        // Game screen
        back: 'Zurück',
        checkAnswer: 'Antwort prüfen',
        questionOf: 'Frage {current} von {total}',
        prizes: 'Preise:',

        // Character speech
        letsDoThis: 'Los geht\'s!',
        encouragement: [
            "Du schaffst das!",
            "Weiter so!",
            "Fast geschafft!",
            "Du machst das toll!",
            "Fantastisch!",
            "Super gemacht!"
        ],
        correct: [
            "Ausgezeichnet!",
            "Perfekt!",
            "Toll!",
            "Brillant!",
            "Superstar!",
            "Wunderbar!"
        ],
        incorrect: [
            "Versuch's nochmal!",
            "Fast!",
            "Weiter versuchen!",
            "Du schaffst es!",
            "Gib nicht auf!"
        ],
        streak: [
            "Auf Feuer!",
            "Nicht zu stoppen!",
            "Unglaubliche Serie!",
            "Mathe-Zauberer!"
        ],

        // Feedback
        correctFeedback: ['Richtig!', 'Super!', 'Perfekt!', 'Gut gemacht!'],
        answerWas: 'Die Antwort war {answer}',

        // Prize popup
        youWonPrize: 'Du hast einen Preis gewonnen',
        bonusPoints: '+{points} Bonuspunkte',
        inARow: '{count} hintereinander',
        prizesWon: 'Gewonnene Preise',

        // Prize names
        prizeNames: {
            'Gift Box': 'Geschenkbox',
            'Lollipop': 'Lutscher',
            'Cookie': 'Keks',
            'Teddy Bear': 'Teddybär',
            'Balloon': 'Luftballon',
            'Ice Cream': 'Eiscreme',
            'Ribbon': 'Schleife',
            'Golden Star': 'Goldener Stern',
            'Medal': 'Medaille',
            'Circus Ticket': 'Zirkuskarte',
            'Butterfly': 'Schmetterling',
            'Rainbow': 'Regenbogen',
            'Paint Set': 'Malset',
            'Game Controller': 'Spielcontroller',
            'Storybook': 'Geschichtenbuch',
            'Puzzle Piece': 'Puzzleteil',
            'Music Note': 'Musiknote',
            'Rocket Ship': 'Rakete',
            'Crown': 'Krone',
            'Diamond': 'Diamant'
        },

        // Results screen
        amazingJob: 'Toll gemacht',
        goodTry: 'Guter Versuch',
        keepPracticing: 'Weiter üben',
        score: 'Punkte',
        correctLabel: 'Richtig',
        playAgain: 'Nochmal spielen',
        differentGame: 'Anderes Spiel',
        home: 'Startseite',

        // Achievements
        perfectScore: 'Perfekte Punktzahl',
        hotStreak: 'Heiße Serie',
        mathStar: 'Mathe-Star',
        flawless: 'Fehlerlos',
        prizeCollector: 'Preissammler',

        // Fraction problems
        whichIsBigger: 'Was ist größer: {f1} oder {f2}?',

        // Validation
        pleaseEnterName: 'Bitte gib deinen Namen ein!',
        pleaseSelectGrade: 'Bitte wähle mindestens eine Klassenstufe!',
        noPlayersYet: 'Noch keine Spieler! Klicke unten, um deinen ersten Spieler hinzuzufügen.',

        // PIN related
        createPin: 'Erstelle eine 4-stellige PIN:',
        pinHint: 'Das hält dein Profil privat',
        enterPin: 'Gib deine PIN ein:',
        wrongPin: 'Falsche PIN! Versuche es erneut.',
        changePin: 'PIN ändern:',
        changePinHint: 'Leer lassen, um aktuelle PIN zu behalten',
        pleaseEnterPin: 'Bitte gib eine 4-stellige PIN ein!',

        // Power of Numbers
        learnPowers: 'Potenzen lernen',
        powerOfNumbers: 'Potenzen',
        learnExponents: 'Lerne über Exponenten und Potenzen',
        learnTab: 'Lernen',
        playTab: 'Spielen',
        whatArePowers: 'Was sind Potenzen?',
        powersExplanation: 'Wenn wir eine Zahl mit sich selbst multiplizieren, benutzen wir Potenzen! Zum Beispiel:',
        partsOfPower: 'Teile einer Potenz',
        baseLabel: 'Basis',
        baseDesc: '(die Zahl, die wir multiplizieren)',
        exponentLabel: 'Exponent',
        exponentDesc: '(wie oft)',
        anatomyExample: '3⁴ = 3 × 3 × 3 × 3 = 81',
        squareNumbers: 'Quadratzahlen (²)',
        squareExplanation: 'Wenn der Exponent 2 ist, sagen wir "zum Quadrat":',
        cubeNumbers: 'Kubikzahlen (³)',
        cubeExplanation: 'Wenn der Exponent 3 ist, sagen wir "hoch drei":',
        playPowerGame: 'Potenzen-Spiel spielen',
        chooseDifficulty: 'Schwierigkeit wählen',
        easy: 'Einfach',
        easyDesc: 'Quadrate (1-5)²',
        medium: 'Mittel',
        mediumDesc: 'Quadrate (1-10)²',
        hard: 'Schwer',
        hardDesc: 'Quadrate & Kuben',
        whatIs: 'Was ist',
        powerWizard: 'Potenzen-Zauberer'
    },
    sq: {
        // Exercise book labels
        subjectLabel: 'Lënda',
        subjectName: 'Matematikë',
        streakLabel: 'Radhazi',
        livesLabel: 'Jetë',
        timeLabel: 'Koha',
        livesLeft: '{count} nga 5 jetë',
        soundOn: 'Ndize zërin',
        soundOff: 'Fike zërin',
        circumference: 'Perimetri',
        percentOf: '{percent}% e {whole} = ?',
        whatPercent: '{part} është ?% e {whole}',

        // App title and main
        appTitle: 'Aventura e Matematikës',
        funMathForKids: 'Matematikë Argëtuese për Fëmijë',
        whoIsPlaying: 'Kush po luan sot?',
        addNewPlayer: 'Shto Lojtar të Ri',
        managePlayers: 'Menaxho Lojtarët',

        // Registration
        createProfile: 'Krijo Profilin Tënd',
        letsGetSetup: 'Le të të përgatisim për të mësuar',
        whatsYourName: 'Si të quajnë?',
        enterName: 'Shkruaj emrin tënd...',
        pickAvatar: 'Zgjidh avatarin tënd',
        selectGradeLevels: 'Zgjidh klasën tënde:',
        canChooseMultiple: 'Mund të zgjedhësh një ose më shumë',
        selectAllGrades: 'Zgjidh të Gjitha Klasat',
        createProfileBtn: 'Krijo Profilin',
        selectLanguage: 'Zgjidh gjuhën tënde:',

        // Grade levels
        grade: 'Klasa',
        grades: 'Klasat',
        gradeOrdinal: { 1: 'e 1-rë', 2: 'e 2-të', 3: 'e 3-të', 4: 'e 4-të', 5: 'e 5-të', 6: 'e 6-të', 7: 'e 7-të', 8: 'e 8-të', 9: 'e 9-të', 10: 'e 10-të', 11: 'e 11-të', 12: 'e 12-të', 13: 'e 13-të' },
        gradeDescriptions: {
            1: 'Numrat 1-20, Mbledhje e Thjeshtë',
            2: 'Numrat deri në 100, Mbledh & Zbrit',
            3: 'Shumëzim & Pjesëtim',
            4: 'Thyesa & Probleme me Fjalë',
            5: 'Dhjetorë & Përqindje',
            6: 'Rendi i Veprimeve, Negativë',
            7: 'Para-Algjebrë, Raportet',
            8: 'Ekuacione Dy-Hapash, Eksponentë',
            9: 'Ekuacione Lineare, Gjeometri Bazë',
            10: 'Ekuacione Kuadratike, Sisteme',
            11: 'Trigonometri Bazë, Polinome',
            12: 'Trigonometri e Avancuar, Logaritme',
            13: 'Koncepte Para-Kalkulus'
        },
        // Grade group labels
        elementary: 'Fillore',
        middleSchool: 'Shkollë e Mesme',
        highSchool: 'Gjimnaz',
        advanced: 'E Avancuar',

        // Edit profile
        editProfile: 'Ndrysho Profilin',
        name: 'Emri',
        avatar: 'Avatari',
        gradeLevels: 'Nivelet e Klasës',
        saveChanges: 'Ruaj Ndryshimet',

        // Manage users
        managePlayersTitle: 'Menaxho Lojtarët',
        editOrRemove: 'Ndrysho ose fshi profilet e lojtarëve',
        noPlayersToManage: 'Nuk ka lojtarë për të menaxhuar.',
        games: 'Lojëra',

        // Delete modal
        deletePlayer: 'Fshi Lojtarin?',
        deleteConfirm: 'Je i sigurt që dëshiron të fshish këtë lojtar? Kjo nuk mund të zhbëhet.',
        yesDelete: 'Po, Fshije',
        cancel: 'Anulo',

        // Welcome screen
        welcomeBack: 'Mirësevjen përsëri,',
        yourProgress: 'Progresi Yt',
        totalGames: 'Lojëra',
        totalStars: 'Yje Gjithsej',
        bestStreak: 'Seria më e Mirë',
        collectedPrizes: 'Çmimet e Mbledhura',
        startAdventure: 'Fillo Aventurën',
        switchPlayer: 'Ndrysho Lojtarin',

        // Grade selection
        chooseLevel: 'Zgjidh Nivelin Tënd',
        pickLevel: 'Zgjidh nivelin që dëshiron të praktikosh',

        // Game mode selection
        chooseGame: 'Zgjidh Lojën Tënde',
        fillTheGap: 'Plotëso Boshllëkun',
        fillTheGapDesc: 'Gjej numrin që mungon',
        quickQuiz: 'Kuiz i Shpejtë',
        quickQuizDesc: 'Përgjigju sa më shpejt',
        matchGame: 'Loja e Përputhjes',
        matchGameDesc: 'Përputh problemet me përgjigjet',
        bubblePop: 'Plasni Flluska',
        bubblePopDesc: 'Plasni përgjigjen e saktë',
        speedChallenge: 'Sfida e Shpejtësisë',
        speedChallengeDesc: 'Sa mund të zgjidhësh?',
        memoryMatch: 'Loja e Kujtesës',
        memoryMatchDesc: 'Gjej çiftet përkatëse',
        numberOrder: 'Radhit Numrat',
        numberOrderDesc: 'Radhit numrat',
        trueFalse: 'E Vërtetë apo e Gabuar',
        trueFalseDesc: 'A është ekuacioni i saktë?',
        timedChallenge: 'Sfidë me Kohë',
        timedChallengeDesc: 'Mund orën',
        wordProblems: 'Probleme me Fjalë',
        wordProblemsDesc: 'Matematikë reale',
        equationSolver: 'Zgjidhës Ekuacionesh',
        equationSolverDesc: 'Zgjidh për X',
        geometryGames: 'Gjeometri',
        geometryGamesDesc: 'Forma & kënde',
        true: 'E Vërtetë',
        false: 'E Gabuar',
        sortAscending: 'Radhit nga më i vogli te më i madhi',
        sortDescending: 'Radhit nga më i madhi te më i vogli',
        timeUp: 'Koha mbaroi',
        questionsAnswered: 'Pyetje të Përgjiguara',

        // Word problem content
        wpNames: ['Arbi', 'Elsa', 'Lindi', 'Genta', 'Bledi', 'Drita'],
        wpItems: {
            apples: 'mollë', books: 'libra', cookies: 'biskota',
            pencils: 'lapsa', stickers: 'ngjitëse', marbles: 'rruza'
        },
        wpTemplates: {
            addition: [
                '{name} ka {a} {items}. {name2} i jep {b} të tjera. Sa {items} ka {name} tani?',
                'Ka {a} {items} në një kuti dhe {b} në tjetrën. Sa janë gjithsej?'
            ],
            subtraction: [
                '{name} ka {a} {items}. {name} i jep {b} {name2}. Sa mbetën?'
            ],
            multiplication: [
                'Ka {a} kuti. Secila ka {b} {items}. Sa janë gjithsej?',
                '{name} blen {a} {items} me {b}€ secila. Sa kushton gjithsej?'
            ],
            division: [
                '{name} ndan {total} {items} në mënyrë të barabartë mes {b} miqve. Sa merr secili?'
            ]
        },

        // Geometry content
        rectangle: 'Drejtkëndësh',
        triangle: 'Trekëndësh',
        circle: 'Rreth',
        square: 'Katror',
        area: 'Sipërfaqja',
        perimeter: 'Perimetri',
        radius: 'Rrezja',
        side: 'Brinja',
        base: 'Baza',
        height: 'Lartësia',
        width: 'Gjerësia',
        length: 'Gjatësia',
        geoAreaQuestion: '{shape}: {dims}, Sipërfaqja = ?',
        geoPerimeterQuestion: '{shape}: {dims}, Perimetri = ?',

        // Equation solver
        solveForX: 'Zgjidh për x',

        // Game screen
        back: 'Kthehu',
        checkAnswer: 'Kontrollo Përgjigjen',
        questionOf: 'Pyetja {current} nga {total}',
        prizes: 'Çmimet:',

        // Character speech
        letsDoThis: 'Le ta bëjmë!',
        encouragement: [
            "Ti mundesh!",
            "Vazhdo kështu!",
            "Pothuajse!",
            "Po ia del shkëlqyer!",
            "Fantastike!",
            "Bravo!"
        ],
        correct: [
            "Shkëlqyeshëm!",
            "Perfekt!",
            "Mahnitëse!",
            "Brilante!",
            "Yll!",
            "Mrekullueshëm!"
        ],
        incorrect: [
            "Provo përsëri!",
            "Pothuajse!",
            "Vazhdo të provosh!",
            "Ti mundesh!",
            "Mos u dorëzo!"
        ],
        streak: [
            "Në zjarr!",
            "I pandalshëm!",
            "Seri e pabesueshme!",
            "Magjistar i matematikës!"
        ],

        // Feedback
        correctFeedback: ['Saktë!', 'Super!', 'Perfekt!', 'Punë e mirë!'],
        answerWas: 'Përgjigja ishte {answer}',

        // Prize popup
        youWonPrize: 'Fitove një çmim',
        bonusPoints: '+{points} pikë bonus',
        inARow: '{count} radhazi',
        prizesWon: 'Çmimet e Fituara',

        // Prize names
        prizeNames: {
            'Gift Box': 'Kuti Dhurate',
            'Lollipop': 'Lëpirëse',
            'Cookie': 'Biskotë',
            'Teddy Bear': 'Ariu Pelush',
            'Balloon': 'Tullumbace',
            'Ice Cream': 'Akullore',
            'Ribbon': 'Fjongo',
            'Golden Star': 'Yll i Artë',
            'Medal': 'Medalje',
            'Circus Ticket': 'Biletë Cirku',
            'Butterfly': 'Flutur',
            'Rainbow': 'Ylber',
            'Paint Set': 'Set Bojërash',
            'Game Controller': 'Kontrollues Loje',
            'Storybook': 'Libër Tregimesh',
            'Puzzle Piece': 'Copë Puzzle',
            'Music Note': 'Notë Muzikore',
            'Rocket Ship': 'Raketë',
            'Crown': 'Kurorë',
            'Diamond': 'Diamant'
        },

        // Results screen
        amazingJob: 'Punë e Shkëlqyer',
        goodTry: 'Provim i Mirë',
        keepPracticing: 'Vazhdo të Praktikosh',
        score: 'Pikët',
        correctLabel: 'Saktë',
        playAgain: 'Luaj Përsëri',
        differentGame: 'Lojë Tjetër',
        home: 'Ballina',

        // Achievements
        perfectScore: 'Pikë Perfekte',
        hotStreak: 'Seri e Nxehtë',
        mathStar: 'Yll Matematike',
        flawless: 'Pa Gabime',
        prizeCollector: 'Mbledhës Çmimesh',

        // Fraction problems
        whichIsBigger: 'Cila është më e madhe: {f1} apo {f2}?',

        // Validation
        pleaseEnterName: 'Ju lutem shkruani emrin tuaj!',
        pleaseSelectGrade: 'Ju lutem zgjidhni të paktën një nivel klase!',
        noPlayersYet: 'Ende pa lojtarë! Klikoni më poshtë për të shtuar lojtarin e parë.',

        // PIN related
        createPin: 'Krijo një PIN 4-shifror:',
        pinHint: 'Kjo e mban profilin tënd privat',
        enterPin: 'Shkruaj PIN-in tënd:',
        wrongPin: 'PIN i gabuar! Provo përsëri.',
        changePin: 'Ndrysho PIN:',
        changePinHint: 'Lëre bosh për të mbajtur PIN-in aktual',
        pleaseEnterPin: 'Ju lutem shkruani një PIN 4-shifror!',

        // Power of Numbers
        learnPowers: 'Mëso Fuqitë',
        powerOfNumbers: 'Fuqia e Numrave',
        learnExponents: 'Mëso për eksponentët dhe fuqitë',
        learnTab: 'Mëso',
        playTab: 'Luaj',
        whatArePowers: 'Çfarë janë Fuqitë?',
        powersExplanation: 'Kur shumëzojmë një numër me vetveten, përdorim fuqi! Për shembull:',
        partsOfPower: 'Pjesët e një Fuqie',
        baseLabel: 'Baza',
        baseDesc: '(numri që shumëzojmë)',
        exponentLabel: 'Eksponenti',
        exponentDesc: '(sa herë)',
        anatomyExample: '3⁴ = 3 × 3 × 3 × 3 = 81',
        squareNumbers: 'Numrat Katrorë (²)',
        squareExplanation: 'Kur eksponenti është 2, e quajmë "në katror":',
        cubeNumbers: 'Numrat Kub (³)',
        cubeExplanation: 'Kur eksponenti është 3, e quajmë "në kub":',
        playPowerGame: 'Luaj Lojën e Fuqive',
        chooseDifficulty: 'Zgjidh Vështirësinë',
        easy: 'E Lehtë',
        easyDesc: 'Katrorë (1-5)²',
        medium: 'Mesatare',
        mediumDesc: 'Katrorë (1-10)²',
        hard: 'E Vështirë',
        hardDesc: 'Katrorë & Kube',
        whatIs: 'Sa është',
        powerWizard: 'Magjistar i Fuqive'
    }
};

// Get translation helper
function t(key, replacements = {}) {
    let text = translations[currentLanguage][key] || translations['en'][key] || key;

    // Handle replacements like {count}, {answer}, etc.
    for (const [placeholder, value] of Object.entries(replacements)) {
        text = text.replace(`{${placeholder}}`, value);
    }

    return text;
}

// Get array translation (for random messages)
function tArray(key) {
    return translations[currentLanguage][key] || translations['en'][key] || [];
}

// Get nested translation
function tNested(key, subKey) {
    const obj = translations[currentLanguage][key] || translations['en'][key];
    return obj ? obj[subKey] : subKey;
}

// Set language and update UI
function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('mathAdventureLanguage', lang);
    updateAllTranslations();
    updateHomeLangButtons();
}

// Update home language toggle button states
function updateHomeLangButtons() {
    document.querySelectorAll('.home-lang-toggle .lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLanguage);
    });
}

// Load saved language
function loadLanguage() {
    const saved = localStorage.getItem('mathAdventureLanguage');
    if (saved && translations[saved]) {
        currentLanguage = saved;
    }
}

// Update all UI translations
function updateAllTranslations() {
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.placeholder = t(key);
    });

    // Update titles
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        el.title = t(key);
    });

    // Update grade ordinals (1st, 2nd, 3rd, 4th -> 1., 2., 3., 4.)
    document.querySelectorAll('[data-i18n-grade]').forEach(el => {
        const gradeNum = el.getAttribute('data-i18n-grade');
        el.textContent = tNested('gradeOrdinal', gradeNum);
    });

    // Update page title
    document.title = t('appTitle');
    document.documentElement.lang = currentLanguage;
    updateSoundToggle();
}

// Available Avatars
const avatars = [
    '🦊', '🐰', '🐼', '🦁', '🐯', '🐨',
    '🐸', '🦄', '🐲', '🦋', '🐝', '🐢',
    '🐙', '🦀', '🐳', '🐬', '🦜', '🦩',
    '🦉', '🐺', '🐻', '🐮', '🐷', '🐵'
];

// User Management
let users = [];
let currentUser = null;
let deleteTargetId = null;
let pinLoginUserId = null; // User ID attempting to login with PIN

// ===== PIN Hashing =====
// Hash a PIN using SHA-256 for secure storage
async function hashPin(pin) {
    if (!pin) return null;

    // Add a salt to make rainbow table attacks harder
    const salt = 'MathAdventure2024';
    const data = new TextEncoder().encode(salt + pin);

    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    return hashHex;
}

// Verify a PIN against a stored hash
async function verifyPinHash(enteredPin, storedHash) {
    if (!enteredPin || !storedHash) return false;

    const enteredHash = await hashPin(enteredPin);
    return enteredHash === storedHash;
}

// Game State
const gameState = {
    grade: 1,
    mode: 'fill-blank',
    score: 0,
    streak: 0,
    bestStreak: 0,
    lives: 5,
    currentQuestion: 0,
    totalQuestions: 10,
    correctAnswers: 0,
    timeLeft: 60,
    timerInterval: null,
    soundEnabled: true,
    problems: [],
    matchState: {
        selectedProblem: null,
        selectedAnswer: null,
        matched: []
    },
    prizes: [], // Prizes won during the game
    lastPrizeStreak: 0 // Track when last prize was given
};

// Available Prizes - kids win these every 3 correct answers in a row!
// Names are keys that get translated
const prizes = [
    { emoji: '🎁', nameKey: 'Gift Box', points: 15 },
    { emoji: '🍭', nameKey: 'Lollipop', points: 10 },
    { emoji: '🍪', nameKey: 'Cookie', points: 10 },
    { emoji: '🧸', nameKey: 'Teddy Bear', points: 20 },
    { emoji: '🎈', nameKey: 'Balloon', points: 10 },
    { emoji: '🍦', nameKey: 'Ice Cream', points: 15 },
    { emoji: '🎀', nameKey: 'Ribbon', points: 10 },
    { emoji: '🌟', nameKey: 'Golden Star', points: 25 },
    { emoji: '🏅', nameKey: 'Medal', points: 20 },
    { emoji: '🎪', nameKey: 'Circus Ticket', points: 15 },
    { emoji: '🦋', nameKey: 'Butterfly', points: 10 },
    { emoji: '🌈', nameKey: 'Rainbow', points: 20 },
    { emoji: '🎨', nameKey: 'Paint Set', points: 15 },
    { emoji: '🎮', nameKey: 'Game Controller', points: 25 },
    { emoji: '📚', nameKey: 'Storybook', points: 15 },
    { emoji: '🧩', nameKey: 'Puzzle Piece', points: 10 },
    { emoji: '🎵', nameKey: 'Music Note', points: 10 },
    { emoji: '🚀', nameKey: 'Rocket Ship', points: 20 },
    { emoji: '👑', nameKey: 'Crown', points: 30 },
    { emoji: '💎', nameKey: 'Diamond', points: 30 }
];

// Get translated prize name
function getPrizeName(nameKey) {
    return tNested('prizeNames', nameKey);
}

// Grade Level Configurations
const gradeConfig = {
    1: {
        addition: { min: 1, max: 10 },
        subtraction: { min: 1, max: 10 },
        operations: ['addition'],
        timeBonus: 3
    },
    2: {
        addition: { min: 1, max: 50 },
        subtraction: { min: 1, max: 30 },
        operations: ['addition', 'subtraction'],
        timeBonus: 2
    },
    3: {
        addition: { min: 10, max: 100 },
        subtraction: { min: 10, max: 50 },
        multiplication: { min: 1, max: 10 },
        division: { min: 1, max: 10 },
        operations: ['addition', 'subtraction', 'multiplication', 'division'],
        timeBonus: 2
    },
    4: {
        addition: { min: 50, max: 500 },
        subtraction: { min: 20, max: 200 },
        multiplication: { min: 2, max: 12 },
        division: { min: 2, max: 12 },
        fractions: true,
        operations: ['addition', 'subtraction', 'multiplication', 'division', 'fractions'],
        timeBonus: 1
    },
    // Grade 5: Upper Elementary - Decimals & Percentages
    5: {
        addition: { min: 100, max: 1000 },
        subtraction: { min: 50, max: 500 },
        multiplication: { min: 10, max: 25 },
        division: { min: 2, max: 15 },
        decimals: { places: 1, max: 100 },
        percentages: { max: 100 },
        operations: ['addition', 'subtraction', 'multiplication', 'division', 'decimals', 'percentages'],
        timeBonus: 1
    },
    // Grade 6: Order of Operations & Negative Numbers
    6: {
        addition: { min: 100, max: 2000 },
        subtraction: { min: 100, max: 1000 },
        multiplication: { min: 10, max: 50 },
        division: { min: 2, max: 20 },
        decimals: { places: 2, max: 500 },
        percentages: { max: 200 },
        negatives: { min: -20, max: 20 },
        orderOfOps: true,
        operations: ['addition', 'subtraction', 'multiplication', 'division', 'decimals', 'negatives', 'orderOfOps'],
        timeBonus: 1
    },
    // Grade 7: Pre-Algebra & Ratios
    7: {
        addition: { min: 100, max: 2000 },
        subtraction: { min: 100, max: 1000 },
        multiplication: { min: 10, max: 50 },
        prealgebra: { type: 'simple' },
        ratios: true,
        proportions: true,
        negatives: { min: -50, max: 50 },
        operations: ['prealgebra', 'ratios', 'negatives', 'addition', 'subtraction', 'multiplication'],
        timeBonus: 1
    },
    // Grade 8: Two-Step Equations & Exponents
    8: {
        prealgebra: { type: 'twoStep' },
        exponents: { base: 10, exp: 3 },
        negatives: { min: -100, max: 100 },
        operations: ['prealgebra', 'exponents', 'negatives'],
        timeBonus: 1
    },
    // Grade 9: Linear Equations & Basic Geometry
    9: {
        linearEquations: true,
        quadratics: { type: 'factor' },
        geometry: { shapes: ['triangle', 'rectangle', 'circle'] },
        operations: ['linearEquations', 'quadratics', 'geometry'],
        timeBonus: 0
    },
    // Grade 10: Quadratics & Systems
    10: {
        quadratics: { type: 'formula' },
        systems: { type: 'twoVar' },
        geometry: { shapes: ['all'], concepts: ['area', 'perimeter', 'angles'] },
        operations: ['quadratics', 'systems', 'geometry'],
        timeBonus: 0
    },
    // Grade 11: Trigonometry Basics & Polynomials
    11: {
        trigBasics: { concepts: ['sin', 'cos', 'tan'] },
        polynomials: true,
        operations: ['trigBasics', 'polynomials', 'quadratics'],
        timeBonus: 0
    },
    // Grade 12: Advanced Trig & Logarithms
    12: {
        trigonometry: true,
        logarithms: true,
        sequences: true,
        operations: ['trigonometry', 'logarithms', 'sequences'],
        timeBonus: 0
    },
    // Grade 13: Pre-Calculus
    13: {
        limits: { type: 'basic' },
        functions: { types: ['polynomial', 'rational', 'exponential'] },
        trigAdvanced: true,
        operations: ['limits', 'functions', 'trigAdvanced'],
        timeBonus: 0
    }
};

// Get speech message (now uses translations)
function getSpeech(type) {
    const messages = tArray(type);
    return messages[Math.floor(Math.random() * messages.length)];
}

// A game "run" ends when the player leaves or the game finishes. Anything
// scheduled with later() is dropped if its run is over by the time it fires.
let runId = 0;
let lastGame = 'main'; // which game the results screen belongs to: 'main' or 'power'

function later(callback, ms) {
    const run = runId;
    setTimeout(() => { if (run === runId) callback(); }, ms);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function stamp(emoji) {
    return `<span class="stamp">${emoji}</span>`;
}

// ===== Squared paper =====
// Lay a problem out one character per square. Word-like problems stay as text.
// `slot` is HTML that replaces the "?".
function sumHtml(display, slot = '', big = false) {
    const text = String(display);
    const cells = text.match(/<(su[pb])>.*?<\/\1>|[a-zA-Zπ²]+|\d+(?=<su[pb]>)|\S/g) || [];
    if (cells.length > 15 || /[,:=] *[^\d\s(?]*[A-Za-zÀ-ÿ]{2}|[A-Za-zÀ-ÿ]{4}|%|\/|, /.test(text.replace(/<.*?>/g, ''))) {
        return `<div class="prose">${text}</div>` + (slot ? `<div class="answer-row">${slot}</div>` : '');
    }

    const parts = [];
    cells.forEach(cell => {
        if (/^<su/.test(cell) && parts.length) {
            const base = parts.pop();
            parts.push({ html: base.html + cell, cls: 'pow' });
        } else if (cell === '?' && slot) {
            parts.push({ slot: true });
        } else {
            parts.push({ html: cell, cls: cell.length > 1 ? 'word' : '' });
        }
    });

    const hasSlot = parts.some(p => p.slot);
    const row = parts.map(p => p.slot ? slot : `<span class="${p.cls}">${p.html}</span>`).join('');
    return `<div class="sum${big ? ' big' : ''}" style="--n:${parts.length + (hasSlot ? 2 : 0)}">${row}</div>`
        + (slot && !hasSlot ? `<div class="answer-row"><span>x =</span>${slot}</div>` : '');
}

// Nudge a row of squares so it sits on the paper's own lines
function snapToPaper() {
    document.querySelectorAll('.screen.active .sum').forEach(el => {
        el.style.transform = '';
        const q = 24;
        const box = el.getBoundingClientRect();
        const offset = v => { const r = ((v % q) + q) % q; return r > q / 2 ? q - r : -r; };
        el.style.transform = `translate(${offset(box.left + window.scrollX)}px, ${offset(box.top + window.scrollY)}px)`;
    });
}

// The little worked example beside each game's name
function renderSpecimens() {
    const drawings = {
        M: '<path class="ink" d="M40 12L100 36M40 36L100 12"/><text x="20" y="19">2×3</text><text x="20" y="43">4+4</text><text x="116" y="19">8</text><text x="116" y="43">6</text>',
        B: '<circle class="ink" cx="24" cy="28" r="17"/><circle class="ink" cx="70" cy="18" r="17"/><circle class="ink" cx="116" cy="29" r="17"/><text x="24" y="35">4</text><text x="70" y="25">7</text><text x="116" y="36">9</text>',
        V: '<path class="pen" d="M4 26l7 9 12-23M33 26l7 9 12-23M62 26l7 9 12-23M91 26l7 9 12-23M120 26l7 9 12-23"/>',
        W: '<path d="M2 12H56M88 12H138M2 38H30M62 38H138" stroke="#9dbdd4" stroke-width="5"/><text x="72" y="19">12</text><text x="46" y="45">3</text>',
        G: '<path class="ink" d="M30 42H112L30 6Z"/><path d="M30 33h9v9" fill="none" stroke="#1b46a8" stroke-width="1.5"/><text x="17" y="31">3</text><text x="124" y="45">4</text>'
    };
    document.querySelectorAll('.specimen').forEach(el => {
        const spec = el.dataset.spec;
        if (drawings[spec]) {
            el.innerHTML = `<svg viewBox="0 0 141 48">${drawings[spec]}</svg>`;
            return;
        }
        el.innerHTML = spec.replace(/(.)o/g, '[$1]').match(/\[.\]|./g).map(c =>
            c === '_' ? '<i class="gap"></i>' : c === '#' ? '<i class="down"></i>'
                : c.length > 1 ? `<i class="ring">${c[1]}</i>` : `<i>${escapeHtml(c)}</i>`).join('');
    });
}

function renderLives(id, count) {
    const el = document.getElementById(id);
    el.innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="${i < count ? '' : 'lost'}"></i>`).join('');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', t('livesLeft', { count: Math.max(0, count) }));
}

// One square per question, marked in red as the game goes on
function renderMarks(prefix, marks, total) {
    document.getElementById(`${prefix}marks`).innerHTML = Array.from({ length: total }, (_, i) =>
        `<i class="${i === marks.length ? 'now' : ''}">${i < marks.length ? (marks[i] ? '✓' : '✗') : ''}</i>`).join('');
}

function prizeIsShowing() {
    return !document.getElementById('prize-popup').classList.contains('hidden');
}

function showStars(count) {
    document.querySelectorAll('#stars-earned span').forEach((star, i) => {
        star.classList.remove('active');
        if (i < count) {
            later(() => {
                star.classList.add('active');
                playSound('star');
            }, (i + 1) * 400);
        }
    });
}

function prizeListHtml(list) {
    return list.map(prize => `
        <div class="prize-item">${stamp(prize.emoji)}<span>${getPrizeName(prize.nameKey)}</span></div>
    `).join('');
}

// DOM Elements
const screens = {
    login: document.getElementById('login-screen'),
    register: document.getElementById('register-screen'),
    edit: document.getElementById('edit-screen'),
    manage: document.getElementById('manage-screen'),
    welcome: document.getElementById('welcome-screen'),
    grade: document.getElementById('grade-screen'),
    mode: document.getElementById('mode-screen'),
    game: document.getElementById('game-screen'),
    results: document.getElementById('results-screen'),
    power: document.getElementById('power-screen'),
    powerGame: document.getElementById('power-game-screen')
};

// Power Game State
const powerGameState = {
    difficulty: 'easy',
    score: 0,
    streak: 0,
    bestStreak: 0,
    lives: 5,
    currentQuestion: 0,
    totalQuestions: 10,
    correctAnswers: 0,
    timeLeft: 60,
    timerInterval: null,
    problems: [],
    prizes: [],
    lastPrizeStreak: 0
};

// Initialize the game
function init() {
    loadLanguage();
    loadUsers();
    renderAvatarGrids();
    renderLanguageSelector();
    setupEventListeners();
    setupPinInputs();
    renderUserProfiles();
    updateSoundToggle();
    updateAllTranslations();
    updateHomeLangButtons();
    renderSpecimens();
}

// Setup PIN input behavior for all PIN containers
function setupPinInputs() {
    const pinContainers = document.querySelectorAll('.pin-input-container');

    pinContainers.forEach(container => {
        const inputs = container.querySelectorAll('.pin-digit');
        const hiddenInput = container.nextElementSibling;

        inputs.forEach((input, index) => {
            // Handle input
            input.addEventListener('input', (e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                e.target.value = value;

                if (value) {
                    e.target.classList.add('filled');
                    // Move to next input
                    if (index < inputs.length - 1) {
                        inputs[index + 1].focus();
                    }
                } else {
                    e.target.classList.remove('filled');
                }

                // Update hidden input with combined PIN
                updatePinValue(container, hiddenInput);

                // Check if PIN is complete (for verification modal)
                if (container.id === 'pin-verify-container') {
                    const pin = getPinFromContainer(container);
                    if (pin.length === 4) {
                        verifyPin(pin);
                    }
                }
            });

            // Handle backspace
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !e.target.value && index > 0) {
                    inputs[index - 1].focus();
                    inputs[index - 1].value = '';
                    inputs[index - 1].classList.remove('filled');
                    updatePinValue(container, hiddenInput);
                }
            });

            // Handle paste
            input.addEventListener('paste', (e) => {
                e.preventDefault();
                const pastedData = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 4);

                pastedData.split('').forEach((digit, i) => {
                    if (inputs[i]) {
                        inputs[i].value = digit;
                        inputs[i].classList.add('filled');
                    }
                });

                updatePinValue(container, hiddenInput);

                // Focus last filled or next empty
                const nextIndex = Math.min(pastedData.length, inputs.length - 1);
                inputs[nextIndex].focus();

                // Check if complete for verification
                if (container.id === 'pin-verify-container' && pastedData.length === 4) {
                    verifyPin(pastedData);
                }
            });

            // Only allow numbers
            input.addEventListener('keypress', (e) => {
                if (!/[0-9]/.test(e.key)) {
                    e.preventDefault();
                }
            });
        });
    });
}

// Get PIN value from a container
function getPinFromContainer(container) {
    const inputs = container.querySelectorAll('.pin-digit');
    let pin = '';
    inputs.forEach(input => {
        pin += input.value;
    });
    return pin;
}

// Update hidden input with PIN value
function updatePinValue(container, hiddenInput) {
    if (hiddenInput) {
        hiddenInput.value = getPinFromContainer(container);
    }
}

// Clear PIN inputs in a container
function clearPinInputs(container) {
    const inputs = container.querySelectorAll('.pin-digit');
    inputs.forEach(input => {
        input.value = '';
        input.classList.remove('filled', 'error', 'success');
    });
    const hiddenInput = container.nextElementSibling;
    if (hiddenInput && hiddenInput.type === 'hidden') {
        hiddenInput.value = '';
    }
}

// Show PIN error animation
function showPinError(container) {
    const inputs = container.querySelectorAll('.pin-digit');
    inputs.forEach(input => {
        input.classList.add('error');
    });

    setTimeout(() => {
        inputs.forEach(input => {
            input.classList.remove('error');
            input.value = '';
            input.classList.remove('filled');
        });
        inputs[0].focus();
    }, 600);
}

// Show PIN success animation
function showPinSuccess(container) {
    const inputs = container.querySelectorAll('.pin-digit');
    inputs.forEach(input => {
        input.classList.add('success');
    });
}

// Render language selector in registration form
function renderLanguageSelector() {
    const regLangSelector = document.getElementById('reg-language');
    const editLangSelector = document.getElementById('edit-language');

    [regLangSelector, editLangSelector].forEach(selector => {
        if (selector) {
            selector.innerHTML = `
                <option value="sq" ${currentLanguage === 'sq' ? 'selected' : ''}>Shqip</option>
                <option value="en" ${currentLanguage === 'en' ? 'selected' : ''}>English</option>
                <option value="de" ${currentLanguage === 'de' ? 'selected' : ''}>Deutsch</option>
            `;

            // Add change listener to update UI when language is selected
            selector.addEventListener('change', (e) => {
                setLanguage(e.target.value);
                [['register-grade-grid', 'grade'], ['edit-grade-grid', 'edit-grade']].forEach(([id, name]) => {
                    const checked = [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(cb => cb.value);
                    renderGradeCheckboxes(id, name);
                    document.querySelectorAll(`input[name="${name}"]`).forEach(cb => cb.checked = checked.includes(cb.value));
                });
                renderManageUserList();
                playSound('click');
            });
        }
    });
}

// ===== User Management =====
function loadUsers() {
    const saved = localStorage.getItem('mathAdventureUsers');
    if (saved) {
        users = JSON.parse(saved);
    }

    // Load sound preference
    const soundPref = localStorage.getItem('mathAdventureSoundEnabled');
    gameState.soundEnabled = soundPref !== 'false';
}

function saveUsers() {
    localStorage.setItem('mathAdventureUsers', JSON.stringify(users));
}

function generateUserId() {
    return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

async function createUser(name, avatar, grades, language, pin) {
    // Hash the PIN before storing
    const hashedPin = pin ? await hashPin(pin) : null;

    const user = {
        id: generateUserId(),
        name: name,
        avatar: avatar,
        grades: grades,
        language: language || currentLanguage,
        pinHash: hashedPin, // Store hashed PIN (not plain text)
        stats: {
            totalGames: 0,
            totalScore: 0,
            bestStreak: 0
        },
        collectedPrizes: [], // Prizes collected across all games
        createdAt: new Date().toISOString()
    };
    users.push(user);
    saveUsers();
    return user;
}

function updateUser(id, updates) {
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
        users[index] = { ...users[index], ...updates };
        saveUsers();
        return users[index];
    }
    return null;
}

function deleteUser(id) {
    users = users.filter(u => u.id !== id);
    saveUsers();
}

function getUserById(id) {
    return users.find(u => u.id === id);
}

// ===== Render Functions =====
function renderAvatarGrids() {
    const grids = ['avatar-grid', 'edit-avatar-grid'];
    grids.forEach(gridId => {
        const grid = document.getElementById(gridId);
        if (grid) {
            grid.innerHTML = avatars.map((avatar, i) => `
                <button type="button" class="avatar-option stamp${i === 0 ? ' selected' : ''}" data-avatar="${avatar}">
                    ${avatar}
                </button>
            `).join('');

            // Add click handlers
            grid.querySelectorAll('.avatar-option').forEach(btn => {
                btn.addEventListener('click', () => {
                    grid.querySelectorAll('.avatar-option').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    playSound('click');
                });
            });
        }
    });
}

// [1,2,3,5] -> "1–3, 5"
function gradeRange(grades) {
    const runs = [];
    grades.forEach(g => {
        const last = runs[runs.length - 1];
        if (last && g === last[1] + 1) last[1] = g; else runs.push([g, g]);
    });
    return runs.map(([a, b]) => a === b ? a : b === a + 1 ? `${a}, ${b}` : `${a}–${b}`).join(', ');
}

function renderUserProfiles() {
    const container = document.getElementById('user-profiles');

    if (users.length === 0) {
        container.innerHTML = '';
    } else {
        const gradeLabel = (grades) => grades.length > 1 ? t('grades') : t('grade');
        container.innerHTML = users.map(user => `
            <button class="user-profile-card" data-user-id="${user.id}">
                <span class="book-tag">
                    <span class="user-name">${escapeHtml(user.name)}</span>
                    <span class="user-grades">${gradeLabel(user.grades)} ${gradeRange(user.grades)}</span>
                </span>
                ${stamp(user.avatar)}
                ${user.pinHash ? '<span class="profile-lock">PIN</span>' : ''}
            </button>
        `).join('');

        // Add click handlers
        container.querySelectorAll('.user-profile-card').forEach(card => {
            card.addEventListener('click', () => {
                const userId = card.dataset.userId;
                attemptLogin(userId);
            });
        });
    }

    // Show/hide manage button based on users
    const manageBtn = document.getElementById('manage-users-btn');
    if (manageBtn) {
        manageBtn.style.display = users.length > 0 ? 'block' : 'none';
    }
}

function renderManageUserList() {
    const container = document.getElementById('manage-user-list');

    if (users.length === 0) {
        container.innerHTML = `<p>${t('noPlayersToManage')}</p>`;
    } else {
        container.innerHTML = users.map(user => `
            <div class="manage-user-card" data-user-id="${user.id}">
                ${stamp(user.avatar)}
                <div class="manage-user-info">
                    <div class="user-name">${escapeHtml(user.name)}</div>
                    <div class="user-details">${t('grades')} ${gradeRange(user.grades)}, ${t('games')}: ${user.stats.totalGames}</div>
                </div>
                <div class="manage-user-actions">
                    <button class="edit-btn text-button" data-user-id="${user.id}">${t('editProfile')}</button>
                    <button class="delete-btn text-button" data-user-id="${user.id}">${t('deletePlayer').replace('?', '')}</button>
                </div>
            </div>
        `).join('');

        // Add click handlers
        container.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openEditScreen(btn.dataset.userId);
            });
        });

        container.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openDeleteModal(btn.dataset.userId);
            });
        });
    }
}

function renderGradeButtons() {
    const container = document.getElementById('grade-buttons');
    if (!currentUser) return;

    container.innerHTML = currentUser.grades.map(grade => `
        <button class="grade-btn" data-grade="${grade}">
            <span class="grade-number">${grade}</span>
            <span class="grade-desc">${tNested('gradeDescriptions', grade)}</span>
        </button>
    `).join('');

    // Add click handlers
    container.querySelectorAll('.grade-btn').forEach(btn => {
        btn.addEventListener('click', () => selectGrade(parseInt(btn.dataset.grade)));
    });
}

// Render grade checkboxes dynamically for registration and edit forms
function renderGradeCheckboxes(containerId, inputName) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Grade groupings for better organization
    const gradeGroups = [
        { name: 'elementary', grades: [1, 2, 3, 4, 5], labelKey: 'elementary' },
        { name: 'middle', grades: [6, 7, 8], labelKey: 'middleSchool' },
        { name: 'high', grades: [9, 10, 11, 12], labelKey: 'highSchool' },
        { name: 'advanced', grades: [13], labelKey: 'advanced' }
    ];

    let html = '';
    gradeGroups.forEach(group => {
        html += `<div class="grade-group">
            <h4 class="grade-group-label">${t(group.labelKey)}</h4>
            <div class="grade-group-checkboxes">`;
        group.grades.forEach(grade => {
            html += `
                <label class="grade-checkbox">
                    <input type="checkbox" name="${inputName}" value="${grade}" aria-label="${t('grade')} ${grade}">
                    <span class="grade-check-box">
                        ${grade}
                    </span>
                </label>`;
        });
        html += `</div></div>`;
    });

    container.innerHTML = html;
}

// ===== Event Listeners Setup =====
function setupEventListeners() {
    // Home language toggle buttons
    document.querySelectorAll('.home-lang-toggle .lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            setLanguage(lang);
            updateHomeLangButtons();
            renderUserProfiles(); // Re-render profiles with new language
            playSound('click');
        });
    });

    // Add user button
    document.getElementById('add-user-btn').addEventListener('click', () => {
        resetRegistrationForm();
        showScreen('register-screen');
        playSound('click');
    });

    // Manage users button
    document.getElementById('manage-users-btn').addEventListener('click', () => {
        renderManageUserList();
        showScreen('manage-screen');
        playSound('click');
    });

    // Registration form
    document.getElementById('register-btn').addEventListener('click', registerUser);

    // Select all grades checkbox
    document.getElementById('select-all-grades').addEventListener('change', (e) => {
        document.querySelectorAll('input[name="grade"]').forEach(cb => {
            cb.checked = e.target.checked;
        });
    });

    // Edit form save button
    document.getElementById('save-edit-btn').addEventListener('click', saveUserEdit);

    // Delete modal buttons
    document.getElementById('confirm-delete-btn').addEventListener('click', confirmDelete);
    document.getElementById('cancel-delete-btn').addEventListener('click', closeDeleteModal);

    // PIN modal cancel button
    document.getElementById('cancel-pin-btn').addEventListener('click', closePinModal);

    // Switch user button
    document.getElementById('switch-user-btn').addEventListener('click', () => {
        currentUser = null;
        renderUserProfiles();
        showScreen('login-screen');
        playSound('click');
    });

    // Start button
    document.getElementById('start-btn').addEventListener('click', () => {
        renderGradeButtons();
        updatePlayerDisplays();
        showScreen('grade-screen');
        playSound('start');
    });

    // Mode selection
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', () => selectMode(btn.dataset.mode));
    });

    // Back buttons
    document.querySelectorAll('.back-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            runId++; // drop anything the game still had scheduled
            // Stop timer if going back from game
            if (gameState.timerInterval) {
                clearInterval(gameState.timerInterval);
            }
            // Also stop power game timer
            if (powerGameState.timerInterval) {
                clearInterval(powerGameState.timerInterval);
            }
            showScreen(btn.dataset.target);
            playSound('click');
        });
    });

    // Results screen buttons
    document.getElementById('play-again-btn').addEventListener('click', () => {
        if (lastGame === 'power') startPowerGame(powerGameState.difficulty);
        else playAgain();
    });
    document.getElementById('change-mode-btn').addEventListener('click', () => {
        if (lastGame === 'power') {
            showPowerPlayTab();
            showScreen('power-screen');
        } else {
            showScreen('mode-screen');
        }
    });
    document.getElementById('home-btn').addEventListener('click', () => showScreen('welcome-screen'));

    // Sound toggle
    document.getElementById('sound-toggle').addEventListener('click', toggleSound);

    // Power of Numbers tab
    document.getElementById('power-learn-btn').addEventListener('click', () => {
        updatePowerPlayerDisplay();
        showScreen('power-screen');
        playSound('click');
    });

    // Power tabs
    document.querySelectorAll('.power-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.power-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            document.querySelectorAll('.power-section').forEach(s => s.classList.remove('active'));
            const targetSection = document.getElementById(`power-${tab.dataset.tab}-section`);
            if (targetSection) targetSection.classList.add('active');

            playSound('click');
        });
    });

    // Start power game from learn section
    document.getElementById('start-power-game').addEventListener('click', () => {
        showPowerPlayTab();
        playSound('click');
    });

    // Difficulty buttons
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            startPowerGame(btn.dataset.difficulty);
        });
    });
}

function showPowerPlayTab() {
    document.querySelectorAll('.power-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.tab === 'play'));
    document.querySelectorAll('.power-section').forEach(s => s.classList.toggle('active', s.id === 'power-play-section'));
}

// ===== User Actions =====
function resetRegistrationForm() {
    document.getElementById('reg-name').value = '';
    document.getElementById('reg-language').value = currentLanguage;

    // Render grade checkboxes dynamically
    renderGradeCheckboxes('register-grade-grid', 'grade');

    document.querySelectorAll('input[name="grade"]').forEach(cb => cb.checked = false);
    document.getElementById('select-all-grades').checked = false;

    // Reset avatar selection
    const avatarGrid = document.getElementById('avatar-grid');
    avatarGrid.querySelectorAll('.avatar-option').forEach((btn, i) => {
        btn.classList.toggle('selected', i === 0);
    });

    // Reset PIN inputs
    const pinContainer = document.querySelector('#register-screen .pin-input-container');
    if (pinContainer) {
        clearPinInputs(pinContainer);
    }
}

async function registerUser() {
    const name = document.getElementById('reg-name').value.trim();
    const selectedAvatar = document.querySelector('#avatar-grid .avatar-option.selected');
    const avatar = selectedAvatar ? selectedAvatar.dataset.avatar : avatars[0];
    const grades = Array.from(document.querySelectorAll('input[name="grade"]:checked'))
        .map(cb => parseInt(cb.value))
        .sort((a, b) => a - b);
    const language = document.getElementById('reg-language').value || currentLanguage;
    const pin = document.getElementById('reg-pin').value;

    // Validation
    if (!name) {
        alert(t('pleaseEnterName'));
        return;
    }

    if (grades.length === 0) {
        alert(t('pleaseSelectGrade'));
        return;
    }

    // Validate PIN (must be 4 digits if provided)
    if (pin && pin.length !== 4) {
        alert(t('pleaseEnterPin'));
        return;
    }

    // Create user with language preference and PIN (will be hashed)
    const user = await createUser(name, avatar, grades, language, pin || null);

    // Auto-login the new user
    loginUser(user.id);
    playSound('start');
}

// Attempt to login - check if PIN is required
function attemptLogin(userId) {
    const user = getUserById(userId);
    if (!user) return;

    if (user.pinHash) {
        // Show PIN modal
        openPinModal(user);
    } else {
        // No PIN, login directly
        loginUser(userId);
    }
}

// Open PIN verification modal
function openPinModal(user) {
    pinLoginUserId = user.id;

    document.getElementById('pin-modal-avatar').textContent = user.avatar;
    document.getElementById('pin-modal-name').textContent = user.name;
    document.getElementById('pin-error').classList.add('hidden');

    const container = document.getElementById('pin-verify-container');
    clearPinInputs(container);

    document.getElementById('pin-modal').classList.remove('hidden');

    // Focus first PIN input
    setTimeout(() => {
        container.querySelector('.pin-digit').focus();
    }, 100);

    playSound('click');
}

// Close PIN modal
function closePinModal() {
    pinLoginUserId = null;
    document.getElementById('pin-modal').classList.add('hidden');

    const container = document.getElementById('pin-verify-container');
    clearPinInputs(container);
}

// Verify entered PIN
async function verifyPin(enteredPin) {
    if (!pinLoginUserId) return;

    const user = getUserById(pinLoginUserId);
    if (!user) return;

    const container = document.getElementById('pin-verify-container');

    // Compare hashed PINs
    const isMatch = await verifyPinHash(enteredPin, user.pinHash);

    if (isMatch) {
        // Success!
        showPinSuccess(container);
        playSound('correct');

        setTimeout(() => {
            closePinModal();
            loginUser(user.id);
        }, 400);
    } else {
        // Wrong PIN
        document.getElementById('pin-error').classList.remove('hidden');
        showPinError(container);
        playSound('wrong');
    }
}

function loginUser(userId) {
    const user = getUserById(userId);
    if (!user) return;

    currentUser = user;

    // Set language to user's preference
    if (user.language && translations[user.language]) {
        setLanguage(user.language);
    }

    showScreen('welcome-screen');
    playSound('click');
}

// Fill in the welcome page. Runs every time it is shown so the totals are current.
function refreshWelcome() {
    const user = currentUser;
    document.getElementById('welcome-avatar').textContent = user.avatar;
    document.getElementById('welcome-name').textContent = user.name;
    document.getElementById('total-games').textContent = user.stats.totalGames;
    document.getElementById('total-score').textContent = user.stats.totalScore;
    document.getElementById('best-streak-stat').textContent = user.stats.bestStreak;

    // Group repeated prizes: one stamp with a count
    const counts = new Map();
    (user.collectedPrizes || []).forEach(prize => {
        const entry = counts.get(prize.nameKey) || { ...prize, count: 0 };
        entry.count++;
        counts.set(prize.nameKey, entry);
    });
    document.getElementById('welcome-prizes-section').classList.toggle('hidden', counts.size === 0);
    document.getElementById('welcome-prizes-list').innerHTML = [...counts.values()].map(prize =>
        `<span class="welcome-prize-item" title="${getPrizeName(prize.nameKey)}">${stamp(prize.emoji)}${prize.count > 1 ? ` × ${prize.count}` : ''}</span>`
    ).join('');
}

function openEditScreen(userId) {
    const user = getUserById(userId);
    if (!user) return;

    document.getElementById('edit-user-id').value = user.id;
    document.getElementById('edit-name').value = user.name;

    // Set avatar
    const avatarGrid = document.getElementById('edit-avatar-grid');
    avatarGrid.querySelectorAll('.avatar-option').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.avatar === user.avatar);
    });

    // Render grade checkboxes dynamically and set grades
    renderGradeCheckboxes('edit-grade-grid', 'edit-grade');
    document.querySelectorAll('input[name="edit-grade"]').forEach(cb => {
        cb.checked = user.grades.includes(parseInt(cb.value));
    });

    // Set language
    const langSelector = document.getElementById('edit-language');
    if (langSelector) {
        langSelector.value = user.language || 'en';
    }

    // Clear PIN inputs (don't show current PIN for security)
    const pinContainer = document.getElementById('edit-pin-container');
    if (pinContainer) {
        clearPinInputs(pinContainer);
    }

    showScreen('edit-screen');
    playSound('click');
}

async function saveUserEdit() {
    const userId = document.getElementById('edit-user-id').value;
    const name = document.getElementById('edit-name').value.trim();
    const selectedAvatar = document.querySelector('#edit-avatar-grid .avatar-option.selected');
    const avatar = selectedAvatar ? selectedAvatar.dataset.avatar : avatars[0];
    const grades = Array.from(document.querySelectorAll('input[name="edit-grade"]:checked'))
        .map(cb => parseInt(cb.value))
        .sort((a, b) => a - b);
    const language = document.getElementById('edit-language').value || currentLanguage;
    const newPin = document.getElementById('edit-pin').value;

    // Validation
    if (!name) {
        alert(t('pleaseEnterName'));
        return;
    }

    if (grades.length === 0) {
        alert(t('pleaseSelectGrade'));
        return;
    }

    // Validate PIN if entered (must be 4 digits or empty)
    if (newPin && newPin.length !== 4) {
        alert(t('pleaseEnterPin'));
        return;
    }

    // Get current user to preserve PIN hash if not changed
    const currentUserData = getUserById(userId);

    // Hash new PIN if provided, otherwise keep existing hash
    let pinHashToSave;
    if (newPin) {
        pinHashToSave = await hashPin(newPin);
    } else {
        pinHashToSave = currentUserData ? currentUserData.pinHash : null;
    }

    // Update user with language and hashed PIN
    updateUser(userId, { name, avatar, grades, language, pinHash: pinHashToSave });

    // Refresh manage list and go back
    renderManageUserList();
    showScreen('manage-screen');
    playSound('correct');
}

function openDeleteModal(userId) {
    const user = getUserById(userId);
    if (!user) return;

    deleteTargetId = userId;
    document.getElementById('delete-modal-text').textContent = t('deleteConfirm');
    document.getElementById('delete-modal').classList.remove('hidden');
}

function closeDeleteModal() {
    deleteTargetId = null;
    document.getElementById('delete-modal').classList.add('hidden');
}

function confirmDelete() {
    if (deleteTargetId) {
        deleteUser(deleteTargetId);
        closeDeleteModal();
        renderManageUserList();
        renderUserProfiles();
        playSound('pop');

        // If we deleted the current user, go back to login
        if (currentUser && currentUser.id === deleteTargetId) {
            currentUser = null;
            showScreen('login-screen');
        }
    }
}

function updatePlayerDisplays() {
    if (!currentUser) return;
    const display = currentUser.name;
    document.getElementById('player-display').textContent = display;
    document.getElementById('mode-player-display').textContent = display;
}

// ===== Game Functions =====
function selectGrade(grade) {
    gameState.grade = grade;
    showScreen('mode-screen');
    playSound('click');
}

function selectMode(mode) {
    gameState.mode = mode;
    resetGameState();
    generateProblems();
    showScreen('game-screen');
    startGamePlay();
    playSound('start');
}

function resetGameState() {
    runId++;
    // Match and memory are a single round of pairs; everything else is ten questions
    gameState.totalQuestions = { match: 5, memory: 6 }[gameState.mode] || 10;
    gameState.marks = [];
    gameState.score = 0;
    gameState.streak = 0;
    gameState.bestStreak = 0;
    gameState.lives = 5;
    gameState.currentQuestion = 0;
    gameState.correctAnswers = 0;
    gameState.timeLeft = 60;
    gameState.problems = [];
    gameState.matchState = {
        selectedProblem: null,
        selectedAnswer: null,
        matched: []
    };
    gameState.prizes = [];
    gameState.lastPrizeStreak = 0;

    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
}

function showScreen(screenId) {
    if (screenId === 'welcome-screen' && currentUser) refreshWelcome();
    document.body.dataset.screen = screenId;
    window.scrollTo(0, 0);
    Object.values(screens).forEach(screen => {
        if (screen) screen.classList.remove('active');
    });
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
}

// ===== Problem Generation =====
function generateProblems() {
    gameState.problems = [];
    const config = gradeConfig[gameState.grade];

    for (let i = 0; i < gameState.totalQuestions; i++) {
        const operation = config.operations[Math.floor(Math.random() * config.operations.length)];
        gameState.problems.push(generateProblem(operation, config));
    }
}

function generateProblem(operation, config) {
    let num1, num2, answer, display, blankPosition;

    switch (operation) {
        case 'addition':
            num1 = randomInt(config.addition.min, config.addition.max);
            num2 = randomInt(config.addition.min, config.addition.max);
            answer = num1 + num2;
            display = `${num1} + ${num2} = ?`;
            blankPosition = 'answer';
            break;

        case 'subtraction':
            num1 = randomInt(config.subtraction.min, config.subtraction.max);
            num2 = randomInt(1, num1);
            answer = num1 - num2;
            display = `${num1} - ${num2} = ?`;
            blankPosition = 'answer';
            break;

        case 'multiplication':
            num1 = randomInt(config.multiplication.min, config.multiplication.max);
            num2 = randomInt(config.multiplication.min, config.multiplication.max);
            answer = num1 * num2;
            display = `${num1} × ${num2} = ?`;
            blankPosition = 'answer';
            break;

        case 'division':
            num2 = randomInt(config.division.min, config.division.max);
            answer = randomInt(1, 10);
            num1 = num2 * answer;
            display = `${num1} ÷ ${num2} = ?`;
            blankPosition = 'answer';
            break;

        case 'fractions':
            return generateFractionProblem();

        // Grade 5-6: Decimals & Percentages
        case 'decimals':
            return generateDecimalProblem(config);

        case 'percentages':
            return generatePercentageProblem(config);

        case 'negatives':
            return generateNegativesProblem(config);

        case 'orderOfOps':
            return generateOrderOfOpsProblem();

        // Grade 7-8: Pre-Algebra
        case 'prealgebra':
            return generatePreAlgebraProblem(config);

        case 'ratios':
            return generateRatioProblem();

        case 'exponents':
            return generateExponentProblem(config);

        // Grade 9-10: Algebra & Geometry
        case 'linearEquations':
            return generateLinearEquationProblem();

        case 'quadratics':
            return generateQuadraticProblem(config);

        case 'geometry':
            return generateGeometryProblem(config);

        case 'systems':
            return generateSystemsProblem();

        // Grade 11-12: Trig & Advanced
        case 'trigBasics':
        case 'trigonometry':
        case 'trigAdvanced':
            return generateTrigProblem(config);

        case 'logarithms':
            return generateLogProblem();

        case 'sequences':
            return generateSequenceProblem();

        case 'polynomials':
            return generatePolynomialProblem();

        // Grade 13: Pre-Calculus
        case 'limits':
            return generateLimitProblem();

        case 'functions':
            return generateFunctionProblem(config);

        default:
            return generateProblem('addition', config);
    }

    // Randomly make the blank a different position for fill-in-blank mode
    if (gameState.mode === 'fill-blank' && Math.random() > 0.5) {
        const blankNum = Math.random() > 0.5 ? 1 : 2;
        if (operation === 'addition') {
            if (blankNum === 1) {
                display = `? + ${num2} = ${answer}`;
                answer = num1;
                blankPosition = 'first';
            } else {
                display = `${num1} + ? = ${answer}`;
                answer = num2;
                blankPosition = 'second';
            }
        }
    }

    return {
        display,
        answer,
        num1,
        num2,
        operation,
        blankPosition
    };
}

function generateFractionProblem() {
    const types = ['compare', 'add_simple', 'equivalent'];
    const type = types[Math.floor(Math.random() * types.length)];

    let display, answer, options;

    switch (type) {
        case 'compare':
            const fractions = [
                { num: 1, den: 2, value: 0.5 },
                { num: 1, den: 4, value: 0.25 },
                { num: 3, den: 4, value: 0.75 },
                { num: 1, den: 3, value: 0.33 },
                { num: 2, den: 3, value: 0.67 }
            ];
            const f1 = fractions[Math.floor(Math.random() * fractions.length)];
            let f2 = fractions[Math.floor(Math.random() * fractions.length)];
            while (f2.value === f1.value) {
                f2 = fractions[Math.floor(Math.random() * fractions.length)];
            }
            display = t('whichIsBigger', { f1: `${f1.num}/${f1.den}`, f2: `${f2.num}/${f2.den}` });
            answer = f1.value > f2.value ? `${f1.num}/${f1.den}` : `${f2.num}/${f2.den}`;
            options = [`${f1.num}/${f1.den}`, `${f2.num}/${f2.den}`];
            break;

        case 'add_simple':
            const den = [2, 4][Math.floor(Math.random() * 2)];
            const n1 = randomInt(1, den - 1);
            const n2 = randomInt(1, den - n1);
            display = `${n1}/${den} + ${n2}/${den} = ?`;
            answer = `${n1 + n2}/${den}`;
            break;

        case 'equivalent':
            const pairs = [
                { base: '1/2', equiv: '2/4' },
                { base: '1/2', equiv: '3/6' },
                { base: '1/4', equiv: '2/8' },
                { base: '2/4', equiv: '1/2' }
            ];
            const pair = pairs[Math.floor(Math.random() * pairs.length)];
            display = `${pair.base} = ?`;
            answer = pair.equiv;
            options = [pair.equiv, '1/3', '3/5', '2/3'].sort(() => Math.random() - 0.5);
            break;
    }

    return {
        display,
        answer,
        operation: 'fractions',
        type,
        options
    };
}

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ===== Grade 5-6: Decimals & Percentages =====
function generateDecimalProblem(config) {
    const places = config.decimals?.places || 1;
    const max = config.decimals?.max || 100;
    const multiplier = Math.pow(10, places);

    const num1 = Math.round(randomInt(10, max * multiplier) / multiplier * multiplier) / multiplier;
    const num2 = Math.round(randomInt(10, max * multiplier / 2) / multiplier * multiplier) / multiplier;
    const ops = ['+', '-', '×'];
    const op = ops[randomInt(0, ops.length - 1)];

    let answer;
    switch(op) {
        case '+': answer = parseFloat((num1 + num2).toFixed(places)); break;
        case '-': answer = parseFloat((Math.max(num1, num2) - Math.min(num1, num2)).toFixed(places)); break;
        case '×': answer = parseFloat((num1 * num2).toFixed(places + 1)); break;
    }

    const displayNum1 = op === '-' ? Math.max(num1, num2) : num1;
    const displayNum2 = op === '-' ? Math.min(num1, num2) : num2;

    return {
        display: `${displayNum1} ${op} ${displayNum2} = ?`,
        answer: answer,
        operation: 'decimals'
    };
}

function generatePercentageProblem(config) {
    const types = ['findPercent', 'percentOf'];
    const type = types[randomInt(0, types.length - 1)];

    let display, answer;

    if (type === 'findPercent') {
        // What is 25% of 80?
        const percent = randomInt(1, 10) * 10;
        const base = randomInt(2, 20) * 10;
        answer = (percent / 100) * base;
        display = t('percentOf', { percent, whole: base });
    } else {
        // 20 is what percent of 80?
        const percent = randomInt(1, 10) * 10;
        const whole = randomInt(2, 10) * 10;
        const part = (percent / 100) * whole;
        answer = percent;
        display = t('whatPercent', { part, whole });
    }

    return { display, answer, operation: 'percentages' };
}

function generateNegativesProblem(config) {
    const min = config.negatives?.min || -20;
    const max = config.negatives?.max || 20;

    const num1 = randomInt(min, max);
    const num2 = randomInt(min, max);
    const ops = ['+', '-', '×'];
    const op = ops[randomInt(0, ops.length - 1)];

    let answer;
    switch(op) {
        case '+': answer = num1 + num2; break;
        case '-': answer = num1 - num2; break;
        case '×': answer = num1 * num2; break;
    }

    const displayNum1 = num1 < 0 ? `(${num1})` : num1;
    const displayNum2 = num2 < 0 ? `(${num2})` : num2;

    return {
        display: `${displayNum1} ${op} ${displayNum2} = ?`,
        answer,
        operation: 'negatives'
    };
}

function generateOrderOfOpsProblem() {
    const templates = [
        { expr: (a, b, c) => `${a} + ${b} × ${c}`, calc: (a, b, c) => a + b * c },
        { expr: (a, b, c) => `${a} × ${b} + ${c}`, calc: (a, b, c) => a * b + c },
        { expr: (a, b, c) => `(${a} + ${b}) × ${c}`, calc: (a, b, c) => (a + b) * c },
        { expr: (a, b, c) => `${a} × (${b} + ${c})`, calc: (a, b, c) => a * (b + c) },
        { expr: (a, b, c) => `${a} + ${b} - ${c}`, calc: (a, b, c) => a + b - c },
        { expr: (a, b, c) => `${a} × ${b} ÷ ${c}`, calc: (a, b, c) => a * b / c }
    ];

    const template = templates[randomInt(0, templates.length - 1)];
    const b = randomInt(2, 10);
    const c = randomInt(2, 5);
    // The division template needs a multiple of c so the answer is a whole number
    const a = template === templates[5] ? c * randomInt(1, 3) : randomInt(2, 10);

    return {
        display: template.expr(a, b, c) + ' = ?',
        answer: template.calc(a, b, c),
        operation: 'orderOfOps'
    };
}

// ===== Grade 7-8: Pre-Algebra =====
function generatePreAlgebraProblem(config) {
    const type = config.prealgebra?.type || 'simple';

    if (type === 'simple') {
        // x + 5 = 12 or x - 3 = 7
        const x = randomInt(1, 20);
        const b = randomInt(1, 15);
        const isAdd = Math.random() > 0.5;

        if (isAdd) {
            return {
                display: `x + ${b} = ${x + b}`,
                answer: x,
                operation: 'prealgebra'
            };
        } else {
            return {
                display: `x - ${b} = ${x - b}`,
                answer: x,
                operation: 'prealgebra'
            };
        }
    } else {
        // Two-step: 2x + 3 = 11
        const x = randomInt(1, 10);
        const a = randomInt(2, 5);
        const b = randomInt(1, 10);
        const result = a * x + b;

        return {
            display: `${a}x + ${b} = ${result}`,
            answer: x,
            operation: 'prealgebra'
        };
    }
}

function generateRatioProblem() {
    const a = randomInt(1, 6);
    const b = randomInt(1, 6);
    const multiplier = randomInt(2, 5);

    // Find equivalent ratio: a:b = (a*m):?
    return {
        display: `${a}:${b} = ${a * multiplier}:?`,
        answer: b * multiplier,
        operation: 'ratios'
    };
}

function generateExponentProblem(config) {
    const bases = [2, 3, 4, 5, 10];
    const base = bases[randomInt(0, bases.length - 1)];
    const exp = randomInt(2, 4);

    return {
        display: `${base}<sup>${exp}</sup> = ?`,
        answer: Math.pow(base, exp),
        operation: 'exponents'
    };
}

// ===== Grade 9-10: Algebra & Geometry =====
function generateLinearEquationProblem(only) {
    const m = randomInt(1, 5) * (Math.random() > 0.5 ? 1 : -1); // never 0: x would be anything
    const b = randomInt(-10, 10);
    const x = randomInt(-5, 5);
    const y = m * x + b;

    const types = ['findY', 'findX'];
    const type = only || types[randomInt(0, types.length - 1)];

    const mStr = m === 1 ? '' : m === -1 ? '-' : m;
    const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;

    if (type === 'findY') {
        return {
            display: `y = ${mStr}x ${bStr}, x = ${x}, y = ?`,
            answer: y,
            operation: 'linearEquations'
        };
    } else {
        return {
            display: `y = ${mStr}x ${bStr}, y = ${y}, x = ?`,
            answer: x,
            operation: 'linearEquations'
        };
    }
}

function generateQuadraticProblem(config) {
    // x² - 5x + 6 = 0, find x (factoring)
    const root1 = randomInt(1, 6);
    const root2 = randomInt(1, 6);

    const b = -(root1 + root2);
    const c = root1 * root2;

    const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
    const cStr = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`;

    // Ask for one root
    return {
        display: `x² ${bStr}x ${cStr} = 0, x = ?`,
        answer: root1,
        operation: 'quadratics',
        acceptedAnswers: [root1, root2]
    };
}

function generateGeometryProblem(config) {
    const shapes = ['rectangle', 'triangle', 'circle'];
    const shape = shapes[randomInt(0, shapes.length - 1)];
    const concept = ['area', 'perimeter'][randomInt(0, 1)];

    if (shape === 'rectangle') {
        const w = randomInt(3, 12);
        const h = randomInt(3, 12);
        if (concept === 'area') {
            return {
                display: `${t('rectangle')}: ${w} × ${h}, ${t('area')} = ?`,
                answer: w * h,
                operation: 'geometry'
            };
        } else {
            return {
                display: `${t('rectangle')}: ${w} × ${h}, ${t('perimeter')} = ?`,
                answer: 2 * (w + h),
                operation: 'geometry'
            };
        }
    } else if (shape === 'triangle') {
        const base = randomInt(4, 12);
        const height = randomInt(4, 12);
        return {
            display: `${t('triangle')}: ${t('base')} = ${base}, ${t('height')} = ${height}, ${t('area')} = ?`,
            answer: (base * height) / 2,
            operation: 'geometry'
        };
    } else {
        const r = randomInt(2, 10);
        if (concept === 'area') {
            return {
                display: `${t('circle')}: r = ${r}, π ≈ 3.14, ${t('area')} = ?`,
                answer: Math.round(3.14 * r * r * 100) / 100,
                operation: 'geometry',
                tolerance: 1
            };
        } else {
            return {
                display: `${t('circle')}: r = ${r}, π ≈ 3.14, ${t('circumference')} = ?`,
                answer: Math.round(2 * 3.14 * r * 100) / 100,
                operation: 'geometry',
                tolerance: 1
            };
        }
    }
}

function generateSystemsProblem() {
    // Simple system: x + y = ?, x - y = ?
    const x = randomInt(1, 10);
    const y = randomInt(1, 10);

    return {
        display: `x + y = ${x + y}, x - y = ${x - y}, x = ?`,
        answer: x,
        operation: 'systems'
    };
}

// ===== Grade 11-12: Trig & Advanced =====
function generateTrigProblem(config) {
    const angles = [0, 30, 45, 60, 90];
    const angle = angles[randomInt(0, angles.length - 1)];
    const funcs = ['sin', 'cos', 'tan'];
    const func = funcs[randomInt(0, angle === 90 && funcs.indexOf('tan') !== -1 ? 1 : funcs.length - 1)];

    const trigValues = {
        sin: { 0: 0, 30: 0.5, 45: 0.71, 60: 0.87, 90: 1 },
        cos: { 0: 1, 30: 0.87, 45: 0.71, 60: 0.5, 90: 0 },
        tan: { 0: 0, 30: 0.58, 45: 1, 60: 1.73 }
    };

    return {
        display: `${func}(${angle}°) = ?`,
        answer: trigValues[func][angle],
        operation: 'trigonometry',
        tolerance: 0.1
    };
}

function generateLogProblem() {
    const bases = [2, 10];
    const base = bases[randomInt(0, 1)];
    const exp = randomInt(1, 4);
    const result = Math.pow(base, exp);

    return {
        display: `log<sub>${base}</sub>(${result}) = ?`,
        answer: exp,
        operation: 'logarithms'
    };
}

function generateSequenceProblem() {
    const isArithmetic = Math.random() > 0.5;

    if (isArithmetic) {
        const first = randomInt(1, 10);
        const diff = randomInt(2, 5);
        const seq = [first, first + diff, first + 2*diff, first + 3*diff];
        return {
            display: `${seq.join(', ')}, ?`,
            answer: first + 4*diff,
            operation: 'sequences'
        };
    } else {
        const first = randomInt(1, 3);
        const ratio = randomInt(2, 3);
        const seq = [first, first * ratio, first * ratio * ratio];
        return {
            display: `${seq.join(', ')}, ?`,
            answer: first * ratio * ratio * ratio,
            operation: 'sequences'
        };
    }
}

function generatePolynomialProblem() {
    // Evaluate polynomial at a point
    const a = randomInt(1, 3);
    const b = randomInt(-5, 5);
    const c = randomInt(-5, 5);
    const x = randomInt(-3, 3);

    const answer = a * x * x + b * x + c;
    const bStr = b >= 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`;
    const cStr = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`;

    return {
        display: `f(x) = ${a}x² ${bStr} ${cStr}, f(${x}) = ?`,
        answer: answer,
        operation: 'polynomials'
    };
}

// ===== Grade 13: Pre-Calculus =====
function generateLimitProblem() {
    // Simple limits
    const types = ['constant', 'linear'];
    const type = types[randomInt(0, types.length - 1)];

    if (type === 'constant') {
        const c = randomInt(1, 10);
        return {
            display: `lim(x→∞) ${c} = ?`,
            answer: c,
            operation: 'limits'
        };
    } else {
        const a = randomInt(1, 5);
        const b = randomInt(1, 10);
        const x = randomInt(1, 5);
        return {
            display: `lim(x→${x}) (${a}x + ${b}) = ?`,
            answer: a * x + b,
            operation: 'limits'
        };
    }
}

function generateFunctionProblem(config) {
    // Function composition or evaluation
    const a = randomInt(1, 5);
    const b = randomInt(-5, 5);
    const x = randomInt(-5, 5);

    const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;

    return {
        display: `f(x) = ${a}x ${bStr}, f(${x}) = ?`,
        answer: a * x + b,
        operation: 'functions'
    };
}

// ===== Game Play =====
function startGamePlay() {
    document.getElementById('game-character-emoji').textContent = currentUser ? currentUser.avatar : '🦊';
    updateStats();
    updateProgress();
    updatePrizeCollection(); // Reset prize display

    // Reset timer color
    document.getElementById('timer').classList.remove('low');

    // Start timer
    gameState.timerInterval = setInterval(updateTimer, 1000);

    // Start the appropriate game mode
    switch (gameState.mode) {
        case 'fill-blank':
            renderFillBlank();
            break;
        case 'quiz':
            renderQuiz();
            break;
        case 'match':
            renderMatch();
            break;
        case 'bubble':
            renderBubble();
            break;
        case 'speed':
            renderSpeedChallenge();
            break;
        case 'memory':
            renderMemoryMatch();
            break;
        case 'order':
            renderNumberOrder();
            break;
        case 'truefalse':
            renderTrueFalse();
            break;
        case 'timed':
            renderTimedChallenge();
            break;
        case 'word':
            renderWordProblems();
            break;
        case 'equation':
            renderEquationSolver();
            break;
        case 'geometryGame':
            renderGeometryGame();
            break;
    }

    updateSpeech(getSpeech('encouragement'));
}

function updateStats() {
    document.getElementById('score').textContent = gameState.score;
    document.getElementById('streak').textContent = gameState.streak;
    renderLives('lives', gameState.lives);
    document.getElementById('timer').textContent = gameState.timeLeft;
}

function updateProgress() {
    const counted = !['match', 'memory', 'speed', 'timed'].includes(gameState.mode);
    document.getElementById('progress').classList.toggle('hidden', !counted);
    renderMarks('', gameState.marks, gameState.totalQuestions);
    document.getElementById('progress-text').textContent =
        t('questionOf', { current: gameState.currentQuestion + 1, total: gameState.totalQuestions });
}

function updateTimer() {
    if (prizeIsShowing()) return; // the clock waits while a prize is on screen
    gameState.timeLeft--;
    document.getElementById('timer').textContent = gameState.timeLeft;

    if (gameState.timeLeft <= 10) {
        document.getElementById('timer').classList.add('low');
    }

    if (gameState.timeLeft <= 0) {
        endGame();
    }
}

function updateSpeech(message) {
    document.getElementById('character-speech').textContent = message;
}

// ===== Fill the Blank Mode =====
// Shared by every game where the answer is typed
function renderTyped(problem, onAnswer, before = '') {
    const grade = gameState.grade;
    // iPhone number pads have no minus or slash, so only use them where neither is needed
    const keyboard = grade <= 3 ? 'numeric' : grade === 5 ? 'decimal' : 'text';
    const input = `<input type="text" inputmode="${keyboard}" class="answer-input" id="answer-input" autocomplete="off" maxlength="10" aria-label="${t('checkAnswer')}">`;
    const gameArea = document.getElementById('game-area');

    gameArea.innerHTML = `
        <form class="typed">
            ${before}
            ${sumHtml(problem.display, input)}
            <button type="submit" class="big-button">${t('checkAnswer')}</button>
        </form>`;
    snapToPaper();

    const field = document.getElementById('answer-input');
    field.focus({ preventScroll: true });
    gameArea.querySelector('form').addEventListener('submit', (e) => {
        e.preventDefault();
        const value = parseAnswer(field.value);
        if (field.disabled || Number.isNaN(value)) return;

        const correct = isRightAnswer(problem, field.value);
        field.classList.add(correct ? 'correct' : 'incorrect');
        field.disabled = true;
        onAnswer(correct);
    });
}

// "12,5" and "12.5" both work, and fractions read as their value
function parseAnswer(raw) {
    const text = String(raw).trim().replace(/\s/g, '').replace(',', '.').replace('−', '-');
    const fraction = text.match(/^(-?\d+)\/(\d+)$/);
    if (fraction) return Number(fraction[2]) ? fraction[1] / fraction[2] : NaN;
    return /^-?(\d+\.?\d*|\.\d+)$/.test(text) ? parseFloat(text) : NaN;
}

function isRightAnswer(problem, raw) {
    const value = parseAnswer(raw);
    // "1/2 = ?" wants a different way of writing it, not the same fraction again
    if (problem.type === 'equivalent' && problem.display.startsWith(String(raw).trim() + ' ')) return false;
    return (problem.acceptedAnswers || [problem.answer]).some(answer =>
        Math.abs(value - parseAnswer(answer)) <= (problem.tolerance || 0.001));
}

function renderFillBlank() {
    const problem = gameState.problems[gameState.currentQuestion];
    renderTyped(problem, correct => handleAnswer(correct, problem.answer));
}


// ===== Quiz Mode =====
function renderQuiz() {
    const problem = gameState.problems[gameState.currentQuestion];
    const gameArea = document.getElementById('game-area');

    const options = generateOptions(problem);

    let html = sumHtml(problem.display);
    html += '<div class="quiz-options">';

    options.forEach(opt => {
        html += `<button class="quiz-option" data-answer="${opt}">${opt}</button>`;
    });

    html += '</div>';

    gameArea.innerHTML = html;
    snapToPaper();

    document.querySelectorAll('.quiz-option').forEach(btn => {
        btn.addEventListener('click', () => checkQuizAnswer(btn, problem.answer));
    });
}

// Four choices, only one of them right
function generateOptions(problem) {
    if (problem.options) return problem.options;

    const answer = problem.answer;
    const options = [answer];
    const add = option => {
        if (!options.some(o => parseAnswer(o) === parseAnswer(option)) && !(problem.acceptedAnswers || []).includes(option)) {
            options.push(option);
        }
    };
    const places = (String(answer).split('.')[1] || '').length;

    while (options.length < 4) {
        if (typeof answer === 'string') {
            const den = answer.split('/')[1];
            add(`${randomInt(1, Number(den) + 3)}/${den}`);
        } else if (problem.operation === 'trigonometry') {
            add([0, 0.5, 0.58, 0.71, 0.87, 1, 1.73][randomInt(0, 6)]);
        } else {
            const step = places && Math.random() > 0.5 ? Math.pow(10, -places) : 1;
            const wrong = Number((answer + randomInt(-5, 5) * step).toFixed(places));
            if (answer < 0 || wrong >= 0) add(wrong);
        }
    }

    return options.sort(() => Math.random() - 0.5);
}

function checkQuizAnswer(btn, correctAnswer) {
    const userAnswer = btn.dataset.answer;
    const isCorrect = userAnswer == correctAnswer || userAnswer === String(correctAnswer);

    document.querySelectorAll('.quiz-option').forEach(b => {
        b.disabled = true;
        if (b.dataset.answer == correctAnswer || b.dataset.answer === String(correctAnswer)) {
            b.classList.add('correct');
        }
    });

    if (!isCorrect) {
        btn.classList.add('incorrect');
    }

    handleAnswer(isCorrect, correctAnswer);
}

// ===== Match Game Mode =====
function renderMatch() {
    const gameArea = document.getElementById('game-area');

    // Select 5 problems with unique answers to avoid matching confusion
    const usedAnswers = new Set();
    const usedDisplays = new Set();
    const matchProblems = [];

    for (const problem of gameState.problems) {
        const answerKey = String(problem.answer);
        if (!usedAnswers.has(answerKey) && !usedDisplays.has(problem.display) && matchProblems.length < 5) {
            usedDisplays.add(problem.display);
            usedAnswers.add(answerKey);
            matchProblems.push(problem);
        }
    }

    // If we don't have enough unique answers, generate more problems
    const config = gradeConfig[gameState.grade];
    while (matchProblems.length < 5) {
        const operation = config.operations[Math.floor(Math.random() * config.operations.length)];
        const newProblem = generateProblem(operation, config);
        const answerKey = String(newProblem.answer);
        if (!usedAnswers.has(answerKey) && !usedDisplays.has(newProblem.display)) {
            usedDisplays.add(newProblem.display);
            usedAnswers.add(answerKey);
            matchProblems.push(newProblem);
        }
    }

    const problems = matchProblems.map((p, i) => ({
        id: i,
        display: p.display.replace(' = ?', ''),
        answer: p.answer
    }));

    // Shuffle answers
    const shuffledAnswers = problems.map(p => ({
        id: p.id,
        value: p.answer
    })).sort(() => Math.random() - 0.5);

    // Create horizontal rows with problems on left, line in middle, answers on right
    let html = '<div class="match-game">';
    html += '<div class="match-header"><span>' + t('matchGameDesc') + '</span></div>';

    // Problems column
    html += '<div class="match-grid">';
    html += '<div class="match-col match-problems">';
    problems.forEach(p => {
        html += `<button class="match-item match-problem" data-id="${p.id}">
            <span class="match-text">${p.display}</span>
            <span class="match-dot"></span>
        </button>`;
    });
    html += '</div>';

    // Lines column (SVG for drawing connections)
    html += '<div class="match-lines"><svg id="match-svg" width="100%" height="100%"></svg></div>';

    // Answers column
    html += '<div class="match-col match-answers">';
    shuffledAnswers.forEach(a => {
        html += `<button class="match-item match-answer" data-id="${a.id}">
            <span class="match-dot"></span>
            <span class="match-text">${a.value}</span>
        </button>`;
    });
    html += '</div>';
    html += '</div></div>';

    gameArea.innerHTML = html;

    document.querySelectorAll('.match-problem').forEach(el => {
        el.addEventListener('click', () => selectMatchProblem(el));
    });

    document.querySelectorAll('.match-answer').forEach(el => {
        el.addEventListener('click', () => selectMatchAnswer(el));
    });

    gameState.matchState.matched = [];
}

function selectMatchProblem(el) {
    if (el.classList.contains('matched') || gameState.lives <= 0) return;

    document.querySelectorAll('.match-problem').forEach(p => p.classList.remove('selected'));
    el.classList.add('selected');
    gameState.matchState.selectedProblem = el;
    playSound('click');

    checkMatch();
}

function selectMatchAnswer(el) {
    if (el.classList.contains('matched') || gameState.lives <= 0) return;

    document.querySelectorAll('.match-answer').forEach(a => a.classList.remove('selected'));
    el.classList.add('selected');
    gameState.matchState.selectedAnswer = el;
    playSound('click');

    checkMatch();
}

function checkMatch() {
    const { selectedProblem, selectedAnswer, matched } = gameState.matchState;

    if (!selectedProblem || !selectedAnswer) return;

    const problemId = selectedProblem.dataset.id;
    const answerId = selectedAnswer.dataset.id;

    if (problemId === answerId) {
        selectedProblem.classList.add('matched');
        selectedAnswer.classList.add('matched');
        selectedProblem.classList.remove('selected');
        selectedAnswer.classList.remove('selected');
        matched.push(problemId);

        // Draw connecting line
        drawMatchLine(selectedProblem, selectedAnswer);

        gameState.score += 10;
        gameState.streak++;
        gameState.correctAnswers++;
        playSound('correct');
        updateSpeech(getSpeech('correct'));

        if (matched.length === 5) {
            gameState.score += 50;
            later(() => endGame(), 1000);
        }
    } else {
        selectedProblem.classList.add('wrong');
        selectedAnswer.classList.add('wrong');

        setTimeout(() => {
            selectedProblem.classList.remove('wrong', 'selected');
            selectedAnswer.classList.remove('wrong', 'selected');
        }, 500);

        gameState.streak = 0;
        gameState.lives--;
        playSound('wrong');
        updateSpeech(getSpeech('incorrect'));

        if (gameState.lives <= 0) {
            later(() => endGame(), 500);
        }
    }

    gameState.matchState.selectedProblem = null;
    gameState.matchState.selectedAnswer = null;

    if (gameState.streak > gameState.bestStreak) {
        gameState.bestStreak = gameState.streak;
    }

    updateStats();
}

// Draw a line connecting matched problem and answer
function drawMatchLine(problemEl, answerEl) {
    const svg = document.getElementById('match-svg');
    if (!svg) return;

    const svgRect = svg.getBoundingClientRect();
    const problemDot = problemEl.querySelector('.match-dot');
    const answerDot = answerEl.querySelector('.match-dot');

    if (!problemDot || !answerDot) return;

    const problemRect = problemDot.getBoundingClientRect();
    const answerRect = answerDot.getBoundingClientRect();

    const x1 = problemRect.left + problemRect.width / 2 - svgRect.left;
    const y1 = problemRect.top + problemRect.height / 2 - svgRect.top;
    const x2 = answerRect.left + answerRect.width / 2 - svgRect.left;
    const y2 = answerRect.top + answerRect.height / 2 - svgRect.top;

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    line.setAttribute('class', 'match-line');

    svg.appendChild(line);
}

// ===== Bubble Pop Mode =====
function renderBubble() {
    const problem = gameState.problems[gameState.currentQuestion];
    const gameArea = document.getElementById('game-area');

    const options = generateOptions(problem);

    let html = '<div class="bubble-game-wrapper">';
    html += sumHtml(problem.display);
    html += '<div class="bubble-container" id="bubble-container"></div>';
    html += '</div>';

    gameArea.innerHTML = html;

    snapToPaper();

    const container = document.getElementById('bubble-container');
    const containerWidth = container.offsetWidth - 80;

    // Shuffle the order in which bubbles appear so correct answer isn't predictable
    const shuffledIndices = options.map((_, i) => i).sort(() => Math.random() - 0.5);

    // Spread bubbles across horizontal positions to avoid overlap
    const positions = [];
    const bubbleWidth = 75;
    const spacing = Math.floor(containerWidth / options.length);

    shuffledIndices.forEach((optIndex, i) => {
        const opt = options[optIndex];
        setTimeout(() => {
            const bubble = document.createElement('button');
            bubble.className = 'bubble';
            bubble.dataset.answer = opt;
            bubble.textContent = opt;

            // Spread bubbles evenly with some randomness
            const basePos = (i * spacing) + 10;
            const randomOffset = randomInt(-15, 15);
            bubble.style.left = `${Math.max(10, Math.min(basePos + randomOffset, containerWidth))}px`;

            // Slower animation: 7-10 seconds instead of 3-5
            bubble.style.animationDelay = `${i * 0.8}s`;
            bubble.style.animationDuration = `${randomInt(7, 10)}s`;

            bubble.addEventListener('click', () => popBubble(bubble, problem.answer));

            container.appendChild(bubble);
        }, i * 400);
    });
}

function popBubble(bubble, correctAnswer) {
    // One right answer per question, and no popping once it is found
    const container = bubble.parentElement;
    if (container.dataset.done || gameState.lives <= 0 || bubble.classList.contains('pop')) return;
    const userAnswer = bubble.dataset.answer;
    const isCorrect = userAnswer == correctAnswer || userAnswer === String(correctAnswer);

    if (isCorrect) container.dataset.done = 'true';
    bubble.classList.add('pop');
    playSound(isCorrect ? 'pop' : 'wrong');

    later(() => {
        bubble.remove();

        if (isCorrect) {
            handleAnswer(true, correctAnswer);
        } else {
            gameState.lives--;
            gameState.streak = 0;
            updateStats();
            updateSpeech(getSpeech('incorrect'));

            if (gameState.lives <= 0) {
                endGame();
            }
        }
    }, 300);
}

// ===== Speed Challenge Mode =====
function renderSpeedChallenge() {
    const problem = gameState.problems[gameState.currentQuestion];
    const count = `<p class="solved-count">${t('questionsAnswered')}: <strong>${gameState.correctAnswers}</strong></p>`;
    renderTyped(problem, checkSpeedAnswer, count);
}

function checkSpeedAnswer(isCorrect) {
    if (isCorrect) {
        gameState.score += 15;
        gameState.streak++;
        gameState.correctAnswers++;
        gameState.timeLeft += 2; // Bonus time for correct answers
        playSound('correct');
        updateSpeech(getSpeech('correct'));

        if (gameState.streak > gameState.bestStreak) {
            gameState.bestStreak = gameState.streak;
        }

        // Check for prize
        if (gameState.streak > 0 && gameState.streak % 3 === 0 && gameState.streak > gameState.lastPrizeStreak) {
            const prizeWon = awardPrize();
            gameState.lastPrizeStreak = gameState.streak;
            showPrize(prizeWon, () => {
                nextSpeedQuestion();
            });
            updateStats();
            return;
        }
    } else {
        gameState.streak = 0;
        gameState.lastPrizeStreak = 0;
        gameState.lives--;
        playSound('wrong');
        updateSpeech(getSpeech('incorrect'));
    }

    updateStats();

    if (gameState.lives <= 0) {
        endGame();
        return;
    }

    later(nextSpeedQuestion, isCorrect ? 250 : 900);
}

function nextSpeedQuestion() {
    gameState.currentQuestion++;

    // Generate more problems if needed (infinite mode)
    if (gameState.currentQuestion >= gameState.problems.length) {
        const config = gradeConfig[gameState.grade];
        for (let i = 0; i < 10; i++) {
            const operation = config.operations[Math.floor(Math.random() * config.operations.length)];
            gameState.problems.push(generateProblem(operation, config));
        }
    }

    updateProgress();
    renderSpeedChallenge();
}

// ===== Memory Match Mode =====
function renderMemoryMatch() {
    const gameArea = document.getElementById('game-area');
    const config = gradeConfig[gameState.grade];

    // Generate 6 unique problem-answer pairs for 12 cards
    const memoryPairs = [];
    const usedAnswers = new Set();
    const usedDisplays = new Set();

    while (memoryPairs.length < 6) {
        const operation = config.operations[Math.floor(Math.random() * config.operations.length)];
        const problem = generateProblem(operation, config);
        const answerKey = String(problem.answer);

        if (!usedAnswers.has(answerKey) && !usedDisplays.has(problem.display) && problem.operation !== 'fractions') {
            usedDisplays.add(problem.display);
            usedAnswers.add(answerKey);
            memoryPairs.push({
                problem: problem.display.replace(' = ?', ''),
                answer: problem.answer
            });
        }
    }

    // Create cards array with problems and answers
    const cards = [];
    memoryPairs.forEach((pair, i) => {
        cards.push({ id: i, type: 'problem', content: pair.problem, pairId: i });
        cards.push({ id: i + 6, type: 'answer', content: pair.answer, pairId: i });
    });

    // Shuffle cards
    cards.sort(() => Math.random() - 0.5);

    let html = '<div class="memory-game">';
    html += `<div class="memory-header"><span>${t('memoryMatchDesc')}</span></div>`;
    html += '<div class="memory-grid">';

    cards.forEach((card, index) => {
        html += `<button class="memory-card" data-index="${index}" data-pair-id="${card.pairId}" data-type="${card.type}" aria-label="${index + 1}">
            <span class="memory-card-inner">
                <span class="memory-card-front"></span>
                <span class="memory-card-back"><span>${card.content}</span></span>
            </span>
        </button>`;
    });

    html += '</div></div>';

    gameArea.innerHTML = html;

    // Initialize memory state
    gameState.memoryState = {
        flippedCards: [],
        matchedPairs: 0,
        totalPairs: 6,
        canFlip: true
    };

    // Add click handlers
    document.querySelectorAll('.memory-card').forEach(card => {
        card.addEventListener('click', () => flipMemoryCard(card));
    });
}

function flipMemoryCard(card) {
    if (!gameState.memoryState.canFlip || gameState.lives <= 0) return;
    if (card.classList.contains('flipped') || card.classList.contains('matched')) return;

    card.classList.add('flipped');
    card.setAttribute('aria-label', card.querySelector('.memory-card-back').textContent);
    gameState.memoryState.flippedCards.push(card);
    playSound('click');

    if (gameState.memoryState.flippedCards.length === 2) {
        gameState.memoryState.canFlip = false;
        checkMemoryMatch();
    }
}

function checkMemoryMatch() {
    const [card1, card2] = gameState.memoryState.flippedCards;
    const pairId1 = card1.dataset.pairId;
    const pairId2 = card2.dataset.pairId;
    const type1 = card1.dataset.type;
    const type2 = card2.dataset.type;

    // Match if same pairId but different types (problem matches answer)
    const isMatch = pairId1 === pairId2 && type1 !== type2;

    // Turning over a card for the first time is a look, not a mistake:
    // a life is only lost when both cards had been seen before
    const bothSeen = Boolean(card1.dataset.seen && card2.dataset.seen);
    card1.dataset.seen = card2.dataset.seen = 'true';

    later(() => {
        if (isMatch) {
            card1.classList.add('matched');
            card2.classList.add('matched');
            gameState.memoryState.matchedPairs++;
            gameState.score += 20;
            gameState.streak++;
            gameState.correctAnswers++;
            playSound('correct');
            updateSpeech(getSpeech('correct'));

            if (gameState.streak > gameState.bestStreak) {
                gameState.bestStreak = gameState.streak;
            }

            // Check for prize
            if (gameState.streak > 0 && gameState.streak % 3 === 0 && gameState.streak > gameState.lastPrizeStreak) {
                const prizeWon = awardPrize();
                gameState.lastPrizeStreak = gameState.streak;
                showPrize(prizeWon, null);
            }

            // Check if game is complete
            if (gameState.memoryState.matchedPairs === gameState.memoryState.totalPairs) {
                gameState.score += 100; // Completion bonus
                later(() => endGame(), 1000);
            }
        } else {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            card1.setAttribute('aria-label', Number(card1.dataset.index) + 1);
            card2.setAttribute('aria-label', Number(card2.dataset.index) + 1);
            gameState.streak = 0;
            gameState.lastPrizeStreak = 0;
            if (bothSeen) gameState.lives--;
            playSound('wrong');
            updateSpeech(getSpeech('incorrect'));

            if (gameState.lives <= 0) {
                later(() => endGame(), 500);
            }
        }

        gameState.memoryState.flippedCards = [];
        gameState.memoryState.canFlip = true;
        updateStats();
    }, 800);
}

// ===== Number Order Mode =====
function renderNumberOrder() {
    const gameArea = document.getElementById('game-area');
    const config = gradeConfig[gameState.grade];

    // Generate 5 unique numbers/results to sort
    const numbers = new Set();
    while (numbers.size < 5) {
        const operation = config.operations[Math.floor(Math.random() * config.operations.length)];
        if (operation !== 'fractions') {
            const problem = generateProblem(operation, config);
            if (problem.answer > 0 && problem.answer < 1000) {
                numbers.add(problem.answer);
            }
        }
    }

    const numbersArray = Array.from(numbers);
    const isAscending = Math.random() > 0.5;
    const correctOrder = [...numbersArray].sort((a, b) => isAscending ? a - b : b - a);
    const shuffledNumbers = [...numbersArray].sort(() => Math.random() - 0.5);

    gameState.orderState = {
        correctOrder,
        currentOrder: [],
        remainingNumbers: shuffledNumbers,
        isAscending
    };

    let html = '<div class="number-order-game">';
    html += `<div class="order-instruction">${isAscending ? t('sortAscending') : t('sortDescending')}</div>`;
    html += '<div class="order-slots" id="order-slots">';
    for (let i = 0; i < 5; i++) {
        html += `<div class="order-slot" data-position="${i}"></div>`;
    }
    html += '</div>';
    html += '<div class="order-numbers" id="order-numbers">';
    shuffledNumbers.forEach(num => {
        html += `<button class="order-number" data-value="${num}">${num}</button>`;
    });
    html += '</div>';
    html += '</div>';

    gameArea.innerHTML = html;

    document.querySelectorAll('.order-number').forEach(btn => {
        btn.addEventListener('click', () => selectOrderNumber(btn));
    });
}

function selectOrderNumber(btn) {
    const value = Number(btn.dataset.value);
    const position = gameState.orderState.currentOrder.length;

    if (position >= 5 || gameState.lives <= 0) return;

    const expectedValue = gameState.orderState.correctOrder[position];

    if (value === expectedValue) {
        // Correct position
        gameState.orderState.currentOrder.push(value);
        btn.classList.add('correct');
        btn.disabled = true;

        // Add to slot
        const slot = document.querySelector(`.order-slot[data-position="${position}"]`);
        slot.textContent = value;
        slot.classList.add('filled');

        gameState.score += 10;
        gameState.streak++;
        playSound('correct');

        if (gameState.streak > gameState.bestStreak) {
            gameState.bestStreak = gameState.streak;
        }

        // Check for prize
        if (gameState.streak > 0 && gameState.streak % 3 === 0 && gameState.streak > gameState.lastPrizeStreak) {
            const prizeWon = awardPrize();
            gameState.lastPrizeStreak = gameState.streak;
            showPrize(prizeWon, null);
        }

        updateStats();

        // Check if complete
        if (gameState.orderState.currentOrder.length === 5) {
            gameState.correctAnswers++;
            gameState.marks.push(true);
            gameState.score += 50; // Completion bonus
            updateSpeech(getSpeech('correct'));

            later(() => {
                gameState.currentQuestion++;
                if (gameState.currentQuestion >= gameState.totalQuestions) {
                    endGame();
                } else {
                    updateProgress();
                    renderNumberOrder();
                }
            }, 1000);
        }
    } else {
        // Wrong position
        btn.classList.add('wrong');
        setTimeout(() => btn.classList.remove('wrong'), 500);

        gameState.streak = 0;
        gameState.lastPrizeStreak = 0;
        gameState.lives--;
        playSound('wrong');
        updateSpeech(getSpeech('incorrect'));
        updateStats();

        if (gameState.lives <= 0) {
            later(() => endGame(), 500);
        }
    }
}

// ===== True or False Mode =====
function renderTrueFalse() {
    const gameArea = document.getElementById('game-area');
    const config = gradeConfig[gameState.grade];

    // Generate a problem
    const operation = config.operations.filter(op => op !== 'fractions')[Math.floor(Math.random() * config.operations.filter(op => op !== 'fractions').length)];
    const problem = generateProblem(operation, config);

    // 50% chance to show correct answer, 50% chance to show wrong answer
    const showCorrect = Math.random() > 0.5;
    let displayedAnswer;

    if (showCorrect) {
        displayedAnswer = problem.answer;
    } else {
        // One of the wrong choices the quiz would offer
        displayedAnswer = generateOptions(problem).find(option => option !== problem.answer);
    }

    // Equations such as "x + 5 = 12" have no "?", so state the value of x
    const equation = problem.display.includes('?')
        ? problem.display.replace('?', displayedAnswer)
        : `${problem.display}, x = ${displayedAnswer}`;

    gameState.trueFalseState = {
        isTrue: showCorrect,
        correctAnswer: problem.answer
    };

    let html = '<div class="true-false-game">';
    html += sumHtml(equation);
    html += '<div class="tf-buttons">';
    html += `<button class="tf-btn tf-true" data-answer="true">${t('true')}</button>`;
    html += `<button class="tf-btn tf-false" data-answer="false">${t('false')}</button>`;
    html += '</div>';
    html += '</div>';

    gameArea.innerHTML = html;
    snapToPaper();

    document.querySelectorAll('.tf-btn').forEach(btn => {
        btn.addEventListener('click', () => checkTrueFalse(btn));
    });
}

function checkTrueFalse(btn) {
    const userAnswer = btn.dataset.answer === 'true';
    const isCorrect = userAnswer === gameState.trueFalseState.isTrue;

    document.querySelectorAll('.tf-btn').forEach(b => b.disabled = true);
    gameState.marks.push(isCorrect);
    renderMarks('', gameState.marks, gameState.totalQuestions);

    if (isCorrect) {
        btn.classList.add('correct');
        gameState.score += 10;
        gameState.streak++;
        gameState.correctAnswers++;
        playSound('correct');
        updateSpeech(getSpeech('correct'));

        if (gameState.streak > gameState.bestStreak) {
            gameState.bestStreak = gameState.streak;
        }

        // Check for prize
        if (gameState.streak > 0 && gameState.streak % 3 === 0 && gameState.streak > gameState.lastPrizeStreak) {
            const prizeWon = awardPrize();
            gameState.lastPrizeStreak = gameState.streak;
            showPrize(prizeWon, () => {
                proceedToNextTrueFalse();
            });
            updateStats();
            return;
        }
    } else {
        btn.classList.add('wrong');
        // Highlight correct answer
        const correctBtn = document.querySelector(`.tf-btn[data-answer="${gameState.trueFalseState.isTrue}"]`);
        correctBtn.classList.add('correct');

        gameState.streak = 0;
        gameState.lastPrizeStreak = 0;
        gameState.lives--;
        playSound('wrong');
        updateSpeech(getSpeech('incorrect'));
    }

    updateStats();

    if (gameState.lives <= 0) {
        later(() => endGame(), 1000);
        return;
    }

    later(() => {
        proceedToNextTrueFalse();
    }, 1200);
}

function proceedToNextTrueFalse() {
    gameState.currentQuestion++;

    if (gameState.currentQuestion >= gameState.totalQuestions) {
        endGame();
    } else {
        updateProgress();
        renderTrueFalse();
    }
}

// ===== Timed Challenge Mode =====
function renderTimedChallenge() {
    const config = gradeConfig[gameState.grade];
    const basicOps = config.operations.filter(op => ['addition', 'subtraction', 'multiplication', 'division'].includes(op));
    // The upper grades have no plain arithmetic of their own, so borrow grade 5's
    const problem = basicOps.length > 0
        ? generateProblem(basicOps[randomInt(0, basicOps.length - 1)], config)
        : generateProblem('addition', gradeConfig[5]);
    const count = `<p class="solved-count">${t('questionsAnswered')}: <strong>${gameState.correctAnswers}</strong></p>`;

    renderTyped(problem, correct => {
        if (correct) {
            gameState.score += 10;
            gameState.streak++;
            gameState.correctAnswers++;
            gameState.bestStreak = Math.max(gameState.bestStreak, gameState.streak);
            playSound('correct');
        } else {
            gameState.streak = 0;
            playSound('wrong');
            showFeedback(false, problem.answer);
        }
        updateStats();
        later(renderTimedChallenge, correct ? 250 : 900);
    }, count);
}

// ===== Word Problems Mode =====
// Calculation functions for word problems
const wpCalcs = {
    addition: [(a, b) => a + b, (a, b) => a + b],
    subtraction: [(a, b) => a - b],
    multiplication: [(a, b) => a * b, (a, b) => a * b],
    division: [(total, b, a) => a]
};

function renderWordProblems() {
    const problem = generateWordProblem();
    gameState.problems[gameState.currentQuestion] = problem;
    renderTyped(problem, correct => handleAnswer(correct, problem.answer));
}

function generateWordProblem() {
    const config = gradeConfig[gameState.grade];
    const availableOps = ['addition', 'subtraction', 'multiplication', 'division'].filter(op => config.operations.includes(op));
    const operation = availableOps[randomInt(0, availableOps.length - 1)] || 'addition';

    // Get translated templates and data
    const templates = t('wpTemplates')[operation];
    const templateIdx = randomInt(0, templates.length - 1);
    const template = templates[templateIdx];
    const calcFn = wpCalcs[operation][templateIdx] || wpCalcs[operation][0];

    const names = t('wpNames');
    const items = t('wpItems');
    const itemKeys = Object.keys(items);

    const name = names[randomInt(0, names.length - 1)];
    const name2 = names.filter(n => n !== name)[randomInt(0, names.length - 2)];
    const itemKey = itemKeys[randomInt(0, itemKeys.length - 1)];
    const item = items[itemKey];

    let a, b, total, answer;

    if (operation === 'division') {
        b = randomInt(2, 10);
        a = randomInt(2, 10);
        total = a * b;
        answer = a;
    } else {
        a = randomInt(5, 50);
        b = operation === 'subtraction' ? randomInt(1, a - 1) : randomInt(2, 20);
        answer = calcFn(a, b);
    }

    let display = template
        .replace(/{name}/g, name)
        .replace(/{name2}/g, name2)
        .replace(/{items}/g, item)
        .replace(/{a}/g, a)
        .replace(/{b}/g, b)
        .replace(/{total}/g, total || a);

    return { display, answer, operation: 'word' };
}


// ===== Equation Solver Mode =====
function renderEquationSolver() {
    const config = gradeConfig[gameState.grade];

    let problem;
    if (config.prealgebra) {
        problem = generatePreAlgebraProblem(config);
    } else if (config.linearEquations) {
        problem = generateLinearEquationProblem('findX');
    } else {
        // Fallback to simple algebra for lower grades
        const x = randomInt(1, 15);
        const b = randomInt(1, 10);
        problem = { display: `x + ${b} = ${x + b}`, answer: x, operation: 'equation' };
    }

    gameState.problems[gameState.currentQuestion] = problem;
    renderTyped(problem, correct => handleAnswer(correct, problem.answer));
}

// ===== Geometry Game Mode =====
function renderGeometryGame() {
    const config = gradeConfig[gameState.grade];
    const problem = config.geometry ? generateGeometryProblem(config) : generateSimpleGeometryProblem();
    gameState.problems[gameState.currentQuestion] = problem;
    renderTyped(problem, correct => handleAnswer(correct, problem.answer));
}

function generateSimpleGeometryProblem() {
    const shapes = ['rectangle', 'triangle'];
    const shapeKey = shapes[randomInt(0, shapes.length - 1)];
    const shapeName = t(shapeKey);
    const areaLabel = t('area');

    if (shapeKey === 'rectangle') {
        const w = randomInt(3, 10);
        const h = randomInt(3, 10);
        return {
            display: `${shapeName}: ${w} × ${h}, ${areaLabel} = ?`,
            answer: w * h,
            operation: 'geometry'
        };
    } else {
        const base = randomInt(4, 10);
        const heightVal = randomInt(4, 10);
        const baseLabel = t('base');
        const heightLabel = t('height');
        return {
            display: `${shapeName}: ${baseLabel} = ${base}, ${heightLabel} = ${heightVal}, ${areaLabel} = ?`,
            answer: (base * heightVal) / 2,
            operation: 'geometry'
        };
    }
}


// ===== Answer Handling =====
function handleAnswer(isCorrect, correctAnswer) {
    gameState.marks.push(isCorrect);
    renderMarks('', gameState.marks, gameState.totalQuestions);
    let prizeWon = null;

    if (isCorrect) {
        gameState.score += 10 + (gameState.streak * 2);
        gameState.streak++;
        gameState.correctAnswers++;
        gameState.timeLeft += gradeConfig[gameState.grade].timeBonus;

        if (gameState.streak > gameState.bestStreak) {
            gameState.bestStreak = gameState.streak;
        }

        // Check for prize! Award every 3 consecutive correct answers
        if (gameState.streak > 0 && gameState.streak % 3 === 0 && gameState.streak > gameState.lastPrizeStreak) {
            prizeWon = awardPrize();
            gameState.lastPrizeStreak = gameState.streak;
        }

        playSound('correct');

        if (gameState.streak >= 5) {
            updateSpeech(getSpeech('streak'));
        } else {
            updateSpeech(getSpeech('correct'));
        }

        showFeedback(true);
    } else {
        gameState.streak = 0;
        gameState.lastPrizeStreak = 0; // Reset prize streak when wrong
        gameState.lives--;
        playSound('wrong');
        updateSpeech(getSpeech('incorrect'));
        showFeedback(false, correctAnswer);
    }

    updateStats();

    if (gameState.lives <= 0) {
        later(() => endGame(), 1500);
        return;
    }

    // Show prize popup if won, then continue game
    if (prizeWon) {
        showPrize(prizeWon, () => {
            proceedToNextQuestion();
        });
    } else {
        later(() => {
            proceedToNextQuestion();
        }, 1500);
    }
}

function proceedToNextQuestion() {
    gameState.currentQuestion++;

    if (gameState.currentQuestion >= gameState.totalQuestions) {
        endGame();
    } else {
        updateProgress();
        switch (gameState.mode) {
            case 'fill-blank':
                renderFillBlank();
                break;
            case 'quiz':
                renderQuiz();
                break;
            case 'bubble':
                renderBubble();
                break;
            case 'word':
                renderWordProblems();
                break;
            case 'equation':
                renderEquationSolver();
                break;
            case 'geometryGame':
                renderGeometryGame();
                break;
        }
    }
}

// ===== Prize System =====
function awardPrize() {
    const randomPrize = prizes[Math.floor(Math.random() * prizes.length)];
    const prizeInstance = { ...randomPrize, wonAt: gameState.streak };
    gameState.prizes.push(prizeInstance);
    gameState.score += randomPrize.points;
    updatePrizeCollection();
    return prizeInstance;
}

function updatePrizeCollection() {
    const prizeCollection = document.getElementById('prize-collection');
    const collectedPrizes = document.getElementById('collected-prizes');

    if (gameState.prizes.length > 0) {
        prizeCollection.classList.remove('hidden');
        collectedPrizes.innerHTML = gameState.prizes.map(prize => stamp(prize.emoji)).join('');
    } else {
        prizeCollection.classList.add('hidden');
        collectedPrizes.innerHTML = '';
    }
}

function showPrize(prize, callback) {
    const prizePopup = document.getElementById('prize-popup');
    const prizeEmoji = document.getElementById('prize-emoji');
    const prizeName = document.getElementById('prize-name');
    const prizePoints = document.getElementById('prize-points');
    const prizeStreakMsg = document.getElementById('prize-streak-msg');

    prizeEmoji.textContent = prize.emoji;
    prizeName.textContent = getPrizeName(prize.nameKey);
    prizePoints.textContent = t('bonusPoints', { points: prize.points });
    prizeStreakMsg.textContent = t('inARow', { count: gameState.streak });

    prizePopup.classList.remove('hidden');
    const run = runId;
    playSound('prize');

    // Auto-close after 2.5 seconds
    setTimeout(() => {
        prizePopup.classList.add('hidden');
        if (callback && run === runId) callback();
    }, 2500);
}

function showFeedback(isCorrect, correctAnswer = null) {
    const feedback = document.getElementById('feedback');
    feedback.querySelector('.feedback-emoji').textContent = isCorrect ? '✓' : '';
    feedback.querySelector('.feedback-text').textContent = isCorrect ? '' : t('answerWas', { answer: correctAnswer });
    feedback.classList.remove('hidden');
    setTimeout(() => feedback.classList.add('hidden'), 1200);
}

// ===== End Game =====
function endGame() {
    clearInterval(gameState.timerInterval);
    runId++;
    lastGame = 'main';

    // Calculate stars. Speed and timed games have no fixed length: ten right is full marks.
    const openEnded = ['speed', 'timed'].includes(gameState.mode);
    const percentage = Math.min(100, (gameState.correctAnswers / gameState.totalQuestions) * 100);
    let stars = 1;
    if (percentage >= 70) stars = 2;
    if (percentage >= 90) stars = 3;

    // Update user stats and save prizes
    if (currentUser) {
        currentUser.stats.totalGames++;
        currentUser.stats.totalScore += gameState.score;
        if (gameState.bestStreak > currentUser.stats.bestStreak) {
            currentUser.stats.bestStreak = gameState.bestStreak;
        }

        // Save prizes won during this game to user's collection
        if (!currentUser.collectedPrizes) {
            currentUser.collectedPrizes = [];
        }
        if (gameState.prizes.length > 0) {
            const newPrizes = gameState.prizes.map(prize => ({
                emoji: prize.emoji,
                nameKey: prize.nameKey,
                points: prize.points,
                wonAt: new Date().toISOString()
            }));
            currentUser.collectedPrizes = currentUser.collectedPrizes.concat(newPrizes);
        }

        updateUser(currentUser.id, {
            stats: currentUser.stats,
            collectedPrizes: currentUser.collectedPrizes
        });
    }

    // Show results
    showScreen('results-screen');

    const titleText = percentage >= 70 ? t('amazingJob') : percentage >= 50 ? t('goodTry') : t('keepPracticing');
    document.getElementById('results-title').textContent = titleText;

    document.getElementById('results-character').textContent = currentUser ? currentUser.avatar : '🦊';
    document.getElementById('final-score').textContent = gameState.score;
    document.getElementById('correct-count').textContent =
        openEnded ? gameState.correctAnswers : `${gameState.correctAnswers}/${gameState.totalQuestions}`;
    document.getElementById('best-streak').textContent = gameState.bestStreak;

    showStars(stars);

    // Show prizes won
    const prizesWonDiv = document.getElementById('prizes-won');
    const prizesList = document.getElementById('prizes-list');
    document.getElementById('prizes-title').textContent = t('prizesWon');
    if (gameState.prizes.length > 0) {
        prizesWonDiv.classList.remove('hidden');
        prizesList.innerHTML = prizeListHtml(gameState.prizes);
    } else {
        prizesWonDiv.classList.add('hidden');
        prizesList.innerHTML = '';
    }

    // Show achievements
    const achievements = [];
    if (!openEnded && gameState.correctAnswers === gameState.totalQuestions) achievements.push(t('perfectScore'));
    if (gameState.bestStreak >= 5) achievements.push(t('hotStreak'));
    if (gameState.score >= 100) achievements.push(t('mathStar'));
    if (gameState.lives === 5 && gameState.correctAnswers > 0 && gameState.mode !== 'timed') achievements.push(t('flawless'));
    if (gameState.prizes.length >= 3) achievements.push(t('prizeCollector'));

    const achievementsDiv = document.getElementById('achievements');
    achievementsDiv.innerHTML = achievements.map(a => `<div class="achievement">${a}</div>`).join('');

    if (percentage >= 70) {
        launchConfetti();
    }

    playSound(percentage >= 70 ? 'win' : 'end');
}

function playAgain() {
    resetGameState();
    generateProblems();
    showScreen('game-screen');
    startGamePlay();
    playSound('start');
}

// ===== Sound System =====
const sounds = {
    click: { frequency: 800, duration: 0.1, type: 'sine' },
    correct: { frequency: 523.25, duration: 0.15, type: 'sine', sequence: [523.25, 659.25, 783.99] },
    wrong: { frequency: 200, duration: 0.3, type: 'sawtooth' },
    pop: { frequency: 600, duration: 0.1, type: 'sine' },
    star: { frequency: 880, duration: 0.2, type: 'sine' },
    start: { frequency: 440, duration: 0.1, type: 'sine', sequence: [440, 554.37, 659.25] },
    win: { frequency: 523.25, duration: 0.15, type: 'sine', sequence: [523.25, 659.25, 783.99, 1046.50] },
    end: { frequency: 392, duration: 0.2, type: 'sine' },
    prize: { frequency: 587.33, duration: 0.12, type: 'sine', sequence: [587.33, 739.99, 880, 1046.50, 1174.66] }
};

let audioContext = null;

function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playSound(soundName) {
    if (!gameState.soundEnabled) return;

    initAudio();

    const sound = sounds[soundName];
    if (!sound) return;

    if (sound.sequence) {
        sound.sequence.forEach((freq, i) => {
            setTimeout(() => playTone(freq, sound.duration, sound.type), i * 100);
        });
    } else {
        playTone(sound.frequency, sound.duration, sound.type);
    }
}

function playTone(frequency, duration, type) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = type;

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

function toggleSound() {
    gameState.soundEnabled = !gameState.soundEnabled;
    localStorage.setItem('mathAdventureSoundEnabled', gameState.soundEnabled);
    updateSoundToggle();
}

function updateSoundToggle() {
    const btn = document.getElementById('sound-toggle');
    const label = gameState.soundEnabled ? t('soundOff') : t('soundOn');
    btn.classList.toggle('muted', !gameState.soundEnabled);
    btn.setAttribute('aria-label', label);
    btn.title = label;
}

// ===== Confetti =====
// The little round bits from a hole punch
function launchConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    const colors = ['#1d5fa6', '#c8372d', '#f2b90c', '#2b7a3f', '#d9e7f1'];

    for (let i = 0; i < 90; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 4 + 8,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 4 - 2,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let activePieces = 0;

        pieces.forEach(piece => {
            if (piece.y < canvas.height) {
                activePieces++;

                ctx.save();
                ctx.translate(piece.x, piece.y);
                ctx.rotate(piece.rotation * Math.PI / 180);

                ctx.fillStyle = piece.color;
                ctx.beginPath();
                ctx.ellipse(0, 0, piece.size / 2, piece.size / 2 * Math.abs(Math.cos(piece.rotation / 25)), 0, 0, Math.PI * 2);
                ctx.fill();

                ctx.restore();

                piece.y += piece.speedY;
                piece.x += piece.speedX;
                piece.rotation += piece.rotationSpeed;
            }
        });

        if (activePieces > 0) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    animate();
}

// ===== Power of Numbers Game =====

function updatePowerPlayerDisplay() {
    if (!currentUser) return;
    const display = currentUser.name;
    document.getElementById('power-player-display').textContent = display;
}

function resetPowerGameState() {
    runId++;
    powerGameState.marks = [];
    powerGameState.score = 0;
    powerGameState.streak = 0;
    powerGameState.bestStreak = 0;
    powerGameState.lives = 5;
    powerGameState.currentQuestion = 0;
    powerGameState.correctAnswers = 0;
    powerGameState.timeLeft = 60;
    powerGameState.problems = [];
    powerGameState.prizes = [];
    powerGameState.lastPrizeStreak = 0;

    if (powerGameState.timerInterval) {
        clearInterval(powerGameState.timerInterval);
    }
}

function startPowerGame(difficulty) {
    powerGameState.difficulty = difficulty;
    resetPowerGameState();
    generatePowerProblems();
    showScreen('power-game-screen');
    startPowerGamePlay();
    playSound('start');
}

function generatePowerProblems() {
    powerGameState.problems = [];

    for (let i = 0; i < powerGameState.totalQuestions; i++) {
        powerGameState.problems.push(generatePowerProblem());
    }
}

function generatePowerProblem() {
    let base, exponent, answer;

    switch (powerGameState.difficulty) {
        case 'easy':
            // Squares 1-5
            base = randomInt(1, 5);
            exponent = 2;
            answer = Math.pow(base, exponent);
            break;

        case 'medium':
            // Squares 1-10
            base = randomInt(1, 10);
            exponent = 2;
            answer = Math.pow(base, exponent);
            break;

        case 'hard':
            // Squares (1-10) and Cubes (1-5)
            if (Math.random() > 0.4) {
                base = randomInt(1, 10);
                exponent = 2;
            } else {
                base = randomInt(1, 5);
                exponent = 3;
            }
            answer = Math.pow(base, exponent);
            break;

        default:
            base = randomInt(1, 5);
            exponent = 2;
            answer = Math.pow(base, exponent);
    }

    return {
        base,
        exponent,
        answer,
        display: `${base}<sup>${exponent}</sup>`
    };
}

function startPowerGamePlay() {
    document.getElementById('power-game-character').textContent = currentUser ? currentUser.avatar : '🦊';
    updatePowerStats();
    updatePowerProgress();

    document.getElementById('power-timer').classList.remove('low');

    // Start timer
    powerGameState.timerInterval = setInterval(updatePowerTimer, 1000);

    // Render first question
    renderPowerQuestion();

    updatePowerSpeech(getSpeech('encouragement'));
}

function updatePowerStats() {
    document.getElementById('power-score').textContent = powerGameState.score;
    document.getElementById('power-streak').textContent = powerGameState.streak;
    renderLives('power-lives', powerGameState.lives);
    document.getElementById('power-timer').textContent = powerGameState.timeLeft;
}

function updatePowerProgress() {
    renderMarks('power-', powerGameState.marks, powerGameState.totalQuestions);
    document.getElementById('power-progress-text').textContent =
        t('questionOf', { current: powerGameState.currentQuestion + 1, total: powerGameState.totalQuestions });
}

function updatePowerTimer() {
    if (prizeIsShowing()) return;
    powerGameState.timeLeft--;
    document.getElementById('power-timer').textContent = powerGameState.timeLeft;

    if (powerGameState.timeLeft <= 10) {
        document.getElementById('power-timer').classList.add('low');
    }

    if (powerGameState.timeLeft <= 0) {
        endPowerGame();
    }
}

function updatePowerSpeech(message) {
    document.getElementById('power-character-speech').textContent = message;
}

function renderPowerQuestion() {
    const problem = powerGameState.problems[powerGameState.currentQuestion];
    const gameArea = document.getElementById('power-game-area');

    // Generate options
    const options = generatePowerOptions(problem.answer);

    gameArea.innerHTML = `
        ${sumHtml(`${problem.display} = ?`, '', true)}
        <div class="quiz-options">
            ${options.map(opt => `<button class="quiz-option power-option" data-answer="${opt}">${opt}</button>`).join('')}
        </div>
    `;
    snapToPaper();

    // Add click handlers
    document.querySelectorAll('.power-option').forEach(btn => {
        btn.addEventListener('click', () => checkPowerAnswer(btn, problem.answer));
    });
}

function generatePowerOptions(correctAnswer) {
    const options = [correctAnswer];

    while (options.length < 4) {
        let wrong;
        // Generate nearby wrong answers
        const offset = randomInt(-10, 10);
        wrong = correctAnswer + offset;

        if (wrong < 0) wrong = correctAnswer + Math.abs(offset);
        if (!options.includes(wrong) && wrong !== 0 && wrong !== correctAnswer) {
            options.push(wrong);
        }
    }

    return options.sort(() => Math.random() - 0.5);
}

function checkPowerAnswer(btn, correctAnswer) {
    const userAnswer = parseInt(btn.dataset.answer);
    const isCorrect = userAnswer === correctAnswer;

    // Disable all buttons
    document.querySelectorAll('.power-option').forEach(b => {
        b.disabled = true;
        if (parseInt(b.dataset.answer) === correctAnswer) {
            b.classList.add('correct');
        }
    });

    if (!isCorrect) {
        btn.classList.add('incorrect');
    }

    handlePowerAnswer(isCorrect, correctAnswer);
}

function handlePowerAnswer(isCorrect, correctAnswer) {
    powerGameState.marks.push(isCorrect);
    renderMarks('power-', powerGameState.marks, powerGameState.totalQuestions);
    if (isCorrect) {
        powerGameState.score += 10 + powerGameState.streak;
        powerGameState.streak++;
        powerGameState.correctAnswers++;

        if (powerGameState.streak > powerGameState.bestStreak) {
            powerGameState.bestStreak = powerGameState.streak;
        }

        // Add time bonus
        powerGameState.timeLeft = Math.min(60, powerGameState.timeLeft + 2);

        showPowerFeedback(true);
        updatePowerSpeech(getSpeech('correct'));
        playSound('correct');

        // Check for streak prize (every 3 correct in a row)
        if (powerGameState.streak >= 3 && powerGameState.streak % 3 === 0) {
            awardPowerPrize();
        }
    } else {
        powerGameState.streak = 0;
        powerGameState.lives--;
        updatePowerStats();

        showPowerFeedback(false, correctAnswer);
        updatePowerSpeech(getSpeech('incorrect'));
        playSound('wrong');

        if (powerGameState.lives <= 0) {
            later(() => endPowerGame(), 1500);
            return;
        }
    }

    updatePowerStats();
    powerGameState.currentQuestion++;

    if (powerGameState.currentQuestion >= powerGameState.totalQuestions) {
        later(() => endPowerGame(), 1500);
    } else {
        later(() => {
            updatePowerProgress();
            renderPowerQuestion();
        }, 1500);
    }
}

function showPowerFeedback(isCorrect, correctAnswer = null) {
    const feedback = document.getElementById('power-feedback');
    feedback.querySelector('.feedback-emoji').textContent = isCorrect ? '✓' : '';
    feedback.querySelector('.feedback-text').textContent = isCorrect ? '' : t('answerWas', { answer: correctAnswer });
    feedback.classList.remove('hidden');
    setTimeout(() => feedback.classList.add('hidden'), 1200);
}

function awardPowerPrize() {
    const prize = prizes[Math.floor(Math.random() * prizes.length)];
    powerGameState.prizes.push(prize);
    powerGameState.score += prize.points;

    // Show prize popup
    const popup = document.getElementById('prize-popup');
    document.getElementById('prize-emoji').textContent = prize.emoji;
    document.getElementById('prize-name').textContent = getPrizeName(prize.nameKey);
    document.getElementById('prize-points').textContent = t('bonusPoints', { points: prize.points });
    document.getElementById('prize-streak-msg').textContent = t('inARow', { count: powerGameState.streak });

    popup.classList.remove('hidden');
    playSound('prize');

    setTimeout(() => {
        popup.classList.add('hidden');
    }, 2500);
}

function endPowerGame() {
    clearInterval(powerGameState.timerInterval);
    runId++;
    lastGame = 'power';

    // Calculate stars
    const percentage = (powerGameState.correctAnswers / powerGameState.totalQuestions) * 100;
    let stars = 1;
    if (percentage >= 70) stars = 2;
    if (percentage >= 90) stars = 3;

    // Update user stats
    if (currentUser) {
        currentUser.stats.totalGames++;
        currentUser.stats.totalScore += powerGameState.score;
        if (powerGameState.bestStreak > currentUser.stats.bestStreak) {
            currentUser.stats.bestStreak = powerGameState.bestStreak;
        }

        // Save prizes
        if (!currentUser.collectedPrizes) {
            currentUser.collectedPrizes = [];
        }
        powerGameState.prizes.forEach(prize => {
            currentUser.collectedPrizes.push({
                emoji: prize.emoji,
                nameKey: prize.nameKey,
                wonAt: new Date().toISOString()
            });
        });

        saveUsers();
    }

    // Show results
    showPowerResults(stars, percentage);
}

function showPowerResults(stars, percentage) {
    // Use the existing results screen
    const title = percentage >= 70 ? t('amazingJob') : percentage >= 50 ? t('goodTry') : t('keepPracticing');

    document.getElementById('results-title').textContent = title;
    document.getElementById('results-character').textContent = currentUser ? currentUser.avatar : '🦊';
    document.getElementById('final-score').textContent = powerGameState.score;
    document.getElementById('correct-count').textContent = `${powerGameState.correctAnswers}/${powerGameState.totalQuestions}`;
    document.getElementById('best-streak').textContent = powerGameState.bestStreak;

    // Stars
    showStars(stars);

    // Prizes
    const prizesWon = document.getElementById('prizes-won');
    const prizesList = document.getElementById('prizes-list');

    if (powerGameState.prizes.length > 0) {
        prizesWon.classList.remove('hidden');
        prizesList.innerHTML = prizeListHtml(powerGameState.prizes);
    } else {
        prizesWon.classList.add('hidden');
    }

    // Achievements
    const achievements = document.getElementById('achievements');
    let achievementHTML = '';

    if (percentage === 100) {
        achievementHTML += `<div class="achievement">${t('perfectScore')}</div>`;
    }
    if (powerGameState.bestStreak >= 5) {
        achievementHTML += `<div class="achievement">${t('hotStreak')}</div>`;
    }
    if (powerGameState.prizes.length >= 3) {
        achievementHTML += `<div class="achievement">${t('prizeCollector')}</div>`;
    }

    achievements.innerHTML = achievementHTML;

    showScreen('results-screen');

    if (percentage >= 70) {
        launchConfetti();
    }
}

// Initialize on load
window.addEventListener('DOMContentLoaded', init);

// Handle window resize for confetti canvas
window.addEventListener('resize', () => {
    const canvas = document.getElementById('confetti-canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    snapToPaper();
});
