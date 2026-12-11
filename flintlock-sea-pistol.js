// Asset: flintlock_sea_pistol | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)
// Features: S-curved walnut stock, 3 barrel styles, articulated flintlock hammer/frizzen/trigger, skinned sea lanyard

export const meta = {
    id: 'flintlock_sea_pistol',
    name: 'Flintlock Sea Pistol',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'flintlock_mechanism', 'energy_core'],
    sceneTags: ['weapon', 'pistol', 'flintlock', 'pirate', 'nautical', 'firearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.04 },
        barrelStyle: { type: 'select', group: 'structure', default: 'flared', options: ['octagonal', 'flared', 'dueling'] },
        hasSeaLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Captain Sea Blunderbuss', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.36, barrelStyle: 'flared', hasSeaLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deckhand Pocket Flintlock', values: { rarity: 'rare', accentColor: '', barrelLength: 0.26, barrelStyle: 'octagonal', hasSeaLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Admiral Dueling Pistol', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.48, barrelStyle: 'dueling', hasSeaLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ghostship Emberlock', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.40, barrelStyle: 'flared', hasSeaLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Corsair Heavy Octagon', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.32, barrelStyle: 'octagonal', hasSeaLanyard: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['captain_cutlass_blade', 'pirate_spyglass_brass', 'nautical_compass_relic', 'buccaneer_powder_horn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.26, 0.48, 0.36);
    const barrelStyle = pick(options.barrelStyle, ['octagonal', 'flared', 'dueling'], 'flared');
    const hasSeaLanyard = options.hasSeaLanyard !== undefined ? Boolean(options.hasSeaLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, barrelStyle, hasSeaLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#8B5E3C', barrel: '#6E7A88', brass: '#B69A64', iron: '#3A414A', grip: '#4A3120', lanyard: '#2F6FD6', glow: '#FF9E2C' },
        epic: { wood: '#5A3A2E', barrel: '#454E5E', brass: '#C79B4B', iron: '#2A303A', grip: '#2F2632', lanyard: '#3B8C5A', glow: '#00E5FF' },
        legendary: { wood: '#7D4927', barrel: '#566270', brass: '#D4A24C', iron: '#333A44', grip: '#4D2F1C', lanyard: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stockThickX: 0.056 * S,
        stockHalfX: 0.028 * S,
        barrelLen: barrelLength * S,
        barrelStartZ: -0.016 * S,
        barrelY: 0.104 * S,
        rBarrelBase: 0.025 * S,
        rBarrelMid: 0.021 * S,
        rMuzzleBell: 0.036 * S,
        rRamrod: 0.007 * S,
        forendEndZ: -0.016 * S + barrelLength * S * 0.76,
        muzzleZ: -0.016 * S + barrelLength * S,
        lockX: -0.030 * S,
        sidePlateX: 0.030 * S,
        pommelZ: -0.078 * S,
        pommelY: -0.100 * S
    });

    const matWood = makeMat('mat_pistol_stock', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matBarrel = makeMat('mat_pistol_barrel', 'metal_hardware', { color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_pistol_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_pistol_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_pistol_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matFlint = makeMat('mat_pistol_flint', 'stone_mineral', { color: '#5D646E', roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matLanyard = makeMat('mat_pistol_lanyard', 'cloth_accent', { color: pal.lanyard, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_pistol_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pistol_stock) matByName.mat_pistol_stock.color.set(p.wood);
        if (matByName.mat_pistol_barrel) matByName.mat_pistol_barrel.color.set(p.barrel);
        if (matByName.mat_pistol_brass) matByName.mat_pistol_brass.color.set(p.brass);
        if (matByName.mat_pistol_grip) matByName.mat_pistol_grip.color.set(p.grip);
        if (matByName.mat_pistol_lanyard) matByName.mat_pistol_lanyard.color.set(p.lanyard);
        if (matByName.mat_pistol_ember) {
            matByName.mat_pistol_ember.color.set(g);
            setDayEmissive(matByName.mat_pistol_ember, g, 0.35);
            setNightEmissive(matByName.mat_pistol_ember, g, 1.45);
        }
    });

    const stockPts = [
        [0.026 * S, -0.016 * S],
        [0.044 * S, 0.036 * S],
        [0.105 * S, 0.044 * S],
        [L.forendEndZ, 0.058 * S],
        [L.forendEndZ + 0.014 * S, 0.092 * S],
        [0.036 * S, 0.096 * S],
        [-0.016 * S, 0.088 * S],
        [-0.056 * S, 0.046 * S],
        [-0.088 * S, -0.022 * S],
        [-0.106 * S, -0.086 * S],
        [-0.064 * S, -0.122 * S],
        [-0.024 * S, -0.080 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, L.stockThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.08);
    const stockMesh = markNamedPart(makeMesh('pistol_wood_stock', stockGeo, matWood));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const gripWrapOffsets = [-0.036, 0.0, 0.034];
    for (const [idx, yOff] of gripWrapOffsets.entries()) {
        const zOff = yOff * 0.58 - 0.008 * S;
        const bandGeo = makeRoundedBox(L.stockThickX + 0.012 * S, 0.022 * S, 0.068 * S, 0.008 * S, 2, 2.5);
        const bandMesh = makeMesh(`pistol_grip_wrap_${idx + 1}`, bandGeo, matGrip);
        bandMesh.position.set(0, yOff * S, zOff);
        bandMesh.rotation.x = 0.52;
        animGroup.add(bandMesh);
        bandGeo.dispose();
    }

    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.034 * S, 0.006 * S],
        [0.042 * S, 0.026 * S],
        [0.038 * S, 0.052 * S],
        [0.024 * S, 0.062 * S],
        [0, 0.066 * S]
    ], 14, [0.92, 1.0, 1.12]), 0.14);
    const pommelCap = markNamedPart(makeMesh('pistol_pommel_cap', pommelCapGeo, matBrass));
    pommelCap.position.set(0, L.pommelY + 0.006 * S, L.pommelZ + 0.006 * S);
    pommelCap.rotation.x = -2.42;
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const pommelButtonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.016 * S, 0.004 * S], [0.018 * S, 0.014 * S], [0.008 * S, 0.022 * S], [0, 0.024 * S]
    ], 10), 0.12);
    const pommelButton = makeMesh('pistol_pommel_finial', pommelButtonGeo, matBrass);
    pommelButton.position.set(0, L.pommelY - 0.016 * S, L.pommelZ - 0.014 * S);
    pommelButton.rotation.x = -2.42;
    animGroup.add(pommelButton);
    pommelButtonGeo.dispose();

    const rRivet = 0.0065 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const pRiv = makeMesh(`pommel_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
        pRiv.position.set(sx * (L.stockHalfX + 0.005 * S), L.pommelY + 0.018 * S, L.pommelZ + 0.016 * S);
        animGroup.add(pRiv);
    }

    const rBore = L.rBarrelMid * 0.62;
    let barrelPairs;
    let barrelSegs = 16;
    if (barrelStyle === 'flared') {
        barrelPairs = [
            [0, 0],
            [L.rBarrelBase, 0],
            [L.rBarrelBase, L.barrelLen * 0.24],
            [L.rBarrelMid, L.barrelLen * 0.34],
            [L.rBarrelMid * 0.96, L.barrelLen * 0.72],
            [L.rMuzzleBell * 0.86, L.barrelLen * 0.88],
            [L.rMuzzleBell, L.barrelLen * 0.96],
            [L.rMuzzleBell, L.barrelLen],
            [rBore * 1.38, L.barrelLen],
            [rBore, L.barrelLen - 0.036 * S],
            [0, L.barrelLen - 0.038 * S]
        ];
    } else if (barrelStyle === 'octagonal') {
        barrelSegs = 8;
        barrelPairs = [
            [0, 0],
            [L.rBarrelBase * 1.06, 0],
            [L.rBarrelBase * 1.04, L.barrelLen * 0.42],
            [L.rBarrelMid * 1.06, L.barrelLen * 0.88],
            [L.rBarrelBase * 1.08, L.barrelLen * 0.94],
            [L.rBarrelBase * 1.08, L.barrelLen],
            [rBore, L.barrelLen],
            [rBore, L.barrelLen - 0.034 * S],
            [0, L.barrelLen - 0.036 * S]
        ];
    } else {
        barrelPairs = [
            [0, 0],
            [L.rBarrelBase * 1.02, 0],
            [L.rBarrelBase * 0.98, L.barrelLen * 0.26],
            [L.rBarrelMid * 0.92, L.barrelLen * 0.86],
            [L.rBarrelMid * 1.08, L.barrelLen * 0.95],
            [L.rBarrelMid * 1.08, L.barrelLen],
            [rBore, L.barrelLen],
            [rBore, L.barrelLen - 0.034 * S],
            [0, L.barrelLen - 0.036 * S]
        ];
    }
    const rawBarrelGeo = makeLatheProfile(barrelPairs, barrelSegs);
    const barrelGeo = bakeConvexEdgeHighlight(barrelStyle === 'octagonal' ? makeFaceted(rawBarrelGeo) : rawBarrelGeo, 0.14);
    const barrelMesh = markNamedPart(makeMesh('pistol_barrel', barrelGeo, matBarrel));
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    barrelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.016 * S, 0.056 * S, 0.005 * S, 2, 2.4), 0.12);
    const tangMesh = makeMesh('pistol_breech_tang', tangGeo, matBrass);
    tangMesh.position.set(0, L.barrelY - 0.008 * S, L.barrelStartZ - 0.018 * S);
    tangMesh.rotation.x = 0.22;
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const bandFracs = barrelStyle === 'dueling' ? [0.22, 0.52, 0.74] : [0.26, 0.66];
    for (const [idx, frac] of bandFracs.entries()) {
        const bz = L.barrelStartZ + L.barrelLen * frac;
        const bandW = L.stockThickX + 0.010 * S;
        const bandH = 0.068 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandW, bandH, 0.026 * S, 0.007 * S, 2, 2.4), 0.12);
        const band = markNamedPart(makeMesh(`pistol_barrel_band_${idx + 1}`, bandGeo, matBrass));
        band.position.set(0, 0.092 * S, bz);
        animGroup.add(band);
        bandGeo.dispose();
        for (const sx of [-1, 1]) {
            const bRiv = makeMesh(`band_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
            bRiv.position.set(sx * (bandW * 0.50), 0.088 * S, bz);
            animGroup.add(bRiv);
        }
    }

    if (barrelStyle === 'flared') {
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rMuzzleBell * 1.04, 0], [L.rMuzzleBell * 1.09, 0.012 * S],
            [L.rMuzzleBell * 1.04, 0.024 * S], [0, 0.024 * S]
        ], 16), 0.14);
        const collar = makeMesh('pistol_muzzle_collar', collarGeo, matBrass);
        collar.position.set(0, L.barrelY, L.muzzleZ - 0.036 * S);
        collar.rotation.x = Math.PI * 0.5;
        animGroup.add(collar);
        collarGeo.dispose();
    } else {
        const sightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.012 * S, 0], [0.010 * S, 0], [0.004 * S, 0.018 * S], [-0.008 * S, 0.014 * S]
        ], 0.009 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
        const sight = makeMesh('pistol_front_sight', sightGeo, matBrass);
        sight.position.set(0, L.barrelY + L.rBarrelMid * 0.96, L.muzzleZ - 0.028 * S);
        animGroup.add(sight);
        sightGeo.dispose();
    }

    const ramrodStartZ = 0.085 * S;
    const ramrodEndZ = Math.min(L.forendEndZ + 0.018 * S, L.muzzleZ - 0.032 * S);
    const ramrodLen = Math.max(0.08 * S, ramrodEndZ - ramrodStartZ);
    const ramrodGeo = makeLatheProfile([
        [0, 0], [L.rRamrod, 0], [L.rRamrod, ramrodLen], [0, ramrodLen]
    ], 10);
    const ramrod = markNamedPart(makeMesh('pistol_ramrod', ramrodGeo, matWood));
    ramrod.position.set(0, 0.044 * S, ramrodStartZ);
    ramrod.rotation.x = Math.PI * 0.5;
    animGroup.add(ramrod);
    ramrodGeo.dispose();

    const ramHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rRamrod * 1.15, 0], [L.rRamrod * 1.75, 0.018 * S], [L.rRamrod * 1.65, 0.026 * S], [0, 0.026 * S]
    ], 10), 0.14);
    const ramHead = makeMesh('pistol_ramrod_tip', ramHeadGeo, matBrass);
    ramHead.position.set(0, 0.044 * S, ramrodEndZ - 0.004 * S);
    ramHead.rotation.x = Math.PI * 0.5;
    animGroup.add(ramHead);
    ramHeadGeo.dispose();

    for (const [idx, frac] of [0.28, 0.78].entries()) {
        const pipeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rRamrod * 1.65, 0], [L.rRamrod * 1.85, 0.014 * S], [L.rRamrod * 1.65, 0.028 * S], [0, 0.028 * S]
        ], 10), 0.12);
        const pipe = makeMesh(`pistol_ramrod_pipe_${idx + 1}`, pipeGeo, matBrass);
        pipe.position.set(0, 0.046 * S, ramrodStartZ + ramrodLen * frac);
        pipe.rotation.x = Math.PI * 0.5;
        animGroup.add(pipe);
        pipeGeo.dispose();
    }

    const guardPts = [
        [0, -0.026 * S, 0.022 * S],
        [0, -0.032 * S, 0.056 * S],
        [0, -0.014 * S, 0.094 * S],
        [0, 0.028 * S, 0.114 * S],
        [0, 0.046 * S, 0.132 * S]
    ];
    const tGuardGeo = bakeConvexEdgeHighlight(makeTaperedTube(guardPts, [0.012 * S, 0.013 * S, 0.013 * S, 0.011 * S, 0.010 * S], 14, 8, {
        profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0]
    }), 0.12);
    const tGuard = markNamedPart(makeMesh('pistol_trigger_guard', tGuardGeo, matBrass));
    animGroup.add(tGuard);
    tGuardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.042 * S, 0.058 * S], {
        role: 'trigger', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.006 * S, 0.008 * S], [0.008 * S, 0.008 * S], [0.004 * S, -0.020 * S],
        [-0.012 * S, -0.042 * S], [-0.018 * S, -0.034 * S], [-0.006 * S, -0.016 * S]
    ], 0.011 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    triggerPivot.add(makeMesh('pistol_trigger', trigGeo, matBrass));
    trigGeo.dispose();

    const lockplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.028 * S, -0.016 * S], [0.058 * S, -0.018 * S], [0.088 * S, 0.002 * S],
        [0.064 * S, 0.020 * S], [-0.018 * S, 0.022 * S], [-0.042 * S, 0.004 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const lockplate = markNamedPart(makeMesh('pistol_lockplate', lockplateGeo, matIron));
    lockplate.position.set(L.lockX, 0.078 * S, 0.044 * S);
    animGroup.add(lockplate);
    lockplateGeo.dispose();

    for (const [idx, lz] of [0.018 * S, 0.092 * S].entries()) {
        const lScrew = makeMesh(`lockplate_screw_${idx + 1}`, rivetGeo, matBrass);
        lScrew.position.set(L.lockX - 0.007 * S, 0.074 * S, lz);
        animGroup.add(lScrew);
    }

    const panGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.030 * S, 0.005 * S, 2, 2.4), 0.12);
    const panMesh = markNamedPart(makeMesh('pistol_flashpan', panGeo, matBrass));
    panMesh.position.set(L.lockX - 0.012 * S, 0.092 * S, 0.074 * S);
    animGroup.add(panMesh);
    panGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.lockX - 0.014 * S, 0.102 * S, 0.074 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    corePivot.add(makeMesh('pistol_flashpan_ember', emberGeo, matEmber, false));
    emberGeo.dispose();

    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [L.lockX - 0.010 * S, 0.080 * S, 0.036 * S], {
        role: 'flintlock_hammer', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 22] }
    }));
    const hammerOffset = makeOffsetGroup(hammerPivot, 'hammer_offset', { rot: [-0.26, 0, 0] });
    const hammerArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.010 * S], [0.012 * S, -0.010 * S], [0.006 * S, 0.026 * S],
        [-0.014 * S, 0.048 * S], [-0.004 * S, 0.068 * S], [-0.024 * S, 0.064 * S],
        [-0.028 * S, 0.038 * S], [-0.010 * S, 0.018 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    hammerOffset.add(makeMesh('pistol_hammer_arm', hammerArmGeo, matIron));
    hammerArmGeo.dispose();

    const jawLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.010 * S, 0.032 * S, 0.003 * S, 2, 2.4), 0.12);
    const jawLow = makeMesh('pistol_hammer_jaw_low', jawLowGeo, matIron);
    jawLow.position.set(-0.002 * S, 0.056 * S, 0.002 * S);
    hammerOffset.add(jawLow);
    jawLowGeo.dispose();

    const jawTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.010 * S, 0.030 * S, 0.003 * S, 2, 2.4), 0.12);
    const jawTop = makeMesh('pistol_hammer_jaw_top', jawTopGeo, matIron);
    jawTop.position.set(-0.002 * S, 0.074 * S, 0.002 * S);
    hammerOffset.add(jawTop);
    jawTopGeo.dispose();

    const jawScrewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.005 * S, 0], [0.005 * S, 0.016 * S], [0.011 * S, 0.020 * S], [0.011 * S, 0.028 * S], [0, 0.030 * S]
    ], 10), 0.14);
    const jawScrew = makeMesh('pistol_hammer_screw', jawScrewGeo, matBrass);
    jawScrew.position.set(-0.002 * S, 0.072 * S, -0.002 * S);
    hammerOffset.add(jawScrew);
    jawScrewGeo.dispose();

    const flintGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.10);
    const flintMesh = makeMesh('pistol_flint_stone', flintGeo, matFlint);
    flintMesh.scale.set(0.85, 0.62, 1.35);
    flintMesh.position.set(-0.002 * S, 0.065 * S, 0.014 * S);
    hammerOffset.add(flintMesh);
    flintGeo.dispose();

    const frizzenPivot = markNamedPart(mountPivotAtLocal('frizzen_pivot', animGroup, [L.lockX - 0.012 * S, 0.088 * S, 0.098 * S], {
        role: 'flintlock_frizzen', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
    }));
    const frizzenGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0.004 * S], [0.008 * S, 0.004 * S], [0.010 * S, 0.046 * S],
        [-0.002 * S, 0.056 * S], [-0.010 * S, 0.046 * S], [-0.006 * S, 0.014 * S], [-0.032 * S, 0.012 * S]
    ], 0.018 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    frizzenPivot.add(makeMesh('pistol_frizzen_steel', frizzenGeo, matBarrel));
    frizzenGeo.dispose();

    const springGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [L.lockX - 0.012 * S, 0.078 * S, 0.106 * S],
        [L.lockX - 0.012 * S, 0.068 * S, 0.124 * S],
        [L.lockX - 0.012 * S, 0.070 * S, 0.086 * S]
    ], [0.005 * S, 0.006 * S, 0.005 * S], 10, 6, { profile: 'strap', aspect: 0.55 }), 0.12);
    animGroup.add(makeMesh('pistol_frizzen_spring', springGeo, matIron));
    springGeo.dispose();

    const sidePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, -0.012 * S], [0.054 * S, -0.014 * S], [0.076 * S, 0.002 * S],
        [0.048 * S, 0.016 * S], [-0.016 * S, 0.018 * S], [-0.038 * S, 0.004 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const sidePlate = markNamedPart(makeMesh('pistol_brass_sideplate', sidePlateGeo, matBrass));
    sidePlate.position.set(L.sidePlateX, 0.078 * S, 0.046 * S);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    for (const [idx, sz] of [0.022 * S, 0.086 * S].entries()) {
        const sBolt = makeMesh(`sideplate_bolt_${idx + 1}`, rivetGeo, matIron);
        sBolt.position.set(L.sidePlateX + 0.006 * S, 0.078 * S, sz);
        animGroup.add(sBolt);
    }

    const rMedallion = 0.024 * S;
    const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rMedallion, 0], [rMedallion * 1.04, 0.007 * S], [rMedallion * 0.92, 0.010 * S], [0, 0.010 * S]
    ], 16), 0.14);
    const medallion = markNamedPart(makeMesh('pistol_compass_medallion', medallionGeo, matBrass));
    medallion.position.set(L.sidePlateX + 0.002 * S, 0.078 * S, 0.054 * S);
    medallion.rotation.z = -Math.PI * 0.5;
    animGroup.add(medallion);
    medallionGeo.dispose();

    const crestMat = makeCanvasDecal('mat_pistol_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#263140', primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });
    const dCrest = rMedallion * 1.66;
    mountSurfaceDecal('pistol_compass_crest', medallion, crestMat, [dCrest, dCrest], {
        face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    rivetGeo.dispose();

    if (hasSeaLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.017 * S, 0.0045 * S, 6, 12);
        const lanyardRing = markNamedPart(makeMesh('pistol_lanyard_ring', ringGeo, matBrass));
        lanyardRing.position.set(0, L.pommelY - 0.028 * S, L.pommelZ - 0.026 * S);
        lanyardRing.rotation.y = Math.PI * 0.5;
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.010 * S, 0.004 * S], [0.012 * S, 0.012 * S], [0.009 * S, 0.020 * S], [0, 0.022 * S]
        ], 10), 0.12);
        const bead = makeMesh('pistol_lanyard_bead', beadGeo, matBrass);
        bead.position.set(0, L.pommelY - 0.054 * S, L.pommelZ - 0.026 * S);
        animGroup.add(bead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelY - 0.044 * S, L.pommelZ - 0.026 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('pistol_sea_lanyard', [
            [0, 0, 0],
            [0.006 * S, -0.056 * S, -0.010 * S],
            [0.012 * S, -0.122 * S, -0.016 * S]
        ], [0.012 * S, 0.019 * S, 0.007 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flintlock_pistol', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}