
import { Component } from "react";
import axios from 'axios';

export default class Forms extends Component {
    constructor() {
        super();
        this.handleSubmit = this.handleSubmit.bind(this)
        this.handleChange = this.handleChange.bind(this)

        this.state = {
            keyword: "", 
            results: []
        }
    }
    async handleSubmit(e) {
        e.preventDefault();
        const key = "0wxaEU3HyW7q0D9FHvy2PcUzB9UdgPoEEVYw8RZJMXA";

        const term = this.state.keyword
        const {data} = await axios.get(`https://api.unsplash.com/search/photos?client_id=${key}&query=${term}`)

        this.setState({
            results: data.results
        })


    }

    handleChange(e) {
        this.setState({
            keyword: e.target.value
        })

    }

    render() {
        return (
            <div>
                <form onSubmit={this.handleSubmit}>
                    <input 
                    type="text" 
                    name="search" 
                    id="search" 
                    value={this.state.keyword}
                    onChange={this.handleChange}
                    />
                    <button id="searchBtn" >Search</button>
                </form>

                <div>
                    {
                        this.state.results.map(image => {
                            return <img src={image.urls.small} />
                        }) 
                    }
                </div>

            </div>
        )
    }
}