import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("Sentiment and Word Guessing App", () => {
  it("should analyze sentiment for a sentence", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: "https://mrbenzealaiapp.streamlit.app" });

    // Handle Streamlit sleep state if app was inactive
    const wakeUpButton = await testdriver.find("Yes, get this app back up! button", { timeout: 5000 });
    if (wakeUpButton.found()) {
      await wakeUpButton.click();
    }

    // Wait for the application heading
    const appTitle = await testdriver.find("SENTIMENT AND WORD GUESSING APP heading", { timeout: 60000 });
    expect(appTitle.found()).toBeTruthy();

    // Ensure the Sentiment tab is selected
    const sentimentTab = await testdriver.find("Sentiment tab");
    await sentimentTab.click();

    // Click Check sentiment with the default sentence
    const checkButton = await testdriver.find("Check sentiment button");
    await checkButton.click();

    // Verify sentiment classification result is visible
    const result = await testdriver.assert("a sentiment prediction showing POSITIVE with a confidence score is displayed");
    expect(result).toBeTruthy();
  });

  it("should predict missing word in the Missing word tab", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: "https://mrbenzealaiapp.streamlit.app" });

    // Handle Streamlit sleep state if app was inactive
    const wakeUpButton = await testdriver.find("Yes, get this app back up! button", { timeout: 5000 });
    if (wakeUpButton.found()) {
      await wakeUpButton.click();
    }

    // Switch to Missing word tab
    const missingWordTab = await testdriver.find("Missing word tab", { timeout: 60000 });
    await missingWordTab.click();

    // Click Guess the word with the default masked sentence
    const guessButton = await testdriver.find("Guess the word button");
    await guessButton.click();

    // Verify predictions are displayed
    const result = await testdriver.assert("the top 5 guesses for the missing word are displayed with progress bars");
    expect(result).toBeTruthy();
  });
});
