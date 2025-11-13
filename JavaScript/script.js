let recipes = [

    {
        ids : 1000,
        name : "Margherita Pizza",
        
    }

];

// const displayList =() =>{
//     fetch('')
//      .then(res => res.json())
//     .then(data => {
//       console.log('Recipes:', data.recipes);
//     // console.log('Recipes : ',products);
//     });
//      .catch(err => {
//       console.error('Not Found recipes:', err);

//      });


// }



// Using API
const displayList = () => {
  fetch('https://dummyjson.com/recipes')
    .then(res => res.json())
    
    .then(data => {
      console.log('Recipes:', data.recipes);


      
      let row = document.getElementById('row');


    str ='';

    data.recipes.forEach((rec) => {
        str += `
             <div class="col-6">
                        <div class="card mb-3" style="max-width: 540px;">
  <div class="row g-0">
    <div class="col-md-4">
      <img src="${rec.image}" class="img-fluid rounded-end" alt="..." >
    </div>
    <div class="col-md-8">
      <div class="card-body h-100">
        <h5 class="card-title">${rec.name}</h5>
       <span>${rec.ids}</span>
        <p>${rec.cuisine} </p>
        <div class="col-12">

            <button class="rounded-pill border-1 addBtn pt-2 pb-2 ps-4 pe-4">Add rescipe</button>
        </div>
      </div>
    </div>
  </div>
</div>
                </div>
        `;
    });
    row.innerHTML = str;
    })
    .catch(err => {
      console.error('Not Found recipes:', err);


    });
};

displayList();
