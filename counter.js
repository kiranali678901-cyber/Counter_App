let counter=0;
let incClick=0;
let decClick=0;

const countDisplay= document.getElementById("disCount");
const incDisplay= document.getElementById('disIncCount');
const decDisplay= document.getElementById("disDecCount");

function inc() {
	counter++;
		console.log(counter, 'counter')

	incClick= incClick >= 10 ? 0: incClick+1;
	
	update(); 
	// body...
}
function dec(){
	if(counter>0){counter--}
		console.log(counter, 'counter')
	decClick=decClick>=10 ? 0: decClick+1;
	

	update();
}

function update(){

countDisplay.textContent=counter;
incDisplay.textContent=incClick;
decDisplay.textContent=decClick;
}