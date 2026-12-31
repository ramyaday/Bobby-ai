const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const store = {
  get(key, fallback){try{return JSON.parse(localStorage.getItem("bobby_"+key)) ?? fallback}catch{return fallback}},
  set(key,value){localStorage.setItem("bobby_"+key,JSON.stringify(value))}
};
const titles={home:"Dashboard",chat:"AI Chat",studio:"Creative Studio",projects:"My Projects",automation:"Automation",integrations:"Integrations"};
function go(view){$$(".view").forEach(v=>v.classList.toggle("active",v.id===view));$$(".nav").forEach(n=>n.classList.toggle("active",n.dataset.view===view));$("#pageTitle").textContent=titles[view]||"Dashboard";$("#sidebar").classList.remove("open");if(view==="projects")renderProjects()}
$$(".nav").forEach(n=>n.addEventListener("click",()=>go(n.dataset.view)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
$("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));

let messages=store.get("messages",[]);
function renderMessages(){const box=$("#chatMessages");box.innerHTML="";messages.forEach(m=>{const el=document.createElement("div");el.className="message";const b=document.createElement("b");b.textContent="Your saved prompt";const p=document.createElement("div");p.textContent=m.text;el.append(b,p);box.append(el)})}
renderMessages();
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();const text=$("#chatInput").value.trim();if(!text)return;messages.push({text,at:Date.now()});store.set("messages",messages);renderMessages();$("#chatInput").value="";});

let projects=store.get("projects",[]);
const dialog=$("#projectDialog");let editing=null;
function renderProjects(){const box=$("#projectList");box.innerHTML="";if(!projects.length){box.innerHTML='<div class="empty">No projects yet. Create your first project brief.</div>';return}
 projects.forEach((p,i)=>{const item=document.createElement("div");item.className="project";const info=document.createElement("div");const name=document.createElement("strong");name.textContent=p.name;const notes=document.createElement("p");notes.textContent=p.notes||"No notes";info.append(name,notes);const actions=document.createElement("div");actions.className="project-actions";const edit=document.createElement("button");edit.className="outline";edit.textContent="Edit";edit.onclick=()=>openProject(i);const del=document.createElement("button");del.className="outline";del.textContent="Delete";del.onclick=()=>{projects.splice(i,1);store.set("projects",projects);renderProjects()};actions.append(edit,del);item.append(info,actions);box.append(item)})
}
function openProject(i=null){editing=i;$("#dialogTitle").textContent=i===null?"New project":"Edit project";$("#projectName").value=i===null?"":projects[i].name;$("#projectNotes").value=i===null?"":projects[i].notes;dialog.showModal()}
$("#newProject").onclick=()=>openProject();
$("#projectForm").addEventListener("submit",e=>{if(e.submitter?.value==="cancel")return;e.preventDefault();const name=$("#projectName").value.trim();if(!name)return;const p={name,notes:$("#projectNotes").value.trim(),updated:Date.now()};if(editing===null)projects.unshift(p);else projects[editing]=p;store.set("projects",projects);dialog.close();renderProjects()});

$$("[data-kind]").forEach(b=>b.addEventListener("click",()=>{openProject();$("#projectName").value=b.dataset.kind+" brief";$("#projectNotes").value="Goal:\nAudience:\nStyle:\nScenes / content:\nDialogue or narration:\nMusic / sound:\nOutput format:\n";}));

let steps=store.get("steps",["Trigger: When I start this workflow","Action: Prepare a content brief","Review: Ask me for approval"]);
function renderSteps(){const box=$("#steps");box.innerHTML="";steps.forEach((s,i)=>{const row=document.createElement("div");row.className="step";const num=document.createElement("span");num.className="step-num";num.textContent=i+1;const input=document.createElement("input");input.value=s;input.setAttribute("aria-label","Workflow step "+(i+1));input.onchange=()=>{steps[i]=input.value};const del=document.createElement("button");del.textContent="Remove";del.onclick=()=>{steps.splice(i,1);renderSteps()};row.append(num,input,del);box.append(row)})}
renderSteps();
$("#addStep").onclick=()=>{steps.push("New step: describe an action");renderSteps()};
$("#saveWorkflow").onclick=()=>{steps=$$("#steps input").map(x=>x.value.trim()).filter(Boolean);store.set("steps",steps);renderSteps();$("#saveWorkflow").textContent="Saved ✓";setTimeout(()=>$("#saveWorkflow").textContent="Save workflow",1500)};

renderProjects();
