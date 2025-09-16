import { useContext } from 'react';
import { UserContext } from '../contexts/userContext';

const Footer = () => {
	const { user } = useContext(UserContext);

	return <h2>You're on the Footer, {user} 👋</h2>;
};

export default Footer;
