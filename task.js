import { auth, db } from './firebase-config.js';

import {
collection,
addDoc,
getDocs,
deleteDoc,
doc,
updateDoc,
query,
where
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {
onAuthStateChanged,
signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

let currentUser;

// Check Login
onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUser = user;
    loadTasks();
  } else {
    window.location.href = "login.html";
  }
});

// Add Task
window.addTask = async function () {
  const title = document.getElementById("taskTitle").value;
  const date = document.getElementById("taskDate").value;

  if (title == "") {
    alert("Enter task");
    return;
  }

  await addDoc(collection(db, "tasks"), {
    uid: currentUser.uid,
    title: title,
    deadline: date,
    completed: false
  });

  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDate").value = "";

  loadTasks();
};

// Load Tasks
async function loadTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  const q = query(collection(db, "tasks"), where("uid", "==", currentUser.uid));
  const snapshot = await getDocs(q);

  snapshot.forEach((task) => {
    const data = task.data();

    const li = document.createElement("li");

    li.innerHTML = `
      <div>
        <b style="${data.completed ? 'text-decoration:line-through;color:gray;' : ''}">
          ${data.title}
        </b><br>
        <small>Deadline: ${data.deadline || "No Date"}</small>
      </div>

      <div>
        <button onclick="completeTask('${task.id}', ${data.completed})">
          ${data.completed ? 'Undo' : 'Done'}
        </button>

        <button onclick="editTask('${task.id}', '${data.title}', '${data.deadline}')">
          Edit
        </button>

        <button onclick="deleteTask('${task.id}')">
          Delete
        </button>
      </div>
    `;

    list.appendChild(li);
  });
}

// Delete
window.deleteTask = async function(id){
  await deleteDoc(doc(db,"tasks",id));
  loadTasks();
}

// Complete
window.completeTask = async function(id,status){
  await updateDoc(doc(db,"tasks",id),{
    completed: !status
  });
  loadTasks();
}

// Edit
window.editTask = async function(id,oldTitle,oldDate){

  const newTitle = prompt("Edit Task", oldTitle);
  const newDate = prompt("Edit Deadline (YYYY-MM-DD)", oldDate);

  if(newTitle != null){
    await updateDoc(doc(db,"tasks",id),{
      title:newTitle,
      deadline:newDate
    });
    loadTasks();
  }
}

// Logout
window.logout = function(){
  signOut(auth).then(()=>{
    window.location.href="login.html";
  });
}