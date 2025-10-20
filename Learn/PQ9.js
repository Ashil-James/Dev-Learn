let str=prompt("Enter a string: ");

const vowelCount=(str) =>{
    const vowels="aeiouAEIOU";
    let count=0;
    for(let char of str){
        if(vowels.includes(char)){
            count++;
        }
    }
    return count;
}

let count=vowelCount(str);
console.log(`The Nmber of vowels in the string "${str}" is: ${count}`);