document.addEventListener("DOMContentLoaded", () => {
  // HTML elements
  const searchInput = document.getElementById("problemSearch");
  const problemItems = document.querySelectorAll(".problem-item");
  const problemTitle = document.getElementById("problemTitle");
  const problemDescription = document.getElementById("problemDescription");
  const languageSelect = document.getElementById("languageSelect");
  const codeEditor = document.getElementById("codeEditor");
  const runButton = document.getElementById("runButton");
  const resetButton = document.getElementById("resetButton");
  const output = document.getElementById("output");

  let selectedProblem = null;
  let startingCode = "";

  // Starter code for each language
  const starterCode = {
    python: `# Write your Python solution here
def solution():
    pass`,

    java: `class Solution {
    public void solution() {
        // Write your Java solution here
    }
}`,

    cpp: `#include <iostream>
using namespace std;

int main() {
    // Write your C++ solution here
    return 0;
}`,

    c: `#include <stdio.h>

int main() {
    // Write your C solution here
    return 0;
}`,

    javascript: `function solution() {
    // Write your JavaScript solution here
}`
  };

  // Show a message in the output area
  function showOutput(message) {
    if (output) {
      output.textContent = message;
    }
  }

  // Get starter code for the selected language
  function getStarterCode() {
    if (!languageSelect) {
      return starterCode.python;
    }

    return starterCode[languageSelect.value] || "";
  }

  // Search problems by name
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const searchText = searchInput.value.trim().toLowerCase();

      problemItems.forEach((item) => {
        const problemName = item.textContent.toLowerCase();
        item.hidden = !problemName.includes(searchText);
      });
    });
  }

  // Select a problem
  problemItems.forEach((item) => {
    item.addEventListener("click", () => {
      selectedProblem = item;

      // Remove selected state from other problems
      problemItems.forEach((problem) => {
        problem.classList.remove("selected");
        problem.setAttribute("aria-pressed", "false");
      });

      // Mark current problem as selected
      item.classList.add("selected");
      item.setAttribute("aria-pressed", "true");

      // Update problem title
      if (problemTitle) {
        problemTitle.textContent =
          item.dataset.title || item.textContent.trim();
      }

      // Update problem description
      if (problemDescription) {
        problemDescription.textContent =
          item.dataset.description || "Solve the selected problem.";
      }

      // Load problem-specific starter code if provided
      if (codeEditor) {
        startingCode = item.dataset.code || getStarterCode();
        codeEditor.value = startingCode;
      }

      showOutput("Problem selected. Write your solution and click Run.");
    });
  });

  // Change language and update the editor
  if (languageSelect) {
    languageSelect.addEventListener("change", () => {
      if (codeEditor) {
        startingCode = getStarterCode();
        codeEditor.value = startingCode;
      }

      showOutput(
        `Language changed to ${languageSelect.options[
          languageSelect.selectedIndex
        ].text}.`
      );
    });
  }

  // Run button
  if (runButton) {
    runButton.addEventListener("click", () => {
      if (!codeEditor) {
        showOutput("Code editor was not found.");
        return;
      }

      const code = codeEditor.value.trim();

      if (!code) {
        showOutput("Please write your code first.");
        return;
      }

      if (!selectedProblem) {
        showOutput("Please select a problem first.");
        return;
      }

      // This is a front-end demo only.
      // Connect a backend or code-execution API to run actual code.
      showOutput(
        "Demo only: your code has not been executed. " +
        "Connect a code-execution backend to run test cases."
      );
    });
  }

  // Reset editor
  if (resetButton) {
    resetButton.addEventListener("click", () => {
      if (!codeEditor) {
        showOutput("Code editor was not found.");
        return;
      }

      codeEditor.value = startingCode || getStarterCode();
      showOutput("Editor reset.");
    });
  }

  // Initialize editor with default starter code
  if (codeEditor) {
    startingCode = getStarterCode();
    codeEditor.value = startingCode;
  }

  // Mark the first problem as selected on page load
  if (problemItems.length > 0) {
    problemItems[0].click();
  }
});