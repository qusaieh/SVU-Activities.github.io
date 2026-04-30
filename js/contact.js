const form = document.getElementById("contactForm");
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const messageField = document.getElementById("message");

const successAlert = document.getElementById("alertSuccess");
const errorAlert = document.getElementById("alertError");

function validEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
}

function formatText(command) {
    document.execCommand(command, false, null);
    document.getElementById('message-editor').focus();
}

function formatText(command) {
    document.execCommand(command, false, null);
    document.getElementById('message-editor').focus();
    updateToolbar();
}

function updateToolbar() {
    const commands = ['bold', 'italic', 'underline'];
    
    commands.forEach(command => {
        const isActive = document.queryCommandState(command);
        const button = document.querySelector(`button[onclick="formatText('${command}')"]`);
        
        if (button) {
            if (isActive) {
                button.classList.add('active-format');
            } else {
                button.classList.remove('active-format');
            }
        }
    });
}

const editor = document.getElementById('message-editor');
editor.addEventListener('keyup', updateToolbar);
editor.addEventListener('mouseup', updateToolbar);


document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const messageContent = document.getElementById('message-editor').innerHTML;
    console.log("Message Content:", messageContent);
});

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = nameField.value.trim();
        const email = emailField.value.trim();
        const message = messageField.value.trim();

        const hasError =
            !name ||
            !email ||
            !message ||
            !validEmail(email);

        if (hasError) {
            errorAlert.classList.remove("d-none");
            successAlert.classList.add("d-none");
            return;
        }

        successAlert.classList.remove("d-none");
        errorAlert.classList.add("d-none");
        form.reset();
    });
}