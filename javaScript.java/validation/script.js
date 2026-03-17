function validateForm()
{
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var msg = document.getElementById("msg");

    // Name: only letters
    var namePattern = /^[A-Za-z]+$/;

    // Email: valid format
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name == "")
    {
        msg.innerHTML = "❌ Name cannot be empty";
        msg.style.color = "red";
        return false;
    }

    if(!namePattern.test(name))
    {
        msg.innerHTML = "❌ Invalid Name! No numbers or special characters allowed";
        msg.style.color = "red";
        return false;
    }

    if(email == "")
    {
        msg.innerHTML = "❌ Email cannot be empty";
        msg.style.color = "red";
        return false;
    }

    if(!emailPattern.test(email))
    {
        msg.innerHTML = "❌ Invalid Email! Enter proper format";
        msg.style.color = "red";
        return false;
    }

    msg.innerHTML = "✅ Form submitted successfully!";
    msg.style.color = "green";

    return false; // prevents page refresh
}