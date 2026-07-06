const stages = [
  { icon: "1", title: "Restore dependencies", meta: "NuGet and package cache checked", status: "Done" },
  { icon: "2", title: "Build application", meta: "Static bundle prepared for artifact", status: "Done" },
  { icon: "3", title: "Run quality checks", meta: "Required files and references validated", status: "Done" },
  { icon: "4", title: "Publish artifact", meta: "Site artifact available for release", status: "Ready" }
];

const workItems = [
  { title: "Add checkout observability", owner: "Maya", state: "In progress" },
  { title: "Improve catalog search filters", owner: "Dev", state: "Review" },
  { title: "Document release rollback steps", owner: "Sam", state: "Done" },
  { title: "Tune product image caching", owner: "Nora", state: "Ready" }
];

const releases = [
  { date: "09:10", title: "Build 2026.07.06.3 completed", detail: "Artifact published from Validate stage" },
  { date: "10:00", title: "QA deployment scheduled", detail: "Smoke tests run after approval" },
  { date: "14:30", title: "Production window", detail: "Release gate checks service health first" }
];

function getBuildMessage(date = new Date()) {
  return `Build configured on ${date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  })}`;
}

function renderPipeline() {
  const container = document.querySelector("#pipelineStages");
  container.innerHTML = stages.map((stage) => `
    <li>
      <span class="stage-icon">${stage.icon}</span>
      <span>
        <span class="stage-title">${stage.title}</span>
        <span class="stage-meta">${stage.meta}</span>
      </span>
      <span class="status success">${stage.status}</span>
    </li>
  `).join("");
}

function renderWorkItems() {
  const container = document.querySelector("#workItems");
  container.innerHTML = workItems.map((item) => `
    <article class="work-item">
      <strong>${item.title}</strong>
      <span>${item.owner} - ${item.state}</span>
    </article>
  `).join("");
}

function renderReleaseTimeline() {
  const container = document.querySelector("#releaseTimeline");
  container.innerHTML = releases.map((release) => `
    <article class="release">
      <time>${release.date}</time>
      <div>
        <strong>${release.title}</strong>
        <span class="stage-meta">${release.detail}</span>
      </div>
    </article>
  `).join("");
}

function refreshMetrics() {
  const buildHealth = 94 + Math.floor(Math.random() * 6);
  const openPrs = 4 + Math.floor(Math.random() * 7);
  const completedPoints = 36 + Math.floor(Math.random() * 18);
  const states = ["Ready", "Queued", "Approved"];

  document.querySelector("#buildHealth").textContent = `${buildHealth}%`;
  document.querySelector("#pullRequests").textContent = String(openPrs);
  document.querySelector("#sprintPoints").textContent = `${completedPoints}/60`;
  document.querySelector("#deploymentState").textContent = states[Math.floor(Math.random() * states.length)];
}

function updateComplianceGates(score) {
  const gateList = document.querySelector("#gateList");
  if (!gateList) return;

  const gates = gateList.querySelectorAll(".gate-item");
  const totalGates = gates.length;
  // More gates pass when the score is lower.
  const passedCount = Math.floor(totalGates - (score / 100) * totalGates);

  gates.forEach((gate, index) => {
    const statusEl = gate.querySelector(".gate-status");
    if (index < passedCount) {
      gate.dataset.status = "passed";
      statusEl.textContent = "Passed";
    } else {
      gate.dataset.status = "pending";
      statusEl.textContent = "Pending";
    }
  });

  const gateSummary = document.querySelector("#gateSummary");
  if (gateSummary) {
    gateSummary.textContent = `${passedCount}/${totalGates}`;
  }
}

function initializeRiskSlider() {
  const slider = document.querySelector("#riskSlider");
  const scoreEl = document.querySelector("#riskScore");
  const labelEl = document.querySelector("#riskLabel");

  if (!slider || !scoreEl || !labelEl) return;

  slider.addEventListener("input", () => {
    const score = parseInt(slider.value, 10);
    scoreEl.textContent = score;
    scoreEl.parentElement.style.setProperty("--score", score);
    labelEl.textContent = score > 75 ? "High" : score > 40 ? "Medium" : "Low";
    updateComplianceGates(score);
  });

  // Initial run
  updateComplianceGates(parseInt(slider.value, 10));
}

function initializeApp() {
  renderPipeline();
  renderWorkItems();
  renderReleaseTimeline();
  initializeRiskSlider();
}

if (typeof document !== "undefined") {
  initializeApp();
}

if (typeof module !== "undefined") {
  module.exports = { getBuildMessage };
}
