let stars=document.getElementById('stars');
let moon=document.getElementById('moon');
let mountains3=document.getElementById('mountains3');
let mountains4=document.getElementById('mountains4');
let river=document.getElementById('river');
let boat=document.getElementById('boat');
let mohab=document.querySelector('.MO');
window.onscroll=function(){
    let val= scrollY;
    stars.style.left=val+'px';
    moon.style.top=(val*1.5)+'px';
    mountains3.style.top=val+'px';
    mountains4.style.top=val/1.5+'px';
    river.style.top=val+'px';
    boat.style.top=val+'px';
    boat.style.left=val*1.7+'px';
    mohab.style.fontSize=val/1.5 +'px';
    if(scrollY>=110){
        mohab.style.fontSize=80+'px';
        mohab.style.position='fixed';
        if(scrollY>=394){
            mohab.style.display='none';
        }
         if(scrollY<=394){
            mohab.style.display='block';
        }
         if(scrollY>=254){
            document.querySelector('.Main').style.background='linear-gradient(#376281,#10001f)';
        }
          if(scrollY<=254){
            document.querySelector('.Main').style.background='linear-gradient(#200016,#10001f)';
        }
    }
}