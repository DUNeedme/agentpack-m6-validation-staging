export function addTask(tasks,title){
 if(typeof title!=='string'||!title.trim())throw new TypeError('Enter a task title');
 return [...tasks,{id:Math.max(0,...tasks.map(t=>t.id))+1,title:title.trim(),done:false}];
}
export function toggleTask(tasks,id){return tasks.map(t=>t.id===id?{...t,done:!t.done}:t);}
function foldAscii(value){return value.replace(/[A-Z]/g,letter=>String.fromCharCode(letter.charCodeAt(0)+32));}
export function visibleTasks(tasks,query){const needle=foldAscii(query);return tasks.filter(task=>foldAscii(task.title).includes(needle));}
