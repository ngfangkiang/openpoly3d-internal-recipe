// Asset: genie_lamp | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (handheld_showcase + hinged lid_pivot & arcane core_pivot)
// Direction: vinyl_chibi G2 scalloped brass genie lamp with filigree medallions & wish wisp

export const meta = {
    id: 'genie_lamp',
    name: 'Enchanted Genie Lamp',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'magic_relic', 'openable_lid'],
    sceneTags: ['genie', 'lamp', 'arabian', 'magic', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: ['middle_east'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spoutReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.05 },
        hasMagicWisp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Brass Lamp',
            values: { rarity: 'legendary', accentColor: '', spoutReach: 1.0, openAmount: 0.0, hasMagicWisp: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Silver Lamp',
            values: { rarity: 'rare', accentColor: '', spoutReach: 0.78, openAmount: 0.0, hasMagicWisp: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sultan Grand Relic',
            values: { rarity: 'legendary', accentColor: '', spoutReach: 1.25, openAmount: 0.65, hasMagicWisp: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Awakened Djinn Night',
            values: { rarity: 'epic', accentColor: '#00E5FF', spoutReach: 1.10, openAmount: 0.85, hasMagicWisp: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Sealed Copper Relic',
            values: { rarity: 'epic', accentColor: '#FF3B6B', spoutReach: 0.90, openAmount: 0.35, hasMagicWisp: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arabian_magic_carpet', 'gilded_incense_censer', 'jeweled_sultan_chalice', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spoutReach = clamp(options.spoutReach, 0.78, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasMagicWisp = options.hasMagicWisp !== undefined ? Boolean(options.hasMagicWisp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, spoutReach, openAmount, hasMagicWisp, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: {
            brass: '#B8C4D0', bronze: '#4A5464', filigree: '#DCE6F0',
            velvet: '#233B6E', gem: '#2F6FD6', magic: '#00E5FF', motifBg: '#2C3848'
        },
        epic: {
            brass: '#C97B4B', bronze: '#6E4229', filigree: '#E6B87A',
            velvet: '#5C2342', gem: '#A371F7', magic: '#FF3B6B', motifBg: '#46261A'
        },
        legendary: {
            brass: '#D4A24C', bronze: '#7E5424', filigree: '#F0CA6E',
            velvet: '#7A2032', gem: '#18BFA8', magic: '#00E5FF', motifBg: '#523415'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const magicHex = resolveHex(accentColor, pal.magic);
    const gemHex = resolveHex(accentColor, pal.gem);

    const footH = 0.056 * S;
    const bellyBaseY = footH - 0.008 * S;
    const bellyH = 0.108 * S;
    const bellyTopY = bellyBaseY + bellyH;
    const neckH = 0.026 * S;
    const neckTopY = bellyTopY + neckH;
    const rBellyX = 0.088 * S;
    const rBellyZ = 0.118 * S;
    const rNeck = 0.044 * S;
    const spoutLen = 0.142 * S * spoutReach;

    const L = strictLayout({
        S,
        spoutReach,
        openAmount,
        hasMagicWisp,
        rFoot: 0.072 * S,
        footH,
        rBellyX,
        rBellyZ,
        bellyH,
        bellyBaseY,
        bellyMidY: bellyBaseY + bellyH * 0.48,
        bellyTopY,
        rNeck,
        neckH,
        neckTopY,
        spoutLen,
        spoutTipY: bellyTopY + 0.044 * S,
        spoutTipZ: rBellyZ * 0.62 + spoutLen,
        handleBackZ: -rBellyZ * 0.78 - 0.082 * S * (0.65 + 0.35 * spoutReach),
        handleTopY: neckTopY + 0.050 * S,
        lidH: 0.068 * S,
        lidHingeZ: -rNeck * 0.96,
        lidHingeY: neckTopY - 0.003 * S,
        rMedallion: 0.030 * S
    });

    const matBrass = makeMat('mat_lamp_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBronze = makeMat('mat_lamp_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
        weathering: 'subtle'
    });
    const matFiligree = makeMat('mat_lamp_filigree', 'metal_hardware', {
        color: pal.filigree, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
    });
    const matVelvet = makeMat('mat_lamp_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_lamp_gem', 'glass_clear', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matMagic = makeMat('mat_lamp_magic', 'emissive_core', {
        color: magicHex, roughness: 0.14, metalness: 0.05,
        emissive: magicHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: magicHex, dayEmissiveIntensity: 0.42,
        nightEmissive: magicHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_lamp_medallion_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.motifBg, primaryColor: pal.filigree, accentColor: gemHex, transparentBg: false
        });
        ctx.strokeStyle = pal.filigree;
        ctx.lineWidth = Math.max(4, w * 0.045);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const mHex = rHex(applied.accentColor, p.magic);
        const gHex = rHex(applied.accentColor, p.gem);
        if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
        if (matByName.mat_lamp_bronze) matByName.mat_lamp_bronze.color.set(p.bronze);
        if (matByName.mat_lamp_filigree) matByName.mat_lamp_filigree.color.set(p.filigree);
        if (matByName.mat_lamp_velvet) matByName.mat_lamp_velvet.color.set(p.velvet);
        if (matByName.mat_lamp_gem) {
            matByName.mat_lamp_gem.color.set(gHex);
            setDayEmissive(matByName.mat_lamp_gem, gHex, 0.12);
            setNightEmissive(matByName.mat_lamp_gem, gHex, 0.55);
        }
        if (matByName.mat_lamp_magic) {
            matByName.mat_lamp_magic.color.set(mHex);
            setDayEmissive(matByName.mat_lamp_magic, mHex, 0.42);
            setNightEmissive(matByName.mat_lamp_magic, mHex, 1.55);
        }
    });

    // 1. Pedestal Base & Velvet Pad
    const velvetPadGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.94, 0], [L.rFoot * 0.94, 0.008 * S], [0, 0.008 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('lamp_velvet_pad', velvetPadGeo, matVelvet)));
    velvetPadGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.005 * S], [L.rFoot, 0.005 * S], [L.rFoot * 1.03, 0.014 * S],
        [L.rFoot * 0.88, 0.024 * S], [L.rFoot * 0.44, 0.034 * S],
        [L.rFoot * 0.42, 0.044 * S], [L.rFoot * 0.72, L.footH + 0.006 * S],
        [0, L.footH + 0.006 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('lamp_pedestal_foot', footGeo, matBrass)));
    footGeo.dispose();

    const footCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 0.40, 0.031 * S], [L.rFoot * 0.52, 0.034 * S],
        [L.rFoot * 0.52, 0.044 * S], [L.rFoot * 0.40, 0.047 * S]
    ], 18));
    animGroup.add(makeMesh('lamp_pedestal_collar', footCollarGeo, matBronze));
    footCollarGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const bead = makeMesh(`lamp_foot_bead_${i + 1}`, beadGeo, matFiligree);
        bead.position.set(Math.cos(a) * L.rFoot * 0.96, 0.016 * S, Math.sin(a) * L.rFoot * 0.96);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    // 2. Plump Boat-Shaped Lamp Belly & Scalloped Meridian Ribs
    const bellyScaleZ = L.rBellyZ / L.rBellyX;
    const evalBellyR = (t) => {
        if (t <= 0.08) return L.rBellyX * (0.48 + (t / 0.08) * 0.24);
        if (t <= 0.50) return L.rBellyX * (0.72 + Math.sin(((t - 0.08) / 0.42) * Math.PI * 0.5) * 0.28);
        return L.rBellyX * (0.50 + Math.cos(((t - 0.50) / 0.50) * Math.PI * 0.5) * 0.50);
    };

    const bellyPairs = [[0, L.bellyBaseY]];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        bellyPairs.push([evalBellyR(t), L.bellyBaseY + t * L.bellyH]);
    }
    bellyPairs.push([0, L.bellyTopY]);
    const bellyGeo = makeLatheProfile(bellyPairs, 24, [1.0, 1.0, bellyScaleZ]);
    animGroup.add(markNamedPart(makeMesh('lamp_belly_body', bellyGeo, matBrass)));
    bellyGeo.dispose();

    const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBellyX * 0.96, L.bellyMidY - 0.011 * S], [L.rBellyX * 1.05, L.bellyMidY - 0.007 * S],
        [L.rBellyX * 1.05, L.bellyMidY + 0.007 * S], [L.rBellyX * 0.96, L.bellyMidY + 0.011 * S]
    ], 24, [1.0, 1.0, bellyScaleZ]));
    animGroup.add(markNamedPart(makeMesh('lamp_belly_waist_band', waistBandGeo, matBronze)));
    waistBandGeo.dispose();

    for (let i = 0; i < 8; i++) {
        const ang = (i * 0.25 + 0.125) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const ribPts = [];
        for (let k = 0; k <= 6; k++) {
            const t = 0.08 + (k / 6) * 0.82;
            const rBase = evalBellyR(t) + 0.003 * S;
            ribPts.push([c * rBase, L.bellyBaseY + t * L.bellyH, s * rBase * bellyScaleZ]);
        }
        const ribGeo = makeTaperedTube(ribPts, 0.0045 * S, 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`lamp_belly_rib_${i + 1}`, ribGeo, matFiligree));
        ribGeo.dispose();
    }

    // Hollow recessed neck collar so openAmount > 0 reveals a true arcane interior chamber
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.76, L.bellyTopY - 0.006 * S], [L.rNeck * 1.14, L.bellyTopY - 0.004 * S],
        [L.rNeck * 1.04, L.bellyTopY + L.neckH * 0.55], [L.rNeck * 1.18, L.neckTopY],
        [L.rNeck * 0.84, L.neckTopY], [L.rNeck * 0.76, L.bellyTopY + 0.002 * S],
        [0, L.bellyTopY + 0.002 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('lamp_shoulder_collar', neckCollarGeo, matBronze)));
    neckCollarGeo.dispose();

    const innerGlowWellGeo = makeLatheProfile([
        [0, L.bellyTopY + 0.002 * S], [L.rNeck * 0.72, L.bellyTopY + 0.002 * S],
        [L.rNeck * 0.68, L.bellyTopY + 0.008 * S], [0, L.bellyTopY + 0.009 * S]
    ], 14);
    animGroup.add(makeMesh('lamp_inner_glow_well', innerGlowWellGeo, matMagic, false));
    innerGlowWellGeo.dispose();

    // 3. Sweeping Tapered Spout (+Z)
    const spoutPts = [
        [0, L.bellyMidY + 0.004 * S, L.rBellyZ * 0.54],
        [0, L.bellyMidY + 0.010 * S, L.rBellyZ * 0.92 + L.spoutLen * 0.16],
        [0, L.bellyTopY - 0.006 * S, L.rBellyZ * 0.80 + L.spoutLen * 0.52],
        [0, L.bellyTopY + 0.022 * S, L.rBellyZ * 0.68 + L.spoutLen * 0.82],
        [0, L.spoutTipY, L.spoutTipZ]
    ];
    const spoutRadii = [0.044 * S, 0.036 * S, 0.025 * S, 0.017 * S, 0.015 * S];
    const spoutGeo = makeTaperedTube(spoutPts, spoutRadii, 16, 12, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('lamp_spout_body', spoutGeo, matBrass)));
    spoutGeo.dispose();

    const spoutRidgePts = spoutPts.map((p, idx) => [p[0], p[1] + spoutRadii[idx] * 0.86, p[2]]);
    const spoutRidgeGeo = makeTaperedTube(spoutRidgePts, [0.009 * S, 0.007 * S, 0.0055 * S, 0.0045 * S, 0.004 * S], 14, 6, { profile: 'd_trim' });
    animGroup.add(makeMesh('lamp_spout_crest', spoutRidgeGeo, matFiligree));
    spoutRidgeGeo.dispose();

    const spoutCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.033 * S, -0.008 * S], [0.042 * S, -0.004 * S], [0.042 * S, 0.004 * S], [0.033 * S, 0.008 * S]
    ], 14));
    const spoutCollar = makeMesh('lamp_spout_collar', spoutCollarGeo, matBronze);
    spoutCollar.position.set(0, L.bellyMidY + 0.009 * S, L.rBellyZ * 0.90 + L.spoutLen * 0.12);
    spoutCollar.rotation.x = Math.PI * 0.44;
    animGroup.add(spoutCollar);
    spoutCollarGeo.dispose();

    const spoutTipGroup = new THREE.Group();
    spoutTipGroup.name = 'lamp_spout_tip_group';
    spoutTipGroup.position.set(0, L.spoutTipY, L.spoutTipZ);
    spoutTipGroup.rotation.x = Math.PI * 0.34;
    animGroup.add(spoutTipGroup);

    const spoutLipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.010 * S, -0.012 * S], [0.018 * S, -0.008 * S], [0.023 * S, 0.004 * S],
        [0.019 * S, 0.009 * S], [0.011 * S, 0.006 * S], [0.010 * S, -0.006 * S]
    ], 14));
    spoutTipGroup.add(makeMesh('lamp_spout_lip', spoutLipGeo, matFiligree));
    spoutLipGeo.dispose();

    const spoutEmberGeo = makeLatheProfile([
        [0, -0.004 * S], [0.011 * S, -0.004 * S], [0.010 * S, 0.005 * S], [0, 0.006 * S]
    ], 12);
    spoutTipGroup.add(makeMesh('lamp_spout_ember', spoutEmberGeo, matMagic, false));
    spoutEmberGeo.dispose();

    // 4. Ornate C-Scroll Handle (-Z Back)
    const handlePts = [
        [0, L.bellyMidY + 0.002 * S, -L.rBellyZ * 0.72],
        [0, L.bellyMidY + 0.006 * S, L.handleBackZ * 0.86],
        [0, L.bellyTopY + 0.012 * S, L.handleBackZ],
        [0, L.handleTopY, L.handleBackZ * 0.72],
        [0, L.neckTopY + 0.022 * S, -L.rNeck * 1.48],
        [0, L.neckTopY - 0.008 * S, -L.rNeck * 0.86]
    ];
    const handleRadii = [0.013 * S, 0.010 * S, 0.011 * S, 0.012 * S, 0.0095 * S, 0.0085 * S];
    const handleGeo = makeTaperedTube(handlePts, handleRadii, 20, 8, {
        profile: 'strap', aspect: 1.45, normalHint: [1, 0, 0], capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('lamp_handle_scroll', handleGeo, matBrass)));
    handleGeo.dispose();

    const handleWrapPts = [
        [0, L.bellyMidY + 0.012 * S, L.handleBackZ * 0.90],
        [0, L.bellyTopY + 0.006 * S, L.handleBackZ * 0.98],
        [0, L.bellyTopY + 0.032 * S, L.handleBackZ * 0.94]
    ];
    const handleWrapGeo = makeTaperedTube(handleWrapPts, 0.0135 * S, 10, 8, { profile: 'strap', aspect: 1.42, normalHint: [1, 0, 0] });
    animGroup.add(makeMesh('lamp_handle_wrap', handleWrapGeo, matBronze));
    handleWrapGeo.dispose();

    const thumbLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.010 * S, 0.034 * S, 0.004 * S, 2, 2.3, 0.75));
    const thumbLeaf = makeMesh('lamp_handle_thumb_leaf', thumbLeafGeo, matFiligree);
    thumbLeaf.position.set(0, L.handleTopY + 0.009 * S, L.handleBackZ * 0.68);
    thumbLeaf.rotation.x = -0.35;
    animGroup.add(thumbLeaf);
    thumbLeafGeo.dispose();

    const lowerCurlPts = [
        [0, L.bellyMidY + 0.002 * S, -L.rBellyZ * 0.86],
        [0, L.bellyBaseY + 0.020 * S, -L.rBellyZ * 0.96],
        [0, L.bellyBaseY + 0.008 * S, -L.rBellyZ * 0.78],
        [0, L.bellyBaseY + 0.018 * S, -L.rBellyZ * 0.68]
    ];
    const lowerCurlGeo = makeTaperedTube(lowerCurlPts, [0.008 * S, 0.0065 * S, 0.0055 * S, 0.0045 * S], 12, 6, { profile: 'round' });
    animGroup.add(makeMesh('lamp_handle_curl_finial', lowerCurlGeo, matFiligree));
    lowerCurlGeo.dispose();

    // 5. Articulated Hinged Dome Lid (lid_pivot -> lid_offset, Zeroed Rest Pose)
    const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [0.008 * S, -0.014 * S], [0.008 * S, 0.014 * S], [0, 0.014 * S]
    ], 10));
    const hingeKnuckle = makeMesh('lamp_hinge_knuckle', hingeKnuckleGeo, matBronze);
    hingeKnuckle.position.set(0, L.lidHingeY, L.lidHingeZ);
    hingeKnuckle.rotation.z = Math.PI * 0.5;
    animGroup.add(hingeKnuckle);
    hingeKnuckleGeo.dispose();

    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-90, 0] }, defaultOpenRatio: L.openAmount
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-L.openAmount * 1.48, 0, 0] });

    const lidCenterZ = -L.lidHingeZ;
    const lidRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rNeck * 1.10, 0], [L.rNeck * 1.14, 0.009 * S], [L.rNeck * 0.96, 0.012 * S], [0, 0.012 * S]
    ], 20));
    const lidRim = makeMesh('lamp_lid_rim', lidRimGeo, matBronze);
    lidRim.position.set(0, 0.002 * S, lidCenterZ);
    lidOffset.add(lidRim);
    lidRimGeo.dispose();

    const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.010 * S], [L.rNeck * 0.98, 0.010 * S], [L.rNeck * 1.02, 0.022 * S],
        [L.rNeck * 0.72, 0.038 * S], [L.rNeck * 0.24, 0.050 * S],
        [L.rNeck * 0.16, 0.056 * S], [0, 0.058 * S]
    ], 20));
    const lidDome = markNamedPart(makeMesh('lamp_lid_dome', lidDomeGeo, matBrass));
    lidDome.position.set(0, 0.002 * S, lidCenterZ);
    lidOffset.add(lidDome);
    lidDomeGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.054 * S], [0.011 * S, 0.058 * S], [0.015 * S, 0.068 * S],
        [0.007 * S, 0.080 * S], [0, 0.088 * S]
    ], 14));
    const finial = makeMesh('lamp_lid_finial', finialGeo, matFiligree);
    finial.position.set(0, 0.002 * S, lidCenterZ);
    lidOffset.add(finial);
    finialGeo.dispose();

    const lidGemGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
    const lidGem = makeMesh('lamp_lid_gem', lidGemGeo, matGem);
    lidGem.position.set(0, 0.070 * S, lidCenterZ);
    lidGem.scale.set(1.0, 1.25, 1.0);
    lidOffset.add(lidGem);
    lidGemGeo.dispose();

    // 6. Side Filigree Medallions (Decals) & Diagonal Cabochon Waist Gems
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rMedallion * 1.06, -0.008 * S],
        [L.rMedallion * 1.06, 0.003 * S], [L.rMedallion * 0.96, 0.007 * S],
        [0, 0.007 * S]
    ], 18));
    for (const [side, sgn, faceName] of [['l', 1, '+x'], ['r', -1, '-x']]) {
        const med = markNamedPart(makeMesh(`lamp_medallion_${side}`, medGeo, matFiligree));
        med.position.set(sgn * (L.rBellyX + 0.001 * S), L.bellyMidY, 0);
        med.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(med);
        mountSurfaceDecal(`lamp_medallion_decal_${side}`, med, matMedallionDecal,
            [L.rMedallion * 1.72, L.rMedallion * 1.72],
            { face: faceName, shape: 'circle', surfaceOffset: 0.0045 });
    }
    medGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S], [0.013 * S, -0.004 * S], [0.013 * S, 0.004 * S], [0.009 * S, 0.006 * S], [0, 0.006 * S]
    ], 12));
    const cabGemGeo = new THREE.SphereGeometry(0.0095 * S, 10, 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const gx = Math.cos(ang) * (L.rBellyX * 1.03);
        const gz = Math.sin(ang) * (L.rBellyZ * 1.03);
        const gHost = new THREE.Group();
        gHost.name = `lamp_waist_gem_mount_${i + 1}`;
        gHost.position.set(gx, L.bellyMidY, gz);
        gHost.lookAt(gx * 2, L.bellyMidY, gz * 2);
        animGroup.add(gHost);

        const bez = makeMesh(`lamp_waist_bezel_${i + 1}`, bezelGeo, matFiligree);
        bez.rotation.x = Math.PI * 0.5;
        gHost.add(bez);

        const gem = makeMesh(`lamp_waist_gem_${i + 1}`, cabGemGeo, matGem);
        gem.position.set(0, 0, 0.004 * S);
        gem.scale.set(1.0, 1.0, 0.65);
        gHost.add(gem);
    }
    bezelGeo.dispose();
    cabGemGeo.dispose();

    // 7. Arcane Energy Core & Optional Swirling Genie Wisp (core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.spoutTipY + 0.016 * S, L.spoutTipZ + 0.014 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    });

    if (L.hasMagicWisp) {
        const wispPts = [
            [0, -0.016 * S, -0.014 * S],
            [0.012 * S, 0.022 * S, 0.010 * S],
            [-0.018 * S, 0.068 * S, 0.022 * S],
            [0.016 * S, 0.114 * S, 0.006 * S],
            [0, 0.148 * S, -0.006 * S]
        ];
        const wispRadii = [0.009 * S, 0.015 * S, 0.022 * S, 0.016 * S, 0.006 * S];
        const wispGeo = makeTaperedTube(wispPts, wispRadii, 18, 10, { profile: 'round', capEnds: true });
        const wispMesh = markNamedPart(makeMesh('lamp_magic_wisp_core', wispGeo, matMagic, false));
        wispMesh.userData.allowFloat = true;
        corePivot.add(wispMesh);
        wispGeo.dispose();

        const wishGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
        const wishGem = markNamedPart(makeMesh('lamp_magic_wish_gem', wishGemGeo, matMagic, false));
        wishGem.position.set(0, 0.168 * S, -0.006 * S);
        wishGem.scale.set(0.85, 1.30, 0.85);
        wishGem.userData.allowFloat = true;
        corePivot.add(wishGem);
        wishGemGeo.dispose();

        const haloGeo = new THREE.TorusGeometry(0.044 * S, 0.004 * S, 8, 20);
        const halo = makeMesh('lamp_magic_orbit_ring', haloGeo, matFiligree, false);
        halo.position.set(0, 0.168 * S, -0.006 * S);
        halo.rotation.set(Math.PI * 0.38, 0.3, 0.25);
        halo.userData.allowFloat = true;
        corePivot.add(halo);
        haloGeo.dispose();

        const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0));
        for (const [si, sx, sy, sz, sc] of [
            [1, 0.042, 0.095, 0.024, 1.0],
            [2, -0.040, 0.138, -0.016, 0.85],
            [3, 0.026, 0.198, 0.020, 0.72]
        ]) {
            const spark = makeMesh(`lamp_magic_spark_${si}`, sparkGeo, matMagic, false);
            spark.position.set(sx * S, sy * S, sz * S);
            spark.scale.setScalar(sc);
            spark.userData.allowFloat = true;
            corePivot.add(spark);
        }
        sparkGeo.dispose();
    }

    // 8. Hardware Sockets & Physics Collider
    addSocket('pickup_center', animGroup, [0, L.bellyMidY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('spout_fx', animGroup, [0, L.spoutTipY + 0.008 * S, L.spoutTipZ + 0.008 * S], [-0.45, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_genie_lamp_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}