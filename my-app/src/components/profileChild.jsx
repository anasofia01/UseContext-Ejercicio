import { useContext } from 'react';
import { UserContext } from '../contexts/userContext';
import ProfileGrandChild from './profileGrandChild';

const ProfileChild = () => {
	const { user } = useContext(UserContext);

	return (
		<div>
			<p>
				I'm the ProfileChild of the Profile of <b>{user}</b>
			</p>
			<ProfileGrandChild />
		</div>
	);
};

export default ProfileChild;
