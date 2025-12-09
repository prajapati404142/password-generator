const upperset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerset = "abcdefghijklmnopqrstuvwxyz";
const numberset = "0123456789";
const symbolset = "!@#$%^&*()_:;<>?/|=~"; 


const totallen = document.getElementById("lennum");
const upperinput = document.getElementById('toupper');
const lowerinput = document.getElementById('tolower');
const numinput = document.getElementById('tonum');
const syminput = document.getElementById('tosym');
const disBox = document.getElementById('dis');

const getRandomData = (dataSet) => {
    return dataSet[Math.floor(Math.random() * dataSet.length)];
}
// var password='';
const generatePassword = (password='') => {
    if(upperinput.checked){
        password += getRandomData(upperset);
    }
    if(lowerinput.checked){
        password += getRandomData(lowerset);
    }
    if(numinput.checked){
        password += getRandomData(numberset);
    }
    if(syminput.checked){
        password += getRandomData(symbolset);
    } 
    if(password.length < totallen.value){
        return generatePassword(password);
    }
    var str =truncateString(password,totallen.value);
    if(str.length >= 8 && str.length <= 12){
        disBox.innerText = str;
    }else{
        alert("Password Length Required Between 8 to 12 character!!");
    }
    
}

function truncateString(str,num){
    if(str.length > num){
        let subStr = str.substring(0,num);
        return subStr;
    }else{
        return str;
    }
}