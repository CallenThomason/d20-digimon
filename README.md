# Digidex Notes

## Fetching in a component
- A fetch goes in `useEffect`, because the effect runs AFTER the initial render
- The function handed to `useEffect` can not be `async`. Put a named `async` function inside it. 
- The result has to go into a useState. useState is what asks for the component rerender

## Images
- Files in `public/` are served from the root. `public/blobmon.png` is `/blobmon.png`
- `next/image` wants the REAL size of the file. CSS classes decide how big it looks

## Props 
- PROPS are the values a component is handed by whoever used it. Short for properties
- A component is a function. Props are its parameter. 
- They arrive as an object, so `props.name`
- Written like HTML attributes. `<DigimonCard name={digimon.name} />` 

## One-way data flow
- Data goes down, parents to child, and only down

## Deconstruction
- `({ name, level }): DigimonCardProps)` pulls named values out of the object
- The braces are a list of names to pull out. 
- The names have to match existing properties exactly

## Composition
- Building a page out of smaller components

## Controlled component
- Controlled component: the input does not keep its own value. The useState does. 
- `value={search}` is what the input shows. `onChange` is how the input knows to update

## Ternary
- `condition ? true result : false result`
- simplified `if else` statement
- A ternary fits inside the JSX markup. A if else statement does not
