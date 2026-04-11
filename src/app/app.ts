import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { ProfileComponent } from './profile/profile';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Login, ProfileComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  count=0

// increment()
// {
//   this.count=this.count+1
//   return this.count
// }
// decrement()
// {
//   this.count=this.count-1
//   return this.count
// }
// reset()
// {
//   this.count=0
//   return this.count
// }

  counter(inst:string)
  {
    if(inst=='inc')
      this.count++
    else if(inst=='dec')
    {
      if(this.count>0)
      this.count--
    }
    else
      this.count=0
  }
}
