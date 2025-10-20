let n=parseInt(prompt("Enter the number of elements in the array: "));
let arr=[];
for(let i=0; i<n; i++)
{
    arr[i]=parseInt(prompt(`Enter element ${i+1}: `));
}

let maxG90= arr.filter((element)=>{
    return element > 90;
});

console.log("The elements greater than 90 are: ");
for(let i=0; i<maxG90.length; i++)
{
    console.log(maxG90[i]);
}