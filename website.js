let btn = document.querySelector("button");

let h1 = document.querySelector("h1")

let text = h1.innerText;

const body = document.body;
colors=[
    "red","blue","green","yellow","purple"
]

let prevCol = "";


btn.addEventListener("click", function(){
    
    let newCol;
    do {
        newCol = colors[Math.floor(Math.random() * colors.length)]
    } while (prevCol == newCol);

    body.style.backgroundColor = newCol;

    prevCol = newCol;

    h1.innerHTML = "";

    let lastColor = "";


    for(let letter of text){
        
        let newColor;
    
        do{
            newColor = colors[Math.floor(Math.random() * colors.length)];
        } while (newColor === lastColor);

        h1.innerHTML += `<span style = "color: ${newColor}">${letter}</span>`;

        lastColor = newColor;
    
    }

})

