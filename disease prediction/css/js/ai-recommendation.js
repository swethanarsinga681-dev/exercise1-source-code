function showAIRecommendation(data){

document.getElementById("aiRecommendation").style.display="block";

document.getElementById("doctorSuggestion").innerHTML=data.doctor;

document.getElementById("adviceList").innerHTML="";

data.advice.forEach(function(item){

document.getElementById("adviceList").innerHTML+=
"<li>"+item+"</li>";

});

document.getElementById("hospitalList").innerHTML="";

data.hospitals.forEach(function(item){

document.getElementById("hospitalList").innerHTML+=
"<li>"+item+"</li>";

});

}