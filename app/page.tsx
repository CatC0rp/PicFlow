import { Pin, PinGroup } from "./ui/pin/pin";

export default function Home() {
  return (
    <PinGroup>
      {Array.from({ length: 15 }, (_, i) => (
        <Pin key={i}/>
      ))}
    </PinGroup>
  );
}
