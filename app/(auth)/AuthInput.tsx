import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    TouchableOpacity,
    View,
} from 'react-native';

interface AuthInputProps extends TextInputProps {
    label: string;
    error?: string;
    isPassword?: boolean;
}

export function AuthInput({ label, error, isPassword, ...props }: AuthInputProps) {
    const [visible, setVisible] = useState(false);
    const [focused, setFocused] = useState(false);

    return (
        <View style={styles.wrapper}>
            <Text style={styles.label}>{label}</Text>
            <View style={[styles.inputRow, focused && styles.inputRowFocused, !!error && styles.inputRowError]}>
                <TextInput
                    style={styles.input}
                    placeholderTextColor="#475569"
                    secureTextEntry={isPassword && !visible}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    {...props}
                />
                {isPassword && (
                    <TouchableOpacity onPress={() => setVisible((v) => !v)} style={styles.eyeBtn}>
                        <Text style={styles.eyeText}>{visible ? '🙈' : '👁'}</Text>
                    </TouchableOpacity>
                )}
            </View>
            {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: { marginBottom: 18 },
    label: { color: '#94A3B8', fontSize: 13, fontWeight: '600', marginBottom: 8, letterSpacing: 0.5 },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        borderRadius: 14,
        paddingHorizontal: 16,
    },
    inputRowFocused: { borderColor: '#4F8EF7', backgroundColor: 'rgba(79,142,247,0.07)' },
    inputRowError: { borderColor: '#EF4444' },
    input: {
        flex: 1,
        color: '#F1F5F9',
        fontSize: 16,
        paddingVertical: 16,
    },
    eyeBtn: { padding: 8 },
    eyeText: { fontSize: 16 },
    error: { color: '#EF4444', fontSize: 12, marginTop: 6, marginLeft: 4 },
});
