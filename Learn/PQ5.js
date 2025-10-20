let name=prompt("Enter your name");
name=name.toLowerCase();
let newusername="";

for(let i=0; i<name.length; i++)
{
    let ch=name[i];
    if(ch==' ')
    {
        continue;
    }else
    {
        newusername=newusername+ch;
    }
}

let username= `@${newusername}${newusername.length}`;
console.log("Your username is: ", username);