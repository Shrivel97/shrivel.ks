class Student {
    constructor(name,dept)
    {
        this.name=name;
        this.dept=dept;

    }
    display(){
        console.log(`Name: ${this.name}, Dept: ${this.dept}`);
    }
}

const s1=new Student("Anthu","CSE");
s1.display();
