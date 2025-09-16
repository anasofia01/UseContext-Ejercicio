import { useContext } from 'react';
import { UserContext } from '../contexts/userContext';

const ProfileGrandChild = () => {
	const { user } = useContext(UserContext);

	return (
		<p>
			I'm the ProfileGrandChild of Profile, that means I'm the child of ProfileChild <b>{user}</b>
		</p>
	);
};

export default ProfileGrandChild;
