Feature: Pet(animal) Searching using API and UI
Scenario:Search pets from API in Google chrome browser.
Given I fetch top 5 pet names from API
When I search each pet name on Google browser
Then I can see results displayed for each pet


