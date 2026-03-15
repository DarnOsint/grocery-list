const CATEGORIES = {
    Produce: {
        icon: '🥬',
        keywords: [
            'apple', 'banana', 'orange', 'grape', 'strawberry', 'blueberry', 'raspberry',
            'lemon', 'lime', 'avocado', 'tomato', 'potato', 'onion', 'garlic', 'ginger',
            'carrot', 'celery', 'broccoli', 'cauliflower', 'spinach', 'lettuce', 'kale',
            'cucumber', 'pepper', 'jalapeño', 'mushroom', 'corn', 'zucchini', 'squash',
            'sweet potato', 'asparagus', 'green bean', 'pea', 'cabbage', 'radish',
            'beet', 'eggplant', 'artichoke', 'leek', 'shallot', 'scallion', 'cilantro',
            'parsley', 'basil', 'mint', 'dill', 'rosemary', 'thyme', 'sage',
            'watermelon', 'cantaloupe', 'honeydew', 'pineapple', 'mango', 'papaya',
            'peach', 'pear', 'plum', 'cherry', 'kiwi', 'coconut', 'fig',
            'pomegranate', 'cranberry', 'fruit', 'vegetable', 'salad', 'herb',
            'arugula', 'chard', 'turnip', 'parsnip', 'fennel', 'okra', 'sprout'
        ]
    },
    Dairy: {
        icon: '🧀',
        keywords: [
            'milk', 'cheese', 'yogurt', 'butter', 'cream', 'sour cream', 'cream cheese',
            'cottage cheese', 'mozzarella', 'cheddar', 'parmesan', 'swiss', 'brie',
            'gouda', 'feta', 'ricotta', 'whipped cream', 'half and half', 'egg',
            'eggs', 'margarine', 'ghee', 'kefir', 'buttermilk', 'whey',
            'provolone', 'colby', 'monterey jack', 'string cheese', 'goat cheese'
        ]
    },
    Meat: {
        icon: '🥩',
        keywords: [
            'chicken', 'beef', 'pork', 'turkey', 'lamb', 'steak', 'ground beef',
            'ground turkey', 'ground pork', 'bacon', 'sausage', 'ham', 'salami',
            'pepperoni', 'hot dog', 'brat', 'ribs', 'roast', 'tenderloin',
            'fish', 'salmon', 'tuna', 'shrimp', 'crab', 'lobster', 'scallop',
            'tilapia', 'cod', 'halibut', 'mahi', 'trout', 'catfish', 'anchovy',
            'sardine', 'clam', 'mussel', 'oyster', 'calamari', 'squid',
            'deli meat', 'prosciutto', 'jerky', 'bison', 'venison', 'duck',
            'wing', 'thigh', 'breast', 'drumstick', 'chop', 'filet'
        ]
    },
    Bakery: {
        icon: '🍞',
        keywords: [
            'bread', 'bagel', 'muffin', 'croissant', 'roll', 'bun', 'tortilla',
            'pita', 'naan', 'baguette', 'sourdough', 'rye', 'wheat bread',
            'white bread', 'english muffin', 'cracker', 'cake', 'pie', 'cookie',
            'brownie', 'donut', 'doughnut', 'pastry', 'danish', 'scone',
            'flatbread', 'cornbread', 'biscuit', 'waffle', 'pancake mix'
        ]
    },
    Pantry: {
        icon: '🫙',
        keywords: [
            'rice', 'pasta', 'noodle', 'spaghetti', 'penne', 'macaroni', 'flour',
            'sugar', 'salt', 'pepper', 'oil', 'olive oil', 'vegetable oil',
            'vinegar', 'soy sauce', 'hot sauce', 'ketchup', 'mustard', 'mayo',
            'mayonnaise', 'relish', 'salsa', 'dressing', 'marinade', 'spice',
            'cinnamon', 'cumin', 'paprika', 'oregano', 'chili powder', 'turmeric',
            'nutmeg', 'vanilla', 'baking soda', 'baking powder', 'yeast',
            'cornstarch', 'cocoa', 'chocolate', 'chip', 'nut', 'almond',
            'walnut', 'pecan', 'peanut', 'cashew', 'pistachio', 'seed',
            'sunflower', 'sesame', 'flax', 'chia', 'oat', 'oatmeal', 'cereal',
            'granola', 'honey', 'syrup', 'jam', 'jelly', 'peanut butter',
            'canned', 'bean', 'lentil', 'chickpea', 'soup', 'broth', 'stock',
            'tomato sauce', 'tomato paste', 'coconut milk', 'taco', 'seasoning',
            'raisin', 'dried fruit', 'crouton', 'breadcrumb', 'panko'
        ]
    },
    Frozen: {
        icon: '🧊',
        keywords: [
            'frozen', 'ice cream', 'popsicle', 'frozen pizza', 'frozen dinner',
            'frozen vegetable', 'frozen fruit', 'frozen meal', 'tv dinner',
            'ice', 'sorbet', 'gelato', 'frozen waffle', 'frozen fries',
            'frozen chicken', 'frozen fish', 'frozen shrimp', 'frozen burger',
            'freeze', 'popsicle', 'frozen yogurt', 'frozen pie'
        ]
    },
    Beverages: {
        icon: '🥤',
        keywords: [
            'water', 'juice', 'soda', 'pop', 'cola', 'coffee', 'tea', 'beer',
            'wine', 'liquor', 'vodka', 'whiskey', 'rum', 'gin', 'tequila',
            'champagne', 'sparkling', 'seltzer', 'lemonade', 'iced tea',
            'energy drink', 'sports drink', 'gatorade', 'kombucha', 'smoothie',
            'almond milk', 'oat milk', 'soy milk', 'coconut water',
            'drink', 'beverage', 'cider', 'milkshake', 'cocoa mix',
            'creamer', 'espresso', 'matcha', 'chai'
        ]
    }
};

const STORAGE_KEY = 'grocery-list-items';

let items = [];

// DOM Elements
const addForm = document.getElementById('addForm');
const itemInput = document.getElementById('itemInput');
const qtyInput = document.getElementById('qtyInput');
const categoriesContainer = document.getElementById('categories');
const emptyState = document.getElementById('emptyState');
const totalCount = document.getElementById('totalCount');
const checkedCount = document.getElementById('checkedCount');
const clearCheckedBtn = document.getElementById('clearCheckedBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const shareBtn = document.getElementById('shareBtn');
const toast = document.getElementById('toast');

// Initialize
function init() {
    loadItems();
    render();

    addForm.addEventListener('submit', handleAdd);
    clearCheckedBtn.addEventListener('click', handleClearChecked);
    clearAllBtn.addEventListener('click', handleClearAll);
    shareBtn.addEventListener('click', handleShare);
}

// Categorize an item
function categorize(name) {
    const lower = name.toLowerCase();
    for (const [category, data] of Object.entries(CATEGORIES)) {
        for (const keyword of data.keywords) {
            if (lower.includes(keyword) || keyword.includes(lower)) {
                return category;
            }
        }
    }
    return 'Other';
}

// Add item
function handleAdd(e) {
    e.preventDefault();
    const name = itemInput.value.trim();
    const qty = parseInt(qtyInput.value) || 1;

    if (!name) return;

    const item = {
        id: Date.now() + Math.random(),
        name,
        qty,
        category: categorize(name),
        checked: false
    };

    items.push(item);
    saveItems();
    render();

    itemInput.value = '';
    qtyInput.value = '1';
    itemInput.focus();
}

// Toggle checked
function toggleItem(id) {
    const item = items.find(i => i.id === id);
    if (item) {
        item.checked = !item.checked;
        saveItems();
        render();
    }
}

// Delete item
function deleteItem(id) {
    items = items.filter(i => i.id !== id);
    saveItems();
    render();
}

// Clear checked
function handleClearChecked() {
    const checkedItems = items.filter(i => i.checked);
    if (checkedItems.length === 0) {
        showToast('No checked items to clear');
        return;
    }
    items = items.filter(i => !i.checked);
    saveItems();
    render();
    showToast(`Cleared ${checkedItems.length} item${checkedItems.length > 1 ? 's' : ''}`);
}

// Clear all
function handleClearAll() {
    if (items.length === 0) {
        showToast('List is already empty');
        return;
    }
    if (confirm('Clear all items from your grocery list?')) {
        items = [];
        saveItems();
        render();
        showToast('List cleared');
    }
}

// Share list
function handleShare() {
    if (items.length === 0) {
        showToast('Nothing to share — list is empty');
        return;
    }

    const grouped = groupByCategory();
    let text = '🛒 Grocery List\n';
    text += '═══════════════\n\n';

    for (const [category, catItems] of Object.entries(grouped)) {
        const icon = CATEGORIES[category]?.icon || '📦';
        text += `${icon} ${category}\n`;
        catItems.forEach(item => {
            const check = item.checked ? '✅' : '⬜';
            text += `  ${check} ${item.name} (x${item.qty})\n`;
        });
        text += '\n';
    }

    const total = items.length;
    const checked = items.filter(i => i.checked).length;
    text += `───────────────\n`;
    text += `Total: ${total} items | Checked: ${checked}`;

    navigator.clipboard.writeText(text).then(() => {
        showToast('List copied to clipboard!');
    }).catch(() => {
        showToast('Could not copy to clipboard');
    });
}

// Group items by category
function groupByCategory() {
    const groups = {};
    const categoryOrder = [...Object.keys(CATEGORIES), 'Other'];

    for (const cat of categoryOrder) {
        const catItems = items.filter(i => i.category === cat);
        if (catItems.length > 0) {
            groups[cat] = catItems;
        }
    }

    return groups;
}

// Render
function render() {
    const total = items.length;
    const checked = items.filter(i => i.checked).length;

    totalCount.textContent = `${total} item${total !== 1 ? 's' : ''}`;
    checkedCount.textContent = `${checked} checked`;

    if (total === 0) {
        categoriesContainer.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';

    const grouped = groupByCategory();
    let html = '';

    for (const [category, catItems] of Object.entries(grouped)) {
        const icon = CATEGORIES[category]?.icon || '📦';
        html += `
            <div class="category">
                <div class="category-header">
                    <span class="category-icon">${icon}</span>
                    <span>${category}</span>
                    <span class="category-count">${catItems.length}</span>
                </div>
                <ul class="category-items">
                    ${catItems.map(item => `
                        <li class="grocery-item ${item.checked ? 'checked' : ''}" data-id="${item.id}">
                            <div class="item-checkbox ${item.checked ? 'checked' : ''}" onclick="toggleItem(${item.id})"></div>
                            <span class="item-name">${escapeHtml(item.name)}</span>
                            <span class="item-qty">x${item.qty}</span>
                            <button class="item-delete" onclick="deleteItem(${item.id})" title="Remove">✕</button>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    }

    categoriesContainer.innerHTML = html;
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Storage
function saveItems() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function loadItems() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        items = data ? JSON.parse(data) : [];
    } catch {
        items = [];
    }
}

// Toast notification
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Start
init();
