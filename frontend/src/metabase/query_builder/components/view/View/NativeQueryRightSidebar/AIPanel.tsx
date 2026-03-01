import { t } from "ttag";

import SidebarContent from "metabase/query_builder/components/SidebarContent";
import { SQLChatPanel } from "metabase/query_builder/components/SQLChatPanel";

interface AIPanelProps {
  onClose: () => void;
  onInsertSQL: (sql: string) => void;
}

export const AIPanel = ({ onClose, onInsertSQL }: AIPanelProps) => {
  return (
    <SidebarContent
      title={t`AI SQL Assistant`}
      icon="bolt"
      color="brand"
      onClose={onClose}
      data-testid="ai-assistant-panel"
    >
      <SQLChatPanel onInsertSQL={onInsertSQL} />
    </SidebarContent>
  );
};
