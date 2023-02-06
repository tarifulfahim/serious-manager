import React from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { Tooltip } from "@mantine/core";

export default function Navbar() {
  const router = useRouter();
  const redirectToHome = () => {
    router.push("/");
  };
  return (
    <>
      <div
        style={{
          display: "flex",
          marginLeft: "2rem",
          cursor: "pointer",
          backgroundColor: "rgba(218, 232, 255, 0.3)",
          borderRadius: "10px",
          paddingLeft: "10px",
        }}
        onClick={redirectToHome}
      >
        <Tooltip
          label="Serious manager"
          color="gray"
          withArrow
          arrowPosition="center"
        >
          <Image
            src="/logo.svg"
            alt="Logo"
            width={250}
            height={80}
            priority={true}
          />
        </Tooltip>
      </div>
    </>
  );
}
