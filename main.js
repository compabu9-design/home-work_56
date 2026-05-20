
// не коректный код
try{
const num = 10;
num = 10;
console.log(num);
}catch (err){
    console.log(err);
}finally{
    console.log('Код выполнился');
};


// // коректный код
// let num2 = 11;
// num2 = 12;
// console.log(num2);


try{
    throw new Error("Oops");
}catch (err){
    console.log(err.message);
};

let num2 =11;
num2 = 12;
console.log(num2);











const promise = new Promise((resolve, reject) => {
    setTimeout (() => {
        resolve('done');
    }, 1000);
});



promise.then(result => console.log(result))
.catch(err => console.log(error))
.finally(() => console.log('Код выполнилься'));

  con




