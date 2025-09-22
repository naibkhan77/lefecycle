import { Component } from "react";  

export default class MyComponent extends Component {

    constructor(props) {
        super(props); 

        this.state = {
            count: 0,
        }
        console.log("constructor: component is being created")
    }

    componentDidMount() {
        console.log("Component did Mount: inserted into DOM"); 
    }

    componentDidUpdate(prevProps, prevState) {
        console.log("Component did update: state or props changed");
    }

    componentWillUnmount() {
        console.log("component will unmount: about to be removed")
    }




    render() {
        return (
            <div>
                <p>Count: {this.state.count}</p>
                <button onClick={() => this.setState({
                    count: this.state.count + 1
                })}>Okey</button>
            </div>
        )
    }
}