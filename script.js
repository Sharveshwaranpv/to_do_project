const field=document.querySelector("#entry")
const addButton=document.querySelector("#add")
const undoButton=document.querySelector("#undo")
const list=document.querySelector("#tasks")
const count=document.querySelector("#count")
const feedback=document.querySelector("#feedback")

const tasks=[]

function renderTasks(){
    list.textContent=""
    for(let i=0;i<tasks.length;i++){
        const row= document.createElement("li")
        row.textContent=tasks[i]
        list.append(row)
    }
    count.textContent= tasks.length+(tasks.length ===1 ? " task":" tasks")
    undoButton.disabled=tasks.length===0
}

function addTasks(){
    const text=field.value.trim()
    if(text ===""){
        feedback.textContent="* Enter the Task First"
        return;
    }
    feedback.textContent=""
    tasks.push(text)
    field.value=""
    renderTasks()
}

function remove(){
    tasks.pop()
    renderTasks()
}

field.addEventListener("keydown",function (event){
    if(event.key==="Enter"){
        addTasks()
    }
})
field.addEventListener("keydown",function(event){
    if(event.key==="Backspace" && field.value===""){
        remove()
    }
})


addButton.addEventListener("click", addTasks)
undoButton.addEventListener("click", remove)
renderTasks()

