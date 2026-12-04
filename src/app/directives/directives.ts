import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {
  showProjects = true;

  projects = [
    {
      name: 'A&K Crafts Brand Identity',
      description: 'Logo design, colors, and creative branding',
      category: 'Branding'
    },
    {
      name: 'Handmade Craft Collection',
      description: 'Cute and creative handmade craft inspirations',
      category: 'Crafts'
    },
    {
      name: 'Personalized Gift Ideas',
      description: 'Special gifts made with creativity and love',
      category: 'Gift Ideas'
    }
  ];

  selectedLevel = 'All';

  proficiencies: Proficiency[] = [
    { tool: 'Canva', level: 'Intermediate' },
    { tool: 'Creative Design', level: 'Intermediate' },
    { tool: 'HTML and CSS', level: 'Intermediate' },
    { tool: 'JavaScript', level: 'Beginner' },
    { tool: 'Angular', level: 'Beginner' }
  ];

  toggleProjects() {
    this.showProjects = !this.showProjects;
  }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }

    return this.proficiencies.filter(
      item => item.level === this.selectedLevel
    );
  }
}