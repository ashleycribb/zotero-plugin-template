import { config } from "../../package.json";
import { getString } from "../utils/locale";

export class AIResearchExplorerFactory {
  static register() {
    ztoolkit.Menu.register("item", {
      tag: "menuitem",
      id: "zotero-itemmenu-airesearchexplorer",
      label: getString("menuitem-ai-research-explorer"),
      commandListener: () => {
        const items = ZoteroPane.getSelectedItems();
        if (items.length > 0) {
          items.forEach((item: Zotero.Item) => {
            const title = item.getField("title");
            if (title) {
              const url = `https://ai-research-explorer-235785398216.us-west1.run.app/?q=${encodeURIComponent(
                String(title),
              )}`;
              Zotero.launchURL(url);
            }
          });
        }
      },
      icon: `chrome://${config.addonRef}/content/icons/favicon@0.5x.png`,
    });
  }
}
