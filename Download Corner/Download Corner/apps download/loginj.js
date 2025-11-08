function myfunction()
{
    var un=document.forms["myform"]["uname"].value;
    var pw=document.forms["myform"]["pass"].value;

    if(un=="mayur" && pw=="1234")
    {
        alert("Login Successful");
        window.location.href="insta.html";
    }
    else{
        alert("Invaild Credentials");
    }
}