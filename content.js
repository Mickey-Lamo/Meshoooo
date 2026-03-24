console.log('Meesho Autofiller Content Script Loaded');

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'autofill') {
    console.log('Autofill command received:', request.data);
    startAutofill(request.data);
    sendResponse({ status: 'started' });
  }
  return true;
});

async function startAutofill(userData) {
  console.log('Starting Meesho Autofill Sequence...');

  // Helper to set value and trigger React events
  const setReactValue = (element, value) => {
    if (!element) return false;
    
    // Set value directly
    element.value = value;
    
    // Trigger React-friendly events
    const inputEvent = new Event('input', { bubbles: true });
    element.dispatchEvent(inputEvent);
    
    const changeEvent = new Event('change', { bubbles: true });
    element.dispatchEvent(changeEvent);
    
    // Some React versions need this
    const tracker = element._valueTracker;
    if (tracker) {
      tracker.setValue(value);
    }
    
    return true;
  };

  // Helper to find input by placeholder, label, or name
  const findInput = (searchTerms) => {
    for (const term of searchTerms) {
      // Try by placeholder
      let el = document.querySelector(`input[placeholder*="${term}" i], textarea[placeholder*="${term}" i]`);
      if (el) {
        console.log(`Found field by placeholder: ${term}`);
        return el;
      }
      
      // Try by name
      el = document.querySelector(`input[name*="${term}" i], textarea[name*="${term}" i]`);
      if (el) {
        console.log(`Found field by name: ${term}`);
        return el;
      }

      // Try by finding label text
      const labels = Array.from(document.querySelectorAll('label'));
      const targetLabel = labels.find(l => l.textContent.toLowerCase().includes(term.toLowerCase()));
      if (targetLabel) {
        // Look for input inside label or next to it
        el = targetLabel.querySelector('input, textarea') || 
             targetLabel.parentElement.querySelector('input, textarea') ||
             document.getElementById(targetLabel.getAttribute('for'));
        if (el) {
          console.log(`Found field by label text: ${term}`);
          return el;
        }
      }
    }
    console.warn(`Could not find field for terms: ${searchTerms.join(', ')}`);
    return null;
  };

  // 1. Fill Basic User Fields
  const fieldsToFill = [
    { terms: ['Product Name', 'Title'], value: userData.productName },
    { terms: ['Description'], value: userData.description },
    { terms: ['Net Weight', 'Weight'], value: userData.netWeight },
    { terms: ['Style Code', 'SKU'], value: userData.styleCode },
  ];

  fieldsToFill.forEach(field => {
    const el = findInput(field.terms);
    if (el) setReactValue(el, field.value);
  });

  // Small delay for dynamic fields
  await new Promise(r => setTimeout(r, 500));

  // 2. Fill Default Fields
  const defaults = [
    { terms: ['HSN'], value: '7117' },
    { terms: ['GST'], value: '3%' },
    { terms: ['Net Quantity'], value: '1' },
    { terms: ['Included Components'], value: '1 Necklace + 1 Pair Earrings' },
  ];

  defaults.forEach(field => {
    const el = findInput(field.terms);
    if (el) setReactValue(el, field.value);
  });

  // 3. Handle Dropdowns (Base Metal, Plating, Occasion, Size)
  // Dropdowns in React are often custom divs, not real select tags.
  // We'll try to find them by text and click.
  
  const handleDropdown = async (labelTerm, valueToSelect) => {
    console.log(`Attempting to select "${valueToSelect}" for "${labelTerm}"`);
    const labels = Array.from(document.querySelectorAll('label, span, div'));
    const target = labels.find(l => l.textContent.trim().toLowerCase() === labelTerm.toLowerCase());
    
    if (target) {
      const container = target.parentElement;
      const dropdownTrigger = container.querySelector('[role="button"], input, .select-trigger');
      if (dropdownTrigger) {
        dropdownTrigger.click();
        await new Promise(r => setTimeout(r, 300));
        
        // Look for the option in the newly opened menu
        const options = Array.from(document.querySelectorAll('div, span, li'));
        const option = options.find(o => o.textContent.trim().toLowerCase() === valueToSelect.toLowerCase());
        if (option) {
          option.click();
          console.log(`Selected ${valueToSelect} successfully`);
        }
      }
    }
  };

  // Default Dropdown Selections
  await handleDropdown('Base Metal', 'Terracotta');
  await handleDropdown('Plating', 'No Plating');
  await handleDropdown('Size', 'Free Size');
  
  // Occasion is often multi-select
  const handleMultiSelect = async (labelTerm, values) => {
    const labels = Array.from(document.querySelectorAll('label, span'));
    const target = labels.find(l => l.textContent.trim().toLowerCase() === labelTerm.toLowerCase());
    if (target) {
      const container = target.parentElement;
      values.forEach(val => {
        const checkbox = Array.from(container.querySelectorAll('label, span')).find(c => c.textContent.includes(val));
        if (checkbox) checkbox.click();
      });
    }
  };

  await handleMultiSelect('Occasion', ['Festive', 'Party', 'Casual']);

  console.log('Autofill Sequence Completed!');
}
