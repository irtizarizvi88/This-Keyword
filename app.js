"use strict";
// this in global space

console.log(this) //global-object, global

// this iside a function

function x() {
    // the value depends on strict / non strict mode    
    console.log(this);
}


// this in non-strict mode - (this  substitution)

//if the value of thid keyword is undefined or null
//this keyword  will be replaced with global object
//only in non script mode

// this keyword  value depends how the function is called (window)

x(); //undefined
window.x();  //window

// this indside a objec't method

const student = {
    name: "Agha",  
    printName: function () {
        console.log(this.name) // value of this object
    },
};

student.printName();

const student2 = {
    name: "Irtiza",
};


// call apply bind methods(sharing methods)

student.printName.call(student2);

// this inside arrow function

const obj = {
    a: 10,
    x: () => {
        console.log(this);
    },
};
obj.x();

// this inside nested arrow function 

const obj2 = {
    a: 20,
    x: function () {
        const y = () => {
            console.log(this);
        };
        y();
    },
};
obj2.x();

// this inside dom

