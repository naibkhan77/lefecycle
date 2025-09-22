import { Component } from 'react'
import Add from './Add';
import List from './List';
import Reset from './Reset';


export default class Apps extends Component {
    constructor() {
        super();
        this.state = {
            tasks: [
                {"text": "Sabzi", "status": "incomplete"},
                {"text": "Papers", "status": "incomplete"},
                {"text": "Tamatar", "status": "incomplete"},
                {"text": "shimla Mirch", "status": "complete"},
                {"text": "Nothing Special", "status": "incomplete"},
            ]
        }
    }

    // Rest Method 

    resetTask = () => {
        this.setState({ tasks: [] })
    }

    render() {
        return (
            <div>
                <h1>Total: {this.state.tasks.length}</h1>
                <h1>Compelte: {this.state.tasks.filter(task => task.status === "complete").length}</h1>
                <h1>Incomplete: {this.state.tasks.filter(task => task.status === 'incomplete').length}</h1>
                <Add />
                <List tasks={this.state.tasks} />           
                <Reset onReset={this.resetTask} />     

            </div>
        )
    }
}
