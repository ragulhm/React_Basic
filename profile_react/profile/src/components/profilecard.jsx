const ProfileCard = () => {
    const name = "John Doe";
    const language = "JavaScript";
    const bio = "A passionate developer."; 
    const imageUrl = "https://pixabay.com/playlists/reggae-sunshine-28696853/";
    const hobbies = ["Coding", "Hiking", "Photography"];
    return (
        <div style={{padding:"2rem" , fontFamily:"Arial"}}>
            <h1>Welcome to {name} 's profile</h1>
            <img 
            style={{ borderRadius: "50%", width: "150px", height: "150px" }}
            src={imageUrl} alt="" />
            <p>
                <strong>Favorite Language:</strong> {language}
            </p>
            <p>
                <strong>Bio:</strong> {bio}
            </p>
            <p>
                <strong>Hobbies:</strong> {hobbies.join(", ")}
            </p>
            </div>
    );
};

export default ProfileCard;

