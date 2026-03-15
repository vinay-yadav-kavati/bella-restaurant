// Initialize AOS
AOS.init({
  duration: 1000,   // animation duration in ms
  once: true,      // whether animation should happen only once
  offset: 100      // distance (px) from the bottom before triggering
});

//menu items
let menu=[{ 
            catagory:'Appetizers',
            items:[
              {
                itemName:'Bruschetta Italian',
                description:'Fresh tomatoes, basil, and mozzarella on toasted bread.',
                price:12,
              },
              {
                itemName:'Garlic Breadsticks',
                description:'Warm breadsticks brushed with garlic butter and herbs.',
                price:6,
              },
              {
                itemName:'Caprese Salad',
                description:'Sliced mozzarella, tomato, and basil drizzled with balsamic glaze.',
                price:9,
              },
            ]
          },
          {
            catagory:'Main Course',
            items:[
              {
                itemName:'Margherita Pizza',
                description:'Thin crust pizza with mozzarella, tomato, and basil.',
                price:12,
              },
              {
                itemName:'Chicken Parmigiana',
                description:'Breaded chicken topped with marinara and melted cheese.',
                price:16,
              },
              {
                itemName:'Penne Alfredo',
                description:'Pasta in creamy parmesan sauce with herbs.',
                price:14,
              },
            ]
          },
          {
            catagory:'Desserts',
            items:[
              {
                itemName:'Tiramisu Delight',
                description:'Classic Italian coffee-flavored dessert.',
                price:7,
              },
              {
                itemName:'Chocolate Lava Cake',
                description:'Warm cake with molten chocolate center.',
                price:8,
              },
              {
                itemName:'Gelato Trio',
                description:'Three scoops of authentic Italian gelato. ',
                price:14,
              },
            ]
          },

]

let menuContainer=document.querySelector('.menu-catagories');

menu.forEach(section => {

  let catagory=`<div class="menu-catagory">
              <!--catagory name-->
              <h3>${section.catagory}</h3>
            </div>`;
  menuContainer.insertAdjacentHTML("beforeend",catagory);

  // Get the last inserted category div
  let catagoryDiv = menuContainer.lastElementChild;

  section.items.forEach(item=>{
    let itemCard=`<div class="menu-item">
                            <div>
                                <h4>${item.itemName}</h4>
                                <p class="item-description">${item.description}</p>
                            </div>
                            <div class="item-price">$${item.price}</div>
                      </div>`;
    catagoryDiv.insertAdjacentHTML("beforeend",itemCard);
  });

});

