// =====================
// FAQ Data
// =====================
const faqs = [
    {
        question: "How do I reset my password?",
        answer: "Click on 'Forgot Password' at the login page and follow the instructions sent to your registered email."
    },
    {
        question: "How do I contact support?",
        answer: "You can contact support via email at support@example.com."
    },
    {
        question: "How do I change my email address?",
        answer: "Go to settings, click on 'Account', and update your registered email."
    }
];

// =====================
// DOM Elements
// =====================
const faqContainer = document.getElementById("faq-container");
const searchInput = document.getElementById("search-input");
const aiContainer = document.getElementById("ai-container");
const aiContent = document.getElementById("ai-content");
const aiLoading = document.getElementById("ai-loading");

// Call Backend API instead of Google directly
const API_URL = "/api/gemini";

// =====================
// FAQ Renderer
// =====================
function renderFaqs(items) {
    faqContainer.innerHTML = items
        .map(faq => `
            <div class="faq">
                <h3>${faq.question}</h3>
                <p>${faq.answer}</p>
            </div>
        `)
        .join("");
}
renderFaqs(faqs);

// =====================
// AI Answer Fetcher
// =====================
async function fetchAIAnswer(query) {
    aiContainer.classList.remove("hidden");
    aiContent.innerHTML = "";
    aiLoading.classList.remove("hidden");

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ query })
        });

        const data = await response.json();
        console.log("AI Response:", data);

        if (!response.ok) {
            throw new Error(data.error || "Error fetching answer");
        }

        aiContent.innerHTML = data.answer || "I couldn't find an answer.";
    } catch (err) {
        aiContent.innerHTML = `<span style="color:red;">Error: ${err.message}</span>`;
    } finally {
        aiLoading.classList.add("hidden");
    }
}

// =====================
// Search Functionality
// =====================
searchInput.addEventListener("input", function () {
    const query = this.value.toLowerCase();
    const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(query)
    );

    renderFaqs(filteredFaqs);

    if (filteredFaqs.length === 0 && query.trim() !== "") {
        fetchAIAnswer(query);
    } else {
        aiContainer.classList.add("hidden");
    }
});
