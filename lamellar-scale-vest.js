// Asset: lamellar_scale_vest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted lamellar scale armor vest with staggered 3D lamellae, brass clasps, hinged pauldrons & tassets, and skinned waist tassel.

export const meta = {
    id: 'lamellar_scale_vest',
    name: 'Lamellar Scale Vest',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'articulated_tassets', 'articulated_pauldrons'],
    sceneTags: ['armor', 'vest', 'lamellar', 'wearable', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_crimson', options: ['imperial_crimson', 'jade_dragon', 'iron_vanguard'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        scaleRows: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasShoulderGuards: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Crimson', values: { colorway: 'imperial_crimson', pauldronsTier: 2, scaleRows: 4, hasShoulderGuards: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout Vest', values: { colorway: 'iron_vanguard', pauldronsTier: 1, scaleRows: 3, hasShoulderGuards: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Jade Warlord', values: { colorway: 'jade_dragon', pauldronsTier: 3, scaleRows: 5, hasShoulderGuards: true, openAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Sentinel Flare', values: { colorway: 'imperial_crimson', pauldronsTier: 2, scaleRows: 4, hasShoulderGuards: true, openAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sleeveless Jade Brigandine', values: { colorway: 'jade_dragon', pauldronsTier: 1, scaleRows: 4, hasShoulderGuards: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lamellar_war_helm', 'crimson_battle_kilt', 'brass_vambrace_pair', 'imperial_kite_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        createHumanoidTorsoSpec, makeConformedGarmentShell, inferEquipmentRoleProfile, evalWearableClearance, makeSkinnedTube,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_crimson', 'jade_dragon', 'iron_vanguard'], 'imperial_crimson');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const scaleRows = clampInt(options.scaleRows, 3, 5, 4);
    const hasShoulderGuards = options.hasShoulderGuards !== undefined ? Boolean(options.hasShoulderGuards) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, scaleRows, hasShoulderGuards, openAmount, nightMode, scale: S });

    const PALETTES = {
        imperial_crimson: { scale: '#A82E3A', gambeson: '#3D272A', leather: '#5A3A22', hardware: '#D4A24C', core: '#FF9E2C', cord: '#E2C285' },
        jade_dragon: { scale: '#2E6F52', gambeson: '#26332E', leather: '#4B3524', hardware: '#D9AE54', core: '#00E5FF', cord: '#FFF6E5' },
        iron_vanguard: { scale: '#525964', gambeson: '#2E333B', leather: '#4A3426', hardware: '#B8C4D0', core: '#FF3B6B', cord: '#9C6B3F' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_crimson;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        torsoH: 0.48 * S,
        buildWidth: (0.96 + (pauldronsTier - 1) * 0.06) * S,
        baseClr: 0.012 * S,
        backingClr: 0.030 * S,
        scaleOffset: 0.044 * S,
        scaleRows,
        scaleCols: 10,
        openAmount,
        shoulderHalfW: Math.max(0.185 * S, (clr.collarHalfW || 0.18) * S),
        rMedallion: 0.044 * S,
        rRivet: 0.0085 * S,
        rCord: 0.007 * S,
        tassetW: 0.135 * S,
        tassetH: 0.145 * S,
        pauldronW: (0.14 + pauldronsTier * 0.018) * S,
        pauldronH: (0.125 + pauldronsTier * 0.014) * S
    });

    const matScale = makeMat('mat_lamellar_scale', 'primary_surface', {
        color: pal.scale, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82, microKind: 'scales', weathering: 'subtle'
    });
    const matGambeson = makeMat('mat_gambeson', 'cloth_accent', {
        color: pal.gambeson, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_leather_trim', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCord = makeMat('mat_lacing_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.80, metalness: 0.02, microKind: 'cloth'
    });
    const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCore = makeMat('mat_emblem_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22, nightEmissive: pal.core, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: '#2A1D1B', primaryColor: pal.hardware, accentColor: pal.core, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
        if (matByName.mat_lamellar_scale) matByName.mat_lamellar_scale.color.set(p.scale);
        if (matByName.mat_gambeson) matByName.mat_gambeson.color.set(p.gambeson);
        if (matByName.mat_leather_trim) matByName.mat_leather_trim.color.set(p.leather);
        if (matByName.mat_lacing_cord) matByName.mat_lacing_cord.color.set(p.cord);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
        if (matByName.mat_emblem_core) {
            matByName.mat_emblem_core.color.set(p.core);
            setDayEmissive(matByName.mat_emblem_core, p.core, 0.22);
            setNightEmissive(matByName.mat_emblem_core, p.core, 1.35);
        }
    });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth: L.buildWidth / S,
        chestRx: 0.165 * S * (1 + (pauldronsTier - 2) * 0.05),
        chestRz: 0.125 * S * (1 + (pauldronsTier - 2) * 0.04),
        waistTuck: 0.14,
        hipFlare: 0.08
    });

    const vestBody = markNamedPart(makeGroup('vest_body_root'));
    vestBody.position.set(0, -L.torsoH * 0.5, 0);
    animGroup.add(vestBody);

    // 1. Quilted Gambeson Under-Vest & Lamellar Backing Cuirass
    const gambesonGeo = makeConformedGarmentShell(torsoSpec, 0.05 * L.torsoH, 0.94 * L.torsoH, {
        segY: 12, segA: 24, clearance: L.baseClr, thickness: 0.015 * S, hemFlare: 0.008 * S, openFrontDeg: 18, lapelFlare: 0.006 * S
    });
    const gambesonMesh = markNamedPart(makeMesh('vest_gambeson_liner', gambesonGeo, matGambeson));
    vestBody.add(gambesonMesh);

    const backingGeo = makeConformedGarmentShell(torsoSpec, 0.18 * L.torsoH, 0.86 * L.torsoH, {
        segY: 10, segA: 24, clearance: L.backingClr, thickness: 0.012 * S, isArmorPlate: true, openFrontDeg: 22
    });
    vestBody.add(markNamedPart(makeMesh('vest_lamellar_backing', backingGeo, matLeather)));

    // 2. Staggered 3D Lamellar Scale Rows (Primary Armor Silhouette)
    const rowBotY = 0.22 * L.torsoH;
    const rowTopY = 0.78 * L.torsoH;
    const rowStepY = (rowTopY - rowBotY) / Math.max(1, L.scaleRows - 1);
    const lamellaH = Math.min(0.086 * S, rowStepY * 1.18);
    const lamellaW = 0.068 * S;
    const lamellaPts = [
        [-lamellaW * 0.46, -lamellaH * 0.50],
        [lamellaW * 0.46, -lamellaH * 0.50],
        [lamellaW * 0.50, lamellaH * 0.12],
        [lamellaW * 0.30, lamellaH * 0.48],
        [0, lamellaH * 0.56],
        [-lamellaW * 0.30, lamellaH * 0.48],
        [-lamellaW * 0.50, lamellaH * 0.12]
    ];
    const lamellaGeo = makeBeveledExtrude(lamellaPts, 0.011 * S, 0.0035 * S, { cornerRadius: 0.004 * S, bevelSegments: 1 });
    const lamellaRivGeo = makeRoundedBox(L.rRivet * 1.4, L.rRivet * 0.7, 0.008 * S, 0.002 * S, 1, 2.2);

    const frontGapRad = 0.30;
    const backSpineGapRad = 0.22;
    for (let r = 0; r < L.scaleRows; r++) {
        const yRow = rowBotY + r * rowStepY;
        const slice = torsoSpec.evalAtY(yRow);
        const halfPitch = (Math.PI * 2) / L.scaleCols;
        const stagger = (r % 2 === 1) ? halfPitch * 0.5 : 0;
        const tierRadial = L.scaleOffset + r * 0.0035 * S;

        for (let c = 0; c < L.scaleCols; c++) {
            const ang = c * halfPitch + stagger;
            const p = torsoSpec.evalSurfaceAt(yRow, ang, tierRadial);
            const nx = p[0];
            const nz = p[2] - slice.cz;
            const yaw = Math.atan2(nx, nz);
            if (Math.abs(yaw) < frontGapRad) continue;
            if (Math.abs(Math.abs(yaw) - Math.PI) < backSpineGapRad) continue;

            const plate = makeMesh(`lamella_r${r + 1}_c${c + 1}`, lamellaGeo, matScale);
            plate.position.set(p[0], p[1], p[2]);
            plate.rotation.set(-0.12, yaw, 0, 'YXZ');
            vestBody.add(plate);

            if ((r + c) % 2 === 0) {
                const lace = makeMesh(`lamella_lace_r${r + 1}_c${c + 1}`, lamellaRivGeo, matCord, false);
                lace.position.set(0, -lamellaH * 0.16, 0.007 * S);
                plate.add(lace);
            }
        }
    }

    // 3. Standing Collar Rim & Back Spine Reinforcement Ridge
    const collarY = 0.93 * L.torsoH;
    const collarPts = [];
    for (let i = 0; i <= 14; i++) {
        const frac = i / 14;
        const yaw = -Math.PI * 0.86 + frac * Math.PI * 1.72;
        const ang = Math.atan2(Math.sin(yaw), Math.cos(yaw));
        const slice = torsoSpec.evalAtY(collarY);
        const rx = slice.rx + L.backingClr + 0.008 * S;
        const rz = slice.rz + L.backingClr + 0.008 * S;
        collarPts.push([Math.sin(ang) * rx, collarY + (Math.cos(ang) < 0 ? 0.022 * S : 0.004 * S), slice.cz + Math.cos(ang) * rz]);
    }
    vestBody.add(markNamedPart(makeMesh('vest_collar_rim', makeTaperedTube(collarPts, 0.017 * S, 20, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matHardware)));

    const backSliceMid = torsoSpec.evalAtY(0.50 * L.torsoH);
    const spinePlate = markNamedPart(makeMesh('vest_back_spine_plate', makeRoundedBox(0.056 * S, 0.32 * S, 0.022 * S, 0.008 * S, 2, 2.4), matHardware));
    spinePlate.position.set(0, 0.52 * L.torsoH, backSliceMid.cz - backSliceMid.rz - L.scaleOffset - 0.004 * S);
    vestBody.add(spinePlate);
    for (let i = 0; i < 4; i++) {
        const stud = makeMesh(`back_spine_stud_${i + 1}`, makeRoundedBox(0.028 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.2), matLeather, false);
        stud.position.set(0, (-0.105 + i * 0.07) * S, -0.012 * S);
        spinePlate.add(stud);
    }

    // 4. Over-Shoulder Leather Straps & Brass Collarbone Buckles
    const strapBuckleGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.3);
    const rivetGeo = makeRoundedBox(L.rRivet * 2, L.rRivet * 2, 0.010 * S, 0.003 * S, 1, 2.2);
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const sTop = torsoSpec.evalAtY(0.95 * L.torsoH);
        const sFront = torsoSpec.evalAtY(0.76 * L.torsoH);
        const sBack = torsoSpec.evalAtY(0.74 * L.torsoH);
        const sx = sgn * (sTop.rx * 0.72);
        const strapPts = [
            [sx, 0.76 * L.torsoH, sFront.cz + sFront.rz + L.scaleOffset],
            [sx * 1.04, 0.91 * L.torsoH, sTop.cz + sTop.rz * 0.65 + L.backingClr],
            [sx * 1.06, 0.99 * L.torsoH, sTop.cz],
            [sx * 1.04, 0.90 * L.torsoH, sBack.cz - sBack.rz * 0.72 - L.backingClr],
            [sx, 0.74 * L.torsoH, sBack.cz - sBack.rz - L.scaleOffset]
        ];
        vestBody.add(markNamedPart(makeMesh(`shoulder_strap_${tag}`, makeTaperedTube(strapPts, 0.022 * S, 14, 6, { profile: 'strap', aspect: 0.42 }), matLeather)));

        const buckle = makeMesh(`shoulder_buckle_${tag}`, strapBuckleGeo, matHardware);
        buckle.position.set(sx, 0.80 * L.torsoH, sFront.cz + sFront.rz + L.scaleOffset + 0.008 * S);
        buckle.rotation.x = -0.22;
        vestBody.add(buckle);
    }

    // 5. Front Brass Toggle Clasps Bridging Center Opening
    const claspBarGeo = makeRoundedBox(0.088 * S, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const cy = (0.34 + i * 0.21) * L.torsoH;
        const cSlice = torsoSpec.evalAtY(cy);
        const cz = cSlice.cz + cSlice.rz + L.scaleOffset + 0.006 * S;
        const clasp = makeMesh(`front_toggle_clasp_${i + 1}`, claspBarGeo, matHardware);
        clasp.position.set(0, cy, cz);
        vestBody.add(clasp);

        for (const sgn of [-1, 1]) {
            const stud = makeMesh(`clasp_rivet_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matLeather, false);
            stud.position.set(sgn * 0.032 * S, 0, 0.007 * S);
            clasp.add(stud);
        }
    }

    // 6. Heavy Waist Cinch Belt & Centerpiece Brass Buckle
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.08 * L.torsoH, 0.22 * L.torsoH, {
        segY: 6, segA: 24, overOuterGarment: true, isTrimBand: true, clearance: 0.014 * S, thickness: 0.020 * S
    });
    vestBody.add(markNamedPart(makeMesh('vest_waist_belt', beltGeo, matLeather)));

    const waistSlice = torsoSpec.evalOuterAtY(0.15 * L.torsoH, 0.014 * S);
    const beltBuckle = markNamedPart(makeMesh('vest_belt_buckle', makeRoundedBox(0.082 * S, 0.068 * S, 0.026 * S, 0.010 * S, 2, 2.5), matHardware));
    beltBuckle.position.set(0, 0.15 * L.torsoH, waistSlice.cz + waistSlice.rz + 0.012 * S);
    vestBody.add(beltBuckle);

    const buckleTongue = makeMesh('belt_buckle_tongue', makeRoundedBox(0.014 * S, 0.046 * S, 0.016 * S, 0.004 * S, 1, 2.2), matLeather, false);
    buckleTongue.position.set(0, 0, 0.010 * S);
    beltBuckle.add(buckleTongue);

    // 7. Hero Asymmetric Accents: Left-Chest Heraldic Emblem (`core_pivot`), Right-Hip Leather Pouch, Left-Hip Skinned Silk Tassel
    const crestY = 0.68 * L.torsoH;
    const crestSlice = torsoSpec.evalAtY(crestY);
    const crestPos = [crestSlice.rx * 0.56, crestY, crestSlice.cz + crestSlice.rz + L.scaleOffset + 0.014 * S];
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', vestBody, crestPos, {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    }));
    const crestOffset = makeOffsetGroup(corePivot, 'crest_tilt_offset', { rot: [-0.08, 0.26, 0] });
    const crestBase = makeMesh('crest_medallion_frame', makeRoundedBox(L.rMedallion * 2.1, L.rMedallion * 2.1, 0.018 * S, 0.009 * S, 2, 2.5), matHardware);
    crestOffset.add(crestBase);
    mountSurfaceDecal('crest_emblem_decal', crestBase, matCrestDecal, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: crestOffset
    });
    const crestGem = makeMesh('crest_rune_gem', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matCore, false);
    crestGem.position.set(0, 0, 0.012 * S);
    crestOffset.add(crestGem);

    // Right-hip asymmetric leather utility pouch
    const pouchSlice = torsoSpec.evalOuterAtY(0.14 * L.torsoH, 0.018 * S);
    const pouchGroup = markNamedPart(makeGroup('hip_pouch_r'));
    pouchGroup.position.set(-(pouchSlice.rx + 0.024 * S), 0.13 * L.torsoH, pouchSlice.cz + 0.032 * S);
    pouchGroup.rotation.y = -Math.PI * 0.44;
    vestBody.add(pouchGroup);
    const pouchBody = makeMesh('hip_pouch_body', makeRoundedBox(0.086 * S, 0.092 * S, 0.050 * S, 0.014 * S, 2, 2.4), matLeather);
    const pouchFlap = makeMesh('hip_pouch_flap', makeRoundedBox(0.090 * S, 0.044 * S, 0.056 * S, 0.012 * S, 2, 2.4), matLeather);
    pouchFlap.position.set(0, 0.028 * S, 0.004 * S);
    const pouchClasp = makeMesh('hip_pouch_clasp', makeRoundedBox(0.020 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.2), matHardware, false);
    pouchClasp.position.set(0, 0.006 * S, 0.030 * S);
    pouchGroup.add(pouchBody, pouchFlap, pouchClasp);

    // Left-hip skinned braided silk tassel (`tassel_pivot -> tassel_1..3_bone`)
    const tasselX = pouchSlice.rx + 0.022 * S;
    const tasselZ = pouchSlice.cz + 0.038 * S;
    const tasselRing = makeMesh('waist_tassel_ring', makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.3), matHardware);
    tasselRing.position.set(tasselX, 0.14 * L.torsoH, tasselZ);
    vestBody.add(tasselRing);

    const tasselRig = makeSkinnedTube('waist_silk_tassel', [
        [tasselX, 0.135 * L.torsoH, tasselZ],
        [tasselX + 0.016 * S, 0.02 * L.torsoH, tasselZ + 0.012 * S],
        [tasselX + 0.024 * S, -0.09 * L.torsoH, tasselZ + 0.018 * S],
        [tasselX + 0.018 * S, -0.18 * L.torsoH, tasselZ + 0.010 * S]
    ], [0.010 * S, 0.014 * S, 0.018 * S, 0.008 * S], matCord, {
        boneCount: 3, bonePrefix: 'tassel', parent: vestBody, pinRoot: true, tubularSeg: 12, radialSeg: 8
    });
    if (tasselRig && tasselRig.bones[0]) markNamedPart(tasselRig.bones[0]);

    // 8. Articulated Hinged Waist Tassets (Front, Left, Right)
    const tassetFlareRad = 0.08 + L.openAmount * 0.42;
    const tassetConfigs = [
        { name: 'tasset_f_pivot', pos: [0, 0.11 * L.torsoH, waistSlice.cz + waistSlice.rz + 0.008 * S], axes: ['x'], limitsDeg: { x: [-35, 8] }, rot: [-tassetFlareRad, 0, 0] },
        { name: 'tasset_l_pivot', pos: [waistSlice.rx + 0.008 * S, 0.11 * L.torsoH, waistSlice.cz], axes: ['z'], limitsDeg: { z: [-8, 35] }, rot: [0, Math.PI * 0.5, tassetFlareRad] },
        { name: 'tasset_r_pivot', pos: [-(waistSlice.rx + 0.008 * S), 0.11 * L.torsoH, waistSlice.cz], axes: ['z'], limitsDeg: { z: [-35, 8] }, rot: [0, -Math.PI * 0.5, -tassetFlareRad] }
    ];
    for (const tc of tassetConfigs) {
        const tPivot = markNamedPart(mountPivotAtLocal(tc.name, vestBody, tc.pos, {
            role: 'armor_tasset', kind: 'rigid_pivot', order: 'YXZ', axes: tc.axes, limitsDeg: tc.limitsDeg
        }));
        const tOff = makeOffsetGroup(tPivot, `${tc.name}_offset`, { rot: tc.rot });
        const tBack = makeMesh(`${tc.name}_backing`, makeRoundedBox(L.tassetW, L.tassetH, 0.016 * S, 0.006 * S, 2, 2.4), matLeather);
        tBack.position.set(0, -L.tassetH * 0.48, 0);
        tOff.add(tBack);

        for (let row = 0; row < 2; row++) {
            const pGeo = makeRoundedBox(L.tassetW * (0.94 - row * 0.10), L.tassetH * 0.44, 0.014 * S, 0.005 * S, 2, 2.3);
            const pMesh = makeMesh(`${tc.name}_lame_${row + 1}`, pGeo, matScale);
            pMesh.position.set(0, -(0.036 + row * 0.058) * S, (0.011 - row * 0.003) * S);
            pMesh.rotation.x = -0.08;
            tOff.add(pMesh);
        }
        const tTrim = makeMesh(`${tc.name}_trim`, makeRoundedBox(L.tassetW * 0.88, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.3), matHardware);
        tTrim.position.set(0, -L.tassetH * 0.90, 0.006 * S);
        tOff.add(tTrim);
    }

    // 9. Optional Articulated Shoulder Pauldrons (`hasShoulderGuards`)
    const pauldronNodes = [];
    if (hasShoulderGuards) {
        const shY = 0.88 * L.torsoH;
        const shSlice = torsoSpec.evalAtY(shY);
        const pauldronLiftRad = 0.12 + L.openAmount * 0.45;
        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${tag}_pivot`, vestBody, [sgn * (shSlice.rx + L.backingClr + 0.012 * S), shY, shSlice.cz], {
                role: 'shoulder_pauldron', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-10, 42] : [-42, 10] }
            }));
            const pOff = makeOffsetGroup(pPivot, `pauldron_${tag}_offset`, { rot: [0, 0, sgn * pauldronLiftRad] });
            pauldronNodes.push(pPivot);

            for (let tier = 0; tier < 2; tier++) {
                const wLame = L.pauldronW * (1.0 - tier * 0.12);
                const hLame = L.pauldronH * (0.58 - tier * 0.06);
                const lameGeo = makeCurvedPatch(wLame, hLame, 0.014 * S, 2.4, 1.4, { segX: 8, segY: 5, oval: 0.35 });
                const lameMesh = makeMesh(`pauldron_${tag}_lame_${tier + 1}`, lameGeo, tier === 0 ? matScale : matLeather);
                lameMesh.position.set(sgn * (0.045 + tier * 0.022) * S, (0.012 - tier * 0.048) * S, 0);
                lameMesh.rotation.set(0, sgn * Math.PI * 0.5, -sgn * (0.36 + tier * 0.14), 'YXZ');
                pOff.add(lameMesh);
            }
            const rim = makeMesh(`pauldron_${tag}_rim`, makeRoundedBox(0.026 * S, 0.026 * S, L.pauldronW * 0.82, 0.008 * S, 2, 2.4), matHardware);
            rim.position.set(sgn * 0.040 * S, 0.036 * S, 0);
            pOff.add(rim);
        }
    }

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('belt_pouch_l', vestBody, [tasselX, 0.15 * L.torsoH, tasselZ], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([gambesonMesh, spinePlate, beltBuckle], { name: 'col_vest_torso', type: 'box', parentNode: animGroup, pad: 0.025 * S, layer: 'equipment' });
    for (const [idx, pNode] of pauldronNodes.entries()) {
        addAutoCollider(pNode, { name: `col_pauldron_${idx === 0 ? 'l' : 'r'}`, type: 'box', parentNode: pNode, pad: 0.015 * S, layer: 'equipment' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}