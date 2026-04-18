const body = document.body;
const themeToggle = document.getElementById("themeToggle");

const form = document.getElementById("crowdForm");
const analyzeBtn = document.getElementById("analyzeBtn");
const resultCard = document.getElementById("resultCard");

const recommendationEl = document.getElementById("recommendation");
const currentCrowdEl = document.getElementById("currentCrowd");
const predictedCrowdEl = document.getElementById("predictedCrowd");
const waitTimeEl = document.getElementById("waitTime");
const routeEl = document.getElementById("route");
const predictionTextEl = document.getElementById("predictionText");
const actionBadgeEl = document.getElementById("actionBadge");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const quickFillButtons = document.querySelectorAll(".quick-fill");
const needSelect = document.getElementById("need");
const assistantSection = document.getElementById("assistant");

const zoneItems = document.querySelectorAll(".zone");
const mapTipText = document.getElementById("mapTipText");

const savedTheme = localStorage.getItem("crowdwise-theme");
if (savedTheme) {
    body.setAttribute("data-theme", savedTheme);
    themeToggle.textContent = savedTheme === "light" ? "☀️" : "🌙";
}

themeToggle.addEventListener("click", () => {
    const currentTheme = body.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    body.setAttribute("data-theme", newTheme);
    localStorage.setItem("crowdwise-theme", newTheme);
    themeToggle.textContent = newTheme === "light" ? "☀️" : "🌙";
});

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

quickFillButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedNeed = button.dataset.need;
        needSelect.value = selectedNeed;
        assistantSection.scrollIntoView({ behavior: "smooth" });
    });
});

zoneItems.forEach((zone) => {
    zone.addEventListener("click", () => {
        zoneItems.forEach((z) => z.classList.remove("active-zone"));
        zone.classList.add("active-zone");

        const zoneName = zone.dataset.zone;

        const tips = {
            "Gate 1": "Gate 1 is often best during low pre-match congestion, but can become crowded quickly close to start time.",
            "Gate 3": "Gate 3 is useful as an alternate access point when central entry flow increases.",
            "Gate 5": "Gate 5 is ideal for smoother movement and is often recommended during exit congestion.",
            "Block A": "Block A represents spectator seating, useful for route balancing from entry to stands.",
            "Food Court": "Food Court zones usually become crowded during mid-innings and timeout phases.",
            "Washroom": "Washroom zones often experience short-term spikes during breaks, especially near food areas.",
            "Medical Camp": "Medical Camp is treated as a priority emergency support point and overrides normal routing logic.",
            "Exit Route": "Exit Route becomes critical during match ending, where staggered movement reduces congestion.",
            "Pitch": "The central pitch acts as the stadium anchor for surrounding zone logic and movement patterns."
        };

        mapTipText.textContent = tips[zoneName] || "CrowdWise uses this zone in its venue intelligence model.";
    });
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    analyzeBtn.textContent = "Analyzing...";
    analyzeBtn.classList.add("loading");

    setTimeout(() => {
        const location = document.getElementById("location").value;
        const need = document.getElementById("need").value;
        const crowd = document.getElementById("crowd").value;
        const phase = document.getElementById("phase").value;
        const priority = document.getElementById("priority").value;

        const result = getRecommendation(location, need, crowd, phase, priority);

        recommendationEl.textContent = result.recommendation;
        currentCrowdEl.textContent = capitalize(crowd);
        predictedCrowdEl.textContent = result.predictedCrowd;
        waitTimeEl.textContent = result.waitTime;
        routeEl.textContent = result.route;
        predictionTextEl.textContent = result.predictionText;

        actionBadgeEl.textContent = result.actionLabel;
        actionBadgeEl.className = "action-badge " + result.actionClass;

        resultCard.classList.remove("updated");
        void resultCard.offsetWidth;
        resultCard.classList.add("updated");

        setTimeout(() => {
            resultCard.classList.remove("updated");
        }, 900);

        analyzeBtn.textContent = "Analyze Situation";
        analyzeBtn.classList.remove("loading");
    }, 650);
});

function getRecommendation(location, need, crowd, phase, priority) {
    let recommendation = "";
    let predictedCrowd = "Medium";
    let waitTime = "8-12 min";
    let route = "Use nearby standard route";
    let predictionText = "";
    let actionLabel = "WAIT";
    let actionClass = "wait";

    if (need === "medical") {
        return {
            recommendation:
                "Medical need takes top priority. Move immediately to the nearest Medical Camp near Block C and alert nearby staff or security.",
            predictedCrowd: "Not Relevant",
            waitTime: "Immediate",
            route: "Nearest path to Medical Camp, Block C",
            predictionText:
                "Emergency support overrides standard crowd optimization. Reach medical assistance without delay.",
            actionLabel: "MOVE NOW",
            actionClass: "move",
        };
    }

    if (need === "entry") {
        if (crowd === "high") {
            recommendation =
                "Entry congestion is heavy near your zone. CrowdWise recommends using Gate 5 for smoother access and better movement into the stadium.";
            route = "Gate 5 → Block B corridor";
            waitTime = "10-15 min";
            predictedCrowd = phase === "before" ? "High" : "Medium";
            predictionText =
                phase === "before"
                    ? "Entry congestion is likely to rise further as match start approaches."
                    : "Entry pressure may remain moderately elevated for the next few minutes.";
            actionLabel = "MOVE NOW";
            actionClass = "move";
        } else if (crowd === "medium") {
            recommendation =
                "Entry flow is manageable right now. Use the nearest open gate, but avoid dense clusters around the main turnstiles.";
            route = "Nearest open gate";
            waitTime = "6-10 min";
            predictedCrowd = phase === "before" ? "High" : "Medium";
            predictionText =
                phase === "before"
                    ? "Crowd build-up is expected shortly before the match begins."
                    : "Crowd flow is likely to remain stable in the short term.";
            actionLabel = phase === "before" ? "MOVE NOW" : "WAIT";
            actionClass = phase === "before" ? "move" : "wait";
        } else {
            recommendation =
                "Entry flow is currently smooth. You can proceed through the nearest gate with minimal delay.";
            route = "Nearest gate";
            waitTime = "2-5 min";
            predictedCrowd = phase === "before" ? "Medium" : "Low";
            predictionText =
                phase === "before"
                    ? "Entry queues may increase soon as more attendees arrive."
                    : "No major entry surge is expected immediately.";
            actionLabel = phase === "before" ? "MOVE NOW" : "WAIT";
            actionClass = phase === "before" ? "move" : "wait";
        }
    }

    if (need === "food") {
        if (phase === "mid" || phase === "timeout") {
            recommendation =
                "Food queues usually rise during breaks. CrowdWise recommends using the North Food Court now or choosing a smaller side kiosk near Block B.";
            route = "Block B side kiosk / North Food Court";
            waitTime = crowd === "high" ? "15-20 min" : "8-12 min";
            predictedCrowd = "High";
            predictionText =
                "Food stalls are expected to get more crowded in the next 5-10 minutes due to break-time movement.";
            actionLabel = "MOVE NOW";
            actionClass = "move";
        } else if (crowd === "high") {
            recommendation =
                "The main food area is already crowded. Choose a smaller side stall instead of the central food court.";
            route = "Side stall near Block B";
            waitTime = "12-18 min";
            predictedCrowd = "High";
            predictionText =
                "Food congestion is likely to stay high unless visitor flow reduces after the current phase.";
            actionLabel = "AVOID";
            actionClass = "avoid";
        } else {
            recommendation =
                "Food access is manageable. You can use the nearest counter, but keep an eye on phase-based crowd surges.";
            route = "Nearest food counter";
            waitTime = "5-9 min";
            predictedCrowd = phase === "mid" || phase === "timeout" ? "High" : "Medium";
            predictionText =
                phase === "mid" || phase === "timeout"
                    ? "Food queue length is likely to increase soon."
                    : "No major food rush is expected immediately.";
            actionLabel = "WAIT";
            actionClass = "wait";
        }
    }

    if (need === "washroom") {
        if (crowd === "high") {
            recommendation =
                "The nearest washroom zone is heavily occupied. Use the East Washroom near Block C for a shorter wait.";
            route = "East Washroom → Block C";
            waitTime = "8-14 min";
            predictedCrowd = phase === "timeout" || phase === "mid" ? "High" : "Medium";
            predictionText =
                "Washroom demand often rises sharply during breaks and timeouts.";
            actionLabel = "MOVE NOW";
            actionClass = "move";
        } else {
            recommendation =
                "Washroom access is currently reasonable. Use the nearest facility, but avoid high-density queues near food courts.";
            route = "Nearest washroom";
            waitTime = "3-7 min";
            predictedCrowd = phase === "timeout" || phase === "mid" ? "Medium to High" : "Low to Medium";
            predictionText =
                phase === "timeout" || phase === "mid"
                    ? "A moderate rise in washroom usage is expected shortly."
                    : "No major crowd increase is expected immediately.";
            actionLabel = "WAIT";
            actionClass = "wait";
        }
    }

    if (need === "exit") {
        if (phase === "ending") {
            recommendation =
                "Match-end exit congestion is expected to rise sharply. CrowdWise recommends exiting early through Gate 5 toward the parking side for smoother movement.";
            route = "Gate 5 → Parking Zone";
            waitTime = crowd === "high" ? "18-25 min" : "10-15 min";
            predictedCrowd = "Very High";
            predictionText =
                "A major surge is expected across exit gates in the next few minutes as spectators leave together.";
            actionLabel = "MOVE NOW";
            actionClass = "move";
        } else if (crowd === "high") {
            recommendation =
                "Exit paths near your zone are crowded. Delay movement briefly or choose a less central gate.";
            route = "Alternate exit via Gate 3 or Gate 5";
            waitTime = "12-18 min";
            predictedCrowd = "High";
            predictionText =
                "Congestion may remain elevated until crowd flow redistributes.";
            actionLabel = "WAIT";
            actionClass = "wait";
        } else {
            recommendation =
                "Exit conditions are manageable. You may proceed through the nearest exit with moderate caution.";
            route = "Nearest safe exit";
            waitTime = "5-8 min";
            predictedCrowd = phase === "ending" ? "High" : "Medium";
            predictionText =
                phase === "ending"
                    ? "Exit congestion will likely rise rapidly soon."
                    : "No severe exit surge is expected immediately.";
            actionLabel = phase === "ending" ? "MOVE NOW" : "WAIT";
            actionClass = phase === "ending" ? "move" : "wait";
        }
    }

    if (priority === "least-crowded" && actionClass !== "avoid") {
        recommendation +=
            " Since your priority is lower congestion, the assistant favors less dense side routes over the most direct path.";
    }

    if (priority === "nearest" && need !== "medical") {
        recommendation +=
            " Since your priority is proximity, the assistant balances lower crowd load with shorter walking distance.";
    }

    if (priority === "fastest" && need !== "medical") {
        recommendation +=
            " Since your priority is speed, the assistant prioritizes faster access over shortest walking distance.";
    }

    return {
        recommendation,
        predictedCrowd,
        waitTime,
        route,
        predictionText,
        actionLabel,
        actionClass,
    };
}

function capitalize(text) {
    if (!text) return "—";
    return text.charAt(0).toUpperCase() + text.slice(1);
}

const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    },
    { threshold: 0.15 }
);

revealItems.forEach((item) => observer.observe(item));