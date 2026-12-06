
import { Component, OnInit } from '@angular/core';
import { StudService } from '../shared/stud';
import { FormsModule } from '@angular/forms';
import { Stud } from '../shared/stud/stud';

@Component({
  standalone: true,
  imports: [FormsModule],
  selector: 'app-add-student',
  styleUrl: './add-student.css',
  templateUrl: './add-student.html',
})
export class AddStudent implements OnInit {

  editingId: number | null = null;

  student = {
    name: '',
    age: 0,
    course: '',
    email: ''
  };

  constructor(private studService: StudService) {}

  ngOnInit(): void {

    this.studService.selectedStud$.subscribe(selected => {

      if (selected) {

        this.editingId = selected.id;

        this.student = {
          name: selected.name,
          age: selected.age,
          course: selected.course,
          email: selected.email
        };

      } else {
        this.resetForm();
      }

    });
  }

  saveStud(): void {

    if (
      !this.student.name.trim() ||
      !this.student.course.trim() ||
      !this.student.email.trim() ||
      this.student.age <= 0
    ) {
      return;
    }

    if (this.editingId !== null) {

      const updateStud: Stud = {
        id: this.editingId,
        ...this.student
      };

      this.studService.updateStud(updateStud);

    } else {

      this.studService.addStud({
        ...this.student
      });

    }

    this.resetForm();
  }

  cancelEdit(): void {
    this.studService.clearSelectedStud();
  }

  private resetForm(): void {

    this.editingId = null;

    this.student = {
      name: '',
      age: 0,
      course: '',
      email: ''
    };

  }

}
