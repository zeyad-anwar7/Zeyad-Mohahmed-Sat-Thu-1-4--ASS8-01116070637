const recipes = [
    {
        title: "Creamy Garlic Parmesan Chicken",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=500",
        ingredients: `
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">1</span></div><span class="text-secondary ms-2">4 chicken breasts, boneless</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">2</span></div><span class="text-secondary ms-2">1 cup heavy cream</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">3</span></div><span class="text-secondary ms-2">1/2 cup grated Parmesan cheese</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">4</span></div><span class="text-secondary ms-2">4 cloves garlic, minced</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">5</span></div><span class="text-secondary ms-2">1 tbsp olive oil</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">6</span></div><span class="text-secondary ms-2">1 cup fresh spinach</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">7</span></div><span class="text-secondary ms-2">1/2 cup cherry tomatoes, halved</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">8</span></div><span class="text-secondary ms-2">1 tsp Italian seasoning</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">9</span></div><span class="text-secondary ms-2">Salt and black pepper to taste</span></div>
        `,
        instructions: `
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">1</span></div><div class="ps-2 pt-1"><span class="text-secondary">Season chicken breasts with salt, pepper, and Italian seasoning.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">2</span></div><div class="ps-2 pt-1"><span class="text-secondary">Sear chicken in olive oil until golden and cooked through, then set aside.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">3</span></div><div class="ps-2 pt-1"><span class="text-secondary">In the same pan, sauté garlic, then add cream, Parmesan, spinach, and tomatoes.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">4</span></div><div class="ps-2 pt-1"><span class="text-secondary">Simmer until sauce thickens, return chicken to the pan, coat well and serve hot.</span></div></div>
        `
        
    },
    {
        title: "Classic Beef Burger",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500",
        ingredients: `
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">1</span></div><span class="text-secondary ms-2">500g ground beef</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">2</span></div><span class="text-secondary ms-2">4 burger buns</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">3</span></div><span class="text-secondary ms-2">4 cheddar cheese slices</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">4</span></div><span class="text-secondary ms-2">1 tomato, sliced</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">5</span></div><span class="text-secondary ms-2">1 red onion, sliced</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">6</span></div><span class="text-secondary ms-2">4 lettuce leaves</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">7</span></div><span class="text-secondary ms-2">2 tbsp mayonnaise & ketchup</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">8</span></div><span class="text-secondary ms-2">1 tsp garlic powder</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">9</span></div><span class="text-secondary ms-2">Salt and pepper</span></div>
        `,
        instructions: `
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">1</span></div><div class="ps-2 pt-1"><span class="text-secondary">Shape the ground beef into 4 equal burger patties.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">2</span></div><div class="ps-2 pt-1"><span class="text-secondary">Season both sides generously with salt, pepper, and garlic powder.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">3</span></div><div class="ps-2 pt-1"><span class="text-secondary">Grill or pan-sear the patties for 3-4 minutes per side, topping with cheddar in the final minute.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">4</span></div><div class="ps-2 pt-1"><span class="text-secondary">Toast burger buns, spread sauces, layer lettuce, tomatoes, onions, and beef patty.</span></div></div>
        `
    },
    {
        title: "Margherita Pizza",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500",
        showAlert: true,
        ingredients: `
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">1</span></div><span class="text-secondary ms-2">300g pizza dough</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">2</span></div><span class="text-secondary ms-2">200g crushed tomatoes</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">3</span></div><span class="text-secondary ms-2">250g fresh mozzarella</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">4</span></div><span class="text-secondary ms-2">Fresh basil leaves</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">5</span></div><span class="text-secondary ms-2">2 tablespoons olive oil</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">6</span></div><span class="text-secondary ms-2">2 cloves garlic, minced</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">7</span></div><span class="text-secondary ms-2">Salt and pepper to taste</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">8</span></div><span class="text-secondary ms-2">Parmesan cheese for topping</span></div>
        `,
        instructions: `
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">1</span></div><div class="ps-2 pt-1"><span class="text-secondary">Preheat your oven to the highest setting (240°C/450°F).</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">2</span></div><div class="ps-2 pt-1"><span class="text-secondary">Roll out pizza dough on a floured surface into a large circle.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">3</span></div><div class="ps-2 pt-1"><span class="text-secondary">Spread tomato sauce evenly, tear mozzarella pieces and scatter over the top.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">4</span></div><div class="ps-2 pt-1"><span class="text-secondary">Bake for 10-12 minutes until crust is crispy. Garnish with basil and a drizzle of olive oil.</span></div></div>
        `
    },
    {
        title: "Creamy Fettuccine Alfredo",
        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=500",
        ingredients: `
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">1</span></div><span class="text-secondary ms-2">300g fettuccine pasta</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">2</span></div><span class="text-secondary ms-2">1/2 cup butter</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">3</span></div><span class="text-secondary ms-2">1 cup heavy heavy cream</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">4</span></div><span class="text-secondary ms-2">3/4 cup Parmesan, grated</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">5</span></div><span class="text-secondary ms-2">2 cloves garlic, crushed</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">6</span></div><span class="text-secondary ms-2">2 tbsp fresh parsley, chopped</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">7</span></div><span class="text-secondary ms-2">Pinch of nutmeg, salt & pepper</span></div>
        `,
        instructions: `
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">1</span></div><div class="ps-2 pt-1"><span class="text-secondary">Boil fettuccine pasta in salted water until al dente, then drain.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">2</span></div><div class="ps-2 pt-1"><span class="text-secondary">Melt butter in a skillet, sauté garlic for 1 minute.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">3</span></div><div class="ps-2 pt-1"><span class="text-secondary">Whisk in heavy cream and nutmeg, bring to a gentle simmer for 3-5 minutes.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">4</span></div><div class="ps-2 pt-1"><span class="text-secondary">Stir in cheese until fully melted. Add pasta, toss to coat, and top with parsley.</span></div></div>
        `
    },
    {
        title: "Crispy Fish Tacos",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=500",
        ingredients: `
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">1</span></div><span class="text-secondary ms-2">400g white fish fillets (Cod)</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">2</span></div><span class="text-secondary ms-2">8 small corn tortillas</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">3</span></div><span class="text-secondary ms-2">1 cup shredded red cabbage</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">4</span></div><span class="text-secondary ms-2">1 avocado, sliced</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">5</span></div><span class="text-secondary ms-2">1/2 cup sour cream</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">6</span></div><span class="text-secondary ms-2">1 lime, juiced</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">7</span></div><span class="text-secondary ms-2">1/2 cup flour & 1 tsp paprika</span></div>
        `,
        instructions: `
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">1</span></div><div class="ps-2 pt-1"><span class="text-secondary">Slice fish into strips, coat with flour, paprika, salt, and pepper.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">2</span></div><div class="ps-2 pt-1"><span class="text-secondary">Fry fish in hot oil for 3 minutes on each side until fully crispy.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">3</span></div><div class="ps-2 pt-1"><span class="text-secondary">Mix sour cream with lime juice to make a quick zesty cream sauce.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">4</span></div><div class="ps-2 pt-1"><span class="text-secondary">Warm tortillas, add cabbage, fried fish, avocado slices, and drizzle sauce.</span></div></div>
        `
    },
    {
        title: "Grilled Ribeye Steak",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=500",
        showAlert: true,
        ingredients: `
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">1</span></div><span class="text-secondary ms-2">1 thick Ribeye steak (approx 400g)</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">2</span></div><span class="text-secondary ms-2">2 tbsp unsalted butter</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">3</span></div><span class="text-secondary ms-2">3 cloves garlic, smashed</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">4</span></div><span class="text-secondary ms-2">2 sprigs fresh rosemary</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">5</span></div><span class="text-secondary ms-2">1 tbsp vegetable oil</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">6</span></div><span class="text-secondary ms-2">Coarse sea salt & black pepper</span></div>
        `,
        instructions: `
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">1</span></div><div class="ps-2 pt-1"><span class="text-secondary">Bring the steak to room temperature and season heavily with salt and pepper.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">2</span></div><div class="ps-2 pt-1"><span class="text-secondary">Heat oil in a cast-iron skillet until smoking hot, sear steak for 2-3 minutes.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">3</span></div><div class="ps-2 pt-1"><span class="text-secondary">Flip steak, add butter, garlic, and rosemary to the pan.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">4</span></div><div class="ps-2 pt-1"><span class="text-secondary">Spoon melted butter over steak continuously for 2 more minutes. Rest for 5 minutes before slicing.</span></div></div>
        `
    },
    {
        title: "Healthy Chicken Caesar Salad",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=500",
        ingredients: `
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">1</span></div><span class="text-secondary ms-2">2 chicken breasts</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">2</span></div><span class="text-secondary ms-2">1 large head Romaine lettuce</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">3</span></div><span class="text-secondary ms-2">1 cup croutons</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">4</span></div><span class="text-secondary ms-2">1/4 cup Parmesan curls</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">5</span></div><span class="text-secondary ms-2">1/3 cup Caesar salad dressing</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">6</span></div><span class="text-secondary ms-2">1 tsp garlic herb mix</span></div>
        `,
        instructions: `
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">1</span></div><div class="ps-2 pt-1"><span class="text-secondary">Season chicken with herbs, grill until fully cooked, then slice into thin strips.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">2</span></div><div class="ps-2 pt-1"><span class="text-secondary">Wash and chop Romaine lettuce thoroughly, place in a massive bowl.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">3</span></div><div class="ps-2 pt-1"><span class="text-secondary">Toss lettuce leaves with Caesar dressing and half the Parmesan cheese.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">4</span></div><div class="ps-2 pt-1"><span class="text-secondary">Top with sliced chicken strips, crunchy croutons, and remaining Parmesan curls.</span></div></div>
        `
    },
    {
        title: "Japanese Shrimp Tempura",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=500",
        ingredients: `
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">1</span></div><span class="text-secondary ms-2">12 large tiger prawns, peeled</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">2</span></div><span class="text-secondary ms-2">1 cup tempura flour</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">3</span></div><span class="text-secondary ms-2">1 cup ice-cold soda water</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">4</span></div><span class="text-secondary ms-2">1 egg yolk</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">5</span></div><span class="text-secondary ms-2">Vegetable oil for deep frying</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">6</span></div><span class="text-secondary ms-2">Soy sauce & mirin for dip</span></div>
        `,
        instructions: `
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">1</span></div><div class="ps-2 pt-1"><span class="text-secondary">Make tiny cuts on the belly of the prawns so they stay completely straight when frying.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">2</span></div><div class="ps-2 pt-1"><span class="text-secondary">Lightly mix ice-cold soda water, egg yolk, and tempura flour (keep it lumpy).</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">3</span></div><div class="ps-2 pt-1"><span class="text-secondary">Dip each prawn into the cold batter, then immediately drop into hot oil.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">4</span></div><div class="ps-2 pt-1"><span class="text-secondary">Fry for 2 minutes until light gold and extremely crispy. Drain and serve with sauce.</span></div></div>
        `
    },
    {
        title: "French Onion Soup",
        image: "https://bellyfull.net/wp-content/uploads/2024/10/French-Onion-Soup-2.jpg",
        showAlert: true,
        ingredients: `
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">1</span></div><span class="text-secondary ms-2">4 large yellow onions, sliced</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">2</span></div><span class="text-secondary ms-2">3 tbsp unsalted butter</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">3</span></div><span class="text-secondary ms-2">4 cups rich beef broth</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">4</span></div><span class="text-secondary ms-2">1 French baguette, sliced</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">5</span></div><span class="text-secondary ms-2">1 cup Gruyere cheese, grated</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">6</span></div><span class="text-secondary ms-2">2 cloves garlic, peeled</span></div>
        `,
        instructions: `
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">1</span></div><div class="ps-2 pt-1"><span class="text-secondary">Melt butter in a large pot and slowly caramelize onions for 30 minutes until dark brown.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">2</span></div><div class="ps-2 pt-1"><span class="text-secondary">Pour in beef broth, simmer for 15 minutes. Season with salt and pepper.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">3</span></div><div class="ps-2 pt-1"><span class="text-secondary">Toast baguette slices and rub them gently with a raw garlic clove.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">4</span></div><div class="ps-2 pt-1"><span class="text-secondary">Ladle soup into oven-safe bowls, place bread on top, cover with Gruyere and broil until bubbly.</span></div></div>
        `
    },
    {
        title: "Mediterranean Grilled Salmon",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=500",
        ingredients: `
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">1</span></div><span class="text-secondary ms-2">2 fresh salmon fillets</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">2</span></div><span class="text-secondary ms-2">1 tbsp olive oil</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">3</span></div><span class="text-secondary ms-2">1 lemon, sliced into rounds</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">4</span></div><span class="text-secondary ms-2">1/4 cup kalamata olives</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">5</span></div><span class="text-secondary ms-2">1/4 cup feta cheese, crumbled</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">6</span></div><span class="text-secondary ms-2">1 tsp dried oregano & dill</span></div>
        `,
        instructions: `
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">1</span></div><div class="ps-2 pt-1"><span class="text-secondary">Rub salmon fillets with olive oil, oregano, dill, salt, and pepper.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">2</span></div><div class="ps-2 pt-1"><span class="text-secondary">Heat grill pan and sear salmon skin-side down for 4-5 minutes.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">3</span></div><div class="ps-2 pt-1"><span class="text-secondary">Flip and cook for an additional 3 minutes along with lemon slices.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">4</span></div><div class="ps-2 pt-1"><span class="text-secondary">Plate the salmon, top with olives, fresh feta cheese, and grilled lemon juice.</span></div></div>
        `
    },
    {
        title: "Zesty Guacamole Dip",
        image: "https://shwetainthekitchen.com/wp-content/uploads/2025/02/spicy-guacamole.jpg",
        ingredients: `
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">1</span></div><span class="text-secondary ms-2">3 ripe avocados</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">2</span></div><span class="text-secondary ms-2">1 lime, juiced</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">3</span></div><span class="text-secondary ms-2">1/2 cup Roma tomato, diced</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">4</span></div><span class="text-secondary ms-2">1/4 cup red onion, finely chopped</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">5</span></div><span class="text-secondary ms-2">1/4 cup fresh cilantro, chopped</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">6</span></div><span class="text-secondary ms-2">1 jalapeño, seeded and minced</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">7</span></div><span class="text-secondary ms-2">1/2 tsp ground cumin & salt</span></div>
        `,
        instructions: `
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">1</span></div><div class="ps-2 pt-1"><span class="text-secondary">Slice avocados, remove pits, and scoop the flesh into a medium bowl.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">2</span></div><div class="ps-2 pt-1"><span class="text-secondary">Mash the avocados gently with a fork, keeping it slightly chunky.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">3</span></div><div class="ps-2 pt-1"><span class="text-secondary">Add lime juice, diced tomatoes, onion, jalapeño, and cilantro immediately.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">4</span></div><div class="ps-2 pt-1"><span class="text-secondary">Sprinkle salt and cumin, stir together thoroughly and serve fresh with tortilla chips.</span></div></div>
        `
    },
    {
        title: "Molten Chocolate Lava Cake",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=500",
        ingredients: `
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">1</span></div><span class="text-secondary ms-2">100g high-quality dark chocolate</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">2</span></div><span class="text-secondary ms-2">1/2 cup unsalted butter</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">3</span></div><span class="text-secondary ms-2">2 whole eggs & 2 egg yolks</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">4</span></div><span class="text-secondary ms-2">1/4 cup white sugar</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">5</span></div><span class="text-secondary ms-2">2 tbsp all-purpose flour</span></div>
            <div class="d-flex pt-3"><div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:25px; height:25px; background:linear-gradient(135deg,#FF5D00,#FE4525); min-width:25px;"><span class="fw-bold small">6</span></div><span class="text-secondary ms-2">Pinch of salt & powdered sugar</span></div>
        `,
        instructions: `
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">1</span></div><div class="ps-2 pt-1"><span class="text-secondary">Preheat oven to 200°C (400°F). Butter 2 ramekins and dust inside with cocoa powder.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">2</span></div><div class="ps-2 pt-1"><span class="text-secondary">Melt dark chocolate and butter together in a heatproof bowl until fully smooth.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">3</span></div><div class="ps-2 pt-1"><span class="text-secondary">Whisk eggs, egg yolks, sugar, and salt in a separate bowl until thick and pale.</span></div></div>
            <div class="d-flex mb-3"><div class="rounded-3 text-white d-flex align-items-center justify-content-center" style="width:40px; height:40px; background:linear-gradient(135deg,#FF6900,#FF6900); min-width:40px;"><span class="fw-bold">4</span></div><div class="ps-2 pt-1"><span class="text-secondary">Fold chocolate mixture and flour into eggs. Divide into ramekins, bake for 12 minutes (centers should be soft).</span></div></div>
        `
    }
];

let currentRecipeIndex = 0;

const recipeImg = document.getElementById('recipe-img');
const recipeTitle = document.getElementById('recipe-title');
const ingredientsContainer = document.getElementById('home-tab-pane');
const instructionsContainer = document.getElementById('profile-tab-pane');
const alertContainer = document.getElementById('alert-container');
const nextBtn = document.getElementById('next-recipe-btn');

nextBtn.addEventListener('click', function () {
    const nextRecipe = recipes[currentRecipeIndex];

    recipeImg.src = nextRecipe.image;
    recipeTitle.innerText = nextRecipe.title;
    ingredientsContainer.innerHTML = nextRecipe.ingredients;
    instructionsContainer.innerHTML = nextRecipe.instructions;

    if (nextRecipe.showAlert) {
  alertContainer.innerHTML = `
    <div class="alert alert-danger d-flex align-items-center mt-3" role="alert" style="color: #842029; background-color: #f8d7da; border-color: #f5c2c7; border-left: darkred 4px solid !important; border-radius: 8px !important;">
        <div>
            <strong><i class="fa-solid fa-triangle-exclamation"></i> Extended Preparation Time</strong><br>
            <small>This recipe requires more than 45 minutes to prepare. Plan accordingly!</small>
        </div>
    </div>
`;
    } else {
        alertContainer.innerHTML = '';
    }

    currentRecipeIndex = (currentRecipeIndex + 1) % recipes.length;
});