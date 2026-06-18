import { Oval } from "react-loader-spinner";

export function CustomSpin() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <Oval
        height={80}
        width={80}
        color="green"
        secondaryColor="lightgreen"
        ariaLabel="loading"
      />
    </div>
  );
}