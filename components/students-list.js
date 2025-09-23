import { LitElement, html, css } from 'https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js';
import { median, average } from "../dist/math-utils/src/index.js";

export class StudentList extends LitElement {
    constructor(){
        super();
    }
    static properties = {
        list: {
            type: Array,
            value: []
        }
    }
    static styles = css`
    `;
    render() {
        const students = ( this.list && this.list.filter && this.list.filter( x => 'gpa' in x)) || [];
        const gpas = students.map((s) => s.gpa);
        const avg = average(gpas);
        const med = gpas.length > 0 ? median(gpas) : 0;
        return html`
            <div>
                <div>
                    <!-- Create a user-card for each user in the this.students list here! -->
                    export class StudentList extends LitElement {
                    constructor() {
                        super();
                        this.list = [
                        { id: 1, name: "Chris", gpa: 2.9, major: "English" },
                        { id: 2, name: "Brent", gpa: 3.5, major: "Math" },
                        { id: 3, name: "Alex", gpa: 3.8, major: "Science"} 
                        ];
                    }
                }
                 render() {
            return html`
                <div>
                    ${this.list.map(
                    (student) => html`
                        <user-card .student=${student}></user-card>
                    `
                    )}
                </div>
                `;
            }
            

customElements.define('student-list', StudentList);

                    <!-- Bonus points if you can figure out how to add each users GPA and Major -->
                </div>
                <div >
                    <p>Average GPA: ${avg.toFixed(2)}</p>
                    <p>Median GPA: ${med.toFixed(2)}</p>
                </div>
            </div>
        `;
    }
}