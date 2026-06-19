import React, { useEffect } from "react";
import { ListItem } from "../components/ListItem";
export function PaginationPage() {
    
  let [listOfItems, setListOfItems] = React.useState([]);
  let [currentPage, setCurrentPage] = React.useState(0);
  let [totalPages, setTotalPages] = React.useState(1);
  let [currentArrayOfList, setCurrentArrayOfList] = React.useState([])

useEffect(() => {
  // 1. Create an async function inside the useEffect
  const fetchProducts = async () => {
    try {
      const res = await fetch(`https://dummyjson.com/products?limit=10&skip=${currentPage*10}&select=title,price,description`);
      const data = await res.json(); // 2. Await the JSON parsing
      
      console.log('data.products: ', data.products);
      setListOfItems(data.products); // 3. Set your state (dummyjson wraps the array in a 'products' key)
      setTotalPages(data.total/10)
      let newArray = Array.from({length: totalPages}, (_, index)=> index + 1 )
      console.log('newArray: ', newArray);
      setCurrentArrayOfList(newArray);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  };

  fetchProducts(); // 4. Call the function
}, [currentPage, totalPages]);

  return (
    <div>
      <h1>Pagination</h1>

      {
        listOfItems.map((item) => {
            return <ListItem item={item} />
        })
      }
      <div className="flex">
      {
        currentArrayOfList.map((val)=> {
            return <div className="flex border b-2 p-3" onClick={()=> {setCurrentPage(val-1)}}>
              <p>{val}</p>
            </div>
        })
      }
      </div>



    </div>
  );
}