import useFetch from './useFetch';

function RecipePlanner() {
    const BASE_URL = 'http://localhost:3334/recipes';
    const {data, error, isPending} = useFetch(BASE_URL);

    const recipes = Array.isArray(data) ? data : [];
    return (
        <div className='container-md'>
            {isPending && <div>Loading...</div>}
            {error && <div>{String(error)}</div>}
            < br/>
            <h2>Recipe Planner - Home</h2>
            < br/>
            {recipes.length > 0 &&
                <table className='table table-bordered rounded-3'>
                    <thead>
                    <tr className='table-light'>
                        <th colSpan='5' className='fw-semibold fs-5'>
                            All Recipes
                        </th>
                    </tr>

                    <tr className='table-light'>
                        <th>Recipe Title</th>
                        <th>Time</th>
                        <th>Difficulty</th>
                        <th>Ingredients</th>
                        <th>Description</th>
                    </tr>
                    </thead>
                    <tbody>
                    {recipes.map(recipe => (
                        <tr key={recipe.id}>
                            <td><b>{recipe.title}</b></td>
                            <td>{recipe.timeMinutes} min</td>
                            <td><span className='badge bg-secondary rounded-pill'>{recipe.difficulty}</span></td>
                            <td>{recipe.ingredients.length}</td>
                            <td className='text-muted'>{recipe.desc}</td>
                        </tr>
                        ))
                    }
                    </tbody>
                </table>
            }
        </div>
    );
}

export default RecipePlanner;
