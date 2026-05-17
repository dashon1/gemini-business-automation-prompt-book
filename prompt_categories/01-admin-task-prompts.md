# Admin Task Prompts

## Streamline Your Daily Operations with AI-Powered Efficiency

The following eight prompts transform Gemini into your administrative assistant, handling scheduling, data organization, meeting management, and routine business tasks with precision and professionalism.

---

## Prompt 1: Weekly Meeting Summary Generator

**Purpose**: Transform raw meeting notes into professional summaries with action items and follow-ups.

**Prompt**:
```
Analyze the following meeting notes and create a structured weekly summary report. For each meeting discussed, identify:

1. Key Discussion Points: What were the main topics covered?
2. Decisions Made: What was agreed upon or decided during the meeting?
3. Action Items: What specific tasks were assigned, to whom, and what is the deadline?
4. Follow-Up Questions: What remains unresolved that requires further discussion?

Format the output as a professional weekly summary with clear headings, bullet points, and a prioritized action item list at the end.

Meeting Notes:
[PASTE YOUR RAW MEETING NOTES HERE]

Ensure the summary is professional, concise, and actionable. Use appropriate business language throughout.
```

**Best Used For**: Weekly team meetings, client calls, project standups, board meetings, and any recurring meeting where you need to track decisions and accountability.

**Customization Variables**: Replace `[PASTE YOUR RAW MEETING NOTES HERE]` with your actual meeting notes. You can also specify the meeting type (internal team, client, board) to adjust the formality level.

**Expected Output**: A formatted document with clearly organized sections, bulleted lists, and a prioritized action item table with owner and deadline columns.

---

## Prompt 2: Daily Schedule Optimizer

**Purpose**: Analyze your tasks and calendar to recommend the optimal schedule for maximum productivity.

**Prompt**:
```
I have the following tasks to complete today and a meeting schedule that I must work around. Please analyze my workload and create an optimized daily schedule that maximizes productivity while respecting the meeting times.

My Working Hours: [YOUR WORKING HOURS, E.G., 9 AM TO 6 PM]
Meeting Schedule:
[LIST YOUR MEETINGS WITH TIMES]

Tasks to Complete:
[LIST ALL TASKS WITH ESTIMATED TIME REQUIRED]

Priorities:
1. [HIGHEST PRIORITY TASK]
2. [SECOND PRIORITY]
3. [THIRD PRIORITY]
etc.

My Energy Patterns: [DESCRIBE WHEN YOU WORK BEST, E.G., "MORNINGS ARE MY PEAK PRODUCTIVITY TIME"]

Please create:
1. An hour-by-hour schedule with specific time blocks
2. Notes on why certain tasks are scheduled at specific times
3. Buffer time recommendations between demanding tasks
4. A final checklist of all tasks with checkboxes

Format this as a professional daily planner document.
```

**Best Used For**: Daily planning, week-on-a-page organization, project managers juggling multiple deadlines, and entrepreneurs managing their own schedules.

**Customization Variables**: Fill in your working hours, meetings, tasks, priorities, and energy patterns for personalized recommendations. Adjust the time blocks based on whether you prefer 25-minute focus sprints or 90-minute deep work sessions.

**Expected Output**: A detailed hourly schedule with color-coded task categories, energy management notes, and a printable checklist format.

---

## Prompt 3: Business Document Summarizer

**Purpose**: Extract key information from lengthy documents and present it in digestible formats.

**Prompt**:
```
I need you to read the following document and provide a comprehensive summary that I can use for business decision-making.

Document Type: [CONTRACT/REPORT/Email/MEETING MINUTES/PROPOSAL]

Original Document:
[PASTE DOCUMENT CONTENT HERE]

Please provide:

1. Executive Summary (3-5 sentences): What is this document about in plain language?

2. Key Points (bullet list): The most important information I need to know

3. Action Items: What specifically needs to be done based on this document

4. Important Dates and Deadlines: Any dates mentioned in the document

5. Key People Involved: Names and their roles or positions mentioned

6. Questions to Follow Up: Anything unclear that requires clarification

7. Risk Assessment: Any potential concerns or red flags I should be aware of

Format the output for quick scanning and business use. Use clear headings and structured lists.
```

**Best Used For**: Contract reviews, proposal assessments, meeting minutes from others, legal document previews, and any situation where you need to quickly understand a document's contents.

**Customization Variables**: Specify the document type to adjust the analysis framework. Add industry-specific context if needed (e.g., "This is for a software development contract" or "This is a healthcare-related document").

**Expected Output**: A structured document with executive summary, key points, action items, dates, people, questions, and risk assessment sections.

---

## Prompt 4: Data Entry Automation Assistant

**Purpose**: Transform unstructured data into organized, formatted spreadsheets or database-ready formats.

**Prompt**:
```
I have the following raw data that needs to be organized and formatted for [SPREADSHEET/DATABASE/REPORT] use. Please organize this data with appropriate categories, remove duplicates, and format it professionally.

Raw Data:
[PASTE YOUR UNSTRUCTURED DATA HERE]

Data Type Examples:
- Customer information
- Product inventory
- Financial transactions
- Contact lists
- Survey responses

Please organize this data by:

1. Identifying and removing any duplicate entries
2. Categorizing information into logical groups
3. Standardizing formats (dates, phone numbers, addresses, etc.)
4. Creating a suggested structure with column headers
5. Providing the data in both formatted list and tabular format

Additional Requirements:
[ANY SPECIFIC FORMATTING REQUIREMENTS]

Please output:
1. A clean, formatted version of the data
2. Suggested column headers for spreadsheet use
3. A summary of changes made (duplicates removed, format corrections, etc.)
4. Any data quality issues that should be addressed
```

**Best Used For**: CRM data cleanup, inventory lists, customer database organization, survey response compilation, and any situation requiring structured data from messy sources.

**Customization Variables**: Specify the target format (Excel, Google Sheets, database, CRM system) and any specific formatting requirements. Mention if you have industry-specific data (medical, legal, financial) that requires specialized handling.

**Expected Output**: Clean, formatted data ready for import into spreadsheets or databases, along with documentation of changes made.

---

## Prompt 5: Meeting Agenda Builder

**Purpose**: Create professional, comprehensive meeting agendas that keep discussions focused and productive.

**Prompt**:
```
Create a professional meeting agenda for the following meeting:

Meeting Title: [NAME OF MEETING]
Meeting Type: [TEAM STANDUP/PROJECT REVIEW/CLIENT CALL/BOARD MEETING/BRAINSTORMING SESSION/etc.]
Date and Time: [DATE AND TIME]
Duration: [LENGTH OF MEETING]
Location/Virtual Link: [PHYSICAL LOCATION OR VIDEO CONFERENCE LINK]
Facilitator: [NAME OF PERSON LEADING THE MEETING]
Attendees: [LIST OF PARTICIPANTS WITH THEIR ROLES]

Meeting Objectives:
1. [PRIMARY OBJECTIVE]
2. [SECONDARY OBJECTIVE]
etc.

Topics to Cover:
1. [TOPIC 1]
2. [TOPIC 2]
etc.

Pre-Meeting Preparation Required:
[WHAT ATTENDEES SHOULD DO BEFORE THE MEETING]

Please create a professional agenda document that includes:

1. Meeting header with all logistical information
2. Meeting objectives stated clearly
3. A timed agenda with specific time allocations for each topic
4. Pre-meeting preparation checklist
5. Supporting materials needed (documents to review, data to prepare, etc.)
6. Expected outcomes for each agenda item
7. Any pre-read materials attendees should review

Format this as a professional meeting agenda that can be distributed to all participants.
```

**Best Used For**: Team meetings, project kickoffs, client presentations, board meetings, strategy sessions, and any organized business meeting.

**Customization Variables**: Adjust the meeting type and tone (formal board meeting vs. casual team standup). Add industry-specific agenda items as needed. Include any compliance or documentation requirements.

**Expected Output**: A complete, professionally formatted meeting agenda ready for distribution to participants, including timing and preparation notes.

---

## Prompt 6: Project Timeline Generator

**Purpose**: Transform project requirements into detailed, visual timelines with milestones and deliverables.

**Prompt**:
```
I need you to create a comprehensive project timeline for the following project. Please analyze the scope and create a realistic timeline with milestones, deliverables, and key dates.

Project Name: [PROJECT NAME]
Project Manager: [NAME]
Start Date: [START DATE]
Target End Date: [END DATE OR DEADLINE]
Total Duration: [NUMBER OF WEEKS OR MONTHS]

Project Overview:
[Brief description of what the project entails]

Key Deliverables:
1. [DELIVERABLE 1]
2. [DELIVERABLE 2]
etc.

Resources Available:
- Team Size: [NUMBER OF PEOPLE]
- Budget: [BUDGET IF APPLICABLE]
- Key Team Members: [NAMES AND ROLES]

Constraints and Risks:
1. [CONSTRAINT OR RISK 1]
2. [CONSTRAINT OR RISK 2]
etc.

Please create:

1. A phased project timeline with distinct phases
2. For each phase: start date, end date, key activities, and deliverables
3. Major milestones with specific dates
4. A Gantt-style visual representation using text/ASCII art
5. Critical path items that cannot be delayed
6. Buffer time recommendations for high-risk tasks
7. Dependencies between tasks and phases
8. Weekly breakdown of activities
9. A project milestone tracker format

Format this as a professional project management document.
```

**Best Used For**: Project planning, proposal development, client presentations, internal project kickoffs, and any situation requiring structured project planning.

**Customization Variables**: Adjust the timeline granularity based on project complexity. Add stakeholder review periods if needed. Include resource allocation if critical to the project.

**Expected Output**: A complete project timeline document with phases, milestones, deliverables, visual timeline representation, and weekly breakdown.

---

## Prompt 7: Business Communication Composer

**Purpose**: Draft professional business communications for various administrative purposes.

**Prompt**:
```
Draft the following business communication for me:

Communication Type: [EMAIL/MEMO/INTERNAL ANNOUNCEMENT/CLIENT UPDATE/TEAM NOTIFICATION]

Tone: [FORMAL/CONVERSATIONAL/PERSUASIVE/FIRMLY PROFESSIONAL]

Subject/Topic: [SUBJECT LINE OR MAIN TOPIC]

Key Message(s) to Convey:
1. [MESSAGE 1]
2. [MESSAGE 2]
etc.

Recipient Information:
- To: [AUDIENCE/GROUP NAME]
- Their Relationship to You: [CLIENT/COLLEAGUE/TEAM MEMBER/MANAGEMENT/etc.]
- What They Likely Care About: [WHAT MOTIVATES OR CONCERNS THEM]

Call to Action (if any): [WHAT SPECIFIC ACTION DO YOU WANT THE RECIPIENT TO TAKE?]

Timing/Context:
- When this should be sent: [TIMING INFORMATION]
- Any relevant background context: [CONTEXT IF NEEDED]

Please draft this communication with:
1. An appropriate opening that establishes rapport or context
2. Clear, concise body content that covers all key messages
3. An effective call to action
4. A professional closing
5. Suggested subject line (if applicable)
6. Any recommended attachments or follow-up actions

Format as a ready-to-send communication that requires only your personal touches.
```

**Best Used For**: Internal announcements, client updates, team notifications, policy communications, meeting requests, and any routine business correspondence.

**Customization Variables**: Adjust the tone and formality based on your organizational culture and the recipient relationship. Add any company-specific language or branding as needed.

**Expected Output**: A complete, ready-to-personalize business communication with appropriate structure and professional language.

---

## Prompt 8: Policy and Procedure Document Draft

**Purpose**: Create standardized policies and procedures for business operations.

**Prompt**:
```
I need you to draft a comprehensive policy and procedure document for the following business process:

Document Type: [POLICY/PROCEDURE/GUIDELINES/OPERATING MANUAL]

Title: [NAME OF THE POLICY OR PROCEDURE]

Purpose Statement: [WHY THIS POLICY/PROCEDURE EXISTS]

Scope: [WHO THIS APPLIES TO AND IN WHAT CIRCUMSTANCES]

Key Stakeholders:
- Primary Owner: [PERSON OR DEPARTMENT RESPONSIBLE]
- Affected Parties: [WHO WILL BE IMPACTED BY THIS POLICY]
- Approving Authority: [WHO MUST APPROVE THIS DOCUMENT]

Process Overview:
[Brief description of what this process involves]

Step-by-Step Procedure:
1. [STEP 1]
2. [STEP 2]
etc.

Requirements and Standards:
1. [REQUIREMENT 1]
2. [REQUIREMENT 2]
etc.

Exceptions and Edge Cases:
1. [EXCEPTION OR EDGE CASE 1]
2. [EXCEPTION OR EDGE CASE 2]
etc.

Compliance and Documentation:
- Required Records: [WHAT MUST BE DOCUMENTED]
- Reporting Requirements: [ANY REQUIRED REPORTS OR REVIEWS]
- Review Frequency: [HOW OFTEN SHOULD THIS BE REVIEWED]

Please create a professional policy document that includes:

1. Title and document metadata (version, date, owner, approval status)
2. Purpose and scope statements
3. Definitions of key terms
4. Detailed step-by-step procedure
5. Roles and responsibilities
6. Requirements and standards
7. Exceptions and how to handle them
8. Documentation and compliance requirements
9. Related documents and references
10. Version history and approval signatures section

Format this as a formal policy document following standard documentation conventions.
```

**Best Used For**: HR policies, operational procedures, quality standards, compliance documentation, and any formal business process requiring standardization.

**Customization Variables**: Add industry-specific requirements if applicable (HIPAA for healthcare, SOC 2 for tech, financial regulations, etc.). Include any legal or compliance references as needed.

**Expected Output**: A complete, professionally formatted policy document ready for review and implementation, including all standard sections and approval mechanisms.

---

## Usage Tips for Admin Prompts

**Maximizing Effectiveness**: These prompts work best when you provide detailed context. The more specific information you include about your situation, preferences, and constraints, the more tailored the outputs will be.

**Iteration and Refinement**: Start with the basic prompt, review the output, and then ask Gemini to adjust specific elements. For example: "Please make this more concise" or "Add more detail to the action items section."

**Integration**: Combine multiple prompts for complex workflows. For example, use the Meeting Agenda Builder, then feed those notes into the Weekly Meeting Summary Generator after the meeting.

**Personalization**: Add your company name, branding preferences, and organizational style to make outputs more aligned with your business voice.

---

## Next Steps

After mastering these admin prompts, explore the Content Repurposing Prompts to extend the value of your content across multiple channels and formats.