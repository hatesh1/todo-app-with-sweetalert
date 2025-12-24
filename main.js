
let arr = []
let editIndex = null; // Track which item is being edited

function toDo_Create(event){
    event.preventDefault()
    
    let inputval = document.querySelector(".inputValue").value
    
    // Check if input is empty
    if (inputval.trim() === "") {
        Swal.fire({
            icon: 'warning',
            title: 'Oops...',
            text: 'Please enter a task!',
            confirmButtonColor: '#667eea'
        })
        return
    }
    
    // If we're in edit mode
    if (editIndex !== null) {
        Swal.fire({
            title: 'Update Task?',
            text: 'Are you sure you want to update this task?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#667eea',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, update it!',
            cancelButtonText: 'Cancel'
        }).then((result) => {
            if (result.isConfirmed) {
                // Update the existing item at editIndex
                arr[editIndex] = inputval
                
                // Reset edit mode
                editIndex = null
                
                // Reset button text
                document.getElementById("typesbuttons").innerHTML = '<i class="fas fa-plus"></i> Submit'
                
                document.querySelector(".inputValue").value = ""
                
                // Render all todos
                renderTodos()
                
                Swal.fire({
                    icon: 'success',
                    title: 'Updated!',
                    text: 'Task has been updated.',
                    confirmButtonColor: '#667eea',
                    timer: 1500
                })
            }
        })
    } else {
        // Add new item
        arr.unshift(inputval)
        
        document.querySelector(".inputValue").value = ""
        
        // Render all todos
        renderTodos()
        
        Swal.fire({
            icon: 'success',
            title: 'Task Added!',
            text: 'New task has been added to your list.',
            confirmButtonColor: '#667eea',
            timer: 1500,
            showConfirmButton: false
        })
    }
}

function delete_todo(i){
    Swal.fire({
        title: 'Delete Task?',
        text: 'Are you sure you want to delete this task?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#667eea',
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {
            arr.splice(i, 1)
            
            // If we delete the item being edited, reset edit mode
            if (editIndex === i) {
                editIndex = null
                document.getElementById("typesbuttons").innerHTML = '<i class="fas fa-plus"></i> Submit'
                document.querySelector(".inputValue").value = ""
            } else if (editIndex > i) {
                // Adjust editIndex if we delete an item before it
                editIndex--
            }
            
            // Render all todos
            renderTodos()
            
            Swal.fire({
                icon: 'success',
                title: 'Deleted!',
                text: 'Task has been deleted.',
                confirmButtonColor: '#667eea',
                timer: 1500
            });
        }
    });
}

function edit_todo(i){
    // Set the input field value to the todo we want to edit
    document.querySelector(".inputValue").value = arr[i]
    
    // Set editIndex to current index
    editIndex = i
    
    // Change button text to "Update"
    document.getElementById("typesbuttons").innerHTML = '<i class="fas fa-edit"></i> Update'
    
    document.querySelector(".inputValue").focus()
    
    // Show edit mode notification
    Swal.fire({
        icon: 'info',
        title: 'Edit Mode',
        text: 'You are now editing a task. Make your changes and click Update.',
        confirmButtonColor: '#667eea',
        timer: 2000,
        showConfirmButton: false
    })
}

// Helper function to render todos
function renderTodos(){
    let resultContainer = document.querySelector("#todoContainer")
    let emptyState = document.querySelector("#emptyState")
    let taskCount = document.querySelector("#taskCount")
    
    // Update task count
    taskCount.textContent = arr.length
    
    // Show/hide empty state
    if (arr.length === 0) {
        emptyState.style.display = 'block'
    } else {
        emptyState.style.display = 'none'
    }
    
    // Clear container
    resultContainer.innerHTML = ''
    
    // Add empty state back
    resultContainer.appendChild(emptyState)
    
    // Render all todos
    for (let i = 0; i < arr.length; i++) {
        let todoItem = document.createElement('div')
        todoItem.className = 'todo-item'
        todoItem.innerHTML = `
            <div class="todo-text">${arr[i]}</div>
            <div class="todo-actions">
                <button class="todo-btn edit-btn" onclick="edit_todo(${i})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="todo-btn delete-btn" onclick="delete_todo(${i})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `
        resultContainer.appendChild(todoItem)
    }
}

// Initialize the app
renderTodos();







    // let arr = []
    
    // function toDo_Create(event){
    //     event.preventDefault();
    
    //     let inputval = document.querySelector(".inputValue").value;
    
    //     arr.unshift(inputval);
    
    //     document.querySelector(".inputValue").value = ""
    
    
    //     let resultContainner = document.querySelector(".result")
    
    //     resultContainner.innerHTML = ""
    
    //     for (let i = 0; i < arr.length; i++) {
    //         resultContainner.innerHTML += `<p>${arr[i]}</p> <button onclick="delete_todo(${i})"> delete </button> <button onclick="edit_todo(${i})"> Edit </button>`
    //     }
                
    // }
    
    
    // function delete_todo(i){
    
    //     arr.splice(i, 1);
    
    //     document.querySelector(".inputValue").value = ""
    
         
    //     let resultContainner = document.querySelector(".result")
    
    //     resultContainner.innerHTML = ""
    
    //     for (let i = 0; i < arr.length; i++) {
    //         resultContainner.innerHTML += `<p>${arr[i]}</p> <button onclick="delete_todo(${i})"> delete </button>`
    //     }
        
    // }
    
    // function edit_todo(i){
    //     // alert(arr[i])
    
    //     // button type update 
    //     // update functio call  update kare us id p jo se le rahe hn
    
    //     document.querySelector(".inputValue").value = arr[i];
    
    //      document.getElementById("typesbuttons").innerHTML = "update"
    
    //      document.querySelector(".inputValue").focus();
    
    
        
    // }
    

    // let arr = []
    // let editIndex = null; // Track which item is being edited
    
    // function toDo_Create(event){
    //     event.preventDefault();
        
    //     let inputval = document.querySelector(".inputValue").value;
        
    //     // If we're in edit mode
    //     if (editIndex !== null) {
    //         // Update the existing item at editIndex
    //         arr[editIndex] = inputval;
            
    //         // Reset edit mode
    //         editIndex = null;
            
    //         // Reset button text
    //         document.getElementById("typesbuttons").innerHTML = "Submit";
    //     } else {
    //         // Add new item
    //         arr.unshift(inputval);
    //     }
        
    //     document.querySelector(".inputValue").value = ""
        
    //     // Render all todos
    //     renderTodos();
    // }
    
    // function delete_todo(i){
    //     arr.splice(i, 1);
    //     document.querySelector(".inputValue").value = ""
    //     renderTodos();
    // }
    
    // function edit_todo(i){
    //     // Set the input field value to the todo we want to edit
    //     document.querySelector(".inputValue").value = arr[i];
        
    //     // Set editIndex to current index
    //     editIndex = i;
        
    //     // Change button text to "Update"
    //     document.getElementById("typesbuttons").innerHTML = "Update";
        
    //     // Focus on input field
    //     document.querySelector(".inputValue").focus();
    // }
    
    // // Helper function to render todos
    // function renderTodos(){
    //     let resultContainer = document.querySelector(".result");
    //     resultContainer.innerHTML = "";
        
    //     for (let i = 0; i < arr.length; i++) {
    //         resultContainer.innerHTML += `<p>${arr[i]}</p> <button onclick="delete_todo(${i})"> delete </button> <button onclick="edit_todo(${i})"> Edit </button>`;
    //     }
    // }