import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  nom = 'Franck FAMPOU';
  titre = 'Développeur Full Stack en formation';
  photo = 'photo.jpg'
}
