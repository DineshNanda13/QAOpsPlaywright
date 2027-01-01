let message1: string = "hello";
message1 = "bye";
console.log(message1);
let age1: number = 2;
console.log(age1);
let flag: boolean = false;

let numbers1: number[] = [2,1,5];

//st will be have like JS here
let st : any = "any dataType";
st = 2;

function add(a: number,b: number): number
{
    return a+b;
}
add(3,4);

let user: {name:string, age:number, location:string} = {name:"Bob", age:34, location: "Delhi"};
console.log(user);