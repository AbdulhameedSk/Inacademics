import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import logo from '../assets/logo.png';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        {
            id: 'ib',
            label: 'IB',
            dropdown: [
                { label: 'IB Math', link: '#ib-math' },
                { label: 'IB Physics', link: '#ib-physics' },
                { label: 'IB Chemistry', link: '#ib-chemistry' }
            ]
        },
        {
            id: 'igcse',
            label: 'IGCSE',
            dropdown: [
                { label: 'IGCSE Math', link: '#igcse-math' },
                { label: 'IGCSE Physics', link: '#igcse-physics' },
                { label: 'IGCSE Chemistry', link: '#igcse-chemistry' }
            ]
        },
        {
            id: 'icse',
            label: 'ICSE',
            dropdown: [
                { label: 'ICSE Math', link: '#icse-math' },
                { label: 'ICSE Physics', link: '#icse-physics' },
                { label: 'ICSE Chemistry', link: '#icse-chemistry' }
            ]
        },
        {
            id: 'cbse',
            label: 'CBSE',
            dropdown: [
                { label: 'CBSE Math', link: '#cbse-math' },
                { label: 'CBSE Physics', link: '#cbse-physics' },
                { label: 'CBSE Chemistry', link: '#cbse-chemistry' }
            ]
        }
    ];

    const handleMouseEnter = (id) => {
        if (window.innerWidth > 992) {
            setActiveDropdown(id);
        }
    };

    const handleMouseLeave = () => {
        if (window.innerWidth > 992) {
            setActiveDropdown(null);
        }
    };

    const handleClick = (id, e) => {
        e.preventDefault();
        if (window.innerWidth <= 992) {
            setActiveDropdown(activeDropdown === id ? null : id);
        }
    };

    // Animation variants
    const navVariants = {
        hidden: { y: -100, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 100,
                damping: 20,
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: -20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 120
            }
        }
    };

    const dropdownVariants = {
        hidden: {
            opacity: 0,
            y: -10,
            scale: 0.95,
            transition: {
                duration: 0.2
            }
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                type: 'spring',
                stiffness: 300,
                damping: 24,
                staggerChildren: 0.05
            }
        }
    };

    const dropdownItemVariants = {
        hidden: { x: -10, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1
        }
    };

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
            initial="hidden"
            animate="visible"
            variants={navVariants}
        >
            <div className="container navbar-container">
                <motion.a
                    href="#"
                    className="logo"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                >
                    <img src={logo} alt="Inacademics Logo" className="logo-image" />
                </motion.a>

                <motion.div
                    className="mobile-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.div>

                <motion.ul
                    className={`nav-links ${isOpen ? 'active' : ''}`}
                    variants={navVariants}
                >
                    {navItems.map((item, index) => (
                        <motion.li
                            key={item.id}
                            className="nav-item-container"
                            onMouseEnter={() => handleMouseEnter(item.id)}
                            onMouseLeave={handleMouseLeave}
                            variants={itemVariants}
                            custom={index}
                        >
                            <motion.a
                                href={`#${item.id}`}
                                onClick={(e) => handleClick(item.id, e)}
                                className={activeDropdown === item.id ? 'active-link' : ''}
                                whileHover={{ scale: 1.05, x: 5 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                {item.label}{' '}
                                <motion.span
                                    animate={{ rotate: activeDropdown === item.id ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                    style={{ display: 'inline-block' }}
                                >
                                    <ChevronDown size={16} />
                                </motion.span>
                            </motion.a>

                            {/* Dropdown Menu with AnimatePresence */}
                            <AnimatePresence>
                                {activeDropdown === item.id && (
                                    <motion.ul
                                        className="dropdown-menu show"
                                        variants={dropdownVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="hidden"
                                    >
                                        {item.dropdown.map((subItem, subIndex) => (
                                            <motion.li
                                                key={subIndex}
                                                variants={dropdownItemVariants}
                                            >
                                                <motion.a
                                                    href={subItem.link}
                                                    whileHover={{
                                                        x: 10,
                                                        backgroundColor: 'rgba(156, 198, 219, 0.2)'
                                                    }}
                                                    transition={{ type: 'spring', stiffness: 300 }}
                                                >
                                                    {subItem.label}
                                                </motion.a>
                                            </motion.li>
                                        ))}
                                    </motion.ul>
                                )}
                            </AnimatePresence>
                        </motion.li>
                    ))}
                    <motion.li variants={itemVariants}>
                        <motion.a
                            href="#mock"
                            whileHover={{ scale: 1.05, x: 5 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                        >
                            MOCK PAPERS <ChevronDown size={16} />
                        </motion.a>
                    </motion.li>
                    <motion.li variants={itemVariants}>
                        <motion.a
                            href="#contact"
                            className="btn btn-contact"
                            whileHover={{
                                scale: 1.05,
                                boxShadow: '0 8px 20px rgba(207, 75, 0, 0.3)'
                            }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: 'spring', stiffness: 400 }}
                        >
                            CONTACT US
                        </motion.a>
                    </motion.li>
                </motion.ul>
            </div>
        </motion.nav>
    );
};

export default Navbar;
