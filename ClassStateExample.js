import React, { Component } from "react";

class ClassStateExample extends Component {
  constructor() {
    super();
    this.state = {
      count: 0,
    };
  }

  increaseCount = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  render() {
    return (
      <div>
        <h3>Count: {this.state.count}</h3>

        <button onClick={this.increaseCount}>
          Increase
        </button>
      </div>
    );
  }
}

export default ClassStateExample;