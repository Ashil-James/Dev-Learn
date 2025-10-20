function countVowels(str){
    const vowels="aeiouAEIOU";
    let vowCount=0;

    for(let i of str){
        if(vowels.includes(i)){
            vowCount++;
        }
    }

    return vowCount;
}

let str=prompt("Enter a string to count the vowels: ");
let vowelCount=countVowels(str);
console.log(`The number of vowels in the string "${str}" is: ${vowelCount}`);