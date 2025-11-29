// Medicine database
const medDatabase = [
  {name:"dolo", composition:"Paracetamol", usage:"Fever & Headache", dose:"500mg", side:["liver","alcohol"]},
  {name:"azithromycin", composition:"Macrolide antibiotic", usage:"Bacterial Infection", dose:"250mg", side:["kidney","heart"]},
  {name:"ibuprofen", composition:"NSAID", usage:"Pain & Inflammation", dose:"400mg", side:["kidney","stomach"]},
  {name:"cetirizine", composition:"Antihistamine", usage:"Allergy", dose:"10mg", side:[]}
];

// Get patient info
const patient = JSON.parse(localStorage.getItem("patientData"));
if (patient) {
  document.getElementById("patientInfo").innerHTML =
    `Name: <b>${patient.name}</b> | Age: <b>${patient.age}</b> | History: <b>${patient.history}</b> | Issue: <b>${patient.issue}</b>`;
}

// AI-like medicine suggestion function
function checkMedicine() {
  const input = document.getElementById("medicineInput").value.toLowerCase();

  // Find medicine
  let medicine = medDatabase.find(m => m.name.includes(input));

  if (!medicine) {
    // Suggest similar medicines based on issue
    const suggestions = medDatabase.filter(m => m.usage.toLowerCase().includes(patient.issue));
    let suggestionText = suggestions.length > 0 ? suggestions.map(s => s.name).join(", ") : "No alternative found";
    document.getElementById("result").innerHTML = `
      <p style='color:red;'>⚠ Medicine not found</p>
      <p>Suggested based on patient issue: ${suggestionText}</p>
    `;
    return;
  }

  // Check side effects
  const warning = medicine.side.some(s => patient.history.includes(s));

  let safetyText = warning 
      ? "<span style='color:red'>❌ Not Safe for this Patient</span>" 
      : "<span style='color:green'>✔ Safe</span>";

  // Suggest safer alternative if not safe
  let alternative = "";
  if (warning) {
    const safeMeds = medDatabase.filter(m => 
      m.usage === medicine.usage && !m.side.some(s => patient.history.includes(s))
    );
    alternative = safeMeds.length > 0 ? `<p>Alternative safe medicine: ${safeMeds.map(m=>m.name).join(", ")}</p>` : "";
  }

  // Display result
  document.getElementById("result").innerHTML = `
    <h3>Medicine: ${medicine.name}</h3>
    <p><b>Composition:</b> ${medicine.composition}</p>
    <p><b>Usage:</b> ${medicine.usage}</p>
    <p><b>Dose:</b> ${medicine.dose}</p>
    <p><b>Safety Check:</b> ${safetyText}</p>
    ${alternative}
    <button onclick="sendToPharmacy('${medicine.name}')">Send Prescription to Pharmacy</button>
  `;
}

// Send prescription
function sendToPharmacy(medic) {
  localStorage.setItem("finalPrescription", medic);
  alert("Prescription sent to Pharmacy");
  window.location.href = "pharmacy.html";
}
