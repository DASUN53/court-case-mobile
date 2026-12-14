import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Sparkles } from 'lucide-react-native';
import { useAuth } from '@/src/context/AuthContext';
import { AiAssistantSheet } from './AiAssistantSheet';

interface Props {
    /** Distance from the bottom of the screen (keep it above the tab bar). */
    bottom: number;
}

/** Floating button that opens the case assistant. Available to lawyers and clients only. */
export function AiFab({ bottom }: Props) {
    const { user } = useAuth();
    const [open, setOpen] = useState(false);

    if (user?.user_type !== 'LAWYER' && user?.user_type !== 'CLIENT') return null;

    return (
        <>
            <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setOpen(true)}
                style={[styles.fab, { bottom }]}
                accessibilityRole="button"
                accessibilityLabel="Open case assistant">
                <Sparkles size={22} color="#14120E" strokeWidth={2.2} />
            </TouchableOpacity>
            <AiAssistantSheet visible={open} onClose={() => setOpen(false)} />
        </>
    );
}

const styles = StyleSheet.create({
    fab: {
        position: 'absolute',
        right: 16,
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: '#C59B4D',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.25,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
        elevation: 6,
    },
});
