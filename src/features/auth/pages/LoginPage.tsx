import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/auth.store';

export const LoginPage = () => {
    const navigate = useNavigate();
    const { login, isLoading, isAuthenticated } = useAuthStore();

    const [phone, setPhone] = useState('+998900001122');
    const [password, setPassword] = useState('Admin@12345');
    const [error, setError] = useState<string | null>(null);

    // Xavfsizlik: Agar foydalanuvchi allaqachon login qilgan bo'lsa, 
    // uni login sahifasiga qo'ymaymiz va dashboardga otamiz
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard', { replace: true });
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!phone || !password) {
            setError('Iltimos, barcha maydonlarni to\'ldiring!');
            return;
        }

        // Telefon raqam formatini NestJS @IsPhoneNumber('UZ') ga moslash
        let formattedPhone = phone.trim().replace(/\s+/g, '');
        if (!formattedPhone.startsWith('+')) {
            if (formattedPhone.startsWith('998')) {
                formattedPhone = '+' + formattedPhone;
            } else {
                formattedPhone = '+998' + formattedPhone;
            }
        }

        try {
            await login(formattedPhone, password);
            // window.location.href o'rniga react-router navigatsiyasi
            navigate('/dashboard', { replace: true });
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login yoki parol xato!');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Tizimga kirish</h2>
                <p style={styles.subtitle}>CRM tizimidan foydalanish uchun hisobingizga kiring</p>

                {error && <div style={styles.errorBox}>{error}</div>}

                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Telefon raqam</label>
                        <input
                            type="text"
                            placeholder="+998 (99) 123-45-67"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            disabled={isLoading}
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Parol</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={isLoading}
                            style={styles.input}
                        />
                    </div>

                    <button type="submit" disabled={isLoading} style={styles.button}>
                        {isLoading ? 'Yuklanmoqda...' : 'Kirish'}
                    </button>
                </form>
            </div>
        </div>
    );
};

// Inline stillar o'zgarishsiz qoladi
const styles: Record<string, React.CSSProperties> = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f3f4f6', fontFamily: 'sans-serif' },
    card: { backgroundColor: '#ffffff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', width: '100%', maxWidth: '400px' },
    title: { margin: '0 0 10px 0', color: '#1f2937', fontSize: '24px', textAlign: 'center' },
    subtitle: { margin: '0 0 24px 0', color: '#6b7280', fontSize: '14px', textAlign: 'center' },
    form: { display: 'flex', flexDirection: 'column', gap: '16px' },
    inputGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
    label: { color: '#4b5563', fontSize: '14px', fontWeight: 500 },
    input: { padding: '10px 14px', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '16px', outline: 'none' },
    button: { padding: '12px', backgroundColor: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' },
    errorBox: { backgroundColor: '#ffeeef', color: '#dc2626', padding: '10px', borderRadius: '6px', fontSize: '14px', marginBottom: '16px', textAlign: 'center', border: '1px solid #fecaca' },
};