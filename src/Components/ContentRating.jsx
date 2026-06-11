import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0,
      handleLike: () => {
        this.setState((prevState) => ({
          likes: prevState.likes + 1
        }));
      },
      handleDislike: () => {
        this.setState((prevState) => ({
          dislikes: prevState.dislikes + 1
        }));
      }
    };
  }

  render() {
    return (
      <>
        <div className='content-rating'>
          <h2>Text Content Rating</h2>
          <p>
            React, a JavaScript library developed by Facebook, has
            revolutionized the landscape of front-end web development
            with its component-based architecture. At its core, React
            enables developers to break down complex user interfaces
            into reusable, encapsulated components, each managing its
            own state and behavior. By utilizing a virtual DOM, React
            efficiently updates the UI in response to changes in data,
            resulting in faster and smoother user experiences.
          </p>
          <div className='rating-buttons'>
            <button className='like-button' onClick={this.state.handleLike}>
              Like ({this.state.likes})
            </button>
            <button className='dislike-button' onClick={this.state.handleDislike}>
              Dislike ({this.state.dislikes})
            </button>
          </div>
        </div>
      </>
    );
  }
}

export default ContentRating;