import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ChatSessionHistoryComponent } from "../chatbot-session/chat-session-history/chat-session-history.component";
import { ChatbotInputComponent } from "../chatbot-inputs/chatbot-input/chatbot-input.component";
import { ChatbotInputSettingsComponent } from "../chatbot-inputs/chatbot-input-settings/chatbot-input-settings.component";
import { AppState } from '../../../../core/app-state';
import { ChatSessionState } from '../../chatbot-models/chatbot-enums';
import { LocalizationKeys } from '../../../../core/services/localization-service/localization.models';
import { TranslatePipe } from "../../../../core/pipes/translate-pipe.pipe";
import { MagiaPipe } from '../../../../core/pipes/magia.pipe';
import { IconService } from '../../../../core/services/icon-service/icon.service';
import { ChatbotBrainService } from '../../chatbot-services/chatbot-brain/chatbot-brain.service';
import type { ChatMode } from '../../chatbot-models/chat.types';
import { CHAT_MODES } from '../../chatbot-models/chat.types';



@Component({
  selector: 'app-chatbot-input-with-session',
  standalone: true,
  imports: [ChatSessionHistoryComponent, ChatbotInputComponent, ChatbotInputSettingsComponent, TranslatePipe, MagiaPipe],
  templateUrl: './chatbot-input-with-session.component.html',
  styleUrls: ['./chatbot-input-with-session.component.scss']
})

export class ChatbotInputWithSessionComponent {
  @Input() mode: ChatMode = CHAT_MODES.RAG;
  @Output() afterSend = new EventEmitter<void>();

  isSending = false;
  message = '';

  constructor(private brain: ChatbotBrainService) {}

  async send() {
    if (!this.message?.trim() || this.isSending) return;
    this.isSending = true;
    try {
      await this.brain.chatMessageService.sendMessage(this.message, this.mode); // <-- 0/1 aqui
      this.message = '';
    } finally {
      this.isSending = false;
      this.afterSend.emit();
    }
  }

  public LocalizationKeys = LocalizationKeys;
  public chatSessionStateEnum = ChatSessionState;

public chatSessionState(): ChatSessionState {
  if (this.isSending) return ChatSessionState.Creating;
  const sid =
    (this.brain as any)?.currentSessionId?.() ??
    (this.brain as any)?.currentSessionId ??
    null;

  return sid ? ChatSessionState.Active : ChatSessionState.NoSession;
}
}
