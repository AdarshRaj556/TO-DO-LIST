let input=document.getElementById("todo_input");
let addBtn=document.getElementById("add-btn");
let list=document.getElementById("todo_list");
const saved=localStorage.getItem("todos");
const todos=saved? JSON.parse(saved):[];

function saveTodos(){
    localStorage.setItem("todos",JSON.stringify(todos));
}

function createToDoNode(todo,index){
    const li=document.createElement("li");
    const checkbox=document.createElement("input");
    checkbox.type="checkbox";
    checkbox.checked=!!todo.completed;
    checkbox.addEventListener("change",()=>{
        todo.completed=checkbox.checked;
        if(todo.completed){
            textSpan.style.textDecoration="line-through";
        }else{
            textSpan.style.textDecoration="";
        }
        saveTodos();
    })
    const textSpan=document.createElement("span");
    textSpan.textContent=todo.text;
    if(todo.completed){
        textSpan.style.textDecoration="line-through";
    }else{
        textSpan.style.textDecoration="";
    }
    textSpan.style.margin="0 8px";
    textSpan.addEventListener("dblclick",()=>{
        const newText=prompt("Edit text",todo.text);
        if(newText!==null){
            todo.text=newText.trim();
            textSpan.textContent=todo.text;
            saveTodos();
        }
    })
    const delBtn=document.createElement("button");
    delBtn.textContent="Delete";
    delBtn.addEventListener("click",()=>{
        todos.splice(index,1);
        render();
        saveTodos();
    })
    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(delBtn);
    return li;
}
function render(){
    list.innerHTML="";
    todos.forEach((todo,index)=>{
        const node=createToDoNode(todo,index);
        list.appendChild(node);
    })
}

function addTodo(){
    const text=input.value.trim();
    if(!text){
        return;
    }
    todos.push({text,completed:false});
    input.value="";
    render();
    saveTodos();
}
addBtn.addEventListener("click",addTodo);
render();