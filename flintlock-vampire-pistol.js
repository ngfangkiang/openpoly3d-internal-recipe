// Asset: flintlock_vampire_pistol | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Gothic vinyl-chibi flintlock vampire-hunter pistol with articulated recoil breech, hammer, trigger, blood-vial core, and silver stake bayonet.
// Grip-center locked at [0, 0, 0], muzzle +Z with zero bore obstruction.

export const meta = {
    id: 'flintlock_vampire_pistol',
    name: 'Flintlock Vampire Pistol',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'one_handed', 'flintlock_hammer', 'energy_core'],
    sceneTags: ['weapon', 'pistol', 'flintlock', 'vampire', 'gothic', 'victorian', 'silver', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.46, step: 0.04 },
        hasSilverBayonet: { type: 'boolean', group: 'structure', default: true },
        hasBloodVialCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Hunter Flintlock', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.34, hasSilverBayonet: true, hasBloodVialCore: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Silver Derringer', values: { rarity: 'rare', accentColor: '', barrelLength: 0.24, hasSilverBayonet: false, hasBloodVialCore: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Inquisitor Dragoon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.46, hasSilverBayonet: true, hasBloodVialCore: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bloodmoon Nocturne', values: { rarity: 'epic', accentColor: '#FF2A5F', barrelLength: 0.38, hasSilverBayonet: true, hasBloodVialCore: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Dueling Stake-Free', values: { rarity: 'epic', accentColor: '#9E3BFF', barrelLength: 0.30, hasSilverBayonet: false, hasBloodVialCore: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['victorian_vampire_hunter', 'silver_stake_dagger', 'gothic_bat_cloak', 'crimson_blood_elixir'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeDiamondBlade,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.24, 0.46, 0.34);
    const hasSilverBayonet = options.hasSilverBayonet !== undefined ? Boolean(options.hasSilverBayonet) : true;
    const hasBloodVialCore = options.hasBloodVialCore !== undefined ? Boolean(options.hasBloodVialCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, hasSilverBayonet, hasBloodVialCore, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#5A3A28', grip: '#3A2622', silver: '#C2CDD9', iron: '#343A44', brass: '#B69A64', glow: '#38BDF8' },
        epic: { wood: '#3A2432', grip: '#2B1B28', silver: '#C6CEE0', iron: '#2A2838', brass: '#C49A52', glow: '#B84DFF' },
        legendary: { wood: '#4E2422', grip: '#381920', silver: '#D6DFE8', iron: '#2C2F38', brass: '#D4A24C', glow: '#FF2A55' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLenScaled = barrelLength * S;
    const recFrontZ = 0.145 * S;
    const muzzleZ = recFrontZ + barrelLenScaled;

    const L = strictLayout({
        S,
        rGrip: 0.028 * S,
        rPommel: 0.044 * S,
        recW: 0.068 * S,
        recH: 0.076 * S,
        recLen: 0.165 * S,
        recY: 0.088 * S,
        recCenterZ: 0.068 * S,
        recFrontZ,
        barrelY: 0.106 * S,
        barrelLen: barrelLenScaled,
        rBarrelBase: 0.029 * S,
        rBarrelMid: 0.025 * S,
        rMuzzle: 0.036 * S,
        rBore: 0.015 * S,
        muzzleZ,
        forendLen: barrelLenScaled * 0.72,
        underY: 0.056 * S,
        recoilStroke: 0.038 * S,
        rRivet: 0.0065 * S,
        hasSilverBayonet,
        hasBloodVialCore
    });

    const matWood = makeMat('mat_flint_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matGrip = makeMat('mat_flint_grip', 'secondary_trim', { color: pal.grip, roughness: 0.78, metalness: 0.03, microKind: 'leather' });
    const matSilver = makeMat('mat_flint_silver', 'metal_hardware', { color: pal.silver, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matIron = makeMat('mat_flint_iron', 'primary_surface', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_flint_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_flint_glass', 'glass_clear', {
        color: '#DCEEFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGem = makeMat('mat_flint_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flint_wood) matByName.mat_flint_wood.color.set(p.wood);
        if (matByName.mat_flint_grip) matByName.mat_flint_grip.color.set(p.grip);
        if (matByName.mat_flint_silver) matByName.mat_flint_silver.color.set(p.silver);
        if (matByName.mat_flint_iron) matByName.mat_flint_iron.color.set(p.iron);
        if (matByName.mat_flint_brass) matByName.mat_flint_brass.color.set(p.brass);
        if (matByName.mat_flint_gem) {
            matByName.mat_flint_gem.color.set(g);
            setDayEmissive(matByName.mat_flint_gem, g, 0.35);
            setNightEmissive(matByName.mat_flint_gem, g, 1.55);
        }
    });

    // --- 1. Swept Flintlock Stock, Ergonomic Grip & Bat-Wing Pommel (z <= 0 -> receiver) ---
    const stockPts = [
        [0, -0.095 * S, -0.102 * S],
        [0, -0.048 * S, -0.046 * S],
        [0, 0.0, 0.0],
        [0, 0.044 * S, 0.026 * S],
        [0, 0.072 * S, 0.068 * S]
    ];
    const stockGeo = makeTaperedTube(stockPts, [0.036 * S, 0.029 * S, L.rGrip, 0.026 * S, 0.033 * S], 18, 12, {
        profile: 'round', aspect: 1.24, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('pistol_stock_grip', stockGeo, matWood)));
    stockGeo.dispose();

    const gripWrapPts = [
        [0, -0.042 * S, -0.040 * S],
        [0, -0.014 * S, -0.012 * S],
        [0, 0.014 * S, 0.011 * S],
        [0, 0.036 * S, 0.022 * S]
    ];
    const gripWrapGeo = makeTaperedTube(gripWrapPts, [0.032 * S, 0.0315 * S, 0.031 * S, 0.029 * S], 12, 12, {
        profile: 'round', aspect: 1.22, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('pistol_grip_leather', gripWrapGeo, matGrip)));
    gripWrapGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const t = (i - 1) * 0.024 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.15, 0.011 * S, L.rGrip * 2.35, 0.004 * S, 2, 2.4));
        const band = makeMesh(`grip_silver_ring_${i}`, bandGeo, matSilver);
        band.position.set(0, t, t * 0.85);
        band.rotation.x = 0.62;
        animGroup.add(band);
        bandGeo.dispose();
    }

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.042 * S], [0.022 * S, -0.038 * S], [L.rPommel, -0.016 * S],
        [L.rPommel * 1.04, 0.008 * S], [0.034 * S, 0.028 * S], [0, 0.030 * S]
    ], 14));
    const pommelMesh = markNamedPart(makeMesh('pistol_pommel_cap', pommelGeo, matBrass));
    pommelMesh.position.set(0, -0.104 * S, -0.112 * S);
    pommelMesh.rotation.x = 0.72;
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    const pommelGem = makeMesh('pistol_pommel_ruby', pommelGemGeo, matGem, false);
    pommelGem.position.set(0, -0.126 * S, -0.132 * S);
    animGroup.add(pommelGem);
    pommelGemGeo.dispose();

    const batEarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.036 * S, 0.012 * S], [0.056 * S, 0.042 * S],
        [0.026 * S, 0.036 * S], [0.016 * S, 0.054 * S], [-0.012 * S, 0.024 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`pommel_bat_wing_${sx > 0 ? 'l' : 'r'}`, batEarGeo, matSilver);
        ear.position.set(sx * 0.034 * S, -0.098 * S, -0.114 * S);
        ear.rotation.set(0.35, sx * -0.28, sx * -0.32);
        animGroup.add(ear);
    }
    batEarGeo.dispose();

    // --- 2. Receiver Core, Recessed Gothic Side Lockplates & Forend Stock ---
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recLen, 0.012 * S, 2, 2.45));
    const receiverMesh = markNamedPart(makeMesh('pistol_receiver', receiverGeo, matIron));
    receiverMesh.position.set(0, L.recY, L.recCenterZ);
    animGroup.add(receiverMesh);
    receiverGeo.dispose();

    const lockLGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.014 * S, L.recH * 0.78, L.recLen * 0.78, 0.010 * S, 0.006 * S, 0.003 * S, { upAxis: '+x' }));
    const lockL = markNamedPart(makeMesh('pistol_lockplate_l', lockLGeo, matSilver));
    lockL.position.set(L.recW * 0.5 + 0.003 * S, L.recY, L.recCenterZ + 0.006 * S);
    animGroup.add(lockL);
    lockLGeo.dispose();

    const lockRGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.014 * S, L.recH * 0.78, L.recLen * 0.78, 0.010 * S, 0.006 * S, 0.003 * S, { upAxis: '-x' }));
    const lockR = markNamedPart(makeMesh('pistol_lockplate_r', lockRGeo, matBrass));
    lockR.position.set(-L.recW * 0.5 - 0.003 * S, L.recY, L.recCenterZ + 0.006 * S);
    animGroup.add(lockR);
    lockRGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_flint_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.59, h * 0.46, w * 0.20, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.silver;
        ctx2d.fillRect(w * 0.46, h * 0.20, w * 0.08, h * 0.60);
        ctx2d.fillRect(w * 0.28, h * 0.36, w * 0.44, h * 0.08);
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.35 });
    mountSurfaceDecal('pistol_hunter_sigil', lockL, sigilMat, [0.056 * S, 0.044 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, 0.044 * S, L.forendLen, 0.011 * S, 2, 2.4));
    const forendMesh = markNamedPart(makeMesh('pistol_forend_stock', forendGeo, matWood));
    forendMesh.position.set(0, L.recY - 0.022 * S, L.recFrontZ + L.forendLen * 0.46);
    animGroup.add(forendMesh);
    forendGeo.dispose();

    const forendCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.90, 0.048 * S, 0.028 * S, 0.008 * S, 2, 2.5));
    const forendCap = makeMesh('pistol_forend_brass_cap', forendCapGeo, matBrass);
    forendCap.position.set(0, L.recY - 0.022 * S, L.recFrontZ + L.forendLen * 0.95);
    animGroup.add(forendCap);
    forendCapGeo.dispose();

    // --- 3. Trigger Guard & Articulated Trigger ---
    const guardPts = [
        [0, 0.052 * S, 0.018 * S],
        [0, 0.008 * S, 0.046 * S],
        [0, -0.002 * S, 0.090 * S],
        [0, 0.016 * S, 0.128 * S],
        [0, 0.056 * S, 0.142 * S]
    ];
    const triggerGuardGeo = makeTaperedTube(guardPts, [0.009 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.009 * S], 16, 8, {
        profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('pistol_trigger_guard', triggerGuardGeo, matBrass)));
    triggerGuardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.052 * S, 0.078 * S], {
        role: 'trigger_pull', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.006 * S, 0.004 * S], [0.008 * S, 0.004 * S], [0.002 * S, -0.018 * S],
        [-0.012 * S, -0.036 * S], [-0.018 * S, -0.030 * S], [-0.008 * S, -0.014 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    triggerPivot.add(makeMesh('pistol_trigger_blade', triggerGeo, matSilver));
    triggerGeo.dispose();

    // --- 4. Flintlock Hammer (Cock) Pivot & Frizzen Pan (-X Lockplate) ---
    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [-L.recW * 0.5 - 0.014 * S, L.recY + 0.004 * S, L.recCenterZ - 0.022 * S], {
        role: 'flintlock_hammer', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 18] }
    }));
    const hammerArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, -0.014 * S], [0.014 * S, -0.014 * S], [0.010 * S, 0.026 * S],
        [0.028 * S, 0.054 * S], [0.012 * S, 0.068 * S], [-0.010 * S, 0.048 * S],
        [-0.028 * S, 0.064 * S], [-0.034 * S, 0.042 * S], [-0.012 * S, 0.016 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    hammerPivot.add(makeMesh('pistol_hammer_cock', hammerArmGeo, matSilver));
    hammerArmGeo.dispose();

    const flintGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    const flintStone = makeMesh('pistol_flint_jaw', flintGeo, matIron);
    flintStone.position.set(0, 0.052 * S, 0.022 * S);
    flintStone.scale.set(0.85, 0.65, 1.25);
    hammerPivot.add(flintStone);
    flintGeo.dispose();

    const frizzenGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, 0], [0.016 * S, 0], [0.014 * S, 0.016 * S],
        [0.004 * S, 0.046 * S], [-0.012 * S, 0.044 * S], [-0.008 * S, 0.014 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const frizzen = markNamedPart(makeMesh('pistol_frizzen_pan', frizzenGeo, matBrass));
    frizzen.position.set(-L.recW * 0.5 - 0.013 * S, L.recY + 0.018 * S, L.recCenterZ + 0.044 * S);
    animGroup.add(frizzen);
    frizzenGeo.dispose();

    // --- 5. Recoil Barrel & Muzzle Assembly (prismatic_slide -Z, Zero Bore Obstruction) ---
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.recFrontZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelProfile = [
        [0, -0.025 * S],
        [L.rBarrelBase * 1.12, -0.022 * S],
        [L.rBarrelBase, 0.0],
        [L.rBarrelMid, L.barrelLen * 0.52],
        [L.rBarrelMid * 0.94, L.barrelLen * 0.84],
        [L.rMuzzle * 0.96, L.barrelLen * 0.92],
        [L.rMuzzle, L.barrelLen * 0.98],
        [L.rMuzzle * 0.84, L.barrelLen],
        [L.rBore, L.barrelLen],
        [L.rBore, L.barrelLen - 0.032 * S],
        [0, L.barrelLen - 0.034 * S]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 8), 0.15);
    const barrelMesh = markNamedPart(makeMesh('pistol_octagonal_barrel', barrelGeo, matSilver));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilSlidePivot.add(barrelMesh);
    barrelGeo.dispose();

    const sightRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, L.barrelLen * 0.84, 0.003 * S, 2, 2.4));
    const sightRib = makeMesh('pistol_barrel_top_rib', sightRibGeo, matBrass);
    sightRib.position.set(0, L.rBarrelMid + 0.004 * S, L.barrelLen * 0.44);
    recoilSlidePivot.add(sightRib);
    sightRibGeo.dispose();

    const bandFracList = [0.16, 0.54, 0.88];
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [bi, frac] of bandFracList.entries()) {
        const zPos = L.barrelLen * frac;
        const rBand = (bi === 2 ? L.rMuzzle * 0.98 : L.rBarrelBase * 1.12);
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [rBand, -0.012 * S], [rBand * 1.08, 0], [rBand, 0.012 * S], [0, 0.012 * S]
        ], 10));
        const collar = makeMesh(`pistol_barrel_band_${bi}`, collarGeo, matBrass);
        collar.position.set(0, 0, zPos);
        collar.rotation.x = Math.PI * 0.5;
        recoilSlidePivot.add(collar);
        collarGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`barrel_band_rivet_${bi}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSilver);
            riv.position.set(sx * rBand * 1.05, 0, zPos);
            recoilSlidePivot.add(riv);
        }
    }
    rivetGeo.dispose();

    const frontSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, 0], [0.010 * S, 0], [0.004 * S, 0.022 * S], [-0.006 * S, 0.016 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
    const frontSight = makeMesh('pistol_front_sight', frontSightGeo, matSilver);
    frontSight.position.set(0, L.rMuzzle * 0.88, L.barrelLen - 0.024 * S);
    recoilSlidePivot.add(frontSight);
    frontSightGeo.dispose();

    const rearSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0], [-0.014 * S, 0.024 * S], [-0.008 * S, 0.008 * S],
        [0.008 * S, 0.008 * S], [0.014 * S, 0.024 * S], [0.032 * S, 0], [0.024 * S, -0.006 * S], [-0.024 * S, -0.006 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    const rearSight = makeMesh('pistol_rear_bat_sight', rearSightGeo, matBrass);
    rearSight.position.set(0, L.recY + L.recH * 0.48, L.recCenterZ - 0.056 * S);
    animGroup.add(rearSight);
    rearSightGeo.dispose();

    // --- 6. Gothic Blood-Vial Alchemical Core (hasBloodVialCore -> core_pivot) ---
    if (L.hasBloodVialCore) {
        const coreY = L.recY + L.recH * 0.66;
        const coreZ = L.recCenterZ + 0.018 * S;

        const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.78, 0.022 * S, 0.088 * S, 0.006 * S, 2, 2.5));
        const cradle = markNamedPart(makeMesh('pistol_vial_cradle', cradleGeo, matBrass));
        cradle.position.set(0, L.recY + L.recH * 0.45, coreZ);
        animGroup.add(cradle);
        cradleGeo.dispose();

        const vialGlassGeo = makeLatheProfile([
            [0, -0.032 * S], [0.020 * S, -0.028 * S], [0.022 * S, 0],
            [0.020 * S, 0.028 * S], [0, 0.032 * S]
        ], 12);
        const vialGlass = markNamedPart(makeMesh('pistol_blood_vial_glass', vialGlassGeo, matGlass, false));
        vialGlass.position.set(0, coreY, coreZ);
        vialGlass.rotation.x = Math.PI * 0.5;
        animGroup.add(vialGlass);
        vialGlassGeo.dispose();

        for (const sz of [-1, 1]) {
            const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, -0.010 * S], [0.024 * S, -0.009 * S], [0.026 * S, 0], [0.022 * S, 0.010 * S], [0, 0.011 * S]
            ], 10));
            const cap = makeMesh(`vial_endcap_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
            cap.position.set(0, coreY, coreZ + sz * 0.034 * S);
            cap.rotation.x = Math.PI * 0.5;
            animGroup.add(cap);
            capGeo.dispose();
        }

        const wingShroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.038 * S, -0.008 * S], [0.042 * S, -0.008 * S], [0.052 * S, 0.018 * S],
            [0.024 * S, 0.022 * S], [0.004 * S, 0.038 * S], [-0.022 * S, 0.024 * S], [-0.048 * S, 0.032 * S]
        ], 0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
        for (const sx of [-1, 1]) {
            const shroud = makeMesh(`vial_bat_shroud_${sx > 0 ? 'l' : 'r'}`, wingShroudGeo, matSilver);
            shroud.position.set(sx * 0.028 * S, coreY, coreZ);
            shroud.rotation.z = sx * -0.22;
            animGroup.add(shroud);
        }
        wingShroudGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
        const crystal = makeMesh('pistol_blood_ruby_core', crystalGeo, matGem, false);
        crystal.scale.set(0.85, 0.85, 1.55);
        corePivot.add(crystal);
        crystalGeo.dispose();
    }

    // --- 7. Underbarrel Silver Vampire-Stake Bayonet OR Classic Ramrod (Strictly Below Bore) ---
    if (L.hasSilverBayonet) {
        const lugZ = L.recFrontZ + L.forendLen * 0.92;
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, 0.046 * S, 0.006 * S, 2, 2.5));
        const lug = markNamedPart(makeMesh('pistol_bayonet_lug', lugGeo, matIron));
        lug.position.set(0, L.underY + 0.006 * S, lugZ);
        animGroup.add(lug);
        lugGeo.dispose();

        const crossGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.034 * S, -0.008 * S], [0.034 * S, -0.008 * S], [0.026 * S, 0.010 * S],
            [0.010 * S, 0.014 * S], [-0.010 * S, 0.014 * S], [-0.026 * S, 0.010 * S]
        ], 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
        const crossGuard = makeMesh('pistol_stake_crossguard', crossGuardGeo, matBrass);
        crossGuard.position.set(0, L.underY - 0.004 * S, lugZ + 0.022 * S);
        animGroup.add(crossGuard);
        crossGuardGeo.dispose();

        const stakeLen = Math.max(0.075 * S, (L.muzzleZ - (lugZ + 0.022 * S)) - 0.006 * S);
        const stakeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(stakeLen, 0.028 * S, 0.032 * S, 0.016 * S, 0.28), 0.16);
        const stakeMesh = markNamedPart(makeMesh('pistol_silver_stake_bayonet', stakeGeo, matSilver));
        stakeMesh.position.set(0, L.underY - 0.004 * S, lugZ + 0.020 * S);
        stakeMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(stakeMesh);
        stakeGeo.dispose();
    } else {
        const ramLen = L.barrelLen * 0.82;
        const ramGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.007 * S, 0.004 * S], [0.007 * S, ramLen * 0.88],
            [0.012 * S, ramLen * 0.94], [0.011 * S, ramLen], [0, ramLen]
        ], 8));
        const ramrod = markNamedPart(makeMesh('pistol_brass_ramrod', ramGeo, matBrass));
        ramrod.position.set(0, L.underY + 0.002 * S, L.recFrontZ + 0.015 * S);
        ramrod.rotation.x = Math.PI * 0.5;
        animGroup.add(ramrod);
        ramGeo.dispose();
    }

    // --- 8. Sockets & Analytical Colliders ---
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flintlock_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}