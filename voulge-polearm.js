// Asset: voulge_polearm | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Hero two-handed medieval voulge cleaver polearm with twin socket rings, optional rear fluke, skinned pennant & throat core

export const meta = {
    id: 'voulge_polearm',
    name: 'Voulge Polearm',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_polearm', 'energy_core'],
    sceneTags: ['weapon', 'polearm', 'voulge', 'medieval', 'knight', 'cleaver', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.64, min: 0.50, max: 0.80, step: 0.06 },
        hasBackHook: { type: 'boolean', group: 'structure', default: true },
        hasPennant: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Vanguard Voulge', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.64, hasBackHook: true, hasPennant: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Militia Short Voulge', values: { rarity: 'rare', accentColor: '', bladeLength: 0.50, hasBackHook: false, hasPennant: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Halberdier Voulge', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.80, hasBackHook: true, hasPennant: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Night Voulge', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.68, hasBackHook: true, hasPennant: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Cleaver Glaive', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.74, hasBackHook: false, hasPennant: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['knight_halberdier', 'kite_tower_shield', 'medieval_weapon_rack', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.50, 0.80, 0.64);
    const hasBackHook = options.hasBackHook !== undefined ? Boolean(options.hasBackHook) : true;
    const hasPennant = options.hasPennant !== undefined ? Boolean(options.hasPennant) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, hasBackHook, hasPennant, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C4D0DC', spine: '#3E4652', brass: '#8E99A8', shaft: '#7E5430', grip: '#4A3222', pennant: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#B8C4D8', spine: '#2D303D', brass: '#6D5B8E', shaft: '#6A4428', grip: '#3A2838', pennant: '#7C4DFF', glow: '#A371F7' },
        legendary: { blade: '#DCE4EC', spine: '#353C46', brass: '#D4A24C', shaft: '#8C5E36', grip: '#523420', pennant: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rShaft: 0.022 * S,
        rGrip: 0.025 * S,
        rCollar: 0.036 * S,
        shaftBotY: -0.64 * S,
        shaftTopY: 0.56 * S,
        buttTipY: -0.79 * S,
        offhandY: -0.35 * S,
        rondelY: 0.22 * S,
        lowerSocketY: 0.34 * S,
        upperSocketY: 0.50 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.038 * S,
        cheekThickX: 0.054 * S,
        tipY: 0.34 * S + bladeLength * S,
        tipZ: 0.042 * S,
        hasBackHook: hasBackHook ? 1 : 0,
        hasPennant: hasPennant ? 1 : 0
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matSpine = makeMat('mat_wpn_spine', 'metal_hardware', {
        color: pal.spine, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matShaft = makeMat('mat_wpn_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matPennant = makeMat('mat_wpn_pennant', 'cloth_accent', {
        color: pal.pennant, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_spine) matByName.mat_wpn_spine.color.set(p.spine);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_shaft) matByName.mat_wpn_shaft.color.set(p.shaft);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_pennant) matByName.mat_wpn_pennant.color.set(p.pennant);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.30);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    // 1. Sculpted Hardwood Polearm Shaft (watertight closed lathe, subtle ergonomic swells)
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.92, L.shaftBotY],
        [L.rShaft * 0.96, L.offhandY - 0.12 * S],
        [L.rShaft * 1.04, L.offhandY],
        [L.rShaft * 0.96, -0.14 * S],
        [L.rShaft * 1.05, 0],
        [L.rShaft * 0.98, 0.14 * S],
        [L.rShaft * 1.12, L.rondelY],
        [L.rShaft * 1.08, L.lowerSocketY],
        [L.rShaft * 1.02, L.upperSocketY],
        [L.rShaft * 0.88, L.shaftTopY],
        [0, L.shaftTopY]
    ], 10);
    const shaftMesh = markNamedPart(makeMesh('voulge_shaft', shaftGeo, matShaft));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Primary Grip (centered strictly at y = 0) & Off-hand Grip (centered at L.offhandY)
    const makeGripWrap = (namePrefix, yCenter, halfH) => {
        const wrapGeo = wrapRibbonOnSurface(L.rGrip, yCenter - halfH, yCenter + halfH, {
            turns: 5.5, samples: 56, thickness: 0.0055 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
        });
        const wrapMesh = markNamedPart(makeMesh(`${namePrefix}_wrap`, wrapGeo, matGrip));
        animGroup.add(wrapMesh);
        wrapGeo.dispose();

        const capRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [L.rGrip * 1.06, -0.012 * S], [L.rGrip * 1.32, -0.006 * S],
            [L.rGrip * 1.36, 0], [L.rGrip * 1.32, 0.006 * S], [L.rGrip * 1.06, 0.012 * S], [0, 0.012 * S]
        ], 12), 0.12);
        for (const [idx, sy] of [-1, 1].entries()) {
            const ring = makeMesh(`${namePrefix}_ferrule_${idx === 0 ? 'bot' : 'top'}`, capRingGeo, matBrass);
            ring.position.set(0, yCenter + sy * (halfH + 0.006 * S), 0);
            animGroup.add(ring);
        }
        capRingGeo.dispose();
    };
    makeGripWrap('grip_primary', 0, 0.105 * S);
    makeGripWrap('grip_offhand', L.offhandY, 0.095 * S);

    // 3. Heavy Counterweight Butt-Cap & Faceted Butt-Spike
    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.buttTipY],
        [0.014 * S, L.buttTipY + 0.055 * S],
        [0.036 * S, L.shaftBotY - 0.025 * S],
        [0.042 * S, L.shaftBotY + 0.004 * S],
        [0.034 * S, L.shaftBotY + 0.030 * S],
        [L.rShaft * 1.18, L.shaftBotY + 0.052 * S],
        [0, L.shaftBotY + 0.052 * S]
    ], 8), 0.14);
    const buttMesh = markNamedPart(makeMesh('voulge_butt_spike', buttGeo, matSpine));
    animGroup.add(buttMesh);
    buttGeo.dispose();

    const buttCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [0.038 * S, -0.014 * S], [0.046 * S, 0], [0.038 * S, 0.014 * S], [0, 0.014 * S]
    ], 12), 0.12);
    const buttCollar = makeMesh('voulge_butt_collar', buttCollarGeo, matBrass);
    buttCollar.position.set(0, L.shaftBotY + 0.006 * S, 0);
    animGroup.add(buttCollar);
    buttCollarGeo.dispose();

    // 4. Sculpted Rondel Handguard Collar below the head
    const rondelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S],
        [L.rShaft * 1.24, -0.026 * S],
        [L.rShaft * 1.48, -0.014 * S],
        [0.064 * S, -0.006 * S],
        [0.068 * S, 0.004 * S],
        [0.058 * S, 0.016 * S],
        [L.rShaft * 1.40, 0.026 * S],
        [0, 0.026 * S]
    ], 14), 0.14);
    const rondelMesh = markNamedPart(makeMesh('voulge_rondel_guard', rondelGeo, matBrass));
    rondelMesh.position.set(0, L.rondelY, 0);
    animGroup.add(rondelMesh);
    rondelGeo.dispose();

    // 5. Twin Steel Langets & Domed Rivets reinforcing upper shaft
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.38 * S, 0.024 * S, 0.004 * S, 2, 2.4), 0.12);
    const rRivet = 0.0075 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const langet = makeMesh(`voulge_langet_${tag}`, langetGeo, matSpine);
        langet.position.set(sx * (L.rShaft * 0.96), 0.34 * S, 0);
        animGroup.add(langet);
        for (const [ri, ry] of [0.18 * S, 0.28 * S, 0.42 * S].entries()) {
            const riv = makeMesh(`langet_rivet_${tag}_${ri}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rShaft * 0.96 + 0.007 * S), ry, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    // 6. Twin Voulge Socket Rings & Top Shaft Finial Cap
    const socketRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.032 * S],
        [L.rCollar * 0.96, -0.032 * S],
        [L.rCollar * 1.12, -0.020 * S],
        [L.rCollar * 1.02, 0],
        [L.rCollar * 1.12, 0.020 * S],
        [L.rCollar * 0.96, 0.032 * S],
        [0, 0.032 * S]
    ], 12), 0.14);
    const lowerSocket = markNamedPart(makeMesh('voulge_socket_lower', socketRingGeo, matSpine));
    lowerSocket.position.set(0, L.lowerSocketY, 0);
    animGroup.add(lowerSocket);

    const upperSocket = markNamedPart(makeMesh('voulge_socket_upper', socketRingGeo, matSpine));
    upperSocket.position.set(0, L.upperSocketY, 0);
    animGroup.add(upperSocket);
    socketRingGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftTopY - 0.015 * S],
        [L.rCollar * 0.86, L.shaftTopY - 0.015 * S],
        [L.rCollar * 0.92, L.shaftTopY + 0.010 * S],
        [0.016 * S, L.shaftTopY + 0.045 * S],
        [0, L.shaftTopY + 0.068 * S]
    ], 8), 0.14);
    const finialCap = makeMesh('voulge_shaft_finial', finialGeo, matBrass);
    animGroup.add(finialCap);
    finialGeo.dispose();

    // 7. Chunky Hero Voulge Cleaver Blade (+Z cutting belly, +Y clipped spear point, X spine thickness)
    const bh = L.bladeLen;
    const bladePts = [
        [-0.018 * S, 0.002 * S],
        [0.048 * S, 0.018 * S],
        [0.088 * S, -0.024 * S],
        [0.168 * S, 0.036 * S],
        [0.214 * S, bh * 0.34],
        [0.202 * S, bh * 0.65],
        [0.122 * S, bh * 0.87],
        [L.tipZ, bh],
        [-0.014 * S, bh * 0.74],
        [-0.022 * S, bh * 0.44],
        [-0.024 * S, 0.16 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2, bevelHighlight: 0.16
    }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('voulge_cleaver_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.lowerSocketY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // 8. Proud Forged Spine Reinforcement Cheek Plate (steps >= 8mm proud per side; hosts heraldic decals)
    const cheekPts = [
        [-0.020 * S, 0.055 * S],
        [0.072 * S, 0.068 * S],
        [0.104 * S, bh * 0.34],
        [0.094 * S, bh * 0.60],
        [0.028 * S, bh * 0.72],
        [-0.018 * S, bh * 0.66],
        [-0.022 * S, 0.17 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const cheekMesh = markNamedPart(makeMesh('voulge_spine_cheek', cheekGeo, matSpine));
    cheekMesh.position.set(0, L.lowerSocketY, 0);
    animGroup.add(cheekMesh);
    cheekGeo.dispose();

    // Chunky brass fuller rivets & glowing ember rune studs on both +X / -X faces
    const runeStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (const [idx, pt] of [[0.068 * S, bh * 0.22], [0.084 * S, bh * 0.40], [0.066 * S, bh * 0.56]].entries()) {
            const stud = makeMesh(`blade_brass_stud_${tag}_${idx}`, rivetGeo, matBrass);
            stud.position.set(sx * (L.cheekThickX * 0.50), L.lowerSocketY + pt[1], pt[0]);
            animGroup.add(stud);
        }
        const rune = makeMesh(`blade_rune_inlay_${tag}`, runeStudGeo, matGem, false);
        rune.scale.set(0.55, 1.35, 0.85);
        rune.position.set(sx * (L.cheekThickX * 0.51), L.lowerSocketY + bh * 0.48, 0.036 * S);
        animGroup.add(rune);
    }
    runeStudGeo.dispose();
    rivetGeo.dispose();

    // 256px Heraldic Forge-Crest Decal on both +X and -X faces of the spine cheek plate
    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.spine;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.46);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.46);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('voulge_cheek_crest_l', cheekMesh, crestMat, [0.068 * S, 0.092 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.008 * S, -0.02 * S], parent: animGroup
    });
    mountSurfaceDecal('voulge_cheek_crest_r', cheekMesh, crestMat, [0.068 * S, 0.092 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [-0.008 * S, -0.02 * S], parent: animGroup
    });

    // 9. Energy Core Pivot nestled in the sculpted lower-throat brass bezel
    const corePos = [0, L.lowerSocketY + 0.088 * S, 0.048 * S];
    const bezelGeo = new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 16);
    const coreBezel = makeMesh('voulge_core_bezel', bezelGeo, matBrass);
    coreBezel.position.set(corePos[0], corePos[1], corePos[2]);
    coreBezel.rotation.y = Math.PI * 0.5;
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, corePos, {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('voulge_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 10. Optional Rear Armor-Piercing Fluke / Hook (structure toggle adds/removes meshes)
    if (hasBackHook) {
        const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.006 * S, 0.032 * S],
            [-0.068 * S, 0.042 * S],
            [-0.142 * S, 0.006 * S],
            [-0.172 * S, -0.044 * S],
            [-0.105 * S, -0.018 * S],
            [-0.052 * S, -0.026 * S],
            [0.006 * S, -0.028 * S]
        ], 0.032 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
        const hookMesh = markNamedPart(makeMesh('voulge_back_hook', hookGeo, matBlade));
        hookMesh.position.set(0, L.upperSocketY, 0);
        animGroup.add(hookMesh);
        hookGeo.dispose();

        const hookBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.058 * S, 0.044 * S, 0.009 * S, 2, 2.5), 0.12);
        const hookBracket = makeMesh('voulge_hook_bracket', hookBracketGeo, matBrass);
        hookBracket.position.set(0, L.upperSocketY, -0.032 * S);
        animGroup.add(hookBracket);
        hookBracketGeo.dispose();
    } else {
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.050 * S, 0.032 * S, 0.010 * S, 2, 2.5), 0.12);
        const bumper = makeMesh('voulge_rear_bumper', bumperGeo, matBrass);
        bumper.position.set(0, L.upperSocketY, -0.026 * S);
        animGroup.add(bumper);
        bumperGeo.dispose();
    }

    // 11. Optional Skinned Collar Pennant / Tassel (<= 0.16m drop, anchored inside brass ring)
    if (hasPennant) {
        const rRing = 0.017 * S;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.005 * S, 6, 12);
        const pennantRing = makeMesh('voulge_pennant_ring', ringGeo, matBrass);
        pennantRing.position.set(0, L.lowerSocketY - 0.018 * S, -L.rCollar - 0.006 * S);
        pennantRing.rotation.y = Math.PI * 0.5;
        animGroup.add(pennantRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.lowerSocketY - 0.024 * S, -L.rCollar - 0.010 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const pennant = makeSkinnedTube('voulge_pennant_ribbon', [
            [0, 0, 0],
            [0.008 * S, -0.068 * S, -0.024 * S],
            [0.014 * S, -0.140 * S, -0.042 * S]
        ], [0.016 * S, 0.028 * S, 0.010 * S], matPennant, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of pennant.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 12. Strongly-Bound Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, L.tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_voulge_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_voulge_blade_head',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.lowerSocketY + bh * 0.48, 0.075 * S],
        halfExtents: [0.042 * S, bh * 0.50, 0.145 * S],
        layer: 'equipment'
    });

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