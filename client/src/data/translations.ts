// Simple i18n translation system for LabSafe XR
// Supports: English, Spanish, French, German, Chinese

export type LangCode = 'en' | 'es' | 'fr' | 'de' | 'zh';

const translations: Record<string, Record<LangCode, string>> = {
    // ── Role Select Page ──
    'role.title': { en: 'LabSafe XR', es: 'LabSafe XR', fr: 'LabSafe XR', de: 'LabSafe XR', zh: 'LabSafe XR' },
    'role.subtitle': { en: 'Immersive Lab Safety Training for the Next Generation', es: 'Formación inmersiva en seguridad de laboratorio', fr: 'Formation immersive à la sécurité en laboratoire', de: 'Immersives Laborsicherheitstraining', zh: '下一代沉浸式实验室安全培训' },
    'role.student': { en: 'Student', es: 'Estudiante', fr: 'Étudiant', de: 'Student', zh: '学生' },
    'role.teacher': { en: 'Teacher', es: 'Profesor', fr: 'Enseignant', de: 'Lehrer', zh: '教师' },
    'role.student.desc': { en: 'Practice lab safety in an immersive XR environment. Learn by doing.', es: 'Practica seguridad en un entorno XR inmersivo.', fr: 'Pratiquez la sécurité en environnement XR immersif.', de: 'Üben Sie Laborsicherheit in einer XR-Umgebung.', zh: '在沉浸式XR环境中练习实验室安全。' },
    'role.teacher.desc': { en: 'Monitor student progress and identify common safety mistakes.', es: 'Supervise el progreso de los estudiantes.', fr: 'Surveillez les progrès des étudiants.', de: 'Überwachen Sie den Fortschritt der Studenten.', zh: '监控学生进度并识别常见安全错误。' },
    'role.footer': { en: 'Cambridge RealityX 2026 · XR in Education', es: 'Cambridge RealityX 2026 · XR en Educación', fr: 'Cambridge RealityX 2026 · XR en Éducation', de: 'Cambridge RealityX 2026 · XR in Bildung', zh: 'Cambridge RealityX 2026 · XR教育' },

    // ── Access Page ──
    'access.welcome': { en: 'Welcome to LabSafe XR', es: 'Bienvenido a LabSafe XR', fr: 'Bienvenue sur LabSafe XR', de: 'Willkommen bei LabSafe XR', zh: '欢迎使用 LabSafe XR' },
    'access.choose': { en: "Choose how you'd like to get started", es: 'Elige cómo quieres empezar', fr: 'Choisissez comment commencer', de: 'Wählen Sie, wie Sie beginnen möchten', zh: '选择开始方式' },
    'access.guest': { en: 'Continue as Guest', es: 'Continuar como invitado', fr: 'Continuer en tant qu\'invité', de: 'Als Gast fortfahren', zh: '以访客身份继续' },
    'access.guest.note': { en: 'No signup required — start learning immediately', es: 'Sin registro — empieza a aprender ahora', fr: 'Sans inscription — commencez immédiatement', de: 'Keine Registrierung — sofort lernen', zh: '无需注册 — 立即开始学习' },
    'access.login': { en: 'Log In', es: 'Iniciar sesión', fr: 'Se connecter', de: 'Anmelden', zh: '登录' },
    'access.signup': { en: 'Sign Up', es: 'Registrarse', fr: 'S\'inscrire', de: 'Registrieren', zh: '注册' },
    'access.or': { en: 'or', es: 'o', fr: 'ou', de: 'oder', zh: '或' },
    'access.welcomeBack': { en: 'Welcome Back', es: 'Bienvenido de nuevo', fr: 'Bon retour', de: 'Willkommen zurück', zh: '欢迎回来' },
    'access.createAccount': { en: 'Create Account', es: 'Crear cuenta', fr: 'Créer un compte', de: 'Konto erstellen', zh: '创建账户' },
    'access.signIn': { en: 'Sign In', es: 'Iniciar sesión', fr: 'Se connecter', de: 'Anmelden', zh: '登录' },

    // ── Catalog Page ──
    'catalog.title': { en: 'Lab Modules', es: 'Módulos de Laboratorio', fr: 'Modules de Laboratoire', de: 'Labormodule', zh: '实验室模块' },
    'catalog.subtitle': { en: 'Select a lab module to begin your XR safety training. Complete the simulation, then test your knowledge.', es: 'Seleccione un módulo para iniciar su entrenamiento XR.', fr: 'Sélectionnez un module pour commencer votre formation XR.', de: 'Wählen Sie ein Modul für Ihr XR-Sicherheitstraining.', zh: '选择实验室模块开始XR安全培训。完成模拟，然后测试你的知识。' },
    'catalog.available': { en: 'Available Labs', es: 'Labs disponibles', fr: 'Labs disponibles', de: 'Verfügbare Labs', zh: '可用实验室' },
    'catalog.completed': { en: 'Completed', es: 'Completados', fr: 'Terminés', de: 'Abgeschlossen', zh: '已完成' },
    'catalog.avgScore': { en: 'Avg Score', es: 'Puntuación media', fr: 'Score moyen', de: 'Durchschnitt', zh: '平均分' },
    'catalog.settings': { en: 'Settings', es: 'Ajustes', fr: 'Paramètres', de: 'Einstellungen', zh: '设置' },
    'catalog.logout': { en: 'Logout', es: 'Cerrar sesión', fr: 'Déconnexion', de: 'Abmelden', zh: '登出' },
    'catalog.dashboard': { en: 'Dashboard', es: 'Panel', fr: 'Tableau de bord', de: 'Dashboard', zh: '仪表板' },

    // ── Lesson Brief ──
    'lesson.objectives': { en: 'Learning Objectives', es: 'Objetivos de aprendizaje', fr: 'Objectifs d\'apprentissage', de: 'Lernziele', zh: '学习目标' },
    'lesson.prerequisites': { en: 'Prerequisites', es: 'Requisitos previos', fr: 'Prérequis', de: 'Voraussetzungen', zh: '先决条件' },
    'lesson.enterXR': { en: 'Enter XR Lab', es: 'Entrar al Lab XR', fr: 'Entrer dans le Lab XR', de: 'XR-Labor betreten', zh: '进入XR实验室' },
    'lesson.backToModules': { en: '← Back to Modules', es: '← Volver a módulos', fr: '← Retour aux modules', de: '← Zurück zu den Modulen', zh: '← 返回模块' },
    'lesson.duration': { en: 'Duration', es: 'Duración', fr: 'Durée', de: 'Dauer', zh: '时长' },
    'lesson.difficulty': { en: 'Difficulty', es: 'Dificultad', fr: 'Difficulté', de: 'Schwierigkeit', zh: '难度' },
    'lesson.equipment': { en: 'Equipment Needed', es: 'Equipo necesario', fr: 'Équipement nécessaire', de: 'Benötigte Ausrüstung', zh: '所需设备' },

    // ── XR Session ──
    'xr.exit': { en: '✕ Exit', es: '✕ Salir', fr: '✕ Quitter', de: '✕ Beenden', zh: '✕ 退出' },
    'xr.step': { en: 'Step', es: 'Paso', fr: 'Étape', de: 'Schritt', zh: '步骤' },
    'xr.hint': { en: 'Hint', es: 'Pista', fr: 'Indice', de: 'Hinweis', zh: '提示' },
    'xr.pause': { en: 'Pause', es: 'Pausa', fr: 'Pause', de: 'Pause', zh: '暂停' },
    'xr.resume': { en: 'Resume', es: 'Reanudar', fr: 'Reprendre', de: 'Fortsetzen', zh: '继续' },
    'xr.progress': { en: 'PROGRESS', es: 'PROGRESO', fr: 'PROGRÈS', de: 'FORTSCHRITT', zh: '进度' },
    'xr.hazardMistakes': { en: 'Hazard Mistakes', es: 'Errores de peligro', fr: 'Erreurs de danger', de: 'Gefahrenfehler', zh: '危险错误' },
    'xr.hintsUsed': { en: 'Hints Used', es: 'Pistas usadas', fr: 'Indices utilisés', de: 'Hinweise verwendet', zh: '使用提示' },
    'xr.labComplete': { en: 'Lab Complete!', es: '¡Laboratorio completado!', fr: 'Labo terminé !', de: 'Labor abgeschlossen!', zh: '实验完成！' },
    'xr.greatWork': { en: 'Great work! Proceeding to assessment...', es: '¡Buen trabajo! Procediendo a la evaluación...', fr: 'Excellent ! Passage à l\'évaluation...', de: 'Gute Arbeit! Weiter zur Bewertung...', zh: '干得好！进入评估...' },
    'xr.desktopDrag': { en: 'Desktop Mode: Drag to look around.', es: 'Modo escritorio: Arrastra para mirar.', fr: 'Mode bureau : Glissez pour regarder.', de: 'Desktop-Modus: Ziehen zum Umsehen.', zh: '桌面模式：拖动查看。' },
    'xr.desktopClick': { en: 'Center the cyan circle cursor on an object to interact, then click.', es: 'Centra el cursor cyan en un objeto e interactúa.', fr: 'Centrez le curseur cyan sur un objet pour interagir.', de: 'Zentrieren Sie den Cursor auf ein Objekt, dann klicken.', zh: '将青色圆形光标对准对象进行交互，然后点击。' },
    'xr.hazardAlert': { en: 'Safety Hazard!', es: '¡Peligro de seguridad!', fr: 'Danger de sécurité !', de: 'Sicherheitsgefahr!', zh: '安全隐患！' },
    'xr.understand': { en: 'I Understand', es: 'Entendido', fr: 'Je comprends', de: 'Verstanden', zh: '我明白了' },

    // ── Assessment ──
    'assess.title': { en: 'Safety Assessment', es: 'Evaluación de seguridad', fr: 'Évaluation de sécurité', de: 'Sicherheitsbewertung', zh: '安全评估' },
    'assess.submit': { en: 'Submit Answer', es: 'Enviar respuesta', fr: 'Soumettre', de: 'Antwort absenden', zh: '提交答案' },
    'assess.next': { en: 'Next Question', es: 'Siguiente pregunta', fr: 'Question suivante', de: 'Nächste Frage', zh: '下一题' },
    'assess.finish': { en: 'Finish Assessment', es: 'Terminar evaluación', fr: 'Terminer l\'évaluation', de: 'Bewertung abschließen', zh: '完成评估' },

    // ── Results ──
    'results.title': { en: 'Lab Results', es: 'Resultados del laboratorio', fr: 'Résultats du labo', de: 'Laborergebnisse', zh: '实验结果' },
    'results.retry': { en: 'Retry Lab', es: 'Reintentar', fr: 'Réessayer', de: 'Erneut versuchen', zh: '重新实验' },
    'results.next': { en: 'Next Module', es: 'Siguiente módulo', fr: 'Module suivant', de: 'Nächstes Modul', zh: '下一模块' },
    'results.backToCatalog': { en: 'Back to Catalog', es: 'Volver al catálogo', fr: 'Retour au catalogue', de: 'Zurück zum Katalog', zh: '返回目录' },

    // ── Profile & Settings ──
    'profile.title': { en: 'Profile & Settings', es: 'Perfil y ajustes', fr: 'Profil et paramètres', de: 'Profil & Einstellungen', zh: '个人资料和设置' },
    'profile.settings': { en: 'Settings', es: 'Ajustes', fr: 'Paramètres', de: 'Einstellungen', zh: '设置' },
    'profile.theme': { en: 'Theme', es: 'Tema', fr: 'Thème', de: 'Thema', zh: '主题' },
    'profile.textSize': { en: 'Text Size', es: 'Tamaño de texto', fr: 'Taille du texte', de: 'Textgröße', zh: '文字大小' },
    'profile.audio': { en: 'Audio', es: 'Audio', fr: 'Audio', de: 'Audio', zh: '音频' },
    'profile.motionSensitivity': { en: 'Motion Sensitivity', es: 'Sensibilidad al movimiento', fr: 'Sensibilité au mouvement', de: 'Bewegungsempfindlichkeit', zh: '运动灵敏度' },
    'profile.highContrast': { en: 'High Contrast', es: 'Alto contraste', fr: 'Contraste élevé', de: 'Hoher Kontrast', zh: '高对比度' },
    'profile.language': { en: 'Language', es: 'Idioma', fr: 'Langue', de: 'Sprache', zh: '语言' },
    'profile.labsDone': { en: 'Labs Done', es: 'Labs hechos', fr: 'Labs terminés', de: 'Labs erledigt', zh: '已完成实验' },
    'profile.avgScore': { en: 'Avg Score', es: 'Puntuación media', fr: 'Score moyen', de: 'Durchschnitt', zh: '平均分' },
    'profile.mistakes': { en: 'Mistakes', es: 'Errores', fr: 'Erreurs', de: 'Fehler', zh: '错误' },
    'profile.completedLabs': { en: 'Completed Labs', es: 'Labs completados', fr: 'Labs terminés', de: 'Abgeschlossene Labs', zh: '已完成的实验' },
    'profile.logOut': { en: 'Log Out', es: 'Cerrar sesión', fr: 'Déconnexion', de: 'Abmelden', zh: '登出' },

    // ── Common ──
    'common.small': { en: 'Small', es: 'Pequeño', fr: 'Petit', de: 'Klein', zh: '小' },
    'common.medium': { en: 'Medium', es: 'Mediano', fr: 'Moyen', de: 'Mittel', zh: '中' },
    'common.large': { en: 'Large', es: 'Grande', fr: 'Grand', de: 'Groß', zh: '大' },
    'common.low': { en: 'Low', es: 'Bajo', fr: 'Bas', de: 'Niedrig', zh: '低' },
    'common.high': { en: 'High', es: 'Alto', fr: 'Haut', de: 'Hoch', zh: '高' },
    'common.on': { en: 'On', es: 'Activado', fr: 'Activé', de: 'An', zh: '开' },
    'common.off': { en: 'Off', es: 'Desactivado', fr: 'Désactivé', de: 'Aus', zh: '关' },
    'common.dark': { en: 'Dark', es: 'Oscuro', fr: 'Sombre', de: 'Dunkel', zh: '深色' },
    'common.light': { en: 'Light', es: 'Claro', fr: 'Clair', de: 'Hell', zh: '浅色' },
};

/** Get a translated string for the current language */
export function t(key: string, lang: LangCode = 'en'): string {
    return translations[key]?.[lang] ?? translations[key]?.en ?? key;
}
