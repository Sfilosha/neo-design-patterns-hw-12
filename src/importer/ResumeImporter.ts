/**
 * Конкретна реалізація імпортера резюме
 * Наслідується від AbstractImporter і реалізує абстрактні методи
 */

import { AbstractImporter } from "./AbstractImporter";
import { ResumeModel } from "../models/ResumeModel";
import { BlockFactory } from "../blocks/BlockFactory";

export class ResumeImporter extends AbstractImporter<ResumeModel> {
  /**
   * Перевіряє, чи відповідає JSON-об'єкт очікуваній структурі
   *
   * TODO: Реалізуйте валідацію JSON-даних резюме.
   * Перевірте наявність необхідних полів (header, summary, experience, education, skills)
   */
  protected validate(): void {
    if (typeof this.raw !== "object" || this.raw === null) {
      throw new Error("Invalid resume data: not an object");
    }

    const data = this.raw as Partial<ResumeModel>;

    if (
      !data.header ||
      typeof data.header.fullName !== "string" ||
      typeof data.header.title !== "string" ||
      typeof data.header.contacts !== "object" ||
      data.header.contacts === null
    ) {
      throw new Error("Invalid or missing 'header' field");
    }

    if (!data.summary || typeof data.summary.text !== "string") {
      throw new Error("Invalid or missing 'summary' field");
    }

    if (
      !Array.isArray(data.experience) ||
      !data.experience.every(exp =>
        typeof exp.position === "string" &&
        typeof exp.company === "string" &&
        typeof exp.start === "string" &&
        typeof exp.end === "string" &&
        Array.isArray(exp.projects)
      )
    ) {
      throw new Error("Invalid or missing 'experience' field");
    }

    if (
      !Array.isArray(data.education) ||
      !data.education.every(edu =>
        typeof edu.degree === "string" &&
        typeof edu.field === "string" &&
        typeof edu.institution === "string" &&
        typeof edu.graduation === "string"
      )
    ) {
      throw new Error("Invalid or missing 'education' field");
    }

    if (
      !data.skills ||
      typeof data.skills !== "object" ||
      !Array.isArray(data.skills.core) ||
      !Array.isArray(data.skills.tools) ||
      !Array.isArray(data.skills.languages)
    ) {
      throw new Error("Invalid or missing 'skills' field");
    }}

  /**
   * Перетворює JSON-дані у внутрішню модель резюме
   *
   */
  protected map(): ResumeModel {
    return this.raw as ResumeModel;
  }

  /**
   * Рендерить модель резюме у DOM
   */
  protected render(model: ResumeModel): void {
    const root = document.getElementById("resume-content");
    if (!root) {
      throw new Error("Root element with id 'resume-content' not found");
    }
    root.innerHTML = "";

    const factory = new BlockFactory();

    const blockTypes: (keyof ResumeModel)[] = ["header", "summary", "experience", "education", "skills"];

    blockTypes.forEach((type) => {
     
      const blockType = type as any;

      try {
        const block = factory.createBlock(blockType, model);
        const el = block.render();
        root.appendChild(el);
      } catch (e) {
        console.warn(`Block of type ${type} could not be rendered:`, e);
      }
    });
  }
}
