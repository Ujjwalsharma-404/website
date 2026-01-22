let captcha='';
function openLogin(){document.getElementById('loginModal').style.display='block';generateCaptcha();}
function closeLogin(){document.getElementById('loginModal').style.display='none';}
function generateCaptcha(){captcha=Math.random().toString(36).substring(2,7);document.getElementById('captchaText').innerText=captcha;}
function login(){
 let r=regno.value,p=password.value,c=captchaInput.value;
 if(r==='10010921820'&&p==='Ppu@1210220805'&&c===captcha){location='dashboard.html';}
 else alert('Invalid credentials');
}
function openResults(){location='results.html';}
function viewMarks(){
 if(exam.value==='CGL'&&year.value==='2025')
  document.getElementById('marksCard').style.display='block';
 else alert('Select CGL and 2025');
}