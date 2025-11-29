const patientPharmacy = JSON.parse(localStorage.getItem("patientData"));
const medicinePharmacy = localStorage.getItem("finalPrescription");

if (patientPharmacy && medicinePharmacy) {
  document.getElementById("pharmacyOutput").innerHTML =
    `Provide Medicine <b>${medicinePharmacy}</b> to Patient <b>${patientPharmacy.name}</b>`;
} else {
  document.getElementById("pharmacyOutput").innerHTML = "<p>No prescription found.</p>";
}
