import { Component, OnInit } from '@angular/core';
import { Ipost } from 'src/app/model/post';
import { PostService } from 'src/app/service/postService';

@Component({
  selector: 'app-two',
  templateUrl: './two.component.html',
  styleUrls: ['./two.component.scss']
})
export class TwoComponent implements OnInit {

  postArr: Array<Ipost> = []
  private _postArr: PostService = new PostService
  constructor() { }

  ngOnInit(): void {
    this.postArr = this._postArr.fetchPosts()
  }


  onRemove(id : number){
    console.log(id);
    
    this._postArr.removePosts(id)
  }
}
