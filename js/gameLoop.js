var canvas;
var context;
var player;
var timer;
var interval = 1000 / 60;

canvas = document.getElementById("canvas");
context = canvas.getContext("2d");

// lane setup
var laneCount = 5;
var laneWidth = canvas.width / laneCount;
var currentLane = 2;

var moveAmount = 1;

// player
player = new GameObject(currentLane * laneWidth + laneWidth / 2, canvas.height - 50, 80, 80, "#7a2876");

timer = setInterval(animate, interval);

function animate()
{
    context.clearRect(0, 0, canvas.width, canvas.height);

    


    if(a)
    {
        currentLane -= moveAmount;

        if(currentLane < 0)
        {
            currentLane = laneCount - 1;
        }

        a = false;
    }


    if(d)
    {
        currentLane += moveAmount;

        if(currentLane >= laneCount)
        {
            currentLane = 0;
        }

        d = false;
    }

    // update player position
    player.x = currentLane * laneWidth + laneWidth / 2;

    drawLanes();
    player.drawRect();
    drawText();
}

function drawLanes()
{
    context.strokeStyle = "black";
    context.lineWidth = 2;

    for(var i = 0; i <= laneCount; i++)
    {
        context.beginPath();
        context.moveTo(i * laneWidth, 0);
        context.lineTo(i * laneWidth, canvas.height);
        context.stroke();
    }
}

function drawText()
{
    context.fillStyle = "black";
    context.font = "24px Arial";
    context.fillText("A = move left", 10, 30);
    context.fillText("D = move right", 10, 65);
   

    
}