import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"Shaimaa Rizk | Personal Space",description:"The personal website of Shaimaa Rizk.",themeColor:"#fff8f8"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
