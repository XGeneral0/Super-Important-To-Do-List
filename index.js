console.log('My code is running');


const Input = document.querySelector('#taskInput');
const Button = document.querySelector('#addTaskButton');
const List = document.querySelector('#taskList');


Button.addEventListener('click', function () {
  const Text = Input.value;

  const Item = document.createElement('li');
  Item.innerText = Text;

  const deleteButton = document.createElement('button');
  deleteButton.innerText = 'Delete';

  deleteButton.classList.add('delete-button');

  Item.appendChild(deleteButton);
  Input.value = '';
  Item.addEventListener('click', function () {

    if (Item.classList.contains('completed')) {
      Item.remove();
    } else {
      Item.classList.add('completed');
    }
  });
  deleteButton.addEventListener('click', function () { Item.remove() });
  List.appendChild(Item);
});







