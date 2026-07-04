const portfoilo = document.getElementById("portfoilo")
const loader = document.getElementById("loader")
console.log(portfoilo)

function Loading() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve();
      setTimeout(resolve, 1200); 
    }, 4000);
  });
}

const explorerItems = document.querySelectorAll("[data-target]");
explorerItems.forEach(item => {
    item.addEventListener("click", () => {
        const section = document.getElementById(item.dataset.target);
        if(section){
            section.scrollIntoView({
                behavior:"smooth"
            });
        }
    });
});

const files = document.querySelectorAll("[data-target]");
files.forEach(file=>{
file.addEventListener("click",()=>{
files.forEach(f=>{
f.classList.remove("text-blue-400","font-bold");
});
file.classList.add("text-blue-400","font-bold");
});
});

window.addEventListener("load",()=>{
setTimeout(()=>{
document.getElementById("loader").classList.add("hidden");
},2500);
});

const progress = document.getElementById("progress-bar");
window.addEventListener("scroll",()=>{
const height=document.documentElement.scrollHeight-window.innerHeight;
const progressWidth = (window.scrollY/height)*100;
progress.style.width = progressWidth+"%";
});
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click",()=>{
document.body.classList.toggle("invert");
});

const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.getElementById("terminalOutput");
terminalInput.addEventListener("keydown",(e)=>{
if(e.key==="Enter"){
const command = terminalInput.value.trim().toLowerCase();
runCommand(command);
terminalInput.value="";
}
});
 
function runCommand(command){
const line = document.createElement("p");
line.innerHTML=`<span class="text-blue-400">
PS C:\\Users\\Stephanie>
</span> ${command}`;
terminalOutput.appendChild(line);
switch(command){
case "help":
print(`
Available Commands

help

about

skills

projects

contact

github

resume

clear
`);
break;
case "about":
print("Frontend Developer from Nigeria.");
break;
case "skills":
print("HTML CSS JavaScript Tailwind React");
break;
case "projects":
print("3 Featured Projects Available");
break;
case "contact":
print("Email:dalusteph988@gmail.com");
break;
case "github":
window.open("https://github.com/YOURUSERNAME");
break;
case "resume":
window.open("assets/Resume.pdf");
break;
case "clear":
terminalOutput.innerHTML="";
return;
default:
print("Unknown command.");
}

terminalOutput.scrollTop = terminalOutput.scrollHeight;

}

function print(text){
const p=document.createElement("p");
p.className="text-green-400 mt-2";
p.innerText=text;
terminalOutput.appendChild(p);
}

console.log(terminalInput);
console.log(terminalOutput);

const palette = document.getElementById("commandPalette");
const commandInput = document.getElementById("commandInput");
document.addEventListener("keydown",(e)=>{
if(e.ctrlKey && e.shiftKey && e.key==="P"){
e.preventDefault();
palette.classList.remove("hidden");
palette.classList.add("flex");
commandInput.focus();
}
});

const output = document.getElementById("output");

output.addEventListener("click", () => {
    const myCommand = document.getElementById("commandPalette");

    myCommand.classList.remove("hidden");
    myCommand.classList.add("flex");
});

const myCommand = document.getElementById("commandPalette");

myCommand.addEventListener("click", (e) => {
    if (e.target === myCommand) {
        myCommand.classList.add("hidden");
        myCommand.classList.remove("flex");
    }
});

document.querySelectorAll(".command-item").forEach(item=>{
item.addEventListener("click",()=>{
const command = item.dataset.command;
switch(command){
case "about":
document.getElementById("about").scrollIntoView({
behavior:"smooth"
});
break;
case "skills":
document.getElementById("skills").scrollIntoView({
behavior:"smooth"
});
break;
case "projects":
document.getElementById("projects").scrollIntoView({
behavior:"smooth"
});
break;
case "contact":
document.getElementById("contact").scrollIntoView({
behavior:"smooth"
});
break;
case "resume":
window.open("assets/Resume.pdf");
break;
case "github":
window.open("https://github.com/AMAZON-STEPH");
break;
case "theme":
document.body.classList.toggle("invert");
break;
}
palette.classList.add("hidden");
palette.classList.remove("flex");
});
});

commandInput.addEventListener("keyup",()=>{
const value = commandInput.value.toLowerCase();
document.querySelectorAll(".command-item").forEach(item=>{
item.style.display = item.innerText.toLowerCase().includes(value)
? "block"
: "none";
});
});
