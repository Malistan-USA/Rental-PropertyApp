import Image from 'next/image';

type UserInfoProps = {
    profile: { profileImage: string; firstName: string };
};

function UserInfo({ profile }: UserInfoProps) {
    const { profileImage, firstName } = profile;

    return (
        <article className='flex items-center gap-4 mt-4'>
            {profileImage && (
                <Image
                    src={profileImage}
                    alt={firstName}
                    width={50}
                    height={50}
                    className='rounded-md w-12 h-12 object-cover'
                />
            )}
            <p>
                Hosted by <span className='font-bold'>{firstName}</span>
            </p>
        </article>
    );
}

export default UserInfo;