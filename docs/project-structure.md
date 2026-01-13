# Project structure

The application source code and assets are organised in the following folders:

```sh
+-- public            # contains static assets which are copied to the root of the application when the app is built
+-- src            	  # the actual application
```

Most of the code lives in the src folder, which looks something like this:

```sh
src
|
+-- app               # application layer containing:
|   |
|   +-- (routes)      # application route
|   +-- page.tsx      # the UI for the page, which brings together one or more features
|	  +-- layout.tsx    # UI shared between multiple pages
|
+-- assets            # assets folder can contain all the static files such as images, fonts, etc.
|
+-- components        # shared components used across the entire application
|
+-- config            # global configurations, exported env variables etc.
|
+-- features          # feature based modules
|
+-- hooks             # shared hooks used across the entire application
|
+-- lib               # reusable libraries preconfigured for the application
|
+-- styles            # shared CSS variables, SCSS mixins and global styles
|
+-- types             # shared types used across the application
|
+-- utils             # shared utility functions
```

To keep the codebase organised, readable - and importantly - easily scalable, most of the code should be kept within the features folder. In order to keep things neatly separated, code related to that feature should be located within the same folder. A feature could contain some or all of the following folders:

```sh
src/features/account
|
+-- api         # exported API request declarations and api hooks related to a specific feature
|
+-- assets      # assets folder can contain all the static files for a specific feature
|
+-- components  # components scoped to a specific feature
|
+-- hooks       # hooks scoped to a specific feature
|
+-- types       # typescript types used within the feature
|
+-- utils       # utility functions for a specific feature
```

Features should be independent from one another and it is not recommended to have features import from other features. Code which is used by multiple features should be moved into a shared folder. For example, if you have one or more features using the same API call then placing them in an shared api folder can help ensure the codebase remains scalable and well-organised.
