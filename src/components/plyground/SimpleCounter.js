import { Component } from "react";

export default class SimpleCounter extends Component {

    constructor() {
        super(); // still required because we are extending React.component 

        // Initalize internal state (no props involved) 
        this.state = {
            count: 0,
        }; 
        // bind the method 
        this.decrement = this.decrement.bind(this)
    }

    // method to update state 
    decrement() {
        this.setState({
            count: this.state.count - 1
        });
    }

    render() {
        return(
            <div>
                <h1>Simple Counter</h1>
                <p>count: {this.state.count}</p>
                <button onClick={this.decrement}>decrement</button>
            </div>
        )
    }
}