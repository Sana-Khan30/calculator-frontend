function calculate(){
  let input = document.getElementById('input').value;
  fetch("https://backend-five-nu-98.vercel.app/calculate" , {
    method : "POST",
    headers: {
      'Content-Type' : 'application/json'
    }, 
    body:JSON.stringify({expression : input})
    
  })
  .then(res => res.json())
.then(data => {
document.getElementById("result").innerText =data.result || data.error;
})
}