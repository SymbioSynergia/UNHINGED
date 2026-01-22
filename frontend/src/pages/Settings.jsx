import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "../components/ui/button";
import { Flame, User, Bell, Shield, Globe, Trash2, LogOut, Loader2, Sparkles, Moon, Sun, Settings as SettingsIcon, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { API } from "../App";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "../components/LanguageSwitcher";

const Settings = ({ user, token, logout }) => {
  const navigate = useNavigate();
  const { t, language, setLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState("account");
  const [loading, setLoading] = useState(false);
  const [roast, setRoast] = useState(null);
  const [roastLoading, setRoastLoading] = useState(false);

  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  const tabs = [
    { id: "account", label: t("settings.account"), icon: User },
    { id: "notifications", label: t("settings.notifications"), icon: Bell },
    { id: "privacy", label: t("settings.privacy"), icon: Shield },
    { id: "language", label: t("settings.language"), icon: Globe },
    { id: "danger", label: t("settings.danger-zone"), icon: Trash2 }
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
    toast.success("Logged out successfully");
  };

  const handleDeleteAccount = async () => {
    if (!confirm("Are you sure? This action is irreversible. All your data will be permanently deleted.")) return;
    
    setLoading(true);
    try {
      await axios.delete(`${API}/auth/me`, { headers });
      logout();
      navigate("/");
      toast.success("Account deleted successfully");
    } catch (error) {
      toast.error("Failed to delete account");
    } finally {
      setLoading(false);
    }
  };

  const generateRoast = async () => {
    setRoastLoading(true);
    try {
      const response = await axios.post(`${API}/ai/roast`, {}, { headers });
      setRoast(response.data.roast);
      toast.success("Ouch! Here's your roast 🔥");
    } catch (error) {
      toast.error("AI couldn't find enough flaws to roast you (just kidding, it probably just crashed)");
    } finally {
      setRoastLoading(false);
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
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="text-white hover:bg-white/20"
            data-testid="logout-btn"
          >
            <LogOut className="w-5 h-5 mr-2" />
            {t("auth.logout")}
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          {t("settings.title")}
        </h1>

        <div className="grid md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <nav className="space-y-1 bg-white rounded-2xl shadow-lg p-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 font-medium"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                  data-testid={`tab-${tab.id}`}
                >
                  <tab.icon className="h-5 w-5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="md:col-span-3 bg-white rounded-2xl shadow-lg p-8">
            {/* Account Tab */}
            {activeTab === "account" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {t("settings.account")}
                  </h2>
                  <p className="text-gray-600 font-mono text-sm">
                    Manage your account settings
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={user?.email || ""}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      value={user?.name || ""}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 font-mono"
                    />
                  </div>

                  <Button
                    onClick={() => navigate("/profile-setup")}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6"
                    data-testid="edit-profile-btn"
                  >
                    {t("profile.edit")}
                  </Button>
                </div>

                {/* Roast Me Section */}
                <div className="pt-6 border-t">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-5 w-5 text-orange-500" />
                    <h3 className="text-lg font-bold text-gray-900">
                      {t("settings.roast-me")}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4 font-mono">
                    {t("settings.roast-subtitle")}
                  </p>
                  <Button
                    onClick={generateRoast}
                    disabled={roastLoading}
                    variant="outline"
                    className="border-orange-300 text-orange-600 hover:bg-orange-50"
                    data-testid="roast-me-btn"
                  >
                    {roastLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    ) : (
                      <Sparkles className="h-4 w-4 mr-2" />
                    )}
                    Generate Roast 🔥
                  </Button>
                  
                  {roast && (
                    <div className="mt-4 p-4 bg-orange-50 rounded-lg border border-orange-200">
                      <p className="text-orange-800 font-mono text-sm">{roast}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {t("settings.notifications")}
                </h2>

                <div className="space-y-4">
                  {[
                    { id: "matches", label: "New Matches", enabled: true },
                    { id: "messages", label: "New Messages", enabled: true },
                    { id: "likes", label: "New Likes", enabled: false },
                    { id: "email", label: "Email Notifications", enabled: true }
                  ].map((notif) => (
                    <div
                      key={notif.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <span className="font-medium text-gray-900">{notif.label}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked={notif.enabled}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Privacy Tab */}
            {activeTab === "privacy" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {t("settings.privacy")}
                </h2>

                <div className="space-y-4">
                  {[
                    { id: "distance", label: "Show My Distance", enabled: true },
                    { id: "activity", label: "Show Activity Status", enabled: false },
                    { id: "read-receipts", label: "Read Receipts", enabled: true }
                  ].map((privacy) => (
                    <div
                      key={privacy.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <span className="font-medium text-gray-900">{privacy.label}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked={privacy.enabled}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                      </label>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-4 bg-purple-50 rounded-lg">
                  <h3 className="font-bold text-purple-900 mb-2">Data Export</h3>
                  <p className="text-sm text-purple-700 mb-4 font-mono">
                    Download all your data in JSON format
                  </p>
                  <Button
                    variant="outline"
                    className="border-purple-300 text-purple-600 hover:bg-purple-100"
                  >
                    Export My Data
                  </Button>
                </div>
              </div>
            )}

            {/* Language Tab */}
            {activeTab === "language" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {t("settings.language")}
                </h2>

                <div className="space-y-3">
                  <button
                    onClick={() => setLanguage("fr")}
                    className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-colors ${
                      language === "fr"
                        ? "border-purple-500 bg-purple-50"
                        : "border-gray-200 hover:border-purple-300"
                    }`}
                    data-testid="lang-fr"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🇫🇷</span>
                      <span className="font-medium">Français</span>
                    </div>
                    {language === "fr" && (
                      <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </button>

                  <button
                    onClick={() => setLanguage("en")}
                    className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-colors ${
                      language === "en"
                        ? "border-purple-500 bg-purple-50"
                        : "border-gray-200 hover:border-purple-300"
                    }`}
                    data-testid="lang-en"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🇬🇧</span>
                      <span className="font-medium">English</span>
                    </div>
                    {language === "en" && (
                      <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Danger Zone Tab */}
            {activeTab === "danger" && (
              <div>
                <h2 className="text-2xl font-bold text-red-600 mb-6">
                  {t("settings.danger-zone")}
                </h2>

                <div className="space-y-6">
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <h3 className="font-bold text-yellow-800 mb-2">
                      {t("settings.disable-account")}
                    </h3>
                    <p className="text-sm text-yellow-700 mb-4 font-mono">
                      Temporarily hide your profile. You can reactivate anytime.
                    </p>
                    <Button
                      variant="outline"
                      className="border-yellow-300 text-yellow-700 hover:bg-yellow-100"
                    >
                      Disable Account
                    </Button>
                  </div>

                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <h3 className="font-bold text-red-800 mb-2">
                      {t("settings.delete-account")}
                    </h3>
                    <p className="text-sm text-red-700 mb-4 font-mono">
                      Permanently delete your account and all data. This cannot be undone.
                    </p>
                    <Button
                      onClick={handleDeleteAccount}
                      disabled={loading}
                      className="bg-red-600 text-white hover:bg-red-700"
                      data-testid="delete-account-btn"
                    >
                      {loading ? (
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      ) : (
                        <Trash2 className="h-4 w-4 mr-2" />
                      )}
                      {t("settings.delete-account")}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
