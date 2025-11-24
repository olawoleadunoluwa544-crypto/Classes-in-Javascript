class Person{
    constructor(name){
        this.name=name
    }
}

class Student extends Person{
    constructor(name,course){
        super (name)
        this.course=course
        this.id=Student.createID()
    }
    static createID(){
        return 'STU' + Math.floor(Math.random()*1000)
}
    getInfo(){
        return `Name: ${this.name}, Course: ${this.course}, ID: ${this.id}`
    }
}

const Students=[]
function registerStudent(){
    const name=document.getElementById('name').value
    const course=document.getElementById('course').value

    const student=new Student(name,course)
    Students.push(student)

    const list=document.getElementById('studentList')   
    const item=document.createElement('li')
    item.textContent=student.getInfo()
    list.appendChild(item)

    document.getElementById("regform").reset()
}   