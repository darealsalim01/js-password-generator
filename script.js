function passgen(length, includelowercase, includeuppercase, includenumbers, includesymbols) {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

  let charsused = '';
  let password = '';

  charsused += includelowercase ? lowercase : '';
  charsused += includesymbols ? symbols : '';
  charsused += includeuppercase ? uppercase : '';
  charsused += includenumbers ? numbers : '';
  
  if (length <= 0) {
    return 'length must equal or greater than 1';
  }

  if (charsused.length === 0) {
    return 'At least 1 set character needs to be selected';
  }

  for (let i = 0; i < length; i++) {
    password += charsused[Math.floor(Math.random() * charsused.length)];
  }
   
  return password;
}

const isnumbers = document.getElementById("isnumbers");
const issymbols = document.getElementById("issymbols");
const isuppercase = document.getElementById("isuppercase");
const islowercase = document.getElementById("islowercase");
const button = document.getElementById("btn");
const result = document.getElementById("result");
const len = document.getElementById("passlength");

button.addEventListener("click", function() {
  let passlen = Number(len.value);
  let passwd = passgen(passlen, islowercase.checked, isuppercase.checked, isnumbers.checked, issymbols.checked);

  result.textContent = `The generated password is ${passwd}`;
});