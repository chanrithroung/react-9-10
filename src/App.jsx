
import ProductCard from "./components/ProductCard";

const products = [
    {
        id: 1, 
        name: "serum",
        price: 10.5,
        imgae: 'https://i.pinimg.com/736x/13/62/26/13622693f84c97197dfa2e6ba04f4c92.jpg',
        description: `Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa ab laborum recusandae iusto unde nobis laudantium quo repellendus aut sapiente.`,
    },
    {
        id: 2, 
        name: "serum",
        price: 12.5,
        imgae: 'https://i.pinimg.com/736x/13/62/26/13622693f84c97197dfa2e6ba04f4c92.jpg',
        description: `Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa ab laborum recusandae iusto unde nobis laudantium quo repellendus aut sapiente.`,
    },
    {
        id: 3, 
        name: "serum",
        price: 15.5,
        imgae: 'https://i.pinimg.com/736x/13/62/26/13622693f84c97197dfa2e6ba04f4c92.jpg',
        description: `Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa ab laborum recusandae iusto unde nobis laudantium quo repellendus aut sapiente.`,
    },
    {
        id: 4, 
        name: "serum",
        price: 20.5,
        imgae: 'https://i.pinimg.com/736x/13/62/26/13622693f84c97197dfa2e6ba04f4c92.jpg',
        description: `Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa ab laborum recusandae iusto unde nobis laudantium quo repellendus aut sapiente.`,
    },
    {
        id: 5, 
        name: "serum",
        price: 22.5,
        imgae: 'https://i.pinimg.com/736x/13/62/26/13622693f84c97197dfa2e6ba04f4c92.jpg',
        description: `Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa ab laborum recusandae iusto unde nobis laudantium quo repellendus aut sapiente.`,
    },
];


function App() {
    return(
        <div className="h-screen flex items-center justify-center bg-gray-100 gap-3">   
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
        </div>
    )
}

export default App;