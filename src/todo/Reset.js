import { Component } from 'react'

export default class Reset extends Component {
    
    render() {
        return (
            <div>
                <button onClick={this.props.onReset}>Rest Btn</button>
            </div>
        )
    }
}


 