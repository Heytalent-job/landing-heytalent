import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Icon } from '@heytalent/ui';
import { CONTACT, HERO } from '../../data/site-content';

@Component({
  selector: 'app-hero',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly hero = HERO;
  protected readonly contact = CONTACT;
}
