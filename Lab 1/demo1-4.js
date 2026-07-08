// Store registered users
let users = [];

function showStatus(message, type) {
    const statusMsg = document.getElementById("statusMsg");
    statusMsg.textContent = message;
    statusMsg.className = "status-msg " + type;

    // Auto-hide after 4 seconds
    setTimeout(() => {
        statusMsg.className = "status-msg";
    }, 4000);
}

function isDuplicateName(name, excludeIndex) {
    return users.some((user, i) =>
        i !== excludeIndex && user.name.toLowerCase() === name.toLowerCase()
    );
}

function renderUserList() {
    const section = document.getElementById("userListSection");
    const tbody = document.getElementById("userTableBody");
    const countEl = document.getElementById("userCount");

    if (users.length === 0) {
        section.classList.add("hidden");
        return;
    }

    section.classList.remove("hidden");
    countEl.textContent = "ทั้งหมด " + users.length + " คน";

    tbody.innerHTML = "";
    users.forEach((user, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML =
            '<td>' + (index + 1) + '</td>' +
            '<td>' + escapeHtml(user.name) + '</td>' +
            '<td>' + escapeHtml(user.email) + '</td>' +
            '<td>' + escapeHtml(user.phone) + '</td>' +
            '<td>' +
                '<button class="btn-action btn-edit" onclick="editUser(' + index + ')">✏️ Edit</button>' +
                '<button class="btn-action btn-delete" onclick="deleteUser(' + index + ')">🗑️ Delete</button>' +
            '</td>';
        tbody.appendChild(tr);
    });
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value;
    let errors = [];

    if (name === "") errors.push("Please enter your name");
    if (email === "" || !email.includes("@")) errors.push("Please enter a valid email address");
    if (phone === "" || phone.length < 9 || isNaN(phone)) errors.push("Please enter a valid phone number (at least 9 digits)");
    if (password.length < 6) errors.push("Password must be at least 6 characters long");

    if (errors.length > 0) {
        showStatus(errors.join(" | "), "error");
        return false;
    }

    // Check duplicate name
    if (isDuplicateName(name, -1)) {
        showStatus('ชื่อ "' + name + '" ถูกสร้างไปแล้ว ไม่สามารถใช้ชื่อซ้ำได้', "error");
        return false;
    }

    // Add user
    users.push({ name: name, email: email, phone: phone });
    showStatus('✅ ชื่อ "' + name + '" ถูกสร้างเรียบร้อยแล้ว!', "success");

    // Clear form
    document.getElementById("regForm").reset();

    // Re-render list
    renderUserList();

    return false; // Prevent page reload
}

function editUser(index) {
    const tbody = document.getElementById("userTableBody");
    const tr = tbody.children[index];
    const user = users[index];

    tr.innerHTML =
        '<td>' + (index + 1) + '</td>' +
        '<td><input class="edit-input" id="editName' + index + '" value="' + escapeHtml(user.name) + '"></td>' +
        '<td><input class="edit-input" id="editEmail' + index + '" value="' + escapeHtml(user.email) + '"></td>' +
        '<td><input class="edit-input" id="editPhone' + index + '" value="' + escapeHtml(user.phone) + '"></td>' +
        '<td>' +
            '<button class="btn-action btn-save" onclick="saveEdit(' + index + ')">💾 Save</button>' +
            '<button class="btn-action btn-cancel" onclick="renderUserList()">✖ Cancel</button>' +
        '</td>';
}

function saveEdit(index) {
    const newName = document.getElementById("editName" + index).value.trim();
    const newEmail = document.getElementById("editEmail" + index).value.trim();
    const newPhone = document.getElementById("editPhone" + index).value.trim();

    if (newName === "" || newEmail === "" || newPhone === "") {
        showStatus("กรุณากรอกข้อมูลให้ครบทุกช่อง", "error");
        return;
    }

    if (!newEmail.includes("@")) {
        showStatus("กรุณากรอกอีเมลให้ถูกต้อง", "error");
        return;
    }

    // Check duplicate name (exclude current index)
    if (isDuplicateName(newName, index)) {
        showStatus('ชื่อ "' + newName + '" มีอยู่แล้ว ไม่สามารถใช้ชื่อซ้ำได้', "error");
        return;
    }

    users[index] = { name: newName, email: newEmail, phone: newPhone };
    showStatus('✅ แก้ไขข้อมูลของ "' + newName + '" เรียบร้อยแล้ว!', "success");
    renderUserList();
}

function deleteUser(index) {
    const userName = users[index].name;
    if (confirm('คุณต้องการลบ "' + userName + '" ใช่หรือไม่?')) {
        users.splice(index, 1);
        showStatus('🗑️ ลบ "' + userName + '" เรียบร้อยแล้ว', "success");
        renderUserList();
    }
}