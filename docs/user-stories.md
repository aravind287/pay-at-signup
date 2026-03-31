# User Stories — Subcontractor Registration & Onboarding

---

## Story 1 — Sign Up & Payment

**As a subcontractor who has been invited to join PlanHub,**
**I want to sign up and pay in one continuous flow,**
**So that I can get into the platform and start being discovered by General Contractors.**

### Acceptance Criteria

**Arriving at the page**
- The sign up page clearly communicates what PlanHub offers subcontractors, with key benefits and customer testimonials visible before the user starts filling anything in
- The page works on desktop and mobile
- If a coupon code is passed in the invitation link, it is automatically applied and confirmed in the payment section — the user does not need to enter it manually
- If no coupon is in the link, a manual coupon code field is shown inside the payment section

**Filling in account details**
- The user enters their personal and business information: Full Name, Email, Phone, Business Name, and Business Address
- Required fields are clearly marked
- The user sets a password and confirms it before moving on to plan selection

**Choosing a plan**
- Three plan options are presented — 50 miles, 100 miles, 200 miles — with pricing clearly shown
- The selected plan is visually distinct and the user can change it before submitting

**Completing payment**
- Card Number, Expiry, and CVV are grouped under a Payment Details section
- The coupon code field appears at the top of the payment section
- A note confirms the card will be charged annually
- Terms of Service and Privacy Policy links are visible near the submit button
- A single "Confirm Payment & Sign Up" button submits everything

---

## Story 2 — Profile Setup & Trades Onboarding

**As a subcontractor who has just completed registration,**
**I want to be guided to set up my trades before accessing my profile,**
**So that General Contractors can find me in the right searches from day one.**

### Acceptance Criteria

**Arriving on the profile**
- On successful registration, the user is taken directly to their Company Profile page
- The page loads with everything dimmed except the Trades section, which is the only interactive area
- A short message explains why trades matter: "GCs search by trade — accurate selections mean you show up in the right projects"
- The tone is welcoming, not alarming — this feels like a natural setup step

**Selecting trades**
- The Trades section arrives with no pre-selected trades
- Primary trades and Secondary trades are each presented as a dropdown with a checkbox list
- The user can open, review, and adjust their selections freely
- The number of selected trades is reflected in each field label (e.g. "Primary trades (3)")
- Secondary trades are optional

**Completing setup**
- The "Save & Continue" button remains disabled until at least one primary trade is selected
- A helper message below the button reads "Select at least one primary trade to continue" until the requirement is met
- On save, the overlay lifts and the full profile becomes accessible
- The trades the user selected are reflected in the Trades section of their profile

**Returning to trades later**
- The Trades section remains editable at any time from the Public Profile tab
- Changes are saved when the user clicks "Save Changes"
