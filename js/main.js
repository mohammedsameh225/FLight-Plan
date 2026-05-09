window.onscroll = function() {
  const nav = document.querySelector('.navbar-head');
  if (window.scrollY > 15) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
};




const tabs = document.querySelectorAll("#routeTabs .route-tab");

tabs.forEach(tab => {
  tab.addEventListener("click", function () {

    tabs.forEach(t => t.classList.remove("active"));

    this.classList.add("active");

  });
});




function showTab(tab) {
  
  document.getElementById('notamsPage').style.display = 'none';
  document.getElementById('weatherPage').style.display = 'none';

  document.querySelectorAll('.ttab').forEach(t => t.classList.remove('active'));

  
  if (tab === 'notams') {
    document.getElementById('notamsPage').style.display = 'block';
    document.querySelectorAll('.ttab')[1].classList.add('active');
  } 
  else if (tab === 'weather') {
    document.getElementById('weatherPage').style.display = 'block';
    document.querySelectorAll('.ttab')[2].classList.add('active');
  }
}










const allNotams = document.querySelectorAll('.notam-card1');

allNotams.forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('active');
        
        allNotams.forEach(otherCard => {
            if (otherCard !== card) {
                otherCard.classList.remove('active');
            }
        });
    });
});









document.addEventListener("DOMContentLoaded", function() {
    const authStatus = localStorage.getItem("isCaptainLoggedIn");

    if (authStatus === "true") {
        document.getElementById("main-app").style.display = "block";
    } else {
        window.location.href = "login.html";
    }
});



function logoutCaptain() {
    localStorage.removeItem("isCaptainLoggedIn");
    
    window.location.href = "login.html";
}
