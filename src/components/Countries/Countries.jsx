import { use } from "react";
import Country from "../Country/Country";


function Countries({countriesPromise}){
    const CountriesData = use(countriesPromise);
    const countries = CountriesData.countries;
   
    
    return (
        <div>
            <h1>All the countries: {countries.length}</h1>
            {
                countries.map(country => <Country
                    key={country.cca3.cca3}
                     country={country}></Country>)
         
                
               
            }
        </div>
    )
}
export default Countries;