/**
 * Блок відображення освіти в резюме
 */

import { Education } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class EducationBlock implements IBlock {
  constructor(private d: Education[]) {}

  /**
   * Рендеринг блоку освіти
   */
  render(): HTMLElement {
    // Створюємо секцію
    const el = document.createElement("section");
    el.className = "section education";
    el.innerHTML = "<h2>Education</h2>";

    this.d.forEach((education) => {
      const info = document.createElement("div");
      info.className = "education-info";

      const educationDetails = document.createElement("p");
      educationDetails.textContent = `${education.degree} ${education.field}, ${education.institution} (${education.graduation})`;
      info.appendChild(educationDetails);

      el.appendChild(info);
    });

    return el;
  }
}
