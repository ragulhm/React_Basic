



// function server(arr){
//     const seen = {};
//     const result = [];
    
//     for (let item of arr){
//         if(!seen[item]){
//             result.push(item);
//             seen[item] = true;
//         }
//     }
//     return result;
// }
// console.log(server([1,2,2,3,3,44,55,66,66,44]));

// const fruits = ["Banana", "Orange", "Apple", "Mango"];

// let size = fruits.length;


// console.log((size));


// let text1 = "Hello";
// let text2 = "World";
// let text3 = text1.concat(" ", text2);

// let tex1 = "23";
// let tex2 = "23";
// let tex3 =  tex1.concat("+", tex2);
// console.log((tex3));


function contfreq(arr){
    const flit = {};
    for ( let char of arr){
        if(flit[char]){
            flit[char] ++;
        }else{
            flit[char]=1;
        }
    }
    return flit;
}

console.log(contfreq("hi rakesh, today interview how was the preparation is going "));



// function longest(sentence){
//     const words = sentence.split(" ");
//     let  longestword = "";

//     for (let word of words){
//         if(word.length > longestword.length){
//             longestword = word;
//         }
//     }
//     return longestword;
// }

// console.log(longest("hello rakesh , how was the interview "));

//console.log(100,2)

