import { useState } from "react";

function Search(){
    const [search, setSearch] = useState({});

    
    return (
        <div className="search">
            <div className="search-input">
                <input type="search"
                name="search"
                value={search} 
                placeholder="Search product..."
                onChange={(e) => setSearch(e.target.value)}/>
            </div>
        </div>
    )
}
export default Search;