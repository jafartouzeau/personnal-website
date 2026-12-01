import Image from "next/image";

export default function HomePage() {
  return (
    <div style={{width:"100%", height:"90%", display:"flex", flexDirection:"column", justifyContent:"end"}}>
        {/*<p style={{padding:"32px", textAlign:"center"}}>Website heartbeat</p>*/}
        <div 
          style={{ position: "relative", flex: 1, minHeight: 0, width: "100%" }}
          className="homeImage">
          <Image
            src="/static/IMG_0618 1.jpg"
            alt="Oiseaux volants"
            fill
            style={{ objectFit: "contain", objectPosition: "center" }}
          />
      </div>
      <p>Écoute</p>
      <p>Oui écoute</p>
      <p>Malgré le tumulte, la fureur et le chaos</p>
      <p>Écoute toujours</p>
      <p>La prose de ton âme</p>
      <p>Et tout ce que la beauté murmure</p>
      <p>Aux oreilles du coeur</p>
        {/*<p style={{padding:"32px", textAlign:"center"}}>Une sélection aux petits oignons</p>
        <Playlist tracks={tracks}/>*/}
    </div>
  );
}