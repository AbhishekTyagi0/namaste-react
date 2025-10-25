// App.js

    const parent = React.createElement('div', {className:"parent"}, 
        React.createElement('div', {}, 
        [ React.createElement('div', {}, 'hello child1'), 
            React.createElement('div', {}, 'hello child 2')]));
        
        
        const heading = React.createElement('h1', {id:"heading", type:"text"}, 'Hello World from React!');
        const root = ReactDOM.createRoot(document.getElementById('root'));

        root.render(parent);

        