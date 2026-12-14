
// ========================================
// THE DEPARTMENT OF COLEEN AFFAIRS™
// COMPLETE SCRIPT — SUPABASE CONNECTED
// ========================================

// SUPABASE CONNECTION

const SUPABASE_URL = "https://vnofchhzibntfwkafmuj.supabase.co";
const SUPABASE_KEY = "sb_publishable_42vAGHFUMoSbG7_MpfiPsg_0uFnklJS";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Supabase connection initialized.");

// ========================================
// ELEMENTS
// ========================================

const reception = document.getElementById("reception");
const dashboard = document.getElementById("dashboard");
const departmentView = document.getElementById("departmentView");

const enterButton = document.getElementById("enterOffice");
const backButton = document.getElementById("backToOffice");

const departmentNumber = document.getElementById("departmentNumber");
const departmentTitle = document.getElementById("departmentTitle");
const departmentDescription = document.getElementById("departmentDescription");
const departmentContent = document.getElementById("departmentContent");

// ========================================
// DEPARTMENT FILES
// ========================================

const departments = {
    nonsense: {
        number: "DEPARTMENT 001 — GENERAL NONSENSE",
        title: "Department of Nonsense.",
        description: "Handling matters of absolutely no importance.",
        content: `
            <h3>Official Report</h3>
            <p>After extensive investigation, management has determined that this department exists for no particular reason.</p>

            <div class="secret-file">
                <p class="eyebrow">CLASSIFIED DOCUMENT — TOP SECRET</p>
                <h3>FILE NO. 001: A CONFIDENTIAL MATTER</h3>
                <p>This document has been restricted by management.</p>

                <button id="secretFileButton" class="secret-file-button">
                    DECLASSIFY DOCUMENT →
                </button>

                <div id="secretMessage" class="secret-message hidden">
                    <p>Dear Coleen,</p>
                    <p>In the event that you are having a difficult day, please remember that someone out there is very glad you exist.</p>
                    <p>That is all. This document will now self-destruct from embarrassment.</p>
                    <strong>— The Director</strong>
                </div>
            </div>
        `
    },

    comfort: {
        number: "DEPARTMENT 002 — EMOTIONAL SUPPORT",
        title: "Emotional Support Division.",
        description: "A place to breathe. No paperwork required.",
        content: `
            <h3>Notice to All Visitors</h3>
            <p>You are allowed to have bad days. You are allowed to feel tired. You do not need to have everything figured out.</p>
            <p>Take a breath, drink some water, and be a little kinder to yourself.</p>
            <p><strong>Official reminder:</strong> You are doing better than you think.</p>
        `
    },

    archives: {
        number: "DEPARTMENT 003 — THE ARCHIVES",
        title: "The Archives.",
        description: "A collection of things worth keeping.",
        content: `
            <h3>Archive Status: Open</h3>
            <p>This department is reserved for little moments, memories, and things that deserve a permanent place in the records.</p>
            <p class="eyebrow">CURRENT ENTRY</p>
            <h3>Entry No. 001</h3>
            <p>The day you found this little corner of the internet.</p>
        `
    },

    goodnews: {
        number: "DEPARTMENT 004 — OFFICE OF GOOD NEWS",
        title: "Office of Good News.",
        description: "Some announcements are worth making.",
        content: `
            <h3>Official Announcement</h3>
            <p>Management has received confirmation that you deserve good things.</p>
            <p>More peaceful days. More reasons to smile. More moments that make life feel a little lighter.</p>
            <p><strong>This announcement is effective immediately.</strong></p>
        `
    },

    afterhours: {
        number: "DEPARTMENT 005 — AFTER-HOURS OPERATIONS",
        title: "The After-Hours Office.",
        description: "For when the world gets a little too loud.",
        content: `
            <h3>Office Hours: Whenever You Need Us</h3>
            <p>Some thoughts only show up late at night. Some days take a little longer to process.</p>
            <p>There is no deadline here. Take your time. You can always come back.</p>
            <p class="eyebrow">MANAGEMENT REMINDER</p>
            <p>You don't have to carry everything at once.</p>
        `
    },

    suggestions: {
        number: "DEPARTMENT 006 — MANAGEMENT FEEDBACK",
        title: "Suggestion Department.",
        description: "Management is listening. Allegedly.",
        content: `
            <h3>Suggestion Box</h3>
            <p>Management is accepting suggestions, complaints, compliments, and questionable ideas.</p>

            <form id="suggestionForm" class="suggestion-form">
                <label for="suggestionInput">YOUR MESSAGE TO MANAGEMENT</label>

                <textarea
                    id="suggestionInput"
                    name="message"
                    placeholder="Dear Director..."
                    rows="5"
                    maxlength="5000"
                    required
                ></textarea>

                <button id="submitSuggestion" type="submit" class="memo-button">
                    SUBMIT TO MANAGEMENT →
                </button>

                <p id="suggestionStatus" class="suggestion-response hidden"></p>
            </form>
        `
    }
};

// ========================================
// ENTER THE OFFICE
// ========================================

if (enterButton) {
    enterButton.addEventListener("click", () => {
        reception.classList.add("hidden");
        dashboard.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ========================================
// OPEN DEPARTMENTS
// ========================================

document.querySelectorAll(".department-card").forEach(card => {
    card.addEventListener("click", () => {
        const id = card.dataset.department;
        const department = departments[id];

        if (!department) return;

        departmentNumber.textContent = department.number;
        departmentTitle.textContent = department.title;
        departmentDescription.textContent = department.description;
        departmentContent.innerHTML = department.content;

        dashboard.classList.add("hidden");
        departmentView.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});

// ========================================
// BACK TO DASHBOARD
// ========================================

if (backButton) {
    backButton.addEventListener("click", () => {
        departmentView.classList.add("hidden");
        dashboard.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ========================================
// RANDOM NOTICE BOARD MEMOS
// ========================================

const memos = [
    {
        title: "Important Office Announcement",
        message: "Management would like to remind Miss Coleen that she is not required to be productive, cheerful, or impressive every single day."
    },
    {
        title: "A Rather Urgent Reminder",
        message: "Miss Coleen is hereby reminded that she deserves good things, soft mornings, peaceful evenings, and absolutely no unnecessary stress."
    },
    {
        title: "Management Has Reached a Conclusion",
        message: "After reviewing the available evidence, the Director has concluded that Miss Coleen is, in fact, very easy to appreciate."
    },
    {
        title: "Workplace Safety Notice",
        message: "Please remember to drink water, eat properly, rest your eyes, and avoid being too hard on yourself. These instructions are mandatory. (Not really, but please.)"
    },
    {
        title: "Unexpected Positive Report",
        message: "Someone somewhere is probably smiling right now because you exist. Management considers this a significant achievement."
    },
    {
        title: "A Message From Management",
        message: "You don't have to reply to this website, complete any tasks, or prove anything. Just being here is enough."
    }
];

let lastMemoIndex = 0;

const newMemoButton = document.getElementById("newMemo");

if (newMemoButton) {
    newMemoButton.addEventListener("click", () => {
        let randomIndex;

        do {
            randomIndex = Math.floor(Math.random() * memos.length);
        } while (randomIndex === lastMemoIndex);

        lastMemoIndex = randomIndex;

        const memo = memos[randomIndex];

        document.getElementById("memoTitle").textContent = memo.title;
        document.getElementById("memoMessage").textContent = memo.message;

        document.getElementById("memoNumber").textContent =
            `NOTICE BOARD — MEMO #${String(randomIndex + 1).padStart(3, "0")}`;
    });
}

// ========================================
// CLASSIFIED FILE BUTTON
// ========================================

document.addEventListener("click", (event) => {
    const secretButton = event.target.closest("#secretFileButton");

    if (!secretButton) return;

    const secretMessage = document.getElementById("secretMessage");

    if (!secretMessage) return;

    secretMessage.classList.remove("hidden");
    secretButton.textContent = "✓ FILE SUCCESSFULLY DECLASSIFIED";
    secretButton.disabled = true;
});

// ========================================
// SUPABASE SUGGESTION SUBMISSION
// ========================================

document.addEventListener("submit", async (event) => {
    if (event.target.id !== "suggestionForm") return;

    event.preventDefault();

    const form = event.target;
    const input = form.querySelector("#suggestionInput");
    const button = form.querySelector("#submitSuggestion");
    const status = form.querySelector("#suggestionStatus");

    const message = input.value.trim();

    if (!message) {
        status.textContent = "Please write a message first.";
        status.classList.remove("hidden");
        return;
    }

    button.disabled = true;
    button.textContent = "SENDING TO MANAGEMENT...";

    status.classList.remove("hidden");
    status.textContent = "Submitting your message...";

    try {
        const { error } = await db
            .from("suggestions")
            .insert([{ message: message }]);

        if (error) {
            console.error("Supabase submission error:", error);
            status.textContent =
                "Submission failed. Please try again later.";

            button.disabled = false;
            button.textContent = "SUBMIT TO MANAGEMENT →";
            return;
        }

        form.reset();

        status.textContent =
            "Your message has been safely delivered to management. Thank you, Coleen.";

        button.textContent = "✓ SUBMISSION RECEIVED";

    } catch (error) {
        console.error("Unexpected submission error:", error);

        status.textContent =
            "Something went wrong. Please try again later.";

        button.disabled = false;
        button.textContent = "SUBMIT TO MANAGEMENT →";
    }
});

console.log("The Department of Coleen Affairs™ is officially operational.");
