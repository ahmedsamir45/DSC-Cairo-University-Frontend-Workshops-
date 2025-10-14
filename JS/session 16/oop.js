class Employee{
    #id;
    #password;
    constructor(name="unknown",age=0,id="notset",usrname="unkonw",password="",balance){
        // console.log("hello")
        this.name = name
        this.age = age
        this.#id = id
        this.usrname = usrname
        this.#password = password
    }
    introduce(){
        console.log(`hello ${this.name}, age is ${this.age} ,id: ${this.#id}`)
    }
    reset(id){
        this.#id=id
    }
    getID(){
        console.log(`id= ${this.#id}`)
    }
    getRole(){
        console.log("this is an employee")
    }

}

// const mohamed = new Employee("mohamed",19,"sfsf","mohamed123","12345")
// // mohamed.introduce()

// mohamed.reset(12)
// mohamed.getID()

class Developer extends Employee{

    constructor(name="unknown",age=0,id="notset",usrname="unkonw",password="",balance,labtop){
        super(name,age,id,usrname,password,balance);
        this.labtop = labtop
    }
        introduce(){
        console.log(`hello ${this.name}, age is ${this.age} , labtop:${this.labtop}`)
    }


}
const ahmed = new Developer("mohamed",19,"sfsf","mohamed123","12345",5000,"hp")
ahmed.introduce()