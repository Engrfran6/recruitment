const Welcome = ({ firstName }: { firstName: string }) => {
  return (
    <div>
      <p className="font-semibold text-xl w-full">Welcome, {firstName}</p>
    </div>
  );
};
export default Welcome;
