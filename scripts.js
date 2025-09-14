function meetRandom(){
x=Math.floor(Math.random() * 10) + 1;
if (x==1){
    window.close("index.html");
    window.open("https://meet.google.com/hff-dpfv-jod");
}
else if (x==2){
    window.close("index.html");
    window.open("https://meet.google.com/kfd-cmsh-dny");
}
else if (x==3){
    window.close("index.html");
    window.open("https://meet.google.com/aht-yfgo-cpq");
}
else if (x==4){
    window.close("index.html");
    window.open("https://meet.google.com/tjp-qpjn-vqp");
}
else if (x==5){
    window.close("index.html");
    window.open("https://meet.google.com/gxk-rvsk-bpc");
}
else if (x==6){
    window.close("index.html");
    window.open("https://meet.google.com/qvn-snkc-npo");
}
else if (x==7){
    window.close("index.html");
    window.open("https://meet.google.com/enb-zqqj-ner");
}
else if (x==8){
    window.close("index.html");
    window.open("https://meet.google.com/sec-fvoe-siw");
}
else if (x==9){
    window.close("index.html");
    window.open("https://meet.google.com/mfh-uwnt-zva");
}
else{
    window.close("index.html");
    window.open("https://meet.google.com/fam-ieoc-kjq");

}
}

function openNav() {
  document.getElementById("mySidenav").style.width = "250px";
}

function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
}
function showtxt(){
    document.getElementsByClassName("container")[0].style.display="block";
}
function hidetxt(){
    document.getElementsByClassName("container")[0].style.display="none";
}
function home(){
    window.open("index.html");
    window.close("work.html");
}