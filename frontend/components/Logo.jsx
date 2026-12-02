import Link from "next/link";

export default async function Logo() {
  const res = await fetch(
    "http://localhost:1337/api/site-seeting?populate=logo",
    { cache: "no-store" }
  );

  const response = await res.json();
  const logo = response.data?.logo;

  return (
    <Link href="/">
      {logo?.url ? (
        <img
          src={`http://localhost:1337${logo.url}`}
          alt={logo.alternativeText || "Website Logo"}
          className="h-16 w-auto object-contain"
        />
      ) : (
        <span className="text-xl font-bold text-white">
          My Blog
        </span>
      )}
    </Link>
  );
}