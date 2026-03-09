const loginForm = document.getElementById(loginForm);
if(loginForm){
    loginForm.addEventListener('submit',function(e){
        e.preventDefault();

        const user =document.getElementById('username').value;
        const pass = document.getElementById('password').value;
        if(user === 'admin' && pass ==='admin123'){
            window.location.href = 'dashboard.html';
        } else {
            alert ('Invalid Username or Password! Try admin / admin123');
        }
    })
}
