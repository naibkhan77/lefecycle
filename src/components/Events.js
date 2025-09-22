import { Component } from "react";

export default class Events extends Component {

    constructor() {
        super();
        this.handleClick = this.handleClick.bind(this)

    }

    handleClick(e) {
        console.log(e)
        if (e.target.id === "1") {
            console.log("button 1 clicked")
        }
        else if (e.target.id === "2") {
            console.log("button 2 clicked");
        }
    }



    render() {
        return (
            <div>
                <h1>
                    {/* important concept of event  */}

                    <button onClick={(e) => this.handleClick(e)}
                        id="1"    
                        name="btn1"
                    >Click 1</button>
                    <button onClick={(e) => this.handleClick(e)}
                        id="2"
                        name="btn2"
                    >Click 2</button>
                </h1>

            </div>
        )
    }
}