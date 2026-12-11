// Asset: mountaineering_ice_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// Chunky vinyl-chibi alpine ice axe with serrated pick, swappable adze/hammer head, ergonomic curved shaft, and glacier beacon.

export const meta = {
    id: 'mountaineering_ice_axe',
    name: 'Mountaineering Ice Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'climbing_tool', 'energy_core'],
    sceneTags: ['weapon', 'tool', 'ice_axe', 'mountaineering', 'alpine', 'arctic', 'outdoor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        edition: { type: 'select', group: 'style', default: 'expedition', options: ['expedition', 'glacier', 'summit_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.70, min: 0.54, max: 0.86, step: 0.08 },
        pickSpan: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        headStyle: { type: 'select', group: 'structure', default: 'adze', options: ['adze', 'hammer'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Expedition Adze', values: { edition: 'expedition', accentColor: '', shaftLength: 0.70, pickSpan: 0.34, headStyle: 'adze', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ice Hammer', values: { edition: 'glacier', accentColor: '', shaftLength: 0.54, pickSpan: 0.26, headStyle: 'hammer', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Summit Axe', values: { edition: 'summit_gold', accentColor: '', shaftLength: 0.86, pickSpan: 0.42, headStyle: 'adze', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Glacier Beacon Night', values: { edition: 'glacier', accentColor: '#00E5FF', shaftLength: 0.74, pickSpan: 0.34, headStyle: 'adze', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Technical Piton Hammer', values: { edition: 'summit_gold', accentColor: '#FF9E2C', shaftLength: 0.62, pickSpan: 0.38, headStyle: 'hammer', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alpine_climbing_backpack', 'glacier_crampon_boots', 'arctic_expedition_lantern', 'insulated_camp_thermos'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const edition = pick(options.edition, ['expedition', 'glacier', 'summit_gold'], 'expedition');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.54, 0.86, 0.70);
    const pickSpan = clamp(options.pickSpan, 0.26, 0.42, 0.34);
    const headStyle = pick(options.headStyle, ['adze', 'hammer'], 'adze');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ edition, accentColor, shaftLength, pickSpan, headStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: edition === 'summit_gold' ? 'legendary' : 'rare' });

    const PALETTES = {
        expedition: { shaft: '#E05A2B', steel: '#C8D4E0', core: '#2E3440', hardware: '#D4A24C', grip: '#2D3138', leash: '#C93B4B', glow: '#FF9E2C' },
        glacier: { shaft: '#2F6FD6', steel: '#DCE6F0', core: '#262D38', hardware: '#B8C4D0', grip: '#252A32', leash: '#1F4E99', glow: '#00E5FF' },
        summit_gold: { shaft: '#D4A24C', steel: '#D8E0E8', core: '#2A2D34', hardware: '#E5B85C', grip: '#3A2E26', leash: '#3B8C5A', glow: '#FFD166' }
    };
    const pal = PALETTES[edition] || PALETTES.expedition;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        shaftLen: shaftLength * S,
        pickTotalSpan: pickSpan * S,
        pickFwdLen: pickSpan * 0.64 * S,
        rearToolLen: pickSpan * 0.40 * S,
        headThickX: 0.056 * S,
        pickThickX: 0.024 * S,
        rBeacon: 0.022 * S,
        headZ: 0.028 * S
    });

    const matShaft = makeMat('mat_axe_shaft', 'primary_surface', {
        color: pal.shaft, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_axe_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
    });
    const matCore = makeMat('mat_axe_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80
    });
    const matHardware = makeMat('mat_axe_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matLeash = makeMat('mat_axe_leash', 'cloth_accent', {
        color: pal.leash, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBeacon = makeMat('mat_axe_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.edition] || PALETTES.expedition;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_shaft) matByName.mat_axe_shaft.color.set(p.shaft);
        if (matByName.mat_axe_steel) matByName.mat_axe_steel.color.set(p.steel);
        if (matByName.mat_axe_hardware) matByName.mat_axe_hardware.color.set(p.hardware);
        if (matByName.mat_axe_leash) matByName.mat_axe_leash.color.set(p.leash);
        if (matByName.mat_axe_beacon) {
            matByName.mat_axe_beacon.color.set(g);
            setDayEmissive(matByName.mat_axe_beacon, g, 0.28);
            setNightEmissive(matByName.mat_axe_beacon, g, 1.45);
        }
    });

    // 1. Ergonomic Sculpted Grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matCore, gem: matBeacon }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'axe_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Lower knuckle bumper / pommel rest
    const bumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.020 * S, -0.018 * S], [0.056 * S, -0.022 * S], [0.068 * S, -0.004 * S],
        [0.048 * S, 0.018 * S], [-0.018 * S, 0.022 * S]
    ], 0.046 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.12);
    const bumper = markNamedPart(makeMesh('axe_pommel_bumper', bumperGeo, matCore));
    bumper.position.set(0, gripRes.pommelBottomY + 0.036 * S, 0.006 * S);
    animGroup.add(bumper);
    bumperGeo.dispose();

    // 2. Lower Ferrule & Forged Bottom Ice Spike
    const ferruleY = gripRes.pommelBottomY + 0.010 * S;
    const ferruleGeo = makeLatheProfile([
        [0, -0.048 * S], [0.022 * S, -0.046 * S], [0.030 * S, -0.014 * S],
        [0.028 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const ferrule = markNamedPart(makeMesh('axe_lower_ferrule', ferruleGeo, matCore));
    ferrule.position.set(0, ferruleY, 0);
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, 0.014 * S], [0.022 * S, 0.014 * S], [0.016 * S, -0.052 * S],
        [0.002 * S, -0.108 * S], [-0.014 * S, -0.072 * S], [-0.028 * S, -0.036 * S]
    ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.15);
    const spike = markNamedPart(makeMesh('axe_bottom_spike', spikeGeo, matSteel));
    spike.position.set(0, ferruleY - 0.032 * S, 0);
    animGroup.add(spike);
    spikeGeo.dispose();

    const spikeRingGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
    const spikeRing = markNamedPart(makeMesh('axe_spike_carabiner_ring', spikeRingGeo, matHardware));
    spikeRing.position.set(0, ferruleY - 0.068 * S, -0.022 * S);
    spikeRing.rotation.y = Math.PI * 0.5;
    animGroup.add(spikeRing);
    spikeRingGeo.dispose();

    // 3. Ergonomic Curved Anodized Alpine Shaft (+Y)
    const shaftBotY = gripRes.topY - 0.024 * S;
    const headY = gripRes.topY + L.shaftLen;
    const shaftPts = [
        [0, shaftBotY, 0],
        [0, shaftBotY + L.shaftLen * 0.25, 0.012 * S],
        [0, shaftBotY + L.shaftLen * 0.56, 0.038 * S],
        [0, shaftBotY + L.shaftLen * 0.84, 0.040 * S],
        [0, headY + 0.018 * S, L.headZ]
    ];
    const shaftGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        shaftPts,
        [0.022 * S, 0.023 * S, 0.025 * S, 0.027 * S, 0.026 * S],
        20, 12,
        { profile: 'rect', aspect: 1.38, squareness: 0.65, normalHint: [0, 0, 1] }
    ), 0.10);
    const shaftMesh = markNamedPart(makeMesh('axe_curved_shaft', shaftGeo, matShaft));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Shaft lower transition collar
    const lowCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.044 * S, 0.072 * S, 0.010 * S, 2, 2.4));
    const lowCollar = markNamedPart(makeMesh('axe_grip_top_collar', lowCollarGeo, matCore));
    lowCollar.position.set(0, gripRes.topY + 0.010 * S, 0.004 * S);
    animGroup.add(lowCollar);
    lowCollarGeo.dispose();

    // Shaft mid telemetry / expedition badge bolster + 256px canvas decal
    const badgeY = shaftBotY + L.shaftLen * 0.45;
    const badgeZ = 0.030 * S;
    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.145 * S, 0.068 * S, 0.010 * S, 2, 2.4));
    const badgePlate = markNamedPart(makeMesh('axe_shaft_badge_bolster', badgeGeo, matCore));
    badgePlate.position.set(0, badgeY, badgeZ);
    badgePlate.rotation.x = -0.07;
    animGroup.add(badgePlate);
    badgeGeo.dispose();

    const badgeDecalMat = makeCanvasDecal('mat_axe_shaft_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.shaft;
        ctx2d.fillRect(10, 12, w - 20, 34);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.28);
        ctx2d.lineTo(w * 0.78, h * 0.62);
        ctx2d.lineTo(w * 0.22, h * 0.62);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.20, h * 0.69, w * 0.60, 12);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ALPINE-T', w * 0.5, h * 0.88, w - 32);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('axe_shaft_emblem_l', badgePlate, badgeDecalMat, [0.052 * S, 0.112 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('axe_shaft_emblem_r', badgePlate, badgeDecalMat, [0.052 * S, 0.112 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Upper neck reinforcement collar
    const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.064 * S, 0.088 * S, 0.012 * S, 2, 2.5, 1.15));
    const neckCollar = markNamedPart(makeMesh('axe_head_neck_collar', neckCollarGeo, matCore));
    neckCollar.position.set(0, headY - 0.044 * S, L.headZ + 0.006 * S);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    // 4. Forged Head Chassis, Cheek Plates & Chunky Rivets
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.056 * S, -0.036 * S], [0.066 * S, -0.034 * S], [0.078 * S, 0.014 * S],
        [0.050 * S, 0.044 * S], [-0.046 * S, 0.042 * S], [-0.064 * S, 0.006 * S]
    ], L.headThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const headCrown = markNamedPart(makeMesh('axe_head_crown', crownGeo, matCore));
    headCrown.position.set(0, headY, L.headZ);
    animGroup.add(headCrown);
    crownGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.052 * S, 0.098 * S, 0.004 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = makeMesh(`axe_head_cheek_${tag}`, cheekGeo, matHardware);
        cheek.position.set(sx * (L.headThickX * 0.50 + 0.003 * S), headY + 0.002 * S, L.headZ + 0.004 * S);
        animGroup.add(cheek);
        for (const [iz, rz] of [-0.028 * S, 0.032 * S].entries()) {
            const riv = makeMesh(`axe_head_rivet_${tag}_${iz}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.headThickX * 0.50 + 0.010 * S), headY + 0.002 * S, L.headZ + rz);
            animGroup.add(riv);
        }
    }
    cheekGeo.dispose();
    rivetGeo.dispose();

    // 5. Curved Serrated Front Ice Pick (+Z)
    const pLen = L.pickFwdLen;
    const pickPts = [
        [0.024 * S, 0.034 * S],
        [0.024 * S + pLen * 0.34, 0.026 * S],
        [0.024 * S + pLen * 0.72, 0.004 * S],
        [0.024 * S + pLen * 0.96, -0.024 * S],
        [0.024 * S + pLen, -0.044 * S],
        [0.024 * S + pLen * 0.86, -0.046 * S],
        [0.024 * S + pLen * 0.78, -0.028 * S],
        [0.024 * S + pLen * 0.68, -0.040 * S],
        [0.024 * S + pLen * 0.58, -0.020 * S],
        [0.024 * S + pLen * 0.48, -0.034 * S],
        [0.024 * S + pLen * 0.36, -0.016 * S],
        [0.024 * S + pLen * 0.24, -0.028 * S],
        [0.024 * S, -0.024 * S]
    ];
    const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pickPts, L.pickThickX, 0.006 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    }), 0.16);
    const pickBlade = markNamedPart(makeMesh('axe_ice_pick_blade', pickGeo, matSteel));
    pickBlade.position.set(0, headY, L.headZ);
    animGroup.add(pickBlade);
    pickGeo.dispose();

    // Pick spine strengthening ridge
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.034 * S, 0.036 * S], [0.034 * S + pLen * 0.44, 0.026 * S],
        [0.034 * S + pLen * 0.48, 0.012 * S], [0.034 * S, 0.014 * S]
    ], L.pickThickX * 1.45, 0.005 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    const pickSpine = markNamedPart(makeMesh('axe_pick_spine_rib', spineGeo, matShaft));
    pickSpine.position.set(0, headY, L.headZ);
    animGroup.add(pickSpine);
    spineGeo.dispose();

    // Pick carabiner boss collar
    const pickBossGeo = new THREE.TorusGeometry(0.015 * S, 0.005 * S, 6, 12);
    const pickBoss = makeMesh('axe_pick_eyelet_boss', pickBossGeo, matHardware);
    pickBoss.position.set(0, headY - 0.002 * S, L.headZ + 0.048 * S + pLen * 0.14);
    pickBoss.rotation.y = Math.PI * 0.5;
    animGroup.add(pickBoss);
    pickBossGeo.dispose();

    // 6. Structure Variant: Snow Adze + Skinned Wrist Leash vs. Alpine Piton Hammer + Trigger Rest
    if (headStyle === 'adze') {
        const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.032 * S, 0.026 * S], [-0.032 * S - L.rearToolLen * 0.48, 0.016 * S],
            [-0.032 * S - L.rearToolLen * 0.44, -0.014 * S], [-0.032 * S, -0.022 * S]
        ], 0.042 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.13);
        const adzeGusset = markNamedPart(makeMesh('axe_adze_neck_gusset', gussetGeo, matCore));
        adzeGusset.position.set(0, headY, L.headZ);
        animGroup.add(adzeGusset);
        gussetGeo.dispose();

        const adzeW = 0.092 * S;
        const adzeLen = L.rearToolLen * 0.96;
        const adzeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-adzeW * 0.28, 0.018 * S], [adzeW * 0.28, 0.018 * S],
            [adzeW * 0.50, -adzeLen * 0.85], [adzeW * 0.34, -adzeLen],
            [-adzeW * 0.34, -adzeLen], [-adzeW * 0.50, -adzeLen * 0.85]
        ], 0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
        const adzeBlade = markNamedPart(makeMesh('axe_snow_adze_scoop', adzeGeo, matSteel));
        adzeBlade.position.set(0, headY + 0.008 * S, L.headZ - 0.046 * S);
        adzeBlade.rotation.x = -0.22;
        animGroup.add(adzeBlade);
        adzeGeo.dispose();

        const adzeRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, adzeLen * 0.55, 0.004 * S, 2, 2.4));
        const adzeRib = makeMesh('axe_adze_center_rib', adzeRibGeo, matShaft);
        adzeRib.position.set(0, headY + 0.014 * S, L.headZ - 0.046 * S - adzeLen * 0.32);
        adzeRib.rotation.x = -0.22;
        animGroup.add(adzeRib);
        adzeRibGeo.dispose();

        // Skinned nylon wrist leash anchored to spike carabiner ring
        const leashPivot = markNamedPart(makeBonePivot('leash_pivot', animGroup, [0, ferruleY - 0.082 * S, -0.024 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const leash = makeSkinnedTube('axe_wrist_leash', [
            [0, 0, 0],
            [0.010 * S, -0.062 * S, -0.014 * S],
            [0.016 * S, -0.136 * S, -0.020 * S]
        ], [0.014 * S, 0.018 * S, 0.010 * S], matLeash, {
            boneCount: 3, bonePrefix: 'leash', parent: leashPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of leash.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.018 * S, 0.004 * S, 2, 2.4));
        const buckle = makeMesh('axe_leash_cinch_buckle', buckleGeo, matHardware);
        buckle.position.set(0.004 * S, ferruleY - 0.112 * S, -0.030 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();
    } else {
        const hamNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.048 * S, L.rearToolLen * 0.65, 0.008 * S, 2, 2.5));
        const hamNeck = markNamedPart(makeMesh('axe_hammer_neck', hamNeckGeo, matCore));
        hamNeck.position.set(0, headY + 0.002 * S, L.headZ - 0.036 * S - L.rearToolLen * 0.25);
        animGroup.add(hamNeck);
        hamNeckGeo.dispose();

        const hamHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.056 * S, 0.010 * S, 2, 2.5));
        const hamHead = markNamedPart(makeMesh('axe_piton_hammer_head', hamHeadGeo, matSteel));
        hamHead.position.set(0, headY + 0.004 * S, L.headZ - 0.036 * S - L.rearToolLen * 0.66);
        animGroup.add(hamHead);
        hamHeadGeo.dispose();

        const strikerGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.056 * S, 0.060 * S, 0.018 * S, 0.009 * S, 0.007 * S, 0.004 * S, { face: '-z' }), 0.14);
        const striker = markNamedPart(makeMesh('axe_hammer_striker_face', strikerGeo, matCore));
        striker.position.set(0, headY + 0.004 * S, L.headZ - 0.036 * S - L.rearToolLen * 0.66 - 0.028 * S);
        animGroup.add(striker);
        strikerGeo.dispose();

        // Mid-shaft ergonomic trigger horn for leashless technical ice climbing
        const trigCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.042 * S, 0.074 * S, 0.009 * S, 2, 2.4));
        const trigCollar = markNamedPart(makeMesh('axe_trigger_clamp_collar', trigCollarGeo, matCore));
        trigCollar.position.set(0, shaftBotY + L.shaftLen * 0.24, 0.014 * S);
        animGroup.add(trigCollar);
        trigCollarGeo.dispose();

        const trigHornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.014 * S, 0.018 * S], [0.078 * S, 0.008 * S], [0.092 * S, -0.014 * S],
            [0.064 * S, -0.024 * S], [0.014 * S, -0.016 * S]
        ], 0.030 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.13);
        const trigHorn = markNamedPart(makeMesh('axe_finger_trigger_rest', trigHornGeo, matHardware));
        trigHorn.position.set(0, shaftBotY + L.shaftLen * 0.24, 0.016 * S);
        animGroup.add(trigHorn);
        trigHornGeo.dispose();
    }

    // 7. Glacier Beacon Core Pivot (localized night accent <= 10%)
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const beaconBase = markNamedPart(makeMesh('axe_beacon_bezel', beaconBaseGeo, matHardware));
    beaconBase.position.set(0, headY + 0.036 * S, L.headZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, headY + 0.062 * S, L.headZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon, 0)), 0.12);
    corePivot.add(makeMesh('axe_glacier_beacon_gem', gemGeo, matBeacon, false));
    gemGeo.dispose();

    // 8. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headY - 0.040 * S, L.headZ + 0.024 * S + L.pickFwdLen], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_ice_axe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}