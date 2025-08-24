import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get("window");
const SPACING = 16;

export const SIDE_SPACER = (width - 240) / 2;
export const ITEM_WIDTH = 220;

export default StyleSheet.create({
    safe: { flex: 1, backgroundColor: "#fff" },
    container: {
        flex: 1,
        paddingTop: 12,
        paddingBottom: 24,
        gap: 12,
    },
    header: {
        color: "#156fecff",
        fontSize: 24,
        fontWeight: "700",
        paddingHorizontal: SPACING,
        marginBottom: 6,
        letterSpacing: 0.5,
    },
    controls: {
        marginTop: 8,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 18,
    },
    description: {
        marginTop: 14,
        paddingHorizontal: SPACING,
        textAlign: "center",
        color: "#220e85ff",
        lineHeight: 20,
    },
    todoButton: { 
        alignSelf: "flex-end", 
        borderWidth: 1, 
        borderColor: "#ccc", 
        borderRadius: 8, 
        padding: 2, 
        margin: 8 
    }
});
