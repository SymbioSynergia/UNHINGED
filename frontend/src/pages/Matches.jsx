import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Button } from "../components/ui/button";
import { Flame, Heart, MessageCircle, Trash2, Users, Settings, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { API } from "../App";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "../components/LanguageSwitcher";

const Matches = ({ token }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/matches`, { headers });
      setMatches(response.data);
    } catch (error) {
      toast.error("Failed to load matches");
    } finally {
      setLoading(false);
    }
  };

  const handleUnmatch = async (matchId) => {
    if (!confirm(t('matches.unmatch') + "?")) return;
    
    try {
      await axios.delete(`${API}/matches/${matchId}`, { headers });
      setMatches(matches.filter(m => m.match_id !== matchId));
      toast.success("Match removed");
    } catch (error) {
      toast.error("Failed to unmatch");
    }
  };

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
              onClick={() => navigate("/discover")}
              className="text-white hover:bg-white/20"
              data-testid="nav-discover-btn"
            >
              <Users className="w-6 h-6" />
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
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {t('matches.title')}
          </h1>
          {matches.length > 0 && (
            <p className="text-gray-600 mt-2 font-mono">
              {matches.length} {matches.length === 1 ? 'match' : 'matches'}
            </p>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-12 h-12 text-purple-600 animate-spin" />
          </div>
        ) : matches.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="h-24 w-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('matches.no-matches')}
            </h2>
            <p className="text-gray-600 font-mono mb-8">
              {t('matches.start-swiping')}
            </p>
            <Link
              to="/discover"
              className="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:from-purple-700 hover:to-pink-700 font-semibold"
              data-testid="find-matches-btn"
            >
              {t('matches.find-matches')}
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((match) => (
              <div
                key={match.match_id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all"
                data-testid="match-card"
              >
                {/* Photo */}
                <div className="relative h-64">
                  <img
                    src={match.matched_user?.photos?.[0] || match.matched_user?.picture || "https://via.placeholder.com/300"}
                    alt={match.matched_user?.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Compatibility Badge */}
                  {match.compatibility_score && (
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full">
                      <span className="font-bold text-purple-600">
                        {Math.round(match.compatibility_score * 100)}%
                      </span>
                    </div>
                  )}

                  {/* Unread Badge */}
                  {match.unread_count > 0 && (
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      {match.unread_count} new
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {match.matched_user?.name}, {match.matched_user?.age || "?"}
                  </h3>

                  {/* Red Flags Preview */}
                  {match.matched_user?.red_flags && match.matched_user.red_flags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {match.matched_user.red_flags.slice(0, 2).map((flag, i) => (
                        <span key={i} className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-mono">
                          🚩 {flag}
                        </span>
                      ))}
                    </div>
                  )}

                  {match.last_message && (
                    <p className="text-sm text-gray-600 mb-4 truncate font-mono">
                      {match.last_message}
                    </p>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      onClick={() => navigate(`/chat/${match.match_id}`)}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700"
                      data-testid="chat-btn"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      {t('matches.chat')}
                    </Button>

                    <Button
                      variant="outline"
                      onClick={() => handleUnmatch(match.match_id)}
                      className="px-4 border-red-300 text-red-600 hover:bg-red-50"
                      title={t('matches.unmatch')}
                      data-testid="unmatch-btn"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Matches;
