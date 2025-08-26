function ageCalculate(){
  const input = document.getElementById("date-input").value;
  const birthDate =new Date(input);
  const today = new Date();

if (!input || birthDate > today){
  alert("Please enter a volid birthdate.");
  return;

}
 let years = today.getFullYear() - birthDate.getFullYear();
 let months = today.getMonth() - birthDate.getMonth();
 let days = today.getDate() - birthDate.getDate();

 if (days < 0){
  months--;
  const prevMonth = new Date(today.getFullYear(),today.getMonth(),0);
  days += prevMonth.getDate();
 }
 if (months < 0){
  years--;
  months+=12;
 }
 document.getElementById("years").textContent = years;
 document.getElementById("months").textContent = months;
 document.getElementById("days").textContent = days;
}