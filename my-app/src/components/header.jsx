import { useContext, useState } from 'react';
import { UserContext } from '../contexts/userContext';

const Header = () => {
	const { user, setUser } = useContext(UserContext);
	const [name, setName] = useState('');

	return (
		<header>
			<h1>Welcome, {user} 👋. I'm Header</h1>
			<input type='text' placeholder='Enter your name' value={name} onChange={(e) => setName(e.target.value)} />
			<button onClick={() => setUser(name)}>Update</button>
		</header>
	);
};

export default Header;
