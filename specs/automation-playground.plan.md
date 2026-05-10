# Automation Playground - Comprehensive UI Test Plan

## Application Overview

The Automation Playground (https://play1.automationcamp.ir/) is a multi-page web application designed for practicing and evaluating UI test automation. It provides seven distinct feature pages covering: Wait Conditions, Keyboard Actions, Mouse Actions, Popup Windows, Frames, Forms, Sample Pages (Login/Register/Order Pizza), and Advanced UI Features. Each page contains interactive elements such as buttons, textboxes, checkboxes, radio buttons, dropdowns, sliders, file uploads, iframes, drag-and-drop targets, and dialogs that are ideal targets for automation testing. The application is stateless (no persistent backend) so every test starts from a fresh page load.

## Test Scenarios

### 1. Home Page

**Seed:** `tests/home.spec.ts`

#### 1.1. Home page loads with correct title and heading

**File:** `tests/home/home-page-load.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/
    - expect: Page title is 'The Test Automation Playground'
    - expect: Heading 'The Playground' is visible
    - expect: Sub-heading 'an Application Under Test' is visible
  2. Verify the 'What is Playground?' section is present
    - expect: Section heading 'What is Playground?' is visible
    - expect: Three purpose list items are displayed: 'To test the Automation', 'To learn the Automation', 'To evaluate the Automation'
  3. Verify the 'Available Pages' section shows all 7 feature cards
    - expect: Cards for 'Wait Conditions', 'Keyboard Actions', 'Mouse Actions', 'Popup Windows', 'Frames', 'Forms', 'Sample Pages', and 'Advanced UI Features' are all visible

#### 1.2. Home page navigation links work for all feature pages

**File:** `tests/home/home-navigation.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/
    - expect: Home page loads successfully
  2. Click the 'View Page' link in the 'Wait Conditions' card
    - expect: Browser navigates to expected_conditions.html
    - expect: Page title is 'Wait Conditions'
  3. Navigate back to home, then click the 'View Page' link in the 'Keyboard Actions' card
    - expect: Browser navigates to keyboard_events.html
    - expect: Page title is 'Keyboard Actions'
  4. Navigate back to home, then click the 'View Page' link in the 'Mouse Actions' card
    - expect: Browser navigates to mouse_events.html
    - expect: Page title is 'Mouse Actions'
  5. Navigate back to home, then click the 'View Page' link in the 'Popup Windows' card
    - expect: Browser navigates to multi_window.html
    - expect: Page title is 'Multiple Windows'
  6. Navigate back to home, then click the 'View Page' link in the 'Frames' card
    - expect: Browser navigates to frames.html
    - expect: Page title is 'Frame Interactions'
  7. Navigate back to home, then click the 'View Page' link in the 'Forms' card
    - expect: Browser navigates to forms.html
    - expect: Page title is 'Form Interactions'
  8. Navigate back to home, then click the 'View Page' link in the 'Sample Pages' card
    - expect: Browser navigates to login.html
    - expect: Page title is 'Login'
  9. Navigate back to home, then click the 'View Page' link in the 'Advanced UI Features' card
    - expect: Browser navigates to advanced.html
    - expect: Page title is 'Advanced Topics'

#### 1.3. Home page footer Home button navigates correctly

**File:** `tests/home/home-footer.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/expected_conditions.html
    - expect: Wait Conditions page loads
  2. Click the 'Home' button in the footer navigation bar
    - expect: Browser navigates back to the home page (index.html)
    - expect: Heading 'The Playground' is visible

### 2. Wait Conditions

**Seed:** `tests/wait-conditions.spec.ts`

#### 2.1. Min and Max wait spinners can be configured

**File:** `tests/wait-conditions/wait-config.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/expected_conditions.html
    - expect: Page loads with default Min Wait value of 2 and Max Wait value of 5
  2. Clear the Min. Wait spinbutton and enter the value 1
    - expect: Min. Wait spinbutton shows value 1
  3. Clear the Max. Wait spinbutton and enter the value 3
    - expect: Max. Wait spinbutton shows value 3

#### 2.2. Wait for alert: Show Alert button triggers a JavaScript alert

**File:** `tests/wait-conditions/wait-for-alert.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/expected_conditions.html
    - expect: Page loads successfully
  2. Click the 'Show Alert' button
    - expect: A JavaScript alert dialog appears after a delay within the configured wait range
  3. Accept the alert dialog
    - expect: Alert is dismissed
    - expect: Page returns to normal state without errors

#### 2.3. Wait for prompt: Show Prompt button triggers a JavaScript prompt

**File:** `tests/wait-conditions/wait-for-prompt.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/expected_conditions.html
    - expect: Page loads successfully
  2. Click the 'Show Prompt' button
    - expect: A JavaScript prompt dialog appears after a delay
  3. Type a response in the prompt and click OK
    - expect: Prompt is accepted
    - expect: Page returns to normal state

#### 2.4. Wait for element to be visible: Trigger button reveals hidden button

**File:** `tests/wait-conditions/wait-for-visible.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/expected_conditions.html
    - expect: Page loads successfully
    - expect: The placeholder text 'A clickable button will appear here after Trigger button is clicked.' is visible but no button is present in that section
  2. Click the 'Trigger' button in the 'Wait for element to be visible' section
    - expect: A new clickable button appears in that section after a delay within the configured wait range

#### 2.5. Wait for element to be invisible: Trigger button hides the spinner

**File:** `tests/wait-conditions/wait-for-invisible.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/expected_conditions.html
    - expect: Page loads successfully
    - expect: A 'Loading...' spinner is visible in the 'Wait for element to be Invisible' section
  2. Click the 'Trigger' button in the 'Wait for element to be Invisible' section
    - expect: The 'Loading...' spinner disappears after a delay within the configured wait range

#### 2.6. Wait for element to be enabled: Trigger button enables a disabled button

**File:** `tests/wait-conditions/wait-for-enabled.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/expected_conditions.html
    - expect: Page loads successfully
    - expect: The 'Disabled Button' is visible but is disabled (greyed out)
  2. Click the 'Trigger' button in the 'Wait for element to be enabled' section
    - expect: After a delay, the 'Disabled Button' becomes enabled (active/clickable)
    - expect: The button's class attribute changes to 'btn btn-success'

#### 2.7. Wait for page title to change: Trigger button changes the page title

**File:** `tests/wait-conditions/wait-for-title.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/expected_conditions.html
    - expect: Page title is 'Wait Conditions'
  2. Click the 'Trigger' button in the 'Wait for Page Title to change' section
    - expect: After a delay, the page title changes to 'My New Title!'

#### 2.8. Wait for text/value change: Trigger populates textbox and changes button caption

**File:** `tests/wait-conditions/wait-for-text.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/expected_conditions.html
    - expect: Page loads successfully
    - expect: A textbox with placeholder 'Creator of C' is empty
    - expect: A button with caption 'Loading...' is present in that section
  2. Click the 'Trigger' button in the 'Wait for text/value to have specific values' section
    - expect: After a delay, the textbox is populated with text related to the creator of C
    - expect: The button caption changes from 'Loading...' to a new value

#### 2.9. Wait for frame to be available: Trigger button loads an iframe

**File:** `tests/wait-conditions/wait-for-frame.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/expected_conditions.html
    - expect: Page loads successfully
    - expect: No iframe is visible in the 'Wait for frame to be available' section
  2. Click the 'Trigger' button in the 'Wait for frame to be available and then switch to it' section
    - expect: After a delay, an iframe appears in that section
    - expect: The iframe can be located and interacted with

### 3. Keyboard Actions

**Seed:** `tests/keyboard-actions.spec.ts`

#### 3.1. Textarea accepts normal alphanumeric key input

**File:** `tests/keyboard-actions/keyboard-normal-keys.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/keyboard_events.html
    - expect: Page title is 'Keyboard Actions'
    - expect: A textarea is visible and focusable
  2. Click on the textarea to focus it, then type the text 'Hello World 123'
    - expect: The textarea displays 'Hello World 123'
    - expect: The Key code status area updates to show the last key code pressed

#### 3.2. Modifier keys are detected and displayed

**File:** `tests/keyboard-actions/keyboard-modifier-keys.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/keyboard_events.html
    - expect: Page loads successfully
    - expect: Modifier key Status section is visible
  2. Click the textarea to focus it and press the Shift key
    - expect: The Modifier key Status area updates to indicate the Shift key is active or was pressed
  3. Press the Ctrl key while the textarea is focused
    - expect: The Modifier key Status area updates to indicate the Ctrl key state
  4. Press the Alt key while the textarea is focused
    - expect: The Modifier key Status area updates to indicate the Alt key state

#### 3.3. Special navigation keys update the key code display

**File:** `tests/keyboard-actions/keyboard-special-keys.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/keyboard_events.html
    - expect: Page loads successfully
  2. Click the textarea to focus it and press the Home key
    - expect: The Key code status area updates to show the key code for Home
  3. Press the End key while the textarea is focused
    - expect: The Key code status area updates to show the key code for End
  4. Press the Page Down key while the textarea is focused
    - expect: The Key code status area updates to show the key code for PageDown
  5. Press the Arrow Down key while the textarea is focused
    - expect: The Key code status area updates to show the key code for ArrowDown

#### 3.4. Key combinations (Ctrl+A, Ctrl+C) are captured

**File:** `tests/keyboard-actions/keyboard-key-combos.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/keyboard_events.html
    - expect: Page loads successfully
  2. Click the textarea and type some text, then press Ctrl+A
    - expect: The Modifier key Status area shows Ctrl is active
    - expect: All text in the textarea is selected

### 4. Mouse Actions

**Seed:** `tests/mouse-actions.spec.ts`

#### 4.1. Single click in the blue box is detected and displayed

**File:** `tests/mouse-actions/mouse-single-click.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/mouse_events.html
    - expect: Page title is 'Mouse Actions'
    - expect: A blue box with text 'Perform mouse operations here' is visible in the 'Mouse Click Actions' section
  2. Click once inside the blue box
    - expect: The heading below the blue box updates to display 'Single Click' or similar confirmation message

#### 4.2. Double click in the blue box is detected and displayed

**File:** `tests/mouse-actions/mouse-double-click.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/mouse_events.html
    - expect: Page loads successfully
    - expect: Blue box is visible
  2. Double-click inside the blue box
    - expect: The heading below the blue box updates to display 'Double Click' or similar confirmation message

#### 4.3. Right-click (context click) in the blue box is detected

**File:** `tests/mouse-actions/mouse-right-click.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/mouse_events.html
    - expect: Page loads successfully
    - expect: Blue box is visible
  2. Right-click inside the blue box
    - expect: The heading below the blue box updates to display 'Right Click' or similar confirmation message

#### 4.4. Mouse hover over Choose Language button reveals dropdown menu

**File:** `tests/mouse-actions/mouse-hover-dropdown.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/mouse_events.html
    - expect: Page loads successfully
    - expect: A 'Choose Language' button is visible in the Mouse Hover section
  2. Hover the mouse pointer over the 'Choose Language' button
    - expect: A dropdown menu appears containing three language options: Java, Python, JavaScript
  3. Click on 'Java' from the dropdown menu
    - expect: The heading below updates to show that 'Java' was selected

#### 4.5. Mouse hover dropdown allows selecting each language option

**File:** `tests/mouse-actions/mouse-hover-all-options.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/mouse_events.html
    - expect: Page loads successfully
  2. Hover over 'Choose Language' and click 'Python'
    - expect: The heading below updates to show 'Python' was selected
  3. Hover over 'Choose Language' again and click 'JavaScript'
    - expect: The heading below updates to show 'JavaScript' was selected

#### 4.6. Drag and drop blue box onto green target box

**File:** `tests/mouse-actions/mouse-drag-drop.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/mouse_events.html
    - expect: Page loads successfully
    - expect: A draggable blue button labeled 'Drop me on to the green box' is visible
    - expect: A green target box with heading 'Target' is visible
  2. Drag the blue 'Drop me on to the green box' button and drop it onto the green 'Target' box
    - expect: The drag-and-drop operation succeeds
    - expect: The target box updates to provide visual or textual confirmation that the item was dropped successfully

### 5. Popup Windows

**Seed:** `tests/popup-windows.spec.ts`

#### 5.1. Open New Window 1 opens frame2.html in a new browser tab

**File:** `tests/popup-windows/popup-window-1.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/multi_window.html
    - expect: Page title is 'Multiple Windows'
    - expect: Two links are visible: 'Open New Window 1' and 'Open New Window 2'
  2. Click the 'Open New Window 1' link
    - expect: A new browser window or tab opens
    - expect: The new window navigates to frame2.html
    - expect: The new window title is 'Frame2 (ID=frame2)'
    - expect: A 'Click Me 2' button is present in the new window
  3. Click the 'Click Me 2' button in the new window
    - expect: The button click is registered successfully in the new window
  4. Close the new window and verify focus returns to the original window
    - expect: Original window with 'Multiple Windows' title is still active

#### 5.2. Open New Window 2 opens frame4.html in a new browser tab

**File:** `tests/popup-windows/popup-window-2.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/multi_window.html
    - expect: Page loads successfully
  2. Click the 'Open New Window 2' link
    - expect: A new browser window or tab opens
    - expect: The new window navigates to frame4.html
    - expect: The new window title is 'Frame4 (ID=frame4)'
    - expect: A 'Click Me 4' button is present in the new window
  3. Click the 'Click Me 4' button in the new window
    - expect: The button click is registered successfully in the new window
  4. Close the new window and verify the original window is still available
    - expect: Original 'Multiple Windows' page is still accessible

#### 5.3. Both popup windows can be opened simultaneously

**File:** `tests/popup-windows/popup-both-windows.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/multi_window.html
    - expect: Page loads successfully
  2. Click 'Open New Window 1' to open frame2.html
    - expect: First popup window opens with 'Frame2 (ID=frame2)' title
  3. Switch back to the original window and click 'Open New Window 2'
    - expect: Second popup window opens with 'Frame4 (ID=frame4)' title
    - expect: Three windows are now open total
  4. Switch between all three open windows
    - expect: Each window is independently accessible and shows its correct content

### 6. Frames

**Seed:** `tests/frames.spec.ts`

#### 6.1. Frame structure is accessible: top-level frame contains nested frames

**File:** `tests/frames/frame-structure.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/frames.html
    - expect: Page title is 'Frame Interactions'
    - expect: An outer iframe (Frame1) is present on the page
  2. Switch context into Frame1 (ID=frame1) and verify its content
    - expect: Frame1 navigation link 'Frame1 (ID=frame1)' is visible
    - expect: A 'Click Me 1' button is accessible inside Frame1
    - expect: Two nested iframes (Frame2 and Frame3) are present inside Frame1

#### 6.2. Click Me 1 button inside Frame1 is clickable

**File:** `tests/frames/frame1-button.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/frames.html
    - expect: Page loads successfully
  2. Switch to iframe with ID 'frame1' and click the 'Click Me 1' button
    - expect: The 'Click Me 1' button is clickable
    - expect: No errors occur when clicking the button inside the frame

#### 6.3. Click Me 2 button inside nested Frame2 is clickable

**File:** `tests/frames/frame2-button.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/frames.html
    - expect: Page loads successfully
  2. Switch to the outer iframe (frame1), then switch to the nested iframe (frame2) within it, and click 'Click Me 2'
    - expect: The 'Click Me 2' button inside Frame2 is clickable
    - expect: No errors occur when interacting with the nested frame

#### 6.4. Click Me 4 button inside deeply nested Frame4 is clickable

**File:** `tests/frames/frame4-button.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/frames.html
    - expect: Page loads successfully
  2. Switch into frame1, then into frame3 (nested inside frame1), then into frame4 (nested inside frame3), and click 'Click Me 4'
    - expect: The 'Click Me 4' button is clickable inside the deeply nested frame4
    - expect: No errors occur when traversing three levels of frame nesting

### 7. Forms - Basic Controls

**Seed:** `tests/forms.spec.ts`

#### 7.1. Text input for years of experience updates the displayed value

**File:** `tests/forms/forms-text-input.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page title is 'Form Interactions'
    - expect: A textbox with placeholder 'years of automation experience' is visible and empty
  2. Click the textbox and type '5'
    - expect: The textbox displays '5'
    - expect: A value indicator below the textbox updates to show the entered value '5'

#### 7.2. Java checkbox is disabled and cannot be interacted with

**File:** `tests/forms/forms-disabled-checkbox.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: The 'Java' checkbox is visible but disabled (greyed out)
  2. Attempt to click the disabled 'Java' checkbox
    - expect: The checkbox remains unchecked and no change occurs
    - expect: The element is not interactable

#### 7.3. Python and JavaScript checkboxes can be checked and unchecked

**File:** `tests/forms/forms-checkboxes.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: 'Python' and 'JavaScript' checkboxes are unchecked by default
  2. Click the 'Python' checkbox
    - expect: The 'Python' checkbox becomes checked
    - expect: A value indicator below the checkbox group updates to reflect the selection
  3. Click the 'JavaScript' checkbox
    - expect: The 'JavaScript' checkbox becomes checked
    - expect: Both Python and JavaScript are now checked
  4. Click the 'Python' checkbox again to uncheck it
    - expect: The 'Python' checkbox becomes unchecked
    - expect: Only 'JavaScript' remains checked

#### 7.4. Radio buttons for framework selection work correctly

**File:** `tests/forms/forms-radio-buttons.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: 'Selenium' and 'Protractor' radio buttons are visible and neither is selected by default
  2. Click the 'Selenium' radio button
    - expect: The 'Selenium' radio button becomes selected
  3. Click the 'Protractor' radio button
    - expect: The 'Protractor' radio button becomes selected
    - expect: 'Selenium' is automatically deselected

#### 7.5. Primary Skill dropdown allows selecting different options

**File:** `tests/forms/forms-dropdown.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: The 'Primary Skill' combobox shows 'Selenium' as the default selected option
  2. Click the 'Primary Skill' combobox and select 'Protractor'
    - expect: 'Protractor' is now the selected option in the combobox
    - expect: A value indicator below the combobox updates to show 'Protractor'
  3. Select 'Cypress' from the 'Primary Skill' combobox
    - expect: 'Cypress' is now selected
    - expect: Value indicator updates to show 'Cypress'

#### 7.6. Choose Language multi-select listbox allows single and multiple selection

**File:** `tests/forms/forms-listbox.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: The 'Choose Language' listbox shows four options: Java, Python, JavaScript, TypeScript — none selected by default
  2. Click 'Java' in the listbox
    - expect: 'Java' is selected and highlighted
    - expect: A value indicator updates to show 'Java'
  3. Hold Ctrl (or Cmd on Mac) and click 'TypeScript' in the listbox
    - expect: Both 'Java' and 'TypeScript' are selected simultaneously
    - expect: Value indicator reflects both selections

#### 7.7. Notes textarea accepts multi-line text input

**File:** `tests/forms/forms-textarea.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: The 'Notes' textarea is visible and empty
  2. Click the Notes textarea and type a multi-line note: 'Line 1\nLine 2\nLine 3'
    - expect: The textarea displays the multi-line text correctly
    - expect: A value indicator below updates to show the entered text

#### 7.8. Read-only textbox cannot be edited

**File:** `tests/forms/forms-readonly.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: The 'Mandatory Skill (Read-Only textbox)' shows placeholder 'Common Sense'
  2. Attempt to click the read-only textbox and type text
    - expect: The textbox does not accept any input
    - expect: The placeholder or existing value remains unchanged

#### 7.9. Speaks German checkbox enables and the fluency slider adjusts

**File:** `tests/forms/forms-checkbox-slider.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: 'Speaks German?' checkbox is unchecked
    - expect: Slider 'German Fluency Level' is set to value 3
  2. Click the 'Speaks German?' checkbox to check it
    - expect: The checkbox becomes checked
    - expect: A value indicator updates below the checkbox
  3. Move the 'German Fluency Level' slider to the maximum value
    - expect: The slider value updates to the maximum
    - expect: A value indicator below the slider reflects the new value
  4. Move the slider to the minimum value
    - expect: The slider value updates to the minimum
    - expect: Value indicator updates accordingly

#### 7.10. Single file upload button accepts one file

**File:** `tests/forms/forms-single-file-upload.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: The 'Upload CV (SINGLE FILE)' file input button is visible
  2. Click 'Upload CV (SINGLE FILE)' and attach a single test file (e.g., a .txt file)
    - expect: The file is attached successfully
    - expect: The file name is displayed or the input reflects the selected file

#### 7.11. Multiple file upload button accepts multiple files

**File:** `tests/forms/forms-multi-file-upload.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: The 'Upload Certificates (MULTIPLE FILES)' file input button is visible
  2. Click 'Upload Certificates (MULTIPLE FILES)' and attach two or more test files
    - expect: Multiple files are attached successfully
    - expect: The input reflects the number or names of selected files

#### 7.12. Download file link downloads the sample text file

**File:** `tests/forms/forms-download.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: A 'Click here to Download' link is visible next to 'Download File:' label
  2. Click the 'Click here to Download' link
    - expect: A file download is initiated for sample_text.txt
    - expect: The download completes without errors

#### 7.13. Disabled Current Salary textbox cannot be interacted with

**File:** `tests/forms/forms-disabled-input.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: The 'Current Salary (Disabled TextBox)' is visible with placeholder 'You should not provide this' and is disabled
  2. Attempt to click and type into the disabled textbox
    - expect: The textbox does not accept any input
    - expect: The element remains disabled

### 8. Forms - Validation

**Seed:** `tests/forms.spec.ts`

#### 8.1. Submitting empty form shows all validation errors

**File:** `tests/forms/forms-validation-empty.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: 'Form with Validations' section is visible with City, State, Zip textboxes and 'Agree to terms and conditions' checkbox
  2. Click the 'Submit Form' button without filling any fields or checking the checkbox
    - expect: Validation error 'Please provide a valid city.' appears below the City field
    - expect: Validation error 'Please provide a valid state.' appears below the State field
    - expect: Validation error 'Please provide a valid zip.' appears below the Zip field
    - expect: Validation error 'You must agree before submitting.' appears below the checkbox

#### 8.2. Submitting without agreeing to terms shows terms validation error

**File:** `tests/forms/forms-validation-no-terms.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
  2. Fill in City as 'Austin', State as 'TX', Zip as '78701', but do NOT check the 'Agree to terms and conditions' checkbox, then click 'Submit Form'
    - expect: Validation error 'You must agree before submitting.' is shown
    - expect: No city, state, or zip validation errors are shown

#### 8.3. Valid form submission with all fields filled and checkbox checked succeeds

**File:** `tests/forms/forms-validation-success.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
  2. Fill in City as 'New York', State as 'NY', Zip as '10001'
    - expect: All three textboxes show the entered values
  3. Check the 'Agree to terms and conditions' checkbox
    - expect: Checkbox is checked
  4. Click the 'Submit Form' button
    - expect: No validation errors are displayed
    - expect: The form is submitted and the page URL updates (appends '?')
    - expect: The form resets to empty state after submission

### 9. Forms - Non-English Labels

**Seed:** `tests/forms.spec.ts`

#### 9.1. Non-English (Marathi) textbox accepts Unicode input

**File:** `tests/forms/forms-non-english-text.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: A textbox with Marathi placeholder 'आपले नांव लिहा' is visible in the 'Non-English Labels and Locators' section
  2. Click the Marathi textbox and type a name
    - expect: The textbox accepts the input
    - expect: A value indicator below the textbox updates with the entered name

#### 9.2. Non-English (Marathi, Gujarati, Punjabi) checkboxes can be checked

**File:** `tests/forms/forms-non-english-checkboxes.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/forms.html
    - expect: Page loads successfully
    - expect: Three checkboxes with Devanagari/Gujarati/Punjabi script labels are visible: 'मराठी', 'ગુજરાતી', 'ਪੰਜਾਬੀ' — all unchecked by default
  2. Click the 'मराठी' (Marathi) checkbox
    - expect: The Marathi checkbox becomes checked
  3. Click the 'ગુજરાતી' (Gujarati) checkbox
    - expect: The Gujarati checkbox becomes checked
  4. Click the 'ਪੰਜਾਬੀ' (Punjabi) checkbox
    - expect: The Punjabi checkbox becomes checked
    - expect: All three non-English checkboxes are simultaneously checked

### 10. Sample Pages - Login

**Seed:** `tests/login.spec.ts`

#### 10.1. Login page loads with correct elements

**File:** `tests/login/login-page-load.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/login.html
    - expect: Page title is 'Login'
    - expect: Heading 'Log in' is visible
    - expect: Username textbox is visible with hint text 'Hint: admin'
    - expect: Password textbox is visible with hint text 'Hint: admin'
    - expect: 'Log in' button is visible and enabled
    - expect: 'Remember me' checkbox is visible and unchecked
    - expect: Link 'New user? Register!' is visible

#### 10.2. Valid credentials (admin/admin) redirect to Order Pizza page

**File:** `tests/login/login-valid-credentials.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/login.html
    - expect: Login page loads successfully
  2. Enter 'admin' in the Username field
    - expect: Username field shows 'admin'
  3. Enter 'admin' in the Password field
    - expect: Password field shows the entered value (masked)
  4. Click the 'Log in' button
    - expect: Login is successful
    - expect: Browser redirects to order_submit.html
    - expect: Page title is 'Order Pizza'
    - expect: Heading 'Dinesh's Pizza House' is visible

#### 10.3. Invalid credentials show error message

**File:** `tests/login/login-invalid-credentials.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/login.html
    - expect: Login page loads successfully
  2. Enter 'wronguser' in the Username field and 'wrongpass' in the Password field, then click 'Log in'
    - expect: Login fails
    - expect: Error message 'Incorrect username or password. Try again!!' is displayed on the page
    - expect: The URL remains on login.html

#### 10.4. Empty credentials show no redirect

**File:** `tests/login/login-empty-credentials.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/login.html
    - expect: Login page loads successfully
  2. Leave both Username and Password fields empty and click 'Log in'
    - expect: Login fails
    - expect: An error message or validation indicator appears
    - expect: The user remains on the login page

#### 10.5. Remember me checkbox can be checked

**File:** `tests/login/login-remember-me.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/login.html
    - expect: Page loads successfully
    - expect: 'Remember me' checkbox is unchecked
  2. Click the 'Remember me' checkbox
    - expect: The checkbox becomes checked
  3. Click the checkbox again to uncheck it
    - expect: The checkbox becomes unchecked

#### 10.6. Register link navigates to the registration page

**File:** `tests/login/login-register-link.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/login.html
    - expect: Login page loads successfully
  2. Click the 'New user? Register!' link
    - expect: Browser navigates to register.html
    - expect: Page title is 'Register!'
    - expect: Registration form is displayed

### 11. Sample Pages - Registration

**Seed:** `tests/register.spec.ts`

#### 11.1. Registration page loads with all required form fields

**File:** `tests/register/register-page-load.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/register.html
    - expect: Page title is 'Register!'
    - expect: Heading 'Register' is visible
    - expect: First Name textbox is visible and empty
    - expect: Last Name textbox is visible and empty
    - expect: Email textbox is visible and empty
    - expect: Password textbox is visible and empty
    - expect: Confirm Password textbox is visible and empty
    - expect: 'I accept the Terms of Use & Privacy Policy' checkbox is unchecked
    - expect: 'Register Now' button is visible
    - expect: 'Terms of Use' and 'Privacy Policy' links are visible

#### 11.2. All registration fields can be filled in correctly

**File:** `tests/register/register-fill-form.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/register.html
    - expect: Registration page loads successfully
  2. Enter 'John' in the First Name field
    - expect: First Name shows 'John'
  3. Enter 'Doe' in the Last Name field
    - expect: Last Name shows 'Doe'
  4. Enter 'john.doe@example.com' in the Email field
    - expect: Email field shows 'john.doe@example.com'
  5. Enter 'SecurePass123' in the Password field
    - expect: Password field shows entered value (masked)
  6. Enter 'SecurePass123' in the Confirm Password field
    - expect: Confirm Password field shows entered value (masked)
  7. Check the 'I accept the Terms of Use & Privacy Policy' checkbox
    - expect: Checkbox becomes checked
  8. Click the 'Register Now' button
    - expect: Form submits without validation errors
    - expect: A success message or redirect occurs

#### 11.3. Terms of Use link is clickable

**File:** `tests/register/register-terms-link.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/register.html
    - expect: Registration page loads successfully
  2. Click the 'Terms of Use' link
    - expect: The link is clickable (href is '#', so page may scroll or stay in place without navigating away)

### 12. Sample Pages - Order Pizza

**Seed:** `tests/order-pizza.spec.ts`

#### 12.1. Order Pizza page loads after successful login with all form controls

**File:** `tests/order-pizza/order-pizza-page-load.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/login.html, enter username 'admin' and password 'admin', click 'Log in'
    - expect: Redirected to order_submit.html
    - expect: Page title is 'Order Pizza'
    - expect: Heading 'Dinesh's Pizza House' is visible
    - expect: Pizza Size radio group with options Large (selected by default), Medium, Small is visible
    - expect: Pizza Flavor dropdown with Cheese, Pepperoni, Supreme, Veggie Delight options is visible
    - expect: Sauce radio group with Marinara (selected by default), Buffalo, Barbeque is visible
    - expect: Toppings checkboxes: Onions, Green Olive, Tomatoes (Tomatoes checked by default) are visible
    - expect: Quantity spinbutton is visible and empty
    - expect: 'Add to Cart' button is visible

#### 12.2. Submitting without quantity shows validation dialog

**File:** `tests/order-pizza/order-pizza-no-quantity.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/order_submit.html directly
    - expect: Order Pizza page loads
  2. Leave the Quantity field empty and click 'Add to Cart'
    - expect: A modal dialog appears with message 'Quantity must be 1 or more!'
    - expect: A 'Close' button is visible in the dialog
  3. Click the 'Close' button in the dialog
    - expect: The dialog is dismissed
    - expect: The user remains on the Order Pizza page

#### 12.3. Successfully adding a pizza to cart shows confirmation

**File:** `tests/order-pizza/order-pizza-add-to-cart.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/order_submit.html
    - expect: Order Pizza page loads
  2. Select 'Medium' pizza size
    - expect: Medium radio button is selected, Large is deselected
  3. Select 'Pepperoni' from the Pizza Flavor dropdown
    - expect: Pepperoni is now selected in the dropdown
  4. Select 'Buffalo' sauce
    - expect: Buffalo radio button is selected, Marinara is deselected
  5. Check the 'Onions' topping checkbox
    - expect: Onions checkbox is checked
  6. Enter quantity '3' in the Quantity spinbutton
    - expect: Quantity field shows '3'
  7. Click the 'Add to Cart' button
    - expect: A loading dialog with 'Adding to the cart...' spinner appears momentarily
    - expect: After loading completes, the message 'Pizza added to the cart!' is displayed on the page

#### 12.4. All pizza size options can be selected

**File:** `tests/order-pizza/order-pizza-sizes.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/order_submit.html
    - expect: Order Pizza page loads
    - expect: Large is selected by default
  2. Click the 'Small' radio button
    - expect: Small is selected
    - expect: Large and Medium are deselected
  3. Click the 'Medium' radio button
    - expect: Medium is selected
    - expect: Small and Large are deselected
  4. Click the 'Large' radio button
    - expect: Large is selected again
    - expect: Small and Medium are deselected

#### 12.5. All pizza flavor options can be selected from the dropdown

**File:** `tests/order-pizza/order-pizza-flavors.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/order_submit.html
    - expect: Order Pizza page loads
    - expect: Cheese is the default selected flavor
  2. Select each flavor option in turn: Pepperoni, Supreme, Veggie Delight, then Cheese
    - expect: Each selected flavor is reflected in the dropdown
    - expect: The dropdown allows switching between all four options

### 13. Advanced UI Features

**Seed:** `tests/advanced.spec.ts`

#### 13.1. Advanced page loads with Challenge 1 table and input

**File:** `tests/advanced/advanced-page-load.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/advanced.html
    - expect: Page title is 'Advanced Topics'
    - expect: Heading 'Challenge 1' is visible
    - expect: A table with columns '#', 'Book', and '* Rating' is visible
    - expect: The table contains one row with book 'Sapiens: A Brief History of the Humankind' and a star rating in asterisks
    - expect: A textbox with placeholder 'Enter the * Rating of the book. E.g. ****' is visible
    - expect: A 'Check Rating' button is visible

#### 13.2. Reading the table rating and entering it correctly shows Well done! message

**File:** `tests/advanced/advanced-correct-rating.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/advanced.html
    - expect: Page loads successfully
  2. Read the star rating displayed in the table's '* Rating' column for the book
    - expect: The star rating is visible as asterisk characters (e.g. '****')
  3. Enter the exact rating read from the table into the rating textbox
    - expect: The textbox shows the entered star rating
  4. Click the 'Check Rating' button
    - expect: A 'Well done!' heading/message appears below the Check Rating button

#### 13.3. Entering an incorrect rating shows Try Again! message

**File:** `tests/advanced/advanced-wrong-rating.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/advanced.html
    - expect: Page loads successfully
  2. Enter a deliberately wrong star rating (e.g. '***' or '*****') into the rating textbox
    - expect: Textbox shows the entered wrong rating
  3. Click the 'Check Rating' button
    - expect: A 'Try Again!' heading/message appears below the Check Rating button
    - expect: No 'Well done!' message is displayed

#### 13.4. Entering empty value and clicking Check Rating shows Try Again!

**File:** `tests/advanced/advanced-empty-rating.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/advanced.html
    - expect: Page loads successfully
  2. Leave the rating textbox empty and click 'Check Rating'
    - expect: A 'Try Again!' message is displayed
    - expect: No 'Well done!' message appears

#### 13.5. Star rating in the table is dynamic and may change on reload

**File:** `tests/advanced/advanced-dynamic-rating.spec.ts`

**Steps:**
  1. Navigate to https://play1.automationcamp.ir/advanced.html
    - expect: Page loads and a star rating is visible in the table
  2. Note the current star rating value, then reload the page
    - expect: The page reloads successfully
    - expect: The star rating in the table may be different from the previous load (indicating the rating is dynamically generated)
  3. Read the new rating and enter it in the textbox, then click 'Check Rating'
    - expect: 'Well done!' message is displayed, confirming the test correctly reads dynamic values
