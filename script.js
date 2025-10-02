// script.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { 
  getFirestore, collection, addDoc, deleteDoc, doc, updateDoc, onSnapshot 
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyD0T1mbOKolcyOzcEbnbJh31BxoIyNO-7k",
  authDomain: "todo-503ed.firebaseapp.com",
  projectId: "todo-503ed",
  storageBucket: "todo-503ed.appspot.com",
  messagingSenderId: "402995906325",
  appId: "1:402995906325:web:11ba4ebe276d7602db4b1c",
  measurementId: "G-3S7JNV2R1G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// DOM elements
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// Reference to Firestore collection
const tasksCollection = collection(db, "tasks");

// Add task
async function addTask() {
  if (!inputBox.value.trim()) {
    alert("You must write something!");
    return;
  }
  await addDoc(tasksCollection, { text: inputBox.value, completed: false });
  inputBox.value = "";
}

// Show tasks in real-time
onSnapshot(tasksCollection, (snapshot) => {
  listContainer.innerHTML = "";
  snapshot.forEach(docSnap => {
    const li = document.createElement("li");
    li.textContent = docSnap.data().text;
    if (docSnap.data().completed) li.classList.add("checked");

    // Toggle completed
    li.onclick = async () => {
      await updateDoc(doc(db, "tasks", docSnap.id), {
        completed: !docSnap.data().completed
      });
    };

    // Delete button
    const span = document.createElement("span");
    span.textContent = "×";
    span.onclick = async (e) => {
      e.stopPropagation(); // prevent toggling
      await deleteDoc(doc(db, "tasks", docSnap.id));
    };

    li.appendChild(span);
    listContainer.appendChild(li);
  });
});

// Make addTask global
window.addTask = addTask;
