import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform,
  ScrollView,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Svg, Circle, Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';

// --- CUSTOM LOGO COMPONENT ---
const Logo = ({ size = 100 }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      {/* Soft Glow/Shadow */}
      <Defs>
        <SvgLinearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#A09BDA" stopOpacity="1" />
          <Stop offset="100%" stopColor="#68DEC2" stopOpacity="1" />
        </SvgLinearGradient>
      </Defs>
      
      {/* Main Circle Background */}
      <Circle 
        cx="50" 
        cy="50" 
        r="45" 
        fill="url(#grad1)" 
      />

      {/* Cute "Play" Triangle Icon (Media representation) */}
      <Path 
        d="M40 32 L70 50 L40 68 Z" 
        fill="#FFFFFF" 
        stroke="#FFFFFF" 
        strokeWidth="2" 
        strokeLinejoin="round"
      />

      {/* Cute Sparkle on top right */}
      <Path 
        d="M78 15 L80 10 L82 15 L87 17 L82 19 L80 24 L78 19 L73 17 Z" 
        fill="#FFD700" // Gold sparkle
      />
    </Svg>
  );
};

export default function App() {
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSplashVisible(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleAuth = () => {
    if (isLogin) {
      Alert.alert("Login Attempt", `Email: ${email}\nPass: ${password}`);
    } else {
      Alert.alert("Signup Attempt", `User: ${username}\nEmail: ${email}`);
    }
  };

  const handleGoogleAuth = () => {
    Alert.alert("Google Auth", "Google Sign Up triggered");
  };

  // --- SPLASH SCREEN ---
  if (isSplashVisible) {
    return (
      <LinearGradient 
        colors={['#68DEC2', '#A09BDA']} 
        style={styles.gradientContainer}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.splashContent}>
          <Logo size={120} />
          <Text style={styles.logoText}>NMedia</Text>
          <Text style={styles.splashSubtext}>Connect. Share. Inspire.</Text>
        </View>
      </LinearGradient>
    );
  }

  // --- AUTH SCREEN ---
  return (
    <View style={styles.mainContainer}>
      {/* Top Gradient Header */}
      <LinearGradient 
        colors={['#68DEC2', '#A09BDA']} 
        style={styles.authHeader}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Logo placed in the curve header */}
        <View style={{ alignItems: 'center', marginTop: 20 }}>
            <Logo size={80} />
        </View>
      </LinearGradient>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.formContainer}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          <Text style={styles.welcomeText}>
            {isLogin ? 'Welcome Back!' : 'Create Account'}
          </Text>

          {/* Username Input */}
          {!isLogin && (
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Username</Text>
              <TextInput
                style={styles.input}
                placeholder="Choose a username"
                placeholderTextColor="#aaa"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
              />
            </View>
          )}

          {/* Email Input */}
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#aaa"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#aaa"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {/* Main Action Button */}
          <TouchableOpacity 
            style={styles.mainButton} 
            onPress={handleAuth}
          >
            <LinearGradient 
              colors={['#68DEC2', '#A09BDA']} 
              style={styles.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.buttonText}>
                {isLogin ? 'Sign In' : 'Sign Up'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Google Button */}
          <TouchableOpacity 
            style={styles.googleButton} 
            onPress={handleGoogleAuth}
          >
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>

          {/* Toggle */}
          <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
            <Text style={styles.toggleText}>
              {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  // --- Splash Screen ---
  gradientContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashContent: {
    alignItems: 'center',
  },
  logoText: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 2,
    marginTop: 15,
  },
  splashSubtext: {
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 5,
    opacity: 0.9,
  },

  // --- Auth Screen ---
  mainContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  authHeader: {
    height: 220, // Increased height slightly to fit logo nicely
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    zIndex: 1,
  },
  formContainer: {
    flex: 1,
    marginTop: -40, 
    paddingHorizontal: 30,
  },
  scrollContent: {
    paddingTop: 50, // Adjusted padding
    paddingBottom: 30,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 25,
    textAlign: 'center',
  },
  
  // Inputs
  inputWrapper: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
    fontWeight: '500',
    marginLeft: 5,
  },
  input: {
    backgroundColor: '#F9F9F9',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
    color: '#333',
  },

  // Buttons
  mainButton: {
    height: 55,
    borderRadius: 30,
    marginTop: 10,
    shadowColor: '#68DEC2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // Divider
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  dividerText: {
    marginHorizontal: 10,
    color: '#AAA',
    fontSize: 12,
  },

  // Google Button
  googleButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    height: 55,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  googleButtonText: {
    color: '#555',
    fontSize: 16,
    fontWeight: '600',
  },

  // Toggle Link
  toggleText: {
    textAlign: 'center',
    marginTop: 25,
    color: '#A09BDA',
    fontSize: 14,
    fontWeight: '600',
  },
});