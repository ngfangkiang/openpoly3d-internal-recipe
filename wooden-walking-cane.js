// Asset: wooden_walking_cane | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Description: Stylized ergonomic wooden walking cane with brass fittings, knurled bands, and rubber tip.
// Shading: hybrid | Pivot: bottom-center | RigClass: handheld_showcase

export const meta = {
    id: 'wooden_walking_cane',
    name: 'Wooden Walking Cane',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'handheld_tool'],
    sceneTags: ['cane', 'wood', 'detective', 'walking_stick', 'loot', 'pickup', 'classic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        caneHeight: { type: 'number', group: 'proportion', default: 0.90, min: 0.75, max: 1.05, step: 0.05 },
        handleStyle: { type: 'select', group: 'structure', default: 'derby', options: ['derby', 'tourist_j', 'knob'] },
        hasBrassCollar: { type: 'boolean', group: 'structure', default: true },
        hasLeatherWrap: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rare Derby Cane', values: { rarity: 'rare', caneHeight: 0.90, handleStyle: 'derby', hasBrassCollar: true, hasLeatherWrap: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Simple Common Knob', values: { rarity: 'common', caneHeight: 0.75, handleStyle: 'knob', hasBrassCollar: false, hasLeatherWrap: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ornate Epic Tourist', values: { rarity: 'epic', caneHeight: 1.05, handleStyle: 'tourist_j', hasBrassCollar: true, hasLeatherWrap: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Luminous Glow Cane', values: { rarity: 'epic', caneHeight: 0.90, handleStyle: 'derby', hasBrassCollar: true, hasLeatherWrap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Leathered Classic Derby', values: { rarity: 'rare', caneHeight: 0.95, handleStyle: 'derby', hasBrassCollar: true, hasLeatherWrap: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vintage_magnifying_glass', 'classic_detective_hat', 'gothic_pocket_watch', 'old_evidence_briefcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const caneHeight = clamp(options.caneHeight, 0.75, 1.05, 0.90);
    const handleStyle = pick(options.handleStyle, ['derby', 'tourist_j', 'knob'], 'derby');
    const hasBrassCollar = options.hasBrassCollar !== undefined ? Boolean(options.hasBrassCollar) : true;
    const hasLeatherWrap = options.hasLeatherWrap !== undefined ? Boolean(options.hasLeatherWrap) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, caneHeight, handleStyle, hasBrassCollar, hasLeatherWrap, nightMode, scale: S });

    const PALETTES = {
        common: { wood: '#9C6B3F', brass: '#7A828E', grip: '#3A414A' },
        rare: { wood: '#6E4726', brass: '#D4A24C', grip: '#5A3A22' },
        epic: { wood: '#4A2E1B', brass: '#E6B84C', grip: '#C93B4B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;

    // Strict layout dimensions based on scales
    const L = strictLayout({
        S,
        shaftH: caneHeight * S,
        rBase: 0.024 * S,
        rTop: 0.016 * S,
        collarH: 0.045 * S,
        tipH: 0.050 * S
    });

    // PBR Roughness ladders
    const matWood = makeMat('mat_cane_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'bark' });
    const matBrass = makeMat('mat_cane_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matRubber = makeMat('mat_cane_tip', 'secondary_trim', { color: '#252930', roughness: 0.82, metalness: 0.04, microKind: 'rubber' });
    const matGrip = makeMat('mat_cane_wrap', 'cloth_accent', { color: pal.grip, roughness: 0.65, metalness: 0.02, microKind: 'leather' });
    
    // Core glowing core for magic runic elements in epic/night configuration
    const gemGlowHex = nightMode ? '#00E5FF' : '#FF9E2C';
    const matGem = makeMat('mat_cane_gem', 'emissive_core', {
        color: gemGlowHex, roughness: 0.12, metalness: 0.35,
        emissive: gemGlowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: gemGlowHex, dayEmissiveIntensity: 0.25, nightEmissive: gemGlowHex, nightEmissiveIntensity: 1.50
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        if (matByName.mat_cane_wood) matByName.mat_cane_wood.color.set(p.wood);
        if (matByName.mat_cane_brass) matByName.mat_cane_brass.color.set(p.brass);
        if (matByName.mat_cane_wrap) matByName.mat_cane_wrap.color.set(p.grip);
        if (matByName.mat_cane_gem) {
            const glow = applied.nightMode ? '#00E5FF' : '#FF9E2C';
            matByName.mat_cane_gem.color.set(glow);
            setDayEmissive(matByName.mat_cane_gem, glow, 0.25);
            setNightEmissive(matByName.mat_cane_gem, glow, 1.50);
        }
    });

    // 1. Tip / Rubber Base (Pliable floor attachment)
    const tipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 0.95, 0], [L.rBase * 1.15, L.tipH * 0.30],
        [L.rBase * 0.85, L.tipH * 0.90], [0, L.tipH]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('cane_rubber_tip', tipGeo, matRubber)));
    tipGeo.dispose();

    // 2. Shaft (Tapered structural wood beam)
    const shaftSegments = 12;
    const shaftPts = [];
    const stepH = (L.shaftH - L.tipH) / shaftSegments;
    for (let i = 0; i <= shaftSegments; i++) {
        const y = L.tipH + i * stepH;
        const ratio = i / shaftSegments;
        const r = L.rBase * (1.0 - ratio * 0.35); // Gentle taper from base to top
        shaftPts.push([0, y, 0, r]);
    }
    const shaftGeo = makeTaperedTube(shaftPts.map(p => [p[0], p[1], p[2]]), L.rBase, 12, 6, { radiusArray: shaftPts.map(p => p[3]) });
    animGroup.add(markNamedPart(makeMesh('cane_wooden_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    // 3. Leather Wrap (Optional ergonomic mid-shaft grip)
    if (hasLeatherWrap) {
        const wrapPts = [];
        const wrapStart = L.shaftH * 0.40;
        const wrapEnd = L.shaftH * 0.68;
        const wrapSegs = 8;
        for (let i = 0; i <= wrapSegs; i++) {
            const y = wrapStart + (i / wrapSegs) * (wrapEnd - wrapStart);
            const ratio = (y - L.tipH) / (L.shaftH - L.tipH);
            const r = (L.rBase * (1.0 - ratio * 0.35)) + 0.0025 * S; // Offset slightly to wrap around wood
            wrapPts.push([0, y, 0, r]);
        }
        const wrapGeo = makeTaperedTube(wrapPts.map(p => [p[0], p[1], p[2]]), L.rBase, 12, 6, { radiusArray: wrapPts.map(p => p[3]), profile: 'strap' });
        animGroup.add(makeMesh('cane_leather_grip', wrapGeo, matGrip));
        wrapGeo.dispose();
    }

    // 4. Brass Collar / Ring Transition at neck
    if (hasBrassCollar) {
        const collarY = L.shaftH - L.collarH;
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rTop * 0.98, collarY], [L.rTop * 1.30, collarY + L.collarH * 0.20],
            [L.rTop * 1.32, collarY + L.collarH * 0.50], [L.rTop * 1.30, collarY + L.collarH * 0.80],
            [L.rTop * 0.98, collarY + L.collarH]
        ], 16));
        animGroup.add(makeMesh('cane_brass_collar', collarGeo, matBrass));
        collarGeo.dispose();
    }

    // 5. Ergonomic Handle Assembly (Procedural styling router)
    if (handleStyle === 'derby') {
        // Curved sleek traditional waves
        const derbyPts = [];
        const handleW = 0.14 * S;
        const stemY = L.shaftH;
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            // Wave shape extending towards -Z
            const z = -Math.sin(t * Math.PI * 0.5) * handleW;
            const y = stemY + Math.sin(t * Math.PI) * (0.016 * S) - (t * 0.015 * S);
            const rad = L.rTop * (1.2 - t * 0.45);
            derbyPts.push([0, y, z, rad]);
        }
        // Handle nose extending forward (+Z) for leverage
        for (let i = 1; i <= 4; i++) {
            const t = i / 4;
            const z = (t * 0.04 * S);
            const y = stemY - (t * 0.008 * S);
            const rad = L.rTop * (1.2 - t * 0.20);
            derbyPts.unshift([0, y, z, rad]); // Prepend to merge paths seamlessly
        }
        const derbyGeo = makeTaperedTube(derbyPts.map(p => [p[0], p[1], p[2]]), L.rTop, 12, 8, { radiusArray: derbyPts.map(p => p[3]) });
        animGroup.add(markNamedPart(makeMesh('cane_handle_derby', derbyGeo, matWood)));
        derbyGeo.dispose();

        // End cap inlay
        const capGeo = new THREE.SphereGeometry(L.rTop * 0.80, 8, 8);
        const cap = makeMesh('cane_handle_tip_cap', capGeo, matBrass);
        cap.position.set(0, stemY - 0.015 * S, -handleW);
        animGroup.add(cap);
        capGeo.dispose();

    } else if (handleStyle === 'tourist_j') {
        // Complete hook handle (Umbrella hook silhouette)
        const hookPts = [];
        const stemY = L.shaftH;
        const hookR = 0.045 * S;
        // Sweeps around 180 degrees
        for (let i = 0; i <= 14; i++) {
            const radAngle = (i / 14) * Math.PI; // 0 to 180 deg
            const z = -Math.sin(radAngle) * hookR * 2.0;
            const y = stemY + Math.cos(radAngle) * hookR;
            const rad = L.rTop * (1.1 - (i / 14) * 0.25);
            hookPts.push([0, y, z, rad]);
        }
        const hookGeo = makeTaperedTube(hookPts.map(p => [p[0], p[1], p[2]]), L.rTop, 12, 10, { radiusArray: hookPts.map(p => p[3]) });
        animGroup.add(markNamedPart(makeMesh('cane_handle_tourist', hookGeo, matWood)));
        hookGeo.dispose();

        // Polished brass end ring on hook end
        const finalHookPt = hookPts[hookPts.length - 1];
        const endRingGeo = new THREE.CylinderGeometry(finalHookPt[3] * 1.05, finalHookPt[3] * 1.05, 0.012 * S, 10);
        endRingGeo.rotateX(Math.PI * 0.5);
        const endRing = makeMesh('cane_hook_end_ring', endRingGeo, matBrass);
        endRing.position.set(0, finalHookPt[1], finalHookPt[2]);
        animGroup.add(endRing);
        endRingGeo.dispose();

    } else if (handleStyle === 'knob') {
        // High-society polished spherical knob
        const knobY = L.shaftH;
        const rKnob = 0.042 * S;
        const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, knobY], [rKnob * 0.62, knobY], [rKnob, knobY + rKnob * 0.80],
            [rKnob * 0.95, knobY + rKnob * 1.60], [rKnob * 0.40, knobY + rKnob * 2.10], [0, knobY + rKnob * 2.20]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('cane_handle_knob', knobGeo, matBrass)));
        knobGeo.dispose();

        // Inlaid magical power gem inside top crown of the knob
        const gemGeo = new THREE.SphereGeometry(rKnob * 0.45, 10, 8);
        gemGeo.scale(1, 0.6, 1);
        const gem = makeMesh('cane_crown_gem', gemGeo, matGem);
        gem.position.set(0, knobY + rKnob * 2.05, 0);
        animGroup.add(gem);
        gemGeo.dispose();
    }

    // Interactive Sockets and Colliders
    addSocket('pickup_center', animGroup, [0, L.shaftH * 0.65, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cane_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-center', rigMetrics: {}
    });
}