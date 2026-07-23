import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ru" | "uz";

type Entry = { en: string; ru: string; uz: string };
type Dict = Record<string, Entry>;

export const dict = {
  // Nav
  "nav.features": { en: "Features", ru: "Возможности", uz: "Imkoniyatlar" },
  "nav.how": { en: "How it works", ru: "Как это работает", uz: "Qanday ishlaydi" },
  "nav.pricing": { en: "Pricing", ru: "Цены", uz: "Narxlar" },
  "nav.community": { en: "Community", ru: "Сообщество", uz: "Hamjamiyat" },
  "nav.dashboard": { en: "Dashboard", ru: "Панель", uz: "Boshqaruv" },
  "nav.openApp": { en: "Open app", ru: "Открыть", uz: "Ilovani ochish" },

  // Hero
  "hero.badge": { en: "v4.0 — Now with AI Study Coach", ru: "v4.0 — AI-репетитор внутри", uz: "v4.0 — AI o'qituvchi bilan" },
  "hero.cta.start": { en: "Start studying free", ru: "Начать бесплатно", uz: "Bepul boshlash" },
  "hero.cta.features": { en: "See features", ru: "Смотреть возможности", uz: "Imkoniyatlarni ko'rish" },
  "hero.cta.pricing": { en: "View pricing", ru: "Посмотреть цены", uz: "Narxlarni ko'rish" },

  // Sidebar sections
  "sec.workspace": { en: "Workspace", ru: "Рабочее место", uz: "Ish joyi" },
  "sec.focus": { en: "Focus", ru: "Концентрация", uz: "Diqqat" },
  "sec.study": { en: "Study", ru: "Учёба", uz: "O'qish" },
  "sec.social": { en: "Social", ru: "Общение", uz: "Ijtimoiy" },
  "sec.account": { en: "Account", ru: "Аккаунт", uz: "Hisob" },

  // Sidebar items
  "item.dashboard": { en: "Dashboard", ru: "Панель", uz: "Boshqaruv" },
  "item.courses": { en: "Courses", ru: "Курсы", uz: "Kurslar" },
  "item.assignments": { en: "Assignments", ru: "Задания", uz: "Topshiriqlar" },
  "item.calendar": { en: "Calendar", ru: "Календарь", uz: "Kalendar" },
  "item.pomodoro": { en: "Pomodoro", ru: "Помодоро", uz: "Pomodoro" },
  "item.notes": { en: "Notes", ru: "Заметки", uz: "Qaydlar" },
  "item.flashcards": { en: "Flashcards", ru: "Карточки", uz: "Kartochkalar" },
  "item.quiz": { en: "Quiz Center", ru: "Тесты", uz: "Testlar" },
  "item.aiTutor": { en: "AI Tutor", ru: "AI Репетитор", uz: "AI O'qituvchi" },
  "item.community": { en: "Community", ru: "Сообщество", uz: "Hamjamiyat" },
  "item.leaderboard": { en: "Leaderboard", ru: "Лидеры", uz: "Reyting" },
  "item.profile": { en: "Profile", ru: "Профиль", uz: "Profil" },
  "item.settings": { en: "Settings", ru: "Настройки", uz: "Sozlamalar" },

  // Topbar
  "top.searchAll": { en: "Search everything...", ru: "Искать везде...", uz: "Hammasidan qidirish..." },
  "top.search": { en: "Search", ru: "Поиск", uz: "Qidiruv" },
  "top.pro": { en: "Pro plan", ru: "Тариф Pro", uz: "Pro tarif" },
  "top.quickSearch": { en: "Quick search", ru: "Быстрый поиск", uz: "Tezkor qidiruv" },

  // Common
  "c.save": { en: "Save", ru: "Сохранить", uz: "Saqlash" },
  "c.cancel": { en: "Cancel", ru: "Отмена", uz: "Bekor qilish" },
  "c.add": { en: "Add", ru: "Добавить", uz: "Qo'shish" },
  "c.delete": { en: "Delete", ru: "Удалить", uz: "O'chirish" },
  "c.edit": { en: "Edit", ru: "Изменить", uz: "Tahrirlash" },
  "c.close": { en: "Close", ru: "Закрыть", uz: "Yopish" },
  "c.today": { en: "Today", ru: "Сегодня", uz: "Bugun" },
  "c.title": { en: "Title", ru: "Название", uz: "Sarlavha" },
  "c.time": { en: "Time", ru: "Время", uz: "Vaqt" },
  "c.date": { en: "Date", ru: "Дата", uz: "Sana" },
  "c.category": { en: "Category", ru: "Категория", uz: "Turkum" },
  "c.description": { en: "Description", ru: "Описание", uz: "Tavsif" },
  "c.play": { en: "Play", ru: "Воспроизвести", uz: "O'ynatish" },
  "c.pause": { en: "Pause", ru: "Пауза", uz: "To'xtatish" },
  "c.start": { en: "Start", ru: "Старт", uz: "Boshlash" },
  "c.stop": { en: "Stop", ru: "Стоп", uz: "To'xta" },

  // Dashboard
  "dash.greetingMorning": { en: "Good morning, Alex.", ru: "Доброе утро, Алекс.", uz: "Xayrli tong, Alex." },
  "dash.subtitle": { en: "You're on a 12-day streak. 3 tasks due today.", ru: "У вас серия 12 дней. Сегодня 3 задачи.", uz: "12 kunlik streak. Bugun 3 ta topshiriq." },
  "dash.newTask": { en: "New task", ru: "Новая задача", uz: "Yangi topshiriq" },
  "dash.todayTasks": { en: "Today's tasks", ru: "Задачи на сегодня", uz: "Bugungi topshiriqlar" },
  "dash.seeAll": { en: "See all", ru: "Показать все", uz: "Barchasi" },
  "dash.streak": { en: "Streak", ru: "Серия", uz: "Streak" },
  "dash.focusToday": { en: "Focus today", ru: "Фокус сегодня", uz: "Bugungi diqqat" },
  "dash.weeklyGoal": { en: "Weekly goal", ru: "Цель недели", uz: "Haftalik maqsad" },
  "dash.rank": { en: "Rank", ru: "Ранг", uz: "Reyting" },
  "dash.taskTitle": { en: "Task title", ru: "Название задачи", uz: "Topshiriq nomi" },
  "dash.subject": { en: "Subject", ru: "Предмет", uz: "Fan" },
  "dash.dueTime": { en: "Due time", ru: "Срок", uz: "Muddat" },
  "dash.priority": { en: "Priority", ru: "Приоритет", uz: "Muhimlik" },
  "dash.high": { en: "High", ru: "Высокий", uz: "Yuqori" },
  "dash.med": { en: "Medium", ru: "Средний", uz: "O'rta" },
  "dash.low": { en: "Low", ru: "Низкий", uz: "Past" },
  "dash.showTodayOnly": { en: "Showing tasks due today", ru: "Показаны задачи на сегодня", uz: "Bugungi topshiriqlar ko'rsatilyapti" },

  // Notes
  "notes.title": { en: "Notes", ru: "Заметки", uz: "Qaydlar" },
  "notes.desc": { en: "Rich, searchable, beautifully organized.", ru: "Богатые, с поиском, красиво организованные.", uz: "Boy, qidiruvli, chiroyli tashkil etilgan." },
  "notes.new": { en: "New note", ru: "Новая заметка", uz: "Yangi qayd" },
  "notes.search": { en: "Search notes...", ru: "Поиск заметок...", uz: "Qaydlarni qidirish..." },
  "notes.untitled": { en: "Untitled note", ru: "Без названия", uz: "Nomsiz qayd" },
  "notes.startWriting": { en: "Start writing your masterpiece...", ru: "Начните писать...", uz: "Konspektni yozishni boshlang..." },
  "notes.autosaved": { en: "Autosaved", ru: "Автосохранено", uz: "Avto-saqlandi" },

  // Pomodoro
  "pom.title": { en: "Pomodoro", ru: "Помодоро", uz: "Pomodoro" },
  "pom.desc": { en: "Deep work, one tomato at a time.", ru: "Глубокая работа, помидор за помидором.", uz: "Chuqur ish — bittadan pomidor bilan." },
  "pom.focus": { en: "Focus", ru: "Фокус", uz: "Diqqat" },
  "pom.short": { en: "Short break", ru: "Короткая пауза", uz: "Qisqa tanaffus" },
  "pom.long": { en: "Long break", ru: "Длинная пауза", uz: "Uzun tanaffus" },
  "pom.timeToFocus": { en: "Time to focus", ru: "Время сосредоточиться", uz: "Diqqat qilish vaqti" },
  "pom.takeBreath": { en: "Take a breath", ru: "Отдохните", uz: "Nafas oling" },
  "pom.customMin": { en: "Custom minutes", ru: "Свои минуты", uz: "O'z daqiqangiz" },
  "pom.apply": { en: "Apply", ru: "Применить", uz: "Qo'llash" },
  "pom.sounds": { en: "Ambient sound", ru: "Фоновые звуки", uz: "Fon ovozi" },
  "pom.rain": { en: "Rain", ru: "Дождь", uz: "Yomg'ir" },
  "pom.cafe": { en: "Café", ru: "Кафе", uz: "Kafe" },
  "pom.forest": { en: "Forest", ru: "Лес", uz: "O'rmon" },
  "pom.lofi": { en: "Lo-fi", ru: "Lo-fi", uz: "Lo-fi" },
  "pom.upload": { en: "Upload your music", ru: "Загрузить музыку", uz: "O'z musiqangiz" },
  "pom.off": { en: "Off", ru: "Выкл", uz: "O'chiq" },
  "pom.playsOnStart": { en: "Plays when timer starts", ru: "Играет при старте таймера", uz: "Taymer boshlanganda ijro etiladi" },
  "pom.todaySessions": { en: "Today's sessions", ru: "Сессии сегодня", uz: "Bugungi seanslar" },
  "pom.streak": { en: "Streak", ru: "Серия", uz: "Ketma-ketlik" },
  "pom.sessionDone": { en: "Session complete!", ru: "Сессия завершена!", uz: "Seans tugadi!" },

  // Calendar
  "cal.title": { en: "Your calendar", ru: "Ваш календарь", uz: "Kalendaringiz" },
  "cal.desc": { en: "Every deadline, class, and personal ritual — in one place.", ru: "Все дедлайны и занятия в одном месте.", uz: "Barcha muddatlar va darslar bir joyda." },
  "cal.new": { en: "New event", ru: "Новое событие", uz: "Yangi tadbir" },
  "cal.month": { en: "Month", ru: "Месяц", uz: "Oy" },
  "cal.week": { en: "Week", ru: "Неделя", uz: "Hafta" },
  "cal.day": { en: "Day", ru: "День", uz: "Kun" },
  "cal.eventAdded": { en: "Event added", ru: "Событие добавлено", uz: "Tadbir qo'shildi" },
  "cal.eventName": { en: "Event name", ru: "Название события", uz: "Tadbir nomi" },

  // Community
  "com.title": { en: "Community", ru: "Сообщество", uz: "Hamjamiyat" },
  "com.desc": { en: "Talk shop with ambitious students.", ru: "Общайтесь с амбициозными студентами.", uz: "Ambitsiyali talabalar bilan muloqot qiling." },
  "com.share": { en: "Share a win, ask a question...", ru: "Поделитесь успехом, задайте вопрос...", uz: "Yutuqni ulashing yoki savol bering..." },
  "com.post": { en: "Post", ru: "Опубликовать", uz: "Joylash" },
  "com.posted": { en: "Posted!", ru: "Опубликовано!", uz: "Joylandi!" },
  "com.trending": { en: "Trending", ru: "В тренде", uz: "Trend" },
  "com.studyGroups": { en: "Study groups", ru: "Учебные группы", uz: "O'quv guruhlari" },
  "com.justNow": { en: "just now", ru: "только что", uz: "hozirgina" },

  // Flashcards
  "fc.title": { en: "Flashcards", ru: "Карточки", uz: "Kartochkalar" },
  "fc.desc": { en: "Remember more, review less.", ru: "Запоминайте больше, повторяйте меньше.", uz: "Ko'proq eslang, kamroq takrorlang." },
  "fc.myDeck": { en: "My deck", ru: "Моя колода", uz: "Mening to'plamim" },
  "fc.createCard": { en: "Create card", ru: "Создать карту", uz: "Karta yaratish" },
  "fc.question": { en: "Question", ru: "Вопрос", uz: "Savol" },
  "fc.answer": { en: "Answer", ru: "Ответ", uz: "Javob" },
  "fc.tapFlip": { en: "tap to flip", ru: "нажмите, чтобы перевернуть", uz: "aylantirish uchun bosing" },
  "fc.card": { en: "Card", ru: "Карта", uz: "Karta" },
  "fc.of": { en: "of", ru: "из", uz: "/" },
  "fc.cardAdded": { en: "Card added", ru: "Карта добавлена", uz: "Karta qo'shildi" },
  "fc.emptyDeck": { en: "Your deck is empty — add your first card!", ru: "Колода пуста — добавьте первую карту!", uz: "To'plam bo'sh — birinchi kartani qo'shing!" },

  // Course
  "cr.playing": { en: "Now playing", ru: "Воспроизводится", uz: "Hozir ijroda" },
  "cr.resume": { en: "Resume", ru: "Продолжить", uz: "Davom" },
} as const satisfies Dict;

export type DictKey = keyof typeof dict;

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: DictKey) => string }>({
  lang: "en", setLang: () => {}, t: (k) => (dict as Dict)[k]?.en ?? String(k),
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang") as Lang | null;
      if (saved === "en" || saved === "ru" || saved === "uz") setLangState(saved);
    } catch {}
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch {}
  };
  const t = (k: DictKey) => (dict as Dict)[k]?.[lang] ?? (dict as Dict)[k]?.en ?? String(k);
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
