// Asset: tactical_breach_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical Breach Axe — Chunky vinyl-chibi hard-surface melee breaching tool with modular rear head & energy core.
export const meta = {
    id: 'tactical_breach_axe',
    name: 'Tactical Breach Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'breach_tool', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'tactical', 'breach', 'scifi', 'trooper', 'melee', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.84, min: 0.66, max: 1.04, step: 0.06 },
        headWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        rearAttachment: { type: 'select', group: 'structure', default: 'pry_spike', options: ['pry_spike', 'ram_hammer', 'thermal_pick'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Breacher', values: { rarity: 'epic', accentColor: '', shaftLength: 0.84, headWidth: 0.36, rearAttachment: 'pry_spike', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hatchet', values: { rarity: 'rare', accentColor: '', shaftLength: 0.66, headWidth: 0.28, rearAttachment: 'pry_spike', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Ram', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.04, headWidth: 0.44, rearAttachment: 'ram_hammer', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Thermal Night Pick', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.88, headWidth: 0.36, rearAttachment: 'thermal_pick', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Demolition', values: { rarity: 'legendary', accentColor: '#FF9E2C', shaftLength: 0.78, headWidth: 0.42, rearAttachment: 'ram_hammer', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_breach_shield', 'cyber_trooper_hero', 'tactical_breach_charge', 'field_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFaceted, makeSkinnedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.66, 1.04, 0.84);
    const headWidth = clamp(options.headWidth, 0.28, 0.44, 0.36);
    const rearAttachment = pick(options.rearAttachment, ['pry_spike', 'ram_hammer', 'thermal_pick'], 'pry_spike');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headWidth, rearAttachment, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { blade: '#B8C6D4', head: '#343C46', trim: '#4F6352', shaft: '#2A3038', grip: '#24292F', cord: '#4E5D4E', glow: '#2F81F7' },
        epic: { blade: '#CAD4DF', head: '#2E343D', trim: '#9C7A4C', shaft: '#262B32', grip: '#20242A', cord: '#8A683E', glow: '#FF7A29' },
        legendary: { blade: '#DCE5EE', head: '#2B303A', trim: '#D4A24C', shaft: '#232830', grip: '#1E2228', cord: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.024 * S,
        shaftLen: shaftLength * S,
        shaftThickX: 0.044 * S,
        shaftDepthZ: 0.068 * S,
        headW: headWidth * S,
        clampH: 0.165 * S,
        clampThickX: 0.072 * S,
        clampDepthZ: 0.116 * S,
        bladeReachZ: headWidth * 0.56 * S,
        bladeThickX: 0.048 * S,
        rearReachZ: headWidth * 0.44 * S,
        rBolt: 0.011 * S,
        rLanyardRing: 0.020 * S
    });

    const matBlade = makeMat('mat_axe_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matHead = makeMat('mat_axe_head', 'metal_hardware', {
        color: pal.head, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_axe_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.84
    });
    const matShaft = makeMat('mat_axe_shaft', 'primary_surface', {
        color: pal.shaft, roughness: 0.58, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matCord = makeMat('mat_axe_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_axe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_blade) matByName.mat_axe_blade.color.set(p.blade);
        if (matByName.mat_axe_head) matByName.mat_axe_head.color.set(p.head);
        if (matByName.mat_axe_trim) matByName.mat_axe_trim.color.set(p.trim);
        if (matByName.mat_axe_shaft) matByName.mat_axe_shaft.color.set(p.shaft);
        if (matByName.mat_axe_cord) matByName.mat_axe_cord.color.set(p.cord);
        if (matByName.mat_axe_glow) {
            matByName.mat_axe_glow.color.set(g);
            setDayEmissive(matByName.mat_axe_glow, g, 0.32);
            setNightEmissive(matByName.mat_axe_glow, g, 1.55);
        }
    });

    // 1. Ergonomic tactical grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'axe_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Pommel glass-breaker spike + lanyard shackle + skinned paracord lanyard
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.028 * S, -0.016 * S],
        [0.018 * S, -0.044 * S],
        [0.005 * S, -0.068 * S],
        [0, -0.072 * S]
    ], 12));
    const pommelSpike = markNamedPart(makeMesh('axe_pommel_breaker', pommelGeo, matHead));
    pommelSpike.position.set(0, gripRes.pommelBottomY + 0.012 * S, 0);
    animGroup.add(pommelSpike);
    pommelGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rLanyardRing, 0.0055 * S, 6, 12);
    const lanyardRing = makeMesh('axe_lanyard_ring', ringGeo, matTrim);
    lanyardRing.position.set(0, gripRes.pommelBottomY - 0.018 * S, -0.022 * S);
    lanyardRing.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.024 * S, -0.028 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('axe_paracord_lanyard', [
        [0, 0, 0], [0.006 * S, -0.065 * S, -0.014 * S], [0.010 * S, -0.135 * S, -0.022 * S]
    ], [0.012 * S, 0.015 * S, 0.007 * S], matCord, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.35
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Choke finger-guard collar & full-tang tactical shaft
    const chokeY = gripRes.topY + 0.018 * S;
    const chokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.022 * S], [0.056 * S, -0.024 * S], [0.064 * S, 0.006 * S],
        [0.044 * S, 0.026 * S], [-0.040 * S, 0.024 * S], [-0.048 * S, 0.002 * S]
    ], L.shaftThickX * 1.24, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const chokeGuard = markNamedPart(makeMesh('axe_choke_collar', chokeGeo, matTrim));
    chokeGuard.position.set(0, chokeY, 0);
    animGroup.add(chokeGuard);
    chokeGeo.dispose();

    const shaftBotY = gripRes.topY - 0.010 * S;
    const shaftTopY = shaftBotY + Math.max(0.46 * S, L.shaftLen - 0.16 * S);
    const shaftH = shaftTopY - shaftBotY;
    const shaftCenterY = (shaftBotY + shaftTopY) * 0.5;

    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX, shaftH, L.shaftDepthZ, 0.012 * S, 2, 2.55));
    const shaftMesh = markNamedPart(makeMesh('axe_tactical_shaft', shaftGeo, matShaft));
    shaftMesh.position.set(0, shaftCenterY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Front/rear reinforced spine ribs along the shaft
    for (const sz of [-1, 1]) {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX * 0.58, shaftH * 0.82, 0.016 * S, 0.004 * S, 2, 2.4));
        const rib = makeMesh(`axe_shaft_spine_${sz > 0 ? 'f' : 'b'}`, ribGeo, matHead);
        rib.position.set(0, shaftCenterY, sz * (L.shaftDepthZ * 0.5 + 0.003 * S));
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // Recessed weight-relief panels on lower-mid shaft flanks (+X / -X)
    const reliefY = shaftBotY + shaftH * 0.34;
    const reliefH = shaftH * 0.34;
    for (const sx of [-1, 1]) {
        const recGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.022 * S, reliefH, L.shaftDepthZ * 0.58, 0.008 * S, 0.008 * S, 0.003 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ));
        const recMesh = makeMesh(`axe_shaft_relief_${sx > 0 ? 'l' : 'r'}`, recGeo, matHead);
        recMesh.position.set(sx * (L.shaftThickX * 0.5 + 0.003 * S), reliefY, 0);
        animGroup.add(recMesh);
        recGeo.dispose();
    }

    // Asymmetric tactical strobe & Picatinny rail module on +X lower-upper shaft
    const railY = shaftBotY + shaftH * 0.62;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.105 * S, 0.036 * S, 0.005 * S, 2, 2.5));
    const railMount = markNamedPart(makeMesh('axe_side_rail', railGeo, matHead));
    railMount.position.set(L.shaftThickX * 0.5 + 0.006 * S, railY, 0.006 * S);
    animGroup.add(railMount);
    railGeo.dispose();

    const strobeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.046 * S, 0.006 * S, 2, 2.5));
    const strobeBody = makeMesh('axe_strobe_module', strobeGeo, matTrim);
    strobeBody.position.set(L.shaftThickX * 0.5 + 0.018 * S, railY + 0.012 * S, 0.010 * S);
    animGroup.add(strobeBody);
    strobeGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.012 * S, 0.010 * S], [0.009 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const strobeLens = makeMesh('axe_strobe_lens', lensGeo, matGlow, false);
    strobeLens.position.set(L.shaftThickX * 0.5 + 0.018 * S, railY + 0.012 * S, 0.030 * S);
    strobeLens.rotation.x = Math.PI * 0.5;
    animGroup.add(strobeLens);
    lensGeo.dispose();

    // 3. Heavy bolted head clamp shroud & top crown striking cap
    const headY = shaftTopY - 0.055 * S;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampThickX, L.clampH, L.clampDepthZ, 0.014 * S, 2, 2.5));
    const headClamp = markNamedPart(makeMesh('axe_head_clamp', clampGeo, matHead));
    headClamp.position.set(0, headY, 0);
    animGroup.add(headClamp);
    clampGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampThickX * 0.84, 0.042 * S, L.clampDepthZ * 0.88, 0.010 * S, 2, 2.5));
    const headCrown = markNamedPart(makeMesh('axe_head_crown', crownGeo, matTrim));
    headCrown.position.set(0, headY + L.clampH * 0.5 + 0.014 * S, 0);
    animGroup.add(headCrown);
    crownGeo.dispose();

    // Top thermal vent strip for top-down view detail
    const topVentGeo = makeRoundedBox(L.clampThickX * 0.36, 0.012 * S, L.clampDepthZ * 0.56, 0.003 * S, 2, 2.4);
    const topVent = makeMesh('axe_crown_vent', topVentGeo, matGlow, false);
    topVent.position.set(0, headY + L.clampH * 0.5 + 0.034 * S, 0);
    animGroup.add(topVent);
    topVentGeo.dispose();

    // Cheek gusset plates + oversized domed hex bolts on both +X and -X
    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    for (const sx of [-1, 1]) {
        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.clampH * 0.78, L.clampDepthZ * 0.76, 0.005 * S, 2, 2.4));
        const gusset = makeMesh(`axe_clamp_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matTrim);
        gusset.position.set(sx * (L.clampThickX * 0.5 + 0.001 * S), headY, 0);
        animGroup.add(gusset);
        gussetGeo.dispose();

        for (const [tag, dy, dz] of [['uf', 0.048, 0.036], ['ub', 0.048, -0.036], ['lf', -0.048, 0.036], ['lb', -0.048, -0.036]]) {
            const bolt = makeMesh(`axe_clamp_bolt_${sx > 0 ? 'l' : 'r'}_${tag}`, boltGeo, matBlade);
            bolt.position.set(sx * (L.clampThickX * 0.5 + 0.008 * S), headY + dy * S, dz * S);
            animGroup.add(bolt);
        }

        // Machined core cell bezel ring on both flanks
        const bezelGeo = new THREE.TorusGeometry(0.031 * S, 0.007 * S, 8, 16);
        const bezel = makeMesh(`axe_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matHead);
        bezel.position.set(sx * (L.clampThickX * 0.5 + 0.008 * S), headY, 0);
        bezel.rotation.y = Math.PI * 0.5;
        animGroup.add(bezel);
        bezelGeo.dispose();
    }
    boltGeo.dispose();

    // Standard energy core pivot seated inside the clamp bay
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, headY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.033 * S, 0)));
    coreGemGeo.scale(1.48, 0.92, 0.92);
    corePivot.add(makeMesh('axe_power_core', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    // 4. Primary tactical axe blade (+Z) with bearded profile, bright cutting bevel & recessed cheek fullers
    const bZ = L.bladeReachZ;
    const bladeBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.015 * S, -0.072 * S],
        [bZ * 0.42, -0.095 * S],
        [bZ * 0.86, -0.132 * S],
        [bZ * 0.94, -0.055 * S],
        [bZ * 0.94, 0.058 * S],
        [bZ * 0.82, 0.118 * S],
        [bZ * 0.36, 0.088 * S],
        [0.015 * S, 0.072 * S]
    ], L.bladeThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const bladeBody = markNamedPart(makeMesh('axe_blade_body', bladeBodyGeo, matHead));
    bladeBody.position.set(0, headY, 0);
    animGroup.add(bladeBody);
    bladeBodyGeo.dispose();

    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [bZ * 0.72, -0.122 * S],
        [bZ * 0.96, -0.138 * S],
        [bZ * 1.10, -0.068 * S],
        [bZ * 1.12, 0.005 * S],
        [bZ * 1.08, 0.076 * S],
        [bZ * 0.92, 0.124 * S],
        [bZ * 0.70, 0.106 * S],
        [bZ * 0.82, 0.002 * S]
    ], L.bladeThickX * 0.56, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.18);
    const bladeEdge = markNamedPart(makeMesh('axe_blade_edge', edgeGeo, matBlade));
    bladeEdge.position.set(0, headY, 0);
    animGroup.add(bladeEdge);
    edgeGeo.dispose();

    for (const sx of [-1, 1]) {
        const fullerGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.020 * S, 0.096 * S, bZ * 0.36, 0.007 * S, 0.007 * S, 0.003 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ));
        const fuller = makeMesh(`axe_blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matTrim);
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.003 * S), headY - 0.006 * S, bZ * 0.44);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    // 5. Modular rear breaching head (-Z) driven by rearAttachment structure knob
    const rZ = L.rearReachZ;
    if (rearAttachment === 'pry_spike') {
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.015 * S, 0.056 * S],
            [-rZ * 0.46, 0.062 * S],
            [-rZ * 1.06, 0.018 * S],
            [-rZ * 0.92, -0.028 * S],
            [-rZ * 0.52, -0.012 * S],
            [-rZ * 0.38, -0.044 * S],
            [-0.015 * S, -0.052 * S]
        ], L.bladeThickX * 0.78, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
        const rearSpike = markNamedPart(makeMesh('axe_rear_pry_spike', spikeGeo, matBlade));
        rearSpike.position.set(0, headY + 0.006 * S, 0);
        animGroup.add(rearSpike);
        spikeGeo.dispose();

        const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.48, 0.024 * S, rZ * 0.62, 0.005 * S, 2, 2.4));
        const spineRib = makeMesh('axe_rear_spike_spine', spineRibGeo, matTrim);
        spineRib.position.set(0, headY + 0.054 * S, -rZ * 0.38);
        spineRib.rotation.x = 0.14;
        animGroup.add(spineRib);
        spineRibGeo.dispose();

        const strut = makeStrutBetween('axe_rear_spike_brace', [0, headY - 0.065 * S, -0.020 * S], [0, headY - 0.018 * S, -rZ * 0.48], 0.012 * S, matHead, { embed: 0.012 * S, parent: animGroup });
        markNamedPart(strut);
    } else if (rearAttachment === 'ram_hammer') {
        const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampThickX * 0.68, 0.092 * S, rZ * 0.66, 0.010 * S, 2, 2.4));
        const ramNeck = makeMesh('axe_rear_ram_neck', neckGeo, matHead);
        ramNeck.position.set(0, headY, -rZ * 0.34);
        animGroup.add(ramNeck);
        neckGeo.dispose();

        const ramHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampThickX * 1.18, 0.132 * S, 0.074 * S, 0.014 * S, 2, 2.5));
        const ramHead = markNamedPart(makeMesh('axe_rear_ram_head', ramHeadGeo, matBlade));
        ramHead.position.set(0, headY, -rZ * 0.78);
        animGroup.add(ramHead);
        ramHeadGeo.dispose();

        const strikeFaceGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.clampThickX * 0.92, 0.106 * S, 0.024 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }
        ));
        const strikeFace = makeMesh('axe_rear_ram_face', strikeFaceGeo, matTrim);
        strikeFace.position.set(0, headY, -rZ * 0.78 - 0.036 * S);
        animGroup.add(strikeFace);
        strikeFaceGeo.dispose();

        for (const sy of [-1, 1]) {
            makeStrutBetween(`axe_rear_ram_strut_${sy > 0 ? 't' : 'b'}`,
                [0, headY + sy * 0.068 * S, -0.025 * S],
                [0, headY + sy * 0.048 * S, -rZ * 0.72],
                0.011 * S, matTrim, { embed: 0.012 * S, parent: animGroup });
        }
    } else {
        const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.015 * S, 0.064 * S],
            [-rZ * 0.56, 0.068 * S],
            [-rZ * 1.10, -0.008 * S],
            [-rZ * 0.88, -0.056 * S],
            [-rZ * 0.42, -0.042 * S],
            [-0.015 * S, -0.056 * S]
        ], L.bladeThickX * 0.82, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
        const thermalPick = markNamedPart(makeMesh('axe_rear_thermal_pick', pickGeo, matHead));
        thermalPick.position.set(0, headY, 0);
        animGroup.add(thermalPick);
        pickGeo.dispose();

        const thermalEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-rZ * 0.42, 0.024 * S],
            [-rZ * 1.04, -0.006 * S],
            [-rZ * 0.88, -0.044 * S],
            [-rZ * 0.42, -0.022 * S]
        ], L.bladeThickX * 0.42, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
        const thermalCore = markNamedPart(makeMesh('axe_rear_thermal_core', thermalEdgeGeo, matGlow, false));
        thermalCore.position.set(0, headY, -0.010 * S);
        animGroup.add(thermalCore);
        thermalEdgeGeo.dispose();

        for (const sx of [-1, 1]) {
            const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, rZ * 0.54, 0.004 * S, 2, 2.4));
            const fin = makeMesh(`axe_thermal_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matTrim);
            fin.position.set(sx * (L.bladeThickX * 0.46), headY + 0.028 * S, -rZ * 0.36);
            animGroup.add(fin);
            finGeo.dispose();
        }
    }

    // 6. High-res 512px tactical serial & hazard decals on unobstructed upper shaft cheeks
    const serialDecalMat = makeCanvasDecal('mat_axe_serial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i - 20, 74);
            ctx2d.lineTo(i - 40, 74);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 92, w - 28, h - 110);
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BR-04', w * 0.5, h * 0.48, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('BREACH', w * 0.5, h * 0.72, w - 56);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(46, h * 0.82, w - 92, 16);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.24 });

    mountSurfaceDecal('axe_shaft_stencil_r', shaftMesh, serialDecalMat, [0.048 * S, 0.095 * S], {
        face: '-x', offsetUV: [0, shaftH * 0.22], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('axe_shaft_stencil_l', shaftMesh, serialDecalMat, [0.048 * S, 0.095 * S], {
        face: '+x', offsetUV: [0, -shaftH * 0.34], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 7. Standard weapon sockets & capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, headY - 0.22 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headY, bZ * 1.12], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}