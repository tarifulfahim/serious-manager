import { createStyles, Paper, Text, Title, Button, Badge } from "@mantine/core";
import { IconBorderLeft } from "@tabler/icons";
import Image from "next/image";
import { AiOutlineCheckCircle } from "react-icons/ai";
interface ArticleCardImageProps {
  title: string;
  position: string;
  point: string;
  image: string;
  xps: string;
  handleClick?: () => void;
}

export default function PlayerShow({
  title,
  position,
  point,
  image,
  xps,
  id,
  selected,
  selection,
  handleClick,
}: ArticleCardImageProps) {
  // define a function that return a number two digits after the decimal point
  const bg = `url(/card_bg.png)`;
  const selectedStyle = {
    backgroundImage: bg,
    backgroundPosition: "center",
    height: "173px",
    width: "180px",
    border: "3px solid red",
  };
  const unselectedStyle = {
    backgroundImage: bg,
    backgroundPosition: "center",
    height: "173px",
    width: "180px",
  };
  const round = (value: number, precision: number) => {
    // check number is not a number
    let multiplier = Math.pow(10, precision || 0);
    let result = Math.round(value * multiplier) / multiplier;
    if (isNaN(result)) {
      return "?";
    }
    return Math.round(value * multiplier) / multiplier;
  };
  const pos = {
    1: "GK",
    2: "DEF",
    3: "MID",
    4: "FWD",
  };
  return (
    <Paper
      shadow="md"
      p="md"
      radius="md"
      sx={
        selection
          ? selected === id
            ? selectedStyle
            : unselectedStyle
          : unselectedStyle
      }
      onClick={handleClick && (() => handleClick(position, id))}
    >
      <Badge color="cyan">TP: {point}</Badge>
      <div>
        <Image
          src={image}
          alt="Logo"
          width={110}
          height={75}
          priority={true}
          style={{
            // display:"flex",
            // justifyContent:"center",
            // alignItems:"center",
            paddingLeft: "45px",
            borderRadius: "50%",
          }}
        />
      </div>
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          width: "145px",
          height: "70px",
          // padding: "20px",
          textAlign: "center",
          borderRadius: "10px",
        }}
      >
        <Text style={{ fontSize: "15px" }}>{pos[position]}</Text>
        <Title style={{ fontSize: "15px" }} order={3}>
          {title}
        </Title>
        <Title style={{ fontSize: "15px" }} order={3}>
          XP: {round(xps, 2)}
        </Title>
      </div>
    </Paper>
  );
}
