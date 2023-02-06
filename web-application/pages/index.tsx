import Image from "next/image";
import { Text } from "@mantine/core";
import Navbar from "../componants/Navbar/Navbar";
import Head from "next/head";
import ScrollIcon from "../componants/ScrollIcon/ScrollIcon";
import { Grid } from "@mantine/core";
import FeatureCard from "../componants/FeatureCard/FeatureCard";
import { Blockquote } from "@mantine/core";
import style from "../styles/Home.module.css";
export default function Home() {
  return (
    <>
      <Head>
        <title>Home | Serious Manager</title>
      </Head>
      <div
        style={{ width: "100%", height: "100vh", backgroundColor: "#E1F3FC" }}
      >
        <Navbar />

        <div style={{ position: "absolute", marginLeft: "2rem", top: "25%" }}>
          <Text
            color={"#2e2e2d"}
            sx={{ fontSize: "70pt", fontFamily: "Quantico, sans-serif" }}
          >
            Welcome to ,
          </Text>
          <Text
            color={"#012B3D"}
            sx={{ fontSize: "90pt", fontFamily: "Quantico, sans-serif" }}
          >
            Serious Manager
          </Text>
          <Text
            color={"#2e2e2d"}
            sx={{ fontSize: "30pt", fontFamily: "Quantico, sans-serif" }}
          >
            The best way to manage your team FPL Team
          </Text>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "right",
            alignItems: "right",
            marginRight: "2rem",
          }}
        >
          <Image
            src="/lineup.svg"
            alt="Logo"
            width={700}
            height={600}
            priority={true}
          />
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "60px",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <ScrollIcon />
        </div>
      </div>
      <div
        style={{ width: "100%", height: "100vh", backgroundColor: "#afe3e1" }}
      >
        <Navbar />
        <Grid justify="center">
          <Grid.Col span={3}>
            <FeatureCard data={bestXI} />
          </Grid.Col>
          <Grid.Col span={3} offset={1}>
            <FeatureCard data={captainData} />
          </Grid.Col>
          <Grid.Col span={3} offset={1}>
            <FeatureCard data={transferSuggestion} />
          </Grid.Col>
        </Grid>
      </div>
      <div className={style.lastPage}>
        <div style={{ display: "block" }}>
          <Image
            src="/logo.svg"
            alt="Logo"
            width={800}
            height={250}
            priority={true}
          />
          <Blockquote color="indigo" cite="– Ted Lasso">
            The Harder You Work, the Luckier You Get
          </Blockquote>
        </div>
        <div style={{position:"absolute",bottom:"-190vh"}}>
          <Text sx={{}}>© 2021 Serious Manager. All rights reserved.</Text>
        </div>
      </div>
    </>
  );
}

const captainData = {
  title: "Best Captain",
  description:
    "Choose the best captain for your FPL team. Serious Manager will provide you with the best captain for the upcoming gameweek from your squad.",
  image: "/haland.png",
  badge: "Best",
  badgeColor: "blue",
  button: "Choose The Captian",
  buttonColor: "blue",
  link:"/captain"
};
const bestXI = {
  title: "Team of the Week",
  description:
    "Find the Best XI for the upcoming gameweek. Serious Manager will predicts the points and the best XI",
  image: "/teamPic.jpg",
  badge: "Best XI",
  badgeColor: "green",
  button: "Find The Best XI",
  buttonColor: "green",
  link:"/teamoftheweek"
};
const transferSuggestion = {
  title: "Transfer Suggestion",
  description:
    "Get your transfer suggestion from Serious Manager. We will provide you with the best transfer suggestion for the upcoming gameweek.",
  image: "/transferPic.jpg",
  badge: "Valuable Tranfer",
  badgeColor: "red",
  button: "Get Transfer Suggetion",
  buttonColor: "red",
  link:"/transfer"
};
