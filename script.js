const form =
document.getElementById("contactForm");

form.addEventListener(
"submit",
async function(e){

    e.preventDefault();

    const contact = {
        name:
            document.getElementById("name").value,

        email:
            document.getElementById("email").value,

        message:
            document.getElementById("message").value
    };

    const response =
    await fetch(
        "http://localhost:8080/contacts",
        {
            method:"POST",
            headers:{
                "Content-Type":
                "application/json"
            },
            body:JSON.stringify(contact)
        }
    );

    const status =
    document.getElementById("status");

    if(response.ok){
        status.innerHTML =
        "✅ Message Sent Successfully!";
        form.reset();
    }
    else{
        status.innerHTML =
        "❌ Something went wrong!";
    }
});