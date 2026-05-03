"use client";
import React from "react";
import Navigation from "./navigation/page";
import Slidder from "./slidder/page";
import Service from "./service/page";
import Service2 from "./service2/page";
import Offer2 from "./offer2/page";
import PopularCategories from "./popular-categories/page";
import Offer3 from "./offer3/page";

export default function main() {
  
  return (
    <>
      <Navigation />
      <Slidder />
      <Service />
      <Service2 />
      <Offer2 />
      <PopularCategories />
      <Offer3 /> 
      
    </>
  );
}
