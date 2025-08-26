import Image from "next/image";

export interface ListingCardProps {
  name: string;
  badge: string;
  imageUrl: string;
}

const ListingCard = ({ name, badge, imageUrl }: ListingCardProps) => {
  return (
    <div>
      <Image
        src={imageUrl}
        alt={`image of the ${name} building`}
        width={500}
        height={500}
        className="w-full h-auto"
      />

      <div>
        <span>{badge}</span>
        <span>{name}</span>
      </div>
    </div>
  );
};
export default ListingCard;
