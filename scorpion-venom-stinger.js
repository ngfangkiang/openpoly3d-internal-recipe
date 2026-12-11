// Asset: scorpion_venom_stinger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Curved chitinous scorpion-tail venom dagger with armored pincer guard, glass venom gland, and optional pressurized conduits + skinned tassel.
// Rig: handheld_showcase | Pivot: grip-center (locked) | Tip: +Y | Cutting Edge: +Z

export const meta = {
    id: 'scorpion_venom_stinger',
    name: 'Scorpion Venom Stinger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'venom_infused'],
    sceneTags: ['weapon', 'dagger', 'scorpion', 'venom', 'assassin', 'desert', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.46, min: 0.36, max: 0.56, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.02 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'vial_and_tassel', options: ['vial_and_tassel', 'vial_only', 'stealth_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emperor Venom Stinger', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.46, guardWidth: 0.24, attachmentStyle: 'vial_and_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Fang Knife', values: { rarity: 'rare', accentColor: '', bladeLength: 0.36, guardWidth: 0.18, attachmentStyle: 'stealth_bare', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Tail Kris', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.56, guardWidth: 0.30, attachmentStyle: 'vial_and_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bio-Lumen Nightstinger', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.48, guardWidth: 0.24, attachmentStyle: 'vial_and_tassel', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Alchemist Injector', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.42, guardWidth: 0.28, attachmentStyle: 'vial_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_scorpion_mount', 'venom_alchemist_potion', 'chitin_buckler_shield', 'assassin_shadow_hood'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.36, 0.56, 0.46);
    const guardWidth = clamp(options.guardWidth, 0.18, 0.30, 0.24);
    const attachmentStyle = pick(options.attachmentStyle, ['vial_and_tassel', 'vial_only', 'stealth_bare'], 'vial_and_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { chitin: '#8C6239', blade: '#BCC8D4', brass: '#B88940', core: '#343B44', grip: '#5A3A22', tassel: '#3B8C5A', venom: '#56E846' },
        epic: { chitin: '#4B3360', blade: '#B0C0D4', brass: '#C69A4C', core: '#262B36', grip: '#3A283C', tassel: '#8E44AD', venom: '#B24BF3' },
        legendary: { chitin: '#2F3640', blade: '#D4E0EA', brass: '#D4A24C', core: '#22272F', grip: '#4D301E', tassel: '#C93B4B', venom: '#39E639' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const venomHex = resolveHex(accentColor, pal.venom);

    const hasVenomVial = attachmentStyle !== 'stealth_bare';
    const hasPommelTassel = attachmentStyle === 'vial_and_tassel';

    const L = strictLayout({
        S,
        gripLen: 0.175 * S,
        rGrip: 0.022 * S,
        guardW: guardWidth * S,
        guardH: 0.068 * S,
        guardThickX: 0.056 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.088 * S,
        bladeThickX: 0.036 * S,
        bladeTipZ: 0.095 * S,
        rGland: 0.030 * S,
        rVial: 0.013 * S,
        rRivet: 0.0085 * S,
        hasVenomVial,
        hasPommelTassel
    });

    const matChitin = makeMat('mat_stinger_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.44, metalness: 0.08, microKind: 'scales', weathering: roleProfile.weatheringPreset
    });
    const matBlade = makeMat('mat_stinger_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_stinger_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_stinger_core', 'metal_hardware', {
        color: pal.core, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_stinger_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_stinger_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_stinger_glass', 'glass_clear', {
        color: '#D8F6E8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matVenom = makeMat('mat_stinger_venom', 'emissive_core', {
        color: venomHex, roughness: 0.10, metalness: 0.10,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.40,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const vHex = rHex(applied.accentColor, p.venom);
        if (matByName.mat_stinger_chitin) matByName.mat_stinger_chitin.color.set(p.chitin);
        if (matByName.mat_stinger_blade) matByName.mat_stinger_blade.color.set(p.blade);
        if (matByName.mat_stinger_brass) matByName.mat_stinger_brass.color.set(p.brass);
        if (matByName.mat_stinger_core) matByName.mat_stinger_core.color.set(p.core);
        if (matByName.mat_stinger_grip) matByName.mat_stinger_grip.color.set(p.grip);
        if (matByName.mat_stinger_tassel) matByName.mat_stinger_tassel.color.set(p.tassel);
        if (matByName.mat_stinger_venom) {
            matByName.mat_stinger_venom.color.set(vHex);
            setDayEmissive(matByName.mat_stinger_venom, vHex, 0.40);
            setNightEmissive(matByName.mat_stinger_venom, vHex, 1.50);
        }
    });

    // 1. Wrapped Ergonomic Grip & Pommel (strictly centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matVenom }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'stinger_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted Scorpion-Pincer Crossguard & Armored Ricasso Collar
    const guardY = gripRes.topY + 0.020 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.96, 0.036 * S],
        [-hw * 0.68, -0.022 * S],
        [-hw * 0.24, -0.032 * S],
        [0, -0.038 * S],
        [hw * 0.28, -0.030 * S],
        [hw * 0.72, -0.018 * S],
        [hw * 1.04, 0.042 * S],
        [hw * 0.84, 0.068 * S],
        [hw * 0.36, 0.032 * S],
        [0, 0.044 * S],
        [-hw * 0.36, 0.032 * S],
        [-hw * 0.78, 0.062 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('stinger_pincer_guard', guardGeo, matChitin));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.012 * S], [0.038 * S, 0.010 * S], [0.052 * S, 0.048 * S],
        [0.022 * S, 0.032 * S], [-0.010 * S, 0.014 * S]
    ], L.guardThickX * 0.62, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const clawF = makeMesh('stinger_guard_claw_f', clawGeo, matBrass);
    clawF.position.set(0, guardY + 0.036 * S, hw * 0.78);
    animGroup.add(clawF);
    const clawB = makeMesh('stinger_guard_claw_b', clawGeo, matBrass);
    clawB.position.set(0, guardY + 0.032 * S, -hw * 0.72);
    clawB.rotation.y = Math.PI;
    animGroup.add(clawB);
    clawGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.90, 0.082 * S, L.bladeWBase * 1.18, 0.012 * S, 2, 2.45
    ), 0.12);
    const ricassoMesh = markNamedPart(makeMesh('stinger_chitin_collar', ricassoGeo, matCore));
    ricassoMesh.position.set(0, guardY + 0.052 * S, 0.004 * S);
    animGroup.add(ricassoMesh);
    ricassoGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`stinger_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.guardThickX * 0.48), guardY + 0.006 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 3. Translucent Venom Gland Chamber & Energy Core Pivot
    const glandY = guardY + 0.006 * S;
    const glandGeo = makeLatheProfile([
        [0, -L.rGland * 0.95], [L.rGland * 0.65, -L.rGland * 0.78], [L.rGland * 1.0, -L.rGland * 0.25],
        [L.rGland * 0.96, L.rGland * 0.35], [L.rGland * 0.58, L.rGland * 0.82], [0, L.rGland * 0.98]
    ], 16);
    const glandGlass = markNamedPart(makeMesh('stinger_core_gland_glass', glandGeo, matGlass, false));
    glandGlass.position.set(0, glandY, 0);
    glandGlass.scale.set(1.16, 1.0, 1.0);
    animGroup.add(glandGlass);
    glandGeo.dispose();

    const cageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.rGland * 1.95, 0.016 * S, 0.004 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cage = makeMesh(`stinger_gland_cage_${sx > 0 ? 'l' : 'r'}`, cageGeo, matBrass);
        cage.position.set(sx * (L.rGland * 1.05), glandY, 0);
        animGroup.add(cage);
    }
    cageGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, glandY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGland * 0.64, 0)));
    corePivot.add(makeMesh('stinger_core_venom_orb', coreGemGeo, matVenom, false));
    coreGemGeo.dispose();

    // 4. Curved Scorpion-Tail Stinger Blade, Inner Tang, Venom Vein & Segmented Chitin Spine
    const bladeBaseY = guardY + 0.070 * S;
    const bL = L.bladeLen;
    const bW = L.bladeWBase;
    const tipZ = L.bladeTipZ;

    // 2D (u, v) -> 3D (z, y) via axis: 'x'; cutting edge toward +Z, spine curving forward to tip
    const bladePts = [
        [-bW * 0.52, -0.010 * S],
        [bW * 0.58, -0.010 * S],
        [bW * 0.62, bL * 0.24],
        [bW * 0.42, bL * 0.48],
        [bW * 0.68, bL * 0.72],
        [tipZ, bL],
        [tipZ - bW * 0.46, bL * 0.82],
        [-bW * 0.22, bL * 0.56],
        [-bW * 0.64, bL * 0.28]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2, bevelHighlight: 0.16
    }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('stinger_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const tangPts = [
        [-bW * 0.36, -0.004 * S],
        [bW * 0.12, -0.004 * S],
        [bW * 0.04, bL * 0.34],
        [-bW * 0.06, bL * 0.58],
        [tipZ * 0.45, bL * 0.76],
        [-bW * 0.26, bL * 0.52],
        [-bW * 0.48, bL * 0.24]
    ];
    const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tangPts, L.bladeThickX * 1.18, 0.007 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.12);
    const tangMesh = markNamedPart(makeMesh('stinger_blade_core_tang', tangGeo, matCore));
    tangMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    // Glowing venom drip channel embedded along the curved blade belly
    const veinPts = [
        [0, bladeBaseY + bL * 0.05, bW * 0.16],
        [0, bladeBaseY + bL * 0.28, bW * 0.20],
        [0, bladeBaseY + bL * 0.52, bW * 0.12],
        [0, bladeBaseY + bL * 0.74, tipZ * 0.48],
        [0, bladeBaseY + bL * 0.90, tipZ * 0.80]
    ];
    const veinGeo = makeTaperedTube(veinPts, [0.009 * S, 0.010 * S, 0.0085 * S, 0.007 * S, 0.004 * S], 18, 8, {
        profile: 'round', capEnds: true
    });
    const veinMesh = markNamedPart(makeMesh('stinger_venom_channel', veinGeo, matVenom, false));
    veinMesh.scale.set(2.35, 1.0, 1.0);
    animGroup.add(veinMesh);
    veinGeo.dispose();

    // Segmented dorsal scorpion-tail chitin plates & rear spine barbs
    const segSpecs = [
        { yFrac: 0.14, zOff: -bW * 0.44, wZ: 0.048 * S, hY: 0.058 * S, wX: L.bladeThickX * 1.48, rotX: 0.16 },
        { yFrac: 0.34, zOff: -bW * 0.46, wZ: 0.044 * S, hY: 0.054 * S, wX: L.bladeThickX * 1.38, rotX: 0.04 },
        { yFrac: 0.54, zOff: -bW * 0.22, wZ: 0.038 * S, hY: 0.048 * S, wX: L.bladeThickX * 1.24, rotX: -0.26 }
    ];
    segSpecs.forEach((seg, idx) => {
        const sGeo = bakeConvexEdgeHighlight(makeRoundedBox(seg.wX, seg.hY, seg.wZ, 0.009 * S, 2, 2.45), 0.12);
        const sMesh = markNamedPart(makeMesh(`stinger_chitin_seg_${idx + 1}`, sGeo, matChitin));
        sMesh.position.set(0, bladeBaseY + bL * seg.yFrac, seg.zOff);
        sMesh.rotation.x = seg.rotX;
        animGroup.add(sMesh);
        sGeo.dispose();
    });

    const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [-0.036 * S, -0.016 * S], [-0.014 * S, 0.026 * S], [0.008 * S, 0.016 * S]
    ], L.bladeThickX * 0.65, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const barb1 = makeMesh('stinger_dorsal_barb_1', barbGeo, matBrass);
    barb1.position.set(0, bladeBaseY + bL * 0.24, -bW * 0.56);
    animGroup.add(barb1);
    const barb2 = makeMesh('stinger_dorsal_barb_2', barbGeo, matBrass);
    barb2.position.set(0, bladeBaseY + bL * 0.46, -bW * 0.42);
    animGroup.add(barb2);
    barbGeo.dispose();

    // 5. Ricasso Scorpion Emblem Decal (Asymmetric Hero Accent)
    const crestMat = makeCanvasDecal('mat_stinger_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = venomHex;
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.54, w * 0.24, Math.PI * 0.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.fillStyle = venomHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.62, h * 0.20);
        ctx2d.lineTo(w * 0.78, h * 0.34);
        ctx2d.lineTo(w * 0.54, h * 0.36);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.28 });
    mountSurfaceDecal('stinger_ricasso_crest', ricassoMesh, crestMat, [0.056 * S, 0.056 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 6. Optional Structure: External Pressurized Venom Vials & Injector Conduits
    if (L.hasVenomVial) {
        const vialH = 0.072 * S;
        const vialGlassGeo = makeLatheProfile([
            [0, -vialH * 0.5], [L.rVial, -vialH * 0.46], [L.rVial, vialH * 0.46], [0, vialH * 0.5]
        ], 12);
        const vialLiqGeo = makeLatheProfile([
            [0, -vialH * 0.42], [L.rVial * 0.72, -vialH * 0.38], [L.rVial * 0.72, vialH * 0.34], [0, vialH * 0.38]
        ], 10);
        const vialCapGeo = makeLatheProfile([
            [0, -0.009 * S], [L.rVial * 1.18, -0.009 * S], [L.rVial * 1.24, 0], [L.rVial * 1.18, 0.009 * S], [0, 0.009 * S]
        ], 12);

        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const vx = sx * (L.guardThickX * 0.56);
            const vy = guardY + 0.068 * S;
            const vz = -0.022 * S;

            const vGlass = markNamedPart(makeMesh(`stinger_vial_glass_${side}`, vialGlassGeo, matGlass, false));
            vGlass.position.set(vx, vy, vz);
            animGroup.add(vGlass);

            const vLiq = makeMesh(`stinger_vial_liquid_${side}`, vialLiqGeo, matVenom, false);
            vLiq.position.set(vx, vy, vz);
            animGroup.add(vLiq);

            const vCapBot = makeMesh(`stinger_vial_cap_bot_${side}`, vialCapGeo, matBrass);
            vCapBot.position.set(vx, vy - vialH * 0.48, vz);
            animGroup.add(vCapBot);

            const vCapTop = makeMesh(`stinger_vial_cap_top_${side}`, vialCapGeo, matBrass);
            vCapTop.position.set(vx, vy + vialH * 0.48, vz);
            animGroup.add(vCapTop);

            const condGeo = makeTaperedTube([
                [vx, vy + vialH * 0.46, vz],
                [vx * 0.85, vy + vialH * 0.88, vz + 0.012 * S],
                [sx * (L.bladeThickX * 0.38), bladeBaseY + bL * 0.18, bW * 0.06]
            ], [0.0055 * S, 0.005 * S, 0.0045 * S], 12, 6, { profile: 'round', capEnds: true });
            const condMesh = makeMesh(`stinger_conduit_${side}`, condGeo, matBrass);
            animGroup.add(condMesh);
            condGeo.dispose();
        }
        vialGlassGeo.dispose();
        vialLiqGeo.dispose();
        vialCapGeo.dispose();
    }

    // 7. Optional Structure: Skinned Assassin Pommel Tassel
    if (L.hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const pommelRing = markNamedPart(makeMesh('stinger_pommel_ring', ringGeo, matBrass));
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('stinger_tassel', [
            [0, 0, 0], [0.006 * S, -0.062 * S, -0.010 * S], [0.012 * S, -0.130 * S, -0.018 * S]
        ], [0.014 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Standard Hardware Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bL, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}