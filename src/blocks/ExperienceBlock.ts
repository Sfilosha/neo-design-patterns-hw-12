/**
 * Патерн Composite (Компоновщик)
 *
 * Блок досвіду роботи, який містить дочірні блоки проєктів
 */

import { Experience, Project } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";
import { ProjectBlock } from "./ProjectBlock";
import { HighlightDecorator } from "../decorators/HighlightDecorator";

export class ExperienceBlock implements IBlock {
  constructor(private d: Experience[]) {}

  /**
   * Рендеринг блоку досвіду роботи
   */
  render(): HTMLElement {
    // Створюємо контейнер для досвіду роботи
    const container = document.createElement("section");
    container.className = "section experience";
    container.innerHTML = "<h2>Experience</h2>";

    this.d.forEach((exp, index) => {
      const experienceItem = document.createElement("div");
      experienceItem.className = "experience-item";

      experienceItem.innerHTML = `
        <p class="experience-title"><b>${exp.position}</b> at <i>${exp.company}</i> (${exp.start} – ${exp.end})</p>
      `;

      const projectsContainer = document.createElement("div");
      projectsContainer.className = "projects";

      exp.projects.forEach((project) => {
        const projectBlock = new ProjectBlock(project);
        const renderedProject =
          index === 0
            ? new HighlightDecorator(projectBlock).render()
            : projectBlock.render();
        projectsContainer.appendChild(renderedProject);
      });

      experienceItem.appendChild(projectsContainer);
      container.appendChild(experienceItem);
    });

    return container;
  }
}
