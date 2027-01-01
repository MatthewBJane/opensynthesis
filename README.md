# OpenSynthesis

A collection of publicly available meta-analytic datasets, maintained by Matthew B. Jané.

This project is hosted on GitHub Pages using [Hexo](https://hexo.io/docs/) and [Anatolo](https://github.com/Lhcfl/hexo-theme-anatolo).

## Previewing the site locally

If you'd like to preview OpenSynthesis locally:

1. Clone down the project's repository (`git clone https://github.com/MatthewBJane/opensynthesis`)
2. `cd` into the project's directory
3. Run `npm install` to install the necessary dependencies
4. Run `hexo generate` to generate the site
5. Run `hexo server` to start the preview server
6. Visit `localhost:4000/opensynthesis` in your browser to preview the project

If you do not already have Hexo installed, please see their [installation page](https://hexo.io/docs/#Installation).

## Keywords and categories

Each keyword sits under a larger category, listed in `source/_data/categories.yml`. When a dataset uses a new keyword, add it to that file. The build prints a warning for any keyword that is missing, and shows it under "Other" until it is added. The Keywords page, the menus on the Datasets page and the Map page all update from this file.
