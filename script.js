function Student(name,age,course){

this.name=name;
this.age=age;
this.course=course;

this.introduce=function(){
return "Hi I am " + this.name + " and I study " + this.course;
}

}
Student.prototype.showCourseDetails = function(){
return "Currently enrolled in: " + this.course;
}

let students=[];

function addStudent(){

let name = document.getElementById("name").value;
let age = document.getElementById("age").value;
let course = document.getElementById("course").value;

if(name==""||age==""||course==""){
alert("Fill all fields");
return;
}

let newStudent = new Student(name,age,course);
students.push(newStudent);
displayStudents();

document.getElementById("name").value="";
document.getElementById("age").value="";
document.getElementById("course").value="";

}

function displayStudents(){

let output = document.getElementById("output");
output.innerHTML="";

students.forEach(function(student){
output.innerHTML+=`
<div class="card">
<h2>${student.name}</h2>
<p>Age: ${student.age}</p>
<p>Course: ${student.course}</p>
<p>${student.introduce()}</p>
<button onclick="alert('${student.showCourseDetails()}')">Show Course Detail</button>
</div>
`;
});

}

setInterval(function(){
let time=new Date();
document.getElementById("clock").innerHTML=time.toLocaleTimeString();
},1000);

let seconds=0;
let timerInterval;

function startTimer(){
if(timerInterval) return;
timerInterval=setInterval(function(){
seconds++;
let min=Math.floor(seconds/60);
let sec=seconds%60;
document.getElementById("timer").innerHTML=String(min).padStart(2,"0")+":"+String(sec).padStart(2,"0");
},1000);
}

function stopTimer(){
clearInterval(timerInterval);
timerInterval=null;
}