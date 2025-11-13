// Task1 

function convertTemperature(value, type) {
  let sol;

  if (type === "C") {
    
    sol = (value * 9 / 5) + 32;
    console.log(value + "C = " + result + "F");
  } 
  else if (type === "F") {
   
    sol = (value - 32) * 5 / 9;
    console.log(value + "F = " + result + "C");
  } 
  else {
    console.log("Please enter a valid type: 'C' or 'F'");
  }

  return sol;
}


convertTemperature(25, "C"); 
convertTemperature(77, "F"); 


//Task-2
function capitalizeWords(str) {
 
  let words = str.split(" ");

  for (let i = 0; i < words.length; i++) {
    let word = words[i];


    if (word.length > 0) {
      words[i] = word[0].toUpperCase() + word.slice(1).toLowerCase();
    }
  }


  return words.join(" ");
}


let sentence = "hello world";
let res = capitalizeWords(sentence);
console.log(res); 


//Task 4

function secondLargest(arr) {
  let largest = arr[0];
  let second = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      second = largest;
      largest = arr[i];
    } else if (arr[i] > second && arr[i] < largest) {
      second = arr[i];
    }
  }

  return second;
}

console.log(secondLargest([10, 20, 5, 8]));

