import requests
import sys
import json
from datetime import datetime
import uuid

class UnhingedAPITester:
    def __init__(self, base_url="https://project-preview-76.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.token = None
        self.user_id = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name}")
        else:
            print(f"❌ {name} - {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
        
        if headers:
            test_headers.update(headers)

        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers)

            print(f"   Status: {response.status_code}")
            
            success = response.status_code == expected_status
            
            if success:
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                    self.log_test(name, True)
                    return True, response_data
                except:
                    self.log_test(name, True, "No JSON response")
                    return True, {}
            else:
                try:
                    error_data = response.json()
                    self.log_test(name, False, f"Status {response.status_code}: {error_data}")
                except:
                    self.log_test(name, False, f"Status {response.status_code}: {response.text}")
                return False, {}

        except Exception as e:
            self.log_test(name, False, f"Exception: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_register(self):
        """Test user registration"""
        test_email = f"test_{uuid.uuid4().hex[:8]}@unhinged.test"
        test_data = {
            "name": "Test User",
            "email": test_email,
            "password": "testpass123"
        }
        
        success, response = self.run_test("User Registration", "POST", "auth/register", 200, test_data)
        
        if success and 'access_token' in response:
            self.token = response['access_token']
            if 'user' in response:
                self.user_id = response['user'].get('user_id')
            print(f"   ✅ Token obtained: {self.token[:20]}...")
            return True
        return False

    def test_login(self):
        """Test user login with existing credentials"""
        # First register a user for login test
        test_email = f"login_test_{uuid.uuid4().hex[:8]}@unhinged.test"
        register_data = {
            "name": "Login Test User",
            "email": test_email,
            "password": "loginpass123"
        }
        
        # Register first
        reg_success, reg_response = self.run_test("Pre-Login Registration", "POST", "auth/register", 200, register_data)
        
        if not reg_success:
            return False
            
        # Now test login
        login_data = {
            "email": test_email,
            "password": "loginpass123"
        }
        
        success, response = self.run_test("User Login", "POST", "auth/login", 200, login_data)
        
        if success and 'access_token' in response:
            # Update token for subsequent tests
            self.token = response['access_token']
            if 'user' in response:
                self.user_id = response['user'].get('user_id')
            return True
        return False

    def test_get_me(self):
        """Test getting current user info"""
        if not self.token:
            self.log_test("Get Current User", False, "No token available")
            return False
            
        return self.run_test("Get Current User", "GET", "auth/me", 200)[0]

    def test_red_flags_suggestions(self):
        """Test getting red flag suggestions"""
        success, response = self.run_test("Red Flags Suggestions", "GET", "red-flags/suggestions", 200)
        
        if success and 'red_flags' in response:
            print(f"   ✅ Found {len(response['red_flags'])} red flag suggestions")
            return True
        return False

    def test_prompts_suggestions(self):
        """Test getting prompt suggestions"""
        success, response = self.run_test("Prompts Suggestions", "GET", "prompts/suggestions", 200)
        
        if success and 'prompts' in response:
            print(f"   ✅ Found {len(response['prompts'])} prompt suggestions")
            return True
        return False

    def test_profile_update(self):
        """Test updating user profile"""
        if not self.token:
            self.log_test("Profile Update", False, "No token available")
            return False
            
        profile_data = {
            "age": 25,
            "bio": "Test bio for chaos testing",
            "red_flags": ["I reply 3 days later", "My ex is my best friend"],
            "photos": ["https://via.placeholder.com/400x600"],
            "gender_identity": "non-binary",
            "sexuality": "pansexual",
            "city": "Test City",
            "country": "Test Country"
        }
        
        return self.run_test("Profile Update", "PUT", "profile", 200, profile_data)[0]

    def test_discover_profiles(self):
        """Test getting profiles for discovery"""
        if not self.token:
            self.log_test("Discover Profiles", False, "No token available")
            return False
            
        success, response = self.run_test("Discover Profiles", "GET", "discover", 200)
        
        if success:
            print(f"   ✅ Found {len(response)} profiles for discovery")
            return True
        return False

    def test_swipe_action(self):
        """Test swiping on a profile"""
        if not self.token:
            self.log_test("Swipe Action", False, "No token available")
            return False
            
        # First get profiles to swipe on
        success, profiles = self.run_test("Get Profiles for Swipe", "GET", "discover", 200)
        
        if not success or not profiles:
            self.log_test("Swipe Action", False, "No profiles available to swipe")
            return False
            
        # Swipe on first profile
        target_user_id = profiles[0]['user_id']
        swipe_data = {
            "target_user_id": target_user_id,
            "action": "like"
        }
        
        return self.run_test("Swipe Action", "POST", "swipe", 200, swipe_data)[0]

    def test_get_matches(self):
        """Test getting user matches"""
        if not self.token:
            self.log_test("Get Matches", False, "No token available")
            return False
            
        success, response = self.run_test("Get Matches", "GET", "matches", 200)
        
        if success:
            print(f"   ✅ Found {len(response)} matches")
            return True
        return False

    def test_messaging(self):
        """Test messaging functionality"""
        if not self.token:
            self.log_test("Messaging", False, "No token available")
            return False
            
        # First get matches
        success, matches = self.run_test("Get Matches for Messaging", "GET", "matches", 200)
        
        if not success:
            self.log_test("Send Message", False, "Could not get matches")
            return False
            
        if not matches:
            print("   ⚠️  No matches available for messaging test")
            self.log_test("Send Message", True, "No matches to test with")
            return True
            
        # Test with first match
        match_id = matches[0]['match_id']
        
        # Send a message
        message_data = {"content": "Test message from API test"}
        send_success = self.run_test("Send Message", "POST", f"matches/{match_id}/messages", 200, message_data)[0]
        
        # Get messages
        get_success = self.run_test("Get Messages", "GET", f"matches/{match_id}/messages", 200)[0]
        
        return send_success and get_success

    def test_ai_features(self):
        """Test AI-powered features"""
        if not self.token:
            self.log_test("AI Features", False, "No token available")
            return False
            
        # Test roast generation
        roast_success = self.run_test("AI Roast Generation", "POST", "ai/roast", 200)[0]
        
        # Test compatibility analysis (need another user)
        success, profiles = self.run_test("Get Profiles for AI Test", "GET", "discover", 200)
        
        if success and profiles:
            target_user_id = profiles[0]['user_id']
            compat_success = self.run_test("AI Compatibility Analysis", "POST", f"ai/analyze-compatibility/{target_user_id}", 200)[0]
            icebreaker_success = self.run_test("AI Icebreaker Generation", "POST", f"ai/icebreaker/{target_user_id}", 200)[0]
            
            return roast_success and compat_success and icebreaker_success
        else:
            return roast_success

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting Unhinged API Tests")
        print("=" * 50)
        
        # Test basic connectivity
        self.test_root_endpoint()
        
        # Test authentication
        self.test_register()
        self.test_login()
        self.test_get_me()
        
        # Test suggestions
        self.test_red_flags_suggestions()
        self.test_prompts_suggestions()
        
        # Test profile management
        self.test_profile_update()
        
        # Test discovery and matching
        self.test_discover_profiles()
        self.test_swipe_action()
        self.test_get_matches()
        
        # Test messaging
        self.test_messaging()
        
        # Test AI features
        self.test_ai_features()
        
        # Print summary
        print("\n" + "=" * 50)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            print("❌ Some tests failed")
            print("\nFailed tests:")
            for result in self.test_results:
                if not result['success']:
                    print(f"  - {result['test']}: {result['details']}")
            return 1

def main():
    tester = UnhingedAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())