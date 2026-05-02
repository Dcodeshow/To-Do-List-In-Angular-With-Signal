import { Component, Signal, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MaterialsModule } from './materials/materials/materials-module';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TitleCasePipe, UpperCasePipe } from '@angular/common';

export interface ITask {
  taskname: string;
  taskstatus: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MaterialsModule, ReactiveFormsModule, TitleCasePipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  taskList = signal<ITask[]>([]);
  filtertaskList = signal<ITask[]>([]);
  errorMsg: string = '';

  ngOnInit(): void {
    const storedList: any = localStorage.getItem('taskList');
    if (storedList) {
      let data = JSON.parse(storedList);
      this.taskList.set(data);
      this.filtertaskList.set(data);
    }
  }

  addTask(e: any): void {
    const data = {
      taskname: e.value,
      taskstatus: 'New',
    };
    if (e.value.trim() !== '') {
      this.taskList.update((oldList) => [...oldList, data]);
    } else {
      this.errorMsg = 'Task name cannot be empty.';
      return;
    }
    e.value = '';
    localStorage.setItem('taskList', JSON.stringify(this.taskList()));
    this.filtertaskList.set(this.taskList());
  }

  filterList(e: any): void {
    const value = e.target.value.trim().toLowerCase();
    if (!value) {
      this.filtertaskList.set(this.taskList());
      return;
    }
    const filtered = this.taskList().filter((task) =>
      task.taskname.toLowerCase().startsWith(value),
    );
    this.filtertaskList.set(filtered);
  }

  toggleTask(i: any) {
    console.log(i);
    this.indexID = i;
  }

  indexID = '';

  delete(index?: any) {
    const updatedList = this.taskList().filter((_, i) => i !== index);
    this.taskList.set(updatedList);
    this.filtertaskList.set(updatedList);
    localStorage.setItem('taskList', JSON.stringify(updatedList));
  }
}
