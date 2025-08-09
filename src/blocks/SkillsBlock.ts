/**
 * Блок відображення навичок резюме
 */

import { Skills } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class SkillsBlock implements IBlock {
  constructor(private d: Skills) {}

  /**
   * Рендеринг блоку навичок
   */
  render(): HTMLElement {
    // Створюємо секцію
    const sec = document.createElement("section");
    sec.className = "section skills";
    sec.innerHTML = "<h2>Skills</h2>";

    // Ітеруємо по категоріях навичок
      for (const [category, skills] of Object.entries(this.d)) {

    // Створюємо параграф для рядка навичок
    const skillsLine = document.createElement("ul");
    skillsLine.className = "skills-list";
    skillsLine.innerHTML = 
    `<li><b>${category}:</b> ${skills.join(", ")}</li>`

    // Додаємо рядок навичок до секції
    sec.appendChild(skillsLine);
  }

    return sec;
  }
}

