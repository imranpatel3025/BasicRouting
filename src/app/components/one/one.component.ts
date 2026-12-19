import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, NgForm, Validators } from '@angular/forms';
import { Ipost } from 'src/app/model/post';
import { PostService } from 'src/app/service/postService';



@Component({
  selector: 'app-one',
  templateUrl: './one.component.html',
  styleUrls: ['./one.component.scss']
})
export class OneComponent implements OnInit {

  postForm!: FormGroup

  private _postService: PostService = new PostService
  constructor() { }


  createForm(){
     this.postForm =  new FormGroup({
      title: new FormControl(null, Validators.required),
      body: new FormControl(null, Validators.required),
      userId: new FormControl(5)
    })
  }

  ngOnInit(): void {
    this.createForm()
  }

  onAddPost(){
    let newObj = {
      ...this.postForm.value,
      id: crypto.randomUUID()
    }
    console.log(newObj);
    this._postService.addpost(newObj)
  }

}
