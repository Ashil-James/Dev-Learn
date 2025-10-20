
let n=parseInt(prompt("Enter the number of elements in the array: "));
let arr=[];

for(let i=0; i<n; i++)
{
    arr[i]=i+1;
}

let sum= arr.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
});

let prod=arr.reduce((accumulator, currentValue)=>{
    return accumulator * currentValue;
});

console.log("The product of the array elements is: ", prod);
console.log("The sum of the array elements is: ", sum);
