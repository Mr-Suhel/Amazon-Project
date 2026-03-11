import {formatCurrency} from '../../script/utils/money.js';


//group Test
console.log('test suite ; formatCurrency');
//name to test
console.log('Convert cents into dollars');
//doing test
if(formatCurrency(2095) === '20.95'){
console.log('correct')
}else{
    console.log('false')
}

console.log('Works wiht 0');
if(formatCurrency(0) === '0.00'){
console.log('correct')
}else{
    console.log('false')
}


console.log('Rounds up to the nearest cent');
if(formatCurrency(2000.5) === '20.01'){
console.log('correct')
}else{
    console.log('false')
}



