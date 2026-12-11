// Asset: tactical_combat_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Chunky Tactical Bowie: Full-Tang G10 Grip, Asymmetric Guard, Clip-Point Blade, Sawback, Skinned Paracord

export const meta = {
    id: 'tactical_combat_knife',
    name: 'Tactical Combat Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'tactical_blade', 'glass_breaker_pommel'],
    sceneTags: ['weapon', 'knife', 'dagger', 'tactical', 'combat', 'ranger', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'stealth_black', options: ['stealth_black', 'desert_tan', 'arctic_steel', 'olive_drab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.115, min: 0.09, max: 0.145, step: 0.01 },
        tacticalKit: { type: 'select', group: 'structure', default: 'full_kit', options: ['stripped', 'serrated', 'full_kit'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Stealth', values: { finish: 'stealth_black', accentColor: '', bladeLength: 0.28, guardWidth: 0.115, tacticalKit: 'full_kit', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Boot Knife', values: { finish: 'arctic_steel', accentColor: '', bladeLength: 0.22, guardWidth: 0.095, tacticalKit: 'stripped', nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Desert Bowie Heavy', values: { finish: 'desert_tan', accentColor: '', bladeLength: 0.36, guardWidth: 0.140, tacticalKit: 'full_kit', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Tritium', values: { finish: 'stealth_black', accentColor: '#00E5FF', bladeLength: 0.30, guardWidth: 0.115, tacticalKit: 'full_kit', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jungle Sawback', values: { finish: 'olive_drab', accentColor: '#FF9E2C', bladeLength: 0.26, guardWidth: 0.135, tacticalKit: 'serrated', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_recon_operator', 'tactical_frag_grenade', 'ballistic_riot_shield', 'military_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['stealth_black', 'desert_tan', 'arctic_steel', 'olive_drab'], 'stealth_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.22, 0.36, 0.28);
    const guardWidth = clamp(options.guardWidth, 0.09, 0.145, 0.115);
    const tacticalKit = pick(options.tacticalKit, ['stripped', 'serrated', 'full_kit'], 'full_kit');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, guardWidth, tacticalKit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        stealth_black: { coat: '#333A44', edge: '#C4D0DC', guard: '#464E5A', grip: '#2A2E35', cord: '#3E5442', bolt: '#9AA6B4', glow: '#39FF88' },
        desert_tan: { coat: '#544B40', edge: '#D0D6DC', guard: '#9A8464', grip: '#B89D74', cord: '#6E5A3E', bolt: '#3C3A36', glow: '#FF9E2C' },
        arctic_steel: { coat: '#768494', edge: '#DCE4EC', guard: '#525E6C', grip: '#3A424E', cord: '#C8D4E0', bolt: '#B8C4D0', glow: '#00E5FF' },
        olive_drab: { coat: '#3D483A', edge: '#C6D0D8', guard: '#4F5948', grip: '#44523C', cord: '#7A6342', bolt: '#8E9888', glow: '#B8FF3B' }
    };
    const pal = PALETTES[finish] || PALETTES.stealth_black;
    const glowHex = resolveHex(accentColor, pal.glow);
    const hasSawback = tacticalKit === 'serrated' || tacticalKit === 'full_kit';
    const hasLanyard = tacticalKit === 'full_kit';

    const L = strictLayout({
        S,
        gripLen: 0.155 * S,
        rGrip: 0.021 * S,
        guardW: guardWidth * S,
        guardThickX: 0.042 * S,
        guardH: 0.028 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.072 * S,
        bladeThickX: 0.024 * S,
        rPommel: 0.022 * S,
        rBead: 0.011 * S,
        hasSawback: hasSawback ? 1 : 0,
        hasLanyard: hasLanyard ? 1 : 0
    });

    const matCoat = makeMat('mat_wpn_blade_coat', 'primary_surface', {
        color: pal.coat, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.74, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_wpn_blade_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matBolt = makeMat('mat_wpn_bolt', 'metal_hardware', {
        color: pal.bolt, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matCord = makeMat('mat_wpn_paracord', 'cloth_accent', {
        color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTritium = makeMat('mat_wpn_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.stealth_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade_coat) matByName.mat_wpn_blade_coat.color.set(p.coat);
        if (matByName.mat_wpn_blade_edge) matByName.mat_wpn_blade_edge.color.set(p.edge);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_bolt) matByName.mat_wpn_bolt.color.set(p.bolt);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_paracord) matByName.mat_wpn_paracord.color.set(p.cord);
        if (matByName.mat_wpn_tritium) {
            matByName.mat_wpn_tritium.color.set(g);
            setDayEmissive(matByName.mat_wpn_tritium, g, 0.28);
            setNightEmissive(matByName.mat_wpn_tritium, g, 1.45);
        }
    });

    // Layer 1: Ergonomic Tactical Grip + G10 Side Scales + Torx Bolts + Glass-Breaker Pommel
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matTritium }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'knife_grip_core'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const scaleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, L.gripLen * 0.72, 0.036 * S, 0.004 * S, 2, 2.45));
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.006 * S, 6));
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const gScale = markNamedPart(makeMesh(`grip_scale_${tag}`, scaleGeo, matGrip));
        gScale.position.set(sx * (L.rGrip * 0.78), 0, 0);
        animGroup.add(gScale);
        for (const [idx, yFrac] of [-0.24, 0.24].entries()) {
            const bolt = makeMesh(`grip_bolt_${tag}_${idx}`, boltGeo, matBolt);
            bolt.position.set(sx * (L.rGrip * 0.78 + 0.005 * S), L.gripLen * yFrac, 0);
            animGroup.add(bolt);
        }
    }
    scaleGeo.dispose();
    boltGeo.dispose();

    const breakerBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.014 * S], [L.rPommel * 0.96, 0.014 * S], [L.rPommel * 1.05, 0.004 * S],
        [L.rPommel * 0.82, -0.014 * S], [0, -0.014 * S]
    ], 12));
    const breakerBase = markNamedPart(makeMesh('pommel_breaker_base', breakerBaseGeo, matGuard));
    breakerBase.position.set(0, gripRes.pommelBottomY - 0.002 * S, 0);
    animGroup.add(breakerBase);
    breakerBaseGeo.dispose();

    const breakerTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0.004 * S], [0.014 * S, 0.004 * S], [0.009 * S, -0.010 * S], [0.003 * S, -0.022 * S], [0, -0.024 * S]
    ], 6)));
    const breakerTip = markNamedPart(makeMesh('pommel_breaker_tip', breakerTipGeo, matEdge));
    breakerTip.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(breakerTip);
    breakerTipGeo.dispose();

    const lanyardBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.020 * S, 0.024 * S, 0.005 * S, 2, 2.4));
    const lanyardBoss = makeMesh('pommel_lanyard_boss', lanyardBossGeo, matGuard);
    lanyardBoss.position.set(0, gripRes.pommelBottomY - 0.008 * S, -0.018 * S);
    animGroup.add(lanyardBoss);
    lanyardBossGeo.dispose();

    // Layer 2: Asymmetric Tactical Crossguard, Collar, Lugs, Rivets & Thumb-Ramp Jimping
    const guardY = gripRes.topY + 0.015 * S;
    const hwFront = L.guardW * 0.56;
    const hwRear = L.guardW * 0.44;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hwRear, 0.008 * S],
        [-hwRear * 0.72, -0.014 * S],
        [0, -0.016 * S],
        [hwFront * 0.68, -0.014 * S],
        [hwFront, -0.004 * S],
        [hwFront * 0.94, 0.016 * S],
        [hwFront * 0.42, 0.014 * S],
        [0, 0.022 * S],
        [-hwRear * 0.48, 0.020 * S],
        [-hwRear * 0.92, 0.024 * S]
    ], L.guardThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.024 * S, L.bladeWBase * 1.08, 0.006 * S, 2, 2.4));
    const collar = markNamedPart(makeMesh('guard_bolster_collar', collarGeo, matCoat));
    collar.position.set(0, guardY - 0.018 * S, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    const lugFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.45));
    const lugFront = makeMesh('guard_lug_front', lugFrontGeo, matCoat);
    lugFront.position.set(0, guardY + 0.004 * S, hwFront - 0.006 * S);
    animGroup.add(lugFront);
    lugFrontGeo.dispose();

    const lugRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.024 * S, 0.020 * S, 0.006 * S, 2, 2.45));
    const lugRear = makeMesh('guard_lug_rear', lugRearGeo, matCoat);
    lugRear.position.set(0, guardY + 0.014 * S, -hwRear + 0.006 * S);
    animGroup.add(lugRear);
    lugRearGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, zPos] of [-hwRear * 0.52, hwFront * 0.54].entries()) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matBolt);
            riv.position.set(sx * (L.guardThickX * 0.48), guardY + 0.002 * S, zPos);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const jimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.68, 0.007 * S, 0.007 * S, 0.002 * S, 2, 2.3));
    for (let i = 0; i < 3; i++) {
        const jimp = makeMesh(`thumb_jimp_${i}`, jimpGeo, matBolt);
        jimp.position.set(0, guardY + 0.022 * S, -hwRear * (0.38 + i * 0.16));
        animGroup.add(jimp);
    }
    jimpGeo.dispose();

    // Layer 3: Ricasso, Tactical Stencil Decal, Clip-Point Bowie Blade, Grind Bevel & Recessed Fullers
    const bladeBaseY = guardY + 0.016 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.32, 0.046 * S, L.bladeWBase * 0.96, 0.006 * S, 2, 2.45));
    const ricasso = markNamedPart(makeMesh('blade_ricasso_block', ricassoGeo, matCoat));
    ricasso.position.set(0, bladeBaseY + 0.018 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_wpn_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.coat;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bolt;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 30, w - 56, 22);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.54, w - 44);
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillStyle = pal.bolt;
        ctx2d.fillText('SPEC-OPS', w * 0.5, h * 0.78, w - 44);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('weapon_ricasso_stencil', ricasso, stencilMat, [0.036 * S, 0.034 * S], {
        face: '+x', surfaceOffset: 0.0042 * S, parent: animGroup
    });

    const halfBW = L.bladeWBase * 0.5;
    const bl = L.bladeLen;
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-halfBW * 0.96, 0],
        [halfBW * 0.78, 0],
        [halfBW * 0.66, bl * 0.09],
        [halfBW * 0.88, bl * 0.16],
        [halfBW * 0.92, bl * 0.56],
        [halfBW * 0.62, bl * 0.78],
        [-halfBW * 0.04, bl * 0.96],
        [-halfBW * 0.22, bl * 0.95],
        [-halfBW * 0.44, bl * 0.74],
        [-halfBW * 0.96, bl * 0.66]
    ], L.bladeThickX, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const bladeSpine = markNamedPart(makeMesh('blade_spine_core', spineGeo, matCoat));
    bladeSpine.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeSpine);
    spineGeo.dispose();

    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, bl * 0.10],
        [halfBW * 0.98, bl * 0.14],
        [halfBW * 1.12, bl * 0.55],
        [halfBW * 0.80, bl * 0.80],
        [0.002 * S, bl],
        [-halfBW * 0.24, bl * 0.94],
        [-halfBW * 0.42, bl * 0.73],
        [-halfBW * 0.12, bl * 0.64]
    ], L.bladeThickX * 0.58, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.18);
    const bladeEdge = markNamedPart(makeMesh('blade_cutting_bevel', edgeGeo, matEdge));
    bladeEdge.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeEdge);
    edgeGeo.dispose();

    const fullerH = bl * 0.42;
    const fullerW = halfBW * 0.54;
    const fullerDepthX = 0.008 * S;
    for (const sx of [-1, 1]) {
        const upAxis = sx > 0 ? '+x' : '-x';
        const fGeo = bakeConvexEdgeHighlight(makeRecessedPanel(fullerDepthX, fullerH, fullerW, 0.004 * S, 0.0038 * S, 0.0015 * S, { upAxis }));
        const fuller = markNamedPart(makeMesh(`blade_fuller_${sx > 0 ? 'l' : 'r'}`, fGeo, matGuard));
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.002 * S), bladeBaseY + bl * 0.40, -halfBW * 0.34);
        animGroup.add(fuller);
        fGeo.dispose();
    }

    // Layer 4: Localized Tritium Night-Ops Core (core_pivot)
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.018 * S, 0.018 * S, 0.003 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`tritium_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bezel.position.set(sx * (L.guardThickX * 0.44), guardY + 0.002 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const tritiumGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0)));
    tritiumGeo.scale(2.45, 0.85, 0.85);
    corePivot.add(makeMesh('weapon_core_gem', tritiumGeo, matTritium, false));
    tritiumGeo.dispose();

    // Layer 5: Structure-Knob Sawback Serrations & Skinned Paracord Lanyard
    if (hasSawback) {
        const toothCount = 5;
        const toothPitch = (bl * 0.38) / toothCount;
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.008 * S, -toothPitch * 0.42],
            [-0.013 * S, -toothPitch * 0.08],
            [-0.011 * S, toothPitch * 0.34],
            [0.008 * S, toothPitch * 0.42]
        ], L.bladeThickX * 0.72, 0.0025 * S, { axis: 'x', cornerRadius: 0.0018 * S, bevelSegments: 2 }), 0.14);
        for (let i = 0; i < toothCount; i++) {
            const tooth = makeMesh(`blade_sawtooth_${i}`, toothGeo, matEdge);
            tooth.position.set(0, bladeBaseY + bl * 0.24 + i * toothPitch, -halfBW * 0.90);
            animGroup.add(tooth);
        }
        toothGeo.dispose();
    }

    if (hasLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 6, 12);
        ringGeo.rotateY(Math.PI * 0.5);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBolt);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, -0.028 * S);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, -0.032 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_paracord_lanyard', [
            [0, 0, 0],
            [0.006 * S, -0.048 * S, -0.014 * S],
            [0.010 * S, -0.098 * S, -0.018 * S],
            [0.004 * S, -0.132 * S, -0.010 * S]
        ], [0.007 * S, 0.008 * S, 0.0075 * S, 0.006 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBead, L.rBead * 0.92, 0.022 * S, 6)));
        const bead = makeMesh('lanyard_tactical_bead', beadGeo, matGuard);
        bead.position.set(...tassel.tipLocalPos);
        tassel.tipBone.add(bead);
        beadGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bl, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}