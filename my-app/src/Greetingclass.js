import React , {Component} from 'react';
class Greetingclass extends Component {
    render() {
        return (
            <div>
                <h1>class component</h1>
                <h2>Hello {this.props.name}</h2>
            </div>
        );
    }
}
export default Greetingclass;