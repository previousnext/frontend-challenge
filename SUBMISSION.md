# Instructions

1. In Storybook, navigate to **Component \ ModalDialog \ StartClosed**
2. Open up DevTools and select the **Console** tab
3. Ensure the JavaScript context is set to: `storybook-preview-iframe 127.0.0.7:6006`
4. Enter and execute `const dialog = document.querySelector('mx-modal-dialog dialog')`
5. Then enter and execute `dialog.showModal()`
   **Note:** when using this method to trigger the `<dialog>` element, it doesn't receive focus immediately. When triggered the usual way (click handler on a trigger element) it would receive focus correctly.

# Assumptions

- The nature of the actual content wasn't specified (apart from the examples in Stripe) but I made the assumption that his modal component would be useful for multiple scenarios e.g.
  - longer-form content (e.g. the Stripe cards)
  - user prompts (confirming address validation)
  - simple information modal

# Tradeoffs/decisions I'd approach differently

- I went with a native `<dialog>` element as it handles a lot of the accessbility concerns if opened in modal mode (`showModal()`). This tradeoff was taken due to the short nature of this assessment. Depending on the content it may be too restrictive with particular edge cases, or specific behaviour may differ in some browsers in which case switching to a more generic element would provide more control at the cost of initial dev time/testing/maintenance effort
- I could not get a trigger element outside of the component to render inside Storybook. This forced me to use the `open` attribute on the `<dialog>` element to display the `ModalDialog` component which is not ideal.
- Heading, when not populated it doesn't look right in terms of whitespace at the top. Lack of time.
- Heading, I've kept it as per some other components and given user flexibility to add their own heading markup. A more foolproof (but less flexible) way would be to have a few fields to control heading text & heading type (h1-h6). I noticed an enum for heading levels, that would make sense to use.

# Code review

- \src\elements.ts: Line 3 looks potentially suspect to me: export { default as Dialog } from "./Component/Carousel/Elements/Carousel" -> Dialog/Carousel potential mismatch
