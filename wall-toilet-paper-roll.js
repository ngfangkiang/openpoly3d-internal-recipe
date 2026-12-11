// Asset: wall_toilet_paper_roll | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | rigClass: static_diorama

export const meta = {
    id: 'wall_toilet_paper_roll',
    name: 'Wall Toilet Paper Roll',
    pack: 'gameplay_trigger',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['surface_placement', 'destructible_debris'],
    sceneTags: ['household', 'prop', 'bathroom', 'interactive', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 35, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ceramic_white', options: ['ceramic_white', 'eco_bamboo', 'neon_party'] },
        rollThickness: { type: 'number', group: 'proportion', default: 0.12, min: 0.08, max: 0.15, step: 0.01 },
        unrollLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.0, max: 0.50, step: 0.05 },
        hasMetalCover: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Ceramic White', values: { colorway: 'ceramic_white', rollThickness: 0.12, unrollLength: 0.28, hasMetalCover: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Eco Minimalist Bamboo', values: { colorway: 'eco_bamboo', rollThickness: 0.08, unrollLength: 0.0, hasMetalCover: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Thick Deluxe Roll', values: { colorway: 'ceramic_white', rollThickness: 0.15, unrollLength: 0.45, hasMetalCover: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Neon Cyber Party', values: { colorway: 'neon_party', rollThickness: 0.12, unrollLength: 0.35, hasMetalCover: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unwrapped Clean Roll', values: { colorway: 'eco_bamboo', rollThickness: 0.11, unrollLength: 0.15, hasMetalCover: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'stylized_treasure_chest', 'golden_ui_trophy', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, setAppliedOptions,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeSubdividedSheet,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ceramic_white', 'eco_bamboo', 'neon_party'], 'ceramic_white');
    const rollThickness = clamp(options.rollThickness, 0.08, 0.15, 0.12);
    const unrollLength = clamp(options.unrollLength, 0.0, 0.50, 0.28);
    const hasMetalCover = options.hasMetalCover !== undefined ? Boolean(options.hasMetalCover) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, rollThickness, unrollLength, hasMetalCover, nightMode, scale: S });

    const PALETTES = {
        ceramic_white: { paper: '#FBFBFB', core: '#D1B296', bracket: '#C0C6CF', accent: '#E8ECEF', glow: '#FF9E2C' },
        eco_bamboo: { paper: '#ECE5C6', core: '#A88B6E', bracket: '#848C74', accent: '#626857', glow: '#7ED321' },
        neon_party: { paper: '#1A1C1F', core: '#32373D', bracket: '#15B0EC', accent: '#D80073', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ceramic_white;

    const L = strictLayout({
        S,
        rollRadius: rollThickness * S,
        rollWidth: 0.14 * S,
        coreRadius: 0.024 * S,
        unrollLen: unrollLength * S,
        bracketDepth: (rollThickness + 0.025) * S,
        bracketThickness: 0.012 * S
    });

    const matPaper = makeMat('mat_tp_paper', 'primary_surface', { color: pal.paper, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCore = makeMat('mat_tp_core', 'wood_natural', { color: pal.core, roughness: 0.78, metalness: 0.04 });
    const matBracket = makeMat('mat_tp_bracket', 'metal_hardware', { color: pal.bracket, roughness: 0.28, metalness: 0.54 });
    const matAccent = makeMat('mat_tp_accent', 'secondary_trim', { color: pal.accent, roughness: 0.32, metalness: 0.45 });
    const matGlow = makeMat('mat_tp_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.15, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.40 : 0.10,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.10, nightEmissive: pal.glow, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ceramic_white;
        if (matByName.mat_tp_paper) matByName.mat_tp_paper.color.set(p.paper);
        if (matByName.mat_tp_core) matByName.mat_tp_core.color.set(p.core);
        if (matByName.mat_tp_bracket) matByName.mat_tp_bracket.color.set(p.bracket);
        if (matByName.mat_tp_accent) matByName.mat_tp_accent.color.set(p.accent);
        if (matByName.mat_tp_glow) {
            matByName.mat_tp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_tp_glow, p.glow, 0.10);
            setNightEmissive(matByName.mat_tp_glow, p.glow, 1.40);
        }
    });

    // 1. WALL BACKPLATE (Wall mount anchor)
    // Mounted offset to the rear (-Z) relative to the roll center
    const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.12 * S, 0.015 * S, 0.008 * S, 2, 2.5));
    const wallPlate = markNamedPart(makeMesh('tp_wall_plate', wallPlateGeo, matBracket));
    wallPlate.position.set(0, 0, -L.bracketDepth);
    animGroup.add(wallPlate);

    // 2. CANTILEVER BRACKET ARMS & SPINDLE
    // Left support strut going fwd (+Z)
    const armGeo = makeBeveledExtrude(
        [
            [-0.015 * S, -0.04 * S],
            [-0.015 * S, 0.04 * S],
            [L.bracketDepth, 0.02 * S],
            [L.bracketDepth, -0.02 * S]
        ],
        0.012 * S,
        0.003 * S,
        { axis: 'x' }
    );
    const bracketArm = makeMesh('tp_bracket_arm', armGeo, matBracket);
    bracketArm.position.set(-L.rollWidth * 0.5 - 0.006 * S, 0, -L.bracketDepth);
    animGroup.add(bracketArm);

    // Spindle axis running through the core center (X-axis)
    const spindleGeo = makeLatheProfile([
        [0, -L.rollWidth * 0.58],
        [L.coreRadius * 0.9, -L.rollWidth * 0.58],
        [L.coreRadius * 0.9, L.rollWidth * 0.58],
        [0, L.rollWidth * 0.58]
    ], 10);
    // Rotate 90 deg around Z to align lathe profile along X-axis
    const spindle = makeMesh('tp_spindle', spindleGeo, matAccent);
    spindle.rotation.z = Math.PI * 0.5;
    spindle.position.set(0, 0, 0);
    animGroup.add(spindle);

    // 3. TOILET PAPER ROLL CORE
    const coreGeo = makeLatheProfile([
        [L.coreRadius * 0.92, -L.rollWidth * 0.502],
        [L.coreRadius, -L.rollWidth * 0.5],
        [L.coreRadius, L.rollWidth * 0.5],
        [L.coreRadius * 0.92, L.rollWidth * 0.502]
    ], 12);
    const core = makeMesh('tp_cardboard_core', coreGeo, matCore);
    core.rotation.z = Math.PI * 0.5;
    animGroup.add(core);

    // 4. MAIN BULK PAPER ROLL
    const steps = 16;
    const profilePoints = [];
    // Closed watertight lathe shell for perfect Pop-Mart/Amiibo style rounded roll
    profilePoints.push([0, -L.rollWidth * 0.5]);
    profilePoints.push([L.coreRadius * 1.05, -L.rollWidth * 0.5]);
    profilePoints.push([L.rollRadius, -L.rollWidth * 0.48]);
    profilePoints.push([L.rollRadius, L.rollWidth * 0.48]);
    profilePoints.push([L.coreRadius * 1.05, L.rollWidth * 0.5]);
    profilePoints.push([0, L.rollWidth * 0.5]);

    const paperRollGeo = bakeConvexEdgeHighlight(makeLatheProfile(profilePoints, steps));
    const paperRoll = markNamedPart(makeMesh('tp_paper_roll', paperRollGeo, matPaper));
    paperRoll.rotation.z = Math.PI * 0.5;
    animGroup.add(paperRoll);

    // 5. METAL HOOD/COVER (Optional structural guard)
    if (hasMetalCover) {
        const coverOuterR = L.rollRadius + 0.010 * S;
        const hoodPoints = [];
        const hoodSegs = 14;
        // Half-cylinder hood covering the top of the roll
        for (let i = 0; i <= hoodSegs; i++) {
            const angle = (i / hoodSegs) * Math.PI; // 0 to 180 degrees
            const x = coverOuterR * Math.cos(angle);
            const y = coverOuterR * Math.sin(angle);
            hoodPoints.push(new THREE.Vector3(x, y, 0));
        }
        // Exclude the profile, make it a curved beveled shield
        const hoodGeo = makeBeveledExtrude(
            hoodPoints.map(p => [p.x, p.y]),
            L.rollWidth + 0.008 * S,
            0.004 * S,
            { axis: 'z' }
        );
        const hood = makeMesh('tp_metal_hood', hoodGeo, matBracket);
        // Center the hood over the roll along X
        hood.position.set(0, 0, -(L.rollWidth + 0.008 * S) * 0.5);
        animGroup.add(hood);
    }

    // 6. DRAPING UNROLLED PAPER TAIL (Dynamic organic tail using makeSubdividedSheet)
    if (L.unrollLen > 0.02) {
        // Position of the tangent drop-off point at the front (+Z) of the roll
        const tailW = L.rollWidth * 0.96;
        const tailH = L.unrollLen;
        const tailThick = 0.0015 * S;

        // Curve the paper backward and outward dynamically
        const paperTailGeo = makeSubdividedSheet(tailW, tailH, tailThick, {
            segX: 6,
            segY: 10,
            topWidthRatio: 1.0,
            bottomWidthRatio: 0.96,
            wrapCurvX: 1.5 / S, // Elegant soft roll contour
            slopeZ: 0.05 * S,
            centered: true
        });

        const paperTail = makeMesh('tp_unrolled_tail', paperTailGeo, matPaper);
        // Position the tail falling from the front-bottom edge of the roll
        paperTail.position.set(0, -tailH * 0.5, L.rollRadius - 0.005 * S);
        animGroup.add(paperTail);
    }

    // 7. GLOWING ACCENT INDICATOR (Night Signifier)
    const glowRingGeo = makeLatheProfile([
        [0.002 * S, -0.002 * S],
        [0.006 * S, 0],
        [0.002 * S, 0.002 * S]
    ], 8);
    const glowRing = makeMesh('tp_glow_ring', glowRingGeo, matGlow);
    glowRing.rotation.z = Math.PI * 0.5;
    glowRing.position.set(L.rollWidth * 0.51, 0, 0);
    animGroup.add(glowRing);

    // Colliders
    addAutoCollider(animGroup, { name: 'col_tp_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    // Sockets
    addSocket('paper_tail_end', animGroup, [0, -L.unrollLen, L.rollRadius], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'wall-back', rigMetrics: {}
    });
}