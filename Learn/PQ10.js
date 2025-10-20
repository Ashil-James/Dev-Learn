let num=[];
let n = parseInt(prompt("Enter the number of elements in the array: "));

for(let i=0; i<n; i++)
{
    num[i]=parseInt(prompt(`Enter element ${i+1}: `));
}

num.forEach((element,index)=>{
    num[index]=element*element;
});

console.log("The squared elements of the array are: ");
for(let i=0; i<n; i++)
{
    console.log(num[i]);
}

