const xhr = new XMLHttpRequest();
//send chesaka ventane radhu response, internet motham theragalli kadha,
//so,load anne event andhuku ante, vachinnapudu chuppi.
xhr.addEventListener('load',()=>{
  console.log(xhr.response);
});


//first one is type of message, second is where you want to send.
xhr.open('GET', 'httpd://supersimplebackend.dev');
//send is asynous ante wait cheyadhu anni.
xhr.send();
