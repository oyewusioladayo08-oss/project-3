const maxUnits = 18;

// LOGIN FUNCTION
function login() {
    const name = document.getElementById("name").value;
    const matric = document.getElementById("matric").value;

    if (name === "" || matric === "") {
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("studentName", name);
    localStorage.setItem("studentMatric", matric);

    window.location.href = "register.html";
}

// DISPLAY STUDENT INFO
if (window.location.pathname.includes("register.html")) {
    document.getElementById("displayName").innerText =
        localStorage.getItem("studentName");

    document.getElementById("displayMatric").innerText =
        localStorage.getItem("studentMatric");
}

// CALCULATE TOTAL UNITS
function calculate() {
    let total = 0;
    const checkboxes = document.querySelectorAll("input[type=checkbox]");

    checkboxes.forEach(box => {
        if (box.checked) {
            total += parseInt(box.value);
        }
    });

    if (total > maxUnits) {
        alert("Maximum allowed units is " + maxUnits);
        event.target.checked = false;
        calculate();
        return;
    }

    document.getElementById("total").innerText = total;
}

// SUBMIT REGISTRATION
function submitRegistration() {
    let selectedCourses = [];
    let total = 0;
    const checkboxes = document.querySelectorAll("input[type=checkbox]");

    checkboxes.forEach(box => {
        if (box.checked) {
            selectedCourses.push(box.parentElement.textContent.trim());
            total += parseInt(box.value);
        }
    });

    if (selectedCourses.length === 0) {
        alert("Please select at least one course.");
        return;
    }

    document.getElementById("summary").innerHTML =
        "<h3>Registration Summary</h3>" +
        selectedCourses.join("<br>") +
        "<br><br><strong>Total Units: " + total + "</strong>";
}