// ES5 conveted to ES6 that's why we write here import React 

import React from 'react';
import axios from 'axios';

export default class Life extends React.Component {
    constructor(props) {
        super(props)
        // binding 
        // ager this.change hoo to wos to bind karo current class ke this ke sath
        this.change = this.change.bind(this);
        this.state = {
            num: 0,
            user: []
        }
    }

    async componentDidMount() {
        const { data } = await axios.get("https://api.github.com/users");

        this.setState({
            user: data
        });
    }

    componentDidUpdate() {
        console.log('component did Update')

    }
    componentWillUnmount() {
        console.log('component will Unmount')
    }

    change() {
        this.setState({
            num: Math.floor(Math.random() * 100)
        })
    }

    render() {
        return (
            <div>

                <ul>
                    {
                        this.state.user.map((user => {
                            return <li key={user.id}>{user.login}</li>
                        }))
                    }
                </ul>



                {/* <h1>{this.state.num}</h1>
               <button onClick={this.change}>Click</button> */}
            </div>
        )
    }

}