import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

import {
    getDatabase,
    ref,
    push,
    onValue
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";


// Firebase setup

const firebaseConfig = {
    apiKey: "AIzaSyC3I7aWqemKSMrm3lImmhVS_19yS25qkX4",
    authDomain: "the-memory-tree-7d8bd.firebaseapp.com",
    databaseURL: "https://the-memory-tree-7d8bd-default-rtdb.firebaseio.com",
    projectId: "the-memory-tree-7d8bd",
    storageBucket: "the-memory-tree-7d8bd.firebasestorage.app",
    messagingSenderId: "183150000523",
    appId: "1:183150000523:web:7f565cf80dc4bd8794178e"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const memoriesRef = ref(db, "memories");


// HTML elements

const ornaments = document.getElementById("ornaments");

const addButton = document.getElementById("addButton");
const writeBox = document.getElementById("writeBox");
const readBox = document.getElementById("readBox");

const form = document.getElementById("memoryForm");

const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");

const cancelButton = document.getElementById("cancelButton");
const closeButton = document.getElementById("closeButton");

const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");

const count = document.getElementById("count");

let memories = [];


// Display a memory on the tree

function showMemory(memory) {

    const ornament = document.createElement("img");

    ornament.src = memory.picture;
    ornament.className = "ornament";
    ornament.alt = "Memory ornament";

    ornament.style.left = memory.x + "%";
    ornament.style.top = memory.y + "%";

    // Open memory when ornament is clicked

    ornament.addEventListener("click", function() {

        readGift.src = memory.picture;
        readMessage.textContent = memory.message;
        readName.textContent = "From " + memory.name;

        readBox.showModal();

    });

    ornaments.appendChild(ornament);

}


// Load memories from Firebase

function loadMemories() {

    onValue(memoriesRef, function(snapshot) {

        ornaments.innerHTML = "";
        memories = [];

        snapshot.forEach(function(childSnapshot) {

            const memory = childSnapshot.val();

            memories.push(memory);

        });

        memories.forEach(function(memory) {

            showMemory(memory);

        });

        count.textContent = memories.length + " memories on the tree";

    }, function(error) {

        console.error("Firebase read error:", error);

    });

}

loadMemories();


// Open the form

addButton.addEventListener("click", function() {

    writeBox.showModal();

});


// Close the form

cancelButton.addEventListener("click", function() {

    writeBox.close();

});


// Close memory popup

closeButton.addEventListener("click", function() {

    readBox.close();

});


// Add a new memory

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const selectedGift = document.querySelector(
        'input[name="gift"]:checked'
    );

    if (!selectedGift) {
        alert("Please choose an ornament!");
        return;
    }

    const memory = {

        name: nameInput.value.trim(),

        message: messageInput.value.trim(),

        picture: selectedGift.value,

        x: Math.random() * 65 + 17,

        y: Math.random() * 65 + 15

    };

    try {

        // Save memory to Firebase

        await push(memoriesRef, memory);

        console.log("Memory saved!");

        // Reset form and close popup

        form.reset();
        writeBox.close();

    }

    catch(error) {

        console.error("Firebase write error:", error);

        alert("Couldn't save your memory. Please try again!");

    }

});
