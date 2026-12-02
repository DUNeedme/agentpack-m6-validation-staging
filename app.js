import {addTask,toggleTask,visibleTasks} from './state.mjs';
const key='m6-taskboard-v1',list=document.getElementById('tasks'),title=document.getElementById('task-title'),status=document.getElementById('status'),filter=document.getElementById('task-filter');
let tasks=JSON.parse(localStorage.getItem(key)||'[]');
function render(){
 list.replaceChildren();
 for(const task of visibleTasks(tasks,filter.value)){
  const row=document.createElement('li'),label=document.createElement('label'),box=document.createElement('input'),text=document.createElement('span');
  box.type='checkbox';box.checked=task.done;box.setAttribute('aria-label','Complete '+task.title);text.textContent=task.title;
  box.onchange=()=>{tasks=toggleTask(tasks,task.id);localStorage.setItem(key,JSON.stringify(tasks));render();};label.append(box,text);row.append(label);list.append(row);
 }
}
document.getElementById('add-form').onsubmit=event=>{event.preventDefault();try{tasks=addTask(tasks,title.value);localStorage.setItem(key,JSON.stringify(tasks));status.textContent='Added: '+title.value.trim();title.value='';render();}catch{status.textContent='Enter a task title';}};
filter.addEventListener('input',render);
render();
