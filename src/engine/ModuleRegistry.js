// /src/engine/ModuleRegistry.js

class Registry {
  constructor() {
    this.modules = new Map();
  }

  register(moduleDef) {
    if (!moduleDef || !moduleDef.id) {
      console.warn("Invalid ProblemModule definition:", moduleDef);
      return;
    }
    this.modules.set(moduleDef.id, moduleDef);
  }

  registerAll(moduleList = []) {
    moduleList.forEach((m) => this.register(m));
  }

  getById(id) {
    return this.modules.get(id) || null;
  }

  getAll() {
    return Array.from(this.modules.values());
  }

  getByGrade(grade) {
    const g = Number(grade);
    return this.getAll().filter((m) => Number(m.grade) === g);
  }

  getByGradeAndDomain(grade, domain = "ALL") {
    const list = this.getByGrade(grade);
    if (!domain || domain === "ALL") return list;
    return list.filter((m) => m.domain === domain);
  }
}

export const ModuleRegistry = new Registry();
