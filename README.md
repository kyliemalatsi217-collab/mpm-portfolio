# Paul Malatsi — portfolio site

## How to open and run this React project

The only requirement is having Node.js & npm installed — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

Follow these steps:

```sh
# Step 1: Open the project folder in your terminal or code editor (such as VS Code)
cd <YOUR_PROJECT_NAME>

# Step 2: Install the necessary dependencies
npm i

# Step 3: Start the development server with auto-reloading and an instant preview
npm run dev
```

Once the server starts, open the local URL shown in your terminal (typically `http://localhost:5173`) in your browser to view the React app.

### Other ways to edit the code

* **Use your preferred IDE:** Open the project folder in your editor (such as VS Code), edit the files in `src/`, and save to see live updates in the dev server.
* **Edit a file directly in GitHub:**
  * Navigate to the desired file(s).
  * Click the **Edit** button (pencil icon) at the top right of the file view.
  * Make your changes and commit them to the repository.
* **Use GitHub Codespaces:**
  * Navigate to the main page of your repository.
  * Click on the **Code** button (green button) near the top right.
  * Select the **Codespaces** tab.
  * Click on **New codespace** to launch a Codespace environment.
  * Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

* Vite
* TypeScript
* React
* shadcn-ui
* Tailwind CSS

## How can I build and deploy this project?

Run the production build command to generate the static files in `dist/`:

```sh
npm run build
```

You can preview the production build locally with `npm run preview`, or deploy the `dist/` output to a hosting provider of your choice (such as Vercel, Netlify, or GitHub Pages) and configure your custom domain in your hosting provider's domain settings.