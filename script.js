const prompts = [
  {
    phase: "Exercise 1",
    title: "Weak Prompt Example",
    summary: "Used to show how vague prompts produce weak results.",
    text: `Create a product form for an online store.`,
  },
  {
    phase: "Exercise 1",
    title: "Improved Prompt Example",
    summary:
      "Example structure shown in the manual for improving the weak prompt.",
    text: `Create a product form using React and Tailwind CSS.\n\nInclude the following fields:\n- Product name\n- Price\n- Category\n- Stock quantity\n\nUse a clean responsive layout.\n\nReturn a React functional component only.`,
  },
  {
    phase: "Exercise 3",
    title: "Generate WelcomeBanner",
    summary: "Creates the first Cascade-generated UI component.",
    text: `Create a single React functional component called WelcomeBanner.\n\nRequirements:\n- Use TypeScript\n- Display the text "Welcome to Grocerific"\n- Center the text on the page\n- Use Tailwind CSS styling\n- Use large bold green text\n\nReturn only the component code.`,
  },
  {
    phase: "Exercise 4",
    title: "Refactor ProductCard",
    summary: "Improves ProductCard readability and UI.",
    text: `Refactor the ProductCard component to improve readability and UI.\n\nRequirements:\n- Use Tailwind CSS for styling\n- Display the product image at the top\n- Use a card layout with rounded corners and shadow\n- Format the price clearly\n- Change the button label to "Add to Cart"\n- Keep the component in React with TypeScript\n\nReturn only the improved ProductCard component.`,
  },
  {
    phase: "Exercise 4",
    title: "Fix ProductCard Error",
    summary: "Debugs the broken ProductCard image variable.",
    text: `The React application crashed with this error:\n\nUncaught ReferenceError: img is not defined\n\nHere is the ProductCard component.\n\nPlease identify the cause of the error and fix it.\n\nRequirements:\n- Explain the issue briefly\n- Correct the variable causing the error\n- Do not modify styling\n- Return the corrected ProductCard component`,
  },
  {
    phase: "Exercise 5 Phase 1",
    title: "Generate ProductGrid",
    summary: "Creates ProductGrid from products.ts and ProductCard.",
    text: `Create a React component called ProductGrid.\n\nRequirements:\n- Use TypeScript\n- Import the products array from products.ts\n- Import and use ProductCard\n- Render multiple ProductCard components\n- Use a responsive grid layout with Tailwind CSS\n- Display 3 columns on desktop\n\nReturn only the ProductGrid component code.`,
  },
  {
    phase: "Exercise 5 Phase 1",
    title: "Recovery Prompt - Fix ProductGrid",
    summary: "Used if ProductGrid output is incorrect.",
    text: `Fix the ProductGrid component.\n\nRequirements:\n- Render all products from products.ts\n- Use ProductCard for each item\n- Use a unique key prop\n- Keep the existing layout\n- Do not modify App.tsx\n- Return only the corrected ProductGrid component`,
  },
  {
    phase: "Exercise 5 Phase 2",
    title: "Add cartItems State",
    summary: "Creates shopping cart state in App.tsx.",
    text: `Update App.tsx to add shopping cart state.\n\nRequirements:\n- Use React useState\n- Create a state variable named cartItems\n- Initialize it as an empty array\n- Keep the existing ProductGrid rendering\n- Do not modify other files\n- Return only the updated App.tsx code`,
  },
  {
    phase: "Exercise 5 Phase 2",
    title: "Update ProductCard to Accept onAddToCart",
    summary: "Connects the Add to Cart button to a handler prop.",
    text: `Update ProductCard.tsx.\n\nRequirements:\n- Add a prop named onAddToCart\n- The prop should be a function\n- When the Add to Cart button is clicked, call onAddToCart\n- Keep the existing layout and styling\n- Do not modify other files\n- Return only the updated ProductCard.tsx code`,
  },
  {
    phase: "Exercise 5 Phase 2",
    title: "Update ProductGrid to Pass onAddToCart",
    summary: "Passes click handler into each ProductCard.",
    text: `Update ProductGrid.tsx.\n\nRequirements:\n- Accept a prop named onAddToCart\n- Pass onAddToCart to each ProductCard\n- Keep the current grid layout\n- Do not modify other files\n- Return only the updated ProductGrid.tsx code`,
  },
  {
    phase: "Exercise 5 Phase 2",
    title: "Create addToCart Function",
    summary: "Creates the basic addToCart function.",
    text: `Update App.tsx.\n\nRequirements:\n- Create a function named addToCart\n- The function should accept a product object\n- When called, add the product to cartItems\n- For now, simply append the product to the array\n- Pass addToCart to ProductGrid as onAddToCart\n- Keep the existing title and layout\n- Return only the updated App.tsx code`,
  },
  {
    phase: "Exercise 5 Phase 2",
    title: "Test Add to Cart with console.log",
    summary: "Temporary validation prompt for button behavior.",
    text: `Update App.tsx.\n\nRequirements:\n- Inside addToCart, add console.log(product)\n- Do not change any other logic\n- Return only the updated App.tsx code`,
  },
  {
    phase: "Exercise 5 Phase 2",
    title: "Recovery Prompt - Fix Add to Cart Flow",
    summary: "Repairs the end-to-end click flow.",
    text: `Fix the Add to Cart flow.\n\nRequirements:\n- ProductCard button must call onAddToCart\n- ProductGrid must pass onAddToCart to ProductCard\n- App.tsx must pass addToCart to ProductGrid\n- addToCart must receive the correct product object\n- Do not change layout or styling\n- Return only the corrected files one at a time`,
  },
  {
    phase: "Exercise 5 Phase 3",
    title: "Add searchTerm State",
    summary: "Creates search state in App.tsx.",
    text: `Update App.tsx.\n\nRequirements:\n- Add a new React state variable named searchTerm\n- Initialize searchTerm as an empty string\n- Keep the existing page title and ProductGrid rendering\n- Do not modify other files\n- Return only the updated App.tsx code`,
  },
  {
    phase: "Exercise 5 Phase 3",
    title: "Add Search Input to App.tsx",
    summary: "Adds the visible search field to the page.",
    text: `Update App.tsx.\n\nRequirements:\n- Add a search input field above the ProductGrid\n- Bind the input value to searchTerm\n- Update searchTerm on user input\n- Add a placeholder: "Search products..."\n- Use Tailwind CSS for basic styling\n- Keep the existing page title\n- Do not modify other files\n- Return only the updated App.tsx code`,
  },
  {
    phase: "Exercise 5 Phase 3",
    title: "Update ProductGrid to Support Filtering",
    summary: "Filters products by name using searchTerm.",
    text: `Update ProductGrid.tsx.\n\nRequirements:\n- Accept a prop named searchTerm\n- Filter the products array using searchTerm\n- The filter should check if the product name includes the searchTerm\n- Make the filtering case-insensitive\n- Keep the existing ProductCard rendering and grid layout\n- Do not modify other files\n- Return only the updated ProductGrid.tsx code`,
  },
  {
    phase: "Exercise 5 Phase 3",
    title: "Pass searchTerm into ProductGrid",
    summary: "Connects searchTerm from App.tsx to ProductGrid.",
    text: `Update App.tsx.\n\nRequirements:\n- Pass searchTerm as a prop into ProductGrid\n- Keep the existing title and search input\n- Do not modify other files\n- Return only the updated App.tsx code`,
  },
  {
    phase: "Exercise 5 Phase 3",
    title: "Recovery Prompt - Fix Product Search Functionality",
    summary: "Repairs live search if filtering breaks.",
    text: `Fix the product search functionality.\n\nRequirements:\n- App.tsx must store searchTerm using useState\n- ProductGrid must receive searchTerm as a prop\n- ProductGrid must filter products by name\n- Filtering must be case-insensitive\n- Keep the existing layout and ProductCard rendering\n- Do not modify other files\n- Return only the corrected files one at a time`,
  },
  {
    phase: "Exercise 5 Phase 4",
    title: "Replace console.log with real cartItems logic",
    summary:
      "Promotes temporary addToCart test logic into real cart state.",
    text: `Update App.tsx.\n\nRequirements:\n- Replace the current console.log(product) behavior inside addToCart\n- Add a React state variable named cartItems\n- Initialize cartItems as an empty array\n- When addToCart is called, add the selected product into cartItems\n- Keep the existing page title, search input, and ProductGrid\n- Do not modify other files\n- Return only the updated App.tsx code`,
  },
  {
    phase: "Exercise 5 Phase 4",
    title: "Add cartOpen State",
    summary: "Adds boolean drawer state.",
    text: `Update App.tsx.\n\nRequirements:\n- Add a boolean state variable named cartOpen\n- Initialize cartOpen as false\n- Keep the existing title, search input, ProductGrid, and cartItems\n- Do not modify other files\n- Return only the updated App.tsx code`,
  },
  {
    phase: "Exercise 5 Phase 4",
    title: "Add Cart Button to Header",
    summary: "Adds a cart button with count and open action.",
    text: `Update App.tsx.\n\nRequirements:\n- Add a Cart button in the page header\n- Display the number of cart items inside the button\n- When clicked, set cartOpen to true\n- Keep the existing title and search input\n- Use Tailwind CSS for simple button styling\n- Do not modify other files\n- Return only the updated App.tsx code`,
  },
  {
    phase: "Exercise 5 Phase 4",
    title: "Generate CartDrawer Component",
    summary: "Creates the first drawer version.",
    text: `Create a React component called CartDrawer.\n\nRequirements:\n- Use TypeScript\n- Accept props:\n  - isOpen\n  - onClose\n  - cartItems\n- If isOpen is false, return null\n- If isOpen is true, render a right-side drawer\n- The drawer should include:\n  - a heading "Shopping Cart"\n  - a Close button\n  - a simple list of cart item names and prices\n- Use Tailwind CSS for layout\n- Return only the CartDrawer component code`,
  },
  {
    phase: "Exercise 5 Phase 4",
    title: "Connect CartDrawer to App.tsx",
    summary: "Renders and wires CartDrawer inside the app.",
    text: `Update App.tsx.\n\nRequirements:\n- Import CartDrawer\n- Render CartDrawer in App.tsx\n- Pass:\n  - isOpen={cartOpen}\n  - onClose={() => setCartOpen(false)}\n  - cartItems={cartItems}\n- Keep the existing title, search input, ProductGrid, and Cart button\n- Do not modify other files\n- Return only the updated App.tsx code`,
  },
  {
    phase: "Exercise 5 Phase 4",
    title: "Recovery Prompt - Fix CartDrawer Integration",
    summary: "Fixes drawer wiring issues.",
    text: `Fix the CartDrawer integration.\n\nRequirements:\n- App.tsx must store cartItems and cartOpen\n- Cart button must open the drawer\n- CartDrawer must receive isOpen, onClose, and cartItems\n- CartDrawer must show cart item names and prices\n- Close button must hide the drawer\n- Keep the existing title, search input, and ProductGrid\n- Do not modify other files\n- Return only the corrected files one at a time`,
  },
  {
    phase: "Exercise 5 Phase 5",
    title: "Improve addToCart for Quantity Logic",
    summary: "Handles duplicate products by increasing quantity.",
    text: `Update App.tsx.\n\nRequirements:\n\nImprove the addToCart function.\n\nBehavior:\n- If the product already exists in cartItems, increase its quantity by 1\n- If the product does not exist, add it to the cart with quantity: 1\n\nKeep:\n- cartItems state\n- cartOpen state\n- search functionality\n- ProductGrid rendering\n- CartDrawer integration\n\nDo not modify other files.\n\nReturn only the updated App.tsx code.`,
  },
  {
    phase: "Exercise 5 Phase 5",
    title: "Update CartDrawer with Quantity Controls",
    summary: "Adds +, -, and Remove buttons to the drawer.",
    text: `Update CartDrawer.tsx.\n\nRequirements:\n\nEach cart item must display:\n- product name\n- product price\n- quantity\n\nAdd buttons:\n- "+" button to increase quantity\n- "-" button to decrease quantity\n- "Remove" button to delete the item\n\nUse Tailwind CSS for simple layout.\n\nProps required:\n- cartItems\n- onIncrease\n- onDecrease\n- onRemove\n\nDo not modify other files.\n\nReturn only the updated CartDrawer.tsx code.`,
  },
  {
    phase: "Exercise 5 Phase 5",
    title: "Add increaseQuantity / decreaseQuantity / removeItem",
    summary: "Creates the item quantity handlers in App.tsx.",
    text: `Update App.tsx.\n\nRequirements:\n\nAdd functions:\n\nincreaseQuantity(productId)\ndecreaseQuantity(productId)\nremoveItem(productId)\n\nBehavior:\n\nincreaseQuantity:\n- increase quantity by 1\n\ndecreaseQuantity:\n- decrease quantity by 1\n- if quantity becomes 0 remove the item\n\nremoveItem:\n- remove the item completely from cartItems\n\nPass these functions into CartDrawer as props:\n\nonIncrease\nonDecrease\nonRemove\n\nKeep all existing features.\n\nReturn only the updated App.tsx code.`,
  },
  {
    phase: "Exercise 5 Phase 5",
    title: "Calculate Subtotal in CartDrawer",
    summary: "Adds subtotal display at the bottom of the cart drawer.",
    text: `Update CartDrawer.tsx.

Requirements:

Add a subtotal section at the bottom.

Subtotal calculation:
sum of (price * quantity) for all cart items

Display subtotal below the item list.

Use Tailwind CSS for styling.

Do not modify other files.

Return only the updated CartDrawer.tsx code.`,
  },
  {
    phase: "Exercise 5 Phase 5",
    title: "Recovery Prompt - Fix Shopping Cart Logic",
    summary: "Repairs quantity, subtotal, and cart actions.",
    text: `Fix the shopping cart logic.\n\nRequirements:\n\n- cartItems must include quantity\n- addToCart should increase quantity if item already exists\n- CartDrawer must show + and - buttons\n- + increases quantity\n- - decreases quantity\n- Remove deletes the item\n- subtotal must equal price * quantity for all items\n\nKeep existing search, product grid, and cart drawer.\n\nReturn corrected files one at a time.`,
  },
  {
    phase: "Exercise 5 Phase 6",
    title: "Load Cart Data from Local Storage",
    summary: "Loads saved cart data on app startup.",
    text: `Update App.tsx.\n\nRequirements:\n\n• When the app loads, check localStorage for saved cart data.\n• Use the key "grocerific-cart".\n\n• If saved cart data exists:\n  - parse the JSON data\n  - use it as the initial cartItems state\n\n• If no saved cart data exists:\n  - use an empty array as the default state.\n\nKeep the following features unchanged:\n\n• search input\n• ProductGrid\n• Cart button\n• CartDrawer\n• quantity controls\n• remove button\n• subtotal calculation\n\nImportant:\nDo not modify other files.\n\nReturn only the updated App.tsx code.`,
  },
  {
    phase: "Exercise 5 Phase 6",
    title: "Save cartItems to Local Storage",
    summary: "Persists cart updates whenever the cart changes.",
    text: `Update App.tsx.

Requirements:

• Whenever cartItems changes, save the cart data to localStorage.

Use the key:

"grocerific-cart"

The saved value should contain the entire cartItems array.

Keep the following features unchanged:

• search input
• ProductGrid
• Cart button
• CartDrawer
• quantity controls
• remove button
• subtotal calculation

Important:

Do not modify other files.

Return only the updated App.tsx code.`,
  },
  {
    phase: "Exercise 5B",
    title: "Prompt Framework Template for Your Own Feature",
    summary: "A structured starter prompt for the AI Feature Challenge.",
    text: `Context:
The app is the Grocerific React + TypeScript + Tailwind CSS project built in the previous phases. It already includes ProductGrid, ProductCard, search, cart state, CartDrawer, quantity controls, remove item, subtotal calculation, and localStorage persistence.

Task:
Implement this new feature: [describe your feature here]

Constraints:
- Keep existing cart functionality working
- Do not break search, subtotal, quantity controls, or localStorage behavior
- Only modify the files that are necessary
- Use Tailwind CSS for styling
- Keep the UI clean and consistent with the current app

Output:
Return only the updated code for the required file or files.`,
  },
  {
    phase: "Exercise 5B",
    title: "Example Feature Prompt - Clear Cart Button",
    summary: "Example prompt based on the sample feature in the manual.",
    text: `Context:
The app is the Grocerific React + TypeScript + Tailwind CSS project. It already includes a CartDrawer component with cart items, quantity controls, remove item behavior, subtotal calculation, and localStorage persistence.

Task:
Add a Clear Cart button inside the CartDrawer that removes all items from the cart.

Constraints:
- Keep the existing quantity controls, remove item button, and subtotal display
- The Clear Cart button should be visible inside the CartDrawer
- Use Tailwind CSS for styling
- Do not break existing cart functionality
- Only update the necessary files

Output:
Return only the updated code for the required file or files.`,
  },
  {
    phase: "Exercise 5B",
    title: "Prompt Iteration Example for 5B",
    summary:
      "A follow-up improvement prompt if the first feature attempt is incomplete.",
    text: `Improve the previous feature implementation.

Requirements:
- Keep the existing feature goal unchanged
- Fix any broken UI or behavior
- Do not remove existing cart functionality
- Keep the layout clean and consistent
- Return only the corrected code for the necessary file or files.`,
  },
];

const list = document.getElementById("list");
const empty = document.getElementById("empty");
const search = document.getElementById("search");
const phaseFilter = document.getElementById("phaseFilter");
const toast = document.getElementById("toast");

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function showToast(title, message, duration = 2400) {
  toast.innerHTML = `<strong>${escapeHtml(title)}</strong><span>${escapeHtml(message)}</span>`;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(
    () => toast.classList.remove("show"),
    duration,
  );
}

async function copyWithClipboardApi(text) {
  if (
    !navigator.clipboard ||
    typeof navigator.clipboard.writeText !== "function"
  ) {
    throw new Error("Clipboard API unavailable");
  }
  await navigator.clipboard.writeText(text);
  return true;
}

function copyWithExecCommand(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);

  let success = false;
  try {
    success = document.execCommand("copy");
  } catch (error) {
    success = false;
  }

  document.body.removeChild(textarea);
  if (!success) {
    throw new Error("execCommand copy failed");
  }
  return true;
}

function showManualCopy(cardId, text) {
  document
    .querySelectorAll(".manual-copy")
    .forEach((node) => node.classList.remove("active"));
  const box = document.getElementById(`manual-copy-${cardId}`);
  const area = document.getElementById(`manual-text-${cardId}`);
  if (!box || !area) return;
  box.classList.add("active");
  area.value = text;
  area.focus();
  area.select();
  area.setSelectionRange(0, area.value.length);
  showToast(
    "Manual copy ready",
    "Clipboard access is blocked here. Press Cmd + C to copy the selected prompt.",
    4200,
  );
}

async function handleCopy(promptText, renderedIndex, button) {
  const old = button.textContent;
  button.textContent = "Copying...";
  try {
    await copyWithClipboardApi(promptText);
    button.textContent = "Copied";
    showToast("Copied", "Prompt copied to your clipboard.");
  } catch (clipboardError) {
    try {
      copyWithExecCommand(promptText);
      button.textContent = "Copied";
      showToast("Copied", "Prompt copied using browser fallback.");
    } catch (fallbackError) {
      button.textContent = "Manual Copy";
      showManualCopy(renderedIndex, promptText);
    }
  }
  setTimeout(() => {
    button.textContent = old;
  }, 1500);
}

function buildCard(p, i) {
  return `
        <article class="card">
          <div class="card-head">
            <div>
              <span class="phase">${escapeHtml(p.phase)}</span>
              <h2 class="title">${escapeHtml(p.title)}</h2>
              <div class="meta">${escapeHtml(p.summary)}</div>
            </div>
            <div class="btns">
              <button class="copy" data-index="${i}">Copy Prompt</button>
              <button class="secondary toggle" data-toggle="${i}">Show / Hide</button>
            </div>
          </div>
          <div class="body" id="body-${i}">
            <pre id="prompt-${i}">${escapeHtml(p.text)}</pre>
            <div class="manual-copy" id="manual-copy-${i}">
              <p>Automatic copy is blocked in this environment. The full prompt is selected below. Press <strong>Cmd + C</strong>, then paste into Cascade.</p>
              <label class="sr-only" for="manual-text-${i}">Manual copy prompt text</label>
              <textarea id="manual-text-${i}" readonly>${escapeHtml(p.text)}</textarea>
            </div>
          </div>
        </article>
      `;
}

function render() {
  const q = search.value.trim().toLowerCase();
  const filter = phaseFilter.value;
  const filtered = prompts.filter((p) => {
    const hay =
      `${p.phase} ${p.title} ${p.summary} ${p.text}`.toLowerCase();
    const phaseMatch = filter === "all" || p.phase === filter;
    return phaseMatch && (!q || hay.includes(q));
  });

  list.innerHTML = filtered.map((p, i) => buildCard(p, i)).join("");
  empty.style.display = filtered.length ? "none" : "block";

  document.querySelectorAll(".copy").forEach((btn) => {
    btn.onclick = () => {
      const promptText = filtered[Number(btn.dataset.index)].text;
      handleCopy(promptText, Number(btn.dataset.index), btn);
    };
  });

  document.querySelectorAll(".toggle").forEach((btn) => {
    btn.onclick = () => {
      const body = document.getElementById(`body-${btn.dataset.toggle}`);
      body.style.display =
        body.style.display === "none" ? "block" : "none";
    };
  });
}

function runTests() {
  console.assert(
    escapeHtml("<tag>") === "&lt;tag&gt;",
    "escapeHtml should escape angle brackets",
  );
  console.assert(
    escapeHtml("&") === "&amp;",
    "escapeHtml should escape ampersands",
  );
  const phaseMatches = prompts.filter(
    (p) => p.phase === "Exercise 5 Phase 6",
  ).length;
  console.assert(phaseMatches >= 2, "Expected Phase 6 prompts to exist");
  const addToCartPrompt = prompts.find(
    (p) => p.title === "Create addToCart Function",
  );
  console.assert(
    Boolean(addToCartPrompt),
    "Expected addToCart prompt to exist",
  );
  console.assert(
    addToCartPrompt.text.includes("ProductGrid as onAddToCart"),
    "Expected addToCart prompt text to mention ProductGrid",
  );
}

search.addEventListener("input", render);
phaseFilter.addEventListener("change", render);
runTests();
render();
