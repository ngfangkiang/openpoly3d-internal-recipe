// Asset: dead_mans_shoulder_plate | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted iron dread-skull pauldron with articulated lower lames, forged spikes, leather harness & skinned war-tassel.
// Designed for 1.75 m humanoid shoulder attach-point with dynamic pauldronsTier clearance and localized ember night glow.

export const meta = {
    id: 'dead_mans_shoulder_plate',
    name: "Dead Man's Shoulder Plate",
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shoulder', 'articulated_lames', 'ember_glow'],
    sceneTags: ['pauldron', 'armor', 'shoulder_plate', 'skull', 'fantasy', 'wearable', 'dreadnought'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dreadnought_crimson', options: ['dreadnought_crimson', 'bilgewater_wraith', 'gilded_reaper'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSpikes: { type: 'boolean', group: 'structure', default: true },
        hasBannerTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dreadnought Crimson', values: { colorway: 'dreadnought_crimson', pauldronsTier: 2, openAmount: 0.0, hasSpikes: true, hasBannerTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Pauldron', values: { colorway: 'dreadnought_crimson', pauldronsTier: 1, openAmount: 0.2, hasSpikes: false, hasBannerTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gilded Reaper', values: { colorway: 'gilded_reaper', pauldronsTier: 3, openAmount: 0.4, hasSpikes: true, hasBannerTassel: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bilgewater Wraith', values: { colorway: 'bilgewater_wraith', pauldronsTier: 2, openAmount: 0.2, hasSpikes: true, hasBannerTassel: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ceremonial Banner', values: { colorway: 'gilded_reaper', pauldronsTier: 1, openAmount: 0.6, hasSpikes: false, hasBannerTassel: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dreadnought_greathelm', 'bilgewater_cutlass', 'spectral_war_cloak', 'ironclad_tower_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeBeveledExtrude,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dreadnought_crimson', 'bilgewater_wraith', 'gilded_reaper'], 'dreadnought_crimson');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSpikes = options.hasSpikes !== undefined ? Boolean(options.hasSpikes) : true;
    const hasBannerTassel = options.hasBannerTassel !== undefined ? Boolean(options.hasBannerTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, openAmount, hasSpikes, hasBannerTassel, nightMode, scale: S });

    const PALETTES = {
        dreadnought_crimson: {
            iron: '#3A414A', darkIron: '#262B32', trim: '#C28F42', steel: '#9AA6B2',
            bone: '#DDD2BC', leather: '#523420', cloth: '#9E2B35', ember: '#FF5A1F'
        },
        bilgewater_wraith: {
            iron: '#2C3B42', darkIron: '#1C262B', trim: '#639C8E', steel: '#8CA8AD',
            bone: '#D2DCD6', leather: '#3B2F2A', cloth: '#255D63', ember: '#00E5FF'
        },
        gilded_reaper: {
            iron: '#453E3A', darkIron: '#2C2724', trim: '#D4A24C', steel: '#B8C4D0',
            bone: '#E8DEC8', leather: '#5A3A22', cloth: '#6E2634', ember: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.dreadnought_crimson;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });
    const tierMul = 0.88 + pauldronsTier * 0.12;

    const L = strictLayout({
        S,
        tierMul,
        domeW: 0.30 * S * tierMul,
        domeH: 0.25 * S * tierMul,
        domeThick: 0.022 * S,
        linerW: 0.275 * S * tierMul,
        linerH: 0.225 * S * tierMul,
        linerThick: 0.014 * S,
        liftY: (0.045 + (clr.shoulderArchLiftY || 0.03) * 0.45) * S,
        gorgetW: 0.15 * S * tierMul,
        gorgetH: 0.17 * S * tierMul,
        lame1W: 0.24 * S * tierMul,
        lame1H: 0.105 * S * tierMul,
        lame2W: 0.205 * S * tierMul,
        lame2H: 0.092 * S * tierMul,
        lame1PivotX: 0.115 * S * tierMul,
        lame1PivotY: -0.055 * S * tierMul,
        lame2PivotX: 0.028 * S * tierMul,
        lame2PivotY: -0.088 * S * tierMul,
        skullScale: 0.92 * S * (0.90 + pauldronsTier * 0.08),
        rRivet: 0.011 * S,
        rEye: 0.013 * S,
        tasselX: 0.055 * S * tierMul,
        tasselY: -0.095 * S * tierMul,
        tasselZ: -0.105 * S * tierMul
    });

    const matIron = makeMat('mat_armor_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_armor_dark', 'primary_surface', {
        color: pal.darkIron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_trim_brass', 'secondary_trim', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matBone = makeMat('mat_skull_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.64, metalness: 0.04,
        microKind: 'horn_bone', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_leather_strap', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.04,
        microKind: 'leather'
    });
    const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_ember_core', 'emissive_core', {
        color: pal.ember, roughness: 0.12, metalness: 0.10,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_dread_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.ember;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.bone;
        ctx.lineWidth = 10;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.25, cy + Math.sin(a) * r * 0.25);
            ctx.lineTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
            ctx.stroke();
        }
        ctx.fillStyle = pal.ember;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, transparent: true, roughness: 0.32, metalness: 0.40,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dreadnought_crimson;
        if (matByName.mat_armor_iron) matByName.mat_armor_iron.color.set(p.iron);
        if (matByName.mat_armor_dark) matByName.mat_armor_dark.color.set(p.darkIron);
        if (matByName.mat_trim_brass) matByName.mat_trim_brass.color.set(p.trim);
        if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
        if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(p.ember);
            setDayEmissive(matByName.mat_ember_core, p.ember, 0.35);
            setNightEmissive(matByName.mat_ember_core, p.ember, 1.55);
        }
        if (matByName.mat_dread_rune_decal) {
            setDayEmissive(matByName.mat_dread_rune_decal, p.ember, 0.18);
            setNightEmissive(matByName.mat_dread_rune_decal, p.ember, 1.1);
        }
    });

    // 1. Primary Pauldron Body Group (oriented so +X is outer shoulder drop, -X is inner neck guard, +Z is front)
    const domeGroup = makeGroup('pauldron_dome_assembly');
    domeGroup.position.set(0, L.liftY, 0);
    animGroup.add(domeGroup);

    // Inner padded dark leather under-cradle
    const linerGeo = makeCurvedPatch(L.linerW, L.linerH, L.linerThick, 0.34, 0.28, { segX: 16, segY: 14, oval: 0.35 });
    const linerMesh = markNamedPart(makeMesh('pauldron_liner', linerGeo, matLeather));
    linerMesh.rotation.set(-Math.PI * 0.44, 0, -0.34);
    linerMesh.position.set(0.015 * S, -0.016 * S, 0);
    domeGroup.add(linerMesh);

    // Main forged iron pauldron dome (stepped proud of liner by >= 0.016*S)
    const domeGeo = bakeConvexEdgeHighlight(
        makeCurvedPatch(L.domeW, L.domeH, L.domeThick, 0.38, 0.32, { segX: 20, segY: 16, oval: 0.32 }),
        0.14
    );
    const domeMesh = markNamedPart(makeMesh('pauldron_main_dome', domeGeo, matIron));
    domeMesh.rotation.set(-Math.PI * 0.44, 0, -0.34);
    domeMesh.position.set(0.025 * S, 0.004 * S, 0);
    domeGroup.add(domeMesh);

    // Reinforced bronze perimeter arches (front & rear)
    const rimArchPtsF = [
        [-0.085 * S * L.tierMul, 0.068 * S * L.tierMul, 0.105 * S * L.tierMul],
        [0.015 * S * L.tierMul, 0.088 * S * L.tierMul, 0.125 * S * L.tierMul],
        [0.105 * S * L.tierMul, 0.032 * S * L.tierMul, 0.105 * S * L.tierMul],
        [0.145 * S * L.tierMul, -0.052 * S * L.tierMul, 0.072 * S * L.tierMul]
    ];
    const rimFront = makeMesh('pauldron_rim_front', makeTaperedTube(rimArchPtsF, [0.013 * S, 0.016 * S, 0.015 * S, 0.012 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matTrim);
    const rimArchPtsR = rimArchPtsF.map(([x, y, z]) => [x, y, -z]);
    const rimRear = makeMesh('pauldron_rim_rear', makeTaperedTube(rimArchPtsR, [0.013 * S, 0.016 * S, 0.015 * S, 0.012 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matTrim);
    domeGroup.add(rimFront, rimRear);

    // Central dorsal forged spine ridge running back-to-front over the crown
    const spinePts = [
        [-0.015 * S * L.tierMul, 0.032 * S * L.tierMul, -0.118 * S * L.tierMul],
        [0.018 * S * L.tierMul, 0.098 * S * L.tierMul, -0.052 * S * L.tierMul],
        [0.028 * S * L.tierMul, 0.112 * S * L.tierMul, 0.0],
        [0.018 * S * L.tierMul, 0.098 * S * L.tierMul, 0.052 * S * L.tierMul],
        [-0.015 * S * L.tierMul, 0.032 * S * L.tierMul, 0.118 * S * L.tierMul]
    ];
    const spineMesh = makeMesh('pauldron_spine_ridge', makeTaperedTube(spinePts, [0.012 * S, 0.018 * S, 0.022 * S, 0.018 * S, 0.012 * S], 16, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matSteel);
    domeGroup.add(spineMesh);

    // 2. High Swept Gorget / Neck-Guard Flange (inner -X side)
    const gorgetGeo = bakeConvexEdgeHighlight(
        makeCurvedPatch(L.gorgetW, L.gorgetH, 0.018 * S, 0.24, 0.18, { segX: 12, segY: 12, oval: 0.22 }),
        0.14
    );
    const gorgetMesh = markNamedPart(makeMesh('gorget_neck_guard', gorgetGeo, matIron));
    gorgetMesh.position.set(-0.088 * S * L.tierMul, 0.092 * S * L.tierMul, 0);
    gorgetMesh.rotation.set(0, Math.PI * 0.5, 0.22);
    domeGroup.add(gorgetMesh);

    const gorgetTrimPts = [
        [-0.105 * S * L.tierMul, 0.148 * S * L.tierMul, -0.068 * S * L.tierMul],
        [-0.115 * S * L.tierMul, 0.172 * S * L.tierMul, 0],
        [-0.105 * S * L.tierMul, 0.148 * S * L.tierMul, 0.068 * S * L.tierMul]
    ];
    const gorgetTrim = makeMesh('gorget_rim_trim', makeTaperedTube(gorgetTrimPts, [0.011 * S, 0.015 * S, 0.011 * S], 10, 8, { profile: 'd_trim', normalHint: [-1, 1, 0] }), matTrim);
    domeGroup.add(gorgetTrim);

    // Etched dread rune decal on outer face of gorget
    mountSurfaceDecal('gorget_rune_decal', gorgetMesh, matRuneDecal, [0.082 * S * L.tierMul, 0.082 * S * L.tierMul], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: domeGroup
    });

    // 3. Hero Centerpiece: Sculpted Dread Skull Relief mounted on outer crown
    const skullGroup = makeGroup('dread_skull_relief');
    skullGroup.position.set(0.068 * S * L.tierMul, 0.056 * S * L.tierMul, 0.048 * S * L.tierMul);
    skullGroup.rotation.set(-0.36, 0.62, -0.26);
    domeGroup.add(skullGroup);

    const kS = L.skullScale;
    const cranium = markNamedPart(makeMesh('skull_cranium', makeSmoothBlob(0.056 * kS, { wSeg: 16, hSeg: 14, amp: 0.06, freq: 2.2, scaleX: 0.94, scaleY: 1.05, scaleZ: 0.72, seed: 17 }), matBone));
    cranium.position.set(0, 0.022 * kS, 0);
    skullGroup.add(cranium);

    const brow = makeMesh('skull_brow_ridge', makeRoundedBox(0.098 * kS, 0.024 * kS, 0.042 * kS, 0.008 * kS, 2, 2.3), matBone);
    brow.position.set(0, 0.014 * kS, 0.028 * kS);
    brow.rotation.set(0.14, 0, 0);
    skullGroup.add(brow);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const cheek = makeMesh(`skull_cheek_${tag}`, makeRoundedBox(0.032 * kS, 0.034 * kS, 0.036 * kS, 0.009 * kS, 2, 2.4), matBone);
        cheek.position.set(sgn * 0.034 * kS, -0.014 * kS, 0.022 * kS);
        cheek.rotation.set(0, sgn * 0.25, sgn * -0.18);
        skullGroup.add(cheek);

        const sock = makeMesh(`skull_eye_socket_${tag}`, makeRoundedBox(0.028 * kS, 0.022 * kS, 0.020 * kS, 0.007 * kS, 2, 2.4), matDarkIron);
        sock.position.set(sgn * 0.024 * kS, 0.002 * kS, 0.034 * kS);
        sock.rotation.set(0, sgn * 0.16, sgn * -0.18);
        skullGroup.add(sock);
    }

    const noseCavity = makeMesh('skull_nasal_cavity', makeFaceted(makeRoundedBox(0.016 * kS, 0.022 * kS, 0.016 * kS, 0.004 * kS, 2, 2.2)), matDarkIron);
    noseCavity.position.set(0, -0.018 * kS, 0.038 * kS);
    skullGroup.add(noseCavity);

    const jawPlate = makeMesh('skull_jaw_plate', makeRoundedBox(0.072 * kS, 0.036 * kS, 0.042 * kS, 0.009 * kS, 2, 2.3, 0.82), matIron);
    jawPlate.position.set(0, -0.044 * kS, 0.020 * kS);
    skullGroup.add(jawPlate);

    const jawTrim = makeMesh('skull_jaw_trim', makeRoundedBox(0.078 * kS, 0.012 * kS, 0.046 * kS, 0.004 * kS, 2, 2.3), matTrim);
    jawTrim.position.set(0, -0.058 * kS, 0.021 * kS);
    skullGroup.add(jawTrim);

    // Energy Core Pivot for Glowing Dread Eyes
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', skullGroup, [0, 0.002 * kS, 0.042 * kS], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] },
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0.003 * S, bobHz: 1.2 }
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const eyeMesh = makeMesh(`skull_ember_eye_${tag}`, makeFaceted(new THREE.OctahedronGeometry(L.rEye, 0)), matEmber, false);
        eyeMesh.position.set(sgn * 0.024 * kS, 0, 0.004 * kS);
        eyeMesh.scale.set(1.15, 0.78, 0.72);
        corePivot.add(eyeMesh);
    }

    // 4. Articulated Cascading Lower Lames (Upper Lame -> Lower Lame, controlled by openAmount via makeOffsetGroup)
    const lame1Pivot = markNamedPart(mountPivotAtLocal('lame_upper_pivot', domeGroup, [L.lame1PivotX, L.lame1PivotY, 0], {
        role: 'armor_lame', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-10, 42] }
    }));
    const lame1Offset = makeOffsetGroup(lame1Pivot, 'lame_upper_offset', { rot: [0, 0, openAmount * 0.42] });

    const lame1Geo = bakeConvexEdgeHighlight(
        makeCurvedPatch(L.lame1W, L.lame1H, 0.018 * S, 0.36, 0.14, { segX: 16, segY: 8, oval: 0.18 }),
        0.12
    );
    const lame1Mesh = markNamedPart(makeMesh('lame_upper_plate', lame1Geo, matIron));
    lame1Mesh.position.set(0.022 * S, -0.042 * S * L.tierMul, 0);
    lame1Mesh.rotation.set(0, Math.PI * 0.5, -0.18);
    lame1Offset.add(lame1Mesh);

    const lame1TrimPts = [
        [0.016 * S, -0.078 * S * L.tierMul, -0.105 * S * L.tierMul],
        [0.044 * S, -0.088 * S * L.tierMul, 0],
        [0.016 * S, -0.078 * S * L.tierMul, 0.105 * S * L.tierMul]
    ];
    const lame1Trim = makeMesh('lame_upper_trim', makeTaperedTube(lame1TrimPts, [0.009 * S, 0.012 * S, 0.009 * S], 12, 6, { profile: 'd_trim', normalHint: [1, 0, 0] }), matTrim);
    lame1Offset.add(lame1Trim);

    const lame2Pivot = markNamedPart(mountPivotAtLocal('lame_lower_pivot', lame1Offset, [L.lame2PivotX, L.lame2PivotY, 0], {
        role: 'armor_lame', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-8, 36] }
    }));
    const lame2Offset = makeOffsetGroup(lame2Pivot, 'lame_lower_offset', { rot: [0, 0, openAmount * 0.34] });

    const lame2Geo = bakeConvexEdgeHighlight(
        makeCurvedPatch(L.lame2W, L.lame2H, 0.016 * S, 0.34, 0.12, { segX: 14, segY: 8, oval: 0.22 }),
        0.12
    );
    const lame2Mesh = markNamedPart(makeMesh('lame_lower_plate', lame2Geo, matDarkIron));
    lame2Mesh.position.set(0.014 * S, -0.042 * S * L.tierMul, 0);
    lame2Mesh.rotation.set(0, Math.PI * 0.5, -0.14);
    lame2Offset.add(lame2Mesh);

    const lame2TrimPts = [
        [0.006 * S, -0.076 * S * L.tierMul, -0.088 * S * L.tierMul],
        [0.032 * S, -0.084 * S * L.tierMul, 0],
        [0.006 * S, -0.076 * S * L.tierMul, 0.088 * S * L.tierMul]
    ];
    const lame2Trim = makeMesh('lame_lower_trim', makeTaperedTube(lame2TrimPts, [0.008 * S, 0.011 * S, 0.008 * S], 12, 6, { profile: 'd_trim', normalHint: [1, 0, 0] }), matTrim);
    lame2Offset.add(lame2Trim);

    // 5. Optional Asymmetric Forged Crown Spikes & Collars (structure knob: hasSpikes)
    if (hasSpikes) {
        const collarGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.024 * S, 0.009 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]
        ], 10);
        const spikeSpecs = [
            { name: 'crown_main', base: [0.015 * S * L.tierMul, 0.095 * S * L.tierMul, -0.012 * S], tip: [-0.028 * S * L.tierMul, 0.235 * S * L.tierMul, -0.032 * S], r0: 0.017 * S, mat: matSteel },
            { name: 'crown_rear', base: [-0.008 * S * L.tierMul, 0.072 * S * L.tierMul, -0.078 * S * L.tierMul], tip: [-0.045 * S * L.tierMul, 0.168 * S * L.tierMul, -0.145 * S * L.tierMul], r0: 0.014 * S, mat: matBone },
            { name: 'outer_horn', base: [0.095 * S * L.tierMul, 0.035 * S * L.tierMul, -0.042 * S * L.tierMul], tip: [0.215 * S * L.tierMul, 0.112 * S * L.tierMul, -0.072 * S * L.tierMul], r0: 0.015 * S, mat: matSteel },
            { name: 'front_fang', base: [0.048 * S * L.tierMul, 0.078 * S * L.tierMul, 0.078 * S * L.tierMul], tip: [0.095 * S * L.tierMul, 0.158 * S * L.tierMul, 0.135 * S * L.tierMul], r0: 0.013 * S, mat: matBone }
        ];
        for (const sp of spikeSpecs) {
            const mid = [
                (sp.base[0] + sp.tip[0]) * 0.5 + 0.012 * S,
                (sp.base[1] + sp.tip[1]) * 0.5 + 0.010 * S,
                (sp.base[2] + sp.tip[2]) * 0.5
            ];
            const spMesh = makeMesh(`spike_${sp.name}`, makeTaperedTube([sp.base, mid, sp.tip], [sp.r0, sp.r0 * 0.58, 0.0025 * S], 10, 8), sp.mat);
            const colMesh = makeMesh(`spike_collar_${sp.name}`, collarGeo, matTrim);
            colMesh.position.set(sp.base[0], sp.base[1] - 0.006 * S, sp.base[2]);
            const dir = new THREE.Vector3(sp.tip[0] - sp.base[0], sp.tip[1] - sp.base[1], sp.tip[2] - sp.base[2]).normalize();
            colMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
            domeGroup.add(spMesh, colMesh);
        }
    }

    // 6. Sculpted Leather Harness Straps & Heavy Brass Roller Buckle (Front & Back 3/4 grounding)
    const frontStrapPts = [
        [-0.075 * S * L.tierMul, 0.032 * S * L.tierMul, 0.092 * S * L.tierMul],
        [-0.125 * S * L.tierMul, -0.038 * S * L.tierMul, 0.118 * S * L.tierMul],
        [-0.165 * S * L.tierMul, -0.112 * S * L.tierMul, 0.105 * S * L.tierMul]
    ];
    const rearStrapPts = [
        [-0.075 * S * L.tierMul, 0.032 * S * L.tierMul, -0.092 * S * L.tierMul],
        [-0.125 * S * L.tierMul, -0.038 * S * L.tierMul, -0.118 * S * L.tierMul],
        [-0.165 * S * L.tierMul, -0.112 * S * L.tierMul, -0.105 * S * L.tierMul]
    ];
    const frontStrap = makeMesh('strap_chest_front', makeTaperedTube(frontStrapPts, [0.018 * S, 0.018 * S, 0.016 * S], 12, 6, { profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1] }), matLeather);
    const rearStrap = makeMesh('strap_back_harness', makeTaperedTube(rearStrapPts, [0.018 * S, 0.018 * S, 0.016 * S], 12, 6, { profile: 'strap', aspect: 0.34, normalHint: [0, 0, -1] }), matLeather);
    domeGroup.add(frontStrap, rearStrap);

    const bucklePts = [[-0.022 * S, -0.016 * S], [0.022 * S, -0.016 * S], [0.022 * S, 0.016 * S], [-0.022 * S, 0.016 * S]];
    const buckleHole = [[-0.012 * S, -0.008 * S], [0.012 * S, -0.008 * S], [0.012 * S, 0.008 * S], [-0.012 * S, 0.008 * S]];
    const buckleGeo = makeBeveledExtrude(bucklePts, 0.010 * S, 0.0025 * S, { holes: [buckleHole], cornerRadius: 0.004 * S });
    const buckleMesh = makeMesh('strap_buckle_front', buckleGeo, matTrim);
    buckleMesh.position.set(-0.128 * S * L.tierMul, -0.044 * S * L.tierMul, 0.122 * S * L.tierMul);
    buckleMesh.rotation.set(0.28, -0.32, 0.56);
    const bucklePin = makeMesh('strap_buckle_pin', makeRoundedBox(0.026 * S, 0.006 * S, 0.006 * S, 0.002 * S, 2, 2.2), matSteel);
    bucklePin.position.copy(buckleMesh.position);
    bucklePin.rotation.copy(buckleMesh.rotation);
    domeGroup.add(buckleMesh, bucklePin);

    // 7. Chunky 1.5x Brass Dome Rivets across Main Dome & Lames
    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet * 0.92, L.rRivet * 0.55], [L.rRivet * 0.45, L.rRivet * 0.90], [0, L.rRivet]
    ], 8);
    const domeRivets = [
        { pos: [-0.052 * S * L.tierMul, 0.068 * S * L.tierMul, 0.095 * S * L.tierMul], rot: [0.65, 0, 0.35] },
        { pos: [-0.052 * S * L.tierMul, 0.068 * S * L.tierMul, -0.095 * S * L.tierMul], rot: [-0.65, 0, 0.35] },
        { pos: [0.082 * S * L.tierMul, 0.036 * S * L.tierMul, -0.098 * S * L.tierMul], rot: [-0.72, 0, -0.45] },
        { pos: [0.118 * S * L.tierMul, -0.018 * S * L.tierMul, 0.088 * S * L.tierMul], rot: [0.62, 0, -0.78] }
    ];
    domeRivets.forEach((rv, idx) => {
        const m = makeMesh(`rivet_dome_${idx + 1}`, rivetGeo, matTrim);
        m.position.set(rv.pos[0], rv.pos[1], rv.pos[2]);
        m.rotation.set(rv.rot[0], rv.rot[1], rv.rot[2]);
        domeGroup.add(m);
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const r1 = makeMesh(`rivet_lame1_${tag}`, rivetGeo, matTrim);
        r1.position.set(0.034 * S, -0.055 * S * L.tierMul, sgn * 0.082 * S * L.tierMul);
        r1.rotation.set(sgn * 0.42, 0, -Math.PI * 0.45);
        lame1Offset.add(r1);
    }

    // 8. Optional Skinned Tattered War-Tassel & Rear D-Ring (structure knob: hasBannerTassel)
    if (hasBannerTassel) {
        const ringBracket = makeMesh('tassel_ring_bracket', makeRoundedBox(0.032 * S, 0.028 * S, 0.022 * S, 0.006 * S, 2, 2.3), matTrim);
        ringBracket.position.set(L.tasselX, L.tasselY + 0.012 * S, L.tasselZ);
        domeGroup.add(ringBracket);

        const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', domeGroup, [L.tasselX, L.tasselY, L.tasselZ], {
            role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: [-25, 25] }
        }));
        const tasselPts = [
            [0, 0, 0],
            [0.012 * S, -0.095 * S, -0.018 * S],
            [0.022 * S, -0.195 * S, -0.032 * S],
            [0.016 * S, -0.285 * S, -0.022 * S]
        ];
        const tasselRig = makeSkinnedTube('war_tassel_banner', tasselPts, [0.028 * S, 0.036 * S, 0.032 * S, 0.012 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', pinRoot: true, parent: tasselPivot,
            profile: 'ribbon', aspect: 0.22, normalHint: [0, 0, -1], tubularSeg: 14, radialSeg: 8
        });
        if (tasselRig && tasselRig.tipBone) {
            const tipWeight = makeMesh('tassel_brass_tip', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matTrim);
            tipWeight.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
            tasselRig.tipBone.add(tipWeight);
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('ember_fx', corePivot, [0, 0, 0.020 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([domeMesh, gorgetMesh, skullGroup], { name: 'col_pauldron_dome', type: 'box', parentNode: domeGroup, pad: 0.012 * S, layer: 'equipment' });
    addAutoCollider([lame1Mesh, lame2Mesh], { name: 'col_pauldron_lames', type: 'box', parentNode: lame1Pivot, pad: 0.010 * S, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}