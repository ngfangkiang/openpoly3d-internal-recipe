// Asset: berserker_shoulder_guard | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Asymmetric Nordic/Berserker pauldron harness with articulated lames, optional bone spikes, torso-conformed straps, and skinned war-pelt drape.
// Coordinates: socket_back_mount space (mounting face z=0 facing -Z, outer face +Z, anatomical Left = -X, anatomical Right = +X).

export const meta = {
    id: 'berserker_shoulder_guard',
    name: 'Berserker Shoulder Guard',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'articulated_pauldrons'],
    sceneTags: ['pauldron', 'shoulder_guard', 'berserker', 'viking', 'armor', 'wearable', 'back_mount'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'blood_iron', options: ['blood_iron', 'frost_jarl', 'ash_bone'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        hasSpikes: { type: 'boolean', group: 'structure', default: true },
        flareAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Blood Iron Berserker', values: { colorway: 'blood_iron', pauldronsTier: 2, scale: 1.0, strapMode: 'worn', hasSpikes: true, flareAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Light Raider Guard', values: { colorway: 'ash_bone', pauldronsTier: 1, scale: 0.85, strapMode: 'tucked', hasSpikes: false, flareAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Frost Jarl Juggernaut', values: { colorway: 'frost_jarl', pauldronsTier: 3, scale: 1.15, strapMode: 'worn', hasSpikes: true, flareAmount: 0.2, nightMode: false } },
        night_or_state: { label: 'Runic Rage Flare', values: { colorway: 'blood_iron', pauldronsTier: 2, scale: 1.05, strapMode: 'worn', hasSpikes: true, flareAmount: 0.6, nightMode: true } },
        alt_silhouette: { label: 'Tucked Bone Mantle', values: { colorway: 'ash_bone', pauldronsTier: 2, scale: 0.95, strapMode: 'tucked', hasSpikes: true, flareAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['berserker_horned_helm', 'nordic_bearded_axe', 'wolf_pelt_war_cloak', 'iron_studded_buckler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        makeRoundedBox, makeCurvedPatch, makeRecessedPanel, makeSmoothBlob, makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['blood_iron', 'frost_jarl', 'ash_bone'], 'blood_iron');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const hasSpikes = options.hasSpikes !== undefined ? Boolean(options.hasSpikes) : true;
    const flareAmount = clamp(options.flareAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, pauldronsTier, scale: S, strapMode, hasSpikes, flareAmount, nightMode });

    const PALETTES = {
        blood_iron: { iron: '#3A414A', trim: '#C68B3C', leather: '#5A3622', fur: '#5E4B3C', bone: '#E8DEC8', core: '#FF5A2C', rune: '#FF9E2C' },
        frost_jarl: { iron: '#7C8B9B', trim: '#B8C4D0', leather: '#3B4856', fur: '#DDE6EE', bone: '#EFF3F7', core: '#00E5FF', rune: '#66F0FF' },
        ash_bone: { iron: '#4B4845', trim: '#A8824B', leather: '#6B4930', fur: '#7A6A58', bone: '#DFCFAF', core: '#FF9E2C', rune: '#FFD27A' }
    };
    const pal = PALETTES[colorway] || PALETTES.blood_iron;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'orc_monster' });
    const clr = evalWearableClearance('cape_gear', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.02 });
    const tierMul = 0.88 + (pauldronsTier - 1) * 0.14;

    const L = strictLayout({
        S,
        tierMul,
        collarHalfW: Math.max(0.20 * S, (clr.collarHalfW || 0.24) * S),
        shoulderArchY: Math.max(0.05 * S, (clr.shoulderArchLiftY || 0.065) * S),
        backClearZ: Math.max(0.05 * S, (clr.backClearZ || 0.058) * S),
        torsoHalfW: (clr.torsoHalfW || 0.20) * S,
        torsoDepth: (clr.torsoDepth || 0.23) * S,
        yokeW: Math.max(0.38 * S, (clr.collarHalfW || 0.24) * 1.72 * S),
        yokeH: 0.12 * S,
        yokeD: 0.048 * S,
        domeW: 0.27 * S * tierMul,
        domeH: 0.21 * S * tierMul,
        domeThick: 0.024 * S,
        lameStepR: 0.014 * S,
        lameDropY: 0.062 * S * tierMul,
        rightCapW: 0.175 * S * tierMul,
        rightCapH: 0.135 * S * tierMul,
        peltW: 0.34 * S,
        peltH: 0.42 * S,
        rRivet: 0.011 * S,
        rCore: 0.032 * S,
        rSpikeBase: 0.024 * S * tierMul,
        rSpikeTip: 0.004 * S,
        flareRad: flareAmount * (32 * Math.PI / 180)
    });

    const matIron = makeMat('mat_berserker_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_berserker_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        weathering: 'subtle'
    });
    const matLeather = makeMat('mat_berserker_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04,
        microKind: 'leather', weathering: 'subtle'
    });
    const matFur = makeMat('mat_berserker_fur', 'cloth_accent', {
        color: pal.fur, roughness: 0.90, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matBone = makeMat('mat_berserker_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.52, metalness: 0.04,
        microKind: 'horn_bone'
    });
    const matCore = makeMat('mat_berserker_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_berserker_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.rune;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.72);
        ctx.lineTo(cx, cy + rOuter * 0.72);
        ctx.moveTo(cx - rOuter * 0.42, cy - rOuter * 0.34);
        ctx.lineTo(cx, cy - rOuter * 0.72);
        ctx.lineTo(cx + rOuter * 0.42, cy - rOuter * 0.34);
        ctx.moveTo(cx - rOuter * 0.38, cy + rOuter * 0.10);
        ctx.lineTo(cx + rOuter * 0.38, cy - rOuter * 0.22);
        ctx.moveTo(cx - rOuter * 0.32, cy + rOuter * 0.46);
        ctx.lineTo(cx, cy + rOuter * 0.12);
        ctx.lineTo(cx + rOuter * 0.32, cy + rOuter * 0.46);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.25,
        emissive: pal.rune,
        emissiveIntensity: nightMode ? 1.25 : 0.12,
        dayEmissive: pal.rune,
        dayEmissiveIntensity: 0.12,
        nightEmissive: pal.rune,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.blood_iron;
        if (matByName.mat_berserker_iron) matByName.mat_berserker_iron.color.set(p.iron);
        if (matByName.mat_berserker_trim) matByName.mat_berserker_trim.color.set(p.trim);
        if (matByName.mat_berserker_leather) matByName.mat_berserker_leather.color.set(p.leather);
        if (matByName.mat_berserker_fur) matByName.mat_berserker_fur.color.set(p.fur);
        if (matByName.mat_berserker_bone) matByName.mat_berserker_bone.color.set(p.bone);
        if (matByName.mat_berserker_core) {
            matByName.mat_berserker_core.color.set(p.core);
            setDayEmissive(matByName.mat_berserker_core, p.core, 0.22);
            setNightEmissive(matByName.mat_berserker_core, p.core, 1.45);
        }
        if (matByName.mat_berserker_rune_decal) {
            setDayEmissive(matByName.mat_berserker_rune_decal, p.rune, 0.12);
            setNightEmissive(matByName.mat_berserker_rune_decal, p.rune, 1.25);
        }
    });

    // ---- 1. Central Dorsal Collar Clasp & Harness Yoke (z=0 mounting face -> +Z outer back) ----
    const collarClaspPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.shoulderArchY * 0.5, L.backClearZ], {
        role: 'collar_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    const yokeBar = markNamedPart(makeMesh('harness_yoke_bar', makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.016 * S, 2, 2.4), matLeather));
    collarClaspPivot.add(yokeBar);

    const mountPad = makeMesh('harness_mount_pad', makeRoundedBox(L.yokeW * 0.72, L.yokeH * 0.85, 0.028 * S, 0.008 * S, 2, 2.3), matLeather);
    mountPad.position.set(0, 0, -L.yokeD * 0.55);
    collarClaspPivot.add(mountPad);

    const backPlate = markNamedPart(makeMesh('dorsal_clasp_plate', makeRecessedPanel(0.16 * S, 0.15 * S, 0.032 * S, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matIron));
    backPlate.position.set(0, 0, L.yokeD * 0.52);
    collarClaspPivot.add(backPlate);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarClaspPivot, [0, 0, L.yokeD * 0.52 + 0.018 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('dorsal_rune_gem', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false));

    for (const [idx, sgn] of [-1, 1].entries()) {
        const archPts = [
            [sgn * L.yokeW * 0.34, L.yokeH * 0.25, 0],
            [sgn * L.collarHalfW * 0.78, L.shoulderArchY * 0.85, -0.04 * S],
            [sgn * L.collarHalfW * 1.02, L.shoulderArchY * 0.45, -0.095 * S]
        ];
        const archMesh = makeMesh(`shoulder_bridge_${idx === 0 ? 'l' : 'r'}`, makeTaperedTube(archPts, [0.024 * S, 0.022 * S, 0.020 * S], 10, 8, { profile: 'strap', aspect: 0.48 }), matLeather);
        collarClaspPivot.add(archMesh);

        for (const [rIdx, ry] of [-0.036 * S, 0.036 * S].entries()) {
            const stud = makeMesh(`yoke_rivet_${idx}_${rIdx}`, makeRoundedBox(L.rRivet * 1.8, L.rRivet * 1.8, L.rRivet * 1.4, L.rRivet * 0.45, 2, 2.4), matTrim);
            stud.position.set(sgn * (L.yokeW * 0.38), ry, L.yokeD * 0.48);
            collarClaspPivot.add(stud);
        }
    }

    // ---- 2. Anatomical Left Hero Berserker Pauldron (-X in socket_back_mount space) ----
    const pauldronLPivot = markNamedPart(mountPivotAtLocal('pauldron_l_pivot', collarClaspPivot, [-L.collarHalfW, L.shoulderArchY * 0.42, -0.085 * S], {
        role: 'pauldron_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-45, 10] }
    }));
    const pauldronLOffset = makeOffsetGroup(pauldronLPivot, 'pauldron_l_flare_offset', { rot: [0, 0, -L.flareRad], pos: [0, 0, 0] });

    const domeLGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.domeW, L.domeH, L.domeThick, 2.35, 1.55, { segX: 12, segY: 10, oval: 0.42 }), 0.14);
    const domeL = markNamedPart(makeMesh('pauldron_l_dome', domeLGeo, matIron));
    domeL.position.set(-0.068 * S * L.tierMul, 0.024 * S, 0);
    domeL.rotation.set(0, -Math.PI * 0.5, 0.24);
    pauldronLOffset.add(domeL);

    const trimBandL = makeMesh('pauldron_l_rim_trim', makeCurvedPatch(L.domeW * 1.03, 0.034 * S, L.domeThick * 1.28, 2.35, 0.35, { segX: 12, segY: 4, oval: 0.15 }), matTrim);
    trimBandL.position.set(-0.078 * S * L.tierMul, -0.056 * S * L.tierMul, 0);
    trimBandL.rotation.set(0, -Math.PI * 0.5, 0.24);
    pauldronLOffset.add(trimBandL);

    const topCrestL = makeMesh('pauldron_l_ridge_crest', makeRoundedBox(0.032 * S, 0.042 * S * L.tierMul, L.domeW * 0.72, 0.010 * S, 2, 2.3), matTrim);
    topCrestL.position.set(-0.042 * S * L.tierMul, 0.105 * S * L.tierMul, 0);
    topCrestL.rotation.set(0, 0, 0.35);
    pauldronLOffset.add(topCrestL);

    for (let i = 0; i < 2; i++) {
        const step = i + 1;
        const lameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.domeW * (0.94 - i * 0.10), 0.088 * S * L.tierMul, L.domeThick * 0.85, 2.15, 0.85, { segX: 10, segY: 6, oval: 0.22 }), 0.12);
        const lame = markNamedPart(makeMesh(`pauldron_l_lame_${step}`, lameGeo, i === 0 ? matIron : matLeather));
        lame.position.set(-0.082 * S * L.tierMul - step * L.lameStepR, -0.032 * S * L.tierMul - step * L.lameDropY, 0);
        lame.rotation.set(0, -Math.PI * 0.5, 0.16 - i * 0.06);
        pauldronLOffset.add(lame);
    }

    for (let i = 0; i < 5; i++) {
        const ang = -0.68 + i * 0.34;
        const riv = makeMesh(`pauldron_l_rivet_${i + 1}`, makeRoundedBox(L.rRivet * 1.9, L.rRivet * 1.9, L.rRivet * 1.6, L.rRivet * 0.45, 2, 2.5), matTrim);
        riv.position.set(-0.108 * S * L.tierMul, -0.035 * S * L.tierMul + Math.cos(ang) * 0.018 * S, Math.sin(ang) * L.domeW * 0.38);
        pauldronLOffset.add(riv);
    }

    // Fur mantle clusters framing the left pauldron collar
    for (let i = 0; i < 4; i++) {
        const fz = (-0.09 + i * 0.06) * S * L.tierMul;
        const furBlob = makeMesh(`pauldron_l_fur_${i + 1}`, makeSmoothBlob(0.056 * S * L.tierMul, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 3.1, scaleX: 1.05, scaleY: 0.82, scaleZ: 1.12, seed: 11 + i }), matFur);
        furBlob.position.set(-0.018 * S, 0.086 * S * L.tierMul - Math.abs(fz) * 0.18, fz);
        furBlob.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12);
        pauldronLOffset.add(furBlob);
    }

    if (hasSpikes) {
        const spikeSpecs = [
            { name: 'pauldron_l_horn_main', base: [-0.075 * S * L.tierMul, 0.095 * S * L.tierMul, 0.01 * S], mid: [-0.145 * S * L.tierMul, 0.175 * S * L.tierMul, 0.02 * S], tip: [-0.125 * S * L.tierMul, 0.255 * S * L.tierMul, 0.035 * S], r0: L.rSpikeBase * 1.15, mat: matBone },
            { name: 'pauldron_l_spike_front', base: [-0.098 * S * L.tierMul, 0.045 * S * L.tierMul, -0.065 * S * L.tierMul], mid: [-0.155 * S * L.tierMul, 0.085 * S * L.tierMul, -0.095 * S * L.tierMul], tip: [-0.195 * S * L.tierMul, 0.125 * S * L.tierMul, -0.115 * S * L.tierMul], r0: L.rSpikeBase * 0.82, mat: matTrim },
            { name: 'pauldron_l_spike_rear', base: [-0.098 * S * L.tierMul, 0.042 * S * L.tierMul, 0.068 * S * L.tierMul], mid: [-0.152 * S * L.tierMul, 0.082 * S * L.tierMul, 0.102 * S * L.tierMul], tip: [-0.188 * S * L.tierMul, 0.122 * S * L.tierMul, 0.125 * S * L.tierMul], r0: L.rSpikeBase * 0.82, mat: matTrim }
        ];
        for (const sp of spikeSpecs) {
            const spMesh = markNamedPart(makeMesh(sp.name, makeTaperedTube([sp.base, sp.mid, sp.tip], [sp.r0, sp.r0 * 0.52, L.rSpikeTip], 10, 8), sp.mat));
            pauldronLOffset.add(spMesh);
        }
    }

    // Runic war-sigil decal conformed onto the outer left pauldron dome
    mountSurfaceDecal('pauldron_l_rune_decal', domeL, matRuneDecal, [0.115 * S * L.tierMul, 0.115 * S * L.tierMul], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: pauldronLOffset
    });

    // Asymmetric hanging leather & fur trophy tassel on left pauldron
    const trophyRing = makeMesh('pauldron_l_trophy_ring', new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16), matTrim);
    trophyRing.position.set(-0.095 * S * L.tierMul, -0.145 * S * L.tierMul, 0.068 * S * L.tierMul);
    trophyRing.rotation.set(0, Math.PI * 0.25, 0);
    pauldronLOffset.add(trophyRing);

    const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', pauldronLOffset, [-0.098 * S * L.tierMul, -0.155 * S * L.tierMul, 0.072 * S * L.tierMul], {
        role: 'tassel_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 35], z: [-25, 25] }
    }));
    const tasselRig = makeSkinnedTube('pauldron_l_trophy_tassel', [
        [0, 0, 0],
        [-0.012 * S, -0.075 * S, 0.015 * S],
        [-0.022 * S, -0.155 * S, 0.028 * S],
        [-0.018 * S, -0.225 * S, 0.032 * S]
    ], [0.016 * S, 0.024 * S, 0.020 * S, 0.007 * S], matFur, {
        boneCount: 3, bonePrefix: 'tassel_', parent: tasselPivot, pinRoot: true, tubularSeg: 10, radialSeg: 8
    });
    for (const b of tasselRig.bones) {
        registerJoint(b, { role: 'tassel_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-25, 25] } });
    }

    // ---- 3. Anatomical Right Counter-Guard (+X in socket_back_mount space) ----
    const pauldronRPivot = markNamedPart(mountPivotAtLocal('pauldron_r_pivot', collarClaspPivot, [L.collarHalfW, L.shoulderArchY * 0.36, -0.085 * S], {
        role: 'pauldron_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-10, 45] }
    }));
    const pauldronROffset = makeOffsetGroup(pauldronRPivot, 'pauldron_r_flare_offset', { rot: [0, 0, L.flareRad], pos: [0, 0, 0] });

    const capRGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.rightCapW, L.rightCapH, L.domeThick * 0.88, 2.05, 1.35, { segX: 10, segY: 8, oval: 0.36 }), 0.12);
    const capR = markNamedPart(makeMesh('pauldron_r_cap', capRGeo, matLeather));
    capR.position.set(0.052 * S * L.tierMul, 0.008 * S, 0);
    capR.rotation.set(0, Math.PI * 0.5, -0.22);
    pauldronROffset.add(capR);

    const trimR = makeMesh('pauldron_r_iron_band', makeCurvedPatch(L.rightCapW * 1.02, 0.044 * S, L.domeThick * 1.05, 2.05, 0.45, { segX: 10, segY: 4, oval: 0.2 }), matIron);
    trimR.position.set(0.060 * S * L.tierMul, -0.042 * S * L.tierMul, 0);
    trimR.rotation.set(0, Math.PI * 0.5, -0.22);
    pauldronROffset.add(trimR);

    for (let i = 0; i < 3; i++) {
        const ang = -0.45 + i * 0.45;
        const riv = makeMesh(`pauldron_r_rivet_${i + 1}`, makeRoundedBox(L.rRivet * 1.7, L.rRivet * 1.7, L.rRivet * 1.5, L.rRivet * 0.4, 2, 2.4), matTrim);
        riv.position.set(0.082 * S * L.tierMul, -0.036 * S * L.tierMul, Math.sin(ang) * L.rightCapW * 0.36);
        pauldronROffset.add(riv);
    }

    for (let i = 0; i < 2; i++) {
        const fz = (-0.045 + i * 0.09) * S * L.tierMul;
        const furR = makeMesh(`pauldron_r_fur_${i + 1}`, makeSmoothBlob(0.044 * S * L.tierMul, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.0, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.1, seed: 31 + i }), matFur);
        furR.position.set(0.015 * S, 0.062 * S * L.tierMul, fz);
        pauldronROffset.add(furR);
    }

    if (hasSpikes) {
        const spR = markNamedPart(makeMesh('pauldron_r_stud_spike', makeTaperedTube([
            [0.056 * S * L.tierMul, 0.042 * S * L.tierMul, 0],
            [0.105 * S * L.tierMul, 0.082 * S * L.tierMul, 0.01 * S],
            [0.132 * S * L.tierMul, 0.112 * S * L.tierMul, 0.015 * S]
        ], [L.rSpikeBase * 0.78, L.rSpikeBase * 0.42, L.rSpikeTip], 8, 8), matTrim));
        pauldronROffset.add(spR);
    }

    // ---- 4. Torso-Conformed Cross-Chest Leather Straps (strapMode: 'worn' vs 'tucked') ----
    if (strapMode === 'worn') {
        const strapA = markNamedPart(makeMesh('harness_strap_cross_l', makeTorsoConformedStrap(clr,
            [-L.collarHalfW * 0.85, L.shoulderArchY * 0.48, -0.075 * S],
            [L.torsoHalfW * 0.82, -0.22 * S, -0.015 * S],
            { mode: 'cross_chest', strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: true }
        ), matLeather));
        const strapB = markNamedPart(makeMesh('harness_strap_over_r', makeTorsoConformedStrap(clr,
            [L.collarHalfW * 0.82, L.shoulderArchY * 0.42, -0.075 * S],
            [-L.torsoHalfW * 0.78, -0.22 * S, -0.015 * S],
            { mode: 'cross_chest', strapWidth: 0.036 * S, strapThick: 0.011 * S, inBackMountSpace: true }
        ), matLeather));
        animGroup.add(strapA, strapB);

        const chestBuckle = markNamedPart(makeMesh('chest_strap_buckle', makeRoundedBox(0.072 * S, 0.068 * S, 0.022 * S, 0.008 * S, 2, 2.4), matTrim));
        chestBuckle.position.set(0, -0.065 * S, -L.torsoDepth - 0.018 * S);
        animGroup.add(chestBuckle);
    } else {
        for (const [idx, sgn] of [-1, 1].entries()) {
            const clasp = makeMesh(`tucked_strap_clasp_${idx === 0 ? 'l' : 'r'}`, makeRoundedBox(0.042 * S, 0.056 * S, 0.024 * S, 0.007 * S, 2, 2.3), matTrim);
            clasp.position.set(sgn * L.yokeW * 0.28, -L.yokeH * 0.52, -0.012 * S);
            collarClaspPivot.add(clasp);
        }
    }

    // ---- 5. Rigid-Soft Decoupled War-Pelt Half-Cape (cape_pivot -> cape_1..3_bone) ----
    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarClaspPivot, [0, -L.yokeH * 0.34, L.yokeD * 0.35], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));
    const peltGeo = makeSubdividedSheet(L.peltW, L.peltH, 0.012 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.74, bottomWidthRatio: 1.08,
        curveZ: 0.055 * S, wrapCurvX: 1.15, pleatAmp: 0.014 * S, pleatCount: 4, centered: false
    });
    const capeRig = bindAutoSkinByAxis('berserker_war_pelt', peltGeo, matFur, {
        boneCount: 3, bonePrefix: 'cape_', axis: 'y', invert: true, pinRoot: true, parent: capePivot
    });
    if (capeRig && capeRig.mesh) {
        capeRig.mesh.receiveShadow = false;
        markNamedPart(capeRig.mesh);
    }
    for (const b of capeRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] } });
    }

    // ---- 6. Standard Socket & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addCollider({ name: 'col_harness_yoke', type: 'box', parentNode: collarClaspPivot, center: [0, 0, 0], halfExtents: [L.yokeW * 0.52, L.yokeH * 0.7, 0.06 * S], layer: 'equipment' });
    addCollider({ name: 'col_pauldron_l', type: 'box', parentNode: pauldronLPivot, center: [-0.08 * S * L.tierMul, -0.02 * S, 0], halfExtents: [0.11 * S * L.tierMul, 0.16 * S * L.tierMul, L.domeW * 0.52], layer: 'equipment' });
    addCollider({ name: 'col_pauldron_r', type: 'box', parentNode: pauldronRPivot, center: [0.06 * S * L.tierMul, -0.01 * S, 0], halfExtents: [0.08 * S * L.tierMul, 0.10 * S * L.tierMul, L.rightCapW * 0.52], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}