const blogTitle = document.getElementById("title");
const blogAuthor = document.getElementById("author");
const btnSend = document.getElementById('btnSend');
const newPost = document.getElementById('newPosttext');
const postContainer = document.getElementById('postContainer');
const btnClear = document.getElementById('btnClear'); 

// Laddar sparade inlägg när index-sidan laddas
let posts = JSON.parse(localStorage.getItem("posts")) || [];
renderPosts();

btnSend.addEventListener('click', (e) => { 
  e.preventDefault();

  const title = blogTitle.value.trim(); 
  const author = blogAuthor.value.trim(); 
  const message = newPost.value.trim();

 //Felmeddelande om inte alla fält är ifyllda
  if (!title || !author || !newPost.value) {
    alert("Du måste skriva i alla fält för att kunna spara inlägget."); 
    return; 
  }

  //Local storage
  const post = { title, author, message, date: new Date().toLocaleString("sv-SE") };
  posts.push(post);
  localStorage.setItem("posts", JSON.stringify(posts));

  addPost(post);

  blogTitle.value = "";
  blogAuthor.value = "";
  newPost.value = "";

  postContainer.scrollTop = postContainer.scrollHeight; 
});

// Radera alla inlägg i index-filen
btnClear.addEventListener('click', () => {
  if (confirm("Är du säker på att du vill ta bort alla inlägg?")) {
    localStorage.removeItem("posts");
    postContainer.innerHTML = "";
    posts = [];
  }
});

//Sparar nytt inlägg med författare, titel, datum
function addPost(post) { 
  const newMsgCard = document.createElement('div');
  newMsgCard.classList.add('card');

  const titleP = document.createElement('p'); 
  const authorP = document.createElement('p'); 
  const timeP = document.createElement('p'); 
  const msgP = document.createElement('p');

  titleP.textContent = `Titel: ${post.title}`;
  authorP.textContent = `Författare: ${post.author}`;
  timeP.textContent = post.date;
  msgP.textContent = post.message;

  newMsgCard.appendChild(titleP);
  newMsgCard.appendChild(authorP);
  newMsgCard.appendChild(timeP);
  newMsgCard.appendChild(msgP);

  postContainer.appendChild(newMsgCard);
}

function renderPosts() {
  postContainer.innerHTML = "";
  posts.forEach(addPost);
}
