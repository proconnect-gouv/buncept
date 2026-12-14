import type { Page } from "../protocol";
import {
  act,
  check,
  checked,
  count_visible,
  field_value,
  focused,
  see,
  see_element,
} from "./checks";
import { install_inflight, loaded } from "./loaded";
import { outline } from "./outline";

//

const page = {
  accept_popups() {
    window.confirm = () => true;
    window.alert = () => {};
  },
  act,
  check,
  checked,
  count_visible,
  field_value,
  focused,
  loaded,
  outline,
  see,
  see_element,
  title: () => document.title,
  url: () => location.href,
} satisfies Page;

declare global {
  interface Window {
    __buncept: Page;
  }
}

install_inflight();
window.__buncept = page;
