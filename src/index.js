import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
// import Life from './components/Life';
// import Events from './components/Events';
// import Forms from './components/Forms';
// import Todo from './components/Todo';
// import OneWayTraffic from './components/OneWayTraffic';

// import Apps from './todo/Apps';

// import GreetingCounter from './components/plyground/GreetingCounter';
// import SimpleCounter from './components/plyground/SimpleCounter';
// import App from './components/plyground/App';
import MyComponent from './components/plyground/MyComponent';




const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}

    {/* <Life /> */}
    
    {/* <Events /> */}

    {/* <Forms /> */}

    {/* <Todo /> */}

    {/* <OneWayTraffic /> */}

    {/* <Apps /> */}

    {/* <GreetingCounter /> */}

    {/* <SimpleCounter /> */}

    {/* <App /> */}

    <MyComponent />





  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
