# Ajith Kumaran V — Portfolio

A frontend-first React portfolio built with Vite. Production website: https://portfolio-pi-jet-31.vercel.app/

## Run locally

```sh
npm ci
npm run dev
npm run build
```

## Add or update a project

Edit **src/data/projects.js**. Copy an existing object in the exported array and set a unique id, title, category, type, description and tech array. Set liveUrl and sourceUrl to actual project-specific links; use an empty string if there is no public URL. The project card only shows a link when one exists. Categories and filters are generated automatically.

To add a real screenshot, save it under public/projects/ (for example my-project.webp) and set image to '/projects/my-project.webp'. The project card will display the image. Leave image empty for a text-based card.

Put new projects near the beginning of the array to feature them first. No component or styling changes are needed.

## Update contact details, experience and skills

Edit src/data/portfolio.js. The existing résumé PDF is in public/Ajith-Resume.pdf. Keep it updated separately.

## Deployment

The production site is linked from the GitHub repository. When Git integration is configured in Vercel with main as the production branch, pushing to main triggers a production build. Confirm its deployment status before sharing the live page.

Contact forms use the existing FormSubmit integration. Test delivery separately if the recipient changes.
