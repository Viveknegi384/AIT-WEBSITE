import { Heading, Card } from "../../../components/Defaults";
import { pdf } from "../../../data/Admissions/pdf";

const FeeStructure = () => {
  return (
    <div>
      <Heading text="Fee Structure" />
      {Object.entries(pdf.Fee_Structure).map(([key, value]) => (
        <Card.pdf key={key} items={value} />
      ))}
    </div>
  );
};

export default FeeStructure;
