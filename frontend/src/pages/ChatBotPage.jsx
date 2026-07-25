import React, { useState, useEffect, useRef } from "react";
import { FaMapMarkedAlt, FaSuitcase, FaCalendarAlt, FaInfoCircle, FaPlaneDeparture, FaEye, FaGlobe, FaSearch, FaPaperPlane, FaTimes, FaCommentDots, FaMicrophone, FaStop } from "react-icons/fa";
// Assuming you have components like NavbarLogged and Footer imported from their respective paths.
import NavbarLogged from "../components/Header/NavbarLogged";
import Footer from "../components/Footer/Footer";

// --- PLACEHOLDER ASSETS & CONFIGURATION ---
const profilePic = "https://via.placeholder.com/90/FDCB58/1e1e2f?text=P";
// The key is passed as a prop to the ChatBot component
const YOUR_UNSPLASH_DEMO_ACCESS_KEY = "10DjHy2PtSoy2WUNBXKKaVZadiuH0HfAw2Dqtw3WeEk"; 

// --- Constants for Unified Styling ---
const COLOR_PRIMARY = "#FDCB58"; // Yellow/Gold
const COLOR_SECONDARY = "#1e1e2f"; // Dark Black/Navy
const COLOR_BACKGROUND = "#f8f9fa"; // Light Gray Background
const COLOR_CARD_BG = "#ffffff"; // White Card Background
const COLOR_TEXT = "#343a40"; // Primary Text Color
const COLOR_LIGHT_TEXT = "#6c757d"; // Secondary Text Color
const COLOR_ACCENT_RED = "#dc3545"; // For Microphone Active State

// =========================================================================
// --- 1. CSS Styles (Inserted as a Style Tag for Demonstration) ---
// =========================================================================
const GlobalChatStyles = () => (
    <style dangerouslySetInnerHTML={{ __html: `
        /* Keyframes for the dramatic Floating Action Button (FAB) */
        @keyframes spinPulse {
            0% {
                transform: rotate(0deg) scale(1);
                box-shadow: 0 0 0 0 rgba(253, 203, 88, 0.7);
            }
            50% {
                transform: rotate(180deg) scale(1.1);
                box-shadow: 0 0 0 10px rgba(253, 203, 88, 0);
            }
            100% {
                transform: rotate(360deg) scale(1);
                box-shadow: 0 0 0 0 rgba(253, 203, 88, 0.7);
            }
        }

        /* Keyframes for the chatbox pop-up animation */
        @keyframes popIn {
            0% {
                opacity: 0;
                transform: translate(20px, 20px) scale(0.5);
            }
            80% {
                transform: translate(0, 0) scale(1.05);
            }
            100% {
                opacity: 1;
                transform: translate(0, 0) scale(1);
            }
        }

        .chat-button-fab {
            animation: spinPulse 2s infinite ease-in-out;
            transition: background-color 0.3s, transform 0.3s;
        }

        .chat-box {
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s ease-in-out, transform 0.3s ease-in-out;
        }

        .chat-box.open {
            opacity: 1;
            pointer-events: auto;
            animation: popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; /* Cubic-bezier for a 'pop' effect */
        }
    ` }} />
);


// =========================================================================
// --- 2. ChatBot Component Logic (Extracted for Clarity) ---
// =========================================================================

// --- EXPANDED KNOWLEDGE BASE (Includes more greetings) ---
const knowledgeBase = [
    // --- EXPANDED GREETINGS AND COMMON PHRASES (For reliable matching) ---
    { question: "hi", answer: "Hello! I'm your TripTrek Assistant, ready to help you plan your next great adventure! What's on your mind today?" },
    { question: "hello", answer: "Hi there! I'm your TripTrek AI Assistant. I can help you with travel tips and planning. Ask away!" },
    { question: "hey", answer: "Hey! Glad you stopped by. How can I assist you with your travel plans?" },
    { question: "good morning", answer: "Good morning! Ready to plan a trip? Let me know where you're dreaming of going!" },
    { question: "good evening", answer: "Good evening! If you're planning your next adventure before bed, I'm here to help." },
    { question: "thank you", answer: "You're welcome! Happy to help you on your journey. Don't forget to check out the MapView feature!" },
    { question: "thanks", answer: "No problem at all! Feel free to ask another question about destinations or packing." },
    { question: "what's up", answer: "Not much, just waiting to help you book your next flight or trek! What's the plan?" },

    // --- ORIGINAL Q&A ENTRIES (Keep all the rest) ---
    { question: "how are you", answer: "I'm a travel AI, always ready to help you plan! How can I assist you today?" },
    { question: "what can you do", answer: "I can help you plan itineraries, offer travel tips, suggest destinations, and answer common travel questions. Try asking about a place or a trek!" },
    { question: "what is an itinerary", answer: "An itinerary is a detailed plan for a journey, including places to be visited and when. It keeps your trip organized and on track." },
    { question: "how do i start planning a trip", answer: "Click the 'Itinerary Planner' card or the 'Start Planning a New Adventure Now!' button. You'll enter your destination and dates there." },
    { question: "what is a staycation", answer: "A staycation is a holiday spent in one's home country or local area rather than abroad. It's a great way to save money and explore nearby hidden gems!" },
    { question: "how to avoid jet lag", answer: "Try adjusting your sleep schedule a few days before departure, stay hydrated on the flight, and expose yourself to natural sunlight immediately upon arrival." },
    { question: "how much should I budget for travel", answer: "Budgeting depends on your destination and travel style. Research average daily costs for food, accommodation, and transportation in your location." },
    { question: "what documents do I need for international travel", answer: "You typically need a valid passport, a visa (depending on the country), and proof of onward travel. Always check specific requirements." },
    { question: "what is travel insurance", answer: "Travel insurance protects you against financial risks and losses associated with traveling, such as medical emergencies, trip cancellations, and lost luggage." },
    { question: "best way to pack light", answer: "Use packing cubes, roll your clothes, wear your heaviest items (like boots), and stick to mix-and-match neutral colors." },
    { question: "how to find cheap flights", answer: "Be flexible with your dates, use flight comparison sites (like Google Flights or Skyscanner), and consider flying into/out of secondary airports." },
    { question: "what should I do if my flight is canceled", answer: "Contact your airline immediately. Ask about rebooking, meal vouchers, and accommodation if the delay is overnight. Know your passenger rights!" },
    { question: "tipping etiquette in Europe", answer: "Tipping varies, but generally, 5-10% in restaurants is acceptable, or simply rounding up the bill. It's less common than in the US." },
    { question: "what is considered rude in Japan", answer: "Tipping is often seen as rude. Don't stick chopsticks upright in your rice bowl, and avoid talking loudly on public transport." },
    { question: "how to greet people in Thailand", answer: "The traditional greeting is the 'Wai,' a prayer-like gesture with a slight bow. A smile is always appreciated!" },
    { question: "what currency does Mexico use", answer: "Mexico uses the Mexican Peso (MXN)." },
    { question: "what to do if my passport is lost", answer: "Immediately contact your country's embassy or consulate in the area. They will guide you through getting an emergency temporary passport." },
    { question: "travel vaccinations needed", answer: "This depends entirely on your destination. Consult a travel doctor for advice on Typhoid, Hep A, and others." },
    { question: "is tap water safe to drink in Italy", answer: "Yes, tap water is generally safe to drink across Italy, but avoid public fountains unless marked 'potabile' (drinkable)." },
    { question: "safety tips for big cities", answer: "Keep valuables secure, be aware of your surroundings, and avoid isolated areas late at night. Only use licensed transport." },
    { question: "best apps for travelers", answer: "Google Translate (for language), Google Maps/Citymapper (for navigation), and an offline currency converter are essential." },
    { question: "how to use my phone abroad", answer: "Check with your carrier for international plans, or consider buying a local SIM card or a portable Wi-Fi hotspot upon arrival." },
    { question: "what is shoulder season travel", answer: "Shoulder season refers to the periods between the high and low seasons (typically spring and fall). It offers good weather, fewer crowds, and lower prices." },
    { question: "is it better to use cash or credit cards abroad", answer: "Use credit cards that charge no foreign transaction fees for major purchases and withdraw local cash from an ATM (at a bank) for smaller expenses." },
    { question: "how to rent a car in a foreign country", answer: "You typically need a driver's license, a credit card, and sometimes an International Driving Permit (IDP). Check local driving laws and insurance coverage." },
    { question: "what is glamping", answer: "Glamping is a form of camping involving accommodation and facilities more luxurious than traditional camping. It's 'glamorous camping.'" },
    { question: "best way to meet locals while traveling", answer: "Stay in hostels, use local tour guides, take a cooking class, or use apps like Meetup to join local activities." },
    { question: "how long is the flight to Australia from the US", answer: "Flights from the West Coast of the US (like LA) to Australia (like Sydney) typically range from 14 to 16 hours, not including layovers." },
    { question: "is Airbnb safe", answer: "Airbnb is generally safe, but always check reviews of the host and the property thoroughly before booking. Use the platform's messaging system." },
    { question: "tips for first-time backpackers", answer: "Start light, don't over-schedule, book your first night's accommodation, and invest in a quality backpack." },
    { question: "what's the best time to visit Paris", answer: "The best times are spring (April to June) and autumn (September to October) for pleasant weather and fewer crowds than summer." },
    { question: "how to get cheap train tickets in Europe", answer: "Book your tickets several months in advance, look for rail passes, and travel during off-peak times." },
    { question: "is Vietnam cheap to travel", answer: "Yes, Vietnam is very affordable for travelers, with low costs for food, accommodation, and local transport. It offers excellent value." },
    { question: "must-try foods in Thailand", answer: "You must try Pad Thai, Green Curry, Tom Yum Soup, and Mango Sticky Rice." },
    { question: "best places for solo female travel", answer: "Iceland, New Zealand, Costa Rica, Finland, and Japan are highly recommended for solo female travelers due to low crime rates and excellent infrastructure." },
    { question: "best places to trek in the world", answer: "The most popular treks include Everest Base Camp (Nepal), Inca Trail (Peru), Torres del Paine (Chile), and the Annapurna Circuit (Nepal)." },
    { question: "where should I go for a beach vacation", answer: "For turquoise waters, try the Maldives or the Greek Islands. For surfing, check out Costa Rica or Bali." },
    { question: "best cities for history buffs", answer: "Rome (Italy), Athens (Greece), Kyoto (Japan), and Cairo (Egypt) offer incredible historical sites and artifacts spanning millennia." },
    { question: "romantic getaway destinations", answer: "Paris, Santorini, Venice, or a secluded cabin in the Swiss Alps are perfect choices for a romantic trip." },
    { question: "where to travel in Europe in winter", answer: "Try visiting Christmas markets in Germany or Austria, exploring the historical sites of Rome or Athens, or skiing in the Alps." },
    { question: "best things to see in Rome", answer: "Don't miss the Colosseum, the Roman Forum, the Vatican City (St. Peter's Basilica and museums), and throwing a coin in the Trevi Fountain." },
    { question: "what to see in Tokyo", answer: "Explore the bustling Shibuya Crossing, the serene Senso-ji Temple, the tech hub of Akihabara, and the gardens of the Imperial Palace." },
    { question: "tell me about Machu Picchu", answer: "Machu Picchu is an Incan citadel set high in the Andes Mountains in Peru, built in the 15th century. You can reach it via a train or by hiking the famous Inca Trail." },
    { question: "highlights of New York City", answer: "Visit Times Square, Central Park, the Statue of Liberty, and the Metropolitan Museum of Art. Catch a Broadway show for a classic NYC experience." },
    { question: "what is special about Iceland", answer: "Iceland, the 'Land of Fire and Ice,' is famous for the Northern Lights, volcanoes, geysers, hot springs (like the Blue Lagoon), and dramatic waterfalls." },
    { question: "can I hike Everest Base Camp", answer: "Yes, the EBC trek is challenging but achievable for people with good fitness. It typically takes 12-14 days and requires careful acclimatization to the altitude." },
    { question: "show me pictures of the Taj Mahal", answer: "Searching Unsplash for breathtaking images of the Taj Mahal..." },
    { question: "show me pictures of the Swiss Alps", answer: "Searching Unsplash for stunning photos of the Swiss Alps..." },
    { question: "show me pictures of Bali beaches", answer: "Searching Unsplash for beautiful Bali beach scenes..." },
    { question: "show me photos of New York City", answer: "Searching Unsplash for iconic New York City landmarks..." },
    { question: "show me pictures of African safaris", answer: "Searching Unsplash for incredible African safari wildlife..." },
    { question: "show me photos of ancient ruins in Mexico", answer: "Searching Unsplash for images of Mayan and Aztec ruins..." },
    { question: "show me photos of Venice canals", answer: "Searching Unsplash for picturesque views of the Venice canals..." },
    { question: "show me pictures of the Eiffel Tower", answer: "Searching Unsplash for images of the Eiffel Tower in Paris..." },
];
// Utility function for robust fuzzy matching (Same as previous)
const matchQueryToAnswer = (userQuery) => {
    const userLower = userQuery.toLowerCase().trim();
    const commonWords = ["i", "want", "to", "the", "a", "an", "is", "of", "and", "or", "in", "how", "do", "me", "what", "are", "tell", "should"];
    
    const userKeywords = userLower.split(/\s+/)
        .filter(word => word.length > 2 && !commonWords.includes(word));

    for (const item of knowledgeBase) {
        const kbLower = item.question.toLowerCase();
        
        if (userKeywords.some(keyword => kbLower.includes(keyword))) {
            return item;
        }
        
        if (kbLower.includes(userLower) || userLower.includes(kbLower)) {
            return item;
        }
    }
    return null;
};


const ChatBot = ({ unsplashAccessKey, isOpen, toggleChat }) => {
    // UPDATED initialMessage: No longer mentions specific number of Q&A
    const initialMessage = { type: 'bot', text: "Hello! I'm your **TripTrek AI Assistant**! I can provide travel tips, destination ideas, and planning help. Ask me anything!", id: Date.now() };
    const [messages, setMessages] = useState([initialMessage]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [isListening, setIsListening] = useState(false); // New state for voice input
    const recognitionRef = useRef(null); // Ref for SpeechRecognition object
    const messagesEndRef = useRef(null); 

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);


    // --- Unsplash API Fetch ---
    const fetchUnsplashPhotos = async (query) => {
        // Check for access key explicitly
        if (!unsplashAccessKey || unsplashAccessKey === "YOUR_ACCESS_KEY" || !query) return null;
        
        try {
            const response = await fetch(
                `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=3&client_id=${unsplashAccessKey}`
            );
            const data = await response.json();
            
            if (response.status !== 200 || data.errors) {
                console.error("Unsplash API Error:", data.errors || "Unknown error. Check rate limits or API key.");
                return null;
            }

            return data.results.map(p => ({
                url: p.urls.small,
                alt: p.alt_description,
                photographer: p.user.name
            }));
        } catch (error) {
            console.error("Unsplash fetch failed in ChatBot:", error);
            return null; 
        }
    };


    // --- Voice Input (SpeechRecognition) Logic ---
    const startListening = () => {
        // Check for browser support
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Speech recognition is not supported in this browser. Please use Chrome or Edge.");
            return;
        }

        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = false; // Stop after one phrase
        recognition.interimResults = false;
        recognition.lang = 'en-US'; 

        recognition.onstart = () => {
            setIsListening(true);
            setInput("Listening...");
        };

        recognition.onresult = (event) => {
            const last = event.results.length - 1;
            const transcript = event.results[last][0].transcript;
            setInput(transcript);
            // Automatically send the transcribed message
            handleSend(null, transcript); 
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            setIsListening(false);
            setInput(prev => (prev === "Listening..." ? "" : prev)); // Clear only if still showing "Listening"
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognitionRef.current = recognition;
        recognition.start();
    };

    const stopListening = () => {
        if (recognitionRef.current && isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
            setInput(prev => (prev === "Listening..." ? "" : prev));
        }
    };


    // --- Main Send Handler (Used by both text and voice) ---
    const handleSend = async (e, voiceInput = null) => {
        if (e) e.preventDefault(); // Only call preventDefault if it's a form event
        
        const userMessage = voiceInput || input.trim();
        if (!userMessage || userMessage === "Listening...") return;
        
        // Stop listening if voice was used but hasn't stopped yet
        if (isListening) stopListening();

        const newUserMessage = { type: 'user', text: userMessage, id: Date.now() };
        setMessages(prev => [...prev, newUserMessage]);
        setInput(""); // Clear input field after sending
        setIsTyping(true);

        setTimeout(async () => {
            const matchedItem = matchQueryToAnswer(userMessage);

            let botResponseText = "I'm sorry, I don't have an answer for that. Try asking about a place, a trek, or ask me for a photo of a landmark!";
            let photoResults = null;

            if (matchedItem) {
                botResponseText = matchedItem.answer;
                
                if (matchedItem.question.includes("show me pictures") || matchedItem.question.includes("show me photos")) {
                    const searchQuery = userMessage.toLowerCase().replace(/show me (pictures|photos) of/i, "").trim();
                    photoResults = await fetchUnsplashPhotos(searchQuery);
                    
                    if (!photoResults) {
                        botResponseText = "I found your photo request, but I couldn't connect to the photo service. Please ensure your Unsplash Access Key is correctly configured.";
                    }
                }
            }

            const newBotMessage = {
                type: 'bot',
                text: botResponseText,
                id: Date.now() + 1,
                photos: photoResults, 
            };
            setMessages(prev => [...prev, newBotMessage]);
            setIsTyping(false);

        }, 1000);
    };

    const MessageBubble = ({ msg }) => (
        <div style={{
            display: 'flex',
            justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start',
            marginBottom: '10px'
        }}>
            <div style={{
                maxWidth: '80%',
                padding: '10px 15px',
                borderRadius: '15px',
                backgroundColor: msg.type === 'user' ? COLOR_PRIMARY : COLOR_CARD_BG,
                color: msg.type === 'user' ? COLOR_SECONDARY : COLOR_TEXT,
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                borderBottomLeftRadius: msg.type === 'bot' ? '2px' : '15px',
                borderBottomRightRadius: msg.type === 'user' ? '2px' : '15px',
            }}>
                <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{msg.text}</p>
                {msg.photos && msg.photos.length > 0 && (
                    <div style={{ marginTop: '10px', display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '5px' }}>
                        {msg.photos.map((photo, index) => (
                            <div key={index} style={{ flexShrink: 0, width: '120px' }}>
                                <img
                                    src={photo.url}
                                    alt={photo.alt}
                                    style={{ width: '100%', height: '80px', objectFit: 'cover', borderRadius: '5px' }}
                                />
                                <small style={{ display: 'block', color: COLOR_LIGHT_TEXT, fontSize: '0.7rem' }}>By {photo.photographer}</small>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <div className={`chat-box ${isOpen ? 'open' : ''}`}
            style={{
                position: 'fixed',
                bottom: '90px', 
                right: '20px',
                zIndex: 1000,
                width: '350px',
                height: '450px',
                backgroundColor: COLOR_CARD_BG,
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.2)',
                display: 'flex',
                flexDirection: 'column',
                border: `2px solid ${COLOR_PRIMARY}`,
            }}
        >
            {/* Header */}
            <div style={{ padding: '15px', background: COLOR_SECONDARY, color: COLOR_CARD_BG, borderTopLeftRadius: '13px', borderTopRightRadius: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FaPlaneDeparture color={COLOR_PRIMARY} /> TripTrek AI Assistant
                </div>
                {/* Close Button */}
                <button 
                    onClick={toggleChat} 
                    style={{ background: 'transparent', border: 'none', color: COLOR_CARD_BG, cursor: 'pointer', padding: '5px' }}
                >
                    <FaTimes size={18} />
                </button>
            </div>

            {/* Message Area */}
            <div style={{ flex: 1, padding: '15px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
                {messages.map((msg) => (
                    <MessageBubble key={msg.id} msg={msg} />
                ))}
                {isTyping && (
                    <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '10px' }}>
                        <div style={{
                            maxWidth: '80%',
                            padding: '10px 15px',
                            borderRadius: '15px',
                            backgroundColor: COLOR_CARD_BG,
                            color: COLOR_TEXT,
                            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                            fontStyle: 'italic',
                            fontSize: '0.9rem'
                        }}>
                            Typing...
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} /> {/* Scroll Target */}
            </div>

            {/* Input Form with Voice Button */}
            <form onSubmit={handleSend} style={{ padding: '10px 15px', borderTop: `1px solid #eee`, display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => isListening ? stopListening() : setInput(e.target.value)}
                    placeholder={isListening ? "Speak now..." : "Type or speak your question..."}
                    disabled={isTyping}
                    style={{
                        flex: 1,
                        padding: '10px',
                        borderRadius: '20px',
                        border: isListening ? `2px solid ${COLOR_ACCENT_RED}` : `1px solid #ccc`,
                        outlineColor: COLOR_PRIMARY,
                        fontSize: '0.9rem',
                        transition: 'border 0.3s',
                        color: isListening ? COLOR_ACCENT_RED : COLOR_TEXT
                    }}
                />
                
                {/* Microphone Button */}
                <button
                    type="button"
                    onClick={isListening ? stopListening : startListening}
                    disabled={isTyping}
                    style={{
                        padding: '10px',
                        borderRadius: '50%',
                        backgroundColor: isListening ? COLOR_ACCENT_RED : COLOR_SECONDARY,
                        color: COLOR_CARD_BG,
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background-color 0.3s, transform 0.1s',
                        transform: isListening ? 'scale(1.1)' : 'scale(1)'
                    }}
                >
                    {isListening ? <FaStop size={16} /> : <FaMicrophone size={16} />}
                </button>

                {/* Send Button */}
                <button
                    type="submit"
                    disabled={!input.trim() || isTyping || isListening || input === "Listening..."}
                    style={{
                        padding: '10px',
                        borderRadius: '50%',
                        backgroundColor: COLOR_PRIMARY,
                        color: COLOR_SECONDARY,
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: (!input.trim() || isTyping || isListening) ? 0.6 : 1
                    }}
                >
                    <FaPaperPlane size={16} />
                </button>
            </form>
        </div>
    );
};


// =========================================================================
// --- 3. Main ChatBotPage Component (FIXED) ---
// =========================================================================

const ChatBotPage = () => {
    // FIX: Define state and toggle function here, in the parent component
    const [isChatOpen, setIsChatOpen] = useState(false);
    const toggleChat = () => setIsChatOpen(prev => !prev);
    const accessKey = YOUR_UNSPLASH_DEMO_ACCESS_KEY; // Use the constant defined above

    return (
        <div style={{ minHeight: '100vh', background: COLOR_BACKGROUND }}>
            {/* Insert Global Styles for Animations */}
            <GlobalChatStyles />

            {/* You should replace these placeholders with your actual content */}
            <NavbarLogged />
            
            <main style={{ padding: '20px', minHeight: 'calc(100vh - 120px)', maxWidth: '1200px', margin: '0 auto' }}>
                <h2 style={{ color: COLOR_SECONDARY }}>
                    TripTrek Dashboard & Chat Support <FaGlobe color={COLOR_PRIMARY} />
                </h2>
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                    gap: '20px', 
                    marginTop: '30px' 
                }}>
                    {/* Placeholder Cards for Structure */}
                    <div style={{ padding: '30px', background: COLOR_CARD_BG, borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', textAlign: 'center' }}>
                        <FaMapMarkedAlt size={40} color={COLOR_PRIMARY} />
                        <h3 style={{ color: COLOR_TEXT, margin: '10px 0' }}>Itinerary Planner</h3>
                        <p style={{ color: COLOR_LIGHT_TEXT }}>Start designing your next trip.</p>
                    </div>
                    <div style={{ padding: '30px', background: COLOR_CARD_BG, borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', textAlign: 'center' }}>
                        <FaSuitcase size={40} color={COLOR_PRIMARY} />
                        <h3 style={{ color: COLOR_TEXT, margin: '10px 0' }}>My Bookings</h3>
                        <p style={{ color: COLOR_LIGHT_TEXT }}>Review all your confirmed trips.</p>
                    </div>
                    <div style={{ padding: '30px', background: COLOR_CARD_BG, borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', textAlign: 'center' }}>
                        <FaCalendarAlt size={40} color={COLOR_PRIMARY} />
                        <h3 style={{ color: COLOR_TEXT, margin: '10px 0' }}>Trip Calendar</h3>
                        <p style={{ color: COLOR_LIGHT_TEXT }}>View all upcoming travel dates.</p>
                    </div>
                </div>
                {/* Main Content Area goes here... */}
            </main>


            {/* --- FLOATING ACTION BUTTON (FAB) --- */}
            <button
                className="chat-button-fab"
                onClick={toggleChat}
                style={{
                    position: 'fixed',
                    bottom: '20px',
                    right: '20px',
                    zIndex: 1001,
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    backgroundColor: COLOR_PRIMARY,
                    color: COLOR_SECONDARY,
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                }}
            >
                {isChatOpen ? <FaTimes /> : <FaCommentDots />}
            </button>
            
            {/* Integrated ChatBot Component */}
            <ChatBot 
                unsplashAccessKey={accessKey} 
                isOpen={isChatOpen} 
                toggleChat={toggleChat} 
            />

          
        </div>
    );
};

export default ChatBotPage;