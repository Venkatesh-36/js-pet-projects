document.getElementById("search").addEventListener('click',()=>{
    let city = document.getElementById("input").value;
    city = city.charAt(0).toUpperCase()+city.slice(1);
    if(city == ""){
        let error = document.getElementById("error");
        error.innerText = "Enter Data!!!";
        error.style.color = "red";
        return;
    }
    let regex = /^[A-Za-z]+$/;
    console.log(!regex.test(city));
    if(!regex.test(city)){
        let error = document.getElementById("error");
        error.innerText = "Enter Valid Data!!!";
        error.style.color = "red";
        return;
    }
    document.getElementById("error").innerText = "Loading...";
    let latitude;
    let longitude;
    let response = fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    response.then((msg)=>msg.json())
    .then((data)=>{
        if(data.results == null){
            let error = document.getElementById("error");
            error.innerText = "Not Found!!!!";
            error.style.color = "red";
            document.getElementById("temperature1").innerText = "";
            document.getElementById("rain1").innerText = "";
            document.getElementById("humility1").innerText = "";
        }
        else{
            let error = document.getElementById("error");
            error.innerText = city;
            error.style.color = "#0096c7";
        }
        latitude = data.results[0].latitude;
        longitude = data.results[0].longitude;
        return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,precipitation,relativehumidity_2m`);
    })
    .then((result)=>result.json())
    .then((data1)=>{
        document.getElementById("temperature1").innerText = data1.hourly.temperature_2m[0]+"°C";
        document.getElementById("rain1").innerText = data1.hourly.precipitation[0]+"mm";
        document.getElementById("humility1").innerText = data1.hourly.relativehumidity_2m[0]+"%";
    }).catch((error)=>{
        console.log(error);
    });
})