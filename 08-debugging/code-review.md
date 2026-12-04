## Code Review Exercise

Write your code review here in markdown format.

### Issue 1: Missing Form Input Labels

In the "Request Info" form (starting index.html line 376), the form inputs do not have properly implemented labels. This is an issue for screen reader accessibility. The <span> lines, which currently house the label information should be replaced with <label for = id_name> lines. That way, when the text is clicked on, the cooresponding input box will be selected. For example:

```html
<p class="label-input-group form-element-container">
  <span class="form-label">Name</span>
  <input
    aria-label="name"
    class="form-input-box"
    type="text"
    id="name"
    name="name"
  />
</p>
```

should be changed to:

```html
<div class="label-input-group form-element-container">
  <label for="name" class="form-label">Name</label>
  <input
    aria-label="name"
    class="form-input-box"
    type="text"
    id="name"
    name="name"
  />
</div>
```

### Issue 2: The "Load New Cat Facts" button is broken

When I click on "Load New Cat Facts", it moves the view to the form section of the page and just blanks out any cat facts. This is because it is implemented as an anchor, not a button! I replaced line 372 from:

```html
<a class="reload-cat-facts">Load New Cats Facts</a>
```

to:

```html
<button class="reload-cat-facts">Load New Cats Facts</button>
```

So now the fetchCatFacts js function actually runs. (The function does always select the first 10 facts, but that's a seperate issue)
