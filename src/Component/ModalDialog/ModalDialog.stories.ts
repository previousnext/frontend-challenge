import { Meta, StoryObj } from "@storybook/html-vite"
import Component from "./modal-dialog.twig"
import Heading from "../../Atom/Heading/heading.twig"
import "./Elements/ModalDialog"
import "./modal-dialog.css"
import { HeadingTypes, WysiwygText } from "@pnx-mixtape/ids-shape"

enum ModalDialogWidths {
  AUTO = "auto",
  NARROW = "narrow",
  WIDE = "wide",
  FULL = "full",
}

type ModalDialog = {
  isOpen: boolean
  width: ModalDialogWidths
  title?: string
  content?: WysiwygText
}

const meta: Meta<ModalDialog> = {
  tags: ["autodocs", "ids-mvp"],
  component: Component,
  args: {
    title: Heading({
      title: "ModalDialog heading",
      as: HeadingTypes.TWO,
    }),
    content:
      "<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam consequat feugiat nisi vitae lacinia. Nullam odio massa, ullamcorper in lobortis vestibulum, congue quis velit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Nulla imperdiet a lacus nec molestie. Donec placerat lorem ac sem mattis aliquet. Vestibulum bibendum vulputate sem vel maximus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Etiam sollicitudin leo elit, in egestas orci aliquet non. Proin et vestibulum odio, at interdum dui. Fusce vitae facilisis urna, in faucibus eros. Nulla ultrices arcu eu nisi facilisis sagittis eu sit amet ex. Quisque egestas aliquam pulvinar. Aenean vel condimentum purus, ut euismod nulla. Nullam eu dolor id ante euismod bibendum. In id felis eget leo bibendum feugiat. Aliquam mollis mi ac nibh tristique, ut semper mauris interdum.</p>",
    isOpen: false,
  },
  argTypes: {
    isOpen: {
      description: "Start with the modal open",
      type: "boolean",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    width: {
      description: "Set the ModalDialog width, no selection applies **auto**",
      options: Object.values(ModalDialogWidths),
      control: "select",
      table: { type: { summary: "enum" } },
    },
    title: {
      description: "Optional [Heading](/?path=/docs/atom-heading--docs).",
      control: "text",
      table: {
        type: { summary: "Heading" },
        subcategory: "ModalDialog content",
      },
    },
    content: {
      description: "Content.",
      control: "text",
      type: {
        name: "string",
        required: true,
      },
      table: {
        type: { summary: "WysiwygText" },
        subcategory: "ModalDialog content",
      },
    },
  },
}

export default meta
type Story = StoryObj<ModalDialog>

export const ModalDialog: Story = {}

/**
 * Set the ModalDialog to full width
 */
export const WideWidth: Story = {
  args: {
    isOpen: true,
    width: ModalDialogWidths.WIDE,
  },
}

/**
 * Start with the ModalDialog closed
 */
export const StartClosed: Story = {
  args: {
    isOpen: false,
  },
}

/**
 * Example with longer-form content applied
 */
export const LongFormContent: Story = {
  args: {
    isOpen: false,
    width: ModalDialogWidths.NARROW,
    content:
      "<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam consequat feugiat nisi vitae lacinia. Nullam odio massa, ullamcorper in lobortis vestibulum, congue quis velit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Nulla imperdiet a lacus nec molestie. Donec placerat lorem ac sem mattis aliquet. Vestibulum bibendum vulputate sem vel maximus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Etiam sollicitudin leo elit, in egestas orci aliquet non. Proin et vestibulum odio, at interdum dui. Fusce vitae facilisis urna, in faucibus eros. Nulla ultrices arcu eu nisi facilisis sagittis eu sit amet ex. Quisque egestas aliquam pulvinar. Aenean vel condimentum purus, ut euismod nulla. Nullam eu dolor id ante euismod bibendum. In id felis eget leo bibendum feugiat. Aliquam mollis mi ac nibh tristique, ut semper mauris interdum.</p><p>In a pulvinar purus. Nulla consectetur tincidunt urna, pulvinar auctor orci pellentesque ac. Sed volutpat commodo cursus. Quisque ut neque eget est mollis consectetur id cursus magna. Morbi aliquet neque nunc, in tincidunt dui tempor vel. Aenean pharetra ipsum at mauris vulputate elementum. In dignissim aliquet sem vel mollis. Nullam et neque a neque faucibus aliquet eget nec mauris. In eu porta lectus. Mauris risus ipsum, consectetur non gravida sit amet, dapibus vestibulum nulla. Curabitur eget condimentum felis, eget tempor lectus. Fusce risus magna, ultrices tempus diam quis, eleifend finibus lectus. Nunc pretium mauris vitae dui aliquam, non rhoncus lacus cursus.</p><p>Etiam porttitor mi magna, in euismod est dapibus et. Curabitur consequat urna sed tellus volutpat, ac suscipit velit feugiat. Vivamus in semper urna. Maecenas ullamcorper libero eget ipsum posuere hendrerit. Aenean dapibus risus vitae magna pretium facilisis. Vestibulum nec tellus libero. Nam lobortis magna augue, in fringilla lectus lacinia in. In sit amet massa vehicula, facilisis neque ultrices, posuere urna. Fusce et ante dignissim, tristique orci sed, auctor ipsum. Donec id ex non mauris interdum congue nec in dolor. Donec ut fringilla massa. Fusce fringilla lorem non purus scelerisque, id vehicula augue posuere. Suspendisse accumsan elit eu molestie blandit.</p><p>Maecenas et cursus purus, a semper augue. In at sagittis ligula. Cras finibus imperdiet lacus accumsan egestas. Cras pellentesque, eros id fringilla suscipit, nulla lectus volutpat elit, egestas finibus turpis arcu ac urna. Curabitur tristique pulvinar nisi in elementum. Proin finibus mi gravida diam accumsan placerat. Curabitur eget sapien turpis. Sed suscipit sem leo, id ultrices erat mollis non.</p><p>Donec tincidunt id lorem sit amet laoreet. Donec aliquam tempus pharetra. Pellentesque pharetra a dui faucibus congue. Vivamus fermentum arcu vel augue luctus commodo. Sed pretium erat nisi. Mauris pulvinar purus et leo feugiat elementum. Cras eu purus pulvinar, euismod diam non, consectetur lacus. Sed risus orci, dignissim sed congue non, tincidunt et massa. Quisque feugiat quis augue sed molestie. Nulla porta elit a massa tempor pretium. Curabitur a sodales ipsum. Donec eu purus dolor. In non arcu vel lectus scelerisque sodales et et est.</p>",
  },
}
