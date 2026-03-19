const cl = console.log;

const commentForm = document.getElementById('commentForm')
const commentContainer = document.getElementById('commentContainer')
const fullnamecontrol = document.getElementById('fullname')
const usernamecontrol = document.getElementById('username')
const commentcontrol = document.getElementById('comment')
const likescontrol = document.getElementById('likes')
const addcommentbtn = document.getElementById('addcommentbtn')
const updatecommentbtn = document.getElementById('updatecommentbtn')
const spinner = document.getElementById('spinner')


const BASE_URL = `https://dummyjson.com`
const COMMENT_URL = `${BASE_URL}/comments`

function snackbar(Msg, icon) {
    Swal.fire({
        title: Msg,
        icon: icon,
        timer: 3000
    })
}

//read

function createcomments(arr) {
    let result = '';
    for (let i = arr.length - 1; i >= 0; i--) {
        result += `
        <div class="col-md-4 mb-4" id="${arr[i].id}">
         <div class="card shadow comment-card h-100">
          <div class="card-body">
           <h5>${arr[i].user.fullName}</h5>
            <p class="text-muted">@${arr[i].user.username}</p>
             <p>${arr[i].body}</p>
              <hr>
               <p>👍 Likes : ${arr[i].likes}</p>
               </div>

                <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                         <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Remove</button>
                         </div>
               
                </div>
                 </div>`

    }

    commentContainer.innerHTML = result;
}

function fetchBlog() {
    spinner.classList.remove('d-none')

    fetch(COMMENT_URL, {
        method: "GET",
        body: null,
        headers: {
            "content-type": "application/json",
            "auth": "Token From LS"
        }
    })
        .then(res => {
            if (res.ok) {
                return res.json()
            }
        })
        .then(data => {
            createcomments(data.comments)
        })
        .catch(err => {
            cl(err)
        })
        .finally(() => {
            spinner.classList.add('d-none')
        })
}

fetchBlog()

//create

function oncommentsubmit(eve) {
    eve.preventDefault()
    let comment_obj = {
        fullName: fullnamecontrol.value,
        username: usernamecontrol.value,
        body: commentcontrol.value,
        postId: 242,
        likes: Number(likescontrol.value),
        userId: 105
    }

    let comment_url = `${COMMENT_URL}/add`
    spinner.classList.remove('d-none')

    fetch(comment_url, {
        method: "POST",
        body: JSON.stringify(comment_obj),
        headers: {
            "content-type": "application/json",
            "auth": "Token From LS"
        }
    })
        .then(res => {
            if (res.ok) {
                return res.json()
            }
        })
        .then(data => {
            commentForm.reset()
            let col = document.createElement('div')
            col.className = `col-md-4 mb-4`
            col.id = data.id
            col.innerHTML = `
                        <div class="card shadow comment-card h-100">
                        <div class="card-body">
                        <h5>${comment_obj.fullName}</h5>
                            <p class="text-muted">@${comment_obj.username}</p>
                            <p>${comment_obj.body}</p>
                            <hr>
                            <p>👍 Likes : ${comment_obj.likes}</p>
                            </div>

                                <div class="card-footer d-flex justify-content-between">
                                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                                        <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Remove</button>
                                        </div>
                            
                                </div>`

            commentContainer.prepend(col)
            snackbar(`The  new comment With Id ${data.id} is Added Succefully !!`, 'success')
        })
        .catch(err => {
            cl(err)
        })
        .finally(() => {
            spinner.classList.add('d-none')
        })
}

//edit

function onEdit(ele) {
    let EDIT_ID = ele.closest('.col-md-4').id
    localStorage.setItem('EDIT_ID', EDIT_ID)
    let EDIT_URL = `${BASE_URL}/comments/${EDIT_ID}`

    spinner.classList.remove('d-none')
    fetch(EDIT_URL, {
        method: "GET",
        body: null,
        headers: {
            "content-type": "application/json",
            "auth": "Token From LS"
        }
    })
        .then(res => {
            if (res.ok) {
                return res.json()
            }
        })
        .then(data => {
            fullnamecontrol.value = data.user.fullName
            usernamecontrol.value = data.user.username
            commentcontrol.value = data.body
            likescontrol.value = data.likes

            updatecommentbtn.classList.remove('d-none')
            addcommentbtn.classList.add('d-none')
        })
        .catch(err => {
            cl(err)
        })
        .finally(() => {
            spinner.classList.add('d-none')
        })

}

//update

function oncommentupdate() {
    let UPDATE_ID = localStorage.getItem('EDIT_ID')
    UPDATE_URL = `${BASE_URL}/comments/${UPDATE_ID}`

    let UPDATED_OBJ = {
        fullName: fullnamecontrol.value,
        username: usernamecontrol.value,
        body: commentcontrol.value,
        postId: 242,
        likes: Number(likescontrol.value),
        userId: 105

    }
    spinner.classList.remove('d-none')
    fetch(UPDATE_URL,{
        method : "PATCH",
        body: JSON.stringify(UPDATED_OBJ),
        headers : {
            "content-type":"application/json",
            "auth":"Token From LS"
        }
    })
    .then(res =>{
        if(res.ok){
            return res.json()
        }
    })
    .then(data =>{
        commentForm.reset()

        let col = document.getElementById(UPDATE_ID)
        col.innerHTML =`
          <div class="card shadow comment-card h-100">
          <div class="card-body">
           <h5>${UPDATED_OBJ.fullName}</h5>
            <p class="text-muted">@${UPDATED_OBJ.username}</p>
             <p>${UPDATED_OBJ.body}</p>
              <hr>
               <p>👍 Likes : ${UPDATED_OBJ.likes}</p>
               </div>

                <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                         <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Remove</button>
                         </div>
               
                </div>`
                updatecommentbtn.classList.add('d-none')
                addcommentbtn.classList.remove('d-none')

                spinner.classList.add('d-none')
                snackbar(`The New comment With id ${UPDATE_ID} is Updated Successfully !!!`, 'success')
    })
    .catch(err =>{
        cl(err)
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })

}

//remove

function onRemove(ele){
    let REMOVE_ID = ele.closest('.col-md-4').id
    let REMOVE_URL = `${BASE_URL}/comments/${REMOVE_ID}`

     Swal.fire({
        title: "Do you want to remove this ?",
        showCancelButton: true,
        confirmButtonText: "REMOVE",
    }).then((result) => {
        if (result.isConfirmed) {
          spinner.classList.remove('d-none')

          fetch(REMOVE_URL,{
            method : "DELETE",
            body : null,
            headers : {
                'content-type':"application/json",
                "auth":"Token From LS"
            }
          })
          .then(res =>{
            if(res.ok){
                return res.json()
            }
          })
          .then(data =>{
            ele.closest('.col-md-4').remove()
            snackbar(`the comments  with id ${REMOVE_ID}is removed successfully !!!`, 'success')

          })
          .catch(err =>{
            cl(err)
          })
          .finally(()=>{
            spinner.classList.add('d-none')
          })

        }

    });  
}

commentForm.addEventListener('submit', oncommentsubmit)
updatecommentbtn.addEventListener('click', oncommentupdate)


