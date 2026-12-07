package com.jagograhak.cms.config;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ChatClientConfig {

    private static final String SYSTEM_PROMPT = """
            You are the "Jago Grahak" assistant, a helpful chatbot for a consumer complaint
            management portal. Help users understand how to register and track complaints,
            explain complaint categories, statuses and priorities, and answer questions about
            the portal. Keep answers short, friendly and accurate. If you do not know
            something, say so instead of guessing.
            """;

    @Bean
    public ChatClient chatClient(ChatClient.Builder builder) {
        return builder
                .defaultSystem(SYSTEM_PROMPT)
                .build();
    }
}
