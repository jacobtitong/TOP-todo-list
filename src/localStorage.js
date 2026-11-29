import categoryManager from "./category-manager.js";
import {
  Tasks,
  Categories,
  globalScopeCategories,
  globalScopeTasks,
  changeGlobalScopeCategories,
  changeGlobalScopeTasks,
} from "./library.js";

import { default as mainContentElements } from "./main-content.js";

import "./show-side-bar.js";

function storageAvailable(type) {
  let storage;
  try {
    storage = window[type];
    const x = "__storage_test__";
    storage.setItem(x, x);
    storage.removeItem(x);
    return true;
  } catch (e) {
    return (
      e instanceof DOMException &&
      e.name === "QuotaExceededError" &&
      // acknowledge QuotaExceededError only if there's something already stored
      storage &&
      storage.length !== 0
    );
  }
}

console.log(localStorage.length);

function populateStorage() {
  console.log("Populated");
  localStorage.setItem(
    "globalScopeCategories",
    JSON.stringify(globalScopeCategories.data),
  );
  localStorage.setItem(
    "globalScopeTasks",
    JSON.stringify(globalScopeTasks.data),
  );
}

const checkLocalStorage = (() => {
  // At every page load, this will run:
  if (storageAvailable("localStorage")) {
    // If there is local storage
    const runLocalStorage = (() => {
      if (localStorage.length == 0) {
        // If local storage is empty, populate the storage.
        populateStorage();
      } else {
        // If local storage has items, replace variables with stored data.
        console.log(JSON.parse(localStorage.getItem("globalScopeCategories")));
        const categories = new Categories(
          JSON.parse(localStorage.getItem("globalScopeCategories")),
        );
        // categories.library.shift(); // Removes the built-in Inbox Category
        console.log(categories);
        console.log(JSON.parse(localStorage.getItem("globalScopeTasks")));
        const tasks = new Tasks(
          JSON.parse(localStorage.getItem("globalScopeTasks")),
        );

        console.log(categories, tasks);

        mainContentElements.projectName.dataset.id = categories.library[0].id; // Gets the new ID of the inbox and instantly puts it in the main content project name.
        document.querySelector(".project-tab").dataset.id =
          categories.library[0].id;

        changeGlobalScopeCategories(categories);
        changeGlobalScopeTasks(tasks);
      }
    })();
  }
})();

export { populateStorage };
