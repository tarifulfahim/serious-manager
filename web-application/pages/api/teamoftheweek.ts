import type { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";
import preditions from "../../prediction.json";
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "GET") {
    try {
      const id = 3880968;
      const allData = await axios.get(
        "https://fantasy.premierleague.com/api/bootstrap-static/"
      );
      const basicManager = await axios.get(
        "https://fantasy.premierleague.com/api/entry/" + id + "/"
      );
      const gw = basicManager.data.current_event;
      const gks = preditions.filter((player) => player.position === 0);
      const defs = preditions.filter((player) => player.position === 1);
      const mids = preditions.filter((player) => player.position === 2);
      const fwds = preditions.filter((player) => player.position === 3);
      gks.sort((a, b) => {
        return b.xp - a.xp;
      });
      defs.sort((a, b) => {
        return b.xp - a.xp;
      });
      mids.sort((a, b) => {
        return b.xp - a.xp;
      });
      fwds.sort((a, b) => {
        return b.xp - a.xp;
      });
      let playerIds = [
        gks[0].id,
      ];
      // push 3 defenders to playerIds
      for (let i = 0; i < 3; i++) {
        playerIds.push(defs[i].id);
      }
      // push 3 midfielders to playerIds
      for (let i = 0; i < 3; i++) {
        playerIds.push(mids[i].id);
      }
      // push 1 forward to playerIds
      for (let i = 0; i < 1; i++) {
        playerIds.push(fwds[i].id);
      }
      let extras = []
      for (let i = 3; i < 5; i++) {
        extras.push(defs[i]);
      }
      for (let i = 3; i < 5; i++) {   
        extras.push(mids[i]);
      }
    
      for (let i = 1; i < 3; i++) {
        extras.push(fwds[i]);
      }
      extras.sort((a, b) => {
        return b.xp - a.xp;
      });
      for (let i = 0; i < 3; i++) {
        playerIds.push(extras[i].id);
      }
      const obj = {};
      for (let i = 0; i < playerIds.length; i++) {
        const id = playerIds[i];
        preditions.forEach((player) => {
          if (player.id === id) {
            obj[id] = player.xp;
          }
        });
      }
      // const total_xps = xps.reduce((a, b) => a + b, 0);
      const elements = allData.data.elements;
      const players = elements.filter((player) => playerIds.includes(player.id));

      let p = ["NONE", "GK", "DEF", "MID", "FWD"];
      let playerData = players.map((player) => {
        const img = player.photo.split(".jpg");
        const position = player.element_type;
        const xps = obj[player.id];

        const image = `https://resources.premierleague.com/premierleague/photos/players/110x140/p${img[0]}.png`;
        return {
          id: player.id,
          name: player.web_name,
          team: player.team,
          position: position,
          points: player.total_points,
          price: player.now_cost,
          selected: player.selected_by_percent,
          image: image,
          xps: xps,   // const player = await axios.get(
            //   "https://fantasy.premierleague.com/api/dream-team/" + gw + "/"
            // );
            // const playerIds = player.data.team.map((player) => player.element);
        };
      });
      // calculate total points
      const total_points = playerData.reduce((a, b) => a + b.xps, 0);
      // divide player data by position 1 = GK, 2 = DEF, 3 = MID, 4 = FWD
      const gk = playerData.filter((player) => player.position === 1);
      const def = playerData.filter((player) => player.position === 2);
      const mid = playerData.filter((player) => player.position === 3);
      const fwd = playerData.filter((player) => player.position === 4);
      playerData = { gk, def, mid, fwd };
      const managerData = {
        gw: gw,
        total_points: total_points,
       
      };
      const data = {
        manager: managerData,
        players: playerData,
      };
      res.status(200).json({ data });
    } catch (err) {
      res.status(400).json({ name: "John Doe" });
      console.log(err);
    }
  }
}
