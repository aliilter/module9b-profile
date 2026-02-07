export default function UserProfile() {
    // At least one variable (the lab requires this)
    const name = "Ali İlter";
    const bio =
        "Construction PM by day, JavaScript student by night. I like clean UI, clear scopes, and code that’s easy to read.";

    const imageUrl =
        "https://assets.goal.com/images/v3/blt1ee184c3cd050700/Fenerbahce.jpg?auto=format&fit=crop&w=400&q=80";



    return (
        <div style={styles.card}>
            <img src={imageUrl} alt={`${name} profile`} style={styles.avatar} />

            <div style={styles.textBlock}>
                <h1 style={styles.name}>{name}</h1>
                <p style={styles.bio}>{bio}</p>

                {/* Bonus-ish: small inline “skills” row */}
                <div style={styles.badgesRow}>
                    <span style={styles.badge}>React</span>
                    <span style={styles.badge}>JSX</span>
                    <span style={styles.badge}>Inline CSS</span>
                </div>
            </div>
        </div>
    );
}

const styles = {
    card: {
        width: "min(720px, 100%)",
        display: "flex",
        gap: 20,
        alignItems: "center",
        padding: 24,
        borderRadius: 18,
        backgroundColor: "#ffffff",
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        border: "1px solid rgba(0,0,0,0.06)",
    },
    avatar: {
        width: 140,
        height: 140,
        borderRadius: "50%", // circular image
        objectFit: "cover",
        border: "4px solid rgba(0,0,0,0.06)",
        flexShrink: 0,
    },
    textBlock: {
        display: "flex",
        flexDirection: "column",
        gap: 10,
        minWidth: 0,
    },
    name: {
        margin: 0,
        fontSize: 32,
        lineHeight: 1.1,
        letterSpacing: "-0.02em",
        color: "#0f172a",
    },
    bio: {
        margin: 0,
        fontSize: 16,
        lineHeight: 1.5,
        color: "#334155",
    },
    badgesRow: {
        display: "flex",
        flexWrap: "wrap",
        gap: 10,
        marginTop: 6,
    },
    badge: {
        fontSize: 12,
        padding: "6px 10px",
        borderRadius: 999,
        backgroundColor: "#eef2ff",
        color: "#3730a3",
        border: "1px solid rgba(55,48,163,0.15)",
        whiteSpace: "nowrap",
    },
};
