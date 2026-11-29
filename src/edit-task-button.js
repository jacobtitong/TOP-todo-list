import { dialog } from "./edit-task-dialog.js";
import { default as categoryManager } from "./category-manager.js";
import { default as taskManager } from "./task-manager.js";
import { default as mainContentElements } from "./main-content.js";
import { default as displayTasks } from "./display-tasks.js";
import { populateStorage } from "./localStorage.js";

const changeTaskCountDOM = () => {
  const allCategories = categoryManager.showAllCategories();
  const DOMAllProjects = document.querySelectorAll(".project-tab");

  DOMAllProjects.forEach((project, i) => {
    const DOMCount = project.querySelector(".count");
    DOMCount.textContent = `${allCategories[i].count}`;
  });
};

const storeTaskData = (formData, selectedTask) => {
  let oldTask = {};
  for (const key in formData) {
    oldTask[key] = selectedTask[key];
  }

  const previousCategoryID = oldTask.category;

  let newTask;

  console.log(formData.category, oldTask.category);
  if (formData.category !== oldTask.category) {
    const allCategories = categoryManager.showAllCategories();
    const previousCategory = allCategories.find(
      (category) => category.id === previousCategoryID,
    );
    console.log(previousCategory.tasksList.library.includes(selectedTask));
    taskManager.deleteTask({
      library: previousCategory.tasksList,
      task: selectedTask,
    });
    previousCategory.decreaseCount();
    newTask = taskManager.editTask(formData, taskManager.createTask(oldTask));
    const newCategory = allCategories.find(
      (category) => category.id === newTask.category,
    );

    taskManager.insertTask({ library: newCategory.tasksList, task: newTask });
    console.log(previousCategory, newCategory.tasksList);
    newCategory.increaseCount();
  } else {
    newTask = taskManager.editTask(formData, selectedTask);
  }

  console.log(newTask);

  changeTaskCountDOM();
  populateStorage();
};

export default function allowEditTaskButton(selectedTask) {
  const form = document.querySelector(".edit-task-container");

  function gatherFormData(e, selectedTask) {
    e.preventDefault();

    const formData = Object.fromEntries(new FormData(form));
    storeTaskData(formData, selectedTask);

    // Re-rendering main-content task list
    mainContentElements.taskList.textContent = "";
    displayTasks();

    dialog.close();
    dialog.remove();
  }

  form.removeEventListener("submit", (e) => gatherFormData(e, selectedTask));

  form.addEventListener("submit", (e) => gatherFormData(e, selectedTask));
}
