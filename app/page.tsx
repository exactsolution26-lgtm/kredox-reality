// Homepage section order locked (DO NOT CHANGE):
// 1. SignatureListing
// 2. PropertyList (Featured)
// 3. HomeEnquiry

import SignatureListing from "./components/SignatureListing";
import PropertyList from "./components/PropertyList";
import HomeEnquiry from "./components/HomeEnquiry";

// ISR: Revalidate homepage every 60 seconds (1 minute)
export const revalidate = 60;

export default function Home() {
  return (
    <>
      <SignatureListing />
      <PropertyList />
      <HomeEnquiry />
    </>
  );
}
