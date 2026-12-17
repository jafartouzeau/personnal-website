import Clock from "@/components/clock/clock";

export default function Kiwis() {

  const content = <>
    <div className="kiwiPage">
        <p>le petit kiwi se promène tranquillement.</p>
        <p>tout va bien, rien ne va mal.</p>
        <br/>
        <p>il rencontre un oiseau perché sur la branche d'un arbre et lui demande :</p>
        <p>"comment es-tu arrivé là haut ?"</p>
        <p>ce à quoi l'oiseau lui répond :</p>
        <p>"en volant bien sûr !"</p>
        <br/>
        <p>et c'est alors que le petit kiwi réalise qu'il ne sait pas voler.</p>
        <br/>
        <p>depuis ce jour,</p>
        <p>rien ne va bien, tout va mal.</p>
    </div>
    <div style={{display:"flex", justifyContent:"center", alignItems:"center", marginTop:"32px"}}>
      <Clock/>
    </div>
    </>
  
  return content;
}