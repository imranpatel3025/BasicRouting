import { Component, OnInit } from '@angular/core';
import { Ipost } from 'src/app/model/post';
import { PostService } from 'src/app/service/postService';

@Component({
  selector: 'app-three',
  templateUrl: './three.component.html',
  styleUrls: ['./three.component.scss']
})
export class ThreeComponent implements OnInit {


  postArr: Array<Ipost> = [];
  private _postService: PostService = new PostService
  constructor() { }

  ngOnInit(): void {
    this.postArr = this._postService.fetchPosts()
  }

  onRemove(id: number){
    this._postService.removePosts(id)
  }

}
