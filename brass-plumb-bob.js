// Asset: brass_plumb_bob | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Description: A precision-engineered brass plumb bob with warm-metallic tones, intricate threads, 
// a steel tip, and a woven suspension cord. Built inside the 'vinyl_chibi' (Pop Mart style) diorama aesthetic.

export const meta = {
    id: 'brass_plumb_bob',
    name: 'Brass Plumb Bob',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'interactive_prop'],
    sceneTags: ['plumb', 'tool', 'brass', 'loot', 'pickup', 'steampunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        weightClass: { type: 'number', group: 'proportion', default: 0.75, min: 0.50, max: 1.0, step: 0.05 },
        hasScrewThreads: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Plumb Bob', values: { rarity: 'epic', accentColor: '', weightClass: 0.75, hasScrewThreads: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Luthier Mini Bob', values: { rarity: 'rare', accentColor: '', weightClass: 0.50, hasScrewThreads: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Mason Grand Plummet', values: { rarity: 'legendary', accentColor: '', weightClass: 1.0, hasScrewThreads: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Spectral Luminous Plummet', values: { rarity: 'epic', accentColor: '#FF9E2C', weightClass: 0.80, hasScrewThreads: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Hexagonal Bob', values: { rarity: 'legendary', accentColor: '#00E5FF', weightClass: 0.70, hasScrewThreads: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['brass_caliper', 'artisan_survey_scope', 'gilded_transit_theodolite', 'mason_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const weightClass = clamp(options.weightClass, 0.50, 1.0, 0.75);
    const hasScrewThreads = options.hasScrewThreads !== undefined ? Boolean(options.hasScrewThreads) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, weightClass, hasScrewThreads, nightMode, scale: S });

    const PALETTES = {
        rare: { brass: '#C5A059', steel: '#7E8590', cord: '#8C5A3C' },
        epic: { brass: '#D4A24C', steel: '#B8C4D0', cord: '#A83B3B' },
        legendary: { brass: '#E6B84C', steel: '#DCE5ED', cord: '#3E5FA6' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, '#FF9E2C');

    // Layout values matching standard hand-held tool sizes (roughly 22cm total height)
    const L = strictLayout({
        S,
        rMax: 0.056 * S * weightClass,
        capH: 0.040 * S,
        bodyH: 0.120 * S * weightClass,
        tipH: 0.035 * S,
        cordL: 0.150 * S
    });

    const matBrass = makeMat('mat_bob_brass', 'metal_hardware', { 
        color: pal.brass, 
        roughness: 0.28, 
        metalness: 0.58, 
        hdrMetalness: 0.92,
        microTexture: true,
        microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_bob_steel', 'metal_hardware', { 
        color: pal.steel, 
        roughness: 0.22, 
        metalness: 0.55, 
        hdrMetalness: 0.88 
    });
    const matCord = makeMat('mat_bob_cord', 'cloth_accent', { 
        color: pal.cord, 
        roughness: 0.82, 
        metalness: 0.0, 
        microTexture: true,
        microKind: 'cloth_fold'
    });
    const matIndicatorGlow = makeMat('mat_bob_glow', 'emissive_core', {
        color: glowHex,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const clr = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_bob_brass) matByName.mat_bob_brass.color.set(p.brass);
        if (matByName.mat_bob_steel) matByName.mat_bob_steel.color.set(p.steel);
        if (matByName.mat_bob_cord) matByName.mat_bob_cord.color.set(p.cord);
        if (matByName.mat_bob_glow) {
            matByName.mat_bob_glow.color.set(clr);
            setDayEmissive(matByName.mat_bob_glow, clr, 0.20);
            setNightEmissive(matByName.mat_bob_glow, clr, 1.65);
        }
    });

    // --- MAIN BODY (Tear-Drop Plumb Structure) ---
    // Ground level y=0 at the lowest tip point. Tip sits between y=0 and y=L.tipH.
    // Main brass body sits from y=L.tipH to y=(L.tipH + L.bodyH).
    const mainBodyYStart = L.tipH;
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, mainBodyYStart],
        [L.rMax * 0.16, mainBodyYStart + L.bodyH * 0.02],
        [L.rMax * 0.52, mainBodyYStart + L.bodyH * 0.15],
        [L.rMax * 0.92, mainBodyYStart + L.bodyH * 0.45],
        [L.rMax, mainBodyYStart + L.bodyH * 0.76],
        [L.rMax * 0.72, mainBodyYStart + L.bodyH * 0.94],
        [L.rMax * 0.48, mainBodyYStart + L.bodyH],
        [0, mainBodyYStart + L.bodyH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('plumb_brass_body', bodyGeo, matBrass)));
    bodyGeo.dispose();

    // --- DECORATIVE SCREW THREADS OR GRIP KNURLING ---
    if (hasScrewThreads) {
        // Build 3 layered horizontal ribs near the upper, wider crown of the body
        const threadY = mainBodyYStart + L.bodyH * 0.75;
        const threadW = L.rMax * 0.98;
        for (let i = 0; i < 3; i++) {
            const yOffset = threadY - (i * 0.012 * S);
            const threadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [threadW * 0.92, yOffset],
                [threadW * 1.04, yOffset + 0.003 * S],
                [threadW * 1.04, yOffset + 0.007 * S],
                [threadW * 0.92, yOffset + 0.010 * S]
            ], 16));
            animGroup.add(makeMesh(`plumb_thread_rib_${i + 1}`, threadGeo, matBrass));
            threadGeo.dispose();
        }
    }

    // --- EMISSIVE CORE RING (Chibi Accent Indicator) ---
    const glowRingY = mainBodyYStart + L.bodyH * 0.55;
    const glowRingR = L.rMax * 0.96;
    const glowRingGeo = makeLatheProfile([
        [glowRingR * 0.94, glowRingY],
        [glowRingR * 1.02, glowRingY + 0.002 * S],
        [glowRingR * 1.02, glowRingY + 0.010 * S],
        [glowRingR * 0.94, glowRingY + 0.012 * S]
    ], 16);
    animGroup.add(makeMesh('plumb_glow_indicator', glowRingGeo, matIndicatorGlow, false));
    glowRingGeo.dispose();

    // --- STEEL HARDWARE NOSE/TIP ---
    // Sharp replaceable tip at the very bottom
    const tipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMax * 0.12, L.tipH * 0.65],
        [L.rMax * 0.22, L.tipH],
        [0, L.tipH]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('plumb_steel_tip', tipGeo, matSteel)));
    tipGeo.dispose();

    // --- TOP SCREW CAP (Removable cord retainer) ---
    const capYStart = mainBodyYStart + L.bodyH;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capYStart],
        [L.rMax * 0.48, capYStart],
        [L.rMax * 0.52, capYStart + L.capH * 0.35],
        [L.rMax * 0.38, capYStart + L.capH * 0.65],
        [L.rMax * 0.22, capYStart + L.capH],
        [0, capYStart + L.capH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('plumb_screw_cap', capGeo, matBrass)));
    capGeo.dispose();

    // --- SUSPENSION CORD & HOOP ---
    // Tiny steel loop at the apex of the screw cap
    const apexY = capYStart + L.capH;
    const ringRadius = 0.014 * S;
    const ringPts = [];
    for (let i = 0; i <= 10; i++) {
        const theta = (i / 10) * Math.PI * 2;
        ringPts.push([
            0,
            apexY + ringRadius + Math.sin(theta) * ringRadius,
            Math.cos(theta) * ringRadius
        ]);
    }
    const ringGeo = makeTaperedTube(ringPts, 0.003 * S, 12, 6, { profile: 'round' });
    animGroup.add(makeMesh('plumb_suspension_ring', ringGeo, matSteel));
    ringGeo.dispose();

    // Upward hanging suspension braided rope
    const cordStart = apexY + ringRadius * 2;
    const cordPts = [];
    const waveCount = 4;
    const waveAmp = 0.012 * S;
    for (let i = 0; i <= 12; i++) {
        const u = i / 12;
        const y = cordStart + u * L.cordL;
        const spiralAng = u * waveCount * Math.PI * 2;
        cordPts.push([
            Math.sin(spiralAng) * waveAmp * (1 - u), // wave fades out as cord goes up
            y,
            Math.cos(spiralAng) * waveAmp * (1 - u)
        ]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.004 * S, 18, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('plumb_woven_cord', cordGeo, matCord)));
    cordGeo.dispose();

    // Sockets for attachment points and standard collectibles
    addSocket('pickup_center', animGroup, [0, mainBodyYStart + L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_plumb_bob_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}