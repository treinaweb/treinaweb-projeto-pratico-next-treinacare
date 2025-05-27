import { Badge } from "./ui/badge";

export default function SpecialtyFilter() {
  return (
    <div className="mb-4 overflow-hidden">
      <div className="flex overflow-x-auto pb-3 scrollbar-hide -mx-4 px-4 sm:flex sm:flex-wrap sm:justify-center">
        <div className="inline-flex gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-3">
        {["Cardiologia", "Dermatologia", "Pediatria", "Ortopedia"].map((specialty) => (
          <Badge
            key={specialty}
            onClick={() => {}}
            className={`whitespace-nowrap cursor-pointer py-2 px-4 rounded-full bg-[#e6f7f1] border-0 text-[#1c7261] hover:bg-[#d1f0e6] sm:mb-2`}
          >
            {specialty}
          </Badge>
        ))}
      </div>
     </div>
    </div>
  )
}