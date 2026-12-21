export default function CountryCard({ country }) {
  return (
    <article className="group flex flex-col items-center justify-between rounded-lg border border-[#123B68]/12 bg-[#FFFFFF] p-3.5 sm:p-4 shadow-[0_4px_14px_rgba(18,59,104,0.08)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#07509A] hover:shadow-[0_10px_24px_rgba(7,80,154,0.18)]">
      {/* Sharp Official Flag Container */}
      <div className="flex h-16 sm:h-20 w-full items-center justify-center overflow-hidden rounded-md bg-[#F5F8FC] border border-[#123B68]/8 p-2">
        <img
          src={country.flagSrc}
          alt={`National flag of ${country.name}`}
          className="h-full w-full object-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
      </div>

      {/* Subtle Blue Accent Line */}
      <span
        className="mt-3 block h-[2px] w-6 bg-[#07509A] transition-all duration-300 group-hover:w-10"
        aria-hidden="true"
      />

      {/* Country Name */}
      <h3 className="mt-2 text-center text-[13px] sm:text-[14px] font-bold leading-[1.25] text-[#123B68] transition-colors duration-200 group-hover:text-[#07509A]">
        {country.name}
      </h3>
    </article>
  )
}
