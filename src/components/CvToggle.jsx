import { useState } from "react";
import { Button } from "@material-tailwind/react";

export default function CvToggle() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mr-5 mt-12">
      <Button
        onClick={() => setOpen(!open)}
        className="px-6  bg-purple-700 hover:text-black transition duration-300 ease-in-out  hover:cursor-pointer"
      >
        {open ? "Hide résumé" : "View résumé"}
      </Button>

      {open && (
        <iframe
          src="/1.pdf"
          title="Résumé"
          className="w-full h-screen mt-6 border rounded border-purple-500"
          height="100"
        />
      )}
    </div>
  );
}
