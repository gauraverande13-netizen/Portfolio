import { portfolioData } from "../data/portfolioData";

/**
 * Generates and downloads a clean, self-contained HTML resume directly from portfolioData
 * so the "Download Resume" action works immediately without external broken links.
 */
export function downloadResume() {
  const { personal, skillCategories, projects, timeline } = portfolioData;

  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${personal.name} - Resume</title>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.5; }
    h1 { margin: 0 0 4px; font-size: 28px; color: #0f172a; }
    .subtitle { color: #0284c7; font-weight: 600; font-size: 15px; margin-bottom: 8px; }
    .meta { font-size: 13px; color: #475569; margin-bottom: 18px; border-bottom: 2px solid #e2e8f0; padding-bottom: 12px; }
    h2 { font-size: 16px; text-transform: uppercase; letter-spacing: 0.05em; color: #0284c7; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 22px; }
    .item { margin-bottom: 12px; }
    .item-title { font-weight: 700; font-size: 14px; }
    .item-sub { font-size: 13px; color: #475569; margin-bottom: 4px; }
    ul { margin: 4px 0 0 18px; padding: 0; font-size: 13px; }
    .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 13px; }
    .skill-cat strong { color: #0f172a; }
  </style>
</head>
<body>
  <h1>${personal.name}</h1>
  <div class="subtitle">${personal.roles.join(" • ")}</div>
  <div class="meta">
    ${personal.location} | ${personal.email} | GitHub: ${personal.socials.github} | LinkedIn: ${personal.socials.linkedin}
  </div>

  <p style="font-size:13.5px; color:#334155;">${personal.currentStatus} ${personal.tagline}</p>

  <h2>Experience &amp; Education</h2>
  ${timeline
    .map(
      (entry) => `
    <div class="item">
      <div class="item-title">${entry.role} — ${entry.organization}</div>
      <div class="item-sub">${entry.type} | ${entry.period} | ${entry.location}</div>
      <p style="margin:4px 0; font-size:13px;">${entry.description}</p>
    </div>`
    )
    .join("")}

  <h2>Technical Skills</h2>
  <div class="skills-grid">
    ${skillCategories
      .map(
        (cat) => `
      <div class="skill-cat">
        <strong>${cat.title}:</strong> ${cat.skills.join(", ")}
      </div>`
      )
      .join("")}
  </div>

  <h2>Featured Projects</h2>
  ${projects
    .map(
      (proj) => `
    <div class="item">
      <div class="item-title">${proj.title} (${proj.subtitle})</div>
      <div class="item-sub">Stack: ${proj.techStack.join(", ")}</div>
      <p style="margin:3px 0; font-size:13px;">${proj.description}</p>
    </div>`
    )
    .join("")}
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Gaurav_Erande_Resume.html";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
