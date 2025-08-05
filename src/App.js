import React, { Component } from 'react';
import './App.css'; // Assuming you still want to use the default CSS

class App extends Component {
  // 1. Initialize the state in the constructor
  constructor(state) {
    super(state);
    this.state = {
      person: {
        fullName: "John Doe",
        bio: "A passionate developer and lifelong learner.",
        imgSrc:"./image.png", // Placeholder image URL
        profession: "Software Engineer",
      },
      shows: false,
      mountedTime: 0,
    };
  }

  // 2. Lifecycle method for when the component mounts
  // This is where we'll start our timer.
  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState(prevState => ({
        mountedTime: prevState.mountedTime + 1,
      }));
    }, 1000);
  }

  // 3. Lifecycle method for when the component unmounts
  // It's crucial to clear the interval to prevent memory leaks.
  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  // 4. Method to toggle the 'shows' state
  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows,
    }));
  };

  // 5. The render method is where we define the component's UI
  render() {
    const { person, shows, mountedTime } = this.state;

    return (
      <div className="App" style={{ textAlign: 'center', padding: '20px' }}>
        {/* Button to toggle the profile visibility */}
        <button onClick={this.toggleShow}>
          {shows ? 'Hide Profile' : 'Show Profile'}
        </button>

        {/* Conditionally render the person's profile */}
        {shows && (
          <div style={{ marginTop: '20px' }}>
            <img src={person.imgSrc} alt={person.fullName} style={{ borderRadius: '50%' }} />
            <h1>{person.fullName}</h1>
            <p><strong>Profession:</strong> {person.profession}</p>
            <p><strong>Bio:</strong> {person.bio}</p>
          </div>
        )}

        {/* Display the time since the component was mounted */}
        <div style={{ marginTop: '20px', fontSize: '1.2em' }}>
          <p>Time since component was mounted: {mountedTime} seconds</p>
        </div>
      </div>
    );
  }
}

export default App;
