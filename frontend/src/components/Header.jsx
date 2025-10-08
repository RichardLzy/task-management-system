import React from 'react'
import Logo from "./Logo.jsx";

const Header = () => {
    const [searchTerm, setSearchTerm] = React.useState("");
    return (
        <header className="bg-white sticky top-0 z-[20] mx-auto flex flex-row w-full items-center justify-between border">
            <Logo />
             {/*Search Bar*/}
            <div className={"search"}>
                <div>
                    <img src={"search.svg"} alt="search" />

                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
            <div>
                <h1 className={"pr-3"}>Hi Anna!</h1>
            </div>
        </header>
    )
}
export default Header
