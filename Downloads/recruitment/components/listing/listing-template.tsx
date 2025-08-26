import ListingCard, { ListingCardProps } from "./listing-card";

interface ListingTemplate {
  listings: ListingCardProps[];
}

const ListingTemplate = ({ listings }: ListingTemplate) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {listings?.map((listing, index) => (
        <ListingCard {...listing} key={index} />
      ))}
    </div>
  );
};
export default ListingTemplate;
