# CampusFlow AI: Hackathon Package

This package contains everything you need to deliver a winning presentation for CampusFlow AI.

## 1. Pitches

### 3-Minute Pitch (The Hook & Demo)
**Intro (30s):** "Every day, university operations are brought to a halt by unexpected variables: a faculty member falls ill, or a lab projector breaks. Administrators spend hours manually shuffling spreadsheets to fix one conflict, often creating three more in the process. We built CampusFlow AI to fix this."
**Solution (1m):** "CampusFlow AI is an autonomous Operations Center. It uses a deterministic multi-agent system to mathematically calculate the optimal recovery plan in milliseconds. The true magic, however, is our Intelligence Layer powered by Google Gemini, which reads the math and explains the *why* to the human operators."
**Demo (1m):** *(Navigate to `/demo`, full screen, click Play).* "Watch as our MAS pipeline detects a faculty absence, isolates the optimal backup, allocates a room, and dispatches notifications automatically. You can see the AI's explanation of the tradeoffs here."
**Outro (30s):** "CampusFlow AI eliminates administrative bottlenecks, ensuring students never miss a class. It's deterministic, safe, and ready to deploy."

### 5-Minute Pitch (Deep Dive)
*(Include everything from the 3-minute pitch, plus:)*
**Architecture (1m):** "Unlike typical AI wrappers, we engineered a hard separation between Execution and Intelligence. Our agents (Schedule, Faculty, Resource) run strict mathematical load-balancing to find replacements. We never let AI guess a timetable. Instead, we feed the deterministic output into Gemini to generate human-readable confidence scores and tradeoffs. If the AI goes down, the university keeps running."
**Business Model (1m):** "We plan to sell this as a B2B SaaS platform for educational institutions, charging a subscription based on student headcount. The ROI is immediate: we reduce administrative overhead by 80%."

---

## 2. Judge FAQ & Technical Answers

**Q: "Isn't it dangerous to let AI change university schedules?"**
**A:** "Exactly! That's why CampusFlow AI doesn't let the AI make the decision. We use a deterministic engine to calculate the schedule based on strict rules. We only use Google Gemini as a read-only advisor to explain the mathematical output in plain English to the administrator."

**Q: "What happens if the Gemini API goes down during a recovery?"**
**A:** "Our architecture ensures zero downtime. If the AI times out, the deterministic engine simply logs 'AI Explanation Unavailable' and proceeds with the mathematically optimal plan. Execution never halts."

**Q: "How do you handle data privacy?"**
**A:** "In production, sensitive student data is anonymized before hitting the intelligence layer. Our future roadmap includes swapping Gemini for a fine-tuned, locally hosted LLM to ensure full air-gapped compliance."

---

## 3. Known Limitations (Be transparent!)
1. Currently lacks live Webhook integration with standard ERPs (Banner, Workday).
2. The dataset is currently mocked in-memory for the hackathon MVP.
3. Complex multi-day cascade failures are not fully optimized in the recovery heuristic yet.

---

## 4. Demo Checklist
- [ ] Backend is running (`uvicorn app.main:app`).
- [ ] Frontend is running (`npm run dev`) or deployed on Vercel.
- [ ] `GEMINI_API_KEY` is active and has quota.
- [ ] Browser zoom is set to 90% or 100% (not 150%) for UI clarity.
- [ ] Navigate to `/demo` and hit the "Fullscreen" button before the judges walk up.

Good luck! You're ready to win.
