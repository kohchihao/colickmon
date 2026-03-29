interface CardFlavourProps {
  text: string;
}

export function CardFlavour({ text }: CardFlavourProps) {
  if (!text) return null;
  return (
    <div className="card-flavour-strip mx-2.5 px-2.5 py-1.5 rounded text-[9.5px] italic text-center leading-snug shrink-0">
      {text}
    </div>
  );
}
