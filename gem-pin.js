// Asset: gem_pin | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Collectible jeweled lapel/cloak pin with faceted crown gem, filigree bezel, velvet clutch stand & mechanical rear clasp.
export const meta = {
    id: 'gem_pin',
    name: 'Gem Pin',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'decorative_pin', 'treasure_relic'],
    sceneTags: ['gem', 'pin', 'brooch', 'jewel', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasFiligreeWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Amethyst Pin', values: { rarity: 'epic', accentColor: '', gemSize: 1.0, hasFiligreeWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sapphire Stud Pin', values: { rarity: 'rare', accentColor: '', gemSize: 0.85, hasFiligreeWings: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Imperial Ruby Brooch', values: { rarity: 'legendary', accentColor: '', gemSize: 1.20, hasFiligreeWings: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Astral Pin', values: { rarity: 'epic', accentColor: '#00E5FF', gemSize: 1.05, hasFiligreeWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solitaire Crimson Pin', values: { rarity: 'legendary', accentColor: '#FF3B6B', gemSize: 1.10, hasFiligreeWings: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['royal_signet_ring', 'velvet_jewel_case', 'golden_elixir_flask', 'ornate_guild_badge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        wrapRibbonOnSurface, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemSize = clamp(options.gemSize, 0.8, 1.25, 1.0);
    const hasFiligreeWings = options.hasFiligreeWings !== undefined ? Boolean(options.hasFiligreeWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, gemSize, hasFiligreeWings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gem: '#2F81F7', sideGem: '#64D2FF', metal: '#B8C4D0', enamel: '#1E3A6E', velvet: '#273452' },
        epic: { gem: '#A371F7', sideGem: '#E07BFF', metal: '#D4A24C', enamel: '#3D235C', velvet: '#47224E' },
        legendary: { gem: '#FF3B6B', sideGem: '#FF9E2C', metal: '#E6B84C', enamel: '#6B1D2C', velvet: '#5A1B28' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        rBase: 0.105 * S,
        baseH: 0.036 * S,
        padTopY: 0.066 * S,
        rClutch: 0.028 * S,
        rShaft: 0.014 * S,
        neckY: 0.175 * S,
        rFrame: 0.118 * S * (0.92 + 0.08 * gemSize),
        frameD: 0.036 * S,
        headCenterY: 0.175 * S + 0.118 * S * (0.92 + 0.08 * gemSize) * 0.96,
        rGem: 0.068 * S * gemSize,
        gemDepth: 0.056 * S * gemSize,
        gemZ: 0.018 * S,
        rBackPlate: 0.064 * S
    });

    const matVelvet = makeMat('mat_pin_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matEnamel = makeMat('mat_pin_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.42, metalness: 0.06,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_pin_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.90, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_pin_steel', 'secondary_trim', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGem = makeMat('mat_pin_hero_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.06,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSideGem = makeMat('mat_pin_side_gem', 'glass_clear', {
        color: pal.sideGem, roughness: 0.12, metalness: 0.20,
        emissive: pal.sideGem, emissiveIntensity: nightMode ? 0.85 : 0.14,
        dayEmissive: pal.sideGem, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.sideGem, nightEmissiveIntensity: 0.85
    });

    const matHallmark = makeCanvasDecal('mat_pin_hallmark', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#3B2B14';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.44);
        ctx.lineTo(cx + r * 0.24, cy - r * 0.08);
        ctx.lineTo(cx, cy + r * 0.14);
        ctx.lineTo(cx - r * 0.24, cy - r * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#E6B84C';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('24K RELIC', cx, cy + r * 0.36, w * 0.58);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_pin_metal) matByName.mat_pin_metal.color.set(p.metal);
        if (matByName.mat_pin_enamel) matByName.mat_pin_enamel.color.set(p.enamel);
        if (matByName.mat_pin_velvet) matByName.mat_pin_velvet.color.set(p.velvet);
        if (matByName.mat_pin_hero_gem) {
            matByName.mat_pin_hero_gem.color.set(g);
            setDayEmissive(matByName.mat_pin_hero_gem, g, 0.28);
            setNightEmissive(matByName.mat_pin_hero_gem, g, 1.35);
        }
        if (matByName.mat_pin_side_gem) {
            matByName.mat_pin_side_gem.color.set(p.sideGem);
            setDayEmissive(matByName.mat_pin_side_gem, p.sideGem, 0.14);
            setNightEmissive(matByName.mat_pin_side_gem, p.sideGem, 0.85);
        }
    });

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase * 1.03, L.baseH * 0.32],
        [L.rBase * 0.96, L.baseH * 0.82], [L.rBase * 0.88, L.baseH],
        [L.rBase * 0.78, L.baseH * 0.82], [0, L.baseH * 0.82]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('pin_base_plinth', baseGeo, matMetal)));
    baseGeo.dispose();

    const padGeo = makeLatheProfile([
        [0, L.baseH * 0.68], [L.rBase * 0.82, L.baseH * 0.68],
        [L.rBase * 0.84, L.baseH * 1.08], [L.rBase * 0.62, L.padTopY * 0.92],
        [L.rBase * 0.28, L.padTopY], [0, L.padTopY]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('pin_base_velvet_pad', padGeo, matVelvet)));
    padGeo.dispose();

    const clutchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.padTopY - 0.012 * S], [L.rClutch * 1.12, L.padTopY - 0.012 * S],
        [L.rClutch * 1.16, L.padTopY + 0.008 * S], [L.rClutch * 0.96, L.padTopY + 0.024 * S],
        [L.rClutch * 0.76, L.padTopY + 0.032 * S], [0, L.padTopY + 0.032 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('pin_base_clutch_collar', clutchGeo, matMetal)));
    clutchGeo.dispose();

    const lugGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.3);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const lug = makeMesh(`pin_clutch_lug_${i + 1}`, lugGeo, matMetal);
        lug.position.set(Math.cos(ang) * L.rClutch * 1.08, L.padTopY + 0.010 * S, Math.sin(ang) * L.rClutch * 1.08);
        lug.rotation.y = -ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const shaftTopY = L.headCenterY - L.rFrame * 0.62;
    const shaftGeo = makeLatheProfile([
        [0, L.padTopY + 0.012 * S], [L.rShaft * 0.68, L.padTopY + 0.012 * S],
        [L.rShaft * 0.88, L.neckY * 0.72], [L.rShaft * 1.12, L.neckY],
        [L.rShaft * 1.18, shaftTopY], [0, shaftTopY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('pin_needle_shaft', shaftGeo, matSteel)));
    shaftGeo.dispose();

    const spiralGeo = wrapRibbonOnSurface(L.rShaft * 0.96, L.padTopY + 0.036 * S, L.neckY - 0.024 * S, {
        turns: 2.5, samples: 28, thickness: 0.004 * S, width: 0.007 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('pin_shaft_spiral', spiralGeo, matMetal));
    spiralGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.neckY - 0.020 * S], [L.rShaft * 1.45, L.neckY - 0.018 * S],
        [L.rShaft * 2.05, L.neckY - 0.004 * S], [L.rShaft * 1.65, L.neckY + 0.012 * S],
        [L.rShaft * 2.35, L.neckY + 0.026 * S], [0, L.neckY + 0.028 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('pin_neck_bolster', bolsterGeo, matMetal)));
    bolsterGeo.dispose();

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rx = L.rFrame * (i % 2 === 0 ? 1.0 : 0.94);
        const ry = L.rFrame * 1.08 * (i % 2 === 0 ? 1.0 : 0.94);
        octPts.push([Math.cos(a) * rx, Math.sin(a) * ry]);
    }
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.frameD, 0.009 * S, {
        axis: 'z', cornerRadius: 0.024 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const frameMesh = markNamedPart(makeMesh('pin_bezel_frame', frameGeo, matMetal));
    frameMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const enamelPts = octPts.map(([x, y]) => [x * 0.80, y * 0.80]);
    const enamelGeo = makeBeveledExtrude(enamelPts, L.frameD + 0.014 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2
    });
    const enamelMesh = markNamedPart(makeMesh('pin_enamel_inlay', enamelGeo, matEnamel));
    enamelMesh.position.set(0, L.headCenterY, 0.003 * S);
    animGroup.add(enamelMesh);
    enamelGeo.dispose();

    const cupH = 0.028 * S;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGem * 1.14, 0], [L.rGem * 1.20, cupH * 0.55],
        [L.rGem * 1.08, cupH], [L.rGem * 0.92, cupH],
        [L.rGem * 0.84, cupH * 0.35], [0, cupH * 0.35]
    ], 16));
    const cupMesh = markNamedPart(makeMesh('pin_gem_collet_cup', cupGeo, matMetal));
    cupMesh.position.set(0, L.headCenterY, L.frameD * 0.32);
    cupMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bead = makeMesh(`pin_bezel_bead_${i + 1}`, beadGeo, matMetal);
        bead.position.set(
            Math.cos(a) * L.rFrame * 0.89,
            L.headCenterY + Math.sin(a) * L.rFrame * 0.96,
            L.frameD * 0.5 + 0.004 * S
        );
        animGroup.add(bead);
    }
    beadGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, L.gemZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    });
    const gemRawGeo = makeLatheProfile([
        [0, 0],
        [L.rGem * 0.88, L.gemDepth * 0.34],
        [L.rGem, L.gemDepth * 0.50],
        [L.rGem * 0.62, L.gemDepth],
        [0, L.gemDepth]
    ], 8);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo), 0.24, 0.30);
    const gemMesh = markNamedPart(makeMesh('pin_hero_gem', gemGeo, matGem));
    gemMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(gemMesh);
    gemGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(a), s = Math.sin(a);
        const pPts = [
            [c * L.rGem * 1.10, L.headCenterY + s * L.rGem * 1.10, L.frameD * 0.38],
            [c * L.rGem * 1.16, L.headCenterY + s * L.rGem * 1.16, L.gemZ + L.gemDepth * 0.48],
            [c * L.rGem * 0.96, L.headCenterY + s * L.rGem * 0.96, L.gemZ + L.gemDepth * 0.78],
            [c * L.rGem * 0.76, L.headCenterY + s * L.rGem * 0.76, L.gemZ + L.gemDepth * 0.92]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(pPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.006 * S], 10, 6, { profile: 'd_trim' }));
        animGroup.add(makeMesh(`pin_gem_prong_${i + 1}`, prongGeo, matMetal));
        prongGeo.dispose();
    }

    const crownY = L.headCenterY + L.rFrame * 1.04;
    const crownPts = [
        [-0.044 * S, -0.016 * S], [-0.056 * S, 0.022 * S], [-0.022 * S, 0.014 * S],
        [0, 0.052 * S], [0.022 * S, 0.014 * S], [0.056 * S, 0.022 * S], [0.044 * S, -0.016 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.024 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const crownMesh = markNamedPart(makeMesh('pin_crown_crest', crownGeo, matMetal));
    crownMesh.position.set(0, crownY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const crownGemRaw = new THREE.OctahedronGeometry(0.016 * S, 0);
    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(crownGemRaw), 0.22, 0.30);
    const crownGem = makeMesh('pin_crown_gem', crownGemGeo, matSideGem);
    crownGem.position.set(0, crownY + 0.020 * S, 0.012 * S);
    crownGem.scale.set(0.85, 1.15, 0.72);
    animGroup.add(crownGem);
    crownGemGeo.dispose();

    const backDiscPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        backDiscPts.push([Math.cos(a) * L.rBackPlate, Math.sin(a) * L.rBackPlate]);
    }
    const backPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backDiscPts, 0.012 * S, 0.003 * S, {
        axis: 'z', bevelSegments: 2
    }));
    const backPlate = markNamedPart(makeMesh('pin_back_plate', backPlateGeo, matMetal));
    backPlate.position.set(0, L.headCenterY - L.rFrame * 0.14, -L.frameD * 0.5 - 0.003 * S);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    mountSurfaceDecal('pin_back_hallmark_decal', backPlate, matHallmark, [L.rBackPlate * 1.64, L.rBackPlate * 1.64], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const claspY = L.headCenterY + L.rFrame * 0.46;
    const claspZ = -L.frameD * 0.5 - 0.010 * S;
    const hingeGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.020 * S, 0.004 * S, 1, 2.3);
    const hingeMesh = makeMesh('pin_back_hinge_knuckle', hingeGeo, matMetal);
    hingeMesh.position.set(L.rFrame * 0.44, claspY, claspZ);
    animGroup.add(hingeMesh);
    hingeGeo.dispose();

    const catchPts = [
        [-L.rFrame * 0.44, claspY - 0.012 * S, claspZ + 0.008 * S],
        [-L.rFrame * 0.44, claspY - 0.004 * S, claspZ - 0.012 * S],
        [-L.rFrame * 0.44, claspY + 0.012 * S, claspZ - 0.010 * S],
        [-L.rFrame * 0.44, claspY + 0.010 * S, claspZ + 0.006 * S]
    ];
    const catchGeo = makeTaperedTube(catchPts, 0.006 * S, 10, 6, { profile: 'round' });
    animGroup.add(makeMesh('pin_back_clasp_catch', catchGeo, matMetal));
    catchGeo.dispose();

    makeStrutBetween(
        'pin_back_clasp_needle',
        [L.rFrame * 0.44, claspY, claspZ - 0.004 * S],
        [-L.rFrame * 0.44, claspY + 0.002 * S, claspZ - 0.004 * S],
        [0.0045 * S, 0.0030 * S], matSteel, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
    );

    if (hasFiligreeWings) {
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const upperWingPts = [
                [sgn * L.rFrame * 0.84, L.headCenterY + L.rFrame * 0.36, 0],
                [sgn * L.rFrame * 1.24, L.headCenterY + L.rFrame * 0.56, -0.004 * S],
                [sgn * L.rFrame * 1.48, L.headCenterY + L.rFrame * 0.26, -0.006 * S],
                [sgn * L.rFrame * 1.26, L.headCenterY + L.rFrame * 0.02, -0.002 * S]
            ];
            const uWingGeo = bakeConvexEdgeHighlight(makeTaperedTube(upperWingPts, [0.015 * S, 0.013 * S, 0.010 * S, 0.008 * S], 12, 6, { profile: 'd_trim' }));
            animGroup.add(markNamedPart(makeMesh(`pin_wing_upper_${tag}`, uWingGeo, matMetal)));
            uWingGeo.dispose();

            const lowerWingPts = [
                [sgn * L.rFrame * 0.84, L.headCenterY - L.rFrame * 0.32, 0],
                [sgn * L.rFrame * 1.22, L.headCenterY - L.rFrame * 0.44, -0.004 * S],
                [sgn * L.rFrame * 1.38, L.headCenterY - L.rFrame * 0.16, -0.004 * S],
                [sgn * L.rFrame * 1.18, L.headCenterY + L.rFrame * 0.02, -0.002 * S]
            ];
            const lWingGeo = bakeConvexEdgeHighlight(makeTaperedTube(lowerWingPts, [0.014 * S, 0.012 * S, 0.010 * S, 0.008 * S], 12, 6, { profile: 'd_trim' }));
            animGroup.add(makeMesh(`pin_wing_lower_${tag}`, lWingGeo, matMetal));
            lWingGeo.dispose();

            const sCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.024 * S, 0], [0.026 * S, 0.014 * S], [0.018 * S, 0.014 * S], [0, 0.006 * S]
            ], 12));
            const sCup = makeMesh(`pin_side_bezel_${tag}`, sCupGeo, matMetal);
            sCup.position.set(sgn * L.rFrame * 1.18, L.headCenterY + L.rFrame * 0.04, 0.002 * S);
            sCup.rotation.x = Math.PI * 0.5;
            animGroup.add(sCup);
            sCupGeo.dispose();

            const sGemRaw = new THREE.OctahedronGeometry(0.017 * S, 0);
            const sGemGeo = bakeConvexEdgeHighlight(makeFaceted(sGemRaw), 0.22, 0.30);
            const sGem = makeMesh(`pin_side_gem_${tag}`, sGemGeo, matSideGem);
            sGem.position.set(sgn * L.rFrame * 1.18, L.headCenterY + L.rFrame * 0.04, 0.016 * S);
            sGem.scale.set(0.95, 1.15, 0.72);
            animGroup.add(sGem);
            sGemGeo.dispose();

            const dropX = sgn * L.rFrame * 1.18;
            const dropTopY = L.headCenterY - L.rFrame * 0.42;
            makeStrutBetween(
                `pin_drop_link_${tag}`,
                [dropX, dropTopY + 0.006 * S, -0.004 * S],
                [dropX, dropTopY - 0.024 * S, -0.004 * S],
                [0.005 * S, 0.004 * S], matMetal, { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
            );
            const dropBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.013 * S, 0.010 * S], [0.011 * S, 0.024 * S], [0, 0.032 * S]
            ], 10));
            const dropBead = makeMesh(`pin_drop_bead_${tag}`, dropBeadGeo, matMetal);
            dropBead.position.set(dropX, dropTopY - 0.050 * S, -0.004 * S);
            animGroup.add(dropBead);
            dropBeadGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.headCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_gem_pin_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}