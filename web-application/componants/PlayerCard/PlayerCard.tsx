import { Card, Image, Text, Badge, Button, Group } from "@mantine/core";
import style from "../../styles/PlayerCard.module.css";
import card_bg from "../../public/card_bg.png";
export default function PlayerCard(props: { data: any }) {
  return (
    <>
      <div
        className={style.futPlayerCard}
        style={{backgroundColor: "#a84c45"}}
      >
        <div className={style.playerCardTop}>
          <div className={style.playerMasterInfo}>
            <div className={style.playerRating}>
              <span>97</span>
            </div>
            <div className={style.playerPosition}>
              <span>RW</span>
            </div>
            <div className={style.playerNation}>
              <Image
                src="https://selimdoyranli.com/cdn/fut-player-card/img/argentina.svg"
                alt="Argentina"
                draggable="false"
              />
            </div>
            <div className={style.playerNation}>
              <Image
                src="https://selimdoyranli.com/cdn/fut-player-card/img/barcelona.svg"
                alt="Barcelona"
                draggable="false"
              />
            </div>
          </div>
          <div className={style.playerPicture}>
            <img
              src="https://selimdoyranli.com/cdn/fut-player-card/img/messi.png"
              alt="Messi"
              draggable="false"
            />
          </div>
        </div>

        <div className={style.playerCardBottom}>
          <div className={style.playerInfo}>
            <div className={style.playerName}>
              <span>MESSI</span>
            </div>

            <div className={style.playerFeatures}>
              <div className={style.playerFeaturesCol}>
                <span>
                  <div className={style.playerFeaturrXY}>97</div>
                  <div className={style.playerFeatureTitle}>PAC</div>
                </span>
                <span>
                  <div className={style.playerFeaturrXY}>95</div>
                  <div className={style.playerFeatureTitle}>SHO</div>
                </span>
                <span>
                  <div className={style.playerFeaturrXY}>94</div>
                  <div className={style.playerFeatureTitle}>PAS</div>
                </span>
              </div>
              <div className={style.playerFeaturesCol}>
                <span>
                  <div className={style.playerFeaturrXY}>99</div>
                  <div className={style.playerFeatureTitle}>DRI</div>
                </span>
                <span>
                  <div className={style.playerFeaturrXY}>35</div>
                  <div className={style.playerFeatureTitle}>DEF</div>
                </span>
                <span>
                  <div className={style.playerFeaturrXY}>68</div>
                  <div className={style.playerFeatureTitle}>PHY</div>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
