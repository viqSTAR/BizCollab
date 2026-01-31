import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Image,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { getChannelById, Message } from '../../data/mockChannels';
import { useAuth } from '../../context/AuthContext';
import LockIndicator from '../../components/ui/LockIndicator';
import { colors, gradients, borderRadius } from '../../styles/theme';

interface ChannelScreenProps {
    navigation: any;
    route: { params: { channelId: string; orgId: string } };
}

export const ChannelScreen: React.FC<ChannelScreenProps> = ({ navigation, route }) => {
    const { channelId } = route.params;
    const { user } = useAuth();
    const channel = getChannelById(channelId);
    const [messages, setMessages] = useState<Message[]>(channel?.messages || []);
    const [newMessage, setNewMessage] = useState('');

    if (!channel) {
        return (
            <View style={styles.notFound}>
                <Text>Channel not found</Text>
            </View>
        );
    }

    const handleSend = () => {
        if (!newMessage.trim()) return;
        const msg: Message = {
            id: `msg-${Date.now()}`,
            userId: user?.id || 'user-1',
            userName: user?.name || 'You',
            userAvatar: user?.avatar,
            content: newMessage.trim(),
            timestamp: 'Just now',
            postedAt: new Date(),
        };
        setMessages([...messages, msg]);
        setNewMessage('');
    };

    const renderMessage = (message: Message, isOwn: boolean) => (
        <View key={message.id} style={[styles.messageRow, isOwn && styles.messageRowOwn]}>
            {!isOwn && (
                <View style={styles.avatarContainer}>
                    {message.userAvatar ? (
                        <Image source={{ uri: message.userAvatar }} style={styles.avatar} />
                    ) : (
                        <View style={styles.avatarPlaceholder}>
                            <Text style={styles.avatarText}>{message.userName.charAt(0)}</Text>
                        </View>
                    )}
                </View>
            )}
            <View style={[styles.messageBubble, isOwn && styles.messageBubbleOwn]}>
                {!isOwn && <Text style={styles.messageSender}>{message.userName}</Text>}
                <Text style={[styles.messageContent, isOwn && styles.messageContentOwn]}>{message.content}</Text>
                <Text style={[styles.messageTime, isOwn && styles.messageTimeOwn]}>{message.timestamp}</Text>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <LinearGradient colors={gradients.background} style={StyleSheet.absoluteFillObject} />
            <BlurView intensity={50} tint="light" style={styles.header}>
                <View style={styles.headerContent}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
                    </TouchableOpacity>
                    <View style={styles.headerText}>
                        <View style={styles.channelNameRow}>
                            <Text style={styles.title}>{channel.name}</Text>
                            {channel.isLocked && <LockIndicator size="small" showText={false} />}
                        </View>
                        <Text style={styles.subtitle}>{channel.description}</Text>
                    </View>
                </View>
            </BlurView>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardView}>
                <ScrollView style={styles.messagesContainer} contentContainerStyle={styles.messagesContent}>
                    {messages.length > 0 ? (
                        messages.map((msg) => renderMessage(msg, msg.userId === user?.id))
                    ) : (
                        <View style={styles.emptyMessages}>
                            <Text style={styles.emptyTitle}>No messages yet</Text>
                        </View>
                    )}
                </ScrollView>
                <BlurView intensity={60} tint="light" style={styles.inputArea}>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Type a message..."
                            placeholderTextColor={colors.text.muted}
                            value={newMessage}
                            onChangeText={setNewMessage}
                            multiline
                        />
                        <TouchableOpacity style={[styles.sendButton, newMessage.trim() && styles.sendButtonActive]} onPress={handleSend}>
                            <Ionicons name="send" size={20} color={newMessage.trim() ? colors.text.inverse : colors.text.muted} />
                        </TouchableOpacity>
                    </View>
                </BlurView>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background.primary },
    notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    header: { paddingTop: 50, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
    headerContent: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, gap: 12 },
    backButton: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(0,0,0,0.05)', alignItems: 'center', justifyContent: 'center' },
    headerText: { flex: 1 },
    channelNameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    title: { fontSize: 18, fontWeight: '700', color: colors.text.primary },
    subtitle: { fontSize: 13, color: colors.text.secondary, marginTop: 2 },
    keyboardView: { flex: 1 },
    messagesContainer: { flex: 1 },
    messagesContent: { padding: 20, paddingBottom: 100 },
    messageRow: { flexDirection: 'row', marginBottom: 16, alignItems: 'flex-end' },
    messageRowOwn: { justifyContent: 'flex-end' },
    avatarContainer: { marginRight: 10 },
    avatar: { width: 32, height: 32, borderRadius: 10 },
    avatarPlaceholder: { width: 32, height: 32, borderRadius: 10, backgroundColor: colors.primary[500], alignItems: 'center', justifyContent: 'center' },
    avatarText: { fontSize: 14, fontWeight: '700', color: colors.text.inverse },
    messageBubble: { maxWidth: '75%', backgroundColor: colors.glass.white, borderRadius: borderRadius.lg, padding: 12, borderWidth: 1, borderColor: 'rgba(0,0,0,0.05)' },
    messageBubbleOwn: { backgroundColor: colors.primary[500] },
    messageSender: { fontSize: 13, fontWeight: '600', color: colors.primary[600], marginBottom: 4 },
    messageContent: { fontSize: 15, color: colors.text.primary, lineHeight: 22 },
    messageContentOwn: { color: colors.text.inverse },
    messageTime: { fontSize: 11, color: colors.text.muted, marginTop: 6, alignSelf: 'flex-end' },
    messageTimeOwn: { color: 'rgba(255,255,255,0.7)' },
    emptyMessages: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 100 },
    emptyTitle: { fontSize: 18, fontWeight: '600', color: colors.text.primary },
    inputArea: { position: 'absolute', bottom: 0, left: 0, right: 0, borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.05)', paddingBottom: 30, paddingTop: 12, paddingHorizontal: 20 },
    inputContainer: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
    input: { flex: 1, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: borderRadius.xl, paddingHorizontal: 16, paddingVertical: 12, fontSize: 16, color: colors.text.primary, maxHeight: 100, borderWidth: 1, borderColor: 'rgba(0,0,0,0.08)' },
    sendButton: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(0,0,0,0.05)', alignItems: 'center', justifyContent: 'center' },
    sendButtonActive: { backgroundColor: colors.primary[500] },
});

export default ChannelScreen;
