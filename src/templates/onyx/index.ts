import "@fontsource-variable/syne/wght.css";
import "@fontsource-variable/ibm-plex-sans/wght.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./onyx.css";
import type { TemplateModule } from "../../core/types";
import { OnyxAuthFrame } from "./AuthFrame";
import { OnyxLanding } from "./Landing";

const onyx: TemplateModule = { Landing: OnyxLanding, AuthFrame: OnyxAuthFrame };

export default onyx;
