// Asset: bacteriophage_virus_model | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Arketip: interactive_prop | Rig: static_diorama | Vinyl Chibi Style

export const meta = {
    id: 'bacteriophage_virus_model',
    name: 'Bacteriophage Virus Model',
    pack: 'science_edu',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['educational_prop', 'laboratory_specimen', 'interactive_object'],
    sceneTags: ['virus', 'microbiology', 'biology', 'science', 'education', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 38, azimuthDeg: 42, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biomedical_teal', options: ['biomedical_teal', 'toxic_green', 'biohazard_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        icosahedronRadius: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        sheathLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.36, step: 0.04 },
        legCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasBasePlate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'T4 Phage Specimen', values: { colorway: 'biomedical_teal', accentColor: '', icosahedronRadius: 0.16, sheathLength: 0.28, legCount: 6, hasBasePlate: true, nightMode: false } },
        compact_min: { label: 'Micro Phage Core', values: { colorway: 'toxic_green', accentColor: '', icosahedronRadius: 0.12, sheathLength: 0.20, legCount: 4, hasBasePlate: false, nightMode: false } },
        grand_max: { label: 'Macro Phage Anatomy', values: { colorway: 'biohazard_orange', accentColor: '', icosahedronRadius: 0.22, sheathLength: 0.36, legCount: 8, hasBasePlate: true, nightMode: false } },
        night_or_state: { label: 'Luminous Bio-Fluorescence', values: { colorway: 'biomedical_teal', accentColor: '#00E5FF', icosahedronRadius: 0.18, sheathLength: 0.30, legCount: 6, hasBasePlate: true, nightMode: true } },
        alt_silhouette: { label: 'Mutant Toxic Strain', values: { colorway: 'toxic_green', accentColor: '#FF3B6B', icosahedronRadius: 0.16, sheathLength: 0.32, legCount: 8, hasBasePlate: false, nightMode: false } }
    },
    relatedAssets: ['golden_arcane_vortex_rune', 'golden_elixir_flask', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Parsing & Applied Options Setup
    const colorway = pick(options.colorway, ['biomedical_teal', 'toxic_green', 'biohazard_orange'], 'biomedical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rHead = clamp(options.icosahedronRadius, 0.12, 0.22, 0.16);
    const lenSheath = clamp(options.sheathLength, 0.20, 0.36, 0.28);
    const legCount = clampInt(options.legCount, 4, 8, 6);
    const hasBasePlate = options.hasBasePlate !== undefined ? Boolean(options.hasBasePlate) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, icosahedronRadius: rHead, sheathLength: lenSheath, legCount, hasBasePlate, nightMode });

    // 2. Master Palette definition (60-30-10 Rule)
    const PALETTES = {
        biomedical_teal: { primary: '#1B4D54', trim: '#64BAC2', accent: '#00E5FF', base: '#2A303A' },
        toxic_green: { primary: '#2D5A27', trim: '#86D77F', accent: '#39FF14', base: '#20241B' },
        biohazard_orange: { primary: '#692C18', trim: '#F58251', accent: '#FF5500', base: '#301A15' }
    };
    const pal = PALETTES[colorway] || PALETTES.biomedical_teal;
    const glowHex = resolveHex(accentColor, pal.accent);

    // 3. Precise Dimensions with Strict Layout
    const L = strictLayout({
        rHead,
        lenSheath,
        baseY: 0.12,                     // Kaki melepasi y = 0, badan bermula di paras dasar tapak (baseplate)
        collarH: 0.024,
        sheathSegments: 9,
        rSheathOuter: 0.045,
        rSheathInner: 0.030,
        rLegBase: 0.012,
        rLegEnd: 0.005,
        baseplateW: 0.14,
        baseplateH: 0.016
    });

    const headY = L.baseY + L.lenSheath + L.collarH * 2;

    // 4. Custom Materials Setup
    const matCapsid = makeMat('mat_phage_capsid', 'stone_mineral', { color: pal.primary, roughness: 0.45, metalness: 0.08 });
    const matTrim = makeMat('mat_phage_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.52 });
    const matBase = makeMat('mat_phage_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.05 });
    const matGlow = makeMat('mat_phage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biomedical_teal;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_phage_capsid) matByName.mat_phage_capsid.color.set(p.primary);
        if (matByName.mat_phage_trim) matByName.mat_phage_trim.color.set(p.trim);
        if (matByName.mat_phage_base) matByName.mat_phage_base.color.set(p.base);
        if (matByName.mat_phage_glow) {
            matByName.mat_phage_glow.color.set(g);
            setDayEmissive(matByName.mat_phage_glow, g, 0.45);
            setNightEmissive(matByName.mat_phage_glow, g, 1.65);
        }
    });

    // 5. Icosahedron capsid head geometry (Top Segment)
    const headGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rHead, 1));
    const headMesh = makeMesh('phage_capsid_head', headGeo, matCapsid);
    headMesh.position.set(0, headY, 0);
    animGroup.add(headMesh);
    headGeo.dispose();

    // Fluorescent core inside the Capsid
    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rHead * 0.48, 0));
    const coreMesh = makeMesh('phage_glowing_dna_core', coreGeo, matGlow, false);
    coreMesh.position.set(0, headY, 0);
    coreMesh.userData.allowFloat = true;
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // 6. Neck collar ring (Connecting Head to Sheath)
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rSheathOuter * 0.90, 0],
        [L.rSheathOuter * 1.35, L.collarH * 0.5],
        [L.rSheathOuter * 1.10, L.collarH],
        [L.rSheathOuter * 0.90, L.collarH]
    ], 16));
    const neckCollar = makeMesh('phage_neck_collar', collarGeo, matTrim);
    neckCollar.position.set(0, L.baseY + L.lenSheath, 0);
    animGroup.add(neckCollar);
    collarGeo.dispose();

    // 7. Helical Contractile Sheath (The middle cylinder stack)
    for (let s = 0; s < L.sheathSegments; s++) {
        const segY = L.baseY + (s / L.sheathSegments) * L.lenSheath;
        const segmentH = L.lenSheath / L.sheathSegments;
        const subCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rSheathInner, 0],
            [L.rSheathOuter * 1.18, segmentH * 0.3],
            [L.rSheathOuter * 1.18, segmentH * 0.7],
            [L.rSheathInner, segmentH]
        ], 14));
        const sheathRing = makeMesh(`phage_sheath_ring_${s + 1}`, subCollarGeo, (s % 2 === 0) ? matCapsid : matTrim);
        sheathRing.position.set(0, segY, 0);
        // Putaran berselang-seli sedikit untuk memberikan corak geometri berpilin (helical)
        sheathRing.rotation.y = s * 0.26;
        animGroup.add(sheathRing);
        subCollarGeo.dispose();
    }

    // 8. Baseplate (Plat Tapak Hexagonal / Bintang)
    if (hasBasePlate) {
        const baseplateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.baseplateW, 0],
            [L.baseplateW * 1.15, L.baseplateH * 0.4],
            [L.baseplateW * 0.95, L.baseplateH],
            [L.rSheathOuter, L.baseplateH],
            [0, L.baseplateH * 0.5]
        ], 6)); // 6 sisi membentuk tapak heksagon chibi bertatahkan sains
        const basePlate = makeMesh('phage_baseplate_junction', baseplateGeo, matTrim);
        basePlate.position.set(0, L.baseY - L.baseplateH, 0);
        animGroup.add(basePlate);
        baseplateGeo.dispose();
    }

    // Spikes (Duri) bawah baseplate
    const spikeGeo = makeLatheProfile([[0, 0], [0.008, 0], [0.005, -0.015], [0, -0.024]], 8);
    for (let j = 0; j < 6; j++) {
        const rad = (j / 6) * Math.PI * 2;
        const spike = makeMesh(`phage_baseplate_spike_${j + 1}`, spikeGeo, matTrim);
        spike.position.set(Math.cos(rad) * L.baseplateW * 0.85, L.baseY - L.baseplateH, Math.sin(rad) * L.baseplateW * 0.85);
        animGroup.add(spike);
    }
    spikeGeo.dispose();

    // 9. Flexible Tail Fibres / Legs (Organik bertutup sendi logam)
    for (let i = 0; i < legCount; i++) {
        const angle = (i / legCount) * Math.PI * 2 + 0.15;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);

        // Kawalan titik pendaratan kaki (flat on y = 0)
        const pA = [cosA * L.rSheathOuter * 1.25, L.baseY - L.baseplateH * 0.5, sinA * L.rSheathOuter * 1.25]; // Bersambung dengan baseplate
        const pB = [cosA * L.baseplateW * 1.55, L.baseY * 1.45, sinA * L.baseplateW * 1.55];               // Sendi lutut melengkung ke atas
        const pC = [cosA * L.baseplateW * 2.45, 0.0, sinA * L.baseplateW * 2.45];                         // Menapak pada lantai y = 0

        // Anggota 1: Peha (Baseplate ke Lutut)
        const femurGeo = makeTaperedTube([pA, pB], [L.rLegBase, L.rLegBase * 0.72], 6, 6);
        const femur = makeMesh(`phage_femur_leg_${i + 1}`, femurGeo, matCapsid);
        animGroup.add(femur);
        femurGeo.dispose();

        // Sendi Lutut (Logam bulat bercahaya)
        const kneeGeo = makeFaceted(new THREE.SphereGeometry(L.rLegBase * 1.15, 8, 6));
        const knee = makeMesh(`phage_knee_joint_${i + 1}`, kneeGeo, matTrim);
        knee.position.set(pB[0], pB[1], pB[2]);
        animGroup.add(knee);
        kneeGeo.dispose();

        // Anggota 2: Betis Kaki (Lutut ke Lantai)
        const tibiaGeo = makeTaperedTube([pB, pC], [L.rLegBase * 0.65, L.rLegEnd], 8, 6);
        const tibia = makeMesh(`phage_tibia_leg_${i + 1}`, tibiaGeo, matTrim);
        animGroup.add(tibia);
        tibiaGeo.dispose();
    }

    // 10. Sockets & Colliders Setup
    addSocket('virus_injector_tip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'injector' });
    addAutoCollider(animGroup, { name: 'col_phage_capsid', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}