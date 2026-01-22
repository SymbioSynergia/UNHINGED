import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Flame, Heart, Zap, Flag, Frown, Camera, Shield } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "../components/LanguageSwitcher";

const Landing = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const features = [
    {
      icon: <Zap className="w-10 h-10" />,
      title: t('feature1-title'),
      description: t('feature1-desc'),
      gradient: "from-purple-50 to-pink-50",
      iconColor: "text-purple-600"
    },
    {
      icon: <Flag className="w-10 h-10" />,
      title: t('feature2-title'),
      description: t('feature2-desc'),
      gradient: "from-red-50 to-orange-50",
      iconColor: "text-red-600"
    },
    {
      icon: <Frown className="w-10 h-10" />,
      title: t('feature3-title'),
      description: t('feature3-desc'),
      gradient: "from-orange-50 to-yellow-50",
      iconColor: "text-orange-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500">
      <LanguageSwitcher />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <Flame className="h-20 w-20 text-white mx-auto mb-6 animate-pulse" />
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">
              Unhinged
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto font-mono">
              {t('tagline')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate("/register")}
                className="px-8 py-4 bg-white text-purple-600 rounded-full font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-2xl h-auto"
                data-testid="cta-enter-chaos-btn"
              >
                {t('cta-start')}
              </Button>
              <Button
                onClick={() => navigate("/login")}
                variant="outline"
                className="px-8 py-4 bg-purple-700 text-white border-0 rounded-full font-bold text-lg hover:bg-purple-800 transition-all transform hover:scale-105 h-auto"
                data-testid="cta-make-mistake-btn"
              >
                {t('cta-login')}
              </Button>
            </div>

            <p className="mt-6 text-white/80 text-sm font-mono">
              ✨ {t('header-subtitle')}
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            {t('features-title')}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${feature.gradient} p-8 rounded-2xl transform hover:scale-105 transition-all shadow-lg`}
                data-testid={`feature-card-${index}`}
              >
                <div className={`${feature.iconColor} mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 font-mono text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Red Flags Preview */}
      <section className="py-20 bg-gradient-to-r from-purple-100 to-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-gray-900">
            {t('profile.red-flags')}
          </h2>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Je réponds 3 jours plus tard",
              "Mon ex est mon meilleur ami",
              "Matelas par terre",
              "J'ai jamais vu The Office",
              "Je double-texte... beaucoup",
              "47 livres non lus",
              "Je crois à l'astrologie",
              "Reply guy sur Twitter"
            ].map((flag, i) => (
              <div
                key={i}
                className="bg-red-100 border border-red-300 px-4 py-2 text-red-800 text-sm font-mono rounded-full cursor-default hover:bg-red-200 transition-colors"
              >
                🚩 {flag}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            {t('final-title')}
          </h2>
          <p className="text-xl text-white/90 mb-8 font-mono">
            {t('final-subtitle')}
          </p>
          <Button
            onClick={() => navigate("/register")}
            className="px-8 py-4 bg-white text-purple-600 rounded-full font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-2xl h-auto"
            data-testid="bottom-cta-btn"
          >
            {t('final-cta')}
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Flame className="w-6 h-6 text-purple-500" />
            <span className="font-bold text-white text-xl">UNHINGED</span>
          </div>
          <p className="text-gray-400 font-mono text-sm">
            {t('footer-text')}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
