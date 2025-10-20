let companies=["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

console.log("The companies in the array are:");
for(let i=0;i<companies.length;i++)
{
    console.log(companies[i]);
}

console.log("Removing the first company from the array...");
companies.shift();

console.log("The companies in the array after removing the first company are:");
for(let i=0;i<companies.length;i++)
{
    console.log(companies[i]);
}

console.log("Removing Uber and Add OLA to the array...");
companies.splice(1,1,"OLA");
console.log("The companies in the array after removing Uber and adding OLA are:"); 
for(let i=0;i<companies.length;i++)
{
    console.log(companies[i]);
}

console.log("Adding a new company 'Amazon' to the end of the array...");
companies.push("Amazon");
console.log("The companies in the array after adding 'Amazon' are:");
for(let i=0;i<companies.length;i++)
{
    console.log(companies[i]);
}
