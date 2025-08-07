let student_details ={
    Name:"Tharunika",
    Age:20,
    email_id:"dtharunika01@gmail.com",
};
//read
console.log(student_details);
//add
student_details.student_id=1049;
console.log(student_details);
//delete
delete student_details.Age;
console.log(student_details);


//square brackets
let student={};
student["I am Tharunika"]=true;
console.log(student["I am Tharunika"]);
delete student["I am Tharunika"];
console.log(student);

//computed
let fruit = prompt("Which fruit to buy?");
let bag ={
    [fruit]:5,
    age:20,
};
console.log(bag[fruit]);
console.log(bag.age);
console.log(fruit);

let student_details ={
    name:"Tharunika",
    Age:30,
    student_id:1049,
};
console.log(student_details);
//for 
for (let key in student_details){
    console.log(key);
    console.log(student_details[key]);
}

//copying values
let user={Name:"Tharunika"};
let admin=user;
admin.name='Tharu';
alert(user.name);
alert(user);

//object assign method
let _user ={Name:"Nivetha"};
console.log(_user);
let permissions1 ={canView:true};
let permissions2 ={canEdit:true};
Object.assign(_user,permissions1,permissions2);
alert(_user.Name);
alert(_user.canView);
alert(_user.canEdit);


//clone
let user_ ={
    Name:"Logeswari",
    Age:20,
    Sizes:{
        height:182,
        width:50,
    }
};
let clone = structuredClone(user_);
alert(user_.Sizes===clone.Sizes);
user_.Sizes.width=60;
alert(clone.Sizes.width);