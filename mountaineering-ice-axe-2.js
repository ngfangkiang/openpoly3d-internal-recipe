// Asset: mountaineering_ice_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Alpine Ice Axe: Knurled Grip + Spike, Curved Shaft, Forged Head, Serrated Pick/Adze-Hammer, Rescue Beacon & Skinned Leash

export const meta = {
    id: 'mountaineering_ice_axe',
    name: 'Alpine Mountaineering Ice Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'climbing_tool', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'tool', 'ice_axe', 'mountaineering', 'alpine', 'climbing', 'arctic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_orange', options: ['alpine_orange', 'glacier_cobalt', 'summit_slate'] },
        shaftLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.88, step: 0.08 },
        pickSpan: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.34, step: 0.03 },
        rearTool: { type: 'select', group: 'structure', default: 'adze', options: ['adze', 'hammer'] },
        hasWristLeash: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Summit Classic Adze', values: { colorway: 'alpine_orange', shaftLength: 0.72, pickSpan: 0.28, rearTool: 'adze', hasWristLeash: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Technical Ice Tool', values: { colorway: 'glacier_cobalt', shaftLength: 0.56, pickSpan: 0.24, rearTool: 'hammer', hasWristLeash: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Expedition Glacier Axe', values: { colorway: 'alpine_orange', shaftLength: 0.88, pickSpan: 0.34, rearTool: 'adze', hasWristLeash: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Rescue Beacon', values: { colorway: 'glacier_cobalt', shaftLength: 0.72, pickSpan: 0.30, rearTool: 'adze', hasWristLeash: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Alpine Piton Hammer', values: { colorway: 'summit_slate', shaftLength: 0.64, pickSpan: 0.32, rearTool: 'hammer', hasWristLeash: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alpine_climbing_crampons', 'expedition_carabiner_kit', 'glacier_climbing_backpack', 'mountain_rescue_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_orange', 'glacier_cobalt', 'summit_slate'], 'alpine_orange');
    const shaftLength = clamp(options.shaftLength, 0.56, 0.88, 0.72);
    const pickSpan = clamp(options.pickSpan, 0.22, 0.34, 0.28);
    const rearTool = pick(options.rearTool, ['adze', 'hammer'], 'adze');
    const hasWristLeash = options.hasWristLeash !== undefined ? Boolean(options.hasWristLeash) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, shaftLength, pickSpan, rearTool, hasWristLeash, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        alpine_orange: { shaft: '#E85D2A', steel: '#C8D3DE', iron: '#343B45', grip: '#242830', brass: '#D4A24C', leash: '#C93B4B', glow: '#00E5FF' },
        glacier_cobalt: { shaft: '#2F6FD6', steel: '#D0DCE8', iron: '#2C3440', grip: '#1F242C', brass: '#E2B456', leash: '#E85D2A', glow: '#00E5FF' },
        summit_slate: { shaft: '#525E6E', steel: '#BFCAD6', iron: '#2A2F38', grip: '#1E2228', brass: '#D4A24C', leash: '#3B8C5A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_orange;

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.026 * S,
        shaftLen: shaftLength * S,
        shaftCurveZ: 0.042 * S,
        rShaft: 0.022 * S,
        headY: (shaftLength - 0.11) * S,
        headZ: 0.042 * S,
        headThickX: 0.056 * S,
        pickLen: pickSpan * S,
        pickThickX: 0.028 * S,
        rearLen: (rearTool === 'adze' ? 0.145 : 0.105) * S,
        spikeLen: 0.115 * S,
        rBolt: 0.0095 * S,
        chokeY: (shaftLength - 0.25) * S,
        pickTipY: (shaftLength - 0.11) * S - 0.056 * S,
        pickTipZ: 0.042 * S + pickSpan * S
    });

    const matShaft = makeMat('mat_axe_shaft', 'primary_surface', {
        color: pal.shaft, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.64, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_axe_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matIron = makeMat('mat_axe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_axe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matLeash = makeMat('mat_axe_leash', 'cloth_accent', {
        color: pal.leash, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBeacon = makeMat('mat_axe_beacon', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_orange;
        if (matByName.mat_axe_shaft) matByName.mat_axe_shaft.color.set(p.shaft);
        if (matByName.mat_axe_steel) matByName.mat_axe_steel.color.set(p.steel);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.iron);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_leash) matByName.mat_axe_leash.color.set(p.leash);
        if (matByName.mat_axe_beacon) {
            matByName.mat_axe_beacon.color.set(p.glow);
            setDayEmissive(matByName.mat_axe_beacon, p.glow, 0.30);
            setNightEmissive(matByName.mat_axe_beacon, p.glow, 1.45);
        }
    });

    // 1. Ergonomic Grip, Lower Finger Rest & Ice-Anchoring Spike
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matIron, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'axe_grip_assembly'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const fingerRestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.020 * S, -0.016 * S], [0.056 * S, -0.020 * S], [0.070 * S, -0.002 * S],
        [0.052 * S, 0.014 * S], [0.014 * S, 0.018 * S], [-0.020 * S, 0.014 * S]
    ], 0.044 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const fingerRest = markNamedPart(makeMesh('axe_finger_rest', fingerRestGeo, matIron));
    fingerRest.position.set(0, gripRes.pommelBottomY + 0.022 * S, 0.014 * S);
    animGroup.add(fingerRest);
    fingerRestGeo.dispose();

    const spikeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.058 * S, 0.009 * S, 2, 2.4));
    const spikeCollar = markNamedPart(makeMesh('axe_spike_collar', spikeCollarGeo, matIron));
    spikeCollar.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(spikeCollar);
    spikeCollarGeo.dispose();

    const spikeTopY = gripRes.pommelBottomY - 0.016 * S;
    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.023 * S, 0], [0.025 * S, -0.018 * S],
        [0.018 * S, -0.045 * S], [0.011 * S, -0.088 * S], [0.004 * S, -L.spikeLen + 0.005 * S], [0, -L.spikeLen]
    ], 10, [0.92, 1.0, 1.12]), 0.14);
    const spikeMesh = markNamedPart(makeMesh('axe_bottom_spike', spikeGeo, matSteel));
    spikeMesh.position.set(0, spikeTopY, 0);
    animGroup.add(spikeMesh);
    spikeGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(0.017 * S, 0.0055 * S, 6, 12);
    const spikeEyelet = makeMesh('axe_spike_eyelet', eyeletGeo, matBrass);
    spikeEyelet.position.set(0, spikeTopY - 0.026 * S, -0.022 * S);
    spikeEyelet.rotation.y = Math.PI * 0.5;
    animGroup.add(spikeEyelet);
    eyeletGeo.dispose();

    // 2. Curved Anodized Alloy Shaft, Sleeve, Decals & Upper Choke Grip
    const shaftStartY = gripRes.topY - 0.018 * S;
    const shaftPts = [
        [0, shaftStartY, 0],
        [0, shaftStartY + (L.headY - shaftStartY) * 0.30, 0.004 * S],
        [0, shaftStartY + (L.headY - shaftStartY) * 0.62, L.shaftCurveZ * 0.55],
        [0, shaftStartY + (L.headY - shaftStartY) * 0.86, L.shaftCurveZ * 0.94],
        [0, L.headY + 0.014 * S, L.headZ]
    ];
    const shaftGeo = bakeConvexEdgeHighlight(makeTaperedTube(shaftPts, [
        L.rShaft * 1.06, L.rShaft * 1.02, L.rShaft * 1.0, L.rShaft * 1.05, L.rShaft * 1.12
    ], 16, 10, { profile: 'rect', aspect: 1.32, squareness: 0.65, normalHint: [0, 0, 1], capEnds: true }), 0.10);
    const shaftMesh = markNamedPart(makeMesh('axe_shaft_main', shaftGeo, matShaft));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.034 * S, 0.066 * S, 0.008 * S, 2, 2.4));
    const lowerCollar = makeMesh('axe_lower_collar', lowerCollarGeo, matIron);
    lowerCollar.position.set(0, gripRes.topY + 0.006 * S, 0.001 * S);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const sleeveY = shaftStartY + (L.headY - shaftStartY) * 0.36;
    const sleeveZ = L.shaftCurveZ * 0.18;
    const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.118 * S, 0.068 * S, 0.010 * S, 2, 2.45));
    const sleeveMesh = markNamedPart(makeMesh('axe_mid_sleeve', sleeveGeo, matIron));
    sleeveMesh.position.set(0, sleeveY, sleeveZ);
    sleeveMesh.rotation.x = 0.06;
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const decalMat = makeCanvasDecal('mat_axe_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.shaft;
        ctx2d.fillRect(10, 10, w - 20, 22);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ALPINE', w * 0.5, h * 0.44, w - 36);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('UIAA · T', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.24 });
    mountSurfaceDecal('axe_sleeve_decal_l', sleeveMesh, decalMat, [0.048 * S, 0.088 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('axe_sleeve_decal_r', sleeveMesh, decalMat, [0.048 * S, 0.088 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const midTriggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, -0.014 * S], [0.048 * S, -0.012 * S], [0.058 * S, 0.006 * S],
        [0.036 * S, 0.022 * S], [-0.016 * S, 0.016 * S]
    ], 0.040 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const midTrigger = makeMesh('axe_mid_trigger', midTriggerGeo, matBrass);
    midTrigger.position.set(0, sleeveY - 0.036 * S, sleeveZ + 0.026 * S);
    animGroup.add(midTrigger);
    midTriggerGeo.dispose();

    const chokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.068 * S, 0.011 * S, 2, 2.4));
    const chokeGrip = markNamedPart(makeMesh('axe_upper_choke_grip', chokeGeo, matGrip));
    chokeGrip.position.set(0, L.chokeY, L.shaftCurveZ * 0.74);
    chokeGrip.rotation.x = 0.08;
    animGroup.add(chokeGrip);
    chokeGeo.dispose();

    // 3. Forged Head Block, Crown Cap & Rivets
    const headCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.06, 0.044 * S, 0.076 * S, 0.010 * S, 2, 2.45));
    const headCollar = makeMesh('axe_head_collar', headCollarGeo, matIron);
    headCollar.position.set(0, L.headY - 0.026 * S, L.headZ);
    animGroup.add(headCollar);
    headCollarGeo.dispose();

    const headCrownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.062 * S, -0.026 * S], [0.064 * S, -0.028 * S], [0.074 * S, 0.008 * S],
        [0.054 * S, 0.042 * S], [0.0, 0.050 * S], [-0.054 * S, 0.040 * S], [-0.070 * S, 0.006 * S]
    ], L.headThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.15);
    const headCrown = markNamedPart(makeMesh('axe_head_crown', headCrownGeo, matIron));
    headCrown.position.set(0, L.headY + 0.010 * S, L.headZ);
    animGroup.add(headCrown);
    headCrownGeo.dispose();

    const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.72, 0.022 * S, 0.096 * S, 0.007 * S, 2, 2.4));
    const crownCap = makeMesh('axe_head_spine_cap', crownCapGeo, matShaft);
    crownCap.position.set(0, L.headY + 0.054 * S, L.headZ);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    const boltOffsets = [
        [0.032 * S, 0.022 * S], [-0.032 * S, 0.022 * S],
        [0.030 * S, -0.012 * S], [-0.030 * S, -0.012 * S]
    ];
    for (const sx of [-1, 1]) {
        for (const [idx, [bz, by]] of boltOffsets.entries()) {
            const bolt = makeMesh(`axe_head_bolt_${sx > 0 ? 'l' : 'r'}_${idx}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.headThickX * 0.51), L.headY + by, L.headZ + bz);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 4. Curved Serrated Ice Pick (+Z) & Cheek Reinforcements
    const pL = L.pickLen;
    const pickPts = [
        [0.018 * S, 0.038 * S],
        [pL * 0.34, 0.036 * S],
        [pL * 0.64, 0.020 * S],
        [pL * 0.88, -0.010 * S],
        [pL, -0.044 * S],
        [pL * 0.96, -0.062 * S],
        [pL * 0.82, -0.044 * S],
        [pL * 0.78, -0.056 * S],
        [pL * 0.65, -0.036 * S],
        [pL * 0.60, -0.048 * S],
        [pL * 0.47, -0.028 * S],
        [pL * 0.42, -0.040 * S],
        [pL * 0.28, -0.022 * S],
        [0.018 * S, -0.022 * S]
    ];
    const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pickPts, L.pickThickX, 0.006 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    }), 0.16);
    const pickMesh = markNamedPart(makeMesh('axe_pick_blade', pickGeo, matSteel));
    pickMesh.position.set(0, L.headY + 0.008 * S, L.headZ);
    animGroup.add(pickMesh);
    pickGeo.dispose();

    const pickSpinePts = [
        [0, L.headY + 0.044 * S, L.headZ + 0.030 * S],
        [0, L.headY + 0.040 * S, L.headZ + pL * 0.38],
        [0, L.headY + 0.024 * S, L.headZ + pL * 0.68],
        [0, L.headY - 0.002 * S, L.headZ + pL * 0.88]
    ];
    const pickSpineGeo = bakeConvexEdgeHighlight(makeTaperedTube(pickSpinePts, [
        0.013 * S, 0.012 * S, 0.010 * S, 0.007 * S
    ], 10, 6, { profile: 'rect', aspect: 0.85, normalHint: [0, 1, 0], capEnds: true }), 0.14);
    const pickSpine = makeMesh('axe_pick_spine_rib', pickSpineGeo, matIron);
    animGroup.add(pickSpine);
    pickSpineGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.042 * S, 0.082 * S, 0.004 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`axe_pick_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matShaft);
        cheek.position.set(sx * (L.pickThickX * 0.56), L.headY + 0.014 * S, L.headZ + 0.068 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 5. Modular Rear Tool (-Z): Scooped Snow Adze OR Knurled Piton Hammer
    if (rearTool === 'adze') {
        const rL = L.rearLen;
        const adzeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, 0.028 * S], [-rL * 0.45, 0.026 * S], [-rL * 0.85, 0.006 * S],
            [-rL, -0.022 * S], [-rL * 0.88, -0.034 * S], [-rL * 0.48, -0.004 * S], [-0.022 * S, -0.010 * S]
        ], 0.096 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.15);
        const adzeMesh = markNamedPart(makeMesh('axe_adze_blade', adzeGeo, matSteel));
        adzeMesh.position.set(0, L.headY + 0.012 * S, L.headZ);
        animGroup.add(adzeMesh);
        adzeGeo.dispose();

        const adzeRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, rL * 0.68, 0.006 * S, 2, 2.4));
        const adzeRib = makeMesh('axe_adze_rib', adzeRibGeo, matIron);
        adzeRib.position.set(0, L.headY + 0.036 * S, L.headZ - rL * 0.38);
        adzeRib.rotation.x = 0.14;
        animGroup.add(adzeRib);
        adzeRibGeo.dispose();

        const adzeGussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.056 * S, 0.006 * S, 2, 2.4));
        const adzeGusset = makeMesh('axe_adze_gusset', adzeGussetGeo, matShaft);
        adzeGusset.position.set(0, L.headY - 0.004 * S, L.headZ - 0.052 * S);
        animGroup.add(adzeGusset);
        adzeGussetGeo.dispose();
    } else {
        const rL = L.rearLen;
        const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, 0.032 * S], [-rL * 0.72, 0.036 * S], [-rL, 0.044 * S],
            [-rL, -0.034 * S], [-rL * 0.72, -0.024 * S], [-0.022 * S, -0.022 * S]
        ], 0.068 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
        const hammerBody = markNamedPart(makeMesh('axe_hammer_body', hammerGeo, matSteel));
        hammerBody.position.set(0, L.headY + 0.010 * S, L.headZ);
        animGroup.add(hammerBody);
        hammerGeo.dispose();

        const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.082 * S, 0.022 * S, 0.007 * S, 2, 2.4));
        const hammerFace = makeMesh('axe_hammer_face', faceGeo, matIron);
        hammerFace.position.set(0, L.headY + 0.015 * S, L.headZ - rL - 0.006 * S);
        animGroup.add(hammerFace);
        faceGeo.dispose();

        const studGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.2);
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const stud = makeMesh(`axe_hammer_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matSteel);
                stud.position.set(sx * 0.018 * S, L.headY + 0.015 * S + sy * 0.020 * S, L.headZ - rL - 0.018 * S);
                animGroup.add(stud);
            }
        }
        studGeo.dispose();
    }

    // 6. Night Rescue Locator Beacon (core_pivot)
    const bezelGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    bezelGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`axe_beacon_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.position.set(sx * (L.headThickX * 0.52), L.headY + 0.010 * S, L.headZ);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + 0.010 * S, L.headZ], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    beaconGeo.scale(1.95, 1.0, 1.0);
    corePivot.add(makeMesh('axe_beacon_core', beaconGeo, matBeacon, false));
    beaconGeo.dispose();

    // 7. Optional Carabiner & Skinned Climbing Wrist Leash
    if (hasWristLeash) {
        const carabinerGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 14);
        const carabiner = markNamedPart(makeMesh('axe_carabiner_ring', carabinerGeo, matBrass));
        carabiner.position.set(0, spikeTopY - 0.044 * S, -0.028 * S);
        animGroup.add(carabiner);
        carabinerGeo.dispose();

        const keeperGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.3);
        const keeper = makeMesh('axe_leash_keeper', keeperGeo, matIron);
        keeper.position.set(0, spikeTopY - 0.062 * S, -0.030 * S);
        animGroup.add(keeper);
        keeperGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, spikeTopY - 0.062 * S, -0.030 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const leash = makeSkinnedTube('axe_wrist_leash', [
            [0, 0, 0],
            [0.010 * S, -0.072 * S, -0.018 * S],
            [0.006 * S, -0.148 * S, -0.012 * S]
        ], [0.014 * S, 0.018 * S, 0.012 * S], matLeash, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.25
        });
        for (const b of leash.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.chokeY, L.shaftCurveZ * 0.74], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.pickTipY, L.pickTipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([gripRes.group, shaftMesh, spikeMesh], { name: 'col_axe_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([headCrown, pickMesh], { name: 'col_axe_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}