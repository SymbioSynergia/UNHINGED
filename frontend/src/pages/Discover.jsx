import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";
import { Flame, X, Heart, Flag, MapPin, Sparkles, MessageCircle, Loader2, RefreshCw, Users, Settings, Zap } from "lucide-react";
import { toast } from "sonner";
import { API } from "../App";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "../components/LanguageSwitcher";

const Discover = ({ user, token }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [profiles, setProfiles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [swiping, setSwiping] = useState(false);
  const [matchModal, setMatchModal] = useState(null);
  const [compatibilityLoading, setCompatibilityLoading] = useState(false);
  const [compatibility, setCompatibility] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/discover`, { headers });
      setProfiles(response.data);
      setCurrentIndex(0);
    } catch (error) {
      toast.error("Failed to load profiles");
    } finally {
      setLoading(false);
    }
  };

  const handleSwipe = async (action) => {
    if (swiping || currentIndex >= profiles.length) return;
    
    const targetUser = profiles[currentIndex];
    setSwiping(true);

    try {
      const response = await axios.post(
        `${API}/swipe`,
        { target_user_id: targetUser.user_id, action },
        { headers }
      );

      if (response.data.match_created) {
        setMatchModal(response.data.match);
        toast.success(t('discovery.its-match'));
      }

      setCurrentIndex(prev => prev + 1);
      setCompatibility(null);
      setShowExplanation(false);
    } catch (error) {
      toast.error("Swipe failed. The universe intervened.");
    } finally {
      setSwiping(false);
    }
  };

  const analyzeCompatibility = async (targetUserId) => {
    setCompatibilityLoading(true);
    try {
      const response = await axios.post(
        `${API}/ai/analyze-compatibility/${targetUserId}`,
        {},
        { headers }
      );
      setCompatibility(response.data.analysis);
      setShowExplanation(true);
    } catch (error) {
      toast.error("AI is also confused by this chaos");
    } finally {
      setCompatibilityLoading(false);
    }
  };

  const currentProfile = profiles[currentIndex];

  return (
    <div className="min-h-screen bg-gray-50">
      <LanguageSwitcher />
      
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/discover")}>
            <Flame className="w-7 h-7 text-white" />
            <span className="text-xl font-bold text-white">UNHINGED</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/matches")}
              className="text-white hover:bg-white/20 relative"
              data-testid="nav-matches-btn"
            >
              <Heart className="w-6 h-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/settings")}
              className="text-white hover:bg-white/20"
              data-testid="nav-settings-btn"
            >
              <Settings className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-lg mx-auto px-4 py-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-[60vh]">
            <Loader2 className="w-12 h-12 text-purple-600 animate-spin mb-4" />
            <p className="text-gray-600 font-mono">{t('common.loading')}</p>
          </div>
        ) : profiles.length === 0 || currentIndex >= profiles.length ? (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <Flag className="w-20 h-20 text-purple-300 mb-4" />
            <h2 className="text-2xl font-bold mb-2 text-gray-900">{t('discovery.no-profiles')}</h2>
            <p className="text-gray-600 font-mono mb-6">
              {t('discovery.check-later')}
            </p>
            <Button
              onClick={fetchProfiles}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold"
              data-testid="refresh-profiles-btn"
            >
              <RefreshCw className="w-5 h-5 mr-2" />
              {t('discovery.refresh')}
            </Button>
          </div>
        ) : currentProfile && (
          <>
            {/* Profile Card */}
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden" data-testid="profile-card">
              {/* Photo */}
              <div className="relative h-96">
                {currentProfile.photos && currentProfile.photos.length > 0 ? (
                  <img
                    src={currentProfile.photos[0]}
                    alt={currentProfile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-purple-200 to-pink-200 flex items-center justify-center">
                    <Flag className="w-20 h-20 text-purple-400" />
                  </div>
                )}
                
                {/* Compatibility Badge */}
                {typeof currentProfile.match_score === "number" && (
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full">
                    <span className="font-bold text-purple-600">
                      {currentProfile.match_score >= 8 ? "🔥 High" : currentProfile.match_score >= 4 ? "✨ Medium" : "👀 Low"} {t('discovery.match')}
                    </span>
                  </div>
                )}

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                
                {/* Name & Age */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h2 className="text-3xl font-bold text-white">
                    {currentProfile.name}, {currentProfile.age}
                  </h2>
                  {currentProfile.location && (
                    <p className="text-white/80 font-mono text-sm flex items-center gap-1 mt-1">
                      <MapPin className="w-4 h-4" />
                      {currentProfile.location}
                    </p>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Bio */}
                {currentProfile.bio && (
                  <p className="text-gray-700 font-mono text-sm mb-4">{currentProfile.bio}</p>
                )}

                {/* Red Flags */}
                {currentProfile.red_flags && currentProfile.red_flags.length > 0 && (
                  <div className="mb-4">
                    <h3 className="font-semibold text-red-600 mb-2 flex items-center gap-1">
                      <Flag className="w-4 h-4" />
                      {t('profile.red-flags')}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {currentProfile.red_flags.slice(0, 5).map((flag, i) => (
                        <span
                          key={i}
                          className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-mono"
                        >
                          {flag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Negative Qualities */}
                {currentProfile.negative_qualities && currentProfile.negative_qualities.length > 0 && (
                  <div className="mb-4">
                    <h3 className="font-semibold text-orange-600 mb-2">
                      {t('profile.bad-habits')}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {currentProfile.negative_qualities.slice(0, 4).map((q, i) => (
                        <span
                          key={i}
                          className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-mono"
                        >
                          {q}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Prompts */}
                {currentProfile.prompts && currentProfile.prompts.length > 0 && (
                  <div className="border-t pt-4">
                    {currentProfile.prompts.slice(0, 2).map((prompt, i) => (
                      <div key={i} className="mb-3">
                        <p className="text-purple-600 font-mono text-xs mb-1">{prompt.question}</p>
                        <p className="text-gray-800 font-mono text-sm">{prompt.answer}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* AI Compatibility Button */}
                <button
                  onClick={() => analyzeCompatibility(currentProfile.user_id)}
                  disabled={compatibilityLoading}
                  className="w-full mt-4 text-purple-600 font-semibold text-sm flex items-center justify-center gap-2 py-2 border border-purple-200 rounded-full hover:bg-purple-50 transition-colors"
                  data-testid="analyze-compatibility-btn"
                >
                  {compatibilityLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  {showExplanation ? t('discovery.hide-why') : t('discovery.show-why')}
                </button>

                {/* Compatibility Result */}
                {showExplanation && compatibility && (
                  <div className="mt-4 p-4 bg-purple-50 rounded-lg">
                    <p className="text-sm text-gray-700 font-mono">{compatibility}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center items-center gap-6 mt-8">
              <button
                onClick={() => handleSwipe("pass")}
                disabled={swiping}
                className="bg-gray-100 hover:bg-gray-200 w-16 h-16 rounded-full flex items-center justify-center transition shadow-lg"
                data-testid="pass-btn"
                title={t('discovery.pass')}
              >
                <X className="w-8 h-8 text-gray-600" />
              </button>
              
              <button
                onClick={() => handleSwipe("like")}
                disabled={swiping}
                className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 w-20 h-20 rounded-full flex items-center justify-center transition shadow-xl"
                data-testid="like-btn"
                title={t('discovery.like')}
              >
                <Heart className="w-10 h-10 text-white" fill="white" />
              </button>
              
              <button
                onClick={() => handleSwipe("like")}
                disabled={swiping}
                className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 w-16 h-16 rounded-full flex items-center justify-center transition shadow-lg"
                data-testid="chaos-like-btn"
                title={t('discovery.chaos-like')}
              >
                <Zap className="w-8 h-8 text-white" fill="white" />
              </button>
            </div>

            {/* Counter */}
            <p className="text-center text-gray-500 font-mono text-sm mt-4">
              {currentIndex + 1} / {profiles.length} {t('discovery.disasters-viewed')}
            </p>
          </>
        )}
      </div>

      {/* Match Modal */}
      <Dialog open={!!matchModal} onOpenChange={() => setMatchModal(null)}>
        <DialogContent className="bg-gradient-to-br from-purple-600 to-pink-600 border-0 text-white max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">{t('discovery.its-match')}</div>
              <p className="text-white/80 font-mono text-sm">Two beautifully flawed people who get each other.</p>
            </DialogTitle>
          </DialogHeader>
          
          {matchModal && (
            <div className="text-center py-4">
              <div className="flex justify-center items-center gap-4 mb-6">
                <div className="w-24 h-24 rounded-full border-4 border-white overflow-hidden">
                  <img
                    src={user?.picture || "https://via.placeholder.com/100"}
                    alt="You"
                    className="w-full h-full object-cover"
                  />
                </div>
                <Heart className="w-10 h-10 text-white animate-pulse" fill="white" />
                <div className="w-24 h-24 rounded-full border-4 border-white overflow-hidden">
                  <img
                    src={matchModal.matched_user?.photos?.[0] || matchModal.matched_user?.picture || "https://via.placeholder.com/100"}
                    alt={matchModal.matched_user?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <p className="font-mono text-lg mb-6">
                You and <span className="font-bold">{matchModal.matched_user?.name}</span> have matched!
              </p>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setMatchModal(null)}
                  className="flex-1 bg-white/20 border-white/30 text-white hover:bg-white/30 rounded-full"
                >
                  KEEP SWIPING
                </Button>
                <Button
                  onClick={() => {
                    setMatchModal(null);
                    navigate(`/chat/${matchModal.match_id}`);
                  }}
                  className="flex-1 bg-white text-purple-600 hover:bg-gray-100 rounded-full font-semibold"
                  data-testid="send-message-btn"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {t('matches.send-message')}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Discover;
