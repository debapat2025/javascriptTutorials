import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-signin',
  styleUrl: './signin.css',
  templateUrl: './signin.html',
})
export class Signin {

  title = "Signin Component";

  //prperty binding
  imageUrl="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTHJ4eFjc_kofLqdrlFmm_wnUmj_XuHfJZQR5wuBwVNZXPw6gCf";
  isDisabled=true;
  userName="Debarati";
  // isActive=true
    isActive=false;
    boxWidth=100;
    bgcolor="green"

    //event binding
    count=0;
    increment(){
      this.count++;
    }


    showEvent(e:any){
      alert("Event is triggered");
      console.log(e);
    }


    username="";
    setusername(name:any){
      this.username=name
    }

    newcount=signal(0);
    decrement(){
      this.newcount.update((count)=>count-1);
    }


handleSubmit(e:any){
e.preventDefault();
alert("Form is submitted");
console.log(e);
    }

}


