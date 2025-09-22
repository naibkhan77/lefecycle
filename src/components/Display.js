import { Component } from 'react'
import Button from './Button';

export default class Display extends Component {
    constructor() {
        super();
        this.state = {
            number : 1
        }
        
    }
    // this changeNumber function change the state // we did not change the state directely 
    changeNumber = (n) => {
        this.setState({
            number: n
        })

    }
    render() {
        return (
            <div>
                <h1>{this.state.number}</h1>
                
                <Button change={this.changeNumber} ></Button>
            </div>
        )
    }
}
