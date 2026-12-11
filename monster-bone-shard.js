// Asset: monster_bone_shard | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center
export const meta = {
    id: 'monster_bone_shard',
    name: 'Monster Bone Shard',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_material'],
    sceneTags: ['bone', 'shard', 'monster', 'loot', 'pickup', 'crafting', 'fantasy', 'orc_monster', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shardHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        hasBindingWrap: { type: 'boolean', group: 'structure', default: true },
        hasEssenceRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ancient Monster Shard',
            values: { rarity: 'epic', accentColor: '', shardHeight: 1.0, hasBindingWrap: true, hasEssenceRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raw Bone Splinter',
            values: { rarity: 'common', accentColor: '', shardHeight: 0.80, hasBindingWrap: false, hasEssenceRing: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Apex Behemoth Fang',
            values: { rarity: 'legendary', accentColor: '', shardHeight: 1.22, hasBindingWrap: true, hasEssenceRing: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Cursed Marrow Glow',
            values: { rarity: 'epic', accentColor: '#00E5FF', shardHeight: 1.05, hasBindingWrap: true, hasEssenceRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bound Trophy Fang',
            values: { rarity: 'rare', accentColor: '#FF9E2C', shardHeight: 1.10, hasBindingWrap: true, hasEssenceRing: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['monster_claw_totem', 'behemoth_heart_crystal', 'goblin_alchemy_pouch', 'wyvern_scale_bundle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shardHeight = clamp(options.shardHeight, 0.78, 1.25, 1.0);
    const hasBindingWrap = options.hasBindingWrap !== undefined ? Boolean(options.hasBindingWrap) : true;
    const hasEssenceRing = options.hasEssenceRing !== undefined ? Boolean(options.hasEssenceRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, shardHeight, hasBindingWrap, hasEssenceRing, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity,
        hostRoleTrack: 'orc_monster'
    });

    const PALETTES = {
        common: { bone: '#E8DEC8', marrow: '#614E3E', metal: '#5A626D', core: '#56D364', leather: '#6A472C' },
        rare: { bone: '#EFE7D4', marrow: '#54453A', metal: '#8A98A8', core: '#00E5FF', leather: '#5A3A22' },
        epic: { bone: '#F2E6CE', marrow: '#4D3B46', metal: '#C89B4B', core: '#A371F7', leather: '#523426' },
        legendary: { bone: '#FFF2D6', marrow: '#59342E', metal: '#E2B448', core: '#FF3B6B', leather: '#4B2A1E' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        plinthH: 0.048 * S,
        rPlinth: 0.145 * S,
        shardH: 0.44 * S * shardHeight,
        rShardBase: 0.078 * S,
        rCondyle: 0.056 * S,
        wrapY0: 0.085 * S,
        wrapY1: 0.195 * S * Math.min(1.12, shardHeight),
        collarY: 0.142 * S * Math.min(1.10, shardHeight),
        coreY: 0.255 * S * shardHeight,
        coreZ: 0.068 * S,
        rCore: 0.030 * S,
        tagW: 0.048 * S,
        tagH: 0.064 * S,
        tagD: 0.009 * S,
        maxBodyOuterR: 0.148 * S,
        rRing: 0.184 * S,
        ringY: 0.23 * S * shardHeight
    });

    const matBone = makeMat('mat_bone_ivory', 'organic_skin', {
        color: pal.bone, roughness: 0.56, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm', weathering: 'subtle'
    });
    const matMarrow = makeMat('mat_bone_marrow', 'stone_mineral', {
        color: pal.marrow, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matSlate = makeMat('mat_plinth_slate', 'secondary_trim', {
        color: '#3A414A', roughness: 0.86, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03,
        microKind: 'leather'
    });
    const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_ring_essence', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matCore = makeMat('mat_essence_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matTag = makeMat('mat_tag_parchment', 'primary_surface', {
        color: '#D8C39E', roughness: 0.78, metalness: 0.0, microKind: 'leather'
    });
    const matRuneDecal = makeCanvasDecal('mat_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B281B';
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.12, h * 0.10, w * 0.76, h * 0.80);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.07;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.26);
        ctx.lineTo(w * 0.38, h * 0.72);
        ctx.moveTo(w * 0.50, h * 0.22);
        ctx.lineTo(w * 0.50, h * 0.76);
        ctx.moveTo(w * 0.70, h * 0.26);
        ctx.lineTo(w * 0.62, h * 0.72);
        ctx.stroke();
        ctx.fillStyle = '#3B281B';
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('IX', w * 0.5, h * 0.86, w * 0.64);
    }, {
        size: 256, roughness: 0.42, transparent: true,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_bone_ivory) matByName.mat_bone_ivory.color.set(p.bone);
        if (matByName.mat_bone_marrow) matByName.mat_bone_marrow.color.set(p.marrow);
        if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
        if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
        if (matByName.mat_ring_essence) matByName.mat_ring_essence.color.set(p.metal);
        if (matByName.mat_essence_core) {
            matByName.mat_essence_core.color.set(g);
            setDayEmissive(matByName.mat_essence_core, g, 0.38);
            setNightEmissive(matByName.mat_essence_core, g, 1.55);
        }
        if (matByName.mat_rune_decal) {
            setDayEmissive(matByName.mat_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_rune_decal, g, 0.95);
        }
    });

    const solidBodyNodes = [];

    // Grounded fractured basalt & marrow cradle plinth (flat on y = 0)
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinth * 0.94, 0], [L.rPlinth, L.plinthH * 0.42],
        [L.rPlinth * 0.84, L.plinthH], [L.rPlinth * 0.42, L.plinthH * 1.06], [0, L.plinthH * 0.96]
    ], 14, [1.06, 1.0, 0.94])));
    const plinthMesh = markNamedPart(makeMesh('bone_base_plinth', plinthGeo, matSlate));
    animGroup.add(plinthMesh);
    solidBodyNodes.push(plinthMesh);
    plinthGeo.dispose();

    const marrowGeo = makeLatheProfile([
        [0, L.plinthH * 0.55], [L.rShardBase * 1.24, L.plinthH * 0.55],
        [L.rShardBase * 1.12, L.plinthH * 1.48], [L.rShardBase * 0.72, L.plinthH * 1.72], [0, L.plinthH * 1.65]
    ], 14);
    const marrowMesh = markNamedPart(makeMesh('bone_marrow_collar', marrowGeo, matMarrow));
    animGroup.add(marrowMesh);
    solidBodyNodes.push(marrowMesh);
    marrowGeo.dispose();

    // Sculpted monster-bone knuckle condyles flanking the base
    for (const [side, sx, sz, ry] of [['l', 0.068, 0.022, 0.25], ['r', -0.064, -0.026, -0.35]]) {
        const condGeo = makeSmoothBlob(L.rCondyle, {
            wSeg: 16, hSeg: 12, amp: 0.14, freq: 2.2,
            scaleX: 1.15, scaleY: 0.78, scaleZ: 0.96, seed: side === 'l' ? 11 : 23
        });
        const condMesh = markNamedPart(makeMesh(`bone_condyle_${side}`, condGeo, matBone));
        condMesh.position.set(sx * S, L.plinthH * 0.92, sz * S);
        condMesh.rotation.set(0.08 * (rand() - 0.5), ry, 0.12 * (side === 'l' ? -1 : 1));
        animGroup.add(condMesh);
        solidBodyNodes.push(condMesh);
        condGeo.dispose();
    }

    // Primary curved, ridged monster bone shard (organic lofted bone cross-section)
    const boneProfile = [
        [0.0, 1.05], [0.58, 0.78], [0.95, 0.18], [0.82, -0.58], [0.36, -0.96],
        [0.0, -0.82], [-0.36, -0.96], [-0.82, -0.58], [-0.95, 0.18], [-0.58, 0.78]
    ];
    const mainPath = [
        [0, L.plinthH * 0.38, 0],
        [0.008 * S, L.shardH * 0.26, 0.006 * S],
        [0.022 * S, L.shardH * 0.54, -0.008 * S],
        [0.014 * S, L.shardH * 0.80, -0.022 * S],
        [-0.006 * S, L.shardH, -0.012 * S]
    ];
    const mainStations = [
        { t: 0.00, profile: boneProfile, scaleX: L.rShardBase * 1.04, scaleY: L.rShardBase * 0.96 },
        { t: 0.25, profile: boneProfile, scaleX: L.rShardBase * 0.86, scaleY: L.rShardBase * 0.82 },
        { t: 0.58, profile: boneProfile, scaleX: L.rShardBase * 0.68, scaleY: L.rShardBase * 0.62, twistDeg: 8 },
        { t: 0.84, profile: boneProfile, scaleX: L.rShardBase * 0.36, scaleY: L.rShardBase * 0.32, twistDeg: 14 },
        { t: 1.00, profile: boneProfile, scaleX: L.rShardBase * 0.09, scaleY: L.rShardBase * 0.07, twistDeg: 18 }
    ];
    const primaryGeo = bakeConvexEdgeHighlight(makeLoftSurface(mainPath, mainStations, {
        tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
    }), 0.16, 0.52);
    const primaryMesh = markNamedPart(makeMesh('bone_shard_primary', primaryGeo, matBone));
    animGroup.add(primaryMesh);
    solidBodyNodes.push(primaryMesh);
    primaryGeo.dispose();

    // Dorsal serrated bone keel along back of primary shard (back_34 & silhouette depth)
    const crestPts = [
        [0.004 * S, L.plinthH * 0.90, -L.rShardBase * 0.72],
        [0.014 * S, L.shardH * 0.34, -L.rShardBase * 0.62],
        [0.020 * S, L.shardH * 0.64, -L.rShardBase * 0.54],
        [0.008 * S, L.shardH * 0.88, -L.rShardBase * 0.34]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        crestPts,
        [0.024 * S, 0.028 * S, 0.020 * S, 0.008 * S],
        14, 8, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, -1] }
    ));
    const crestMesh = makeMesh('bone_ridge_crest', crestGeo, matBone);
    animGroup.add(crestMesh);
    solidBodyNodes.push(crestMesh);
    crestGeo.dispose();

    // Three asymmetric secondary bone splinters for 360-degree silhouette readability
    const splinterSpecs = [
        {
            name: 'bone_splinter_l',
            path: [
                [0.042 * S, L.plinthH * 0.42, 0.028 * S],
                [0.072 * S, L.shardH * 0.30, 0.046 * S],
                [0.098 * S, L.shardH * 0.56, 0.056 * S]
            ],
            r0: 0.036 * S, r1: 0.022 * S, r2: 0.005 * S
        },
        {
            name: 'bone_splinter_r',
            path: [
                [-0.044 * S, L.plinthH * 0.42, 0.016 * S],
                [-0.078 * S, L.shardH * 0.28, 0.024 * S],
                [-0.104 * S, L.shardH * 0.48, 0.014 * S]
            ],
            r0: 0.034 * S, r1: 0.020 * S, r2: 0.005 * S
        },
        {
            name: 'bone_splinter_rear',
            path: [
                [-0.018 * S, L.plinthH * 0.42, -0.042 * S],
                [-0.032 * S, L.shardH * 0.26, -0.074 * S],
                [-0.042 * S, L.shardH * 0.44, -0.096 * S]
            ],
            r0: 0.032 * S, r1: 0.019 * S, r2: 0.005 * S
        }
    ];
    for (const sp of splinterSpecs) {
        const spGeo = bakeConvexEdgeHighlight(makeLoftSurface(sp.path, [
            { t: 0.0, profile: boneProfile, scaleX: sp.r0, scaleY: sp.r0 * 0.85 },
            { t: 0.55, profile: boneProfile, scaleX: sp.r1, scaleY: sp.r1 * 0.82 },
            { t: 1.0, profile: boneProfile, scaleX: sp.r2, scaleY: sp.r2 * 0.78 }
        ], { tubularSeg: 12, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }));
        const spMesh = markNamedPart(makeMesh(sp.name, spGeo, matBone));
        animGroup.add(spMesh);
        solidBodyNodes.push(spMesh);
        spGeo.dispose();
    }

    // Small fractured bone chips embedded around the plinth perimeter
    for (const [ci, cx, cz, ry, cw, ch, cd] of [
        ['a', 0.088, 0.068, 0.55, 0.034, 0.022, 0.024],
        ['b', -0.082, -0.064, -0.78, 0.030, 0.020, 0.022]
    ]) {
        const chipGeo = bakeConvexEdgeHighlight(makeRoundedBox(cw * S, ch * S, cd * S, 0.005 * S, 2, 2.4));
        const chipMesh = makeMesh(`bone_chip_${ci}`, chipGeo, matBone);
        chipMesh.position.set(cx * S, L.plinthH * 0.52, cz * S);
        chipMesh.rotation.set(0.14 * (rand() - 0.5), ry, 0.16 * (rand() - 0.5));
        animGroup.add(chipMesh);
        solidBodyNodes.push(chipMesh);
        chipGeo.dispose();
    }

    // Localized glowing marrow fissure nodules along the front fracture cleft (<= 10% emissive area)
    const veinGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
    for (const [vi, vx, vy, vz, vs] of [
        [1, 0.018, 0.34, 0.056, 1.05],
        [2, -0.012, 0.46, 0.048, 0.85],
        [3, 0.024, 0.62, 0.036, 0.72]
    ]) {
        const veinMesh = makeMesh(`bone_fissure_vein_${vi}`, veinGeo, matCore, false);
        veinMesh.position.set(vx * S, L.shardH * vy, vz * S);
        veinMesh.scale.set(vs * 0.72, vs * 1.45, vs * 0.65);
        veinMesh.rotation.set(0.18, vi * 0.7, -0.15);
        animGroup.add(veinMesh);
    }
    veinGeo.dispose();

    // Twin small bone-claw prongs framing the marrow essence core
    for (const [pi, sgn] of [[1, 1], [2, -1]]) {
        const prongGeo = makeTaperedTube([
            [sgn * 0.024 * S, L.coreY - 0.042 * S, L.coreZ - 0.036 * S],
            [sgn * 0.036 * S, L.coreY - 0.016 * S, L.coreZ - 0.004 * S],
            [sgn * 0.026 * S, L.coreY + 0.014 * S, L.coreZ + 0.010 * S]
        ], [0.011 * S, 0.008 * S, 0.003 * S], 8, 6);
        const prongMesh = makeMesh(`marrow_core_prong_${pi}`, prongGeo, matMarrow);
        animGroup.add(prongMesh);
        prongGeo.dispose();
    }

    // Standard core_pivot hosting the faceted monster-essence soul crystal
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0.006 * S, L.coreY, L.coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
    });
    const coreOffset = makeOffsetGroup(corePivot, 'core_offset', { rot: [0.16, 0.25, 0.10] });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14, 0.48);
    coreGeo.scale(0.84, 1.32, 0.84);
    const coreMesh = markNamedPart(makeMesh('marrow_core_crystal', coreGeo, matCore, false));
    coreMesh.userData.allowFloat = true;
    coreOffset.add(coreMesh);
    coreGeo.dispose();

    // Structure Knob 1: Leather sinew wrap, forged iron collar, rivets, rear D-ring & trophy tally tag
    if (hasBindingWrap) {
        const evalShaftR = (y) => {
            const u = Math.max(0, Math.min(1, y / L.shardH));
            return L.rShardBase * (1.02 - 0.56 * u);
        };

        const wrapGeo = wrapRibbonOnSurface((y) => evalShaftR(y) + 0.005 * S, L.wrapY0, L.wrapY1, {
            turns: 2.6, samples: 48, thickness: 0.009 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
        });
        const wrapMesh = markNamedPart(makeMesh('shard_leather_wrap', wrapGeo, matLeather));
        wrapMesh.position.set(0.007 * S, 0, 0.003 * S);
        animGroup.add(wrapMesh);
        wrapGeo.dispose();

        const rCollar = evalShaftR(L.collarY) + 0.009 * S;
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rCollar - 0.006 * S, L.collarY - 0.015 * S],
            [rCollar + 0.009 * S, L.collarY - 0.012 * S],
            [rCollar + 0.011 * S, L.collarY],
            [rCollar + 0.009 * S, L.collarY + 0.012 * S],
            [rCollar - 0.006 * S, L.collarY + 0.015 * S]
        ], 16));
        const collarMesh = markNamedPart(makeMesh('shard_iron_collar', collarGeo, matMetal));
        collarMesh.position.set(0.007 * S, 0, 0.003 * S);
        animGroup.add(collarMesh);
        collarGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const rivet = makeMesh(`shard_collar_rivet_${i + 1}`, rivetGeo, matMetal);
            rivet.position.set(
                0.007 * S + Math.cos(ang) * (rCollar + 0.009 * S),
                L.collarY,
                0.003 * S + Math.sin(ang) * (rCollar + 0.009 * S)
            );
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        // Rear forged D-ring for back_34 visual storytelling
        const dRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12));
        const dRingMesh = makeMesh('shard_rear_dring', dRingGeo, matMetal);
        dRingMesh.position.set(0.007 * S, L.collarY - 0.010 * S, -(rCollar + 0.014 * S));
        dRingMesh.rotation.set(0.28, 0, 0);
        animGroup.add(dRingMesh);
        dRingGeo.dispose();

        // Hanging bone-tally trophy tag offset cleanly outside bone & wrap
        const tagHost = makeGroup('shard_trophy_tag_host');
        const tagAnchorX = 0.044 * S;
        const tagAnchorZ = rCollar + 0.022 * S;
        tagHost.position.set(tagAnchorX, L.collarY - 0.042 * S, tagAnchorZ);
        tagHost.rotation.set(-0.08, 0.42, -0.06);
        animGroup.add(tagHost);

        const cordGeo = makeTaperedTube([
            [-0.008 * S, 0.044 * S, -0.018 * S],
            [0, 0.040 * S, -0.004 * S],
            [0, L.tagH * 0.46, 0]
        ], 0.0045 * S, 8, 6);
        tagHost.add(makeMesh('shard_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const claspGeo = new THREE.TorusGeometry(0.009 * S, 0.0032 * S, 6, 10);
        const claspMesh = makeMesh('shard_tag_ring', claspGeo, matMetal);
        claspMesh.position.set(0, L.tagH * 0.48, 0);
        claspMesh.rotation.y = Math.PI * 0.5;
        tagHost.add(claspMesh);
        claspGeo.dispose();

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('shard_trophy_tag', tagGeo, matTag));
        tagHost.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('shard_totem_rune_decal', tagMesh, matRuneDecal, [L.tagW * 0.80, L.tagH * 0.80], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tagHost
        });
    }

    // Structure Knob 2: Orbiting runic essence ring & levitating bone-dust motes
    if (hasEssenceRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, -0.14] });

        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing, -0.006 * S], [L.rRing + 0.014 * S, -0.004 * S],
            [L.rRing + 0.014 * S, 0.004 * S], [L.rRing, 0.006 * S], [L.rRing, -0.006 * S]
        ], 24));
        const ringMesh = markNamedPart(makeMesh('shard_essence_ring', ringGeo, matRing, false));
        ringMesh.userData.allowFloat = true;
        ring1Offset.add(ringMesh);
        ringGeo.dispose();

        const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + 0.35;
            const mote = makeMesh(`shard_orbit_mote_${i + 1}`, moteGeo, i === 0 ? matCore : matBone, false);
            mote.position.set(Math.cos(ang) * (L.rRing + 0.008 * S), 0.014 * S * (i - 1), Math.sin(ang) * (L.rRing + 0.008 * S));
            mote.scale.set(0.85, 1.35, 0.85);
            mote.userData.allowFloat = true;
            ring1Offset.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.shardH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(solidBodyNodes, { name: 'col_bone_shard_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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