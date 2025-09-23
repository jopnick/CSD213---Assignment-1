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
                    ${students.map(student => html` 
                        <user-card .user=${{
                          name: student.name,
                          id: student.id,
                          email: student.email
                        }}>
                            <p>Major: ${student.major}</p>
                            <p>GPA: ${student.gpa}</p>
                        </user-card> 
                    `)}
                </div>

                <div >
                    <p>Average GPA: ${avg.toFixed(2)}</p>
                    <p>Median GPA: ${med.toFixed(2)}</p>
                </div>
            </div>
        `;
    }
}