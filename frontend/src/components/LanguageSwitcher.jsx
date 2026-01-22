// Language Switcher Component
import { useLanguage } from '../contexts/LanguageContext';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed bottom-4 left-4 z-50 bg-white rounded-full shadow-lg p-1 flex gap-1" data-testid="language-switcher">
      <button
        onClick={() => setLanguage('fr')}
        data-testid="lang-fr-btn"
        className={`
          px-3 py-1.5 rounded-full font-semibold text-sm transition-all
          ${language === 'fr' 
            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
            : 'text-gray-600 hover:bg-gray-100'
          }
        `}
      >
        🇫🇷 FR
      </button>
      <button
        onClick={() => setLanguage('en')}
        data-testid="lang-en-btn"
        className={`
          px-3 py-1.5 rounded-full font-semibold text-sm transition-all
          ${language === 'en' 
            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
            : 'text-gray-600 hover:bg-gray-100'
          }
        `}
      >
        🇬🇧 EN
      </button>
    </div>
  );
}

export default LanguageSwitcher;
