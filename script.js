let students=[];



function addStudent(){


let name=document
.getElementById("name")
.value.trim();


let roll=Number(
document.getElementById("roll").value
);


let marks=Number(
document.getElementById("marks").value
);




if(name==="" || roll==="" || marks===""){


alert("Please fill all details");

return;


}




// Duplicate roll number checking

let existingStudent = students.find(
student => student.roll === roll
);



if(existingStudent){


alert(
"Roll number already exists! Enter unique roll number."
);


return;


}





let student={


name:name,

roll:roll,

marks:marks,

grade:getGrade(marks)


};



students.push(student);



displayStudents();



clearInput();


}






function getGrade(marks){


if(marks>=90)

return "A";


else if(marks>=75)

return "B";


else if(marks>=50)

return "C";


else

return "F";


}






function displayStudents(data=students){


let table=document
.getElementById("studentTable");



table.innerHTML="";



data.forEach((student,index)=>{


table.innerHTML+=`


<tr>

<td>${student.name}</td>

<td>${student.roll}</td>

<td>${student.marks}</td>

<td>${student.grade}</td>


<td>


<button class="delete"
onclick="deleteStudent(${index})">

Delete

</button>


</td>


</tr>


`;


});


updateStats();


}






function deleteStudent(index){


students.splice(index,1);


displayStudents();


}







function searchStudent(){


let type=document
.getElementById("searchType")
.value;



let value=document
.getElementById("search")
.value
.toLowerCase();




let result=students.filter(student=>{


if(type==="name")

return student.name
.toLowerCase()
.includes(value);



if(type==="roll")

return student.roll
.toString()
.includes(value);



if(type==="marks")

return student.marks
.toString()
.includes(value);



if(type==="grade")

return student.grade
.toLowerCase()
.includes(value);



});



displayStudents(result);


}







function clearSearch(){


document.getElementById("search")
.value="";


displayStudents();


}







function updateStats(){


document.getElementById("total")
.innerHTML=students.length;



let failed=students.filter(
student=>student.grade==="F"
);



document.getElementById("failed")
.innerHTML=failed.length;



}






function clearInput(){


document.getElementById("name")
.value="";


document.getElementById("roll")
.value="";


document.getElementById("marks")
.value="";


}