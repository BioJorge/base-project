import { Construction, Hammer, HardHat } from "lucide-react";

const UnderConstruction = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 text-center">
      <div className="relative">
        <Construction className="w-20 h-20 text-yellow-500 animate-pulse" />
        <div className="absolute -right-4 -top-4">
          <HardHat className="w-8 h-8 text-yellow-600" />
        </div>
        <div className="absolute -left-4 -bottom-4">
          <Hammer className="w-8 h-8 text-yellow-600" />
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-gray-800">
          Content in construction
        </h2>
        <p className="text-gray-600 max-w-md">Updates soon to come...</p>
      </div>
    </div>
  );
};

export default UnderConstruction;
