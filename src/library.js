import { default as Category } from "./category.js";
import { default as categoryManager } from "./category-manager.js";
import taskManager from "./task-manager.js";

class Library {
  #inventory;

  constructor({ inventory = [] } = {}) {
    this.#inventory = inventory;
    console.log(this.#inventory);

    if (this.#inventory.length) {
      // If inventory already contains data.
      this.populateInventory();
    }
  }

  get library() {
    return this.#inventory;
  }

  set library(newLibrary) {
    this.#inventory = newLibrary;
  }

  get data() {
    return {
      inventory: this.#inventory.map((obj) => obj.data),
    };
  }

  populateInventory() {
    // This will only work for globalScope Categories and Tasks.
    if ("name" in this.#inventory[0]) {
      // Since "name" exists in only categories, the inventory is assumed to be an array of category instances.
      const newInventory = [];

      this.#inventory.forEach((obj) =>
        newInventory.push(categoryManager.createCategory(obj)),
      );

      this.#inventory = newInventory;
    }
    if ("title" in this.#inventory[0]) {
      const newInventory = [];

      this.#inventory.forEach((obj) =>
        newInventory.push(taskManager.createTask(obj)),
      );

      this.#inventory = newInventory;
    }
  }
}

const canAddItems = {
  addItem(obj) {
    this.library.push(obj);
  },
};

const canRemoveItems = {
  removeItem(obj) {
    this.library = this.library.filter((item) => item.id !== obj.id);
  },
};

class Tasks extends Library {
  #id = crypto.randomUUID();

  get id() {
    return this.#id;
  }
}

Object.assign(Tasks.prototype, canAddItems, canRemoveItems);

class Categories extends Library {}

Object.assign(Categories.prototype, canAddItems, canRemoveItems);

let globalScopeCategories = new Categories();
let globalScopeTasks = new Tasks();

const changeGlobalScopeCategories = (library) => {
  globalScopeCategories = library;
};

const changeGlobalScopeTasks = (library) => {
  globalScopeTasks = library;
};

export {
  Tasks,
  Categories,
  globalScopeCategories,
  globalScopeTasks,
  changeGlobalScopeCategories,
  changeGlobalScopeTasks,
};
