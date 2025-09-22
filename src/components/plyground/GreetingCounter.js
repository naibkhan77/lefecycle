import { Component } from "react";

export default class GreetingCounter extends Component {
    // constructor to initialize state 
    constructor(props) {
        super(props); // call the parent constructor(React.Component)

        // Initialize state
        this.state = {
            count: 0, 
        };
        // Binding method (so 'this' works inside handleClick)
        this.handleClick = this.handleClick.bind(this);
    } 

    // Event Handler method
    handleClick() {
        this.setState({
            count: this.state.count + 1
        });
    }


    // render method is required in class component
    render() {
        return(
            <div>
                <h1>Hello {this.props.name} your age is: {this.props.age} and education is: {this.props.education}</h1>
                <p>you clicked {this.state.count} times</p>
                <button onClick={this.handleClick}>Click me</button>
            </div>
        )
    }
}

// How it works:

// constructor(props) → initializes state and binds methods.

// super(props) → makes sure this.props is available.

// this.props.name → gets the value passed from the parent.

// this.state.count → stores the internal counter value.

// this.setState() → updates the state when the button is clicked.