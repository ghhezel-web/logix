import type { Language } from '../types';

export const translations = {
    en: {
        appName: 'Logix',
        appSubtitle: 'Scientific Calculator',
        calculator: 'Calculator',
        graphing: 'Graphing',
        help: 'Help',
        settings: 'Settings',
        settingsSubtitle: 'Customize your theme and language preferences',
        themeSectionTitle: 'Color Theme',
        languageSectionTitle: 'Language',
        textSizeTitle: 'Text Size',
        textSizeSmall: 'Small',
        textSizeMedium: 'Medium',
        textSizeLarge: 'Large',
        textSizeExtraLarge: 'Extra Large',
        largeButtonsTitle: 'Large Buttons',
        largeButtonsDesc: 'Increase button size and spacing for easier tapping',
        close: 'Close',
        done: 'Done',
        footer: 'Logix Calculator by Beghoura Firdaous Malaika',
        
        // History strings
        history: 'History',
        clearHistory: 'Clear history',
        confirmClearHistory: 'Delete history?',
        yes: 'Yes',
        no: 'No',
        noHistory: 'No calculations yet',

        // Themes
        themes: {
            default: {
                name: 'Default',
                desc: 'Signature warm orange & slate'
            },
            violet: {
                name: 'Violet Girly',
                desc: 'Dreamy cosmic violet & lavender'
            },
            monochrome: {
                name: 'Black & White',
                desc: 'Minimalist high-contrast monochrome'
            },
            pink: {
                name: 'Girly Pink',
                desc: 'Playful sweet rose & strawberry'
            }
        },

        // Languages
        languages: {
            en: 'English',
            fr: 'Français',
            ar: 'العربية'
        },

        // Accessibility & toggles
        accessibilityToggle: 'Toggle Accessibility Mode (speech audio feedback)',
        themeToggle: 'Toggle Light / Dark Mode',
        settingsToggle: 'Open Settings',
        deg: 'DEG',
        rad: 'RAD',
        toggleAngleMode: 'Toggle DEG / RAD angle mode',

        // Guided Tour
        replayTour: 'Replay Guided Tour',
        tourNext: 'Next',
        tourFinish: 'Finish',
        tourSkip: 'Skip',
        tourStepOf: 'Step {current} of 6',
        tourHintClickToContinue: 'Click the button to continue',
        tourStep1Title: 'Interactive Display',
        tourStep1Desc: 'View your expression, see a live preview of results before pressing =, and toggle between DEG and RAD angle modes.',
        tourStep2Title: 'Calculation History',
        tourStep2ClickPrompt: 'Click the history clock button to view past calculations.',
        tourStep2OpenDesc: 'Here you can view past calculations, tap any entry to reuse its result, or clear the history. Click the X button to close history and continue.',
        tourStep3Title: 'Calculator Keypad',
        tourStep3Desc: 'It has everything you need.',
        tourStep4Title: 'Accessibility Mode',
        tourStep4TogglePrompt: 'Click the accessibility toggle (person icon) to turn on audio feedback.',
        tourStep4HoverPrompt: 'When active, the name of each button is spoken when you hover over it. Hover over the natural logarithm (ln) button to hear it spoken.',
        tourStep4SoundNote: 'Note: If sound is off or unavailable, make sure your sound is turned on. You can also click Next to continue.',
        tourStep5Title: 'Graphing Functions',
        tourStep5TabPrompt: 'Click the Graphing tab to explore functions.',
        tourStep5InputDesc: 'Type your mathematical functions using variable x (e.g., sin(x) or x^2) to plot their curves.',
        tourStep5AddDesc: 'Click here to add another function so several functions can be graphed and compared at the same time.',
        tourStep5ControlsDesc: 'Use the zoom in/out and pan left/right buttons to explore the graph across any domain.',
        tourStep6Title: 'Settings & Customization',
        tourStep6Desc: 'Customize your experience by choosing from 4 color themes, selecting your preferred language (English, Français, العربية), and more.',

        // Graphing
        addFunction: '+ Add Function',
        zoomIn: 'Zoom In',
        zoomOut: 'Zoom Out',
        panLeft: 'Pan Left',
        panRight: 'Pan Right',
        functionPlaceholder: 'e.g., x^2 + sin(x)',

        // Help tab
        helpTitle: 'Help & Guide',
        helpIntro: 'Welcome to Logix Calculator! Here is a quick guide to help you get started.',
        helpCalculatorTitle: 'Calculator',
        helpCalculatorDesc: 'The calculator tab provides a full suite of scientific calculation tools.',
        helpBasicOps: 'Basic Operations: Use the standard +, -, ×, and ÷ buttons for arithmetic.',
        helpScientificFunctions: 'Scientific Functions:',
        helpTrig: 'sin(), cos(), tan(): Trigonometric functions (input in degrees).',
        helpInvTrig: 'asin(), acos(), atan(): Inverse trigonometric functions (output in degrees).',
        helpLog: 'ln(), log(): Natural and Base-10 logarithms.',
        helpSqrt: '√(): Square root.',
        helpYroot: 'y√x: Calculates the y-th root of x (e.g., enter 3, press y√x, enter 8 for 3√8 = 2).',
        helpPower: 'x^y: Exponentiation (e.g., 2^3).',
        helpFactorial: 'x!: Factorial (e.g., 5!).',
        helpPercent: '%: Percentage (e.g., 50% = 0.5).',
        helpConstants: 'Constants: Use the π and e buttons for their respective values.',
        helpMemory: 'Memory Functions:',
        helpMC: 'MC: Memory Clear (resets memory to 0).',
        helpMR: 'MR: Memory Recall (inserts saved memory into expression).',
        helpMPlus: 'M+: Memory Add (adds current value to memory).',
        helpMMinus: 'M-: Memory Subtract (subtracts current value from memory).',
        helpControls: 'Control Buttons:',
        helpAC: 'AC: All Clear (resets entire calculation).',
        helpC: 'C: Clear (deletes the last character).',
        helpGraphingTitle: 'Graphing',
        helpGraphingDesc: 'Visualize up to five mathematical functions at once. Enter functions with variable x, add up to 5 expressions, and navigate with zoom and pan controls.',
        helpShortcutsTitle: 'Keyboard Shortcuts',
        helpShortcutsDesc: 'Navigate and control Logix using convenient single-key shortcuts from your keyboard:',
        shortcutA: 'Toggle Accessibility Mode on/off',
        shortcutS: 'Open Settings modal',
        shortcutG: 'Open Graphing section',
        shortcutC: 'Open Calculator section',
        shortcutHelp: 'Open Help section',
        shortcutH: 'Open Calculation History',
        helpCalculatorShortcuts: 'Calculator keys: numbers 0-9, operators (+, -, *, ^, %, parentheses), Enter or = (calculate), Backspace (clear last character), Escape or Delete (all clear).',
        helpAccessibilityTitle: 'Accessibility',
        helpAccessibilityDesc: 'Audio speech announces buttons when hovered with mouse.',
        helpThemeTitle: 'Themes & Settings',
        helpThemeDesc: 'Click the Settings button at the top to choose between 4 colorful themes (Default, Violet Girly, Black & White, Girly Pink) and switch languages (English / Français / العربية).'
    },
    fr: {
        appName: 'Logix',
        appSubtitle: 'Calculatrice Scientifique',
        calculator: 'Calculatrice',
        graphing: 'Graphique',
        help: 'Aide',
        settings: 'Paramètres',
        settingsSubtitle: 'Personnalisez votre thème visuel et la langue',
        themeSectionTitle: 'Thème et Couleurs',
        languageSectionTitle: 'Langue',
        textSizeTitle: 'Taille du texte',
        textSizeSmall: 'Petit',
        textSizeMedium: 'Moyen',
        textSizeLarge: 'Grand',
        textSizeExtraLarge: 'Très grand',
        largeButtonsTitle: 'Grands boutons',
        largeButtonsDesc: 'Augmente la taille et l’espacement des boutons pour un appui plus facile',
        close: 'Fermer',
        done: 'Terminé',
        footer: 'Calculatrice Logix par Beghoura Firdaous Malaika',

        // History strings
        history: 'Historique',
        clearHistory: 'Effacer l\'historique',
        confirmClearHistory: 'Supprimer l\'historique ?',
        yes: 'Oui',
        no: 'Non',
        noHistory: 'Aucun calcul pour le moment',

        // Themes
        themes: {
            default: {
                name: 'Par défaut',
                desc: 'Signature orange chaleureux & ardoise'
            },
            violet: {
                name: 'Violet Girly',
                desc: 'Violet cosmique & lavande féerique'
            },
            monochrome: {
                name: 'Noir & Blanc',
                desc: 'Monochrome minimaliste à fort contraste'
            },
            pink: {
                name: 'Rose Girly',
                desc: 'Rose bonbon & framboise girly'
            }
        },

        // Languages
        languages: {
            en: 'English',
            fr: 'Français',
            ar: 'العربية'
        },

        // Accessibility & toggles
        accessibilityToggle: 'Activer/désactiver l\'accessibilité vocale',
        themeToggle: 'Basculer mode Clair / Sombre',
        settingsToggle: 'Ouvrir les Paramètres',
        deg: 'DEG',
        rad: 'RAD',
        toggleAngleMode: 'Basculer le mode d\'angle DEG / RAD',

        // Guided Tour
        replayTour: 'Revoir la visite guidée',
        tourNext: 'Suivant',
        tourFinish: 'Terminer',
        tourSkip: 'Passer',
        tourStepOf: 'Étape {current} sur 6',
        tourHintClickToContinue: 'Cliquez sur le bouton pour continuer',
        tourStep1Title: 'Écran interactif',
        tourStep1Desc: 'Visualisez l\'expression saisie, observez l\'aperçu instantané avant d\'appuyer sur = et basculez entre les modes DEG et RAD.',
        tourStep2Title: 'Historique des calculs',
        tourStep2ClickPrompt: 'Cliquez sur le bouton horloge pour afficher l\'historique des calculs.',
        tourStep2OpenDesc: 'Ici vous pouvez consulter vos calculs passés, cliquer sur une entrée pour réutiliser son résultat, ou effacer l\'historique. Cliquez sur le bouton X pour fermer l\'historique et continuer.',
        tourStep3Title: 'Clavier de la calculatrice',
        tourStep3Desc: 'Il contient tout ce dont vous avez besoin.',
        tourStep4Title: 'Mode d\'accessibilité',
        tourStep4TogglePrompt: 'Cliquez sur l\'icône d\'accessibilité (personne) pour activer la synthèse vocale.',
        tourStep4HoverPrompt: 'Lorsqu\'il est activé, le nom de chaque touche est prononcé au survol. Survolez la touche du logarithme naturel (ln) pour entendre son intitulé.',
        tourStep4SoundNote: 'Remarque : Si le son est désactivé ou indisponible, veillez à activer le son de votre appareil. Vous pouvez aussi cliquer sur Suivant.',
        tourStep5Title: 'Graphique de fonctions',
        tourStep5TabPrompt: 'Cliquez sur l\'onglet Graphique pour visualiser des fonctions.',
        tourStep5InputDesc: 'Entrez vos fonctions mathématiques avec la variable x (ex. sin(x) ou x^2) pour tracer leurs courbes.',
        tourStep5AddDesc: 'Cliquez ici pour ajouter une autre fonction afin de tracer et comparer plusieurs fonctions en même temps.',
        tourStep5ControlsDesc: 'Utilisez les commandes de zoom avant/arrière et de déplacement gauche/droite pour explorer le graphique.',
        tourStep6Title: 'Paramètres & Personnalisation',
        tourStep6Desc: 'Personnalisez votre calculatrice en choisissant parmi 4 thèmes de couleurs, en sélectionnant votre langue préférée (English, Français, العربية), et plus encore.',

        // Graphing
        addFunction: '+ Ajouter une fonction',
        zoomIn: 'Zoom avant',
        zoomOut: 'Zoom arrière',
        panLeft: 'Déplacer à gauche',
        panRight: 'Déplacer à droite',
        functionPlaceholder: 'ex. x^2 + sin(x)',

        // Help tab
        helpTitle: 'Aide & Mode d\'emploi',
        helpIntro: 'Bienvenue sur la calculatrice Logix ! Voici un guide rapide pour commencer.',
        helpCalculatorTitle: 'Calculatrice',
        helpCalculatorDesc: 'L\'onglet calculatrice offre une gamme complète d\'outils de calcul scientifique.',
        helpBasicOps: 'Opérations de base : Utilisez les touches +, -, ×, et ÷ pour l\'arithmétique.',
        helpScientificFunctions: 'Fonctions scientifiques :',
        helpTrig: 'sin(), cos(), tan() : Fonctions trigonométriques (saisie en degrés).',
        helpInvTrig: 'asin(), acos(), atan() : Fonctions trigonométriques inverses (résultat en degrés).',
        helpLog: 'ln(), log() : Logarithme naturel et logarithme décimal.',
        helpSqrt: '√() : Racine carrée.',
        helpYroot: 'y√x : Calcule la racine y-ième de x (ex. entrez 3, tapez y√x, puis 8 pour 3√8 = 2).',
        helpPower: 'x^y : Puissance (ex. 2^3).',
        helpFactorial: 'x! : Factorielle (ex. 5!).',
        helpPercent: '% : Pourcentage (ex. 50% = 0.5).',
        helpConstants: 'Constantes : Utilisez les touches π et e pour leurs valeurs respectives.',
        helpMemory: 'Fonctions de mémoire :',
        helpMC: 'MC : Effacer la mémoire (remet la mémoire à 0).',
        helpMR: 'MR : Rappeler la mémoire (insère la valeur stockée).',
        helpMPlus: 'M+ : Ajouter à la mémoire.',
        helpMMinus: 'M- : Soustraire de la mémoire.',
        helpControls: 'Boutons de contrôle :',
        helpAC: 'AC : Tout effacer (réinitialise le calcul).',
        helpC: 'C : Effacer (supprime le dernier caractère saisi).',
        helpGraphingTitle: 'Graphique',
        helpGraphingDesc: 'Visualisez jusqu\'à cinq fonctions simultanément. Entrez vos fonctions avec la variable x et naviguez avec le zoom et le déplacement.',
        helpShortcutsTitle: 'Raccourcis Clavier',
        helpShortcutsDesc: 'Naviguez et contrôlez Logix grâce à des raccourcis clavier rapides à touche unique :',
        shortcutA: 'Activer / désactiver le mode accessibilité',
        shortcutS: 'Ouvrir les paramètres',
        shortcutG: 'Ouvrir la section Graphique',
        shortcutC: 'Ouvrir la section Calculatrice',
        shortcutHelp: 'Ouvrir la section Aide',
        shortcutH: 'Ouvrir l\'historique des calculs',
        helpCalculatorShortcuts: 'Touches calculatrice : chiffres 0-9, opérateurs (+, -, *, ^, %, parenthèses), Entrée ou = (calculer), Retour arrière (effacer le dernier caractère), Échap ou Suppr (tout effacer).',
        helpAccessibilityTitle: 'Accessibilité',
        helpAccessibilityDesc: 'La synthèse vocale annonce le nom et le rôle des boutons au survol de la souris.',
        helpThemeTitle: 'Thèmes & Paramètres',
        helpThemeDesc: 'Cliquez sur le bouton Paramètres en haut pour choisir parmi 4 thèmes colorés (Par défaut, Violet Girly, Noir & Blanc, Rose Girly) et choisir la langue (Anglais / Français / العربية).'
    },
    ar: {
        appName: 'لوجيكس',
        appSubtitle: 'آلة حاسبة علمية',
        calculator: 'الحاسبة',
        graphing: 'الرسم البياني',
        help: 'المساعدة',
        settings: 'الإعدادات',
        settingsSubtitle: 'تخصيص المظهر وتفضيلات اللغة',
        themeSectionTitle: 'مظهر الألوان',
        languageSectionTitle: 'اللغة',
        textSizeTitle: 'حجم النص',
        textSizeSmall: 'صغير',
        textSizeMedium: 'متوسط',
        textSizeLarge: 'كبير',
        textSizeExtraLarge: 'كبير جداً',
        largeButtonsTitle: 'أزرار كبيرة',
        largeButtonsDesc: 'زيادة حجم الأزرار والتباعد لسهولة النقر',
        close: 'إغلاق',
        done: 'تم',
        footer: 'آلة لوجيكس الحاسبة بواسطة بيغورة فردوس ملاك',

        // History strings
        history: 'السجل',
        clearHistory: 'مسح السجل',
        confirmClearHistory: 'حذف السجل بالكامل؟',
        yes: 'نعم',
        no: 'لا',
        noHistory: 'لا توجد عمليات حسابية بعد',

        // Themes
        themes: {
            default: {
                name: 'الافتراضي',
                desc: 'برتقالي دافئ ورمادي كلاسيكي'
            },
            violet: {
                name: 'بنفسجي أنثوي',
                desc: 'بنفسجي كوني ولافندر ساحر'
            },
            monochrome: {
                name: 'أبيض وأسود',
                desc: 'تصميم بسيط عالي التباين'
            },
            pink: {
                name: 'وردي أنثوي',
                desc: 'وردي حلو وفراولة جذابة'
            }
        },

        // Languages
        languages: {
            en: 'English',
            fr: 'Français',
            ar: 'العربية'
        },

        // Accessibility & toggles
        accessibilityToggle: 'تبديل وضع إمكانية الوصول (نطق صوتي)',
        themeToggle: 'تبديل الوضع النهاري / الليلي',
        settingsToggle: 'فتح الإعدادات',
        deg: 'DEG',
        rad: 'RAD',
        toggleAngleMode: 'تبديل وضع الزاوية DEG / RAD',

        // Guided Tour
        replayTour: 'إعادة الجولة الإرشادية',
        tourNext: 'التالي',
        tourFinish: 'إنهاء',
        tourSkip: 'تخطي',
        tourStepOf: 'الخطوة {current} من 6',
        tourHintClickToContinue: 'انقر على الزر للمتابعة',
        tourStep1Title: 'شاشة العرض التفاعلية',
        tourStep1Desc: 'شاهد التعبير الرياضي المدخل مع معاينة فورية للنتيجة قبل الضغط على =، والتبديل بسهولة بين وحدتي DEG و RAD.',
        tourStep2Title: 'سجل العمليات الحسابية',
        tourStep2ClickPrompt: 'انقر على زر الساعة لفتح سجل الحسابات السابقة.',
        tourStep2OpenDesc: 'هنا يمكنك مراجعة حساباتك السابقة، والنقر على أي عملية لإعادة استخدام نتيجتها، أو مسح السجل. انقر على زر X لإغلاق السجل والرجوع.',
        tourStep3Title: 'لوحة المفاتيح الكاملة',
        tourStep3Desc: 'تحتوي على كل ما تحتاجه.',
        tourStep4Title: 'وضع إمكانية الوصول',
        tourStep4TogglePrompt: 'انقر على رمز إمكانية الوصول (شخص) لتشغيل النطق الصوتي.',
        tourStep4HoverPrompt: 'عند التفعيل، يُنطق اسم كل زر بمجرد تمرير الفأرة فوقه. مرر الفأرة فوق زر اللوغاريتم الطبيعي (ln) للاستماع للنطق.',
        tourStep4SoundNote: 'ملاحظة: إذا كان الصوت متوقفاً أو غير متاح، تأكد من تشغيل الصوت في جهازك. يمكنك أيضاً النقر على التالي للمتابعة.',
        tourStep5Title: 'الرسم البياني للدوال',
        tourStep5TabPrompt: 'انقر على تبويب الرسم البياني لاستكشاف الدوال.',
        tourStep5InputDesc: 'أدخل الدوال الرياضية باستخدام المتغير x (مثل sin(x) أو x^2) لرسم منحنياتها البيانية.',
        tourStep5AddDesc: 'انقر هنا لإضافة دالة أخرى لرسم عدة دوال ومقارنتها في نفس الوقت.',
        tourStep5ControlsDesc: 'استخدم أزرار التكبير/التصغير والإزاحة لاستكشاف الرسم البياني عبر مختلف النطاقات.',
        tourStep6Title: 'الإعدادات والتخصيص',
        tourStep6Desc: 'خصص الآلة الحاسبة باختيار 4 مظاهر ألوان جذابة، وتحديد لغتك المفضلة (English، Français، العربية)، والمزيد.',

        // Graphing
        addFunction: '+ إضافة دالة',
        zoomIn: 'تكبير',
        zoomOut: 'تصغير',
        panLeft: 'إزاحة لليسار',
        panRight: 'إزاحة لليمين',
        functionPlaceholder: 'مثال: x^2 + sin(x)',

        // Help tab
        helpTitle: 'المساعدة ودليل الاستخدام',
        helpIntro: 'مرحباً بك في آلة لوجيكس الحاسبة! إليك دليلاً سريعاً للبدء.',
        helpCalculatorTitle: 'الحاسبة',
        helpCalculatorDesc: 'يوفر تبويب الآلة الحاسبة مجموعة كاملة من أدوات الحساب العلمي.',
        helpBasicOps: 'العمليات الأساسية: استخدم أزرار +, -, ×, و ÷ القياسية للحساب.',
        helpScientificFunctions: 'الدوال العلمية:',
        helpTrig: 'sin(), cos(), tan(): دوال مثلثية (المدخلات بالدرجات).',
        helpInvTrig: 'asin(), acos(), atan(): دوال مثلثية عكسية (النتيجة بالدرجات).',
        helpLog: 'ln(), log(): اللوغاريتم الطبيعي واللوغاريتم العشري.',
        helpSqrt: '√(): الجذر التربيعي.',
        helpYroot: 'y√x: يحسب الجذر y للعدد x (مثال: أدخل 3، اضغط y√x، ثم 8 لـ 3√8 = 2).',
        helpPower: 'x^y: الأس والرفع للقوة (مثال: 2^3).',
        helpFactorial: 'x!: المضروب الرياضي (مثال: 5!).',
        helpPercent: '%: النسبة المئوية (مثال: 50% = 0.5).',
        helpConstants: 'الثوابت الرياضية: استخدم زري π و e لقيمهما المقابلة.',
        helpMemory: 'وظائف الذاكرة:',
        helpMC: 'MC: مسح الذاكرة (إعادة تعيين الذاكرة إلى 0).',
        helpMR: 'MR: استرجاع الذاكرة (إدراج القيمة المحفوظة).',
        helpMPlus: 'M+: إضافة إلى الذاكرة.',
        helpMMinus: 'M-: طرح من الذاكرة.',
        helpControls: 'أزرار التحكم:',
        helpAC: 'AC: مسح شامل (إعادة ضبط الحساب بالكامل).',
        helpC: 'C: مسح (حذف الرمز الأخير).',
        helpGraphingTitle: 'الرسم البياني',
        helpGraphingDesc: 'تصور حتى 5 دوال رياضية في وقت واحد. أدخل الدوال بالمتغير x وتنقل عبر أدوات التكبير والإزاحة.',
        helpShortcutsTitle: 'اختصارات لوحة المفاتيح',
        helpShortcutsDesc: 'تنقل وتحكم في لوجيكس باستخدام اختصارات لوحة المفاتيح السريعة والمباشرة:',
        shortcutA: 'تشغيل / إيقاف وضع إمكانية الوصول',
        shortcutS: 'فتح نافذة الإعدادات',
        shortcutG: 'فتح قسم الرسم البياني',
        shortcutC: 'فتح قسم الحاسبة',
        shortcutHelp: 'فتح قسم المساعدة',
        shortcutH: 'فتح سجل العمليات الحسابية',
        helpCalculatorShortcuts: 'أزرار الحاسبة: الأرقام 0-9، العمليات (+، -، *، ^، %، الأقواس)، Enter أو = (الحساب)، Backspace (حذف الرمز الأخير)، Escape أو Delete (مسح شامل).',
        helpAccessibilityTitle: 'إمكانية الوصول',
        helpAccessibilityDesc: 'يقوم النطق الصوتي بقراءة أسماء ووظائف الأزرار عند تمرير الفأرة فوقها.',
        helpThemeTitle: 'المظاهر والإعدادات',
        helpThemeDesc: 'انقر فوق زر الإعدادات بالأعلى للاختيار بين 4 مظاهر ملونة وتغيير اللغة (English / Français / العربية).'
    }
};

export const getTranslation = (lang: Language) => translations[lang] || translations.en;
