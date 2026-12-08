const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);

function Header() {
    return <h1>Hello World</h1>;
}

function Homepage() {
    return <Header />;
}

root.render(<Homepage />);  