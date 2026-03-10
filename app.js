async function github() {
    try{
        const response = await fetch("https://api.github.com/users");
         if(!response.ok){      
             throw new Error("Data is not persent");
     }
     const data = await response.json();
    //    console.log(data);
     
    const parent = document.getElementById("first");

    for(let user of data){
        
        const element = document.createElement("div");
        element.classList.add("user");

        const image = document.createElement('img');
        image.src = user.avatar_url;

        image.addEventListener("click", () => {
                  showUserDetails(user.url);
        });


        const userName = document.createElement('h2');
        userName.textContent = user.login;

        const anchor = document.createElement('a');
        anchor.href = user.html_url;
        anchor.textContent = "Visit Profile";

        element.append(image,userName,anchor);
        parent.append(element);
    }
    }
    catch(error){
        console.log("error");
    }


    }

    github();

    async function showUserDetails(url){

    const response = await fetch(url);
    const data = await response.json();

    const newWindow = window.open("", "_blank");

    newWindow.document.write(`
    <html>
    <head>
        <title>${data.login} Profile</title>

        <style>

        body{
            font-family: Arial;
            background:#0d1117;
            display:flex;
            justify-content:center;
            align-items:center;
            height:100vh;
            color:white;
        }

        .card{
            background:#161b22;
            padding:30px;
            border-radius:10px;
            text-align:center;
            width:320px;
            box-shadow:0 0 20px rgba(0,0,0,0.5);
        }

        img{
            width:120px;
            border-radius:50%;
            margin-bottom:15px;
        }

        h2{
            margin:5px 0;
        }

        .stats{
            display:flex;
            justify-content:space-around;
            margin-top:20px;
        }

        .btn{
            display:inline-block;
            margin-top:20px;
            padding:10px 20px;
            background:#238636;
            color:white;
            text-decoration:none;
            border-radius:5px;
        }

        </style>

    </head>

    <body>

        <div class="card">

            <img src="${data.avatar_url}">

            <h2>${data.name || "No Name"}</h2>
            <p>@${data.login}</p>

            <p>${data.bio || "GitHub User"}</p>

            <div class="stats">
                <div>
                    <h3>${data.followers}</h3>
                    <p>Followers</p>
                </div>

                <div>
                    <h3>${data.following}</h3>
                    <p>Following</p>
                </div>

                <div>
                    <h3>${data.public_repos}</h3>
                    <p>Repos</p>
                </div>
            </div>

            <a class="btn" href="${data.html_url}" target="_blank">
            Visit GitHub
            </a>

        </div>

    </body>
    </html>
    `);
}