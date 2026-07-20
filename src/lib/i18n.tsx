import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ru" | "uz";

type Dict = Record<string, { en: string; ru: string; uz: string }>;

export const dict: Dict = {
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
};

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: keyof typeof dict) => string }>({
  lang: "en", setLang: () => {}, t: (k) => dict[k]?.en ?? String(k),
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
  const t = (k: keyof typeof dict) => dict[k]?.[lang] ?? dict[k]?.en ?? String(k);
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
