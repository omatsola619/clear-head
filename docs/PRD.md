# Job Application Tracker — PRD (Version 1)

**Document status:** Source of truth for Version 1
**Product type:** Web application
**Primary platform:** Desktop and laptop browsers
**Product principle:** Keep job hunting organized with the fewest features necessary.

---

## 1. Problem Statement

People apply for jobs through many places, including LinkedIn, company websites, and job boards. Details end up scattered across emails, notes, and browser tabs. As a result, job seekers can forget where they applied, lose track of application status, and overlook interview details.

The Job Application Tracker gives users one simple place to record each application, see its current status, and keep interview details with it.

**Core problem to solve:** A job seeker needs to know which jobs they applied for and what is happening with each application, without maintaining scattered notes or spreadsheets.

**Version 1 outcome:** A user can record an application, find it later, update its status, and see any interview details attached to it.

## 2. Target Users

The product is for people actively applying for jobs, especially:

- Recent graduates applying for their first jobs.
- Experienced professionals looking for a new role.
- People changing careers.
- Unemployed people applying to multiple companies.
- Employed professionals exploring other opportunities.

### Main user needs

Users need to:

1. Record a job application quickly.
2. See all their applications in one place.
3. Know the current status of each application.
4. Keep interview date and time details with the right application.
5. Find an application by company or job title.

## 3. Core Features Required for the MVP

Only the features below are in Version 1.

### 3.1 Create an application manually

Users can add an application through a short form.

Required information:
- Company name.
- Job title.
- Where the job was found (job source).
- Date applied.

Optional information:
- Link to the job post.
- Interview date and time.
- Notes.

The status defaults to **Applied**. If the user starts adding an application from a particular status column, that status can be selected automatically.

### 3.2 View applications on a simple status board

The main screen shows applications grouped into four statuses:

1. Applied
2. Interviewing
3. Offer
4. Rejected

Each application card shows the company, job title, and date applied. If an interview date has been added, the card also shows that date.

Users can change a status using a simple status selector in the application details. Version 1 does not require drag-and-drop.

### 3.3 Open and edit application details

Users can open an application to view its saved details. They can edit any field, change its status, add or update interview details, and update notes.

### 3.4 Delete an application safely

Users can delete an application after confirming the action. The confirmation helps prevent accidental deletion.

### 3.5 Search applications

Users can search by company name or job title. The visible list updates to show matching applications. Clearing the search restores all applications.

### 3.6 Save data reliably and privately

Applications must still be available after the user refreshes the page or returns later. Each user's applications must be private to that user. The app needs an appropriate sign-in and data-storage approach before launch.

### 3.7 Basic usability and error feedback

The app must validate required fields, explain what needs fixing, and tell users when saving fails. Empty columns should explain how to add the first application. The website should work on common desktop and laptop screen sizes and remain usable in a smaller browser window.

## 4. Features for Later — Not in Version 1

These features are deliberately excluded from the MVP:

- Drag-and-drop status changes.
- Filters by status, date applied, or job source.
- Statistics cards and a separate Insights page.
- Interview-rate calculations and application-history tracking.
- Charts and graphs.
- Follow-up reminders and notifications.
- Automatic email imports or email integration.
- Job-board integrations.
- Automatic extraction of job details from a pasted link.
- Resume or other file uploads and storage.
- AI-powered assistance.
- Job discovery and job recommendations.
- A dedicated mobile app.
- Extra dashboards or navigation pages.
- Advanced settings and preferences.
- Cross-device mobile synchronization beyond the shared account data required by the web app.

The MVP is an **application tracker**, not a job marketplace, automated assistant, or analytics product.

## 5. User Flows

### Flow A: Add a job application

1. The user opens the application board.
2. The user selects **Add application**.
3. The app displays the application form.
4. The user enters the company name, job title, job source, and date applied.
5. The user may add a job link, interview details, or notes.
6. The user selects **Save**.
7. The app checks that all required fields are complete.
8. If information is missing, the app explains what needs to be fixed and does not save yet.
9. If the information is valid, the app saves the application.
10. The new application appears in the **Applied** column, unless another starting status was selected.
11. The app shows a success message or other clear confirmation.

### Flow B: View an application

1. The user opens the board.
2. The user finds the relevant card.
3. The user selects the card.
4. The app opens the application details.
5. The user reviews the company, job title, source, date applied, status, job link, interview details, and notes that have been saved.

### Flow C: Change an application's status

1. The user opens the application card.
2. The app displays its details and current status.
3. The user selects a new status: Applied, Interviewing, Offer, or Rejected.
4. The user saves the change if the interface requires it.
5. The app stores the new status.
6. The application appears under the new status on the board.
7. The app confirms the change. If saving fails, the old saved status remains and the user sees an error.

### Flow D: Record or update an interview

1. The user opens an application.
2. The user selects **Edit** or the interview fields.
3. The user enters or changes the interview date and time, if known.
4. The user saves the changes.
5. The app stores the interview details with that application.
6. The details view and application card show the updated information.

Version 1 stores interview details but does not send reminders.

### Flow E: Find an application

1. The user opens the board.
2. The user types a company name or job title into the search field.
3. The board shows matching applications.
4. The user opens the matching card to view or edit it.
5. The user clears the search to see all applications again.

### Flow F: Edit application details

1. The user opens an application.
2. The user selects **Edit**.
3. The app displays the saved information in an editable form.
4. The user changes one or more fields.
5. The user saves the changes.
6. The app validates and stores the updated information.
7. The board and details view show the saved changes.

### Flow G: Delete an application

1. The user opens an application.
2. The user selects **Delete**.
3. The app asks the user to confirm.
4. The user confirms deletion or cancels.
5. If confirmed, the app deletes the application and removes its card from the board.
6. If cancelled, the application remains unchanged.

## 6. Screen List for the MVP

The MVP should have only these screens or views.

### 6.1 Sign-in / account access

Allows a user to sign in and access only their own applications. The exact sign-in method is a technical decision, but authentication and private user data are required if the app supports multiple users.

### 6.2 Application board

The main workspace. It contains:
- The page title.
- A search field.
- An **Add application** action.
- Four status columns: Applied, Interviewing, Offer, Rejected.
- Application cards in the relevant columns.
- Clear empty states for columns with no applications.

No statistics row, Insights navigation item, or filters are required in Version 1.

### 6.3 Add / edit application form

A form used to create an application or change its saved information. It contains:
- Company name (required).
- Job title (required).
- Job source (required).
- Date applied (required).
- Job post link (optional).
- Status (defaults to Applied).
- Interview date (optional).
- Interview time (optional).
- Notes (optional).
- Save and Cancel actions.

The add and edit forms can be the same reusable view.

### 6.4 Application details view

A modal, side panel, or page that shows the saved application details and provides actions to edit, change status, and delete the application.

### Screens explicitly not needed

There is no separate Insights page, settings page, notification center, job discovery page, resume library, or mobile app in Version 1.

## 7. Data the App Stores (Plain Language)

For every application, the app stores:

- **Application reference:** A unique identifier so the app can tell applications apart.
- **Owner:** Which user owns the application.
- **Company name:** The company the user applied to.
- **Job title:** The role the user applied for.
- **Job source:** Where the user found the job, such as LinkedIn or a company website.
- **Date applied:** The date the user submitted the application.
- **Current status:** Applied, Interviewing, Offer, or Rejected.
- **Job post link:** Optional link to the original job listing.
- **Interview date:** Optional date for an interview.
- **Interview time:** Optional time for an interview.
- **Notes:** Optional text the user wants to keep with the application.
- **Date created:** When the record was first added.
- **Date last updated:** When the record was last changed.

The app also needs account information to identify users securely. The exact account fields depend on the chosen sign-in provider and should not be duplicated unnecessarily.

### Data rules

- Company name, job title, job source, and date applied are required.
- An application has exactly one current status.
- Interview details belong to the relevant application.
- Data remains saved after refreshing or returning to the app.
- A user must never be able to view or change another user's applications.
- Deleting an application removes it from the user's board and stored application list.
- The app does not need to remember every past status change in Version 1 because interview-rate history is out of scope.

## 8. How It Works: Sources and Metrics

### 8.1 Where the information comes from

Version 1 uses **manual entry**. The user is the source of application information.

- The user types in the company name, job title, source, and application date.
- The user may paste the job listing link, but the app does not read or extract information from it.
- The user updates the status when they learn something from the employer.
- The user adds interview dates and times when they receive those details.
- The app does not connect to email, LinkedIn, job boards, or other external services.

### 8.2 How the board is organized

The app groups each application by its current status. When a user changes a status, the app saves the new value and displays the application in the corresponding column.

### 8.3 Metrics in Version 1

Version 1 has **no analytics dashboard or calculated success metrics**. The useful information is the saved application list, its status grouping, and any interview date shown on a card.

Product success can be assessed after launch by checking:
- **First application added:** Whether a new user records at least one application.
- **Repeat usage:** Whether users return and continue managing their applications.
- **Applications recorded:** How many applications active users record.
- **Status updates:** Whether users update statuses as their job search progresses.
- **Retention:** Whether users return after their first week and first month.

These are measures of product usage, not features users need to see in the app. Numeric targets should be chosen after baseline usage data is available.

## 9. Scope Cuts: What Was Removed and Why

The original PRD included more functionality than is needed to prove the main value. The following items have been removed from Version 1.

| Removed or reduced item | Decision for Version 1 | Why it was cut |
|---|---|---|
| Six statistics cards | Move to later | Users can manage applications without a metrics row. It adds calculations and UI work before the core workflow is proven. |
| Separate Insights page | Move to later | It duplicates information that can be added after the basic tracker is useful. |
| Interview-rate calculation | Move to later | It requires extra rules and tracking whether an application ever reached the interview stage. Not necessary to track current status. |
| Drag-and-drop | Use a status selector instead | A selector is simpler to build, easier to use with a keyboard, and still lets users change status. |
| Filters by status, date, and source | Move to later | Search by company or job title is enough for the first version. The board already groups applications by status. |
| Advanced search and combined filters | Move to later | Multiple filter combinations add complexity without being essential to the core problem. |
| Settings page | Remove from MVP | No specific setting is essential to the first release. Account access can be handled in the account screen or sign-in provider. |
| Separate notification controls | Move to later | Notifications are not included in the MVP. |
| Interview reminders | Move to later | Storing interview details is useful on its own; sending reminders adds notification scheduling and delivery work. |
| Automatic email imports and email integration | Move to later | Requires permissions, integrations, and handling email formats. Manual entry is sufficient to test demand. |
| Job-board integrations | Move to later | Not required to record and manage applications. |
| Automatic job-detail extraction from links | Move to later | Adds parsing and reliability concerns. A pasted link is stored only as a reference. |
| Resume and file storage | Move to later | The core problem is tracking applications, not managing documents. |
| AI features | Move to later | AI is not necessary for recording, finding, or updating applications. |
| Job discovery and recommendations | Move to later | This would turn the product into a broader job-search product instead of a focused tracker. |
| Dedicated mobile app | Move to later | The first release is a desktop/laptop web app. A separate mobile app increases development and testing scope. |
| Extra dashboards and navigation pages | Remove from MVP | Keep the interface focused on the board and application details. |
| Historical status tracking | Move to later | Only needed for analytics such as interview rate; the MVP needs the current status only. |

### What stays because it is essential

The MVP keeps manual application entry, a four-status board, application details and editing, status changes, interview date/time fields, search by company or job title, deletion with confirmation, persistent storage, and private user accounts. Together, these are the smallest practical set that solves the core problem.

## 10. MVP Acceptance Checklist

Version 1 is ready when all of the following are true:

- A user can sign in and access only their own records.
- A user can create an application with all required fields.
- The application appears in the correct status column.
- The board shows exactly four statuses: Applied, Interviewing, Offer, and Rejected.
- A card shows the company, job title, and date applied; an interview date appears when one is saved.
- A user can open and edit every application field.
- A user can change an application's status without drag-and-drop.
- A user can search by company name or job title and clear the search.
- A user can delete an application after confirming.
- Data remains available after a browser refresh and a later visit.
- Required-field validation and clear save-error feedback work.
- The interface is usable on common desktop and laptop browsers.
- No feature listed as later work is added to Version 1.

## 11. Decisions to Finalize Before Development

These are implementation decisions, not permission to expand scope:

1. **Sign-in method:** Choose a simple, secure authentication approach.
2. **Database and hosting:** Choose persistent storage and hosting for the web app.
3. **Job source field:** Decide whether users choose from a short list or type their own source. Keep the interaction simple.
4. **Interview date and time:** Decide whether users may save only a date, only a time, or must provide both. The default recommendation is to allow either field to remain empty.
5. **Application form presentation:** Choose a modal, side panel, or dedicated form view.
6. **Deletion behavior:** Confirm that deletion is permanent and requires confirmation.

These choices should not add features beyond the defined MVP.

## 12. Final Product Definition

Version 1 is a simple web-based job application tracker. Users manually record job applications, view them in four status columns, search by company or job title, edit details, store interview information, change status, and delete records safely. The app saves records between visits and keeps each user's data private.

**Everything else is later work.** The priority is to prove that people will consistently use one simple place to keep track of the jobs they have applied for.
