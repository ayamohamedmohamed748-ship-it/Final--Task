function SayHello() {
alert(" مرحبا بك فى صفحة الطالبة/ ايه محمد محمود عطية");

    
}
function CheckGrade(){
let degree= Number(document.getElementById("Score").value);

if (degree>=50) {
    document.getElementById("result").innerText="النتيجه : مبروك نا جح!";
}

else{

    document.getElementById("result").innerText=" النتيجه : للاسف راسب!";
}




}







