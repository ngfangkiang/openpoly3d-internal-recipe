// Asset: golden_recurve_bow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi golden recurve bow with sculpted riser, S-curve laminated limbs, solar core_pivot, braided string & skinned tassel.

export const meta = {
    id: 'golden_recurve_bow',
    name: 'Golden Recurve Bow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'recurve', 'ranger', 'elven', 'golden', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.28, min: 1.04, max: 1.52, step: 0.08 },
        recurveSweep: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.36, step: 0.04 },
        hasWingCrest: { type: 'boolean', group: 'structure', default: true },
        hasLimbTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Solar Sovereign Bow',
            values: { rarity: 'legendary', accentColor: '', bowHeight: 1.28, recurveSweep: 0.28, hasWingCrest: true, hasLimbTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Shortbow',
            values: { rarity: 'rare', accentColor: '', bowHeight: 1.04, recurveSweep: 0.20, hasWingCrest: false, hasLimbTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Imperial Warbow',
            values: { rarity: 'legendary', accentColor: '', bowHeight: 1.52, recurveSweep: 0.36, hasWingCrest: true, hasLimbTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Recurve',
            values: { rarity: 'epic', accentColor: '#00E5FF', bowHeight: 1.32, recurveSweep: 0.30, hasWingCrest: true, hasLimbTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunfire War-Crest',
            values: { rarity: 'epic', accentColor: '#FF9E2C', bowHeight: 1.20, recurveSweep: 0.34, hasWingCrest: true, hasLimbTassel: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_vinyl_ranger', 'sunfire_quiver_pack', 'golden_fletched_arrow', 'elven_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 1.04, 1.52, 1.28);
    const recurveSweep = clamp(options.recurveSweep, 0.20, 0.36, 0.28);
    const hasWingCrest = options.hasWingCrest !== undefined ? Boolean(options.hasWingCrest) : true;
    const hasLimbTassel = options.hasLimbTassel !== undefined ? Boolean(options.hasLimbTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowHeight, recurveSweep, hasWingCrest, hasLimbTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C4D2E0', steel: '#8B98A8', core: '#2E3440', wood: '#7C5434', grip: '#4A3222', tassel: '#2F6FD6', string: '#E6DEC8', glow: '#2F81F7' },
        epic: { gold: '#C9A8E8', steel: '#6C5A92', core: '#242736', wood: '#583A52', grip: '#3A2838', tassel: '#A371F7', string: '#EBE3F5', glow: '#A371F7' },
        legendary: { gold: '#E0AE48', steel: '#B98A32', core: '#2C313A', wood: '#6E4224', grip: '#5A3A22', tassel: '#C93B4B', string: '#F3E8D0', glow: '#FFB830' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfH = bowHeight * 0.5 * S;
    const sweep = recurveSweep * S;
    const riserHalfH = 0.195 * S;
    const tipNockY = halfH * 0.965;
    const tipNockZ = -sweep * 0.62;
    const riserFrontZ = 0.068 * S;

    const L = strictLayout({
        S,
        halfH,
        sweep,
        riserHalfH,
        riserThickX: 0.056 * S,
        riserFrontZ,
        rGrip: 0.024 * S,
        gripHalfH: 0.072 * S,
        limbBaseY: riserHalfH - 0.018 * S,
        limbBaseZ: 0.022 * S,
        tipNockY,
        tipNockZ,
        stringZ: tipNockZ,
        rString: 0.0052 * S,
        rRivet: 0.0095 * S,
        muzzleZ: riserFrontZ + (hasWingCrest ? 0.105 * S : 0.055 * S),
        hasWingCrest,
        hasLimbTassel
    });

    const matGold = makeMat('mat_bow_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_bow_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_bow_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_bow_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matString = makeMat('mat_bow_string', 'secondary_trim', {
        color: pal.string, roughness: 0.80, metalness: 0.02, microKind: 'cloth'
    });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_gold) matByName.mat_bow_gold.color.set(p.gold);
        if (matByName.mat_bow_steel) matByName.mat_bow_steel.color.set(p.steel);
        if (matByName.mat_bow_core) matByName.mat_bow_core.color.set(p.core);
        if (matByName.mat_bow_wood) matByName.mat_bow_wood.color.set(p.wood);
        if (matByName.mat_bow_grip) matByName.mat_bow_grip.color.set(p.grip);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_string) matByName.mat_bow_string.color.set(p.string);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.35);
            setNightEmissive(matByName.mat_bow_gem, g, 1.45);
        }
    });

    // Layer 1: Sculpted Riser Backbone & Recessed Core Housing
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -L.riserHalfH],
        [0.048 * S, -L.riserHalfH],
        [0.064 * S, -0.105 * S],
        [L.riserFrontZ, -0.042 * S],
        [L.riserFrontZ, 0.042 * S],
        [0.064 * S, 0.105 * S],
        [0.048 * S, L.riserHalfH],
        [-0.022 * S, L.riserHalfH],
        [-0.030 * S, 0.115 * S],
        [-0.018 * S, 0.068 * S],
        [-0.018 * S, -0.068 * S],
        [-0.030 * S, -0.115 * S]
    ], L.riserThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const riserMesh = markNamedPart(makeMesh('bow_riser_core', riserGeo, matCore));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const coreBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.riserThickX * 0.92, 0.092 * S, 0.026 * S, 0.010 * S, 0.012 * S, 0.005 * S, { face: '+z' }
    ), 0.12);
    const coreBay = markNamedPart(makeMesh('bow_riser_core_bay', coreBayGeo, matGold));
    coreBay.position.set(0, 0, L.riserFrontZ + 0.004 * S);
    animGroup.add(coreBay);
    coreBayGeo.dispose();

    // Layer 4: Ergonomic Leather-Wrapped Grip centered strictly at [0, 0, 0]
    const gripProfile = [
        [0, -L.gripHalfH],
        [L.rGrip * 0.96, -L.gripHalfH],
        [L.rGrip * 1.08, -L.gripHalfH * 0.45],
        [L.rGrip * 1.14, 0],
        [L.rGrip * 1.06, L.gripHalfH * 0.50],
        [L.rGrip * 0.94, L.gripHalfH],
        [0, L.gripHalfH]
    ];
    const gripCoreGeo = makeLatheProfile(gripProfile, 16);
    const gripCore = markNamedPart(makeMesh('bow_grip_core', gripCoreGeo, matGrip));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y) => {
            const u = Math.abs(y) / L.gripHalfH;
            return L.rGrip * (1.14 - 0.16 * u * u);
        },
        -L.gripHalfH * 0.92,
        L.gripHalfH * 0.92,
        { turns: 5.5, samples: 64, thickness: 0.006 * S, width: 0.019 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('bow_grip_wrap', wrapGeo, matGrip));
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rGrip * 1.18, -0.014 * S],
        [L.rGrip * 1.32, 0],
        [L.rGrip * 1.18, 0.014 * S],
        [0, 0.014 * S]
    ], 14), 0.14);
    for (const sy of [-1, 1]) {
        const fer = makeMesh(`bow_grip_ferrule_${sy > 0 ? 'u' : 'l'}`, ferruleGeo, matGold);
        fer.position.set(0, sy * (L.gripHalfH + 0.006 * S), 0);
        animGroup.add(fer);
    }
    ferruleGeo.dispose();

    // Arrow shelf / rest bracket on +X side of riser above grip
    const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.020 * S, 0.064 * S, 0.006 * S, 2, 2.4), 0.12);
    const arrowRest = markNamedPart(makeMesh('bow_arrow_rest', restGeo, matGold));
    arrowRest.position.set(L.riserThickX * 0.56, 0.056 * S, 0.022 * S);
    animGroup.add(arrowRest);
    restGeo.dispose();

    // Limb pockets, recurve S-curve limbs, golden spines, binding bands & siyah tips
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.24, 0.082 * S, 0.088 * S, 0.012 * S, 2, 2.45), 0.14);
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 0.96, 0.034 * S, 0.044 * S, 0.008 * S, 2, 2.4), 0.14);
    const nockCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [0.018 * S, -0.018 * S],
        [0.024 * S, 0],
        [0.016 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 12), 0.14);

    let lowerBandPos = [0, -halfH * 0.54, -sweep * 0.42];
    const pocketMeshes = [];

    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'u' : 'l';

        const pocket = markNamedPart(makeMesh(`bow_limb_pocket_${tag}`, pocketGeo, matGold));
        pocket.position.set(0, sy * (L.riserHalfH - 0.012 * S), 0.012 * S);
        animGroup.add(pocket);
        pocketMeshes.push(pocket);

        for (const sx of [-1, 1]) {
            for (const rz of [-0.022 * S, 0.022 * S]) {
                const riv = makeMesh(`pocket_rivet_${tag}_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
                riv.position.set(sx * (L.riserThickX * 0.62), sy * (L.riserHalfH - 0.012 * S), 0.012 * S + rz);
                animGroup.add(riv);
            }
        }

        // S-curve recurve limb control points (starts embedded inside pocket, sweeps -Z, curls back +Z at siyah tip)
        const limbPts = [
            [0, sy * (L.limbBaseY - 0.015 * S), L.limbBaseZ],
            [0, sy * (L.riserHalfH + (halfH - L.riserHalfH) * 0.24), -sweep * 0.18],
            [0, sy * (L.riserHalfH + (halfH - L.riserHalfH) * 0.52), -sweep * 0.68],
            [0, sy * (L.riserHalfH + (halfH - L.riserHalfH) * 0.78), -sweep * 0.96],
            [0, sy * (L.riserHalfH + (halfH - L.riserHalfH) * 0.93), -sweep * 0.80],
            [0, sy * L.tipNockY, L.tipNockZ]
        ];
        const limbRadii = [0.026 * S, 0.024 * S, 0.021 * S, 0.018 * S, 0.015 * S, 0.013 * S];

        const limbGeo = makeTaperedTube(limbPts, limbRadii, 22, 10, {
            profile: 'd_trim', aspect: 1.48, normalHint: [1, 0, 0]
        });
        const limbMesh = markNamedPart(makeMesh(`bow_limb_${tag}`, limbGeo, matWood));
        animGroup.add(limbMesh);
        limbGeo.dispose();

        // Outer golden spine overlay along +Z face of limb
        const spinePts = limbPts.map(([x, y, z], idx) => {
            const zPush = idx === 0 ? 0.010 * S : (idx === limbPts.length - 1 ? 0.008 * S : 0.013 * S);
            return [x, y, z + zPush];
        });
        const spineRadii = [0.016 * S, 0.015 * S, 0.0135 * S, 0.0115 * S, 0.0095 * S, 0.008 * S];
        const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, spineRadii, 20, 8, {
            profile: 'blade_lock', aspect: 1.35, normalHint: [1, 0, 0]
        }), 0.15);
        const spineMesh = markNamedPart(makeMesh(`bow_limb_spine_${tag}`, spineGeo, matGold));
        animGroup.add(spineMesh);
        spineGeo.dispose();

        // Mid-limb gilded reinforcement bands
        const band1Pt = limbPts[2];
        const band2Pt = limbPts[3];
        const band1 = makeMesh(`bow_limb_band_${tag}_1`, bandGeo, matGold);
        band1.position.set(0, band1Pt[1], band1Pt[2]);
        band1.rotation.x = sy * 0.42;
        animGroup.add(band1);

        const band2 = makeMesh(`bow_limb_band_${tag}_2`, bandGeo, matSteel);
        band2.position.set(0, band2Pt[1], band2Pt[2]);
        band2.rotation.x = sy * 0.25;
        band2.scale.set(0.86, 0.86, 0.86);
        animGroup.add(band2);

        for (const sx of [-1, 1]) {
            const br = makeMesh(`band_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            br.position.set(sx * (L.riserThickX * 0.48), band1Pt[1], band1Pt[2]);
            animGroup.add(br);
        }

        if (sy < 0) {
            lowerBandPos = [0, band1Pt[1], band1Pt[2]];
        }

        // Sculpted recurve siyah tip horn/wing cap
        const siyahGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.018 * S, -0.022 * S],
            [0.030 * S, -0.018 * S],
            [0.068 * S, 0.018 * S],
            [0.044 * S, 0.046 * S],
            [-0.008 * S, 0.024 * S],
            [-0.026 * S, 0.002 * S]
        ], 0.032 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
        const siyah = markNamedPart(makeMesh(`bow_siyah_tip_${tag}`, siyahGeo, matGold));
        siyah.position.set(0, sy * L.tipNockY, L.tipNockZ);
        if (sy < 0) siyah.rotation.x = Math.PI;
        animGroup.add(siyah);
        siyahGeo.dispose();

        const nockCollar = makeMesh(`bow_nock_collar_${tag}`, nockCollarGeo, matCore);
        nockCollar.position.set(0, sy * (L.tipNockY - 0.012 * S), L.tipNockZ - 0.006 * S);
        nockCollar.rotation.x = sy * -0.55;
        animGroup.add(nockCollar);

        // Optional structural Wing-Crests & Limb Inlay Gems
        if (hasWingCrest) {
            const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0.0, -0.028 * S],
                [0.068 * S, -0.012 * S],
                [0.095 * S, 0.036 * S],
                [0.056 * S, 0.072 * S],
                [0.012 * S, 0.042 * S],
                [-0.012 * S, 0.010 * S]
            ], 0.030 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
            const wingMesh = markNamedPart(makeMesh(`bow_riser_wing_${tag}`, wingGeo, matGold));
            wingMesh.position.set(0, sy * (L.riserHalfH - 0.028 * S), L.riserFrontZ - 0.014 * S);
            if (sy < 0) wingMesh.rotation.x = Math.PI;
            animGroup.add(wingMesh);
            wingGeo.dispose();

            const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [-0.012 * S, -0.048 * S],
                [0.036 * S, -0.018 * S],
                [0.046 * S, 0.040 * S],
                [0.010 * S, 0.058 * S],
                [-0.014 * S, 0.020 * S]
            ], 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
            const finMesh = makeMesh(`bow_limb_fin_${tag}`, finGeo, matGold);
            finMesh.position.set(0, band1Pt[1], band1Pt[2] + 0.018 * S);
            finMesh.rotation.x = sy * 0.36;
            if (sy < 0) finMesh.rotation.x = Math.PI - 0.36;
            animGroup.add(finMesh);
            finGeo.dispose();

            const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.034 * S, 0.016 * S, 0.005 * S, 2, 2.4), 0.12);
            const bezel = makeMesh(`bow_limb_bezel_${tag}`, bezelGeo, matCore);
            bezel.position.set(0, band1Pt[1], band1Pt[2] + 0.020 * S);
            bezel.rotation.x = sy * 0.42;
            animGroup.add(bezel);
            bezelGeo.dispose();

            const limbGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
            const limbGem = makeMesh(`bow_limb_gem_${tag}`, limbGemGeo, matGem, false);
            limbGem.position.set(0, band1Pt[1], band1Pt[2] + 0.026 * S);
            limbGem.scale.set(0.72, 1.25, 0.72);
            animGroup.add(limbGem);
            limbGemGeo.dispose();
        }
    }

    rivetGeo.dispose();
    pocketGeo.dispose();
    bandGeo.dispose();
    nockCollarGeo.dispose();

    // 256px Heraldic Sun-Feather Crest Decals on both flanks of upper riser pocket
    const crestMat = makeCanvasDecal('mat_bow_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.15);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.85);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    const upperPocket = pocketMeshes[1];
    mountSurfaceDecal('bow_pocket_crest_l', upperPocket, crestMat, [0.052 * S, 0.052 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('bow_pocket_crest_r', upperPocket, crestMat, [0.052 * S, 0.052 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Layer 5: Solar Energy Core under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.riserFrontZ + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const coreGem = makeMesh('bow_core_gem', coreGemGeo, matGem, false);
    coreGem.scale.set(0.82, 1.32, 0.82);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.028 * S, 0.0045 * S, 8, 16);
    const coreRing = makeMesh('bow_core_halo_ring', coreRingGeo, matGold);
    coreRing.position.set(0, 0, L.riserFrontZ + 0.014 * S);
    animGroup.add(coreRing);
    coreRingGeo.dispose();

    // Taut Braided Bowstring + Center Serving & Brass Nock Beads
    const stringGeo = makeTaperedTube([
        [0, L.tipNockY - 0.006 * S, L.stringZ],
        [0, 0.02 * S, L.stringZ],
        [0, -(L.tipNockY - 0.006 * S), L.stringZ]
    ], [L.rString, L.rString, L.rString], 16, 8, { profile: 'round' });
    const bowString = markNamedPart(makeMesh('bow_string', stringGeo, matString));
    animGroup.add(bowString);
    stringGeo.dispose();

    const servingGeo = makeLatheProfile([
        [0, -0.048 * S],
        [L.rString * 1.65, -0.048 * S],
        [L.rString * 1.90, 0],
        [L.rString * 1.65, 0.048 * S],
        [0, 0.048 * S]
    ], 10);
    const servingMesh = markNamedPart(makeMesh('bow_string_serving', servingGeo, matGrip));
    servingMesh.position.set(0, 0.02 * S, L.stringZ);
    animGroup.add(servingMesh);
    servingGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sy of [-1, 1]) {
        const bead = makeMesh(`bow_nock_bead_${sy > 0 ? 'u' : 'l'}`, beadGeo, matGold);
        bead.position.set(0, 0.02 * S + sy * 0.018 * S, L.stringZ);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    // Optional Skinned Limb Tassel (tassel_pivot -> tassel_1..3_bone, length <= 0.16 m)
    if (hasLimbTassel) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const tasselRing = makeMesh('bow_tassel_ring', ringGeo, matGold);
        tasselRing.position.set(0, lowerBandPos[1] - 0.016 * S, lowerBandPos[2] - 0.016 * S);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, lowerBandPos[1] - 0.024 * S, lowerBandPos[2] - 0.018 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bow_limb_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.068 * S, -0.010 * S],
            [0.012 * S, -0.135 * S, -0.016 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Strongly-bound Hardware Interface Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.02 * S, L.stringZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, 0.055 * S, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}