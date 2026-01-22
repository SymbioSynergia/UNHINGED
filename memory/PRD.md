# Unhinged - Dating App PRD

## Project Overview
**Name:** Unhinged  
**Type:** Dating Platform Web Application  
**Concept:** A dating app where users match based on "complementary chaos" - red flags, bad habits, and poor-quality photos

## Tech Stack
- **Frontend:** React 19 + Tailwind CSS + Shadcn/UI + Lucide React
- **Backend:** FastAPI (Python) + Motor (MongoDB)
- **Auth:** JWT + Google OAuth (Emergent)
- **AI:** OpenAI GPT via Emergent LLM Key

## Core Features Implemented ✅

### 1. Authentication
- [x] Email/Password registration & login
- [x] Google OAuth integration
- [x] JWT token management
- [x] Session management

### 2. Profile System
- [x] Basic info (name, age, bio, location)
- [x] Red flags selection
- [x] Bad habits selection  
- [x] Negative qualities
- [x] Photo upload (multiple)
- [x] Prompt answers

### 3. Discovery & Matching
- [x] Profile discovery feed
- [x] Like/Pass/Chaos Like actions
- [x] Mutual match detection
- [x] Match notification modal
- [x] Compatibility scoring

### 4. Messaging
- [x] Real-time chat (polling)
- [x] AI icebreaker generation
- [x] Message history

### 5. AI Features
- [x] Compatibility analysis
- [x] AI-generated icebreakers
- [x] Profile roasts

### 6. Settings
- [x] Account management
- [x] Privacy settings
- [x] Notification preferences
- [x] Language switching (FR/EN)
- [x] Account deletion

### 7. Multilingual Support 🆕
- [x] French (FR) translations
- [x] English (EN) translations
- [x] Language switcher component
- [x] Persistent language preference

## What's Been Implemented (Jan 22, 2026)
1. Rebuilt frontend pages with Claude's design
2. Added LanguageContext for FR/EN translations
3. Added LanguageSwitcher component
4. Updated Landing, Login, Register, Discover, Matches, Chat, Settings pages
5. Integrated translations across all pages
6. Maintained backend API compatibility

## Testing Status
- Backend: 100% (18/18 endpoints working)
- Frontend: 95% (23/24 tests passed)

## Next Action Items (P0)
1. Add more translations for edge cases
2. Mobile-responsive improvements
3. React Native/Expo mobile app

## Future/Backlog (P1-P2)
- Photo verification system
- Admin moderation panel
- Block/Report system improvements
- Push notifications
- Video profiles
- Premium features
