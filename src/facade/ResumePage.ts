import { ResumeImporter } from "../importer/ResumeImporter";

/**
 * Фасад: єдина точка входу.
 */
export class ResumePage {
  async init(jsonPath: string): Promise<void> {
    try {
      // Завантажуємо JSON дані
      const data = await this.fetchData(jsonPath);
      // Імпортуємо дані через ResumeImporter
      const importer = new ResumeImporter(data);
      importer.import();
    } catch (error) {
      console.error("Error initializing ResumePage:", error);
    }
  }

  private async fetchData(path: string): Promise<unknown> {
    // Завантажуємо JSON з вказаного шляху
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`Failed to fetch data from ${path}: ${response.statusText}`);
    }
    const json = await response.json();
    return json;
  }
}
