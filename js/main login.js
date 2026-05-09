function checkCredentials() {
    const pilotID = document.getElementById("pilotID").value;
    
    const accessKey = document.getElementById("accessKey").value;

    if (pilotID === "123456" && accessKey === "4600") {
        
        localStorage.setItem("isCaptainLoggedIn", "true");
        
        window.location.href = "index.html"; 
        
    } else {
        alert("Invalid ID or Access Key! Access Denied, Captain.");
    }
}