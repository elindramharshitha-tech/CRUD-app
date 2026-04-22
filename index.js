let form=document.querySelector('form')
let submitButton=document.querySelector('button')
let input=document.querySelector('input')
let userList=document.querySelector('section')

let getUsers=async()=>{
    let response=await fetch(`http://localhost:3000/user`)
    let finalusers=await response.json()

    finalusers.map(user=>{
        let container =document.createElement('aside')
        let name =document.createElement('p')
        let deleteButton=document.createElement('button')
        let editButton=document.createElement('button')
        let buttonContainer=document.createElement('div')

        name.innerHTML=user.name
        deleteButton.innerHTML='Delete'
        editButton.innerHTML='Edit'

        // ! Adding events
        deleteButton.addEventListener('click',()=>{
            deleteUser(user.id)
        })

        editButton.addEventListener('click',()=>{
            editUser(user)
        })

        buttonContainer.append(editButton,deleteButton)
        container.append(name,buttonContainer)
        userList.append(container)
    })
}
getUsers()



// ! Create user
let createUser=async()=>{
    await fetch(`http://localhost:3000/user`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify({name:input.value})
    })
}

submitButton.addEventListener('click',()=>{
    createUser()
})


// ! Delete user

let deleteUser=async(id)=>{
    await fetch(`http://localhost:3000/user/${id}`,{
        method:'DELETE'
    })
}


//  ! Edit user
let editUser=(value)=>{
    input.value=value.name

    let updateButton=document.createElement('button')
    updateButton.innerHTML='Update'

    updateButton.addEventListener('click',()=>{
        updateUser(value.id)
    })

    form.replaceChild(updateButton,submitButton)
}

let updateUser= async(id)=>{
    await fetch(`http://localhost:3000/user/${id}`,{
        method:'PUT',
        header:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify({name:input.value})
    })
}