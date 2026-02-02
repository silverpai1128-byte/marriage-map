const questions = [
  { id: "Q1", text: "결혼은 나에게 맞는 사람을 찾았다는 증거처럼 느껴진다." },
  { id: "Q2", text: "결혼을 하더라도 나만의 시간과 공간은 꼭 필요하다고 느낀다." },
  { id: "Q3", text: "결혼은 서로의 삶을 더 풍요롭고 의미 있게 만들어가는 일이다." },
  // ... 중간 생략
  { id: "Q40", text: "정부가 시행하는 결혼 관련 정책은 실제 생활을 충분히 반영하지 못하고 있다." }
];

const scaleLabels = [
  "매우 비동의",
  "비동의",
  "중립",
  "동의",
  "매우 동의"
];

const survey = document.getElementById("survey");

questions.forEach(q => {
  const card = document.createElement("div");
  card.className = "question-card";

  card.innerHTML = `
    <div class="q-header">
      <div class="q-number">${q.id}</div>
      <div class="q-text">${q.text}</div>
    </div>
    <div class="scale">
      ${scaleLabels.map((label, i) => `
        <label>
          <input type="radio" name="${q.id}" value="${i + 1}">
          ${label}
        </label>
      `).join("")}
    </div>
  `;

  survey.appendChild(card);
});
