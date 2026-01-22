import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Flame, Send, ArrowLeft, MoreVertical, Heart, Loader2, Sparkles, Flag, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { API } from "../App";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "../components/LanguageSwitcher";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";

const Chat = ({ user, token }) => {
  const { matchId } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [match, setMatch] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [generatingIcebreaker, setGeneratingIcebreaker] = useState(false);
  const messagesEndRef = useRef(null);

  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  useEffect(() => {
    fetchMatchAndMessages();
    const interval = setInterval(fetchMessages, 3000); // Poll every 3 seconds
    return () => clearInterval(interval);
  }, [matchId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchMatchAndMessages = async () => {
    setLoading(true);
    try {
      const [matchRes, messagesRes] = await Promise.all([
        axios.get(`${API}/matches/${matchId}`, { headers }),
        axios.get(`${API}/matches/${matchId}/messages`, { headers })
      ]);
      setMatch(matchRes.data);
      setMessages(messagesRes.data);
    } catch (error) {
      toast.error("Failed to load chat");
      navigate("/matches");
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async () => {
    try {
      const response = await axios.get(`${API}/matches/${matchId}/messages`, { headers });
      setMessages(response.data);
    } catch (error) {
      // Silent fail for polling
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!messageText.trim() || sending) return;

    setSending(true);
    try {
      await axios.post(
        `${API}/matches/${matchId}/messages`,
        { content: messageText },
        { headers }
      );
      setMessageText("");
      fetchMessages();
    } catch (error) {
      toast.error("Failed to send message");
    } finally {
      setSending(false);
    }
  };

  const generateIcebreaker = async () => {
    setGeneratingIcebreaker(true);
    try {
      const response = await axios.post(
        `${API}/ai/icebreaker/${matchId}`,
        {},
        { headers }
      );
      setMessageText(response.data.icebreaker);
      toast.success("AI icebreaker generated!");
    } catch (error) {
      toast.error("AI is also nervous about this");
    } finally {
      setGeneratingIcebreaker(false);
    }
  };

  const handleReport = async () => {
    if (!confirm("Report this user for inappropriate behavior?")) return;
    try {
      await axios.post(
        `${API}/report`,
        { reported_user_id: match?.matched_user?.user_id, reason: "inappropriate_behavior" },
        { headers }
      );
      toast.success("User reported. Our team will review.");
    } catch (error) {
      toast.error("Failed to report user");
    }
  };

  const handleBlock = async () => {
    if (!confirm("Block this user? They won't be able to contact you anymore.")) return;
    try {
      await axios.post(
        `${API}/block`,
        { blocked_user_id: match?.matched_user?.user_id },
        { headers }
      );
      toast.success("User blocked");
      navigate("/matches");
    } catch (error) {
      toast.error("Failed to block user");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-purple-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <LanguageSwitcher />

      {/* Chat Header */}
      <div className="sticky top-0 z-40 bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/matches")}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors text-white"
              data-testid="back-btn"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
                <img
                  src={match?.matched_user?.photos?.[0] || match?.matched_user?.picture || "https://via.placeholder.com/50"}
                  alt={match?.matched_user?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-bold text-white">
                  {match?.matched_user?.name}, {match?.matched_user?.age || "?"}
                </h2>
                <p className="text-xs text-white/70 font-mono">
                  {t('messages.chaotic-match')}
                </p>
              </div>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-2 hover:bg-white/20 rounded-lg transition-colors text-white">
                <MoreVertical className="h-5 w-5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={handleReport} className="text-orange-600">
                <Flag className="h-4 w-4 mr-2" />
                Report User
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleBlock} className="text-red-600">
                <AlertTriangle className="h-4 w-4 mr-2" />
                Block User
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-purple-50 to-white">
        {messages.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="h-16 w-16 text-purple-300 mx-auto mb-4" />
            <p className="text-gray-500 font-mono">
              {t('messages.no-messages')}
            </p>
            <p className="text-gray-400 text-sm mt-2 font-mono">
              {t('messages.say-hi')}
            </p>
          </div>
        ) : (
          messages.map((message) => {
            const isOwn = message.sender_id === user?.id || message.sender_id === user?.user_id;
            return (
              <div
                key={message.message_id || message._id}
                className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                    isOwn
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                      : "bg-white text-gray-900 shadow-md"
                  }`}
                >
                  <p className="font-mono text-sm">{message.content}</p>
                  <p
                    className={`text-xs mt-1 ${
                      isOwn ? "text-white/70" : "text-gray-500"
                    }`}
                  >
                    {new Date(message.created_at).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t bg-white p-4 sticky bottom-0">
        <form onSubmit={handleSend} className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={generateIcebreaker}
            disabled={generatingIcebreaker}
            className="px-3 border-purple-300 text-purple-600 hover:bg-purple-50"
            title={t('messages.ai-icebreaker')}
            data-testid="icebreaker-btn"
          >
            {generatingIcebreaker ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Sparkles className="h-5 w-5" />
            )}
          </Button>
          
          <Input
            type="text"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder={t('messages.type-message')}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-transparent font-mono"
            data-testid="message-input"
          />
          
          <Button
            type="submit"
            disabled={!messageText.trim() || sending}
            className="px-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:from-purple-700 hover:to-pink-700 disabled:opacity-50"
            data-testid="send-btn"
          >
            {sending ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Send className="h-5 w-5" />
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
