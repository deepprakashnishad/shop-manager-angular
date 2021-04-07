import { 
  Component, 
  OnInit, 
  Output, 
  Input,
  ViewChild, 
  EventEmitter,
  SimpleChange 
} from '@angular/core';
import {FormControl} from '@angular/forms';
import { MatAutocompleteTrigger } from '@angular/material/autocomplete';
import {PersonService} from './../person.service';
import {Person} from './../person';

@Component({
  selector: 'app-person-search',
  templateUrl: './person-search.component.html',
  styleUrls: ['./person-search.component.scss']
})
export class PersonSearchComponent implements OnInit {

	personControl = new FormControl();
  @Input() selectedPerson: Person;

	@Output() personSelected = new EventEmitter<Person>();

	@ViewChild(MatAutocompleteTrigger) trigger;

  filteredPersons: Array<Person>;

  constructor(
  	private personService: PersonService,
  ) { }

  ngOnInit() {
  	this.personControl.valueChanges.subscribe(val => {
      if(typeof val === "string" && val.length > 3){
        this.personService.fetchFilteredPersonList(val)
        .subscribe((personList)=>{
          this.filteredPersons = personList;
        });
      }
  	});
  }

  onFocus(){
    this.trigger._onChange(""); 
    this.trigger.openPanel();
  }

  selected($event){
    if($event.option.value.role===null){
      $event.option.value.role = {id:undefined, name: "", description:""}
    }
    this.selectedPerson = $event.option.value;
  	this.personSelected.emit($event.option.value);
  }

  displayFn(item: any): string | undefined{
    return item?item.name:undefined
  }

  ngOnChanges(changes: {[propKey: string]: SimpleChange}) {
    for (let propName in changes) {
      if(propName==="selectedPerson" && changes['selectedPerson'].currentValue !== undefined){
        console.log(changes['selectedPerson'].currentValue);
        this.personControl.setValue(changes['selectedPerson'].currentValue);
      } 
    }
  }
}
