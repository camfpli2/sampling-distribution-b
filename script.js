var buttons=[];
var popInterval;
var counter=0;
var showingPop=false;
var regx=[];
var regy=[];
var sim10=0;
var sim100=0;
var sim1000=0;
var b10=[];
var b100=[];
var b1000=[];
var minb10=minb100=minb1000=99999;
var maxb10=maxb100=maxb1000=-99999;
var avgb10;var avgb100; var avgb1000;
var sdb10; var sdb100; var sdb1000;
var curn;
var curi;
var curb;
var curs;
var curr;
var curseb;
var curlow;
var curhigh;
var regcolor;
var sizes=[10,100,1000];
var keys=[];
var typing=false;
var display="";
var edindex;
var startsetx=[0,62,124,0,62,124,0,62,124,0,62];
var startsety=[0,0,0,62,62,62,124,124,124,186,186];


function setup(){
  createCanvas(1050,670);
  background(220,200,200);
  buttons.push(new button(120,600,100,50,"Show Population"));
  buttons.push(new button(225,600,100,50,"Whole Population"));
  buttons.push(new button(365,600,100,50,"Clear"));
  buttons.push(new button(680,600,100,50,"n = 10"));
  buttons.push(new button(805,600,100,50,"n = 100"));
  buttons.push(new button(930,600,100,50,"n = 1000"));
  buttons.push(new button(700,305,70,30,""));//editing sample size buttons
  buttons.push(new button(825,305,70,30,""));
  buttons.push(new button(950,305,70,30,""));
  keys.push(new keypad(0,0,7));
  keys.push(new keypad(62,0,8));
  keys.push(new keypad(124,0,9));
  keys.push(new keypad(0,62,4));
  keys.push(new keypad(62,62,5));
  keys.push(new keypad(124,62,6));
  keys.push(new keypad(0,124,1));
  keys.push(new keypad(62,124,2));
  keys.push(new keypad(124,124,3));
  keys.push(new keypad(0,186,0));
  keys.push(new keypad(62,186,"Enter"));
  showPanels();
  rightPanel();
}

function rightPanel(){
  fill(200,200,200);
  stroke(255);
  strokeWeight(1);
  rect(625,300,422,285);
  rect(625,260,422,40);
  line(805,335,805,560);
  line(930,335,930,560);
  
  if(sim10>0||sim100>0||sim1000>0){
    stroke(regcolor);
    strokeWeight(4);
    rect(625,5,422,245);
    stroke(255);
    strokeWeight(2);
    line(647,58,654,51);
    line(661,58,654,51);
    textAlign(LEFT);
    textSize(22);
    noStroke();
    fill(255);
    text("Most Recent Regression:",650,30);
    textSize(20);
    text("y = "+curi+" + "+curb+"X",650,70);
    textSize(17);
    text("r = "+curr,960,70);
    text("n = "+curn,650,110);
    text("s = "+curs,650,150);
    text("SE_b = "+curseb,650,190);
    var curlowdis=curlow.toFixed(4);
    var curhighdis=curhigh.toFixed(4);
    text("95% CI: ("+curlowdis+", "+curhighdis+")",650,230);
  }
  
  
  //sampling dist summary stats
  fill(0);
  textAlign(CENTER);
  textSize(26);
  text("Sampling Distribution of b",837,290);
  textSize(18);
  noStroke();
  textAlign(LEFT);
  text("Samples",630,350);
  text("min b",630,400);
  text("max b",630,450);
  text("Avg. b",630,500);
  text("SD (b)",630,550);
  textAlign(CENTER);
  text("n="+sizes[0],740,319);
  text("n="+sizes[1],867,319);
  text("n="+sizes[2],992,319);
  text(sim10,740,350);
  text(sim100,867,350);
  text(sim1000,992,350);
  
  if(sim10>0){
    text(minb10,740,400);
    text(maxb10,740,450);
    text(avgb10,740,500);
    if(sim10>1){text(sdb10,740,550);}
  }
  
  
  if(sim100>0){
    text(minb100,867,400);
    text(maxb100,867,450);
    text(avgb100,867,500);
    if(sim100>1){text(sdb100,867,550);}
}
  
  if(sim1000>0){
    text(minb1000,992,400);
    text(maxb1000,992,450);
    text(avgb1000,992,500);
    if(sim1000>1){text(sdb1000,992,550);}
  }
  if(typing){
    var xbuf=0;
    if(edindex===2){xbuf=-40;}
    fill(120,120,180);
    rect(635+125*edindex+xbuf,330,205,254);
    fill(244);//display of editing sample size
    rect(690+125*edindex,300,100,30);
    for(var h=0;h<keys.length;h++){
      keys[h].showit(645,333);//make variable later
      keys[h].x+=645+125*edindex+xbuf;
      keys[h].y+=333;
    }
  }
}

function showPanels(){
  fill(219);
  rect(4,4,620,610);
  stroke(0,200,20);
  strokeWeight(1);
  line(30,10,30,550);
  line(35,560,600,560);
  noStroke();
  fill(0,200,20);
  textSize(23);
  textAlign(LEFT);
  text("Velocity (mph) Vs. Age of Pitcher (months)",100,50);
  textSize(12);
  //textAlign(LEFT);
  for(var g=0;g<20;g++){
    text(nf(52+2*g),10,550-26*g);
    text(nf(144+2*g),35+27*g,575);
  }
  showButs();
}

function getPoint(){
  var g = rand_zero_one();
  var x = 144+2*random(20);
  var y = 30+.25*x;
  var dist = map(g,0,1,-15,15);
 
  return [x,y+dist];
}

function graphPoint(x,y){
  var funx=map(x,144,182,45,560);
  var funy=map(y,52,90,548,50);
  ellipse(funx,funy,4,4);
}

function showPop(){
  showButs();
  fill(120,0,30);
  //rect(700,0,300,300);
  var point=getPoint();
  var x=point[0];
  var y=point[1];
  fill(0);
  textSize(16);
  text("N = "+counter,10,655);
  fill(random(255),random(100,255),random(255));
  graphPoint(x,y);
  counter++;
}

function touchStarted(){
  for(var b=0;b<buttons.length;b++){
    buttons[b].tapit();
  }
  if(typing){
    for(var a=0;a<keys.length;a++){
      keys[a].tapit();
    }
  }
  //console.log(mouseX,mouseY);
  return false;
}

function showButs(){
  fill(170);
  stroke(20,20,195);
  rect(5,590,340,70);
  rect(500,590,545,70);
  textSize(22);
  fill(0);
  noStroke();
  textAlign(LEFT);
  text("Population",8,625);
  fill(95,29,29);
  text("Sampling",520,625);
  textSize(12);
  for(var b=0;b<buttons.length;b++){
    buttons[b].showit();
  }
  if(counter>0){
    fill(0);
    textSize(16);
    text("N = "+counter,10,655);
  }
}

function SRS(n){
  regcolor=[random(100,255),random(200),random(150,200)];
  fill(regcolor);
  stroke(regcolor);
  strokeWeight(2);
  var samplex=[];
  var sampley=[];
  var point;
  for (var a=0;a<n;a++){
    point=getPoint();
    samplex.push(point[0]);
    sampley.push(point[1]);
    graphPoint(point[0],point[1]);
    
  }
  getRegEq(samplex,sampley,n);
  rightPanel();
}

function getRegEq(x,y,n){
  var avgx=avg(x);
  var avgy=avg(y);
  var stdy=std(y,avgy);
  var stdx=std(x,avgx);
  var summation=0;
  for(var h=0;h<x.length;h++){
    summation+=(((x[h]-avgx)/stdx)*((y[h]-avgy)/stdy));
  }
  var r=summation/(x.length-1);
  curr=r.toFixed(3);
  var slope=r*stdy/stdx;
  var intercept=avgy-slope*avgx;
  curn=n;
  doInference(x,y,slope,intercept);
  curi=intercept.toFixed(4);
  curb=slope.toFixed(4);
  //t*=2.306;1.9845;1.9623

  if(n===10){
    b10.push(slope);
    if(slope<minb10){minb10=slope.toFixed(4);}
    if(slope>maxb10){maxb10=slope.toFixed(4);}
    avgb10=avg(b10).toFixed(4);
    sdb10=std(b10,avgb10).toFixed(4);
    curlow=(slope-2.306*parseFloat(curseb));
    curhigh=(slope+2.306*parseFloat(curseb));
  }
  else if(n===100){
    b100.push(slope);
    if(slope<minb100){minb100=slope.toFixed(4);}
    if(slope>maxb100){maxb100=slope.toFixed(4);}
    avgb100=avg(b100).toFixed(4);
    sdb100=std(b100,avgb100).toFixed(4);
    curlow=(slope-1.9845*parseFloat(curseb));
    curhigh=(slope+1.9845*parseFloat(curseb));
  }
  else if(n===1000){
    b1000.push(slope);
    if(slope<minb1000){minb1000=slope.toFixed(4);}
    if(slope>maxb1000){maxb1000=slope.toFixed(4);}
    avgb1000=avg(b1000).toFixed(4);
    sdb1000=std(b1000,avgb1000).toFixed(4);
    curlow=(slope-1.9623*parseFloat(curseb));
    curhigh=(slope+1.9623*parseFloat(curseb));
  }
  line(31.44736842105263,map(intercept+143*slope,52,90,548,50),614.2,map(intercept+186*slope,52,90,548,50));
  noStroke();
}
//31.44736842105263 equates to x=143
//614.2105263157895 equates to x=186


function avg(list){
   var sum=0;
   for(var a=0;a<list.length;a++){
     sum+=list[a];
   }
  
   return sum/list.length;
 }

 function std(list,holdavg){
   var sum1=0;
   for(var a=0;a<list.length;a++){
     sum1=sum1+pow((list[a]-holdavg),2);
   }
   return pow(sum1/(list.length-1),.5);
 }


function doInference(x,y,b,a){
  var sum=0;
  var sumx=0;
  var xbar=avg(x);
  for(var g=0;g<x.length;g++){
    sumx+=((x[g]-xbar)**2);
    sum+=((y[g]-(a+b*x[g]))**2);
  }
  curs=((sum/(curn-2))**.5).toFixed(4);
  curseb=(curs/(sumx**.5)).toFixed(4);
}

class button{
  constructor(x,y,w,h,txt){
    this.x=x;
    this.y=y;
    this.w=w;
    this.h=h;
    this.txt=txt;
    this.textx=this.x+.5*this.w;
    this.texty=this.y+.5*this.h;
  }
  
  showit(){
    fill(200);
    if(this.txt==="Clear"){stroke(49);strokeWeight(2)}
    else{stroke(80,80,200);strokeWeight(1)}
    if(this.y>450){rect(this.x+10,this.y,this.w,this.h,6);}
    if(this.x<300){fill(20,22,190);textSize(12);}
    else if(this.txt==="Clear"){fill(49);textSize(21);}
    else{fill(190,29,29);textSize(20);}
    textAlign(CENTER);
    noStroke();
    text(this.txt,this.textx+10,this.texty+5);
    textAlign(LEFT);
  }
  
  tapit(){
    if(mouseX>=this.x&&mouseX<=this.x+this.w&&mouseY>=this.y&&mouseY<=this.y+this.h){
      if(this.x===120){  //first button
        if(showingPop){
          clearInterval(popInterval);
          buttons[0].txt="Show Population";
          showButs();
          showingPop=false;
        }
        else{
          buttons[0].txt="Pause";
          showButs();
          showingPop=true;
          popInterval=setInterval(showPop,5);
          
        }
      }
      
      else if(this.txt==="Clear"){  //second button
        counter=0;
        showPanels();
        
      }
      
      
      
      
      else if(this.x===680){    //SRS n=10 button
        sim10++;
        if(showingPop){
          showingPop=false;
          showButs();
          clearInterval(popInterval);
        }
        
        SRS(10);
      }
      
      else if(this.x===805){    //SRS n=100 but add a regression equation here later so its one
        sim100++;
        if(showingPop){        //else if and in the then figure what n it is, math can do that
          showingPop=false;
          showButs();
          clearInterval(popInterval);
        }
        
        SRS(100);
      }
      
      else if(this.x===930){    //SRS n=1000 button
        sim1000++;
        if(showingPop){
          showingPop=false;
          showButs();
          clearInterval(popInterval);
        }
        
        SRS(1000);
      }
      else if(this.txt===""&&typing===false){
        edindex=(this.x-700)/125;
        typing=true;
        rightPanel();
      }
      
    }
  }
}


class keypad{   //edindex is a global variable, can be 0,1,2
  constructor(x,y,n){
    this.x=x;
    this.y=y;
    this.n=n;
    if(this.n==="Enter"){this.w=122;}
    else{this.w=60;}
    this.h=60;
  }
  
  showit(x,y){
    var xbuf=0;
    fill(200,210,190);
    stroke(140,40,40);
    if(edindex===2){xbuf=-40;}
    rect(x+this.x+125*edindex+xbuf,y+this.y,this.w,60,9);
    textAlign(CENTER);
    noStroke();
    fill(140,40,40);
    textSize(28);
    text(this.n,x+this.x+(.5*this.w)+125*edindex+xbuf,y+this.y+40);
    
  }
  
  tapit(){
    if(mouseX>=this.x&&mouseX<=this.x+this.w&&mouseY>=this.y&&mouseY<=this.y+this.h&&typing){
      if(this.n>-1){
        display+=nf(this.n);
        
        fill(244);//display of editing sample size
        rect(690+125*edindex,300,100,30);
        fill(50);
        text(display,740+125*edindex,324);
      }
      
      else if(this.n==="Enter"){
        var number=parseInt(display);
       // if(number!==sizes[edindex]){}  //get badk here after 3 SRS sizes in array
        display="";
        typing=false;
        showPanels();
        rightPanel();
        for(var b=0;b<keys.length;b++){  //reset keys original x,y's
          keys[b].x=startsetx[b];
          keys[b].y=startsety[b];
        }
      }
    }
  }
}

function rand_zero_one() {  //returns normally distributted RV between 0 and 1
    let u = 0, v = 0;
    while(u === 0) u = Math.random(); //Converting [0,1) to (0,1)
    while(v === 0) v = Math.random();
    let num = Math.sqrt( -2.0 * Math.log( u ) ) * Math.cos( 2.0 * Math.PI * v );
    num = num / 10.0 + 0.5; // Translate to 0 -> 1
    if (num > 1 || num < 0) return randn_bm(); // resample between 0 and 1
    return num;
}