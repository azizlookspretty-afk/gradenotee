const form = document.querySelector("#grade-form");
const result = document.querySelector("#result");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.querySelector("#student-name").value.trim();
  const score1 = Number(document.querySelector("#score-1").value);
  const score2 = Number(document.querySelector("#score-2").value);
  const score3 = Number(document.querySelector("#score-3").value);

  const scores = [score1, score2, score3];
  const validScores = scores.every(score => Number.isFinite(score) && score >= 0 && score <= 100);

  if (!name || !validScores) {
    result.innerHTML = `
      <p class="result-label">CHECK YOUR INPUT</p>
      <p class="result-placeholder">Enter a name and make sure all scores are between 0 and 100.</p>
    `;
    return;
  }

  const average = scores.reduce((total, score) => total + score, 0) / scores.length;
  const passed = average >= 60;

  result.innerHTML = `
    <p class="result-label">CALCULATION COMPLETE</p>
    <div class="result-main">
      <div>
        <p class="result-name">${escapeHTML(name)}</p>
        <p class="result-average">${average.toFixed(2)} <span style="font-size:12px;font-weight:500;color:#777b70">/ 100</span></p>
      </div>
      <span class="status ${passed ? "" : "fail"}">${passed ? "PASSED" : "FAILED"}</span>
    </div>
  `;
});

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, function (character) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return entities[character];
  });
}
