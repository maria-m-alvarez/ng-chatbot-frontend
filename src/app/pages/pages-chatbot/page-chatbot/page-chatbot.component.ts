import { Component, AfterViewInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatbotBaseComponentComponent } from '../../../features/chatbot/chatbot-components/chatbot-base-component/chatbot-base-component.component';
import { ModularHeaderComponent } from "../../../core/components/modular/modular-header/modular-header.component";
import { UserOptionsButtonComponent } from "../../../features/user/user-components/user-options-button/user-options-button.component";
import { ButtonForToggleablesComponent } from "../../../core/components/button-for-toggleables/button-for-toggleables.component";
import { ChatbotInputWithSessionComponent } from "../../../features/chatbot/chatbot-components/chatbot-input-with-session/chatbot-input-with-session.component";
import { ChatbotSidebarComponent } from "../../../features/chatbot/chatbot-components/chatbot-sidebar/chatbot-sidebar.component";
import { environment } from '../../../../environments/environment';
import { ChatbotBrainService } from '../../../features/chatbot/chatbot-services/chatbot-brain/chatbot-brain.service';
import { LanguageSelectorComponent } from "../../../core/components/language-selector/language-selector.component";
import type { ChatMode } from '../../../features/chatbot/chatbot-models/chat.types';
import { CHAT_MODES } from '../../../features/chatbot/chatbot-models/chat.types';


@Component({
  selector: 'app-page-chatbot',
  standalone: true,
  imports: [
    FormsModule,
    ModularHeaderComponent,
    UserOptionsButtonComponent,
    ButtonForToggleablesComponent,
    ChatbotInputWithSessionComponent,
    ChatbotSidebarComponent,
    LanguageSelectorComponent
],
  templateUrl: './page-chatbot.component.html',
  styleUrls: ['./page-chatbot.component.scss'],
})

export class PageChatbotComponent
  extends ChatbotBaseComponentComponent
  implements AfterViewInit {

  allowSidebar = environment.allowSidebar;

  mode: ChatMode = CHAT_MODES.RAG; // 0=RAG, 1=ONLINE

  get onlineMode(): boolean {
    return this.mode === CHAT_MODES.ONLINE;
  }
  set onlineMode(val: boolean) {
    this.mode = val ? CHAT_MODES.ONLINE : CHAT_MODES.RAG;
    localStorage.setItem('magia-mode', String(this.mode));
  }

  constructor(
    brainService: ChatbotBrainService,
  ) {
    super(brainService);
    this.fetchAllSessions();
  }

  ngAfterViewInit(): void {
  this.fetchAllSessions();
  const saved = localStorage.getItem('magia-mode');
  if (saved === 'online' || saved === 'rag') {
    localStorage.setItem('magia-mode', saved === 'online' ? '1' : '0');
  }
  const n = Number(localStorage.getItem('magia-mode'));
  this.mode = n === CHAT_MODES.ONLINE ? CHAT_MODES.ONLINE : CHAT_MODES.RAG;
}

  onModeToggle(checked: boolean): void {
    this.onlineMode = checked; 
  }

  private fetchAllSessions(): void {
    this.brain.chatbotSessionService.fetchAllChatSessions();
    // this.brain.chatbotSessionService.fetchLastAccessedChatSession();
  }
}
