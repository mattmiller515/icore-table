# Patient Table

## Local Dev

```
$ npm i
$ npm run dev
```

## Run Production Build

```
$ npm run build
$ npm run start
```

## Architecture

The main app is broken up into 2 main structures, the app and components. The app holds the specific page layouts and handles navigation.

The components is broken down further into core and widgets. Core components are small reusable components that are used throughout the widgets and app. They are the core building blocks of the UI. Widgets are more complex components. They are fully reusable complex components that make API calls and orchestrate relationships between other subcomponents. These widgets are able to be placed anywhere in the app and work in a "plug and play" fashion.

## TODO

If I had to expand on the implementation, and depending on requirements, I would like to do the following.

- Create the ability for every individual user to have a unique avatar color. This would make that column more readable.

- If this was hooked up to a real API, in order to make the page more responsive you could preload the next/previous pages so that the user didn't have to wait to move to the next page.
