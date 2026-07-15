'use client';

import Cards from "@/components/CardComponent";

export default function CardPage() {
  const buttons = [
    {
      label: "Event",
      hasOnClickEvent: true,
      onClickEvent: () => alert("Primary clicked"),
    },
    {
      label: "Link",
      buttonHasLink: true,
      buttonLink: "https://example.com",
    },
  ];

  return (
    <>
      <Cards
        title="Reusable Card"
        description="This card accepts multiple buttons through an array."
        buttons={buttons}
      />
    </>
  );
}