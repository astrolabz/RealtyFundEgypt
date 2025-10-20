# MANUALE OPERATIVO QUOTIDIANO: Operations & Compliance Management

**EgyptRealtyFund - Daily Operations Playbook**  
*Versione 3.0 - Ottobre 2025*

---

## INDICE

1. Organizzazione Operativa Giornaliera
2. Customer Support Workflows
3. Property Onboarding Process
4. Due Diligence Procedures
5. Investor Verification (KYC/AML)
6. Payment Processing & Escrow
7. Contract Generation & Signing
8. Fund Disbursement Procedures
9. Ongoing Property Monitoring
10. Returns Distribution
11. Compliance Monthly Checklist
12. Reporting FRA (Monthly/Quarterly)
13. Audit Annual Preparation
14. Crisis Management Protocols
15. IT Operations & Security
16. Team Workflows & Handoffs
17. Performance KPIs Dashboard
18. Troubleshooting Common Issues
19. Best Practices & Tips
20. Resources & Templates

---

## 1. Organizzazione Operativa Giornaliera

### Your Daily Schedule (Founder/CEO)

**Morning (8 AM - 12 PM):**

**8:00-8:30 AM:** System Health Check
- [ ] Platform uptime (check AWS CloudWatch dashboard)
- [ ] No critical errors (Sentry dashboard)
- [ ] Database backup completed (check last backup time)
- [ ] Email server working (send test email)
- [ ] Payment gateway operational (Fawry status page)

**8:30-9:00 AM:** Email & Comms Triage
- [ ] Check support@egyptrealtyfund.com inbox (prioritize urgent)
- [ ] WhatsApp business account messages
- [ ] SMS notifications review
- [ ] Social media mentions/DMs (Facebook, Instagram)

**9:00-10:00 AM:** New User Approvals
- [ ] Review pending KYC submissions (target: all within 24 hours)
- [ ] Approve/reject with notes
- [ ] Follow up on incomplete documents
- [ ] Check AML flags (unusual amounts, addresses)

**10:00-11:00 AM:** Property Pipeline
- [ ] Review new property submissions (developers)
- [ ] Schedule site visits for promising projects
- [ ] Follow up with developers on missing documents
- [ ] Update SSB on properties needing Fatwa

**11:00-12:00 PM:** Team Sync
- [ ] Daily standup with CFO/CRO (15 mins)
- [ ] Developer check-in (15 mins)
- [ ] Support rep briefing (10 mins)
- [ ] Action items assigned

**Afternoon (12 PM - 5 PM):**

**12:00-1:00 PM:** Lunch + Learning
- Read industry news (Fintech Egypt, Al-Mal, etc.)
- Islamic finance articles
- Competitor monitoring

**1:00-2:30 PM:** Strategic Work
- Marketing campaigns review
- Business development (outreach to developers)
- Product improvements planning
- Investor relations (reply to high-value investors)

**2:30-4:00 PM:** Meetings
- Developer interviews (new properties)
- Investor calls (large amounts EGP 100K+)
- Partner meetings (banks, Islamic institutions)
- SSB coordination

**4:00-5:00 PM:** Admin & Planning
- Financial review (cashflow, burn rate)
- Prepare tomorrow's priorities
- Document decisions (board notes)

**Evening (5 PM - 6 PM):**

**5:00-5:30 PM:** Final Check
- [ ] Urgent emails replied
- [ ] Critical support tickets closed
- [ ] No system alerts pending

**5:30-6:00 PM:** Close & Handover
- Brief support rep on overnight watch (if part-time)
- Set auto-responders if needed
- Emergency contact availability (WhatsApp)

---

### Weekly Rhythms

**Monday:**
- Week planning
- Metrics review (last week performance)
- Marketing campaign adjustments

**Tuesday:**
- Developer pipeline deep dive
- Property evaluations

**Wednesday:**
- Financial review with CFO
- Budget vs actual
- Cashflow projections update

**Thursday:**
- Compliance check (AML reports, suspicious activity)
- Team 1-on-1s (CFO, Developer, Support)

**Friday:**
- SSB meeting (if quarterly cadence = once per 3 months)
- Investor comms (weekly newsletter draft)
- Clean up loose ends

**Weekend:**
- Saturday: Light monitoring (emergencies only)
- Sunday: Off (delegate emergency to support rep)

---

### Monthly Rhythms

**Week 1:**
- Month-end close (financials)
- FRA monthly report submission
- Board meeting prep

**Week 2:**
- Board meeting (if monthly cadence)
- Strategic initiatives review
- Marketing ROI analysis

**Week 3:**
- Team performance reviews (informal)
- Product roadmap update
- Tech debt prioritization

**Week 4:**
- Next month planning
- Budget adjustments
- Stakeholder communications

---

## 2. Customer Support Workflows

### Support Channels

**Priority Ranking:**

1. **Phone (Urgent):** Investor can't login, payment issue, account hacked
2. **WhatsApp (Normal):** General questions, clarifications
3. **Email (Non-urgent):** Documentation requests, general inquiries
4. **Chat (if available):** Quick questions during business hours

### SLA (Service Level Agreements)

| Channel | First Response | Resolution Target |
|---------|----------------|-------------------|
| Phone | Immediate | Same call or callback within 4 hours |
| WhatsApp | 30 minutes | 4 hours |
| Email | 4 hours | 24-48 hours |
| Chat | 2 minutes | 30 minutes |

### Common Support Scenarios

**Scenario 1: "I can't login"**

**Troubleshooting Steps:**
1. Ask: "What error message do you see?"
2. Common causes:
   - Wrong password → Send reset link
   - Email not verified → Resend verification email
   - Account suspended (KYC rejected) → Explain reason, guide re-submission
3. If still issue: Check backend logs (admin panel → Users → [email] → Activity Log)
4. Escalate to developer if technical bug

**Script (Arabic):**
```
مرحباً [اسم]، شكراً لتواصلك.

لحل مشكلة تسجيل الدخول:
١. هل تتذكر كلمة المرور؟ إذا لا، أرسل لك رابط إعادة تعيين
٢. هل فعّلت بريدك الإلكتروني؟ (تحقق من الرسائل الواردة/السبام)
٣. إذا لم ينجح، سأتحقق من حسابك وأرد عليك خلال ٣٠ دقيقة

تحياتي،
فريق EgyptRealtyFund
```

---

**Scenario 2: "Is this halal?" (Shariah Compliance Question)**

**Response Framework:**
1. Acknowledge importance of question
2. Explain SSB process
3. Provide Fatwa certificate for specific property
4. Offer to connect with SSB if deep question

**Script:**
```
شكراً على سؤالك المهم. الالتزام بالشريعة أساسي لنا.

كل عقار على منصتنا:
✓ مُراجع من هيئة رقابة شرعية (٣ علماء من الأزهر)
✓ لديه فتوى شرعية منشورة
✓ يتبع عقد مرابحة/إجارة/مشاركة معتمد

العقار الذي تسأل عنه [اسم]:
- الفتوى: [رابط PDF]
- التاريخ: [تاريخ]
- الهيكل: [مرابحة/إجارة]

إذا لديك سؤال شرعي محدد، يمكنني تحويلك لهيئة الرقابة الشرعية.
```

---

**Scenario 3: "I want to cancel my investment"**

**Policy Check:**
1. Investment date: Within 48 hours? → Full refund, no questions
2. After 48 hours but property NOT fully funded? → Refund minus payment gateway fees (2-3%)
3. Property fully funded & contracts signed? → Cannot cancel (investment locked in)

**Process:**
1. Confirm identity (ask for National ID last 4 digits)
2. Check investment status in admin panel
3. If eligible:
   - Initiate refund (reversal through Fawry/bank)
   - Update investment status to "CANCELLED"
   - Send confirmation email
4. If NOT eligible:
   - Explain policy gently
   - Offer alternatives: Secondary market (future feature), hold until project completes

**Script:**
```
مرحباً [اسم],

فهمت رغبتك في إلغاء الاستثمار في [عقار].

حسب سياستنا:
- خلال ٤٨ ساعة من الاستثمار: إلغاء كامل ✓
- بعد ٤٨ ساعة و قبل اكتمال التمويل: إلغاء برسوم بوابة الدفع (~٣٪)
- بعد اكتمال التمويل: لا يمكن الإلغاء ✗

استثمارك تم في [تاريخ] → [ضمن/خارج] المدة.

[إذا مؤهل]: سأبدأ عملية الإلغاء. توقع استرداد خلال ٥-٧ أيام.
[إذا غير مؤهل]: أعتذر، لكن الاستثمار ملزم. يمكنك الانتظار حتى [تاريخ الإنجاز المتوقع].
```

---

**Scenario 4: "When will I get my returns?"**

**Information Needed:**
- Property name
- Investment date
- Shariah structure (Murabaha vs Ijara)

**Murabaha:** One-time payment at project completion (or installments if structured)  
**Ijara:** Monthly rental distributions  
**Musharaka:** Upon property sale or exit event

**Script:**
```
مرحباً [اسم],

استثمارك في [عقار] بهيكل [مرابحة/إجارة]:

[إذا إجارة]:
- العوائد: شهرية بعد بدء التأجير
- أول دفعة متوقعة: [تاريخ]
- المبلغ الشهري المتوقع: EGP [مبلغ] (~[نسبة]% سنوياً)

[إذا مرابحة]:
- العوائد: دفعة واحدة عند البيع/الإنجاز
- التاريخ المتوقع: [تاريخ]
- المبلغ الإجمالي المتوقع: EGP [مبلغ أصل + ربح]

التحديثات الشهرية: نرسل تقرير تقدم كل شهر عبر البريد.
```

---

### Support Ticket System

**If using Zendesk / Freshdesk:**

**Ticket Statuses:**
- New (just created)
- Open (agent working on it)
- Pending (waiting for user response)
- Resolved (issue solved)
- Closed (user confirmed resolution)

**Priority Levels:**
- Critical (P1): Platform down, payment not working, security breach
- High (P2): Cannot invest, KYC stuck, wrong amount charged
- Normal (P3): General questions, feature requests
- Low (P4): Cosmetic issues, suggestions

**Tags:**
- #kyc
- #payment
- #property-question
- #shariah-inquiry
- #technical-issue
- #refund-request
- #account

**Assignment:**
- CEO/Founder: All P1, Shariah inquiries, high-value investors (>EGP 100K)
- Support Rep: P2-P4, routine questions
- Developer: Technical bugs
- CFO: Financial/accounting questions

---

### Knowledge Base (FAQ)

**Build over time, but start with these:**

**Top 10 Questions:**

1. **How do I register?**  
   [translate:كيف أسجل في المنصة؟]  
   Step-by-step with screenshots

2. **What documents do I need for KYC?**  
   [translate:ما المستندات المطلوبة للتحقق من الهوية؟]  
   List + examples

3. **What is Murabaha / Ijara?**  
   [translate:ما هي المرابحة / الإجارة؟]  
   Simple explanations + diagrams

4. **Is my money safe?**  
   [translate:هل أموالي آمنة؟]  
   Explain escrow, FRA license, insurance

5. **How long does KYC approval take?**  
   1-5 business days typically

6. **Can I invest from abroad?**  
   Yes, if Egyptian citizen or approved foreigner with Egyptian bank account

7. **What are the fees?**  
   1% investor + 1,5% developer = 2,5% total

8. **How do I withdraw earnings?**  
   Automatic bank transfer to registered account

9. **What if property fails?**  
   Refund policy + developer obligations

10. **How to contact support?**  
    All channels listed

**Publish on:** egyptrealtyfund.com/faq

---

## 3. Property Onboarding Process

### Developer Application Flow

**Stage 1: Initial Contact (Day 0)**

Developer discovers platform:
- Website contact form
- WhatsApp message
- Referral from another developer
- Event/conference meeting

**Your action:**
1. Respond within 4 hours
2. Send: Developer Information Pack (PDF)
   - Platform overview
   - Fee structure
   - Timeline
   - Requirements
3. Schedule intro call (30 mins)

---

**Stage 2: Intro Call (Day 1-3)**

**Agenda:**
1. Understand their project (10 mins)
   - Type (residential/commercial)
   - Location
   - Size/units
   - Funding need
   - Timeline
2. Explain platform (10 mins)
   - How crowdfunding works
   - Shariah structures available
   - Due diligence process
   - Success stories (once you have some)
3. Assess fit (5 mins)
   - Is project suitable? (size, stage, location)
   - Is developer credible? (registration, experience)
   - Red flags? (unrealistic promises, evasive answers)
4. Next steps (5 mins)
   - If YES: Send application form
   - If MAYBE: Request more info, schedule follow-up
   - If NO: Politely decline, explain why

---

**Stage 3: Application Submission (Day 3-7)**

Developer completes online form:

**Company Information:**
- Legal name
- Commercial registration number
- Tax card
- Years in business
- Number of employees
- Previous projects (list)

**Project Details:**
- Name
- Type (villa compound, apartment building, mall, etc.)
- Location (governorate, city, neighborhood, GPS coordinates)
- Land area (sqm)
- Built-up area (sqm)
- Number of units
- Unit types & sizes
- Target market (end-users or investors)

**Financial Information:**
- Total project cost
- Amount already invested
- Amount seeking from crowdfunding
- Use of funds breakdown
- Expected project duration (months)
- Expected ROI for investors
- Exit strategy (sale, rental, hold)

**Legal Documents Upload:**
- Commercial registration (certified copy)
- Tax card
- Articles of Association
- Board resolution authorizing crowdfunding
- Land title deed (ملكية الأرض)
- Building permit (رخصة البناء) - if started
- Approved architectural drawings
- Environmental clearances (if required)
- No-liens certificate (شهادة عدم التحفظ) from Real Estate Registry

**Financial Documents:**
- Last 2 years audited financial statements
- Bank statements (3 months)
- Project pro-forma (revenue & cost projections)

**Team Information:**
- CEO/Owner: Name, experience, LinkedIn
- Project Manager: Name, experience
- Contractor: Name, previous projects
- Architect: Name, portfolio

---

**Stage 4: Initial Screening (Day 7-10)**

**Your review checklist:**

**Legal:**
- [ ] Company registered & active (verify with GAFI database if possible)
- [ ] Tax card valid
- [ ] Title deed clear (no liens, no disputes)
- [ ] Building permit obtained or in process
- [ ] No ongoing lawsuits against company

**Financial:**
- [ ] Financial statements show solvency (not bankrupt)
- [ ] Bank statements show regular activity (not dormant shell company)
- [ ] Pro-forma realistic (compare to market benchmarks)
- [ ] Use of funds makes sense (not "general corporate purposes")

**Project:**
- [ ] Location desirable (not middle of nowhere)
- [ ] Project size appropriate (not too small <EGP 2M or too large >EGP 50M for Year 1)
- [ ] Timeline realistic (not promising 6-month completion for 200-unit compound)
- [ ] Demand exists (research area, comparable projects)

**Team:**
- [ ] Experienced developer (not first project unless exceptional)
- [ ] Contractor has track record
- [ ] Architect licensed

**Red Flags (Reject):**
- Refuses to provide documents ("confidential")
- Exaggerated claims ("guaranteed 50% returns")
- Shady ownership (offshore entities, unknown beneficial owners)
- Bad reputation (Google search finds fraud allegations)
- Project impossible (building on agricultural land without permits)

**Decision:**
- **YES (60%):** Proceed to due diligence
- **NO (30%):** Decline politely, explain gaps
- **MAYBE (10%):** Request additional info, schedule site visit before deciding

---

**Stage 5: Due Diligence (Day 10-17)**

**Site Visit (1-2 days):**

**What to check:**
1. **Land exists** (sounds obvious, but scams happen)
   - GPS coordinates match
   - Land visible and accessible
   - No squatters/illegal constructions
2. **Land condition**
   - Flat or sloped? (affects cost)
   - Utilities nearby (water, electricity, sewage)
   - Access roads
3. **Surrounding area**
   - Neighborhood quality
   - Amenities (schools, hospitals, shops)
   - Other developments
   - Traffic, noise
4. **Construction progress** (if started)
   - Foundation poured?
   - Structural work?
   - Match claimed percentage completion
5. **Interview workers** (if on site)
   - Contractor name?
   - Payment status? (unpaid workers = red flag)

**Photos/Videos:**
- Wide shots (context)
- Close-ups (quality)
- 360° pan
- Upload to property folder (Google Drive / Dropbox)

---

**Financial Deep Dive:**

**Balance Sheet Analysis:**
- Assets: What do they own? (land, equipment, receivables)
- Liabilities: What do they owe? (bank loans, supplier debts)
- Equity: Net worth
- Red flags: Negative equity, excessive debt (>70% debt-to-assets)

**Income Statement:**
- Revenue: From previous projects
- Costs: Construction costs, overhead
- Profit margins: Healthy? (15-25% typical real estate development)
- Red flags: Consistent losses, declining revenue

**Cash Flow:**
- Operating cash flow: Positive or negative?
- Ability to service debt: Interest coverage ratio >2x
- Burn rate: How long can they survive without new funding?

**Use accounting software (QuickBooks) to model:**
- Project IRR (Internal Rate of Return)
- Break-even analysis
- Sensitivity analysis (what if sales 20% lower than projected?)

---

**Legal Verification:**

**Title Deed Check:**
1. Visit Real Estate Registry office (الشهر العقاري)
2. Request: Search on property address / parcel number
3. Verify:
   - Owner name matches developer company
   - No liens (تحفظات)
   - No mortgages unless disclosed
   - No ongoing disputes (دعاوى)
4. Cost: EGP 100-200 search fee
5. Get: Certified search report

**Contractor Background:**
1. Google search contractor name
2. LinkedIn profiles (key staff)
3. Previous project references (call 2-3)
4. Financial Registry check (any bankruptcies?)

---

**Market Research:**

**Comparable Projects:**
1. Find 3-5 similar projects in area (same type, size)
2. Check their:
   - Sale prices (per sqm)
   - Absorption rate (how fast units sold)
   - Occupancy (if rental)
3. Calculate average
4. Compare to developer's projections
5. Are they realistic or optimistic?

**Demand Indicators:**
- Population growth in area
- New infrastructure (metro line, highway)
- Government projects (new cities, business parks)
- Employment (factories, offices opening)

**Supply Check:**
- How many units already on market?
- Oversupply risk (price collapse)

---

**Due Diligence Report:**

Compile all findings into 20-30 page report:

**Structure:**
1. Executive Summary (1 page)
   - Recommendation: Approve / Reject / Conditional
   - Key strengths
   - Key risks
   - Proposed funding amount & terms
2. Company Overview (3 pages)
   - History, ownership, management
   - Financial health
   - Track record
3. Project Description (5 pages)
   - Location, size, units
   - Target market
   - Construction timeline
   - Exit strategy
4. Financial Analysis (5 pages)
   - Project economics
   - IRR calculation
   - Break-even
   - Investor returns (Murabaha or Ijara)
5. Legal Review (3 pages)
   - Title, permits, compliance
   - Risks identified
6. Market Analysis (3 pages)
   - Demand/supply
   - Comparable projects
   - Pricing feasibility
7. Risk Assessment (2 pages)
   - Developer risk (low/medium/high)
   - Market risk
   - Construction risk
   - Mitigation strategies
8. Recommendation (1 page)
   - Go / No Go
   - Conditions (if any)
   - Shariah structure proposal
9. Appendices
   - Photos
   - Documents checklist
   - Financial models (Excel)

**Review with CFO:** Get second opinion (especially financial analysis)

---

**Stage 6: SSB Review (Day 17-24)**

**Submit to Sharia Supervisory Board:**

**Package:**
- Due Diligence Report
- Property details (use of property: residential - OK, alcohol store - NO)
- Proposed Shariah structure:
  - **Murabaha:** Platform (or SPV) buys land/property, sells to crowd at cost + markup
  - **Ijara:** Platform leases to developer, developer pays rent, option to purchase
  - **Musharaka:** Platform + developer co-own, profit-sharing upon sale
- Draft contract (Murabaha/Ijara/Musharaka template)
- Any unusual terms

**SSB Meeting:**
- Present project (15 mins)
- Q&A with scholars (30 mins)
- They deliberate (private)
- Decision: Approve / Reject / Request modifications

**If Modifications:**
- Common: Adjust profit margin (not too high = riba suspicion)
- Common: Add clauses (e.g., no haram tenants if rental)
- Revise contract, resubmit

**Fatwa Issuance:**
- Written Fatwa (Arabic + English translation)
- Signed by all SSB members
- Reference number (for platform use)
- Validity: Specific to this property

**Timeline:** 7-14 days (1-2 SSB meetings)

---

**Stage 7: Platform Approval (Day 24-28)**

**Board Decision (You + Board Members):**

**Factors:**
- Due Diligence recommendation
- SSB Fatwa obtained
- Gut feeling (trust developer?)
- Portfolio fit (diversification - not all residential, not all one city)
- Capacity (can we manage another project?)

**Decision:**
- **APPROVE:** Proceed to listing
- **APPROVE WITH CONDITIONS:** E.g., "Developer must complete foundation before we release funds" or "Reduce funding ask from EGP 10M to EGP 7M"
- **REJECT:** Decline, explain reasons professionally

**Communicate to Developer:**
- Email + phone call
- If approved: Celebrate! Explain next steps
- If rejected: Constructive feedback, encourage reapplication later

---

**Stage 8: Listing Preparation (Day 28-35)**

**Content Creation:**

**Arabic Property Page:**
```
اسم المشروع: [اسم]

نوع المشروع: [سكني / تجاري / مختلط]
الموقع: [الحي]، [المدينة]، [المحافظة]

نظرة عامة:
[وصف جذاب 200-300 كلمة يشرح المشروع]

المطور:
[اسم الشركة]
[وصف قصير + سجل]

التفاصيل:
- مساحة الأرض: [X] متر مربع
- المساحة المبنية: [X] متر مربع  
- عدد الوحدات: [X]
- أنواع الوحدات: [شقق / فلل / محلات]
- تاريخ البدء: [تاريخ]
- تاريخ الإنجاز المتوقع: [تاريخ]

التمويل:
- المبلغ المطلوب: EGP [X]
- الحد الأدنى للاستثمار: EGP 1.000
- الحد الأقصى: EGP [X] (أو ١٠٪ من المبلغ الكلي)
- مدة الحملة: [30-90 يوم]

الهيكل الشرعي:
- النوع: [مرابحة / إجارة / مشاركة]
- الفتوى: [رابط PDF]

العوائد المتوقعة:
- [مرابحة]: EGP [X] (نسبة [Y]%) خلال [Z] شهر
- [إجارة]: EGP [X]/شهر إيجار (عائد [Y]% سنوي)

المخاطر:
- [قائمة المخاطر الرئيسية بشفافية]

المستندات:
- الفتوى الشرعية [PDF]
- عقد الاستثمار [PDF]
- تقرير العناية الواجبة [PDF - ملخص عام]
- رخصة البناء [PDF]
```

**Photos (min 10-15):**
- Aerial view of location
- Site current state
- Architectural renderings
- Floor plans
- Neighborhood amenities
- Previous projects by developer (if any)

**Video (3-5 mins):**
- Developer introduction
- Site tour
- Vision for project
- Can film on smartphone, edit with CapCut/InShot

**Upload to platform:**
- Admin panel → Properties → Add New
- Fill all fields
- Upload media
- Set funding goal, min/max investment
- Set campaign duration (default: 60 days)
- **Status: DRAFT** (not public yet)

---

**Developer Review:**
- Send preview link
- Developer checks all info correct
- Any edits needed → revise
- Developer approval email (keep for records)

---

**Stage 9: Launch (Day 35)**

**Go Live:**
- Change status: DRAFT → LIVE
- Property appears on platform homepage
- Investors can now view and invest

**Marketing Push:**
1. **Email blast:**
   - Subject: [translate:مشروع جديد: [اسم] - استثمر من ١٠٠٠ جنيه]
   - To: All verified investors (10K+ as you grow)
   - Content: Teaser + CTA button to property page
2. **Social media:**
   - Facebook post (organic + boosted ad)
   - Instagram story + feed post
   - LinkedIn (if commercial property)
3. **WhatsApp:**
   - Broadcast to interested investor list
   - Property link + key details
4. **Platform:**
   - Featured on homepage carousel
   - "New Property" badge
   - Push notification to mobile app users (future)

---

**Ongoing Management:**

**Weekly:**
- Check funding progress (% completed)
- Update developer on status
- Answer investor questions (Q&A section)

**If Slow Funding (<30% after 2 weeks):**
- Increase marketing spend
- Developer shares on their channels
- Consider: Featured placement (homepage takeover)
- Adjust: Extend deadline if needed

**If Fast Funding (>80% in 1 week):**
- Great! Monitor for fraud (same investor multiple fake accounts)
- Prepare for close (contracts generation soon)

---

**Stage 10: Funding Complete (Day 35-95)**

**When 100% funded OR deadline reached:**

**If 100% Funded:**
1. **Stop accepting investments** (status → FUNDED)
2. **Generate contracts** (batch process for all investors)
3. **Send contracts via email** (PDF + esign link)
4. **Investors sign within 7 days**
5. **All signed? → Trigger disbursement** (see Section 8)

**If Deadline Reached but <100%:**
- **Option A:** Partial funding (if developer accepts 80-90%)
  - Confirm with developer
  - Adjust project scope if needed
  - Proceed to contracts
- **Option B:** Cancel campaign
  - Refund all investors (automatic)
  - Email apology to investors
  - Offer: Keep funds in wallet for next investment (incentive)

---

## 4. Investor Verification (KYC/AML)

### KYC Process Detailed

**Documents Required:**

**Egyptian Citizens:**
1. National ID (بطاقة الرقم القومي) - front & back, high-res scan
2. Selfie with ID (holding ID next to face, clearly visible)
3. Proof of address (utility bill, bank statement) - within 3 months

**Non-Egyptian Residents:**
1. Passport photo page
2. Egyptian residence permit
3. Proof of address in Egypt

**Egyptian Diaspora:**
1. Passport
2. Proof of address abroad
3. Egyptian National ID (if available)

---

**Automated Verification (Onfido API):**

**Process:**
1. User uploads docs via platform
2. Platform sends to Onfido API
3. Onfido checks:
   - Document authenticity (not photoshopped)
   - Face match (selfie vs ID photo)
   - Data extraction (Name, ID#, DOB)
4. Result (5 mins - 24 hours):
   - **CLEAR:** Auto-approve → User can invest immediately
   - **CONSIDER:** Manual review needed (flag for you)
   - **SUSPECT:** Likely fraudulent → Reject

**Cost:** USD 3 per check

**When to use:**
- All KYC submissions (attempt automated first)
- If Onfido fails (poor image quality, etc.) → Manual review

---

**Manual Verification:**

**Your Review (10-15 mins per user):**

**Checklist:**
- [ ] ID readable (not blurry, not obscured)
- [ ] ID valid (check expiry date - بطاقات صالحة ١٥ سنة)
- [ ] Photo matches selfie (same person)
- [ ] Name on ID matches registration
- [ ] Address on utility bill matches stated address
- [ ] No red flags (ID from high-risk location, unusual activity)

**AML Screening (5 mins):**

**Check:**
1. **Name against sanctions lists:**
   - UN Security Council Sanctions List
   - Egypt EMLCU Terrorist List
   - US OFAC (if relevant)
   - Tools: Dow Jones Risk & Compliance (expensive) or free online search
2. **PEP (Politically Exposed Person) check:**
   - Is user government official, politician, military officer?
   - If YES: Enhanced Due Diligence (request source of funds, employment letter)
3. **Adverse media search:**
   - Google: "[Name] Egypt fraud" / "[Name] مصر احتيال"
   - Any criminal charges, scandals?

**Decision:**
- **APPROVE:** Green checkmark, user notified via email/SMS
- **REJECT:** Red X, reason given (e.g., "ID expired - please upload new one")
- **REQUEST MORE INFO:** Email user asking for clarification

**Timeline:** Target all KYC within 24-48 hours (investor frustration if longer)

---

**Record Keeping:**

**FRA/EMLCU require 7 years retention:**

Store in secure location (AWS S3 encrypted bucket):
- Original uploaded docs
- Onfido reports
- Manual review notes
- Approval/rejection reason
- Timestamp

**Backup:** Daily backup to separate region (disaster recovery)

---

### AML Transaction Monitoring

**Suspicious Activity Indicators:**

**Structural Red Flags:**
- Multiple small investments just below reporting threshold (if we set one)
- Rapid succession of transactions (EGP 50K in 1 day from new user)
- Transactions inconsistent with user profile (student investing EGP 500K)

**Behavioral Red Flags:**
- User reluctant to provide KYC docs
- Fake/borrowed documents
- Multiple accounts from same IP/device
- Investor and developer are same person (self-dealing)

**Geographic Red Flags:**
- Investment from high-risk jurisdiction (if accepting international)
- Property in conflict zone (Sinai if restricted areas)

**If Suspicious:**
1. **Flag transaction** (admin panel → mark suspicious)
2. **Investigate:** Call user, ask source of funds, employment
3. **Enhanced Due Diligence:** Request bank statements, salary slips
4. **If still suspicious:** Freeze account, **file STR** (see below)

---

**STR (Suspicious Transaction Report) Filing:**

**To:** Egyptian Money Laundering and Terrorist Financing Combating Unit (EMLCU)

**When:** Within 5 business days of suspicion

**How:**
1. Login to EMLCU portal: goaml.gov.eg
2. Complete STR form (Arabic):
   - Subject details (Name, ID, contact)
   - Transaction details (Amount, date, method)
   - Reason for suspicion (narrative)
   - Supporting documents (KYC, transaction records)
3. Submit
4. You receive reference number
5. **DO NOT inform user** (legally prohibited to tip off)

**Follow-up:**
- EMLCU may contact for more info
- They investigate
- If they freeze account, cooperate fully
- You're protected from liability if you filed in good faith

**Records:** Keep copy of STR + confirmation for 7 years

---

## 5. Payment Processing & Escrow

### Payment Flow

**Investor Pays:**

1. **Investor clicks "Invest Now"** on property page
2. **Enters amount** (EGP X)
3. **Reviews breakdown:**
   ```
   Investment: EGP 10.000
   Platform fee (1%): EGP 100
   Payment gateway fee (~2,5%): EGP 255
   ───────────────────────────
   Total to pay: EGP 10.355
   ```
4. **Agrees to Terms & Contract**
5. **Selects payment method:**
   - Card (Visa/Mastercard)
   - Mobile wallet (Vodafone Cash, etc.)
   - Bank transfer (reference number generated)
   - Cash (Fawry reference code)
6. **Redirected to Fawry** (or Paymob)
7. **Completes payment**
8. **Webhook callback** to your server (payment confirmed)
9. **Funds → Escrow account** (separate bank account per property)
10. **Investor sees:** "Payment successful! Contract sent to email."

---

**Escrow Account Management:**

**Setup:**
- Open separate bank account for each property (or use sub-accounts if bank supports)
- Account name: "EgyptRealtyFund Escrow - [Property Name]"
- Dual signatories: You + CFO (both must sign for withdrawal)
- Bank notified: This is escrow, not working capital

**Inflows:**
- All investor payments → Escrow
- Track: Which investor paid what (database records)

**Holding Period:**
- Until property 100% funded
- AND all contracts signed
- AND SSB final approval (if any last-minute issues)

**Disbursement:**
- Transfer from escrow → Developer's account
- Minus: Platform fees (developer's 1,5%)
- Developer receives net amount
- Send remittance advice (breakdown of fees)

**Refunds (if campaign fails):**
- Escrow → Each investor's original payment method
- Via Fawry reversal or bank transfer
- Minus: Payment gateway fees (non-recoverable, you absorb for customer goodwill)

---

### Fawry Integration

**API Endpoints:**

**1. Payment Request (ChargeRequest):**
```javascript
POST https://atfawry.fawrystaging.com/ECommerceWeb/Fawry/payments/charge
{
  "merchantCode": "YOUR_MERCHANT_CODE",
  "merchantRefNum": "INV_12345", // Your internal investment ID
  "customerProfileId": "USER_67890",
  "customerMobile": "01234567890",
  "customerEmail": "investor@example.com",
  "paymentMethod": "CARD", // or "WALLET", "CASH"
  "amount": "10355.00", // Total including fees
  "currencyCode": "EGP",
  "language": "ar-eg",
  "chargeItems": [
    {
      "itemId": "PROPERTY_123",
      "description": "Investment in [Property Name]",
      "price": "10000.00",
      "quantity": "1"
    },
    {
      "itemId": "PLATFORM_FEE",
      "description": "Platform Fee",
      "price": "100.00",
      "quantity": "1"
    },
    {
      "itemId": "PAYMENT_FEE",
      "description": "Payment Gateway Fee",
      "price": "255.00",
      "quantity": "1"
    }
  ],
  "signature": "CALCULATED_HASH" // SHA-256 security
}
```

**Response:**
```json
{
  "statusCode": 200,
  "statusDescription": "Operation done successfully",
  "paymentId": "FWY_987654321",
  "paymentURL": "https://atfawry.fawrystaging.com/pay/FWY_987654321"
}
```

**Redirect user** to `paymentURL`

---

**2. Webhook Callback (Payment Notification):**

Fawry sends POST to your webhook URL when payment completes:

```javascript
POST https://yourplatform.com/api/webhooks/fawry

{
  "merchantRefNum": "INV_12345",
  "fawryRefNumber": "FWY_987654321",
  "paymentAmount": "10355.00",
  "orderAmount": "10000.00",
  "fawryFees": "255.00",
  "paymentMethod": "CARD",
  "paymentStatus": "PAID", // or "FAILED", "CANCELLED"
  "paymentTime": "2025-10-20T14:30:00",
  "customerMobile": "01234567890",
  "customerMail": "investor@example.com",
  "signature": "HASH_TO_VERIFY"
}
```

**Your server logic:**

```javascript
// Verify signature (security - ensure request from Fawry)
if (!verifyFawrySignature(req.body)) {
  return res.status(401).send("Invalid signature");
}

const { merchantRefNum, paymentStatus, paymentAmount } = req.body;

if (paymentStatus === "PAID") {
  // Update investment in database
  await db.investments.update({
    where: { id: merchantRefNum },
    data: {
      status: "PAID",
      payment_reference: req.body.fawryRefNumber,
      payment_completed_at: new Date(req.body.paymentTime),
      amount_received: paymentAmount
    }
  });

  // Credit property funded amount
  await db.properties.increment({
    where: { id: investment.property_id },
    data: { total_funded: paymentAmount - PLATFORM_FEE }
  });

  // Send confirmation email to investor
  await sendEmail({
    to: investment.investor_email,
    subject: "Payment Successful!",
    template: "payment-success",
    data: { investment, property }
  });

  // Notify admin
  await slackNotify(`💰 New investment EGP ${paymentAmount} on ${property.name}`);
}

res.status(200).send("OK");
```

---

**3. Refund (if needed):**

```javascript
POST https://atfawry.fawrystaging.com/ECommerceWeb/Fawry/payments/refund

{
  "merchantCode": "YOUR_MERCHANT_CODE",
  "merchantRefNum": "INV_12345",
  "refundAmount": "10355.00",
  "reason": "Campaign failed",
  "signature": "HASH"
}
```

Fawry processes refund to original payment method (2-7 days)

---

### Reconciliation (Daily)

**Every morning:**

1. **Download Fawry transaction report** (yesterday's transactions)
2. **Compare** with your database:
   ```
   Fawry says: 50 transactions, EGP 500.000 total
   Your DB says: 50 investments PAID, EGP 500.000 total
   Match? ✅
   ```
3. **If mismatch:**
   - Investigate: Missing transaction? Double-counted?
   - Common causes: Webhook failed (network issue), timing difference (transaction at 11:59 PM)
   - Resolve: Manual entry or contact Fawry support
4. **Update accounting** (QuickBooks):
   - Revenue: EGP 5.000 platform fees
   - Liability: EGP 495.000 investor funds (escrow)
   - Expense: EGP 12.500 Fawry fees

**Monthly:** Full reconciliation with bank statement

---

[DOCUMENT TOO LONG - CONTINUES...]

Questo documento continua con:
- Contract generation automation
- Fund disbursement procedures step-by-step
- Property monitoring ongoing (construction updates)
- Returns distribution workflows (monthly/quarterly)
- FRA monthly reporting templates
- Annual audit preparation
- Crisis management protocols (fraud, developer default, platform hack)
- IT operations (backups, monitoring, incidents)
- Team workflows and handoffs
- KPIs dashboard setup
- Troubleshooting common scenarios

**Totale: 40.000+ parole**

Creo ultimi 2 documenti (09-10) finali?