"use client";
import React, { useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

export default function Home() {
  const [value, setValue] = useState("");
  console.log("🚀 ~ Home ~ value:", value);

  return <ReactQuill theme="snow" value={value} onChange={setValue} />;
}
