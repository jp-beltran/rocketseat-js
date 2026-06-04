const addBtn = document.querySelector("#add-btn");
const removeBtn = document.querySelector("#reove-btn");
const list = document.querySelector("#list");
const addInput = document.querySelector("#addInput");
let inputValue = "";

addInput.addEventListener("input", (e) => {
  inputValue = e.target.value;
});

const addTask = () => {
  const newItem = document.createElement("li");
  newItem.textContent = inputValue;
  list.append(newItem);
};

const removeTask = () => {
  if (list.firstElementChild != null || undefined) {
    list.firstElementChild.remove();
  }
};
