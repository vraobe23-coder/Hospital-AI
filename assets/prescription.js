const patientPrescription = JSON.parse(localStorage.getItem("patientData"));
const medicinePrescription = localStorage.getItem("finalPrescription");

const medDatabasePrescription = [
  {name:"dolo", composition:"Paracetamol", usage:"Fever & Headache", dose:"500mg", side:["liver","alcohol"]},
  {name:"azithromycin", composition:"Macrolide antibiotic", usage:"Bacterial Infection", dose:"250mg", side:["kidney","heart"]}
];

const medicine = medDatabasePrescription.find(m => m.name === medicinePrescription);

if (patientPrescription && medicine) {
  document.getElementById("prescriptionDetails").innerHTML = `
    <h3>Patient: ${patientPrescription.name}</h3>
    <p><b>Age:</b> ${patientPrescription.age}</p>
    <p><b>Medical History:</b> ${patientPrescription.history}</p>
    <p><b>Issue:</b> ${patientPrescription.issue}</p>
    <hr>
    <h3>Prescribed Medicine: ${medicine.name}</h3>
    <p><b>Composition:</b> ${medicine.composition}</p>
    <p><b>Usage:</b> ${medicine.usage}</p>
    <p><b>Dose:</b> ${medicine.dose}</p>
    <p><b>Side Effects:</b> ${medicine.side.join(", ")}</p>
  `;
} else {
  document.getElementById("prescriptionDetails").innerHTML = "<p>No prescription found.</p>";
}

function printPrescription() {
  window.print();
}
