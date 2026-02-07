import UserProfile from "./UserProfile";

export default function App() {
    return (
        <div style={styles.page}>
            <UserProfile />
        </div>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
        backgroundColor: "#f5f7fb",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
    },
};
