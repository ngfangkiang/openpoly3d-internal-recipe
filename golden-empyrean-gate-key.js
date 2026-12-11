// Asset: golden_empyrean_gate_key | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Ceremonial Empyrean Gate Key pickup with seraphic winged bow, faceted sun core,
// orbiting astrolabe halo, double-sided canvas seal medallions, and skinned velvet tassel.

export const meta = {
    id: 'golden_empyrean_gate_key',
    name: 'Golden Empyrean Gate Key',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'quest_key', 'gate_unlocker'],
    sceneTags: ['key', 'empyrean', 'golden', 'celestial', 'gate', 'relic', 'loot', 'pickup', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasCelestialHalo: { type: 'boolean', group: 'structure', default: true },
        hasRibbonTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Empyrean Sovereign Key', values: { rarity: 'legendary', accentColor: '', bowScale: 1.0, hasCelestialHalo: true, hasRibbonTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sanctum Pocket Key', values: { rarity: 'rare', accentColor: '', bowScale: 0.85, hasCelestialHalo: false, hasRibbonTassel: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Cathedral Master Key', values: { rarity: 'legendary', accentColor: '', bowScale: 1.18, hasCelestialHalo: true, hasRibbonTassel: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Astral Vigil Glow', values: { rarity: 'epic', accentColor: '#00E5FF', bowScale: 1.05, hasCelestialHalo: true, hasRibbonTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Vesper Key', values: { rarity: 'epic', accentColor: '#FF3B6B', bowScale: 0.95, hasCelestialHalo: false, hasRibbonTassel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['empyrean_gate_archway', 'celestial_relic_chest', 'seraphic_sun_lantern', 'gilded_sanctum_lockbox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeFaceted, makeTaperedTube,
        makeSkinnedTube, mountPivotAtLocal, makeOffsetGroup, registerJoint,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowScale = clamp(options.bowScale, 0.82, 1.22, 1.0);
    const hasCelestialHalo = options.hasCelestialHalo !== undefined ? Boolean(options.hasCelestialHalo) : true;
    const hasRibbonTassel = options.hasRibbonTassel !== undefined ? Boolean(options.hasRibbonTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, bowScale, hasCelestialHalo, hasRibbonTassel, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gold: '#C8B88A', platinum: '#D8E2EC', bronze: '#4A5260', velvet: '#2F6FD6', marble: '#DCE3EC', core: '#00E5FF' },
        epic: { gold: '#D9A74A', platinum: '#E6D8B8', bronze: '#52404A', velvet: '#7A2F8C', marble: '#E6DFEA', core: '#C85CFF' },
        legendary: { gold: '#E4B44C', platinum: '#FFF2C6', bronze: '#5A4328', velvet: '#B82E42', marble: '#EFE9DC', core: '#FFB830' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);

    const plinthH = 0.052 * S;
    const shaftBotY = plinthH - 0.014 * S;
    const shaftH = 0.252 * S;
    const collarY = shaftBotY + shaftH;
    const rBowOuter = 0.104 * S * bowScale;
    const rBowInner = 0.072 * S * bowScale;
    const bowCenterY = collarY + rBowOuter + 0.016 * S;
    const wingSpanX = rBowOuter + 0.074 * S * bowScale;
    const rHaloInner = wingSpanX + 0.036 * S;

    const L = strictLayout({
        S, bowScale, plinthH,
        rPlinth: 0.102 * S,
        shaftBotY, shaftH,
        rShaft: 0.022 * S,
        collarY,
        rCollar: 0.044 * S,
        collarD: 0.042 * S,
        rMedallion: 0.034 * S,
        bowCenterY, rBowOuter, rBowInner,
        bowThick: 0.026 * S,
        rCore: 0.030 * S * bowScale,
        wingSpanX, rHaloInner,
        haloTubeR: 0.0085 * S,
        wardBotY: shaftBotY + 0.044 * S,
        wardTopY: shaftBotY + 0.156 * S,
        wardLenX: 0.094 * S
    });

    const matMarble = makeMat('mat_key_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_key_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBronze = makeMat('mat_key_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matGold = makeMat('mat_key_gold', 'primary_surface', {
        color: pal.gold, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matPlatinum = makeMat('mat_key_platinum', 'metal_hardware', {
        color: pal.platinum, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matHaloGold = makeMat('mat_key_halo_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCore = makeMat('mat_key_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.16, aoAxis: 'uniform',
        emissive: coreHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matGlass = makeMat('mat_key_glass', 'glass_clear', {
        color: '#FFF6D8', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });

    const matSealDecal = makeCanvasDecal('mat_key_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#2B2138';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFF0B8';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F5CE6C';
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.62);
            ctx.lineTo(r * 0.10, -r * 0.22);
            ctx.lineTo(-r * 0.10, -r * 0.22);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        ctx.fillStyle = '#FFF5D0';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.20, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#2B2138';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.30, metalness: 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.08,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.38, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_key_gold) matByName.mat_key_gold.color.set(p.gold);
        if (matByName.mat_key_halo_gold) matByName.mat_key_halo_gold.color.set(p.gold);
        if (matByName.mat_key_platinum) matByName.mat_key_platinum.color.set(p.platinum);
        if (matByName.mat_key_bronze) matByName.mat_key_bronze.color.set(p.bronze);
        if (matByName.mat_key_velvet) matByName.mat_key_velvet.color.set(p.velvet);
        if (matByName.mat_key_marble) matByName.mat_key_marble.color.set(p.marble);
        if (matByName.mat_key_core) {
            matByName.mat_key_core.color.set(g);
            setDayEmissive(matByName.mat_key_core, g, 0.42);
            setNightEmissive(matByName.mat_key_core, g, 1.50);
        }
        if (matByName.mat_key_seal_decal) {
            setDayEmissive(matByName.mat_key_seal_decal, g, 0.08);
            setNightEmissive(matByName.mat_key_seal_decal, g, 0.38);
        }
    });

    // ---- 1. Grounded Octagonal Alabaster & Gold Relic Plinth ----
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.96, 0.022 * S],
        [L.rPlinth * 0.84, 0.026 * S], [L.rPlinth * 0.80, L.plinthH * 0.88],
        [L.rPlinth * 0.68, L.plinthH], [0, L.plinthH]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('key_plinth_base', plinthBaseGeo, matMarble)));
    plinthBaseGeo.dispose();

    const plinthVelvetGeo = makeLatheProfile([
        [0, L.plinthH - 0.004 * S], [L.rPlinth * 0.64, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.60, L.plinthH + 0.007 * S], [0, L.plinthH + 0.007 * S]
    ], 8);
    animGroup.add(makeMesh('key_plinth_velvet_pad', plinthVelvetGeo, matVelvet));
    plinthVelvetGeo.dispose();

    const plinthSocketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.004 * S], [L.rShaft * 2.1, L.plinthH - 0.004 * S],
        [L.rShaft * 1.95, L.plinthH + 0.018 * S], [L.rShaft * 1.48, L.plinthH + 0.028 * S],
        [0, L.plinthH + 0.028 * S]
    ], 8));
    animGroup.add(makeMesh('key_plinth_socket_collar', plinthSocketGeo, matGold));
    plinthSocketGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.028 * S, 0.005 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`key_plinth_foot_${i + 1}`, footGeo, matBronze);
        foot.position.set(Math.cos(ang) * L.rPlinth * 0.88, 0.012 * S, Math.sin(ang) * L.rPlinth * 0.88);
        foot.rotation.y = -ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    // ---- 2. Fluted Shaft & Architectural Empyrean Key Bit ----
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.72, L.shaftBotY],
        [L.rShaft * 1.08, L.shaftBotY + 0.032 * S],
        [L.rShaft * 0.94, L.shaftBotY + 0.065 * S],
        [L.rShaft * 0.88, L.shaftBotY + L.shaftH * 0.55],
        [L.rShaft * 1.06, L.shaftBotY + L.shaftH * 0.86],
        [L.rShaft * 1.24, L.collarY],
        [0, L.collarY]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('key_main_shaft', shaftGeo, matGold)));
    shaftGeo.dispose();

    const gripRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rShaft * 0.92, -0.010 * S], [L.rShaft * 1.38, -0.006 * S],
        [L.rShaft * 1.38, 0.006 * S], [L.rShaft * 0.92, 0.010 * S]
    ], 12));
    for (const [idx, yPos] of [[1, L.shaftBotY + L.shaftH * 0.66], [2, L.shaftBotY + L.shaftH * 0.78]]) {
        const ring = makeMesh(`key_shaft_ring_${idx}`, gripRingGeo, matPlatinum);
        ring.position.set(0, yPos, 0);
        animGroup.add(ring);
    }
    gripRingGeo.dispose();

    const fluteGeo = makeRoundedBox(0.007 * S, L.shaftH * 0.52, 0.007 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const flute = makeMesh(`key_shaft_flute_${i + 1}`, fluteGeo, matBronze);
        flute.position.set(Math.cos(a) * L.rShaft * 0.88, L.shaftBotY + L.shaftH * 0.44, Math.sin(a) * L.rShaft * 0.88);
        flute.rotation.y = -a;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const wardH = L.wardTopY - L.wardBotY;
    const wardPts = [
        [0, -wardH * 0.5],
        [L.wardLenX * 0.82, -wardH * 0.5],
        [L.wardLenX, -wardH * 0.34],
        [L.wardLenX, -wardH * 0.16],
        [L.wardLenX * 0.62, -wardH * 0.16],
        [L.wardLenX * 0.62, 0.0],
        [L.wardLenX * 0.92, 0.0],
        [L.wardLenX * 0.92, wardH * 0.18],
        [L.wardLenX * 0.54, wardH * 0.18],
        [L.wardLenX * 0.54, wardH * 0.32],
        [L.wardLenX * 0.84, wardH * 0.32],
        [L.wardLenX * 0.72, wardH * 0.5],
        [0, wardH * 0.5]
    ];
    const wardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wardPts, 0.018 * S, 0.0035 * S, { bevelSegments: 2 }));
    const wardMesh = makeMesh('key_ward_bit', wardGeo, matGold);
    wardMesh.position.set(L.rShaft * 0.52, (L.wardBotY + L.wardTopY) * 0.5, 0);
    animGroup.add(markNamedPart(wardMesh));
    wardGeo.dispose();

    const wardTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wardLenX * 0.44, wardH * 0.76, 0.024 * S, 0.004 * S, 2, 2.3));
    const wardTrim = makeMesh('key_ward_spine_trim', wardTrimGeo, matBronze);
    wardTrim.position.set(L.rShaft * 0.52 + L.wardLenX * 0.24, (L.wardBotY + L.wardTopY) * 0.5, 0);
    animGroup.add(wardTrim);
    wardTrimGeo.dispose();

    const wardRuneGeo = makeRoundedBox(L.wardLenX * 0.24, wardH * 0.52, 0.005 * S, 0.0015 * S, 1, 2.2);
    for (const [sideTag, sgn] of [['front', 1], ['back', -1]]) {
        const rune = makeMesh(`key_ward_rune_${sideTag}`, wardRuneGeo, matCore, false);
        rune.position.set(L.rShaft * 0.52 + L.wardLenX * 0.24, (L.wardBotY + L.wardTopY) * 0.5, sgn * 0.0125 * S);
        animGroup.add(rune);
    }
    wardRuneGeo.dispose();

    const spurPts = [
        [0, -0.028 * S], [-0.036 * S, -0.012 * S], [-0.042 * S, 0.006 * S],
        [-0.024 * S, 0.028 * S], [0, 0.022 * S]
    ];
    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spurPts, 0.014 * S, 0.003 * S, { bevelSegments: 2 }));
    const spurMesh = makeMesh('key_counter_spur', spurGeo, matPlatinum);
    spurMesh.position.set(-L.rShaft * 0.55, L.wardTopY - 0.022 * S, 0);
    animGroup.add(spurMesh);
    spurGeo.dispose();

    // ---- 3. Collar Escutcheon Boss & Double-Sided Canvas Seal Decals ----
    const collarCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCollar * 2.1, L.rCollar * 1.75, L.collarD, 0.010 * S, 2, 2.3));
    const collarCore = makeMesh('key_collar_boss', collarCoreGeo, matBronze);
    collarCore.position.set(0, L.collarY, 0);
    animGroup.add(markNamedPart(collarCore));
    collarCoreGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S], [L.rMedallion * 1.12, -0.006 * S],
        [L.rMedallion * 1.16, 0.002 * S], [L.rMedallion, 0.006 * S], [0, 0.006 * S]
    ], 16));
    bezelGeo.rotateX(Math.PI * 0.5);

    const bezelFront = makeMesh('key_seal_bezel_front', bezelGeo, matGold);
    bezelFront.position.set(0, L.collarY, L.collarD * 0.5 + 0.002 * S);
    animGroup.add(bezelFront);

    const bezelBack = makeMesh('key_seal_bezel_back', bezelGeo, matGold);
    bezelBack.position.set(0, L.collarY, -L.collarD * 0.5 - 0.002 * S);
    bezelBack.rotation.y = Math.PI;
    animGroup.add(bezelBack);
    bezelGeo.dispose();

    const sealDiam = L.rMedallion * 1.72;
    mountSurfaceDecal('key_seal_decal_front', bezelFront, matSealDecal, [sealDiam, sealDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('key_seal_decal_back', bezelBack, matSealDecal, [sealDiam, sealDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [ri, sx, sy] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const riv = makeMesh(`key_collar_rivet_${ri}`, rivetGeo, matPlatinum);
        riv.position.set(sx * L.rCollar * 0.88, L.collarY + sy * L.rCollar * 0.62, 0);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // ---- 4. Ornate Empyrean Bow, Seraphic Wings & Crown Finial ----
    const bowSegs = 24;
    const outerPts = [], holePts = [];
    for (let i = 0; i < bowSegs; i++) {
        const a = (i / bowSegs) * Math.PI * 2;
        const archPinch = 1.0 + 0.08 * Math.max(0, Math.sin(a));
        outerPts.push([Math.cos(a) * L.rBowOuter, Math.sin(a) * L.rBowOuter * archPinch]);
        holePts.push([Math.cos(a) * L.rBowInner, Math.sin(a) * L.rBowInner * archPinch]);
    }
    const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.bowThick, 0.0045 * S, {
        bevelSegments: 2, holes: [holePts]
    }));
    const bowMesh = makeMesh('key_empyrean_bow', bowGeo, matGold);
    bowMesh.position.set(0, L.bowCenterY, 0);
    animGroup.add(markNamedPart(bowMesh));
    bowGeo.dispose();

    const innerRimPts = [], innerHolePts = [];
    for (let i = 0; i < bowSegs; i++) {
        const a = (i / bowSegs) * Math.PI * 2;
        const archPinch = 1.0 + 0.08 * Math.max(0, Math.sin(a));
        innerRimPts.push([Math.cos(a) * (L.rBowInner + 0.008 * S), Math.sin(a) * (L.rBowInner + 0.008 * S) * archPinch]);
        innerHolePts.push([Math.cos(a) * (L.rBowInner - 0.003 * S), Math.sin(a) * (L.rBowInner - 0.003 * S) * archPinch]);
    }
    const innerRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerRimPts, L.bowThick + 0.008 * S, 0.0025 * S, {
        bevelSegments: 2, holes: [innerHolePts]
    }));
    const innerRim = makeMesh('key_bow_inner_bezel', innerRimGeo, matPlatinum);
    innerRim.position.set(0, L.bowCenterY, 0);
    animGroup.add(innerRim);
    innerRimGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.024 * S, 0.014 * S, 0.003 * S, 1, 2.2));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const rP = L.rBowInner - 0.006 * S;
        const prong = makeMesh(`key_bow_prong_${i + 1}`, prongGeo, matBronze);
        prong.position.set(Math.cos(a) * rP, L.bowCenterY + Math.sin(a) * rP * (a === Math.PI * 0.5 ? 1.08 : 1.0), 0);
        prong.rotation.z = a - Math.PI * 0.5;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    // Sculpted 3-tier Seraphic Wings flanking the bow
    const wingLayers = [
        { len: 0.078 * S * bowScale, h: 0.024 * S * bowScale, yOff: 0.036 * S * bowScale, tilt: 0.34, mat: matGold },
        { len: 0.068 * S * bowScale, h: 0.020 * S * bowScale, yOff: 0.006 * S * bowScale, tilt: 0.12, mat: matPlatinum },
        { len: 0.052 * S * bowScale, h: 0.017 * S * bowScale, yOff: -0.022 * S * bowScale, tilt: -0.14, mat: matGold }
    ];
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.062 * S * bowScale, 0.034 * S, 0.005 * S, 2, 2.3));
        const clasp = makeMesh(`key_wing_clasp_${sideTag}`, claspGeo, matBronze);
        clasp.position.set(sgn * (L.rBowOuter - 0.004 * S), L.bowCenterY + 0.006 * S, 0);
        animGroup.add(clasp);
        claspGeo.dispose();

        for (let wi = 0; wi < wingLayers.length; wi++) {
            const wl = wingLayers[wi];
            const fPts = [
                [0, -wl.h * 0.42],
                [sgn * wl.len * 0.72, -wl.h * 0.28],
                [sgn * wl.len, wl.h * 0.18],
                [sgn * wl.len * 0.65, wl.h * 0.50],
                [0, wl.h * 0.42]
            ];
            const fGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fPts, 0.012 * S, 0.003 * S, { bevelSegments: 2 }));
            const feather = makeMesh(`key_wing_${sideTag}_${wi + 1}`, fGeo, wl.mat);
            feather.position.set(sgn * (L.rBowOuter - 0.006 * S), L.bowCenterY + wl.yOff, (wi - 1) * 0.004 * S);
            feather.rotation.z = sgn * wl.tilt;
            animGroup.add(feather);
            fGeo.dispose();
        }
    }

    // Sunburst Crown Finial at Bow Apex
    const apexY = L.bowCenterY + L.rBowOuter * 1.08;
    const crownBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S * bowScale, 0.024 * S, 0.030 * S, 0.005 * S, 2, 2.3));
    const crownBase = makeMesh('key_crown_base', crownBaseGeo, matBronze);
    crownBase.position.set(0, apexY + 0.004 * S, 0);
    animGroup.add(crownBase);
    crownBaseGeo.dispose();

    const spirePts = [
        [-0.016 * S * bowScale, 0], [0.016 * S * bowScale, 0],
        [0.010 * S * bowScale, 0.034 * S * bowScale], [0, 0.056 * S * bowScale],
        [-0.010 * S * bowScale, 0.034 * S * bowScale]
    ];
    const spireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spirePts, 0.014 * S, 0.003 * S, { bevelSegments: 2 }));
    const spireMesh = makeMesh('key_crown_spire', spireGeo, matGold);
    spireMesh.position.set(0, apexY + 0.012 * S, 0);
    animGroup.add(markNamedPart(spireMesh));
    spireGeo.dispose();

    const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S * bowScale, 0));
    const crownGem = makeMesh('key_crown_gem', crownGemGeo, matCore, false);
    crownGem.position.set(0, apexY + 0.022 * S, 0.011 * S);
    crownGem.scale.set(0.85, 1.25, 0.65);
    animGroup.add(crownGem);
    crownGemGeo.dispose();

    // ---- 5. Floating Empyrean Sun Core Crystal (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bowCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    });
    markNamedPart(corePivot);

    const coreCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    const coreCrystal = makeMesh('key_sun_core_crystal', coreCrystalGeo, matCore, false);
    coreCrystal.scale.set(0.86, 1.32, 0.86);
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const coreShellGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore * 1.18, 0));
    const coreShell = makeMesh('key_sun_core_lens', coreShellGeo, matGlass, false);
    coreShell.scale.set(0.88, 1.34, 0.88);
    coreShell.userData.allowFloat = true;
    corePivot.add(coreShell);
    coreShellGeo.dispose();

    // ---- 6. Optional Orbiting Celestial Astrolabe Halo (ring_1_pivot) ----
    if (hasCelestialHalo) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bowCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        markNamedPart(ringPivot);

        const ringOffset = makeOffsetGroup(ringPivot, 'halo_tilt_offset', { rot: [0.22, 0, 0.14] });
        const haloPts = [];
        const haloSegs = 28;
        for (let i = 0; i < haloSegs; i++) {
            const a = (i / haloSegs) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHaloInner, 0, Math.sin(a) * L.rHaloInner]);
        }
        const haloGeo = makeTaperedTube(haloPts, L.haloTubeR, 32, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
        const haloMesh = makeMesh('key_celestial_halo_ring', haloGeo, matHaloGold);
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const starGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const star = makeMesh(`key_halo_star_${i + 1}`, starGeo, i % 2 === 0 ? matCore : matPlatinum, false);
            star.position.set(Math.cos(a) * L.rHaloInner, 0, Math.sin(a) * L.rHaloInner);
            star.scale.set(0.75, 1.35, 0.75);
            star.userData.allowFloat = true;
            ringOffset.add(star);
        }
        starGeo.dispose();
    }

    // ---- 7. Optional Asymmetric Skinned Velvet Ribbon & Tassel (tassel_pivot -> tassel_1..3_bone) ----
    if (hasRibbonTassel) {
        const tieX = -L.rCollar - 0.008 * S;
        const tieY = L.collarY - 0.012 * S;
        const tieRingGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 8, 14);
        const tieRing = makeMesh('key_tassel_tie_ring', tieRingGeo, matPlatinum);
        tieRing.position.set(tieX, tieY, 0);
        tieRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tieRing);
        tieRingGeo.dispose();

        const ribbonPts = [
            [tieX - 0.004 * S, tieY - 0.004 * S, 0],
            [tieX - 0.022 * S, tieY - 0.052 * S, 0.010 * S],
            [tieX - 0.030 * S, tieY - 0.112 * S, 0.004 * S],
            [tieX - 0.024 * S, tieY - 0.168 * S, -0.008 * S]
        ];
        const tasselRig = makeSkinnedTube('key_ribbon_tassel', ribbonPts, [0.008 * S, 0.011 * S, 0.013 * S, 0.010 * S], matVelvet, {
            boneCount: 3, bonePrefix: 'tassel', parent: animGroup, pinRoot: true,
            profile: 'ribbon', aspect: 0.34, normalHint: [0, 0, 1], tubularSeg: 14, radialSeg: 8
        });
        markNamedPart(tasselRig.mesh);

        for (let bi = 0; bi < tasselRig.bones.length; bi++) {
            registerJoint(tasselRig.bones[bi], {
                role: 'cloth_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-24, 24], y: [-18, 18], z: [-24, 24] }
            });
        }

        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.010 * S, -0.004 * S], [0.015 * S, -0.020 * S], [0.012 * S, -0.024 * S], [0, -0.024 * S]
        ], 10));
        const bellMesh = makeMesh('key_tassel_bell_cap', bellGeo, matGold);
        bellMesh.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(bellMesh);
        bellGeo.dispose();

        const fringeGeo = makeLatheProfile([
            [0, -0.020 * S], [0.013 * S, -0.020 * S], [0.016 * S, -0.056 * S], [0, -0.062 * S]
        ], 10);
        const fringeMesh = makeMesh('key_tassel_fringe', fringeGeo, matVelvet);
        fringeMesh.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(fringeMesh);
        fringeGeo.dispose();
    }

    // ---- 8. Standard Pickup Socket & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.collarY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_empyrean_key_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}