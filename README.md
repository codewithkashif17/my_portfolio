# Portfolio CV

The downloadable `public/my_cv.pdf` is generated from the portfolio data. Update
profile details in `src/constants/profileData.js`, projects in
`src/features/projects/ProjectsData.js`, or skills in
`src/features/skills/SkillsData.js`.

Run `npm run generate:cv` to refresh the PDF manually. `npm run build` refreshes
it automatically before creating the production build. The CV includes the
latest four portfolio projects and all listed skills.