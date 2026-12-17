// const a = "10";
// const b = 5 ;

// const sum = a + b ;
// const sub = a - b ;

// console.log(sum);
// console.log(sub);




// const string = "The revolution will not be televised.";
// console.log(string);


// const badString1 = This is a test;
// const  badString2 = 'This is a test;
// const  badString3 = This is a test';

// const badString = "String";
// console.log(badString);


// const single = 'Single quotes';
// const double = "Double quotes";
// const backtick = `Backtick`;

// console.log(single);
// console.log(double);
// console.log(backtick);

// const badQuotes = "This is not allowed";
// console.log(badQuotes);




//  name = "Chris";
// const greeting = `Hello, ${name}`;
// console.log(greeting); const



// const one = "Hello, ";
// const two = "how are you?";
// const joined = `${two}${one}`;
// console.log(joined);


// const greeting2 = "Hello";
// const name2 = "Bob";
// console.log(greeting2 + ", " + name2);



// const greeting3 = "Howdy";
// const name3 = "Ramesh";
// console.log(`${greeting3}, ${name3}` );



// const song = "Fight the Youth";
// const score = 9 ;
// const highestScore = 10;
// const output = "I like the song ${song}. i gave it a score of ${   (score / highestScore)* 100 }% " ;
// console.log(output);


// const newLine2 = "One day you finally knew\nwhat you had to do, and began,";
// console.log(newLine2);

// const goodQuotes1 = 'She said  " I think so!"';
// const goodQuotes2 = `She said "I'm not going in there! "`;
// console.log(goodQuotes1);
// console.log(goodQuotes2);


// const bigmouth = 'I\' ve got no right to take my place...';
// console.log(bigmouth);


// const coolBandName = "Front ";
// const number = 242;
// console.log(coolBandName + number);

// const myString = "123";
// const myNum = Number(myString);
// console.log(typeof myNum);


// const myNum2 = 123;
// const myString2 = String(myNum2);
// console.log(typeof myString2);

// console.log(typeof '1231'); // logs the name of type of expression
// console.log(typeof 1231);

// const text1 = "Text";
// const bigInt1 = 1n;
// const num1 = 1;

// console.log(typeof text1); // <--> string
// console.log(typeof bigInt1); // <--> bigint
// console.log(typeof num1); // <--> number

// Type conversation

// // string --> number 
// // constructor Number : any -> number
// // Number(...) -> number;

// const str1 = "1200";
// const num1 = Number(str1);

// console.log(typeof str1); // <--> string
// console.log(typeof num1); // <--> number
// console.log(str1);
// console.log(num1);

// number --> string
// constructor String : any -> string
// String(...) -> string; 

// const num2 = 7777;
// const str2 = String(num2);

// console.log(typeof str2); // <--> string
// console.log(typeof num2); // <--> number
// console.log(str2);
// console.log(num2);

// const str3 = "Garsevan";
// const num3 = Number(str3);

// console.log(num3); // <--> NaN
// console.log(typeof num3); // <--> number


// const x = 4;
// const y = 3;
// const z = "2";

// const res1 = x + y + z;
// const res2 = z + x + y;

// console.log(res1);
// console.log(res2);


// const price = "4000";
// const discountPercent = 15;
// const num = Number(price);
// const sub = num - num*discountPercent/100;
// console.log(sub);

// const text = "50dram";
// const count = 2;
// const multiply = text * count;
// console.log(multiply);

// let val = "100";
// val -=20;
// console.log(typeof val);
// console.log(val);
// val +="5";
// console.log(typeof val);
// console.log(val);
// val -=5;
// console.log(typeof val);
// console.log(val);
// val *=2;
// console.log(typeof val);
// console.log(val);
// val +="1";
// console.log(typeof val); 
// console.log(val);


// const bill = "8500";
// const tipPercent = "10";
// const deliveryFee = 500;

// const bill1 = Number(bill);
// const tipPercent1 = Number(tipPercent);


// const percent = bill1 * tipPercent1/100;
// const sum = bill1 + percent + deliveryFee ;
// const result = `Ընդհանուր վճարման գումարը՝ ${sum} դրամ`;

// console.log(result);



// const hourlyRate = "2500";
// const hoursWorked = "8";
// const taxPercent = 20;

// const hourlyRate1 = Number(hourlyRate);
// const hoursWorked1 = Number (hoursWorked);

// const percent = hourlyRate1 * hoursWorked1 * taxPercent/100;
// const sum = hourlyRate1 * hoursWorked1 - percent;
// const result = `Մաքուր աշխատավարձը՝ ${sum} դրամ`;

// console.log(result);



// const usdAmount = "120";
// const exchangeRate = "390";
// const commission = 800;

// const usdAmount1 = Number(usdAmount);
// const exchangeRate1 = Number(exchangeRate);

// const multiply = exchangeRate * usdAmount - commission;
// const res = `Դուք կստանաք ${multiply} դրամ`

// console.log(res);



//  կիսատ թողած առաջադրանք
const quoteStart = "Don't judge each day by the harvest you reap. ";
const quoteEnd = "The quote is 63 characters long. I do not like green eggs and ham";           
const finalQuote = quoteStart + quoteEnd;
console.log(finalQuote);





// // 1 ին առաջադրանք
// const baseFare = "600";
// const distanceKm = "12";
// const pricePerKm = 100;


// const baseFare1 = Number(baseFare);
// const distanceKm1 = Number(distanceKm);

// const extrakm = distanceKm1 - 2;

// const multiply = extrakm * pricePerKm + baseFare1;
// const res = `Ուղևորության արժեքը՝ ${multiply} դրամ `;
// console.log(res);





//    2րդ առաջադրանք
//   const productPrice = "150000";
//   const downPayment = "30000";
//   const months = "12";
//   const totalInterest = 12000;

//   const productPrice1 = Number(productPrice);
//   const downPayment1 = Number(downPayment);
//   const months1 = Number(months)

//   const sub = productPrice1 - downPayment1;
//   const sum = sub + totalInterest;
//   const division = sum / months1;
//   const res = `Ամսական վճարը կազմում է ${division} դրամ`;
//   console.log(res);




// 3րդ առաջադրանք
//  const electricity = "4500";
//  const water = "1200";
//  const gas = "6300";
//  const roommates = "3";

//  const electricity1 = Number(electricity);
//  const water1 = Number(water);
//  const gas1 = Number(gas);
//  const roommates1 = Number(roommates)


//  const sum = electricity1 + water1 + gas1;
//  const division = sum / roommates1;
//  const res = `Ընդհանուր ${sum} դրամ, յուրաքանչյուրին ${division} դրամ`;
 
//  console.log(res);




// 4րդ առաջադրանք 
// const distance = "250";
// const consumptionPer100Km = "8";
// const fuelPrice = 520;

// const distance1 = Number(distance);
// const consumptionPer100Km1 = Number(consumptionPer100Km);
 
// const consumptionPer = distance * consumptionPer100Km1 / 100;
// const multiply = consumptionPer * fuelPrice;
// const res = `Ծախսվել է ${consumptionPer} լիտր վառելիք, արժեքը ${multiply} դրամ`

// console.log(res);




// 5րդ առաջադրանք 
//  const price = "4000";
//  const discountPercent = 15;
 
//  const price1 = Number(price);
//  const percent = price1 * discountPercent / 100;
//  const sub = price1 - percent;
//  const res = `Վերջնական գինը ${sub}դրամ`;

//  console.log(res);