const addBtn = document.querySelector("#add-btn");
const addInput = document.querySelector("#addInput");
const list = document.querySelector("#list");

const addTask = () => {
  const newItem = document.createElement("li");
  newItem.textContent = addInput.value;
  list.appendChild(newItem);
  addInput.value = "";
};

const removeTask = () => {
  const lastItem = list.lastElementChild;

  if (!lastItem) return;

  lastItem.remove();
};
