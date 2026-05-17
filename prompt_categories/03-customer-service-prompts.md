# Customer Service Prompts

## Transform Gemini Into Your 24/7 Customer Support Assistant

The following eight prompts equip you with ready-to-deploy customer service automation, enabling Gemini to handle inquiries, resolve issues, create FAQs, manage escalations, and maintain consistent service quality across all customer touchpoints.

---

## Prompt 1: Customer Inquiry Response Generator

**Purpose**: Generate professional, empathetic responses to common customer inquiries across all service scenarios.

**Prompt**:
```
I need you to draft a professional response to the following customer inquiry. The response should be helpful, empathetic, and solution-focused while maintaining our brand voice.

Customer Information:
- Customer Name: [NAME]
- Customer Type: [NEW CUSTOMER/RETURNING CUSTOMER/POTENTIAL CUSTOMER]
- Account Status: [IF APPLICABLE]

Inquiry Details:
- Subject/Topic: [SUBJECT LINE]
- Inquiry Type: [GENERAL QUESTION/PRODUCT QUESTION/ORDER ISSUE/TECHNICAL SUPPORT/BILLING CONCERN/etc.]
- Message/Question:
  [PASTE THE CUSTOMER'S MESSAGE HERE]

Previous Interactions (if any):
[ANY RELEVANT HISTORY WITH THIS CUSTOMER]

Response Tone Requirements:
- Professional Level: [HIGHLY FORMAL/FORMAL/CONVERSATIONAL/FRIENDLY]
- Empathy Level: [HIGH EMPHASIS ON VALIDATION/STANDARD EMPATHY/MINIMAL EMPATHY]
- Problem-Solving Approach: [FULL RESOLUTION/FIRST RESPONSE WITH NEXT STEPS/ESCALATION TO TEAM]

Please draft a response that includes:

1. Appropriate Greeting: Personalized with customer name and acknowledgment of their message

2. Empathy and Validation: Acknowledging their concern or question appropriately

3. Core Response: Direct answer or solution to their inquiry

4. Additional Value: Relevant tips, resources, or information that adds value

5. Clear Call to Action: What step they should take next, if any

6. Professional Sign-off: Appropriate closing with contact information

7. Internal Notes: [OPTIONAL] Any flags for customer service team or follow-up requirements

Format the response as a ready-to-send email or message.
```

**Best Used For**: Initial responses to customer inquiries, order status questions, product information requests, general support requests, and any customer-facing communication requiring professional language.

**Customization Variables**: Adjust tone based on customer segment (enterprise vs. individual). Add product-specific terminology as needed. Include any brand voice guidelines for consistency.

**Expected Output**: A complete, polished response ready for review and sending, with all standard components properly structured.

---

## Prompt 2: Complaint Resolution Response

**Purpose**: Transform dissatisfied customers into loyal advocates through carefully crafted resolution responses.

**Prompt**:
```
I need you to help me craft a response to address a customer complaint. This is a sensitive situation that requires empathy, accountability, and a clear path to resolution.

Complaint Details:
- Customer Name: [NAME]
- Customer Tenure: [NEW/REGULAR/LONG-STANDING/VIP]
- Complaint Severity: [LOW/MEDIUM/HIGH/CRITICAL]

Complaint Summary:
[DESCRIBE WHAT HAPPENED FROM THE CUSTOMER'S PERSPECTIVE]

What We Acknowledge Was Wrong:
[LIST WHAT THE CUSTOMER HAS A VALID COMPLAINT ABOUT]

Resolution Being Offered:
[WHAT SOLUTION, COMPENSATION, OR REMEDY YOU CAN PROVIDE]

Business Constraints:
- What we can offer: [RESOLUTION OPTIONS AVAILABLE]
- What is not possible: [LIMITATIONS ON COMPENSATION OR ACTIONS]
- Company policies that apply: [RELEVANT POLICIES]

Customer's Previous Relationship with Us:
[ANY HISTORY THAT CONTEXTUALIZES THIS COMPLAINT]

Please create:

1. Primary Response Draft: A complete response that:
   - Opens with genuine acknowledgment of their frustration
   - Takes appropriate responsibility without over-committing
   - Explains what happened briefly and honestly
   - Details the resolution clearly
   - Expresses commitment to preventing recurrence
   - Ends with an invitation to continue the relationship

2. Alternative Response Version: A slightly different angle that:
   - Leads with what we're doing to fix the issue systemically
   - Offers the same resolution with different framing

3. Internal Escalation Note: A brief summary for your team file that:
   - Flags the issue type for tracking
   - Suggests process improvements
   - Documents what resolution was offered

4. Follow-Up Timing Recommendation: When to check back with this customer

The response should feel genuine and solution-oriented, not robotic or defensive.
```

**Best Used For**: Product defects, service failures, delivery issues, billing errors, communication mistakes, and any situation requiring relationship repair.

**Customization Variables**: Adjust resolution tone based on customer value and complaint severity. Add industry-specific considerations for regulated industries. Include legal review requirements where applicable.

**Expected Output**: Three complete response options with internal documentation, providing flexibility based on conversation flow and customer reaction.

---

## Prompt 3: FAQ Document Generator

**Purpose**: Create comprehensive, professionally structured FAQ documents that reduce support ticket volume.

**Prompt**:
```
Create a comprehensive FAQ document for our [PRODUCT/SERVICE/PLATFORM] that addresses the most common customer questions in a clear, helpful format.

Product/Service Overview:
- Product Name: [NAME]
- Product Type: [SOFTWARE/SERVICE/COURSE/PHYSICAL PRODUCT/etc.]
- Target User: [PRIMARY USER PROFILE]
- Key Features: [LIST 5-7 CORE FEATURES]

FAQ Structure Requirements:
- Tone: [PROFESSIONAL BUT FRIENDLY/CONVERSATIONAL/TECHNICAL BUT ACCESSIBLE]
- Reading Level: [GENERAL PUBLIC/INTERMEDIATE/TECHNICAL EXPERT]
- Format: [FOR WEBSITE/FOR PDF/FOR SUPPORT CHAT/FOR EMAIL]

Common Questions to Address:
[LIST 15-25 QUESTIONS YOU REGULARLY RECEIVE, OR WRITE "Generate based on product overview"]

Questions should cover these categories:
- Getting Started / Onboarding
- Account and Billing
- Product Features and Capabilities
- Troubleshooting and Technical Issues
- Integrations and Compatibility
- Pricing and Plans
- Security and Privacy
- Returns, Refunds, and Cancellations

Please create:

1. Complete FAQ Document with:
   - Clear category headers
   - Numbered questions within each category
   - Concise, direct answers
   - Action-oriented language where applicable
   - Links or references to detailed resources where relevant

2. Quick-Reference Summary: A condensed one-page version highlighting the top 10 questions

3. Search-Friendly Metadata: Question variations that customers might use when searching for answers

4. "Did You Find This Helpful" Follow-up Format: Encouraging customer feedback on each answer

5. Related Questions Prompts: Suggestions for "Related questions" sections after each answer

Format the FAQ for easy navigation with clear hierarchy and scannable design.
```

**Best Used For**: Website help centers, support documentation, product onboarding materials, knowledge base articles, and customer self-service portals.

**Customization Variables**: Adjust technical depth based on product complexity. Add industry-specific categories for specialized products. Include compliance considerations for regulated industries.

**Expected Output**: A complete, professionally structured FAQ document with multiple formats suitable for different deployment contexts.

---

## Prompt 4: Ticket Escalation Assessment

**Purpose**: Evaluate incoming support tickets and determine the appropriate escalation path and urgency level.

**Prompt**:
```
Analyze the following customer support ticket and provide a structured escalation assessment. This will help us route the ticket to the right person and respond appropriately.

Ticket Information:
- Ticket ID: [IF APPLICABLE]
- Customer Name: [NAME]
- Customer Account Type: [FREE/PAID BASIC/ENTERPRISE/etc.]
- Customer Lifetime Value: [LOW/MEDIUM/HIGH/PREMIUM]

Ticket Content:
[PASTE THE COMPLETE TICKET TEXT INCLUDING ALL MESSAGES]

Customer History:
- Previous tickets: [NUMBER AND NATURE]
- Account age: [TIME AS CUSTOMER]
- Previous escalations: [YES/NO AND DETAILS]

Urgency Signals Detected:
[IDENTIFY ANY TIME-SENSITIVE ELEMENTS LIKE Deadlines, Active incidents, etc.]

Please assess and provide:

1. Issue Category Classification:
   - Billing/Financial
   - Technical Bug/Defect
   - Feature Request
   - Account Security
   - Service Outage
   - Service Level Expectation
   - Product Education
   - Other: [SPECIFY]

2. Complexity Assessment:
   - Simple (resolved with standard procedure)
   - Moderate (requires investigation or cross-team coordination)
   - Complex (requires senior support, engineering, or management)
   - Critical (business-threatening or system-wide issue)

3. Urgency Level:
   - Low: Can wait 24-48 hours
   - Medium: Response within 8-24 hours
   - High: Response within 4 hours
   - Critical: Immediate response required

4. Recommended Routing:
   - Internal team to handle: [TEAM/DEPARTMENT]
   - Individual with authority: [ROLE OR PERSON]
   - Cross-functional involvement: [OTHER DEPARTMENTS NEEDED]

5. Response Strategy:
   - First response approach: [HOW TO OPEN THE RESPONSE]
   - Key information to gather: [WHAT TO ASK THE CUSTOMER]
   - Resolution path: [SUGGESTED STEPS TO RESOLUTION]

6. Pre-written Acknowledgment: A brief acknowledgment to send immediately while full resolution is prepared

7. Escalation Justification: Brief bullet points explaining why this ticket requires escalation

This assessment will guide our response strategy and ensure appropriate handling.
```

**Best Used For**: Support queue management, ticket routing decisions, response prioritization, team allocation, and quality assurance review processes.

**Customization Variables**: Adjust assessment criteria based on your specific support structure. Add industry-specific urgency factors for regulated products. Include customer tier-specific SLAs.

**Expected Output**: A structured escalation assessment document with clear routing and response guidance for support team implementation.

---

## Prompt 5: Customer Feedback Analysis

**Purpose**: Transform raw customer feedback into actionable insights and improvement recommendations.

**Prompt**:
```
Analyze the following customer feedback and synthesize it into actionable insights. This feedback will inform product improvements, service enhancements, and customer experience initiatives.

Feedback Collection Details:
- Source: [SURVEY/Review Site/Support Tickets/Social Media/Email/Interview]
- Collection Period: [DATE RANGE]
- Total Responses: [NUMBER]
- Response Rate (if survey): [PERCENTAGE]

Feedback Content:
[PASTE ALL FEEDBACK HERE - can be individual comments, ratings, or mixed]

Customer Segments Represented:
- Segment A: [DESCRIPTION AND SAMPLE SIZE]
- Segment B: [DESCRIPTION AND SAMPLE SIZE]
- Segment C: [DESCRIPTION AND SAMPLE SIZE]

Company Focus Areas for This Analysis:
1. [FOCUS AREA 1, E.G., "PRODUCT USABILITY"]
2. [FOCUS AREA 2, E.G., "CUSTOMER SERVICE"]
3. [FOCUS AREA 3, E.G., "VALUE PERCEPTION"]
4. [FOCUS AREA 4, E.G., "ONBOARDING EXPERIENCE"]

Please provide:

1. Executive Summary: 3-5 sentences summarizing the overall feedback picture

2. Sentiment Analysis Breakdown:
   - Positive feedback: [PERCENTAGE AND KEY THEMES]
   - Neutral feedback: [PERCENTAGE AND KEY THEMES]
   - Negative feedback: [PERCENTAGE AND KEY THEMES]

3. Theme Analysis by Focus Area:
   For each focus area, identify:
   - Frequency of mentions
   - Common praise points
   - Common complaints
   - Specific examples (verbatim quotes where useful)

4. Top 5 Strengths: What customers love most (with evidence)

5. Top 5 Improvement Opportunities: What needs attention most (with evidence)

6. Unexpected Findings: Surprises in the feedback that warrant attention

7. Segment-Specific Insights: How different customer segments feel differently

8. Competitive Intelligence (if applicable): Any mentions of competitors and how we compare

9. Action Recommendations: Specific, prioritized recommendations for improvement

10. Quick Wins vs. Strategic Initiatives: Categorize recommendations by effort and impact

11. Response Template for Follow-Up: How to acknowledge the feedback publicly (if appropriate)

Format this as a comprehensive report suitable for presentation to leadership and cross-functional teams.
```

**Best Used For**: Quarterly reviews, product planning sessions, customer experience initiatives, service improvement projects, and executive reporting.

**Customization Variables**: Adjust analysis depth based on feedback volume. Add industry benchmarks if available. Include competitive context where relevant.

**Expected Output**: A comprehensive analysis report with clear insights, evidence-based recommendations, and prioritized action items.

---

## Prompt 6: Service Recovery Protocol

**Purpose**: Create systematic approaches for recovering customers after service failures and turning complaints into loyalty.

**Prompt**:
```
Develop a comprehensive service recovery protocol for when our customers experience service failures. This protocol will guide our team in transforming negative experiences into loyalty-building opportunities.

Service Context:
- Service Type: [PRODUCT/SERVICE/PLATFORM/PHYSICAL PRODUCT/etc.]
- Common Failure Points: [LIST KNOWN FAILURE SCENARIOS]
- Customer Expectations: [WHAT CUSTOMERS TYPICALLY EXPECT FROM US]

Failure Scenarios to Address:

Scenario 1: [E.G., "Product Defect or Malfunction"]
- Frequency: [HOW OFTEN THIS HAPPENS]
- Customer Impact: [WHAT THE CUSTOMER EXPERIENCES]
- Recovery Window: [HOW QUICKLY WE MUST RESPOND]

Scenario 2: [E.G., "Delivery Failure"]
...add as many scenarios as relevant

Customer Sentiment Journey:
- Pre-Failure Expectations: [WHAT THEY EXPECTED]
- Failure Point Emotions: [ANGER/FRUSTRATION/DISAPPOINTMENT]
- Recovery Opportunity: [EXACT MOMENT WHEN WE CAN WIN THEM BACK]
- Post-Recovery Potential: [WHAT THEIR LOYALTY CAN BECOME IF HANDLED WELL]

Please create:

1. Service Recovery Philosophy Statement: Our guiding principles for recovery

2. Immediate Response Protocols (by scenario):
   - First response: [WHAT TO SAY AND DO]
   - First hour: [IMMEDIATE ACTIONS]
   - First 24 hours: [RESOLUTION STEPS]
   - Follow-up timeline: [CHECKING IN]

3. Compensation Guidelines Matrix:
   | Severity Level | Impact Description | Compensation Options | Approval Authority |
   |----------------|---------------------|---------------------|--------------------|
   | Low            | [Description]      | [Options]           | [Who approves]     |
   | Medium         | [Description]      | [Options]           | [Who approves]     |
   | High           | [Description]      | [Options]           | [Who approves]     |
   | Critical       | [Description]      | [Options]           | [Who approves]     |

4. Recovery Response Templates:
   - Initial acknowledgment template
   - Apology template (with and without compensation)
   - Resolution confirmation template
   - Follow-up check-in template

5. Empowerment Guidelines: What frontline staff can do without escalation

6. Red Flags to Watch: Warning signs that require immediate escalation

7. Post-Recovery Actions:
   - Internal process improvements triggered by this failure
   - Customer feedback collection
   - VIP treatment for severely impacted customers

8. Recovery Success Metrics:
   - Customer retention rate after recovery
   - Net promoter score change
   - Repeat purchase rate
   - Review/feedback sentiment

This protocol should empower your team while protecting your business.
```

**Best Used For**: Support team training, quality assurance frameworks, customer experience initiatives, and building a recovery-oriented service culture.

**Customization Variables**: Adjust compensation levels based on your business model. Add industry-specific considerations. Include legal and compliance guardrails where needed.

**Expected Output**: A complete service recovery protocol with step-by-step procedures, templates, guidelines, and metrics for implementation.

---

## Prompt 7: Proactive Customer Communication

**Purpose**: Create systems for reaching out to customers before problems arise, building goodwill and preventing issues.

**Prompt**:
```
Design a proactive customer communication strategy that reaches out to customers before problems occur. This will help us build relationships, prevent issues, and demonstrate genuine care for customer success.

Communication Context:
- Product/Service: [NAME]
- Customer Segments to Include: [LIST SEGMENTS]

Proactive Touchpoint Opportunities:

1. Milestone Communications:
   - Customer onboarding completion (Day 7, 30, 90)
   - Subscription renewal reminders (30, 14, 7 days before)
   - Usage milestones (100th order, 1 year anniversary, etc.)
   - Feature adoption milestones

2. Preventive Communications:
   - Seasonal tips related to our product
   - Industry updates that might affect their business
   - Known issues we're proactively addressing
   - Scheduled maintenance notifications

3. Educational Communications:
   - Tips to get more value from the product
   - New feature announcements they haven't tried
   - Best practice guides based on their usage
   - Upcoming training or webinar invitations

4. Personalized Check-Ins:
   - Inactivity triggers (re-engagement)
   - Success story sharing (similar customers)
   - Feedback requests at key moments
   - Health check-in for complex implementations

Please create:

1. Proactive Communication Calendar: 12-month plan with:
   - Touchpoint name
   - Trigger timing
   - Target segment
   - Message objective
   - Key content themes

2. Email Templates for Each Touchpoint:
   Each template should include:
   - Subject line options (3 variants)
   - Opening hook appropriate to segment
   - Core message (why we're reaching out)
   - Value-add content (tips, resources, offers)
   - Clear call to action
   - Personalization placeholders

3. Segmentation Rules: How to match messages to segments

4. Frequency Guidelines: How often to reach out without being annoying

5. Opt-Out Handling: How to respect customer preferences

6. Success Metrics:
   - Engagement rates by touchpoint
   - Issue prevention rates
   - Customer sentiment impact
   - Retention correlation

7. A/B Test Recommendations: What to test to optimize engagement

The goal is to make every customer feel like a valued partner, not a transaction.
```

**Best Used For**: Customer success programs, retention initiatives, onboarding sequences, renewal campaigns, and building customer relationships at scale.

**Customization Variables**: Adjust touchpoints based on your customer lifecycle. Add industry-specific preventive communications. Include compliance requirements for regulated communications.

**Expected Output**: A complete proactive communication system with timing, templates, segmentation rules, and success metrics.

---

## Prompt 8: Support Knowledge Base Article Generator

**Purpose**: Transform support interactions and product knowledge into structured knowledge base articles that empower self-service.

**Prompt**:
```
Create a comprehensive knowledge base article from the following support interaction and product information. This article will help customers self-serve and reduce support ticket volume.

Article Topic:
[WHAT PROBLEM OR QUESTION THIS ARTICLE ADDRESSES]

Product/Service Context:
- Product Name: [NAME]
- Related Features: [FEATURES THIS ARTICLE TOUCHES]
- Version/Update Context: [IF APPLICABLE, E.G., "FOR VERSION 2.0+"]

Support Interaction Summary:
[DESCRIBE THE SUPPORT INTERACTION THAT REVEALED THIS NEED]

Problem Details:
- What customers are trying to achieve: [GOAL]
- What typically goes wrong: [PROBLEM]
- Common error messages: [ERRORS IF ANY]
- Frequency of this question: [HOW OFTEN IT COMES UP]

Solution/Answer:
[DESCRIBE THE FULL SOLUTION OR ANSWER]

Step-by-Step Instructions (if applicable):
1. [STEP 1 with specific detail]
2. [STEP 2 with specific detail]
3. [STEP 3 with specific detail]
...continue as needed

Troubleshooting Variations:
- If [VARIATION A], then [ALTERNATIVE SOLUTION]
- If [VARIATION B], then [ALTERNATIVE SOLUTION]

Related Information:
- Related articles: [LINKS TO RELATED KB ARTICLES]
- Related features: [OTHER FEATURES THAT WORK WITH THIS]
- Related support topics: [COMMON FOLLOW-UP QUESTIONS]

Please create:

1. SEO-Optimized Title: Clear, searchable title with target keywords

2. Quick Summary: 2-3 sentence overview for the article top

3. Problem Statement: Clear description of the issue this solves

4. Step-by-Step Instructions: Numbered, detailed instructions with screenshots placeholders

5. Visual Guides: [DESCRIBE any diagrams, screenshots, or visual elements that would help]

6. Troubleshooting Section: What to try if the main solution doesn't work

7. FAQ Section: 3-5 common follow-up questions with answers

8. Related Resources: Links to related articles, videos, or documentation

9. Feedback Mechanism: How customers can indicate if this was helpful

10. Internal Metadata:
    - Article status: [DRAFT/IN REVIEW/PUBLISHED]
    - Review frequency: [QUARTERLY/ANNUALLY/etc.]
    - Last updated: [DATE]
    - Author/Owner: [NAME]
    - Tags for organization: [TAGS]

Format this as a professional knowledge base article ready for publication.
```

**Best Used For**: Knowledge base creation, support documentation, self-service portals, help center content, and systematic documentation of support solutions.

**Customization Variables**: Adjust technical depth based on product complexity. Add video embed placeholders if applicable. Include accessibility considerations for visually impaired users.

**Expected Output**: A complete, publication-ready knowledge base article with all standard components, SEO optimization, and internal metadata for ongoing maintenance.

---

## Customer Service Prompts Usage Guide

**Building Your Service System**: These prompts work together as a comprehensive customer service system. Start with the FAQ generator to document your knowledge, then use the inquiry response prompts for daily handling, and build escalation protocols for complex cases.

**Quality Consistency**: By using these prompts consistently, you'll maintain service quality even as your team grows or handles high volume periods.

**Continuous Improvement**: Use the feedback analysis prompt regularly to identify patterns and opportunities for proactive improvement.

**Next Steps**: After implementing customer service automation, explore the SOP generator prompts to document your service processes systematically.