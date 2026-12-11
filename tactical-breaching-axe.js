// Asset: tactical_breaching_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Hero Anatomy: full-tang gunmetal spine, faceted bearded breaching blade & rear pike, bolted cheek plates, knurled grip, thermal core & skinned paracord lanyard

export const meta = {
    id: 'tactical_breaching_axe',
    name: 'Tactical Breaching Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'breaching_tool', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'tactical', 'breaching', 'scifi_trooper', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'stealth_ops', options: ['stealth_ops', 'rescue_hazard', 'arctic_breach'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.76, min: 0.58, max: 0.94, step: 0.06 },
        headWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        hasKnuckleGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stealth Ops Breacher', values: { finish: 'stealth_ops', accentColor: '', shaftLength: 0.76, headWidth: 0.36, hasKnuckleGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact CQB Tomahawk', values: { finish: 'stealth_ops', accentColor: '', shaftLength: 0.58, headWidth: 0.28, hasKnuckleGuard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Fire Breacher', values: { finish: 'rescue_hazard', accentColor: '', shaftLength: 0.94, headWidth: 0.46, hasKnuckleGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Thermal', values: { finish: 'stealth_ops', accentColor: '#00E5FF', shaftLength: 0.82, headWidth: 0.36, hasKnuckleGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Wide-Bit Axe', values: { finish: 'arctic_breach', accentColor: '#FF9E2C', shaftLength: 0.70, headWidth: 0.44, hasKnuckleGuard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_breacher_operator', 'ballistic_riot_shield', 'tactical_crowbar_halligan', 'supply_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['stealth_ops', 'rescue_hazard', 'arctic_breach'], 'stealth_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.58, 0.94, 0.76);
    const headWidth = clamp(options.headWidth, 0.28, 0.46, 0.36);
    const hasKnuckleGuard = options.hasKnuckleGuard !== undefined ? Boolean(options.hasKnuckleGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, headWidth, hasKnuckleGuard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'rescue_hazard' ? 'epic' : 'rare', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        stealth_ops: {
            head: '#434C58', blade: '#B8C4D0', core: '#2A3038', grip: '#252930',
            hardware: '#D4A24C', strap: '#4B5842', glow: '#00E5FF', code: 'BRCH-04'
        },
        rescue_hazard: {
            head: '#C93B4B', blade: '#DCE4EC', core: '#2E333B', grip: '#262A30',
            hardware: '#E5A93B', strap: '#D97724', glow: '#FF9E2C', code: 'RESQ-09'
        },
        arctic_breach: {
            head: '#CFD9E2', blade: '#DCE6F0', core: '#38424E', grip: '#2B323C',
            hardware: '#5E8AB4', strap: '#3E5368', glow: '#38D6FF', code: 'ARCT-02'
        }
    };
    const pal = PALETTES[finish] || PALETTES.stealth_ops;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.25 * S;
    const shaftLen = shaftLength * S;
    const headY = shaftLen - 0.08 * S;
    const headH = 0.21 * S;
    const headW = headWidth * S;
    const tipY = headY + headH * 0.56 + 0.042 * S;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.025 * S,
        shaftLen,
        shaftW: 0.042 * S,
        shaftD: 0.062 * S,
        offhandY: gripLen * 0.5 + shaftLen * 0.32,
        collarY: headY - headH * 0.54,
        headY,
        headW,
        headH,
        headThickX: 0.056 * S,
        bladeThickX: 0.034 * S,
        bevelThickX: 0.018 * S,
        frontReachZ: headW * 0.62,
        rearReachZ: headW * 0.46,
        rBolt: 0.010 * S,
        rRing: 0.020 * S,
        rCell: 0.024 * S,
        tipY
    });

    const matHead = makeMat('mat_axe_head', 'primary_surface', {
        color: pal.head, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.76, microKind: 'panel_lines'
    });
    const matBlade = makeMat('mat_axe_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matCore = makeMat('mat_axe_core', 'metal_hardware', {
        color: pal.core, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matHardware = makeMat('mat_axe_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matStrap = makeMat('mat_axe_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCell = makeMat('mat_axe_cell', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.stealth_ops;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_head) matByName.mat_axe_head.color.set(p.head);
        if (matByName.mat_axe_blade) matByName.mat_axe_blade.color.set(p.blade);
        if (matByName.mat_axe_core) matByName.mat_axe_core.color.set(p.core);
        if (matByName.mat_axe_hardware) matByName.mat_axe_hardware.color.set(p.hardware);
        if (matByName.mat_axe_strap) matByName.mat_axe_strap.color.set(p.strap);
        if (matByName.mat_axe_cell) {
            matByName.mat_axe_cell.color.set(g);
            setDayEmissive(matByName.mat_axe_cell, g, 0.35);
            setNightEmissive(matByName.mat_axe_cell, g, 1.55);
        }
    });

    // Layer 4: Ergonomic tactical grip centered strictly at [0, 0, 0] + pry-bar pommel
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matCore, gem: matCell }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'axe_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pryGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, 0.015 * S], [0.024 * S, 0.015 * S],
        [0.032 * S, -0.028 * S], [0.014 * S, -0.068 * S],
        [-0.020 * S, -0.056 * S], [-0.030 * S, -0.018 * S]
    ], 0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const pryPommel = markNamedPart(makeMesh('axe_pry_pommel', pryGeo, matBlade));
    pryPommel.position.set(0, gripRes.pommelBottomY - 0.004 * S, 0);
    animGroup.add(pryPommel);
    pryGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matHardware);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.016 * S, -0.022 * S);
    pommelRing.rotation.y = Math.PI * 0.5;
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.024 * S, -0.024 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('axe_paracord_lanyard', [
        [0, 0, 0], [0.008 * S, -0.055 * S, -0.014 * S], [0.012 * S, -0.125 * S, -0.022 * S]
    ], [0.010 * S, 0.013 * S, 0.009 * S], matStrap, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.45
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }
    const beadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.024 * S, 0.020 * S, 0.006 * S, 2, 2.4));
    const lanyardBead = makeMesh('axe_lanyard_bead', beadGeo, matHardware);
    lanyardBead.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1], lanyard.tipLocalPos[2]);
    lanyard.tipBone.add(lanyardBead);
    beadGeo.dispose();

    // Layer 1: Full-tang reinforced tactical shaft + ribs + choke-up offhand grip
    const shaftStartY = gripRes.topY - 0.015 * S;
    const shaftTopY = L.headY + L.headH * 0.46;
    const shaftSpanH = shaftTopY - shaftStartY;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, shaftSpanH, L.shaftD, 0.011 * S, 2, 2.5, 1.08), 0.10);
    const shaftMesh = markNamedPart(makeMesh('axe_shaft_tang', shaftGeo, matCore));
    shaftMesh.position.set(0, shaftStartY + shaftSpanH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const spineRibH = shaftSpanH * 0.72;
    const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 0.48, spineRibH, 0.016 * S, 0.004 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const rib = makeMesh(`axe_shaft_spine_${sz > 0 ? 'f' : 'b'}`, spineRibGeo, matHead);
        rib.position.set(0, shaftStartY + shaftSpanH * 0.46, sz * (L.shaftD * 0.5 + 0.002 * S));
        animGroup.add(rib);
    }
    spineRibGeo.dispose();

    const offhandH = 0.145 * S;
    const offhandGeo = makeRoundedBox(L.shaftW * 1.24, offhandH, L.shaftD * 1.22, 0.013 * S, 2, 2.5);
    const offhandGrip = markNamedPart(makeMesh('axe_offhand_grip', offhandGeo, matGrip));
    offhandGrip.position.set(0, L.offhandY, 0);
    animGroup.add(offhandGrip);
    offhandGeo.dispose();

    const clampBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.32, 0.022 * S, L.shaftD * 1.30, 0.006 * S, 2, 2.4));
    for (const sy of [-1, 1]) {
        const band = makeMesh(`axe_offhand_clamp_${sy > 0 ? 'top' : 'bot'}`, clampBandGeo, matHardware);
        band.position.set(0, L.offhandY + sy * (offhandH * 0.5 + 0.006 * S), 0);
        animGroup.add(band);
    }
    clampBandGeo.dispose();

    // Layer 3: Heavy overstrike collar & optional tactical knuckle guard
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.shaftD * 0.78, -0.044 * S], [L.shaftD * 0.88, -0.036 * S],
        [L.shaftD * 1.02, 0.038 * S], [-L.shaftD * 0.86, 0.042 * S]
    ], L.headThickX * 1.12, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const collarMesh = markNamedPart(makeMesh('axe_overstrike_collar', collarGeo, matCore));
    collarMesh.position.set(0, L.collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    if (hasKnuckleGuard) {
        const gTopY = gripRes.topY + 0.026 * S;
        const gBotY = gripRes.pommelBottomY + 0.012 * S;
        const gOutZ = L.shaftD * 0.5 + 0.072 * S;
        const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.012 * S, gTopY + 0.016 * S], [gOutZ, gTopY - 0.008 * S],
            [gOutZ + 0.012 * S, (gTopY + gBotY) * 0.5],
            [gOutZ - 0.006 * S, gBotY + 0.012 * S], [0.010 * S, gBotY - 0.014 * S],
            [0.010 * S, gBotY + 0.014 * S], [gOutZ - 0.028 * S, gBotY + 0.026 * S],
            [gOutZ - 0.014 * S, (gTopY + gBotY) * 0.5],
            [gOutZ - 0.024 * S, gTopY - 0.022 * S], [0.012 * S, gTopY - 0.012 * S]
        ], 0.030 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        const knuckleBow = markNamedPart(makeMesh('axe_knuckle_guard', bowGeo, matHead));
        animGroup.add(knuckleBow);
        bowGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.030 * S, 0.046 * S, 0.007 * S, 2, 2.4));
        const topLug = makeMesh('axe_guard_lug_top', lugGeo, matCore);
        topLug.position.set(0, gTopY, L.shaftD * 0.42);
        animGroup.add(topLug);
        const botLug = makeMesh('axe_guard_lug_bot', lugGeo, matCore);
        botLug.position.set(0, gBotY, L.rGrip * 1.15);
        animGroup.add(botLug);
        lugGeo.dispose();

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.12 * S, 0.018 * S, 0.003 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const rail = makeMesh(`axe_guard_bumper_${sx > 0 ? 'l' : 'r'}`, railGeo, matHardware);
            rail.position.set(sx * 0.014 * S, (gTopY + gBotY) * 0.5, gOutZ + 0.008 * S);
            animGroup.add(rail);
        }
        railGeo.dispose();
    }

    // Layer 2: Central forged head hub, bearded breaching blade (+Z), and rear breaching pike (-Z)
    const headCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.rearReachZ * 0.44, -L.headH * 0.44],
        [L.frontReachZ * 0.46, -L.headH * 0.48],
        [L.frontReachZ * 0.54, L.headH * 0.46],
        [-L.rearReachZ * 0.46, L.headH * 0.48]
    ], L.headThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const headCore = markNamedPart(makeMesh('axe_head_core', headCoreGeo, matHead));
    headCore.position.set(0, L.headY, 0);
    animGroup.add(headCore);
    headCoreGeo.dispose();

    const bladeMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.frontReachZ * 0.18, -L.headH * 0.40],
        [L.frontReachZ * 0.72, -L.headH * 0.78],
        [L.frontReachZ * 0.94, -L.headH * 0.50],
        [L.frontReachZ * 1.00, 0.02 * S],
        [L.frontReachZ * 0.90, L.headH * 0.58],
        [L.frontReachZ * 0.24, L.headH * 0.44]
    ], L.bladeThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
    const bladeMain = markNamedPart(makeMesh('axe_breach_blade', bladeMainGeo, matHead));
    bladeMain.position.set(0, L.headY, 0);
    animGroup.add(bladeMain);
    bladeMainGeo.dispose();

    const bladeEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.frontReachZ * 0.68, -L.headH * 0.75],
        [L.frontReachZ * 0.80, -L.headH * 0.84],
        [L.frontReachZ * 1.02, -L.headH * 0.52],
        [L.frontReachZ * 1.08, 0.02 * S],
        [L.frontReachZ * 0.98, L.headH * 0.62],
        [L.frontReachZ * 0.84, L.headH * 0.56],
        [L.frontReachZ * 0.88, 0.02 * S]
    ], L.bevelThickX, 0.005 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.18);
    const bladeEdge = markNamedPart(makeMesh('axe_blade_cutting_edge', bladeEdgeGeo, matBlade));
    bladeEdge.position.set(0, L.headY, 0);
    animGroup.add(bladeEdge);
    bladeEdgeGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.rearReachZ * 0.26, -L.headH * 0.28],
        [-L.rearReachZ * 0.78, -L.headH * 0.24],
        [-L.rearReachZ * 1.08, -L.headH * 0.08],
        [-L.rearReachZ * 1.02, L.headH * 0.16],
        [-L.rearReachZ * 0.66, L.headH * 0.34],
        [-L.rearReachZ * 0.26, L.headH * 0.34]
    ], L.bladeThickX * 0.94, 0.007 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.16);
    const rearSpike = markNamedPart(makeMesh('axe_rear_breach_pike', spikeGeo, matBlade));
    rearSpike.position.set(0, L.headY, 0);
    animGroup.add(rearSpike);
    spikeGeo.dispose();

    const rearCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.14, L.headH * 0.68, 0.034 * S, 0.008 * S, 2, 2.4));
    const rearCollar = makeMesh('axe_rear_pike_collar', rearCollarGeo, matCore);
    rearCollar.position.set(0, L.headY + 0.004 * S, -L.rearReachZ * 0.44);
    animGroup.add(rearCollar);
    rearCollarGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.rearReachZ * 0.42, 0], [L.frontReachZ * 0.46, 0],
        [L.frontReachZ * 0.28, 0.044 * S], [-L.rearReachZ * 0.22, 0.040 * S]
    ], L.headThickX * 0.86, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const crownCap = markNamedPart(makeMesh('axe_crown_cap', crownGeo, matCore));
    crownCap.position.set(0, L.headY + L.headH * 0.44, 0);
    animGroup.add(crownCap);
    crownGeo.dispose();

    // Recessed side wrench/weight-relief bays + bolted cheek plates (zero coplanar Z-fighting)
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.headH * 0.72, L.shaftD * 1.72, 0.005 * S, 2, 2.4));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.010 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);

    const cheekPlates = {};
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`axe_cheek_plate_${tag}`, cheekGeo, matCore));
        cheek.position.set(sx * (L.headThickX * 0.5 + 0.005 * S), L.headY - 0.008 * S, 0);
        animGroup.add(cheek);
        cheekPlates[tag] = cheek;

        const recessGeo = makeRecessedPanel(0.014 * S, 0.064 * S, 0.068 * S, 0.011 * S, 0.006 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const recess = makeMesh(`axe_blade_relief_${tag}`, recessGeo, matCore);
        recess.position.set(sx * (L.bladeThickX * 0.5 + 0.005 * S), L.headY + 0.006 * S, L.frontReachZ * 0.56);
        animGroup.add(recess);
        recessGeo.dispose();

        for (const [bi, by, bz] of [[1, L.headY + L.headH * 0.24, 0.032 * S], [2, L.headY - L.headH * 0.28, -0.030 * S], [3, L.collarY, 0.022 * S]]) {
            const bolt = makeMesh(`axe_hex_bolt_${tag}_${bi}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.headThickX * 0.5 + (bi === 3 ? 0.008 * S : 0.013 * S)), by, bz);
            animGroup.add(bolt);
        }
    }
    cheekGeo.dispose();
    boltGeo.dispose();

    // Layer 5: 256px tactical stencil decal on unobstructed cheek plates + thermal core_pivot
    const stencilMat = makeCanvasDecal('mat_axe_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.hardware;
        for (let i = 0; i < 4; i++) {
            const bx = 26 + i * 54;
            ctx2d.beginPath();
            ctx2d.moveTo(bx, 28);
            ctx2d.lineTo(bx + 26, 28);
            ctx2d.lineTo(bx + 12, 66);
            ctx2d.lineTo(bx - 14, 66);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.code, w * 0.5, h * 0.58, w - 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, h * 0.78, w - 72, 14);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.24 });

    mountSurfaceDecal('axe_stencil_decal_l', cheekPlates.l, stencilMat, [0.068 * S, 0.068 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('axe_stencil_decal_r', cheekPlates.r, stencilMat, [0.068 * S, 0.068 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + L.headH * 0.48, L.frontReachZ * 0.08], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: roleProfile.enableEnergyCore ? 14 : 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cellGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCell, 0)));
    corePivot.add(makeMesh('axe_thermal_cell', cellGeo, matCell, false));
    cellGeo.dispose();

    const cellFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.62, 0.022 * S, 0.060 * S, 0.005 * S, 2, 2.4));
    const cellFrame = makeMesh('axe_cell_cradle', cellFrameGeo, matHardware);
    cellFrame.position.set(0, L.headY + L.headH * 0.45, L.frontReachZ * 0.08);
    animGroup.add(cellFrame);
    cellFrameGeo.dispose();

    // Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_axe_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_axe_head',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headY, (L.frontReachZ - L.rearReachZ) * 0.18],
        halfExtents: [L.headThickX * 0.72, L.headH * 0.68, L.headW * 0.56],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}