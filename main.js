let btnSubmit = document.getElementById('myForm')
let ism = document.getElementById('ism')

btnSubmit.addEventListener('submit',(e)=>{
    let val = ism.value
    alert('Assalomu alaykum '+ val + " ma'lumotlaring yuborildi")
    e.target.reset()
})