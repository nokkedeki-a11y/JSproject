function updateTime(){
    const now = new Date ();
    const DateTimeElement = document.getElementById("datetime");
    DateTimeElement.textContent = now.toLocaleDateString("ru-RU",{
        hour:'2-digit',minute:'2-digit',second:'2-digit'
    })
}
setInterval(updateTime, 1000);
updateTime();

const hours = new Date().getHours();
const greeting = document.getElementById("greeting");

if (hours <12){
    greeting.textContent = "доброе утро"
}
else if (hours <20){
    greeting.textContent = "добрый вечер"
}
else {
    greeting.textContent = "спокойной ночи"
}
function calculator(){
    const a = Number(prompt(("введите 1 цифру")))
    const b = Number(prompt(("введите 1 цифру")))
    const operation = (prompt(("введите 1 цифру")))
if (operation === "+"){
    alert(a+b)
}
}