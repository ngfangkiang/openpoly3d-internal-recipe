// Asset: boarding_pike | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Naval Boarding Pike (handheld_weapon / handheld_showcase / vinyl_chibi)
// Grip-centered two-handed maritime polearm with langets, boarding grapple hook, and skinned pennant.

export const meta = {
    id: 'boarding_pike',
    name: 'Naval Boarding Pike',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_polearm', 'boarding_hook', 'energy_core'],
    sceneTags: ['weapon', 'pike', 'polearm', 'boarding_pike', 'pirate', 'naval', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.48, min: 1.24, max: 1.72, step: 0.12 },
        headWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.36, step: 0.04 },
        boardingRig: { type: 'select', group: 'structure', default: 'full_rig', options: ['spear_only', 'hook_only', 'full_rig'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Corsair Boarding Pike',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 1.48, headWidth: 0.28, boardingRig: 'full_rig', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Deckhand Half-Pike',
            values: { rarity: 'rare', accentColor: '', shaftLength: 1.24, headWidth: 0.20, boardingRig: 'spear_only', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Admiral Great Pike',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 1.72, headWidth: 0.36, boardingRig: 'full_rig', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Abyssal Tide Pike',
            values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.54, headWidth: 0.30, boardingRig: 'full_rig', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heavy Grapple Bill',
            values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.36, headWidth: 0.34, boardingRig: 'hook_only', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['pirate_cutlass', 'flintlock_boarding_pistol', 'captain_vinyl_corsair', 'nautical_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildHeroBlade,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.24, 1.72, 1.48);
    const headWidth = clamp(options.headWidth, 0.20, 0.36, 0.28);
    const boardingRig = pick(options.boardingRig, ['spear_only', 'hook_only', 'full_rig'], 'full_rig');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headWidth, boardingRig, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: {
            wood: '#8C6038', blade: '#C2CEDB', brass: '#B29664', iron: '#3A414A',
            leather: '#4E3422', pennant: '#2F6FD6', glow: '#2F81F7'
        },
        epic: {
            wood: '#684428', blade: '#B6C6DA', brass: '#C49652', iron: '#2A303C',
            leather: '#3C2824', pennant: '#3B8C5A', glow: '#00E5FF'
        },
        legendary: {
            wood: '#7E522C', blade: '#DCE4EC', brass: '#D4A24C', iron: '#323842',
            leather: '#5A3A22', pennant: '#C93B4B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasHook = boardingRig === 'hook_only' || boardingRig === 'full_rig';
    const hasPennant = boardingRig === 'full_rig';

    const shaftTotal = shaftLength * S;
    const buttY = -shaftTotal * 0.48;
    const collarY = shaftTotal * 0.52;
    const bladeLen = 0.42 * S;

    const L = strictLayout({
        S,
        shaftTotal,
        buttY,
        collarY,
        offhandY: -0.34 * S,
        rShaft: 0.023 * S,
        rGrip: 0.027 * S,
        rButt: 0.036 * S,
        rSocket: 0.039 * S,
        headW: headWidth * S,
        guardThickX: 0.056 * S,
        bladeLen,
        bladeWBase: 0.115 * S,
        bladeWShoulder: 0.148 * S,
        bladeThickX: 0.046 * S,
        langetLen: 0.28 * S,
        emblemY: collarY - 0.15 * S,
        bladeBaseY: collarY + 0.088 * S,
        hasHook: hasHook ? 1 : 0,
        hasPennant: hasPennant ? 1 : 0
    });

    const matWood = makeMat('mat_pike_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matBlade = makeMat('mat_pike_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_pike_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_pike_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matLeather = makeMat('mat_pike_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matPennant = makeMat('mat_pike_pennant', 'cloth_accent', {
        color: pal.pennant, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_pike_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pike_wood) matByName.mat_pike_wood.color.set(p.wood);
        if (matByName.mat_pike_blade) matByName.mat_pike_blade.color.set(p.blade);
        if (matByName.mat_pike_brass) matByName.mat_pike_brass.color.set(p.brass);
        if (matByName.mat_pike_iron) matByName.mat_pike_iron.color.set(p.iron);
        if (matByName.mat_pike_leather) matByName.mat_pike_leather.color.set(p.leather);
        if (matByName.mat_pike_pennant) matByName.mat_pike_pennant.color.set(p.pennant);
        if (matByName.mat_pike_gem) {
            matByName.mat_pike_gem.color.set(g);
            setDayEmissive(matByName.mat_pike_gem, g, 0.30);
            setNightEmissive(matByName.mat_pike_gem, g, 1.45);
        }
    });

    // 1. Sculpted Oak Polearm Shaft (with ergonomic swells at both grip zones)
    const shaftGeo = makeLatheProfile([
        [0, L.buttY + 0.04 * S],
        [L.rShaft * 0.92, L.buttY + 0.04 * S],
        [L.rShaft * 0.96, L.offhandY - 0.12 * S],
        [L.rGrip * 1.02, L.offhandY],
        [L.rShaft * 0.98, L.offhandY + 0.12 * S],
        [L.rShaft * 0.95, -0.14 * S],
        [L.rGrip * 1.04, 0],
        [L.rShaft * 0.98, 0.14 * S],
        [L.rShaft * 1.05, L.collarY - 0.12 * S],
        [L.rShaft * 1.18, L.collarY + 0.02 * S],
        [0, L.collarY + 0.02 * S]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('pike_shaft_wood', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Brass Counterweight Ferrule & Faceted Butt-Spike
    const buttFerruleGeo = makeLatheProfile([
        [0, L.buttY - 0.02 * S],
        [L.rButt * 0.72, L.buttY - 0.02 * S],
        [L.rButt * 1.10, L.buttY + 0.022 * S],
        [L.rButt * 0.92, L.buttY + 0.055 * S],
        [L.rShaft * 1.14, L.buttY + 0.088 * S],
        [L.rShaft * 1.02, L.buttY + 0.115 * S],
        [0, L.buttY + 0.115 * S]
    ], 14);
    const buttFerrule = markNamedPart(makeMesh('pike_butt_ferrule', buttFerruleGeo, matBrass));
    animGroup.add(buttFerrule);
    buttFerruleGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.buttY - 0.145 * S],
        [L.rButt * 0.64, L.buttY - 0.032 * S],
        [L.rButt * 0.56, L.buttY - 0.008 * S],
        [0, L.buttY - 0.008 * S]
    ], 6)), 0.12);
    const buttSpike = markNamedPart(makeMesh('pike_butt_spike', buttSpikeGeo, matIron));
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    const buttCollarGeo = makeLatheProfile([
        [0, L.buttY + 0.095 * S],
        [L.rShaft * 1.32, L.buttY + 0.102 * S],
        [L.rShaft * 1.36, L.buttY + 0.114 * S],
        [L.rShaft * 1.24, L.buttY + 0.126 * S],
        [0, L.buttY + 0.126 * S]
    ], 12);
    animGroup.add(makeMesh('pike_butt_collar_ring', buttCollarGeo, matIron));
    buttCollarGeo.dispose();

    // 3. Spiral Leather Grip Wraps & Brass Bolsters (Main Grip at y=0 + Offhand Grip)
    const bolsterGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rGrip * 1.24, -0.014 * S],
        [L.rGrip * 1.34, 0],
        [L.rGrip * 1.24, 0.014 * S],
        [0, 0.014 * S]
    ], 12);

    const mainWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.03, -0.105 * S, 0.105 * S, {
        turns: 4.5, samples: 44, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('pike_grip_wrap_main', mainWrapGeo, matLeather)));
    mainWrapGeo.dispose();

    const mainBolsterTop = makeMesh('pike_grip_bolster_top', bolsterGeo, matBrass);
    mainBolsterTop.position.set(0, 0.114 * S, 0);
    animGroup.add(mainBolsterTop);

    const mainBolsterBot = makeMesh('pike_grip_bolster_bot', bolsterGeo, matBrass);
    mainBolsterBot.position.set(0, -0.114 * S, 0);
    animGroup.add(mainBolsterBot);

    const offWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.01, L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, {
        turns: 4.0, samples: 40, thickness: 0.005 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('pike_grip_wrap_offhand', offWrapGeo, matLeather)));
    offWrapGeo.dispose();

    const offBolsterTop = makeMesh('pike_offhand_bolster_top', bolsterGeo, matBrass);
    offBolsterTop.position.set(0, L.offhandY + 0.104 * S, 0);
    animGroup.add(offBolsterTop);

    const offBolsterBot = makeMesh('pike_offhand_bolster_bot', bolsterGeo, matBrass);
    offBolsterBot.position.set(0, L.offhandY - 0.104 * S, 0);
    animGroup.add(offBolsterBot);
    bolsterGeo.dispose();

    const midBandGeo = makeLatheProfile([
        [0, -0.024 * S],
        [L.rShaft * 1.24, -0.024 * S],
        [L.rShaft * 1.32, 0],
        [L.rShaft * 1.24, 0.024 * S],
        [0, 0.024 * S]
    ], 12);
    const midBand = makeMesh('pike_shaft_band_mid', midBandGeo, matBrass);
    midBand.position.set(0, L.collarY * 0.45, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    // 4. Forged Iron Langets (Cheek Straps) & Medallion Shield Housing
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.langetLen, 0.016 * S, 0.005 * S, 2, 2.4), 0.10);
    for (const [idx, sz] of [-1, 1].entries()) {
        const langet = makeMesh(`pike_langet_${idx === 0 ? 'back' : 'front'}`, langetGeo, matIron);
        langet.position.set(0, L.collarY - L.langetLen * 0.52, sz * (L.rShaft * 1.02));
        animGroup.add(langet);
    }
    langetGeo.dispose();

    const shieldPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaft * 2.55, 0.092 * S, 0.092 * S, 0.012 * S, 2, 2.5), 0.10);
    const shieldPlate = markNamedPart(makeMesh('pike_langet_shield_plate', shieldPlateGeo, matIron));
    shieldPlate.position.set(0, L.emblemY, 0);
    animGroup.add(shieldPlate);
    shieldPlateGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_pike_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
            bgColor: pal.iron, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.34 });
    mountSurfaceDecal('pike_emblem_l', shieldPlate, emblemMat, [0.064 * S, 0.064 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('pike_emblem_r', shieldPlate, emblemMat, [0.064 * S, 0.064 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    const langetRivetYs = [L.collarY - 0.075 * S, L.collarY - 0.245 * S];
    for (const [iy, ry] of langetRivetYs.entries()) {
        for (const [iz, sz] of [-1, 1].entries()) {
            const riv = makeMesh(`pike_langet_rivet_${iy}_${iz}`, rivetGeo, matBrass);
            riv.position.set(0, ry, sz * (L.rShaft * 1.02 + 0.008 * S));
            animGroup.add(riv);
        }
    }

    // 5. Heavy Naval Socket Bell, Sculpted Cross-Lugs & Energy Core
    const socketBellGeo = makeLatheProfile([
        [0, L.collarY - 0.055 * S],
        [L.rShaft * 1.24, L.collarY - 0.055 * S],
        [L.rSocket * 1.05, L.collarY - 0.015 * S],
        [L.rSocket * 1.28, L.collarY + 0.015 * S],
        [L.rSocket * 1.12, L.collarY + 0.048 * S],
        [0, L.collarY + 0.048 * S]
    ], 14);
    const socketBell = markNamedPart(makeMesh('pike_socket_bell', socketBellGeo, matBrass));
    animGroup.add(socketBell);
    socketBellGeo.dispose();

    const lugHalf = L.headW * 0.42;
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-lugHalf, 0.022 * S], [-lugHalf * 0.60, -0.026 * S], [0, -0.040 * S],
        [lugHalf * 0.60, -0.026 * S], [lugHalf, 0.022 * S], [lugHalf * 0.84, 0.052 * S],
        [lugHalf * 0.34, 0.036 * S], [0, 0.056 * S], [-lugHalf * 0.34, 0.036 * S], [-lugHalf * 0.84, 0.052 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const crossLugs = markNamedPart(makeMesh('pike_cross_lugs', lugGeo, matBrass));
    crossLugs.position.set(0, L.collarY + 0.026 * S, 0);
    animGroup.add(crossLugs);
    lugGeo.dispose();

    const collarHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.095 * S, L.bladeWBase * 1.18, 0.012 * S, 2, 2.5), 0.10);
    const collarHousing = markNamedPart(makeMesh('pike_collar_housing', collarHousingGeo, matIron));
    collarHousing.position.set(0, L.collarY + 0.072 * S, 0);
    animGroup.add(collarHousing);
    collarHousingGeo.dispose();

    for (const [ix, sx] of [-1, 1].entries()) {
        for (const [iz, sz] of [-1, 1].entries()) {
            const cRiv = makeMesh(`pike_collar_rivet_${ix}_${iz}`, rivetGeo, matBlade);
            cRiv.position.set(sx * (L.guardThickX * 0.50), L.collarY + 0.030 * S, sz * (lugHalf * 0.56));
            animGroup.add(cRiv);
        }
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY + 0.028 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    corePivot.add(makeMesh('pike_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 6. Hero Faceted Pike Blade (+Y tip, +-Z cutting edges)
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matIron, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'pike_hero_blade'
    });
    bladeRes.group.position.set(0, L.bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // 7. Structure Option: Naval Boarding Grapple Hook (-Z) & Rigging-Cutter Spur (+Z)
    if (hasHook) {
        const hSpan = L.headW * 0.62;
        const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.02 * S, 0.095 * S],
            [-hSpan * 0.55, 0.088 * S],
            [-hSpan * 0.96, 0.024 * S],
            [-hSpan * 1.00, -0.056 * S],
            [-hSpan * 0.72, -0.095 * S],
            [-hSpan * 0.58, -0.056 * S],
            [-hSpan * 0.66, -0.008 * S],
            [-hSpan * 0.36, 0.034 * S],
            [-0.02 * S, 0.028 * S]
        ], L.bladeThickX * 0.84, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.15);
        const hookMesh = markNamedPart(makeMesh('pike_boarding_hook', hookGeo, matBlade));
        hookMesh.position.set(0, L.collarY + 0.068 * S, 0);
        animGroup.add(hookMesh);
        hookGeo.dispose();

        const hookBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.056 * S, 0.072 * S, 0.010 * S, 2, 2.4), 0.10);
        const hookBrace = makeMesh('pike_hook_brace', hookBraceGeo, matBrass);
        hookBrace.position.set(0, L.collarY + 0.115 * S, -0.048 * S);
        animGroup.add(hookBrace);
        hookBraceGeo.dispose();

        const spurSpan = L.headW * 0.44;
        const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.02 * S, 0.082 * S],
            [spurSpan * 0.72, 0.055 * S],
            [spurSpan * 1.00, 0.118 * S],
            [spurSpan * 0.58, 0.010 * S],
            [0.02 * S, 0.018 * S]
        ], L.bladeThickX * 0.78, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        const spurMesh = markNamedPart(makeMesh('pike_cutter_spur', spurGeo, matBlade));
        spurMesh.position.set(0, L.collarY + 0.066 * S, 0);
        animGroup.add(spurMesh);
        spurGeo.dispose();

        for (const [ix, sx] of [-1, 1].entries()) {
            const hRiv = makeMesh(`pike_hook_rivet_${ix}`, rivetGeo, matIron);
            hRiv.position.set(sx * (L.guardThickX * 0.40), L.collarY + 0.115 * S, -0.056 * S);
            animGroup.add(hRiv);
        }
    }
    rivetGeo.dispose();

    // 8. Structure Option: Skinned Nautical Pennant / Tassel (<= 0.16m drop)
    if (hasPennant) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const pennantRing = makeMesh('pike_pennant_ring', ringGeo, matBrass);
        pennantRing.position.set(0, L.collarY - 0.036 * S, -(L.rSocket * 1.12));
        animGroup.add(pennantRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.collarY - 0.044 * S, -(L.rSocket * 1.18)], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const pennant = makeSkinnedTube('pike_pennant_ribbon', [
            [0, 0, 0],
            [0.006 * S, -0.065 * S, -0.024 * S],
            [0.012 * S, -0.132 * S, -0.042 * S]
        ], [0.015 * S, 0.025 * S, 0.007 * S], matPennant, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of pennant.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_pike_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}