console.log("Enter the number of elements in the array");
let n = parseInt(prompt("Enter the number of elements in the array: "));
let arr=[];

for(let i=0; i<n; i++)
{
    arr[i]=parseInt(prompt(`Enter element ${i+1}: `));
}

let sum=0;
for(let i=0;i<n ;i++)
{
    sum+=arr[i];
}

let avg= sum/n;
console.log("The sum of the array elements is: ", sum);
console.log("The average of the array elements is: ", avg);