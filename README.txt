Nethusha Ravisuthan
Portfolio • Private Vercel preview

This optional local launcher contains the seven-page portfolio and its assets.
It uses your own Vercel account. Keep this file bundle private.

1. Install Node.js LTS from https://nodejs.org/ if necessary. Unzip this folder
   and open a terminal in the folder containing preview.mjs.
2. Run the following command and follow Vercel’s sign-in prompts.

   npx vercel@latest login

3. Run the preview launcher.

   node preview.mjs

4. If asked, select your personal account, create a new project named
   nethusha-portfolio and use the current directory. Keep the Other preset.
   Do not connect an existing company project or a Git repository.
5. Before typing preview, open the new project at https://vercel.com/dashboard
   and check Settings → Deployment Protection. Enable Vercel Authentication
   with Standard Protection or All Deployments. Check the project has no
   extra members, protection exceptions or public sharing links.
6. Return to the terminal and type preview. The launcher checks access settings,
   requests a Preview build and checks signed-out access to three URLs.
   Open the printed URL while signed into Vercel.

If a check fails before deployment, correct the setting and run node preview.mjs
again. If access could not be verified after deployment, check the project
settings before using the link. Avoid promoting a preview or sharing a bypass
link. Standard Protection does not protect production domains.

The build only writes the portfolio files for a Preview environment. Leave
Vercel’s system environment variables enabled. The launcher contains no API
keys. The website uses FormSubmit for the three existing enquiry forms.
If FormSubmit asks for confirmation of the new address, confirm the message
at nethushar@arcacad.org before relying on form delivery.

Documentation
https://vercel.com/docs/deployment-protection
https://vercel.com/docs/cli/deploy
