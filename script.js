const notesContainer = document.getElementById("notesContainer");
const noteInput = document.getElementById("noteText");

// Format text
function format(command) {
    document.execCommand(command, false, null);
}

// Add note
function addNote() {
    const content = noteInput.innerHTML.trim();

    if (content === "") {
        alert("Write something!");
        return;
    }

    const note = {
        id: Date.now(),
        content: content
    };

    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push(note);

    localStorage.setItem("notes", JSON.stringify(notes));

    noteInput.innerHTML = "";
    displayNotes();
}

// Display notes
function displayNotes() {
    notesContainer.innerHTML = "";

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes.forEach(note => {
        const div = document.createElement("div");
        div.className = "note";

        div.innerHTML = `
            <div class="note-content">${note.content}</div>
            <button onclick="deleteNote(${note.id})">Delete</button>
        `;

        notesContainer.appendChild(div);
    });
}

// Delete note
function deleteNote(id) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes = notes.filter(note => note.id !== id);

    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
}

// Load saved notes
displayNotes();
