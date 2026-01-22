// Language Context with French/English support
import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext(undefined);

// Translations dictionary
export const translations = {
  // Landing
  'tagline': { fr: 'La dating app où tes red flags sont des features, pas des bugs', en: 'The dating app where your red flags are features, not bugs' },
  'header-subtitle': { fr: 'Des milliers de belles catastrophes qui t\'attendent', en: 'Thousands of beautiful disasters waiting for you' },
  'cta-start': { fr: 'Commencer ta disaster arc', en: 'Start your disaster arc' },
  'cta-login': { fr: 'J\'ai déjà un compte', en: 'I already have an account' },
  'features-title': { fr: 'Comment ça marche', en: 'How it works' },
  'feature1-title': { fr: 'Chaos Matching', en: 'Chaos Matching' },
  'feature1-desc': { fr: 'Notre algorithme trouve des gens dont les défauts complètent les tiens', en: 'Our algorithm finds people whose flaws complement yours' },
  'feature2-title': { fr: 'Affiche tes drapeaux', en: 'Flaunt your flags' },
  'feature2-desc': { fr: 'Enfin un endroit où tes red flags sont ta meilleure feature', en: 'Finally a place where your red flags are your best feature' },
  'feature3-title': { fr: 'Photos pourries only', en: 'Bad photos only' },
  'feature3-desc': { fr: 'Double menton? Floue? Parfait. Ta pire photo devient ta photo de profil', en: 'Double chin? Blurry? Perfect. Your worst photo is your profile pic' },
  'final-title': { fr: 'Prêt pour des gens qui t\'aiment à ton pire?', en: 'Ready for people who like you at your worst?' },
  'final-subtitle': { fr: 'Rejoins d\'autres humains glorieusement imparfaits', en: 'Join other gloriously flawed humans' },
  'final-cta': { fr: 'Revendique ton ère chaotique', en: 'Claim your chaotic era' },
  'footer-text': { fr: '© 2024 Unhinged. Tout le chaos réservé.', en: '© 2024 Unhinged. All chaos reserved.' },
  
  // Auth
  'auth.login': { fr: 'Connexion', en: 'Login' },
  'auth.register': { fr: 'Inscription', en: 'Sign up' },
  'auth.logout': { fr: 'Déconnexion', en: 'Logout' },
  'auth.email': { fr: 'Email', en: 'Email' },
  'auth.password': { fr: 'Mot de passe', en: 'Password' },
  'auth.confirm-password': { fr: 'Confirmer le mot de passe', en: 'Confirm password' },
  'auth.name': { fr: 'Nom', en: 'Name' },
  'auth.forgot-password': { fr: 'Mot de passe oublié ?', en: 'Forgot password?' },
  'auth.no-account': { fr: 'Pas de compte ?', en: 'No account?' },
  'auth.have-account': { fr: 'Déjà un compte ?', en: 'Already have an account?' },
  'auth.create-account': { fr: 'Créer un compte', en: 'Create account' },
  'auth.welcome-back': { fr: 'Content de te revoir', en: 'Welcome back' },
  'auth.login-subtitle': { fr: 'Connecte-toi pour reprendre le chaos où tu l\'as laissé', en: 'Log in to pick up where the chaos left off' },
  'auth.register-subtitle': { fr: 'Quelques détails pour qu\'on sache qui se cache derrière les red flags', en: 'A few basics so we know who\'s behind the red flags' },
  
  // Navigation
  'nav.discover': { fr: 'Découvrir', en: 'Discover' },
  'nav.matches': { fr: 'Matchs', en: 'Matches' },
  'nav.messages': { fr: 'Messages', en: 'Messages' },
  'nav.profile': { fr: 'Profil', en: 'Profile' },
  'nav.settings': { fr: 'Paramètres', en: 'Settings' },
  
  // Discovery
  'discovery.title': { fr: 'Découverte', en: 'Discovery' },
  'discovery.no-profiles': { fr: 'T\'as tout vu !', en: 'You\'re all caught up!' },
  'discovery.check-later': { fr: 'T\'as vu tout le monde. Reviens plus tard pour plus de beaux désastres.', en: 'You\'ve seen everyone. Check back later for more beautiful disasters.' },
  'discovery.match': { fr: 'Match', en: 'Match' },
  'discovery.like': { fr: 'J\'aime', en: 'Like' },
  'discovery.pass': { fr: 'Passer', en: 'Pass' },
  'discovery.chaos-like': { fr: 'Chaos Like', en: 'Chaos Like' },
  'discovery.show-why': { fr: 'Pourquoi vous matchez', en: 'Why you match' },
  'discovery.hide-why': { fr: 'Masquer', en: 'Hide' },
  'discovery.its-match': { fr: 'C\'est un match ! 🎉', en: 'It\'s a match! 🎉' },
  'discovery.disasters-viewed': { fr: 'désastres vus', en: 'disasters viewed' },
  'discovery.refresh': { fr: 'Actualiser', en: 'Refresh' },
  'discovery.chaos-compatibility': { fr: 'Compatibilité chaos', en: 'Chaos compatibility' },
  
  // Profile
  'profile.red-flags': { fr: '🚩 Red Flags', en: '🚩 Red Flags' },
  'profile.bad-habits': { fr: '😬 Mauvaises habitudes', en: '😬 Bad Habits' },
  'profile.negative-qualities': { fr: '💀 Qualités négatives', en: '💀 Negative Qualities' },
  'profile.vices': { fr: '🎭 Vices', en: '🎭 Vices' },
  'profile.bio': { fr: 'Bio', en: 'Bio' },
  'profile.edit': { fr: 'Modifier le profil', en: 'Edit Profile' },
  'profile.save': { fr: 'Enregistrer', en: 'Save' },
  'profile.cancel': { fr: 'Annuler', en: 'Cancel' },
  'profile.photos': { fr: 'Photos', en: 'Photos' },
  'profile.add-photo': { fr: 'Ajouter une photo', en: 'Add photo' },
  'profile.looking-for': { fr: 'Je cherche', en: 'Looking for' },
  
  // Profile Setup / Onboarding
  'onboarding.step': { fr: 'Étape', en: 'Step' },
  'onboarding.basics': { fr: 'Les bases', en: 'The basics' },
  'onboarding.basics-subtitle': { fr: 'Quelques détails pour trouver des gens qui peuvent gérer ton pire', en: 'A few details to find people who can handle your worst' },
  'onboarding.red-flags-title': { fr: 'Tes Red Flags', en: 'Your Red Flags' },
  'onboarding.red-flags-subtitle': { fr: 'Sélectionne tout ce qui s\'applique. On ne juge pas. Ok si, on juge.', en: 'Select all that apply. We\'re not judging. Okay, we are.' },
  'onboarding.photos-title': { fr: 'Tes pires photos', en: 'Your worst photos' },
  'onboarding.photos-subtitle': { fr: 'Mauvais éclairage? Double menton? Parfait. Montre-nous ton vrai toi.', en: 'Bad lighting? Double chin? Perfect. Show us your real self.' },
  'onboarding.prompts-title': { fr: 'Prompts Chaos', en: 'Chaos Prompts' },
  'onboarding.prompts-subtitle': { fr: 'Réponds à au moins 2. Sois unhinged.', en: 'Answer at least 2. Be unhinged about it.' },
  'onboarding.next': { fr: 'Suivant', en: 'Next' },
  'onboarding.back': { fr: 'Retour', en: 'Back' },
  'onboarding.finish': { fr: 'Déchaîner le chaos', en: 'Unleash chaos' },
  
  // Matches
  'matches.title': { fr: 'Mes Matchs', en: 'My Matches' },
  'matches.no-matches': { fr: 'Pas encore de matchs', en: 'No matches yet' },
  'matches.start-swiping': { fr: 'Commence à swiper pour trouver des gens qui peuvent gérer tes red flags', en: 'Keep swiping to find people who can handle your red flags' },
  'matches.chat': { fr: 'Discuter', en: 'Chat' },
  'matches.unmatch': { fr: 'Supprimer le match', en: 'Unmatch' },
  'matches.find-matches': { fr: 'Trouver des matchs', en: 'Find matches' },
  'matches.send-message': { fr: 'Envoyer un message', en: 'Send message' },
  
  // Messages / Chat
  'messages.title': { fr: 'Messages', en: 'Messages' },
  'messages.type-message': { fr: 'Tape quelque chose d\'unhinged...', en: 'Type something unhinged...' },
  'messages.send': { fr: 'Envoyer', en: 'Send' },
  'messages.no-messages': { fr: 'Aucun message', en: 'No messages' },
  'messages.say-hi': { fr: 'Dis bonjour !', en: 'Say hi!' },
  'messages.ai-icebreaker': { fr: 'AI Icebreaker', en: 'AI Icebreaker' },
  'messages.chaotic-match': { fr: 'Match chaotique', en: 'Chaotic match' },
  
  // Settings
  'settings.title': { fr: 'Paramètres', en: 'Settings' },
  'settings.preferences': { fr: 'Préférences', en: 'Preferences' },
  'settings.privacy': { fr: 'Confidentialité', en: 'Privacy' },
  'settings.notifications': { fr: 'Notifications', en: 'Notifications' },
  'settings.account': { fr: 'Compte', en: 'Account' },
  'settings.language': { fr: 'Langue', en: 'Language' },
  'settings.delete-account': { fr: 'Supprimer le compte', en: 'Delete Account' },
  'settings.disable-account': { fr: 'Désactiver le compte', en: 'Disable Account' },
  'settings.danger-zone': { fr: 'Zone dangereuse', en: 'Danger zone' },
  'settings.roast-me': { fr: 'Roast-moi', en: 'Roast me' },
  'settings.roast-subtitle': { fr: 'Laisse notre AI générer un roast personnalisé basé sur tes red flags', en: 'Let our AI generate a personalized roast based on your red flags' },
  
  // Common
  'common.loading': { fr: 'Chargement...', en: 'Loading...' },
  'common.error': { fr: 'Erreur', en: 'Error' },
  'common.success': { fr: 'Succès', en: 'Success' },
  'common.confirm': { fr: 'Confirmer', en: 'Confirm' },
  'common.yes': { fr: 'Oui', en: 'Yes' },
  'common.no': { fr: 'Non', en: 'No' },
  'common.back': { fr: 'Retour', en: 'Back' },
  'common.next': { fr: 'Suivant', en: 'Next' },
  'common.skip': { fr: 'Passer', en: 'Skip' },
  'common.done': { fr: 'Terminé', en: 'Done' },
  'common.save-changes': { fr: 'Enregistrer les modifications', en: 'Save changes' },
};

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    const saved = localStorage.getItem('language');
    if (saved) return saved;
    const browserLang = navigator.language.toLowerCase();
    return browserLang.startsWith('fr') ? 'fr' : 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang) => {
    setLanguageState(lang);
  };

  const t = (key) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
