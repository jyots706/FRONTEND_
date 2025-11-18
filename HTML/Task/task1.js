
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault(); 

 
  const firstName = document.getElementById("fname").value.trim();
  const lastName = document.getElementById("lname").value.trim();

  if (firstName === "" || lastName === "") {
    alert("Please fill in both First Name and Last Name!");
    return;
  }

  
  const resultCard = document.createElement("div");
  resultCard.style.background = "white";
  resultCard.style.padding = "20px";
  resultCard.style.marginTop = "20px";
  resultCard.style.borderRadius = "10px";
  resultCard.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
  resultCard.style.textAlign = "center";
  resultCard.style.fontFamily = "Arial, sans-serif";
  resultCard.style.animation = "fadeIn 0.5s ease";

  
  resultCard.innerHTML = `
    <h3>Your Details</h3>
    <p><strong>First Name:</strong> ${firstName}</p>
    <p><strong>Last Name:</strong> ${lastName}</p>
  `;

  const oldCard = document.querySelector(".result-card");
  if (oldCard) oldCard.remove();


  resultCard.classList.add("result-card");

  document.querySelector(".card").after(resultCard);

  form.reset();
});






const style = document.createElement("style");
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);
