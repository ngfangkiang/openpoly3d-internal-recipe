// Asset: bayonet_combat_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +Z edge, X thickness)

export const meta = {
    id: 'bayonet_combat_knife',
    name: 'Bayonet Combat Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'bayonet_mount', 'tactical_utility'],
    sceneTags: ['weapon', 'knife', 'bayonet', 'combat', 'tactical', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'parkerized', options: ['parkerized', 'desert_tan', 'arctic_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.135, min: 0.105, max: 0.165, step: 0.015 },
        tacticalKit: { type: 'select', group: 'structure', default: 'full_bayonet', options: ['utility_knife', 'sawback_only', 'full_bayonet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'M9 Tactical Bayonet', values: { finish: 'parkerized', accentColor: '', bladeLength: 0.30, guardWidth: 0.135, tacticalKit: 'full_bayonet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Utility Knife', values: { finish: 'desert_tan', accentColor: '', bladeLength: 0.24, guardWidth: 0.105, tacticalKit: 'utility_knife', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Trench Bayonet', values: { finish: 'arctic_steel', accentColor: '', bladeLength: 0.38, guardWidth: 0.165, tacticalKit: 'full_bayonet', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Tritium', values: { finish: 'parkerized', accentColor: '#00E5FF', bladeLength: 0.32, guardWidth: 0.135, tacticalKit: 'sawback_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Sawback', values: { finish: 'desert_tan', accentColor: '#FF9E2C', bladeLength: 0.28, guardWidth: 0.150, tacticalKit: 'sawback_only', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_combat_rifle', 'military_ammo_crate', 'tactical_kevlar_helmet', 'field_canteen_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['parkerized', 'desert_tan', 'arctic_steel'], 'parkerized');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.24, 0.38, 0.30);
    const guardWidth = clamp(options.guardWidth, 0.105, 0.165, 0.135);
    const tacticalKit = pick(options.tacticalKit, ['utility_knife', 'sawback_only', 'full_bayonet'], 'full_bayonet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, guardWidth, tacticalKit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        parkerized: {
            blade: '#4A535E', edge: '#C4D0DC', guard: '#2F353D',
            grip: '#3C4637', cord: '#4E5D46', brass: '#C89B4B', glow: '#39FF88'
        },
        desert_tan: {
            blade: '#6B6559', edge: '#D4CFC2', guard: '#48433A',
            grip: '#9C835E', cord: '#7A6242', brass: '#D4A24C', glow: '#FF9E2C'
        },
        arctic_steel: {
            blade: '#9AA7B5', edge: '#DCE6F0', guard: '#3B4450',
            grip: '#49525E', cord: '#2F6FD6', brass: '#B8C4D0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.parkerized;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSawback = tacticalKit === 'sawback_only' || tacticalKit === 'full_bayonet';
    const hasBayonetKit = tacticalKit === 'full_bayonet';

    const L = strictLayout({
        S,
        gripLen: 0.155 * S,
        rGrip: 0.022 * S,
        guardW: guardWidth * S,
        guardH: 0.032 * S,
        guardThickX: 0.046 * S,
        rMuzzleRing: 0.024 * S,
        rMuzzleTube: 0.0075 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.068 * S,
        bladeWBelly: 0.078 * S,
        bladeThickX: 0.024 * S,
        ricassoH: 0.044 * S,
        hasSawback,
        hasBayonetKit
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_wpn_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matCord = makeMat('mat_wpn_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTritium = makeMat('mat_wpn_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.parkerized;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_edge) matByName.mat_wpn_edge.color.set(p.edge);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_cord) matByName.mat_wpn_cord.color.set(p.cord);
        if (matByName.mat_wpn_tritium) {
            matByName.mat_wpn_tritium.color.set(g);
            setDayEmissive(matByName.mat_wpn_tritium, g, 0.35);
            setNightEmissive(matByName.mat_wpn_tritium, g, 1.55);
        }
    });

    // 1. Ergonomic Tactical Grip (centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matTritium }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'bayonet_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Tactical ribbed grip rings for silhouette articulation
    const ribGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rGrip * 1.16, -0.008 * S], [L.rGrip * 1.24, 0],
        [L.rGrip * 1.16, 0.008 * S], [0, 0.008 * S]
    ], 16, [0.92, 1.0, 1.22]);
    for (let i = 0; i < 3; i++) {
        const ry = (-0.036 + i * 0.036) * S;
        const rib = makeMesh(`grip_tactical_rib_${i}`, ribGeo, matGrip);
        rib.position.set(0, ry, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.020 * S, L.rGrip * 2.55, 0.006 * S, 2, 2.45));
    const bolsterTop = makeMesh('grip_bolster_top', bolsterGeo, matGuard);
    bolsterTop.position.set(0, gripRes.topY - 0.004 * S, 0);
    animGroup.add(bolsterTop);
    const bolsterBot = makeMesh('grip_bolster_bot', bolsterGeo, matGuard);
    bolsterBot.position.set(0, gripRes.pommelBottomY + 0.024 * S, 0);
    animGroup.add(bolsterBot);
    bolsterGeo.dispose();

    // 2. Bayonet Rifle-Lug Pommel & Spring-Catch Release Assembly
    const pommelY = gripRes.pommelBottomY - 0.014 * S;
    const pommelLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.92, 0.042 * S, 0.062 * S, 0.009 * S, 2, 2.5));
    const pommelLug = markNamedPart(makeMesh('bayonet_pommel_lug', pommelLugGeo, matGuard));
    pommelLug.position.set(0, pommelY, -0.004 * S);
    animGroup.add(pommelLug);
    pommelLugGeo.dispose();

    const mortiseGeo = makeRecessedPanel(L.guardThickX * 0.56, 0.026 * S, 0.018 * S, 0.005 * S, 0.007 * S, 0.003 * S, { face: '-z' });
    const mortise = makeMesh('pommel_lug_mortise', mortiseGeo, matBlade);
    mortise.position.set(0, pommelY, -0.031 * S);
    animGroup.add(mortise);
    mortiseGeo.dispose();

    const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.024 * S, 0.026 * S, 0.004 * S, 2, 2.4));
    const btnGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0.006 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const catchPlate = makeMesh(`pommel_catch_${tag}`, catchGeo, matBlade);
        catchPlate.position.set(sx * (L.guardThickX * 0.45), pommelY + 0.002 * S, -0.006 * S);
        animGroup.add(catchPlate);

        const releaseBtn = makeMesh(`pommel_release_btn_${tag}`, btnGeo, matBrass);
        releaseBtn.position.set(sx * (L.guardThickX * 0.48), pommelY + 0.002 * S, -0.006 * S);
        releaseBtn.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(releaseBtn);
    }
    catchGeo.dispose();
    btnGeo.dispose();

    const tangNutGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.011 * S, 0.012 * S], [0, 0.012 * S]
    ], 6);
    const tangNut = makeMesh('pommel_tang_nut', tangNutGeo, matEdge);
    tangNut.position.set(0, pommelY - 0.024 * S, 0.002 * S);
    tangNut.rotation.x = Math.PI;
    animGroup.add(tangNut);
    tangNutGeo.dispose();

    // 3. Sculpted Bayonet Crossguard & Barrel Muzzle Ring
    const guardY = gripRes.topY + 0.016 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.92, -0.010 * S],
        [-hw * 0.42, -0.016 * S],
        [hw * 0.45, -0.018 * S],
        [hw, -0.030 * S],
        [hw * 0.96, 0.010 * S],
        [hw * 0.48, 0.018 * S],
        [-hw * 0.46, 0.018 * S],
        [-hw * 0.96, 0.014 * S]
    ], L.guardThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('bayonet_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const fingerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.82, 0.028 * S, 0.024 * S, 0.007 * S, 2, 2.5));
    const fingerCap = makeMesh('guard_finger_hook', fingerCapGeo, matBlade);
    fingerCap.position.set(0, guardY - 0.014 * S, hw - 0.006 * S);
    animGroup.add(fingerCap);
    fingerCapGeo.dispose();

    // Bayonet barrel-mount muzzle ring on -Z spine side (embeds into crossguard)
    const muzzleRingZ = -(hw + L.rMuzzleRing * 0.68);
    const muzzleRingGeo = new THREE.TorusGeometry(L.rMuzzleRing, L.rMuzzleTube, 10, 20);
    const muzzleRing = markNamedPart(makeMesh('bayonet_muzzle_ring', muzzleRingGeo, matGuard));
    muzzleRing.position.set(0, guardY + 0.004 * S, muzzleRingZ);
    muzzleRing.rotation.x = Math.PI * 0.5;
    animGroup.add(muzzleRing);
    muzzleRingGeo.dispose();

    const muzzleBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.022 * S, 0.026 * S, 0.005 * S, 2, 2.4));
    const muzzleBridge = makeMesh('guard_muzzle_bridge', muzzleBridgeGeo, matGuard);
    muzzleBridge.position.set(0, guardY + 0.004 * S, -(hw - 0.004 * S));
    animGroup.add(muzzleBridge);
    muzzleBridgeGeo.dispose();

    if (L.hasBayonetKit) {
        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.026 * S, 0.028 * S, 0.003 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const gusset = makeMesh(`muzzle_ring_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matBlade);
            gusset.position.set(sx * (L.guardThickX * 0.34), guardY + 0.006 * S, -(hw + 0.004 * S));
            animGroup.add(gusset);
        }
        gussetGeo.dispose();
    }

    // Domed crossguard rivets + localized tritium night-sight vial
    const rRivet = 0.0065 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.guardThickX * 0.48), guardY, 0.024 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const tritiumBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.54, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4));
    const tritiumBezel = makeMesh('guard_tritium_bezel', tritiumBezelGeo, matBlade);
    tritiumBezel.position.set(0, guardY + 0.015 * S, hw * 0.56);
    animGroup.add(tritiumBezel);
    tritiumBezelGeo.dispose();

    const tritiumGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    const tritiumVial = makeMesh('guard_tritium_vial', tritiumGeo, matTritium, false);
    tritiumVial.position.set(0, guardY + 0.020 * S, hw * 0.56);
    animGroup.add(tritiumVial);
    tritiumGeo.dispose();

    // 4. Ricasso Collar, Tang Bolts & Tactical Stencil Decal
    const ricassoY = guardY + 0.026 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.48, L.ricassoH, L.bladeWBase * 1.06, 0.006 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('bayonet_ricasso', ricassoGeo, matGuard));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, 0], [0.0065 * S, 0], [0.0065 * S, 0.005 * S], [0.004 * S, 0.007 * S], [0, 0.007 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`ricasso_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matEdge);
        bolt.position.set(sx * (L.bladeThickX * 0.72), ricassoY - 0.004 * S, -L.bladeWBase * 0.24);
        bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_wpn_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.guard;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.edge;
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M9-K', w * 0.5, h * 0.36, w - 40);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('OPS-04', w * 0.5, h * 0.70, w - 40);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24 });
    mountSurfaceDecal('bayonet_ricasso_stencil', ricasso, stencilMat, [0.044 * S, 0.032 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Clip-Point Combat Blade, Honed Edge Grind, Fullers & Sawback
    const bladeBaseY = ricassoY + L.ricassoH * 0.36;
    const bLen = L.bladeLen;
    const wb = L.bladeWBase;
    const wm = L.bladeWBelly;

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-wb * 0.46, 0],
        [wb * 0.46, 0],
        [wb * 0.44, bLen * 0.09],
        [wm * 0.52, bLen * 0.16],
        [wm * 0.54, bLen * 0.58],
        [wm * 0.36, bLen * 0.82],
        [wb * 0.04, bLen],
        [-wb * 0.18, bLen * 0.86],
        [-wb * 0.46, bLen * 0.68],
        [-wb * 0.48, bLen * 0.20]
    ], L.bladeThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('bayonet_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Honed bright steel cutting edge protruding cleanly along +Z with narrower X thickness
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [wb * 0.24, bLen * 0.11],
        [wm * 0.58, bLen * 0.18],
        [wm * 0.60, bLen * 0.58],
        [wm * 0.41, bLen * 0.83],
        [wb * 0.06, bLen * 1.008],
        [-wb * 0.06, bLen * 0.90],
        [wm * 0.28, bLen * 0.56],
        [wm * 0.24, bLen * 0.18]
    ], L.bladeThickX * 0.42, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.18);
    const edgeMesh = markNamedPart(makeMesh('bayonet_cutting_edge', edgeGeo, matEdge));
    edgeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    // Chunky spine reinforcement bar along -Z back
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.12, bLen * 0.64, 0.014 * S, 0.004 * S, 2, 2.45));
    const spineMesh = makeMesh('bayonet_spine_ridge', spineGeo, matGuard);
    spineMesh.position.set(0, bladeBaseY + bLen * 0.34, -wb * 0.44);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Recessed fuller grooves on +X and -X flats (stepped cleanly proud of blade flat for zero coplanar Z-fighting)
    const fullerH = bLen * 0.46;
    const fullerW = wb * 0.26;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fullerGeo = makeRecessedPanel(0.008 * S, fullerH, fullerW, 0.004 * S, 0.0045 * S, 0.002 * S, {
            face: sx > 0 ? '+x' : '-x'
        });
        const fuller = makeMesh(`bayonet_fuller_${tag}`, fullerGeo, matGuard);
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.0025 * S), bladeBaseY + bLen * 0.35, -wb * 0.08);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    // Optional Sawback Serrations & M9 Wire-Cutter Lug
    if (L.hasSawback) {
        const toothCount = 6;
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.011 * S, -0.008 * S], [0.008 * S, -0.008 * S],
            [0.008 * S, 0.009 * S], [-0.012 * S, 0.004 * S]
        ], L.bladeThickX * 0.72, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
        const sawStartY = bladeBaseY + bLen * 0.16;
        const sawSpanY = bLen * 0.44;
        for (let i = 0; i < toothCount; i++) {
            const ty = sawStartY + (i / (toothCount - 1)) * sawSpanY;
            const tooth = makeMesh(`bayonet_sawtooth_${i}`, toothGeo, matEdge);
            tooth.position.set(0, ty, -wb * 0.50);
            animGroup.add(tooth);
        }
        toothGeo.dispose();

        const cutterBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.038 * S, 0.022 * S, 0.004 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const boss = makeMesh(`wire_cutter_boss_${sx > 0 ? 'l' : 'r'}`, cutterBossGeo, matGuard);
            boss.position.set(sx * (L.bladeThickX * 0.5 + 0.002 * S), bladeBaseY + bLen * 0.64, wb * 0.04);
            animGroup.add(boss);
        }
        cutterBossGeo.dispose();

        const studGeo = makeLatheProfile([
            [0, -0.018 * S], [0.007 * S, -0.018 * S], [0.007 * S, 0.018 * S], [0, 0.018 * S]
        ], 10);
        const wireStud = makeMesh('wire_cutter_stud', studGeo, matBrass);
        wireStud.position.set(0, bladeBaseY + bLen * 0.64, wb * 0.04);
        wireStud.rotation.z = Math.PI * 0.5;
        animGroup.add(wireStud);
        studGeo.dispose();
    }

    // Optional Skinned Paracord Lanyard (<= 0.14 m hang, parented under tassel_pivot)
    if (L.hasBayonetKit) {
        const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
        const lanyardRing = makeMesh('bayonet_lanyard_ring', ringGeo, matGuard);
        lanyardRing.position.set(0, pommelY - 0.024 * S, -0.018 * S);
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelY - 0.032 * S, -0.018 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('bayonet_paracord_lanyard', [
            [0, 0, 0], [0.006 * S, -0.055 * S, -0.012 * S], [0.010 * S, -0.115 * S, -0.018 * S]
        ], [0.009 * S, 0.011 * S, 0.007 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of lanyard.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }

        const beadGeo = makeLatheProfile([
            [0, -0.011 * S], [0.012 * S, -0.009 * S], [0.014 * S, 0],
            [0.012 * S, 0.009 * S], [0, 0.011 * S]
        ], 12);
        const cordBead = makeMesh('lanyard_tactical_bead', beadGeo, matBrass);
        cordBead.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1], lanyard.tipLocalPos[2]);
        lanyard.tipBone.add(cordBead);
        beadGeo.dispose();
    }

    // 6. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bLen * 1.008, wb * 0.05], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail']
    });
    addAutoCollider(animGroup, {
        name: 'col_bayonet_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}