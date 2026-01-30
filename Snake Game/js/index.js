//game constants
let totalrows=50;
let totalcolumns=50;
let direction={x:0,y:0};
let speed=8;
let lastPaintTime=0;
let snakeArr=[{x:2,y:2}];
let food={x:5,y:5};
let score=0;
const board = document.querySelector('.board');
const scoreElement = document.querySelector('.score');



//game func
let main=(ctime)=>{
window.requestAnimationFrame(main);
if((ctime-lastPaintTime)/1000<1/speed){
    return;
}
lastPaintTime=ctime;
gameEngine();
}

let isCollide=(snake)=>{
    for(let index=1;index<snake.length;index++){
        if(snake[index].x===snake[0].x && snake[index].y===snake[0].y){
            return true;
        }
        
    }
    if(snake[0].x>=totalcolumns || snake[0].y>=totalrows || snake[0].x<0 || snake[0].y<0){
            return true;
        }
    return false;
}

function gameEngine(){
//update snake array and food
if(isCollide(snakeArr)){
    alert("Game Over");
    snakeArr=[{x:2,y:2}];
    direction={x:0,y:0};
    score=0;
}

//food ate
if(snakeArr[0].y===food.y && snakeArr[0].x===food.x){
    score++;
    scoreElement.innerHTML="Score: "+score;
    snakeArr.unshift({x:snakeArr[0].x+direction.x,y:snakeArr[0].y+direction.y});
    food={x:Math.floor(Math.random()*totalcolumns+1),y:Math.floor(Math.random()*totalrows+1)};
}

//move snake
for(let i=snakeArr.length-2;i>=0;i--){
    snakeArr[i+1]={...snakeArr[i]};
}
snakeArr[0].x+=direction.x;
snakeArr[0].y+=direction.y;

//render the snake 
board.innerHTML="";
snakeArr.forEach((e,index)=>{
    snakeElement=document.createElement('div');
    snakeElement.style.gridRowStart=e.y;
    snakeElement.style.gridColumnStart=e.x;
    snakeElement.classList.add('head');

    board.appendChild(snakeElement);
})

//render the food
foodElement=document.createElement('div');
foodElement.style.gridRowStart=food.y;
foodElement.style.gridColumnStart=food.x;
foodElement.classList.add('food');
board.appendChild(foodElement);

}











window.requestAnimationFrame(main);
window.addEventListener('keydown',e=>{
    direction={x:0,y:1};
    switch(e.key){
        case "ArrowUp":
            console.log("ArrowUp");
            direction.x=0;
            direction.y=-1;
            break;
        case "ArrowDown":
            console.log("ArrowDown");
            direction.x=0;
            direction.y=1;
            break;
        case "ArrowLeft":
            console.log("ArrowLeft");
            direction.x=-1;
            direction.y=0;
            break;
        case "ArrowRight":
            console.log("ArrowRight");
            direction.x=1;
            direction.y=0;
            break;
        default:
            break;
    }
});
