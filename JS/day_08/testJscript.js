console.log('This is JS code');

 function add(a, b){
   // console.log(this, a, b);
    console.log(this.num+a+b);
 }
 let obj1 = 
 add.call(10,20);
