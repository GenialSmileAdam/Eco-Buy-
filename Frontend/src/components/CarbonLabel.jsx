const CarbonLabel = ({ score, label }) => {
  return (
    <div>
      Eco Score: {score}/100 | Carbon: {label}
    </div>
  );
};

export default CarbonLabel;
