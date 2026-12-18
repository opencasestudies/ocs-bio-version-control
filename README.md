# Biomedical Open Case Studies: Making Version Controlled Reproducible Analyses

[![Render website](https://github.com/opencasestudies/ocs-bio-version-control/actions/workflows/render-all.yml/badge.svg)](https://github.com/opencasestudies/ocs-bio-version-control/actions/workflows/render-all.yml)

### [Useful Links](https://opencasestudies.github.io/ocs-bio-version-control/)

-   HTML: <https://www.opencasestudies.org/ocs-bio-version-control/>
-   GitHub:
    <https://github.com/opencasestudies/ocs-bio-version-control>
-   Workshop video: <https://www.youtube.com/watch?v=LlNLK8FIxko>

### [Disclaimer](https://opencasestudies.github.io/ocs-bio-version-control/)

The purpose of the [Open Case
Studies](https://opencasestudies.github.io) project is **to demonstrate
the use of various data science methods, tools, and software in the
context of messy, real-world data**. A given case study does not cover all 
aspects of the research process, is not claiming to be the most appropriate 
way to analyze a given data set, and should not be used in the context of 
making policy or clinical decisions without external consultation from scientific 
experts or medical care professionals. In addition, due to size constraints, 
datasets used within a case study may be a subset of the original/full dataset.

### [License](https://opencasestudies.github.io/ocs-bio-version-control/)

This work is licensed under the Creative Commons Attribution-NonCommercial 4.0 [(CC BY-NC 4.0)](https://creativecommons.org/licenses/by-nc/4.0/deed.en) United States License unless otherwise noted.

### [Citation](https://opencasestudies.github.io/ocs-bio-version-control/)

To cite this case study:

Teichman, Sarah and Isaac, Kathryn J and Thomas, Oshane and Hoffman, Ava and Wright, Carrie. (2026). [https://github.com/opencasestudies/ocs-bio-version-control/](https://github.com/opencasestudies/ocs-bio-version-control/). Making version-controlled reproducible analyses (Version v1.0.0).

### [Funding](https://opencasestudies.github.io/ocs-bio-version-control/#acknowledgments)

This work is funded through the National Institutes of Health, specifically the National Institute of General Medical Sciences: Grant Number 1R25GM160622.

### [Acknowledgments](https://opencasestudies.github.io/ocs-bio-version-control/#acknowledgments)

We would like to acknowledge [Candace Savonen](https://www.cansavvy.com), [Casey Greene](https://greenelab.com/members/casey-greene.html), [Emma Lathouwers](https://greenelab.com/members/emma-lathouwers.html), [Taylor Reiter](https://taylorreiter.github.io), [Leonardo Collado-Torres](https://lcolladotor.github.io), and ethicist [Jodyn Platt](https://medschool.umich.edu/profile/3774/jodyn-platt) for their expert review of this case study.

We would also like to acknowledge the National Institute of General Medical Sciences for funding this work (1R25GM160622).

Icons are from [iconpacks](https://www.iconpacks.net).

Avatars are from [getavataaars](https://getavataaars.com).

### [Title](https://opencasestudies.github.io/ocs-bio-version-control/)

Making Version Controlled Reproducible Analyses

### [Prerequisites](https://opencasestudies.github.io/ocs-bio-version-control/#prerequisites)

To follow along with this case study, you'll need the following installed:

- R ([install here](https://www.r-project.org))
- RStudio ([install here]https://docs.posit.co/ide/user/download.html)) or Positron ([install here](https://positron.posit.co/download.html)) or another Integrated Development Environment (IDE) compatible with R

It will also be helpful to be have the following skills:

- basic R skills (many introductory courses can be found online, including [this one](https://hutchdatascience.org/Intro_to_R/))
- familiarity with `dplyr` and `ggplot2`, or willingness to learn (these [`dplyr`](https://rstudio.github.io/cheatsheets/data-transformation.pdf) and [`ggplot2`](https://rstudio.github.io/cheatsheets/data-visualization.pdf) cheatsheets may be helpful, as well as the original [open case studies](https://www.opencasestudies.org/search.html))

You do not need to have any previous Git and GitHub knowledge or experience for this case study. 

### [Target Audience](https://opencasestudies.github.io/ocs-bio-version-control/)

The target audience for this case study is scientists and researchers who use R but do not use version control.

### [Motivation](https://opencasestudies.github.io/ocs-bio-version-control/#motivation)

This case study introduces version control in the context of a realistic collaborative scientific project. 
Using a meta-analysis of infant gut microbiome studies as an example, learners work through a preliminary 
data analysis while managing a version-controlled research workflow with Git and GitHub. This case study teaches
what version control is and the role it plays in collaborative and reproducible science, and gives the learner 
practice in creating a version-controlled repository and tracking changes to an analysis using Git and GitHub. 

### [Main Questions](https://opencasestudies.github.io/ocs-bio-version-control/#main-question)

The main questions in this case study are the following:

1. How does the use of version control contribute to transparent and reproducible science?
1. How can Git and GitHub be used to facilitate collaboration on a research project?
1. In this meta-analysis of infant gut microbiome samples, how do the original studies compare in their sampling designs?

### [Learning Objectives](https://opencasestudies.github.io/ocs-bio-version-control/#learning-objectives)

The learning objectives of this case study are the following:

<u>**Data Science Learning Objectives**</u>

1. Describe ways in which version control facilitates reproducible science
1. Explain how version control works by recording differences between versions of a project
1. Follow a workflow to create and make changes to a repository with Git and GitHub
1. Open a pull request to propose changes to a codebase and request review from a collaborator
1. Organize a repository for a project with a README file and folders for data, figures, and results

<u>**Biological/Bioinformatics Objectives:**</u>

1. Identify the value and limitations of combining data from multiple studies in a meta-analysis.
1. Create visualizations to compare sampling designs across a set of studies. 

### [Context](https://opencasestudies.github.io/ocs-bio-version-control/#context) 

A microbiome is a collection of microorganisms that live in a particular environment. One commonly studied microbiome is the human gut microbiome. 
In this case study, we examine several studies that have collected longitudinal gut microbiome samples from infant-mother pairs in order to
understand how the infant gut microbiome develops over time and how it relates to the maternal microbiome. 

A meta-analysis combines data or results from multiple studies investigating a common research question. The scientific
paper that we reference performed a meta-analysis of eight longitudinal gut microbiome studies. In the case study, we ask how comparable
the original studies are in their study design, specifically in terms of their sample sizes and longitudinal sampling designs.

### [Introduction to Git and GitHub](https://opencasestudies.github.io/ocs-bio-version-control/#introduction-to-git-and-github)

We provide an explanation of how reproducibility fits into the scientific process and how version control facilitates reproducible analyses.
We describe Git and GitHub and how they work together. We guide the learner through creating a GitHub account and their first GitHub repository. 
We next walk through installing Git locally and connecting Git and GitHub to each other. The learner makes a local clone of their first GitHub repo, 
and works through the staging, committing, pushing, and pulling process. We then have the learner download a folder of files related to the microbiome
meta-analysis study design comparison, and have them track the folder locally with Git and make a remote version on GitHub. Finally, we discuss
branches and have the learner make a new branch for their analysis. 

### [Scientific Project Organization](https://opencasestudies.github.io/ocs-bio-version-control/#scientific-project-organization)

We include a section on recommendations for scientific project organization. This includes file and folder organization, README documents,
files to track with Git and .gitignore files, and working with large files. 

### [What are the Data?](https://opencasestudies.github.io/ocs-bio-version-control/#what-are-the-data)

In this case study, we will investigate data about samples from [this meta-analysis by Wang et al.](https://doi.org/10.1080/19490976.2021.1911571) of mother and infant gut microbiome studies. Wang et al. identified a set of eight studies that collected mother and infant gut microbiome samples over time and performed metagenomic sequencing. These studies collectively include 1,496 samples. The variables that we will use to answer our questions include:

Variable | Details
-------- | -------
**Study** | Original study the sample comes from 
**SampleID** | ID for sample
**PersonID** | ID for participant the sample came from
**Category** | Either "mother" or "infant"
**Sampling from papers** | Sampling time frame described in paper 
**Sampling, day** | Day after birth that the sample was collected on

### [Limitations](https://opencasestudies.github.io/ocs-bio-version-control/#limitations)

We describe limitations of this data, as well as limitations of version control (including the need to make commits, challenges of version control with large files, and the future evolution of version control software).

### [Ethical Considerations](https://opencasestudies.github.io/ocs-bio-version-control/#ethical-considerations)

We describe several ethical considerations of working with version control, including taking care to not include Personally Identifiable Information (PII) or Protected Health Information (PHI) in online repositories. 

### [Packages used in this case study](https://opencasestudies.github.io/ocs-bio-version-control/#packages-and-setup)

Package    | Use
---------- |-------------
[here](https://here.r-lib.org) | To construct file paths within folders
[readxl](https://readxl.tidyverse.org)     | To read excel files into R
[dplyr](https://dplyr.tidyverse.org)    | To combine and manipulate data tables
[ggplot2](https://ggplot2.tidyverse.org) | To visualize data
[stringr](https://stringr.tidyverse.org) | To manipulate strings


### [Data Import](https://opencasestudies.github.io/ocs-bio-version-control/#data-import)

In this section, we ask the learner to open the file in their repository that loads data, run the file, and answer a question about the dataset. 

### [Data Exploration](https://opencasestudies.github.io/ocs-bio-version-control/#data-exploration)

In this section, we ask the learner to look closer at the loaded data.

### [Data Wrangling](https://opencasestudies.github.io/ocs-bio-version-control/#data-wrangling)

In this section, we ask the learner to open the file in their repository that wrangles data, run the file, and answer a question about the wrangled data.

### [Data Visualization](https://opencasestudies.github.io/ocs-bio-version-control/#data-visualization)

In this section, we guide the learner through creating two plots to compare the designs of the studies included in the meta-analysis. After each update, 
the learner documents changes in the README document, and stages and commits their changes. 

### [Data Analysis](https://opencasestudies.github.io/ocs-bio-version-control/#data-analysis)

In this section, the learner uses the visualizations and a summary table to draw conclusions about similarities and differences in the study designs. They
document their conclusions in their Quarto (file extension: `.qmd`) file and push their updates to the remote repository.

### [Pull Requests](https://opencasestudies.github.io/ocs-bio-version-control/#pull-requests)

In this section, we describe what a pull request is and why it is useful, and prompt the learner to create a pull request with their plots and analysis and a request for code review. 

### [Summary](https://opencasestudies.github.io/ocs-bio-version-control/#summary) 

This section summarizes the case study, gives the learner a chance to drag and drop elements of their version controlled workflow from the case study into the correct order,
emphasizing major steps along the way. This section also includes the main image, reminding the learner of the motivation for using version control instead of emailing project 
files back and forth with collaborators.

### [Troubleshooting Git and GitHub](https://opencasestudies.github.io/ocs-bio-version-control/#troubleshooting-git-and-github)

This section provides guidance for dealing with several potential Git and GitHub challenges, including merge conflicts, removing specific files from version control, mistakenly 
committing large files, etc. It also provides guidance on using AI for troubleshooting Git and GitHub.

### [Continued Learning](https://opencasestudies.github.io/ocs-bio-version-control/#continued-learning)

This section provides suggestions to reinforce version control skills by making other scientific project folders into version-controlled repositories, 
adding additional branches to their analysis from the case study, and adding collaborators to repositories. This section also introduces the concept of forking,
and guides the learner in forking a repository with files for this case study analysis, adding in the plots they made, and opening a pull request from their
fork. 

### [Other notes and resources](https://opencasestudies.github.io/ocs-bio-version-control/#additional-information)

- [Git documentation](https://git-scm.com/): Git's documentation website
- [Install Git](https://github.com/git-guides/install-git): Git installation instructions
- [GitHub](https://github.com/): GitHub website 
  - [GitHub - Sign up](https://github.com/signup): site to create a GitHub account
  - [GitHub - Create new repository](github.com/new): site to create a new GitHub repository 
  - [GitHub - Personal access tokens](https://github.com/settings/tokens): site to create a GitHub token
- [Download GitHub Desktop](https://desktop.github.com/download/): site to download GitHub Desktop 
- [happy git with R](https://happygitwithr.com): online book that covers most relevant topics for using Git and GitHub with R
- [How to Use Git/GitHub with R](https://rfortherestofus.com/2021/02/how-to-use-git-github-with-r): blog post about getting Git and GitHub set up and working with RStudio. This uses the built-in Git graphical user interface (GUI) in RStudio instead of GitHub Desktop
- [`usethis` R package](https://cran.r-project.org/web/packages/usethis/index.html): R package that includes functions to configure Git and GitHub
- [Authenticating Git](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github#authenticating-with-the-command-line): documentation for authenticating a GitHub account from the command line
- [Carpentries](https://carpentries.org):
  - [Install Git](https://carpentries.github.io/workshop-template/install_instructions/): instructions on installing Git (and other types of software)
  - [Set up Git](https://swcarpentry.github.io/git-novice/02-setup.html): instructions on setting up Git
  - [Build on existing branch](https://docs.carpentries.org/resources/curriculum/fetch-existing-branch.html): instructions on how to work from a branch on someone else's fork of a repository 
- [Hands on introduction to Git and GitHub](https://training.arcadiascience.com/workshops/20220920-intro-to-git-and-github/lesson/): another introduction to Git and GitHub, covering some overlapping material and some additional material
- [RStudio Version Control](https://docs.posit.co/ide/user/ide/guide/tools/version-control.html): Posit documentation for using the RStudio Git pane
- [Positron Git Version Control](https://positron.posit.co/git.html): Posit documentation for using the Positron Source Control view
- [Contributing to Galaxy Training Network with GitHub](https://training.galaxyproject.org/training-material/topics/contributing/tutorials/github-contribution/tutorial.html): tutorial on how to contribute to an open source project with GitHub
- [GitHub cheatsheet](https://education.github.com/git-cheat-sheet-education.pdf): cheatsheet with Git commands that can be used in the command line
- [Dangit, Git!?!](https://dangitgit.com/en): brief description of some common Git errors and how to resolve them
- [Git Tutorial: How to Fix 18 Common Mistakes](https://www.creative-tim.com/blog/educational-tech/git-tutorial-fix-common-mistakes/): another collection of common Git errors and their fixes
- [How to Write a Git Commit Message](https://cbea.ms/git-commit/): Advice for writing commit messages
- [Stacked pull requests](https://docs.github.com/en/pull-requests/how-tos/stacked-pull-requests): GitHub documentation about stacked pull requests
- [Git Large File Storage](https://docs.github.com/en/repositories/working-with-files/managing-large-files/configuring-git-large-file-storage): GitHub documentation on Git Large File Storage
- [Git Stash](https://git-scm.com/docs/git-stash): Git documentation on stashing changes 
- [Git Submodules](https://git-scm.com/book/en/v2/Git-Tools-Submodules): Git documentation of submodules
- [Inviting collaborators to a personal repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository): GitHub documentation on adding collaborators to repositories
- [GitHub issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues): GitHub documentation on using issues
- [GitHub permalinks](https://docs.github.com/en/repositories/working-with-files/using-files/getting-permanent-links-to-files): GitHub documentation for making permalinks
- [GitHub template](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository): GitHub documentation on using templates for new repositories
- [GitHub Pages](https://docs.github.com/en/pages): GitHub documentation for using Pages for websites
- [`git-filter-branch`](https://git-scm.com/docs/git-filter-branch): Git documentation on `git-filter-branch` to rewrite history
- [BFG Repo-Cleaner](https://rtyley.github.io/bfg-repo-cleaner/): Tool to remove files from Git history
- [Intro to reproducibility in cancer informatics](https://jhudatascience.org/Reproducibility_in_Cancer_Informatics/): short course on reproducibility for scientific projects, includes Git and GitHub in chapter 4 and provides other resources on reproducibility
- [Advanced reproducibility in cancer informatics](https://jhudatascience.org/Adv_Reproducibility_in_Cancer_Informatics/): short course on more advanced reproducibility for scientific projects, includes GitHub in chapter 3 and provides other resources on reproducibility
- [Ethical Data Handling](https://hutchdatascience.org/Ethical_Data_Handling_for_Cancer_Research/): short course about data handling for clinical data
- [Proactive Data Management and Sharing](https://hutchdatascience.org/Proactive_Data_Management_and_Sharing/): short course about data management and sharing for clinical data
- [Considerations for Data Visualization](https://hutchdatascience.org/DataViz_Considerations/): short course about data visualization
- [Merge vs. Rebase vs. Fast-Forward: Mastering Git Integration Strategies](https://medium.com/@Spritan/merge-vs-rebase-vs-fast-forward-mastering-git-integration-strategies-3ba8e652d93e): article that explains the differences between merging, rebasing, and fast-forwarding, as well as when to use each of them
- [The Unix Shell: Key Points](https://swcarpentry.github.io/shell-novice/key-points.html): resource for command line basics
- [Introduction to R](https://hutchdatascience.org/Intro_to_R/): an online course providing an introduction to R
- [Tidyverse](https://tidyverse.org/): documentation for the `tidyverse` suite of R packages
- [Introduction to the viridis color maps](https://cran.r-project.org/web/packages/viridis/vignettes/intro-to-viridis.html): documentation for the `viridis` color maps for color-deficiency friendly visualizations
- [Markdown Guide](https://www.markdownguide.org/): a guide to the Markdown language 
- [Example GitHub Template from the Lieber Institute](https://github.com/LieberInstitute/template_project): template for a lab-specific GitHub repository organization
- [Scientific Readme Template](https://gist.github.com/danielecook/94272f387d3366070d2546e2eadefe57): template for making a README for a scientific or data analysis project
- ["Bite-sized" Pull Requests](https://yihui.org/en/2018/02/bite-sized-pull-requests/): justification for making focused pull requests
- [`postcards` R package](https://github.com/seankross/postcards): R package for easily making personal websites 
