const form = document.getElementById("receptionForm");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const patient = {
      name: document.getElementById("pname").value,
      age: document.getElementById("age").value,
      history: document.getElementById("history").value.toLowerCase(),
      issue: document.getElementById("issue").value.toLowerCase()
    };

    localStorage.setItem("patientData", JSON.stringify(patient));
    alert("Patient Registered! Redirecting to Doctor page...");
    window.location.href = "doctor.html";
  });
}
