// Asset: tactical_tomahawk | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi tactical breaching tomahawk with bearded blade, modular rear poll, skeletonized haft, tritium core, and skinned paracord lanyard.
// Hierarchy: anim_root -> core_pivot (energy_core), tassel_pivot -> tassel_1..3_bone (cloth_chain).

export const meta = {
    id: 'tactical_tomahawk',
    name: 'Tactical Tomahawk',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'breaching_tool', 'energy_core'],
    sceneTags: ['weapon', 'tomahawk', 'axe', 'tactical', 'military', 'breaching', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.88, step: 0.08 },
        headWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        rearPollStyle: { type: 'select', group: 'structure', default: 'spike', options: ['spike', 'hammer', 'minimal'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Breacher', values: { rarity: 'epic', accentColor: '', haftLength: 0.72, headWidth: 0.34, rearPollStyle: 'spike', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Hatchet', values: { rarity: 'rare', accentColor: '', haftLength: 0.56, headWidth: 0.26, rearPollStyle: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Rescue Axe', values: { rarity: 'legendary', accentColor: '', haftLength: 0.88, headWidth: 0.42, rearPollStyle: 'hammer', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Cyber Hawk', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 0.76, headWidth: 0.36, rearPollStyle: 'spike', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hammer-Poll Breacher', values: { rarity: 'legendary', accentColor: '#FF9E2C', haftLength: 0.64, headWidth: 0.38, rearPollStyle: 'hammer', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_combat_knife', 'breacher_riot_shield', 'spec_ops_field_pack', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.56, 0.88, 0.72);
    const headWidth = clamp(options.headWidth, 0.26, 0.42, 0.34);
    const rearPollStyle = pick(options.rearPollStyle, ['spike', 'hammer', 'minimal'], 'spike');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, headWidth, rearPollStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#47505C', edge: '#C4D0DC', hardware: '#8E99A8', haft: '#3B4A3E', grip: '#2B3036', paracord: '#5E6B4C', glow: '#4ADE80' },
        epic: { blade: '#2E343D', edge: '#CFD9E3', hardware: '#6E7A88', haft: '#252A32', grip: '#1D2128', paracord: '#C93B4B', glow: '#00E5FF' },
        legendary: { blade: '#363A42', edge: '#E2E8F0', hardware: '#D4A24C', haft: '#8C7456', grip: '#3A2E24', paracord: '#D97724', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLanyard = rearPollStyle !== 'minimal';
    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        haftLen: haftLength * S,
        haftW: 0.044 * S,
        haftD: 0.068 * S,
        headH: 0.148 * S,
        headThickX: 0.056 * S,
        bladeFwdZ: headWidth * 0.62 * S,
        pollRearZ: headWidth * 0.48 * S,
        eyeW: 0.068 * S,
        eyeD: 0.088 * S,
        rBolt: 0.009 * S,
        rRing: 0.020 * S,
        hasLanyard
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85,
        weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_wpn_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matHardware = makeMat('mat_wpn_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHaft = makeMat('mat_wpn_haft', 'primary_surface', {
        color: pal.haft, roughness: 0.64, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matParacord = makeMat('mat_wpn_paracord', 'cloth_accent', {
        color: pal.paracord, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_wpn_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_edge) matByName.mat_wpn_edge.color.set(p.edge);
        if (matByName.mat_wpn_hardware) matByName.mat_wpn_hardware.color.set(p.hardware);
        if (matByName.mat_wpn_haft) matByName.mat_wpn_haft.color.set(p.haft);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_paracord) matByName.mat_wpn_paracord.color.set(p.paracord);
        if (matByName.mat_wpn_core) {
            matByName.mat_wpn_core.color.set(g);
            setDayEmissive(matByName.mat_wpn_core, g, 0.32);
            setNightEmissive(matByName.mat_wpn_core, g, 1.50);
        }
    });

    // 1. Ergonomic Tactical Grip & Pommel Breaching Lug
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matHardware, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'tomahawk_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const scaleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.gripLen * 0.72, L.rGrip * 1.95, 0.005 * S, 2, 2.4));
    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    for (const sx of [-1, 1]) {
        const gScale = makeMesh(`grip_scale_${sx > 0 ? 'l' : 'r'}`, scaleGeo, matHaft);
        gScale.position.set(sx * (L.rGrip * 0.86), 0, 0);
        animGroup.add(gScale);
        for (const sy of [-0.052 * S, 0.052 * S]) {
            const bolt = makeMesh(`grip_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.rGrip * 1.12), sy, 0);
            animGroup.add(bolt);
        }
    }
    scaleGeo.dispose();

    const bolsterY = gripRes.topY + 0.016 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.haftW * 1.32, 0.044 * S, L.haftD * 1.24, 0.010 * S, 2, 2.45));
    const bolster = markNamedPart(makeMesh('grip_index_bolster', bolsterGeo, matHardware));
    bolster.position.set(0, bolsterY, 0.006 * S);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    const pommelLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, 0.016 * S], [0.026 * S, 0.016 * S],
        [0.032 * S, -0.024 * S], [0.006 * S, -0.048 * S], [-0.022 * S, -0.026 * S]
    ], L.haftW * 0.88, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const pommelLug = markNamedPart(makeMesh('pommel_pry_lug', pommelLugGeo, matBlade));
    pommelLug.position.set(0, gripRes.pommelBottomY - 0.006 * S, 0);
    animGroup.add(pommelLug);
    pommelLugGeo.dispose();

    // 2. Sculpted Skeletonized Haft & Upper Neck Collar
    const haftStartY = bolsterY + 0.012 * S;
    const haftSpan = Math.max(0.24 * S, L.haftLen - L.gripLen);
    const headCenterY = haftStartY + haftSpan;
    const haftMidY = (haftStartY + headCenterY) * 0.5;

    const haftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.haftW, haftSpan + 0.04 * S, L.haftD, 0.012 * S, {
        segments: 2, smoothness: 2.4, taper: 1.14, taperAnchor: 'bottom'
    }), 0.08);
    const haftMesh = markNamedPart(makeMesh('tomahawk_haft', haftGeo, matHaft));
    haftMesh.position.set(0, haftMidY, 0);
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const slotH = Math.min(haftSpan * 0.56, 0.24 * S);
    for (const sx of [-1, 1]) {
        const slotGeo = makeRecessedPanel(0.016 * S, slotH, L.haftD * 0.56, 0.008 * S, 0.007 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x', omitBack: true
        });
        const slotMesh = makeMesh(`haft_recess_slot_${sx > 0 ? 'l' : 'r'}`, slotGeo, matGrip);
        slotMesh.position.set(sx * (L.haftW * 0.50 + 0.003 * S), haftMidY - 0.012 * S, 0);
        animGroup.add(slotMesh);
        slotGeo.dispose();
    }

    const wrapY0 = bolsterY + 0.026 * S;
    const wrapY1 = wrapY0 + Math.min(0.11 * S, haftSpan * 0.26);
    const wrapGeo = wrapRibbonOnSurface(() => L.haftD * 0.51, wrapY0, wrapY1, {
        turns: 3.5, samples: 40, thickness: 0.009 * S, width: 0.018 * S, embed: 0.004 * S, profile: 'strap'
    });
    const neckWrap = markNamedPart(makeMesh('haft_paracord_wrap', wrapGeo, matParacord));
    neckWrap.scale.set(0.76, 1, 1.06);
    animGroup.add(neckWrap);
    wrapGeo.dispose();

    const collarY = headCenterY - L.headH * 0.58;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW * 0.94, 0.056 * S, L.eyeD * 1.04, 0.012 * S, 2, 2.5));
    const neckCollar = markNamedPart(makeMesh('haft_neck_collar', collarGeo, matHardware));
    neckCollar.position.set(0, collarY, 0);
    animGroup.add(neckCollar);
    collarGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cBolt = makeMesh(`collar_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matEdge);
            cBolt.position.set(sx * (L.eyeW * 0.48), collarY, sz * (L.eyeD * 0.28));
            animGroup.add(cBolt);
        }
    }

    // 3. Tactical Axe Head Assembly (Eye, Bearded Cutting Bit, Honed Edge, Cheek Straps & Decal)
    const headGroup = markNamedPart(makeGroup('tomahawk_head_group'));
    headGroup.position.set(0, headCenterY, 0);
    animGroup.add(headGroup);

    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW, L.headH * 0.88, L.eyeD, 0.014 * S, 2, 2.45), 0.12);
    const eyeMesh = markNamedPart(makeMesh('axe_head_eye', eyeGeo, matBlade));
    headGroup.add(eyeMesh);
    eyeGeo.dispose();

    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW * 0.72, 0.024 * S, L.eyeD * 0.78, 0.007 * S, 2, 2.5));
    const topWedge = markNamedPart(makeMesh('axe_top_wedge', wedgeGeo, matHardware));
    topWedge.position.set(0, L.headH * 0.44 + 0.006 * S, 0);
    headGroup.add(topWedge);
    wedgeGeo.dispose();

    const bz = L.bladeFwdZ;
    const bh = L.headH;
    const bladeMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.015 * S, bh * 0.40],
        [bz * 0.56, bh * 0.52],
        [bz * 0.90, bh * 0.66],
        [bz * 0.94, bh * 0.14],
        [bz * 0.88, -bh * 0.56],
        [bz * 0.68, -bh * 0.74],
        [bz * 0.42, -bh * 0.42],
        [0.015 * S, -bh * 0.34]
    ], L.headThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
    const bladeMain = markNamedPart(makeMesh('axe_blade_main', bladeMainGeo, matBlade));
    headGroup.add(bladeMain);
    bladeMainGeo.dispose();

    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [bz * 0.76, bh * 0.60],
        [bz * 1.00, bh * 0.68],
        [bz * 1.05, bh * 0.08],
        [bz * 0.98, -bh * 0.58],
        [bz * 0.72, -bh * 0.76],
        [bz * 0.68, -bh * 0.58],
        [bz * 0.82, 0.0]
    ], L.headThickX * 0.54, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.22);
    const bladeEdge = markNamedPart(makeMesh('axe_blade_edge', edgeGeo, matEdge));
    headGroup.add(bladeEdge);
    edgeGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, bh * 0.62, L.eyeD * 0.72, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const strap = makeMesh(`axe_cheek_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matHardware);
        strap.position.set(sx * (L.eyeW * 0.49), 0, 0);
        headGroup.add(strap);

        const fullerGeo = makeRecessedPanel(0.014 * S, bh * 0.50, bz * 0.36, 0.008 * S, 0.006 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x', omitBack: true
        });
        const fuller = makeMesh(`axe_cheek_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matGrip);
        fuller.position.set(sx * (L.headThickX * 0.48 + 0.003 * S), 0.006 * S, bz * 0.44);
        headGroup.add(fuller);
        fullerGeo.dispose();

        for (const sy of [-bh * 0.20, bh * 0.20]) {
            const hBolt = makeMesh(`head_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matEdge);
            hBolt.position.set(sx * (L.eyeW * 0.56), sy, 0);
            headGroup.add(hBolt);
        }
    }
    strapGeo.dispose();

    const decalMat = makeCanvasDecal('mat_tomahawk_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.blade;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.edge;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.44, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('BREACH', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('axe_cheek_stencil', bladeMain, decalMat, [bz * 0.34, bh * 0.34], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.01 * S], parent: headGroup
    });

    // 4. Modular Rear Poll (Structure Knob: spike | hammer | minimal)
    const pz = L.pollRearZ;
    if (rearPollStyle === 'spike') {
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.015 * S, bh * 0.36],
            [-pz * 0.52, bh * 0.24],
            [-pz * 1.00, bh * 0.02],
            [-pz * 0.56, -bh * 0.24],
            [-0.015 * S, -bh * 0.30]
        ], L.headThickX * 0.76, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.18);
        const spikeMesh = markNamedPart(makeMesh('axe_rear_spike', spikeGeo, matBlade));
        headGroup.add(spikeMesh);
        spikeGeo.dispose();

        const spikeTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-pz * 0.74, bh * 0.14],
            [-pz * 1.08, bh * 0.02],
            [-pz * 0.76, -bh * 0.14]
        ], L.headThickX * 0.46, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.22);
        headGroup.add(makeMesh('axe_rear_spike_tip', spikeTipGeo, matEdge));
        spikeTipGeo.dispose();
    } else if (rearPollStyle === 'hammer') {
        const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.74, bh * 0.46, pz * 0.58, 0.010 * S, 2, 2.4));
        const hammerNeck = makeMesh('axe_hammer_neck', neckGeo, matBlade);
        hammerNeck.position.set(0, 0, -pz * 0.36);
        headGroup.add(hammerNeck);
        neckGeo.dispose();

        const headHammerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.18, bh * 0.68, pz * 0.36, 0.012 * S, 2, 2.45), 0.16);
        const hammerHead = markNamedPart(makeMesh('axe_hammer_head', headHammerGeo, matHardware));
        hammerHead.position.set(0, 0, -pz * 0.74);
        headGroup.add(hammerHead);
        headHammerGeo.dispose();

        const faceGeo = makeRecessedPanel(L.headThickX * 0.96, bh * 0.54, 0.020 * S, 0.010 * S, 0.007 * S, 0.004 * S, {
            upAxis: '-z', omitBack: true
        });
        const hammerFace = makeMesh('axe_hammer_face', faceGeo, matEdge);
        hammerFace.position.set(0, 0, -pz * 0.92);
        headGroup.add(hammerFace);
        faceGeo.dispose();
    } else {
        const pryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.78, bh * 0.56, pz * 0.38, 0.012 * S, 2, 2.5));
        const pryPoll = markNamedPart(makeMesh('axe_pry_poll', pryGeo, matHardware));
        pryPoll.position.set(0, 0, -pz * 0.34);
        headGroup.add(pryPoll);
        pryGeo.dispose();
    }

    // 5. Tactical Tritium Energy Core (core_pivot) & Skinned Paracord Lanyard (tassel_pivot)
    const coreShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW * 0.56, 0.028 * S, L.eyeD * 0.52, 0.007 * S, 2, 2.4));
    const coreShroud = makeMesh('axe_core_shroud', coreShroudGeo, matBlade);
    coreShroud.position.set(0, L.headH * 0.48 + 0.010 * S, 0);
    headGroup.add(coreShroud);
    coreShroudGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, headCenterY + L.headH * 0.48 + 0.026 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', coreGeo, matCore, false));
    coreGeo.dispose();

    if (L.hasLanyard) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 6, 12);
        const lanyardRing = makeMesh('weapon_lanyard_ring', ringGeo, matHardware);
        lanyardRing.position.set(0, gripRes.pommelBottomY - 0.044 * S, 0);
        lanyardRing.rotation.y = Math.PI * 0.5;
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.052 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('weapon_paracord_lanyard', [
            [0, 0, 0], [0.006 * S, -0.062 * S, -0.008 * S], [0.012 * S, -0.135 * S, -0.014 * S]
        ], [0.012 * S, 0.015 * S, 0.010 * S], matParacord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.55
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
        const beadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.024 * S, 0.008 * S, 2, 2.5));
        const beadMesh = makeMesh('lanyard_skull_bead', beadGeo, matHardware);
        beadMesh.position.set(0, -0.018 * S, 0);
        lanyard.bones[1].add(beadMesh);
        beadGeo.dispose();
    }

    boltGeo.dispose();

    // 6. Strongly-Bound Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headCenterY + L.headH * 0.08, L.bladeFwdZ * 1.04], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_tomahawk_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_tomahawk_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}