const form=document.getElementById("taskForm");
const input=document.getElementById("taskInput");
const list=document.getElementById("taskList");
let tasks=JSON.parse(localStorage.getItem("todoTasks")||"[]");
let filter="all";
function render(){
 localStorage.setItem("todoTasks",JSON.stringify(tasks));
 list.replaceChildren();
 const visible=tasks.filter(t=>filter==="all"||(filter==="completed"?t.done:!t.done));
 if(!visible.length){let li=document.createElement("li");li.className="empty";li.textContent="No tasks to show";list.append(li);}
 visible.forEach(t=>{
  const li=document.createElement("li");
  const check=document.createElement("input");check.type="checkbox";check.checked=t.done;
  check.setAttribute("aria-label","Mark "+t.text+" complete");
  check.onchange=()=>{t.done=check.checked;render()};
  const label=document.createElement("span");label.textContent=t.text;
  if(t.done)label.className="done";
  const edit=document.createElement("button");edit.textContent="Edit";
  edit.onclick=()=>{const s=prompt("Edit task",t.text);if(s!==null&&s.trim()){t.text=s.trim();render()}};
  const del=document.createElement("button");del.textContent="Delete";
  del.onclick=()=>{tasks=tasks.filter(x=>x.id!==t.id);render()};
  li.append(check,label,edit,del);list.append(li);
 });
 document.getElementById("count").textContent=tasks.filter(t=>!t.done).length+" tasks remaining";
 document.querySelectorAll("[data-filter]").forEach(b=>b.classList.toggle("selected",b.dataset.filter===filter));
}
form.onsubmit=e=>{
 e.preventDefault();const s=input.value.trim();if(!s)return;
 tasks.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2),text:s,done:false});
 input.value="";filter="all";render();input.focus();
};
document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render()});
document.getElementById("clear").onclick=()=>{tasks=tasks.filter(t=>!t.done);render()};
render();
