import { Tasks } from "./library.js";
import Task from "./task.js";
import { default as taskManager } from "./task-manager.js";

class Category {
  #name;
  #color;
  #id;
  #tasksList;
  #count;
  #selection;

  constructor({
    name,
    color,
    id = crypto.randomUUID(),
    tasksList = new Tasks(),
    count = 0,
    selection = false,
  }) {
    this.#name = name;
    this.#color = color;
    this.#id = id;
    this.#tasksList = tasksList;
    this.#count = count;
    this.#selection = selection;

    if ("inventory" in this.#tasksList) {
      // If tasks list already contains data, populate it with the data.
      this.populateTasksList();
    }
  }

  get data() {
    return {
      name: this.#name,
      color: this.#color,
      id: this.#id,
      tasksList: this.#tasksList.data,
      count: this.#count,
      selection: this.#selection,
    };
  }

  populateTasksList() {
    const tasksList = new Tasks();
    this.#tasksList.inventory.forEach((obj) =>
      taskManager.insertTask({
        library: tasksList,
        task: taskManager.createTask(obj),
      }),
    );

    this.#tasksList = tasksList;
  }

  get name() {
    return this.#name;
  }

  get color() {
    return this.#color;
  }

  get id() {
    return this.#id;
  }

  get tasksList() {
    return this.#tasksList;
  }

  get count() {
    return this.#count;
  }

  get selection() {
    return this.#selection;
  }

  set name(newName) {
    this.#name = newName;
  }

  set color(newColor) {
    this.#color = newColor;
  }

  set id(newId) {
    this.#id = newId;
  }

  set tasksList(newTasksList) {
    this.#tasksList = newTasksList;
  }

  set count(newCount) {
    this.#count = newCount;
  }

  set selection(newSelection) {
    this.#selection = newSelection;
  }

  increaseCount() {
    this.#count++;
  }

  decreaseCount() {
    this.#count--;
  }

  select() {
    this.#selection = true;
  }

  unselect() {
    this.#selection = false;
  }
}

export default Category;
