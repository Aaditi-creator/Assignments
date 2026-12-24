let count=0;

let display = document.getElementById("count");

document.getElementById("increament").addEventListener("click",function()
{
    count++;
    display.innerText = count;
});

document.getElementById("decreament").addEventListener("click", function() {
    count--;
    display.innerText = count;
});

document.getElementById("reset").addEventListener("click", function() {
    count = 0;
    display.innerText = count;
});


function updateValues() {

    document.getElementById("positive").innerText =
        count > 0 ? count : 0;

    document.getElementById("negative").innerText =
        count < 0 ? count : 0;

    document.getElementById("zero").innerText =
        count === 0 ? 1 : 0;
}
