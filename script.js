const form = document.getElementById("admissionForm");
const dobInput = document.getElementById("dob");
const joiningDateInput = document.getElementById("joiningDate");

// Prevent selecting a future date of birth and a joining date in the past.
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];

dobInput.max = localToday;
joiningDateInput.min = localToday;

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Native HTML validation runs before this handler. This check keeps the
  // confirmation tied to a fully valid form.
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const studentName = document.getElementById("fullName").value.trim();
  const studentId = document.getElementById("studentId").value.trim();

  window.alert(
    `Application submitted successfully!\\n\\nThank you, ${studentName}.\\n` +
    `Your hostel admission form has been completed.\\n` +
    `Student ID: ${studentId}`
  );

  // Demo form: no server/database is connected.
  form.reset();
});

form.addEventListener("reset", function () {
  // Native reset clears all entered fields.
});
