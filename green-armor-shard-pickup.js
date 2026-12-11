// Asset: green_armor_shard_pickup | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'green_armor_shard_pickup',
    name: 'Green Armor Shard Pickup',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'armor_restore_powerup'],
    sceneTags: ['armor', 'shard', 'shield', 'pickup', 'powerup', 'scifi', 'emerald', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'uncommon', options: ['uncommon', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shardHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.02 },
        hasContainmentRing: { type: 'boolean', group: 'structure', default: true },
        hasSideWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Armor Shard',
            values: { rarity: 'uncommon', accentColor: '', shardHeight: 0.36, hasContainmentRing: true, hasSideWings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Shard',
            values: { rarity: 'uncommon', accentColor: '', shardHeight: 0.28, hasContainmentRing: false, hasSideWings: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Heavy Aegis Core',
            values: { rarity: 'epic', accentColor: '', shardHeight: 0.46, hasContainmentRing: true, hasSideWings: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Night Charge',
            values: { rarity: 'rare', accentColor: '#39FF7A', shardHeight: 0.38, hasContainmentRing: true, hasSideWings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Winged Vanguard Shard',
            values: { rarity: 'rare', accentColor: '#00F0A8', shardHeight: 0.40, hasContainmentRing: false, hasSideWings: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['heavy_armor_vest_pickup', 'medkit_stim_capsule', 'plasma_shield_cell', 'overcharge_battery_core'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, markNamedPart,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['uncommon', 'rare', 'epic'], 'uncommon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shardHeight = clamp(options.shardHeight, 0.28, 0.46, 0.36);
    const hasContainmentRing = options.hasContainmentRing !== undefined ? Boolean(options.hasContainmentRing) : true;
    const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, shardHeight, hasContainmentRing, hasSideWings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        uncommon: { shard: '#1FD168', core: '#5EFF9A', plate: '#2F3D39', base: '#363E47', frame: '#B4C2CE', rivet: '#D4A24C' },
        rare: { shard: '#00C896', core: '#4BFFCE', plate: '#273842', base: '#2F3844', frame: '#C2D0DC', rivet: '#8FD3F4' },
        epic: { shard: '#36DF4E', core: '#8CFF57', plate: '#2B3630', base: '#2D323A', frame: '#D4A24C', rivet: '#E6B84C' }
    };
    const pal = PALETTES[rarity] || PALETTES.uncommon;
    const glowHex = resolveHex(accentColor, pal.core);

    const shardH = shardHeight * S;
    const shardW = 0.215 * S;
    const shardD = 0.088 * S;
    const baseH = 0.092 * S;
    const rBase = 0.145 * S;
    const coreCenterY = baseH + shardH * 0.56 + 0.036 * S;
    const maxShardHalfX = hasSideWings ? (shardW * 0.5 + 0.048 * S) : (shardW * 0.5 + 0.016 * S);
    const maxBodyOuterR = Math.hypot(maxShardHalfX, shardD * 0.55);
    const rRing = maxBodyOuterR + 0.040 * S;

    const L = strictLayout({
        S, shardH, shardW, shardD, baseH, rBase, coreCenterY,
        maxShardHalfX, maxBodyOuterR, rRing,
        rRingTube: 0.0085 * S,
        rEmitter: 0.068 * S,
        rBolt: 0.010 * S,
        rRivet: 0.008 * S,
        hasContainmentRing,
        hasSideWings
    });

    const matBase = makeMat('mat_shard_base', 'primary_surface', {
        color: pal.base, roughness: 0.76, metalness: 0.06, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matPlate = makeMat('mat_shard_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.64, metalness: 0.16, microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_shard_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRivet = makeMat('mat_shard_rivet', 'metal_hardware', {
        color: pal.rivet, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCrystal = makeMat('mat_shard_crystal', 'stone_mineral', {
        color: pal.shard, roughness: 0.14, metalness: 0.18, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matCore = makeMat('mat_shard_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matRing = makeMat('mat_shard_ring', 'metal_hardware', {
        color: pal.frame, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    registerMaterialEffect(matCore, { pulseHz: 1.15, pulseAmpRange: [0.82, 1.18] });

    const matBadgeDecal = makeCanvasDecal('mat_shard_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2428';
        ctx.fillRect(28, 56, w - 56, h - 112);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 14;
        ctx.strokeRect(38, 66, w - 76, h - 132);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 132px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+5 AP', w * 0.5, h * 0.52, w - 110);
    }, {
        width: 512, height: 256, roughness: 0.30, metalness: 0.12, transparent: true, alphaTest: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matShieldDecal = makeCanvasDecal('mat_shard_emblem_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.fillStyle = 'rgba(22, 34, 30, 0.85)';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 48);
        ctx.lineTo(w - 64, 118);
        ctx.lineTo(w - 86, h * 0.64);
        ctx.lineTo(w * 0.5, h - 46);
        ctx.lineTo(86, h * 0.64);
        ctx.lineTo(64, 118);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#E8FFF1';
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.44);
        ctx.lineTo(w * 0.50, h * 0.30);
        ctx.lineTo(w * 0.70, h * 0.44);
        ctx.moveTo(w * 0.30, h * 0.62);
        ctx.lineTo(w * 0.50, h * 0.48);
        ctx.lineTo(w * 0.70, h * 0.62);
        ctx.stroke();
    }, {
        width: 512, height: 512, roughness: 0.28, metalness: 0.15, transparent: true, alphaTest: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.uncommon;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_shard_base) matByName.mat_shard_base.color.set(p.base);
        if (matByName.mat_shard_plate) matByName.mat_shard_plate.color.set(p.plate);
        if (matByName.mat_shard_frame) matByName.mat_shard_frame.color.set(p.frame);
        if (matByName.mat_shard_ring) matByName.mat_shard_ring.color.set(p.frame);
        if (matByName.mat_shard_rivet) matByName.mat_shard_rivet.color.set(p.rivet);
        if (matByName.mat_shard_crystal) matByName.mat_shard_crystal.color.set(p.shard);
        if (matByName.mat_shard_core) {
            matByName.mat_shard_core.color.set(g);
            setDayEmissive(matByName.mat_shard_core, g, 0.38);
            setNightEmissive(matByName.mat_shard_core, g, 1.45);
        }
        if (matByName.mat_shard_badge_decal) {
            setDayEmissive(matByName.mat_shard_badge_decal, g, 0.25);
            setNightEmissive(matByName.mat_shard_badge_decal, g, 1.10);
        }
        if (matByName.mat_shard_emblem_decal) {
            setDayEmissive(matByName.mat_shard_emblem_decal, g, 0.30);
            setNightEmissive(matByName.mat_shard_emblem_decal, g, 1.25);
        }
    });

    // ---- 1. Grounded Hexagonal Emitter Pedestal ----
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase * 1.02, L.baseH * 0.26],
        [L.rBase * 0.90, L.baseH * 0.78],
        [L.rBase * 0.76, L.baseH],
        [0, L.baseH]
    ], 6)));
    const plinthMesh = markNamedPart(makeMesh('pedestal_hex_plinth', plinthGeo, matBase));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const trayGeo = makeRecessedPanel(L.rBase * 1.24, 0.022 * S, L.rBase * 1.24, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' });
    const trayMesh = makeMesh('pedestal_top_tray', trayGeo, matPlate);
    trayMesh.position.set(0, L.baseH + 0.003 * S, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const emitterRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rEmitter * 0.72, L.baseH + 0.004 * S],
        [L.rEmitter * 1.08, L.baseH + 0.004 * S],
        [L.rEmitter * 1.02, L.baseH + 0.026 * S],
        [L.rEmitter * 0.76, L.baseH + 0.026 * S],
        [L.rEmitter * 0.72, L.baseH + 0.004 * S]
    ], 12));
    animGroup.add(makeMesh('pedestal_emitter_ring', emitterRingGeo, matFrame));
    emitterRingGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, L.baseH + 0.004 * S],
        [L.rEmitter * 0.74, L.baseH + 0.004 * S],
        [L.rEmitter * 0.68, L.baseH + 0.020 * S],
        [0, L.baseH + 0.024 * S]
    ], 12);
    animGroup.add(makeMesh('pedestal_emitter_lens', lensGeo, matCore, false));
    lensGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.072 * S, 0.009 * S, 2, 2.4));
    for (let i = 0; i < 3; i++) {
        const ang = (i * 2 * Math.PI) / 3 + Math.PI / 6;
        const foot = makeMesh(`pedestal_foot_${i + 1}`, footGeo, matFrame);
        foot.position.set(Math.sin(ang) * (L.rBase * 0.88), 0.022 * S, Math.cos(ang) * (L.rBase * 0.88));
        foot.rotation.y = ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const boltGeo = makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6));
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const bolt = makeMesh(`pedestal_bolt_${i + 1}`, boltGeo, matRivet);
        bolt.position.set(Math.sin(ang) * (L.rBase * 0.82), L.baseH * 0.86, Math.cos(ang) * (L.rBase * 0.82));
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i * 2 * Math.PI) / 3 + Math.PI / 6;
        const pA = [Math.sin(ang) * (L.rEmitter * 0.92), L.baseH + 0.012 * S, Math.cos(ang) * (L.rEmitter * 0.92)];
        const pB = [Math.sin(ang) * (L.rEmitter * 1.18), L.baseH + 0.072 * S, Math.cos(ang) * (L.rEmitter * 1.18)];
        const prong = makeStrutBetween(`pedestal_cradle_prong_${i + 1}`, pA, pB, [0.012 * S, 0.008 * S], matFrame, { embed: 0.012 * S, radialSeg: 6 });
        animGroup.add(prong);
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.056 * S, 0.022 * S, 0.006 * S, 2, 2.5));
    const frontPlate = makeMesh('pedestal_front_plate', plateGeo, matPlate);
    frontPlate.position.set(0, L.baseH * 0.50, L.rBase * 0.86);
    animGroup.add(frontPlate);
    const rearPlate = makeMesh('pedestal_rear_plate', plateGeo, matPlate);
    rearPlate.position.set(0, L.baseH * 0.50, -L.rBase * 0.86);
    animGroup.add(rearPlate);
    plateGeo.dispose();

    mountSurfaceDecal('pedestal_badge_decal', frontPlate, matBadgeDecal, [0.098 * S, 0.044 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // ---- 2. Core Energy Pivot & Faceted Green Armor Shard ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.85 }
    });
    markNamedPart(corePivot);

    const shardHalfH = L.shardH * 0.5;
    const shardPts = [
        [0, shardHalfH],
        [L.shardW * 0.48, shardHalfH * 0.52],
        [L.shardW * 0.42, -shardHalfH * 0.34],
        [0, -shardHalfH],
        [-L.shardW * 0.42, -shardHalfH * 0.34],
        [-L.shardW * 0.48, shardHalfH * 0.52]
    ];
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(shardPts, L.shardD, 0.016 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: false
    })));
    const shardMesh = markNamedPart(makeMesh('shard_emerald_crystal', shardGeo, matCrystal));
    shardMesh.userData.allowFloat = true;
    corePivot.add(shardMesh);
    shardGeo.dispose();

    const flankPts = [
        [0, shardHalfH * 0.62],
        [0.056 * S, shardHalfH * 0.36],
        [0.048 * S, -shardHalfH * 0.46],
        [0, -shardHalfH * 0.68],
        [-0.016 * S, -shardHalfH * 0.25],
        [-0.016 * S, shardHalfH * 0.35]
    ];
    const flankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flankPts, L.shardD + 0.018 * S, 0.008 * S, {
        axis: 'z', bevelSegments: 2
    }));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const flank = makeMesh(`shard_flank_plate_${side}`, flankGeo, matPlate);
        flank.position.set(sgn * (L.shardW * 0.32), 0, 0);
        if (sgn < 0) flank.rotation.y = Math.PI;
        flank.userData.allowFloat = true;
        corePivot.add(flank);
    }
    flankGeo.dispose();

    const chevronPts = [
        [0, shardHalfH * 0.44],
        [L.shardW * 0.24, shardHalfH * 0.14],
        [L.shardW * 0.24, -shardHalfH * 0.08],
        [0, shardHalfH * 0.22],
        [-L.shardW * 0.24, -shardHalfH * 0.08],
        [-L.shardW * 0.24, shardHalfH * 0.14]
    ];
    const chevronGeo = makeFaceted(makeBeveledExtrude(chevronPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    const chevFront = makeMesh('shard_core_chevron_front', chevronGeo, matCore, false);
    chevFront.position.set(0, -shardHalfH * 0.06, L.shardD * 0.5 + 0.009 * S);
    chevFront.userData.allowFloat = true;
    corePivot.add(chevFront);
    const chevRear = makeMesh('shard_core_chevron_rear', chevronGeo, matCore, false);
    chevRear.position.set(0, -shardHalfH * 0.06, -(L.shardD * 0.5 + 0.009 * S));
    chevRear.userData.allowFloat = true;
    corePivot.add(chevRear);
    chevronGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, L.shardD + 0.022 * S, 0.008 * S, 2, 2.3, 0.72));
    const crestMesh = makeMesh('shard_top_crest', crestGeo, matFrame);
    crestMesh.position.set(0, shardHalfH * 0.88, 0);
    crestMesh.userData.allowFloat = true;
    corePivot.add(crestMesh);
    crestGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const ribPts = [
            [sgn * L.shardW * 0.14, shardHalfH * 0.86, 0],
            [sgn * L.shardW * 0.46, shardHalfH * 0.48, 0],
            [sgn * L.shardW * 0.40, -shardHalfH * 0.36, 0],
            [sgn * L.shardW * 0.10, -shardHalfH * 0.82, 0]
        ];
        const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, 0.011 * S, 10, 6, { profile: 'strap', aspect: 1.5 }));
        const rib = makeMesh(`shard_spine_rib_${side}`, ribGeo, matFrame);
        rib.userData.allowFloat = true;
        corePivot.add(rib);
        ribGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [idx, rx, ry, rz] of [
        [1, L.shardW * 0.38, shardHalfH * 0.44, L.shardD * 0.5 + 0.012 * S],
        [2, -L.shardW * 0.38, shardHalfH * 0.44, L.shardD * 0.5 + 0.012 * S],
        [3, L.shardW * 0.38, shardHalfH * 0.44, -(L.shardD * 0.5 + 0.012 * S)],
        [4, -L.shardW * 0.38, shardHalfH * 0.44, -(L.shardD * 0.5 + 0.012 * S)]
    ]) {
        const riv = makeMesh(`shard_rivet_${idx}`, rivetGeo, matRivet);
        riv.position.set(rx, ry, rz);
        riv.userData.allowFloat = true;
        corePivot.add(riv);
    }
    rivetGeo.dispose();

    const decalMesh = mountSurfaceDecal('shard_emblem_decal', shardMesh, matShieldDecal, [0.095 * S, 0.095 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.005, offsetUV: [0, 0.042 * S], conformToSurface: 'auto', parent: corePivot
    });
    if (decalMesh) decalMesh.userData.allowFloat = true;

    // ---- 3. Optional Tactical Side Wings & Rear Vents ----
    if (L.hasSideWings) {
        const wingPts = [
            [0, 0.072 * S],
            [0.068 * S, 0.046 * S],
            [0.056 * S, -0.058 * S],
            [0, -0.082 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }));
        const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.078 * S, 0.026 * S, 0.006 * S, 2, 2.4));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const wing = makeMesh(`shard_wing_fin_${side}`, wingGeo, matFrame);
            wing.position.set(sgn * (L.shardW * 0.44), shardHalfH * 0.08, -0.006 * S);
            wing.rotation.set(0, sgn < 0 ? Math.PI : 0, sgn * -0.14);
            wing.userData.allowFloat = true;
            corePivot.add(wing);

            const vent = makeMesh(`shard_rear_vent_${side}`, ventGeo, matPlate);
            vent.position.set(sgn * (L.shardW * 0.24), -shardHalfH * 0.14, -(L.shardD * 0.5 + 0.010 * S));
            vent.userData.allowFloat = true;
            corePivot.add(vent);
        }
        wingGeo.dispose();
        ventGeo.dispose();
    }

    // ---- 4. Optional Orbiting Containment Ring ----
    if (L.hasContainmentRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        });
        markNamedPart(ringPivot);

        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.28, 0, -0.18], pos: [0, 0, 0] });
        const ringPts = [];
        const segCount = 24;
        for (let i = 0; i < segCount; i++) {
            const a = (i / segCount) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
        }
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, L.rRingTube, 24, 6, { closed: true, profile: 'strap', aspect: 1.4 }));
        const ringMesh = makeMesh('containment_ring_band', ringGeo, matRing);
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = makeFaceted(makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.2));
        for (let i = 0; i < 3; i++) {
            const a = (i * 2 * Math.PI) / 3;
            const node = makeMesh(`containment_ring_node_${i + 1}`, nodeGeo, matCore, false);
            node.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
            node.rotation.y = -a;
            node.userData.allowFloat = true;
            ringOffset.add(node);
        }
        nodeGeo.dispose();
    }

    // ---- 5. Standard Pickup Socket & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_armor_shard_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}