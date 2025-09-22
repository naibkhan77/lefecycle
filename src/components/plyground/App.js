import {Component} from 'react'; 

import GreetingCounter from './GreetingCounter';

export default class App extends Component {
    
    render() {
        return (
            <div> 
                {/* Passing props from parent */}

                <GreetingCounter 
                name="Alice" 
                age="12"
                education="12th"
                
                /> 

                

                
            </div>
        )
    }
}