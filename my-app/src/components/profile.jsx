import { useContext } from 'react';
import { UserContext } from '../contexts/userContext';
import ProfileChild from './profileChild';

const Profile = () => {
	const { user } = useContext(UserContext);

	return (
		<div>
			<p>
				Profile of <b>{user}</b>
			</p>
			<ProfileChild />
		</div>
	);
};

export default Profile;
