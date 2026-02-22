"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Droplets,
    ShowerHead,
    Maximize,
    Stethoscope,
    Users,
    UserCheck,
    UserX,
    Baby,
    Calculator as CalcIcon,
    RotateCcw,
    Utensils,
    Home,
    ShieldCheck,
    Truck,
    Thermometer,
    Trash2,
    Bug,
    HandMetal,
    GraduationCap,
    Bed,
    Fuel,
    Pill,
    Syringe,
    HeartPulse,
    DoorOpen,
    BadgeCheck,
    ChevronDown,
    ChevronUp,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

/* ── Interfaces ── */
interface CalculationResults {
    // === WASH ===
    waterPerDay: number;
    waterStorage: number;
    waterPoints: number;
    toilets: number;
    toiletsWomen: number;
    toiletsMen: number;
    showers: number;
    handwashStations: number;
    wasteContainers: number;
    drainageArea: number;

    // === Shelter ===
    livingSpace: number;
    campArea: number;
    shelterKits: number;
    blankets: number;
    sleepingMats: number;
    cookingSets: number;

    // === Food ===
    caloriesPerDay: number;
    totalCalories: number;
    proteinPerDay: number;
    fatPerDay: number;
    feedingCentres: number;

    // === Health ===
    healthCentres: number;
    hospitalBeds: number;
    healthWorkers: number;
    clinicalStaff: number;
    ambulances: number;
}

interface SectorConfig {
    id: string;
    title: string;
    icon: React.ReactNode;
    color: string;
    bgColor: string;
    borderColor: string;
}

/* ── Standard item config ── */
interface StandardItem {
    label: string;
    value: number;
    unit: string;
    formula: string;
    icon: React.ReactNode;
    sector: string;
}

/* ── Component ── */
export default function CalculatorPage() {
    const { t, language } = useLanguage();
    const [population, setPopulation] = useState<number>(0);
    const [males, setMales] = useState<number>(0);
    const [females, setFemales] = useState<number>(0);
    const [boys, setBoys] = useState<number>(0);
    const [girls, setGirls] = useState<number>(0);
    const [infants, setInfants] = useState<number>(0);
    const [households, setHouseholds] = useState<number>(0);
    const [expandedSectors, setExpandedSectors] = useState<Record<string, boolean>>({
        wash: true,
        shelter: true,
        food: true,
        health: true,
    });

    const total = population || (males + females + boys + girls + infants);
    const hh = households || Math.ceil(total / 5); // avg 5 per household

    const results: CalculationResults = {
        // WASH
        waterPerDay: total * 15,
        waterStorage: hh * 2,
        waterPoints: Math.ceil(total / 250),
        toilets: Math.ceil(total / 20),
        toiletsWomen: Math.ceil((females + girls) / 20) * 3,
        toiletsMen: Math.ceil((males + boys) / 20),
        showers: Math.ceil(total / 50),
        handwashStations: Math.ceil(total / 50),
        wasteContainers: Math.ceil(hh / 10),
        drainageArea: Math.ceil(total / 500) * 30,

        // Shelter
        livingSpace: total * 3.5,
        campArea: total * 45,
        shelterKits: hh,
        blankets: total * 2,
        sleepingMats: total,
        cookingSets: hh,

        // Food
        caloriesPerDay: 2100,
        totalCalories: total * 2100,
        proteinPerDay: total * 53,
        fatPerDay: total * 40,
        feedingCentres: Math.ceil(total / 10000),

        // Health
        healthCentres: Math.ceil(total / 10000),
        hospitalBeds: Math.ceil(total / 5000),
        healthWorkers: Math.ceil(total / 1000),
        clinicalStaff: Math.ceil((total / 10000) * 22),
        ambulances: Math.ceil(total / 50000),
    };

    const handleReset = useCallback(() => {
        setPopulation(0);
        setMales(0);
        setFemales(0);
        setBoys(0);
        setGirls(0);
        setInfants(0);
        setHouseholds(0);
    }, []);

    const formatNumber = (num: number): string => {
        return new Intl.NumberFormat(language === "ar" ? "ar-EG" : "en-US").format(num);
    };

    const toggleSector = (id: string) => {
        setExpandedSectors((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    /* ── Sectors ── */
    const sectors: SectorConfig[] = [
        {
            id: "wash",
            title: t.calculator.sectors.wash,
            icon: <Droplets className="w-6 h-6" />,
            color: "#0288D1",
            bgColor: "rgba(2, 136, 209, 0.08)",
            borderColor: "rgba(2, 136, 209, 0.25)",
        },
        {
            id: "shelter",
            title: t.calculator.sectors.shelter,
            icon: <Home className="w-6 h-6" />,
            color: "#E65100",
            bgColor: "rgba(230, 81, 0, 0.08)",
            borderColor: "rgba(230, 81, 0, 0.25)",
        },
        {
            id: "food",
            title: t.calculator.sectors.food,
            icon: <Utensils className="w-6 h-6" />,
            color: "#2E7D32",
            bgColor: "rgba(46, 125, 50, 0.08)",
            borderColor: "rgba(46, 125, 50, 0.25)",
        },
        {
            id: "health",
            title: t.calculator.sectors.health,
            icon: <Stethoscope className="w-6 h-6" />,
            color: "#C62828",
            bgColor: "rgba(198, 40, 40, 0.08)",
            borderColor: "rgba(198, 40, 40, 0.25)",
        },
    ];

    /* ── Standards items grouped by sector ── */
    const getStandardItems = (): Record<string, StandardItem[]> => ({
        wash: [
            { label: t.calculator.items.waterPerDay, value: results.waterPerDay, unit: t.calculator.units.litersPerDay, formula: t.calculator.formulas.water, icon: <Droplets className="w-5 h-5" />, sector: "wash" },
            { label: t.calculator.items.waterPoints, value: results.waterPoints, unit: t.calculator.units.waterPoint, formula: t.calculator.formulas.waterPoints, icon: <Droplets className="w-5 h-5" />, sector: "wash" },
            { label: t.calculator.items.waterStorage, value: results.waterStorage, unit: t.calculator.units.container, formula: t.calculator.formulas.waterStorage, icon: <Fuel className="w-5 h-5" />, sector: "wash" },
            { label: t.calculator.items.toilets, value: results.toilets, unit: t.calculator.units.toilet, formula: t.calculator.formulas.toilets, icon: <ShowerHead className="w-5 h-5" />, sector: "wash" },
            { label: t.calculator.items.toiletsWomen, value: results.toiletsWomen, unit: t.calculator.units.toilet, formula: t.calculator.formulas.toiletsWomen, icon: <UserCheck className="w-5 h-5" />, sector: "wash" },
            { label: t.calculator.items.toiletsMen, value: results.toiletsMen, unit: t.calculator.units.toilet, formula: t.calculator.formulas.toiletsMen, icon: <UserX className="w-5 h-5" />, sector: "wash" },
            { label: t.calculator.items.showers, value: results.showers, unit: t.calculator.units.shower, formula: t.calculator.formulas.showers, icon: <ShowerHead className="w-5 h-5" />, sector: "wash" },
            { label: t.calculator.items.handwashStations, value: results.handwashStations, unit: t.calculator.units.station, formula: t.calculator.formulas.handwash, icon: <HandMetal className="w-5 h-5" />, sector: "wash" },
            { label: t.calculator.items.wasteContainers, value: results.wasteContainers, unit: t.calculator.units.container, formula: t.calculator.formulas.waste, icon: <Trash2 className="w-5 h-5" />, sector: "wash" },
            { label: t.calculator.items.drainageArea, value: results.drainageArea, unit: t.calculator.units.sqm, formula: t.calculator.formulas.drainage, icon: <Bug className="w-5 h-5" />, sector: "wash" },
        ],
        shelter: [
            { label: t.calculator.items.livingSpace, value: results.livingSpace, unit: t.calculator.units.sqm, formula: t.calculator.formulas.livingSpace, icon: <Maximize className="w-5 h-5" />, sector: "shelter" },
            { label: t.calculator.items.campArea, value: results.campArea, unit: t.calculator.units.sqm, formula: t.calculator.formulas.campArea, icon: <Maximize className="w-5 h-5" />, sector: "shelter" },
            { label: t.calculator.items.shelterKits, value: results.shelterKits, unit: t.calculator.units.kit, formula: t.calculator.formulas.shelterKit, icon: <Home className="w-5 h-5" />, sector: "shelter" },
            { label: t.calculator.items.blankets, value: results.blankets, unit: t.calculator.units.blanket, formula: t.calculator.formulas.blankets, icon: <Bed className="w-5 h-5" />, sector: "shelter" },
            { label: t.calculator.items.sleepingMats, value: results.sleepingMats, unit: t.calculator.units.mat, formula: t.calculator.formulas.mats, icon: <Bed className="w-5 h-5" />, sector: "shelter" },
            { label: t.calculator.items.cookingSets, value: results.cookingSets, unit: t.calculator.units.kit, formula: t.calculator.formulas.cooking, icon: <Utensils className="w-5 h-5" />, sector: "shelter" },
        ],
        food: [
            { label: t.calculator.items.caloriesPerDay, value: results.caloriesPerDay, unit: t.calculator.units.kcalPerDay, formula: t.calculator.formulas.calories, icon: <Utensils className="w-5 h-5" />, sector: "food" },
            { label: t.calculator.items.totalCalories, value: results.totalCalories, unit: t.calculator.units.kcalPerDay, formula: t.calculator.formulas.totalCalories, icon: <Thermometer className="w-5 h-5" />, sector: "food" },
            { label: t.calculator.items.proteinPerDay, value: results.proteinPerDay, unit: t.calculator.units.grams, formula: t.calculator.formulas.protein, icon: <Pill className="w-5 h-5" />, sector: "food" },
            { label: t.calculator.items.fatPerDay, value: results.fatPerDay, unit: t.calculator.units.grams, formula: t.calculator.formulas.fat, icon: <Pill className="w-5 h-5" />, sector: "food" },
            { label: t.calculator.items.feedingCentres, value: results.feedingCentres, unit: t.calculator.units.center, formula: t.calculator.formulas.feeding, icon: <HeartPulse className="w-5 h-5" />, sector: "food" },
        ],
        health: [
            { label: t.calculator.items.healthCentres, value: results.healthCentres, unit: t.calculator.units.center, formula: t.calculator.formulas.healthCenter, icon: <Stethoscope className="w-5 h-5" />, sector: "health" },
            { label: t.calculator.items.hospitalBeds, value: results.hospitalBeds, unit: t.calculator.units.bed, formula: t.calculator.formulas.hospital, icon: <Bed className="w-5 h-5" />, sector: "health" },
            { label: t.calculator.items.healthWorkers, value: results.healthWorkers, unit: t.calculator.units.worker, formula: t.calculator.formulas.healthWorker, icon: <UserCheck className="w-5 h-5" />, sector: "health" },
            { label: t.calculator.items.clinicalStaff, value: results.clinicalStaff, unit: t.calculator.units.staff, formula: t.calculator.formulas.clinical, icon: <Syringe className="w-5 h-5" />, sector: "health" },
            { label: t.calculator.items.ambulances, value: results.ambulances, unit: t.calculator.units.ambulance, formula: t.calculator.formulas.ambulance, icon: <Truck className="w-5 h-5" />, sector: "health" },
        ],
    });

    const standardItems = getStandardItems();

    /* ── Input field config ── */
    const inputFields = [
        { label: t.calculator.inputs.population, value: population, setter: setPopulation, icon: <Users className="w-5 h-5" />, color: "#E65100", placeholder: t.calculator.inputs.placeholders.population },
        { label: t.calculator.inputs.males, value: males, setter: setMales, icon: <UserCheck className="w-5 h-5" />, color: "#1565C0", placeholder: t.calculator.inputs.placeholders.males },
        { label: t.calculator.inputs.females, value: females, setter: setFemales, icon: <UserX className="w-5 h-5" />, color: "#AD1457", placeholder: t.calculator.inputs.placeholders.females },
        { label: t.calculator.inputs.boys, value: boys, setter: setBoys, icon: <GraduationCap className="w-5 h-5" />, color: "#1565C0", placeholder: t.calculator.inputs.placeholders.boys },
        { label: t.calculator.inputs.girls, value: girls, setter: setGirls, icon: <GraduationCap className="w-5 h-5" />, color: "#AD1457", placeholder: t.calculator.inputs.placeholders.girls },
        { label: t.calculator.inputs.infants, value: infants, setter: setInfants, icon: <Baby className="w-5 h-5" />, color: "#00897B", placeholder: t.calculator.inputs.placeholders.infants },
        { label: t.calculator.inputs.households, value: households, setter: setHouseholds, icon: <Home className="w-5 h-5" />, color: "#6A1B9A", placeholder: t.calculator.inputs.placeholders.households },
    ];

    return (
        <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #FFF3E0 0%, #ffffff 50%, #E3F2FD 100%)" }}>
            {/* Header */}
            <motion.section
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="py-10 px-4 text-center"
            >
                <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full mb-4"
                    style={{ background: "linear-gradient(135deg, #E65100, #BF360C)" }}>
                    <CalcIcon className="w-6 h-6 text-white" />
                    <span className="text-white font-bold text-lg">{t.calculator.title}</span>
                </div>
                <p className="text-gray-600 max-w-2xl mx-auto text-sm mt-2">
                    {t.calculator.emptyState.desc}
                </p>
            </motion.section>

            <div className="max-w-7xl mx-auto px-4 pb-16">
                {/* ── Input Section ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border p-4 sm:p-6 mb-6 sm:mb-10"
                    style={{ borderColor: "rgba(230, 81, 0, 0.2)" }}
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                        {inputFields.map((field, i) => (
                            <div key={i} className="space-y-1">
                                <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-600">
                                    <span style={{ color: field.color }}>{field.icon}</span>
                                    {field.label}
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    value={field.value || ""}
                                    onChange={(e) => field.setter(Number(e.target.value) || 0)}
                                    placeholder={field.placeholder}
                                    className={`w-full px-3 py-2.5 rounded-xl border-2 text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 text-${language === 'ar' ? 'right' : 'left'}`}
                                    style={{
                                        borderColor: "rgba(0,0,0,0.1)",
                                        background: "rgba(0,0,0,0.02)",
                                    }}
                                    onFocus={(e) => {
                                        e.target.style.borderColor = field.color;
                                        e.target.style.background = "white";
                                    }}
                                    onBlur={(e) => {
                                        e.target.style.borderColor = "rgba(0,0,0,0.1)";
                                        e.target.style.background = "rgba(0,0,0,0.02)";
                                    }}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Summary bar + reset */}
                    <div className="flex flex-col sm:flex-row items-center justify-between mt-5 pt-4 border-t gap-4 sm:gap-0" style={{ borderColor: "rgba(0,0,0,0.08)" }}>
                        <div className="flex items-center gap-6 text-sm">
                            <span className="font-bold" style={{ color: "#E65100" }}>
                                👥 {t.calculator.totalPeople.replace("{count}", formatNumber(total))}
                            </span>
                            <span className="text-gray-500">
                                🏠 {t.calculator.totalHouseholds.replace("{count}", formatNumber(hh))}
                            </span>
                        </div>
                        <button
                            onClick={handleReset}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
                            style={{ background: "#FBE9E7", color: "#BF360C" }}
                        >
                            <RotateCcw className="w-4 h-4" />
                            {t.calculator.resetBtn}
                        </button>
                    </div>
                </motion.div>

                {/* ── Results by Sector ── */}
                <AnimatePresence>
                    {total > 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-6"
                        >
                            {sectors.map((sector, sIdx) => (
                                <motion.div
                                    key={sector.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: sIdx * 0.12, duration: 0.5 }}
                                    className="rounded-2xl overflow-hidden shadow-lg border"
                                    style={{ borderColor: sector.borderColor, background: "white" }}
                                >
                                    {/* Sector header - clickable */}
                                    <button
                                        onClick={() => toggleSector(sector.id)}
                                        className="w-full flex items-center justify-between px-6 py-4 transition-colors duration-200"
                                        style={{ background: sector.bgColor }}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="p-2 rounded-xl text-white shadow-md"
                                                style={{ background: sector.color }}
                                            >
                                                {sector.icon}
                                            </div>
                                            <h2 className="text-lg font-bold" style={{ color: sector.color }}>
                                                {sector.title}
                                            </h2>
                                            <span className="text-xs px-3 py-1 rounded-full font-semibold" style={{ background: sector.color + "20", color: sector.color }}>
                                                {standardItems[sector.id].length}
                                            </span>
                                        </div>
                                        <div style={{ color: sector.color }}>
                                            {expandedSectors[sector.id] ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                        </div>
                                    </button>

                                    {/* Cards grid */}
                                    <AnimatePresence>
                                        {expandedSectors[sector.id] && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 p-5">
                                                    {standardItems[sector.id].map((item, i) => (
                                                        <motion.div
                                                            key={i}
                                                            initial={{ opacity: 0, scale: 0.9 }}
                                                            animate={{ opacity: 1, scale: 1 }}
                                                            transition={{ delay: i * 0.05, duration: 0.3 }}
                                                            className="group relative rounded-xl border-2 p-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-default"
                                                            style={{
                                                                borderColor: sector.borderColor,
                                                                background: "linear-gradient(135deg, white 0%, " + sector.bgColor + " 100%)",
                                                            }}
                                                        >
                                                            {/* Icon */}
                                                            <div className="flex items-center gap-2 mb-3">
                                                                <div className="p-1.5 rounded-lg" style={{ background: sector.color + "15", color: sector.color }}>
                                                                    {item.icon}
                                                                </div>
                                                                <h3 className="text-xs font-bold text-gray-700 leading-tight">{item.label}</h3>
                                                            </div>

                                                            {/* Value */}
                                                            <div className="text-2xl font-black mb-1" style={{ color: sector.color }}>
                                                                {formatNumber(item.value)}
                                                            </div>
                                                            <div className="text-xs font-medium text-gray-500 mb-2">
                                                                {item.unit}
                                                            </div>

                                                            {/* Formula tag */}
                                                            <div
                                                                className="text-[10px] font-medium px-2 py-1 rounded-lg inline-block"
                                                                style={{ background: sector.color + "10", color: sector.color }}
                                                            >
                                                                📐 {item.formula}
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))}

                            {/* ── Grand Summary ── */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6, duration: 0.5 }}
                                className="rounded-2xl p-6 shadow-xl border"
                                style={{
                                    background: "linear-gradient(135deg, #E65100 0%, #BF360C 100%)",
                                    borderColor: "rgba(230,81,0,0.3)",
                                }}
                            >
                                <h3 className="text-white text-lg font-bold mb-4 text-center">{t.calculator.summaryTitle}</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                                    {[
                                        { label: t.calculator.items.waterPerDay, value: `${formatNumber(results.waterPerDay)} ${t.calculator.units.litersPerDay}`, icon: "💧" },
                                        { label: t.calculator.items.toilets, value: `${formatNumber(results.toilets)}`, icon: "🚻" },
                                        { label: t.calculator.items.livingSpace, value: `${formatNumber(results.livingSpace)} ${t.calculator.units.sqm}`, icon: "🏠" },
                                        { label: t.calculator.items.healthCentres, value: `${formatNumber(results.healthCentres)}`, icon: "🏥" },
                                        { label: t.calculator.items.hospitalBeds, value: `${formatNumber(results.hospitalBeds)}`, icon: "🛏️" },
                                        { label: t.calculator.items.healthWorkers, value: `${formatNumber(results.healthWorkers)}`, icon: "👨‍⚕️" },
                                        { label: t.calculator.items.shelterKits, value: `${formatNumber(results.shelterKits)}`, icon: "⛺" },
                                        { label: t.calculator.items.blankets, value: `${formatNumber(results.blankets)}`, icon: "🧣" },
                                        { label: t.calculator.items.totalCalories, value: `${formatNumber(results.totalCalories)} ${t.calculator.units.kcal}`, icon: "🍽️" },
                                        { label: t.calculator.items.waterPoints, value: `${formatNumber(results.waterPoints)}`, icon: "🚰" },
                                        { label: t.calculator.items.showers, value: `${formatNumber(results.showers)}`, icon: "🚿" },
                                        { label: t.calculator.items.feedingCentres, value: `${formatNumber(results.feedingCentres)}`, icon: "🥗" },
                                    ].map((item, i) => (
                                        <div
                                            key={i}
                                            className="bg-white/15 backdrop-blur-sm rounded-xl p-3 text-center hover:bg-white/25 transition-colors duration-200"
                                        >
                                            <div className="text-2xl mb-1">{item.icon}</div>
                                            <div className="text-white text-sm font-black">{item.value}</div>
                                            <div className="text-white/70 text-[10px] font-medium">{item.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Reference note */}
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                className="text-center text-xs text-gray-400 pb-4"
                            >
                                📚 {t.calculator.reference}
                            </motion.p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Empty state */}
                {total === 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-20"
                    >
                        <div className="text-6xl mb-6">🔢</div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{t.calculator.emptyState.title}</h3>
                        <p className="text-gray-500 text-sm max-w-md mx-auto">
                            {t.calculator.emptyState.desc}
                        </p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
