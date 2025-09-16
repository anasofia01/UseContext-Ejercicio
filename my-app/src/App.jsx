import Header from './components/header';
import Profile from './components/profile';
import Footer from './components/footer';
import { UserProvider } from './contexts/userContext';
import './App.css';

function App() {
	return (
		<UserProvider>
			<div className='app'>
				<Header />
				<Profile />
				<Footer />
			</div>
		</UserProvider>
	);
}

export default App;
