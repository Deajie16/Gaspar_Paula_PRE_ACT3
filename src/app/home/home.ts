import { Component } from '@angular/core';
import { Header } from '../header/header';
import { ProfileCard } from '../profile-card/profile-card';
import { Skills } from '../skills/skills';
import { Footer } from '../footer/footer';
import type { Proficiency } from '../proficiency';

@Component({
  selector: 'app-home',
  imports: [Header, ProfileCard, Skills, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  fullName = 'Paula Andrea Q. Gaspar';
  location = 'Angeles City, Pampanga';
  phone = '0969 168 2303';
  email = 'paulaandreaquitogaspar@gmail.com';

  profile = 'I am a student interested in web development. I enjoy learning new technologies, designing creative websites, and improving my coding skills. I like exploring new ideas and finding ways to express my creativity through technology.';

  skills = [
    'HTML and CSS',
    'JavaScript',
    'TypeScript',
    'Angular',
    'Responsive Web Design',
    'Git and GitHub'
  ];

  proficiencies: Proficiency[] = [
    { tool: 'Visual Studio Code', level: 'Intermediate' },
    { tool: 'HTML and CSS', level: 'Intermediate' },
    { tool: 'JavaScript', level: 'Beginner' },
    { tool: 'Git and GitHub', level: 'Beginner' },
    { tool: 'Angular CLI', level: 'Beginner' }
  ];

  message = 'Click any skill above to select it.';

  onSkillSelected(skill: string) {
    this.message = `You selected: ${skill}`;
  }
}