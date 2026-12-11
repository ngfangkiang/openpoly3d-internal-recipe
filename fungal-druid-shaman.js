// Asset: fungal_druid_shaman | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Fungal Druid Shaman with Antler Headdress — Vinyl Chibi Humanoid (biped_humanoid)
export const meta = {
    id: 'fungal_druid_shaman',
    name: 'Fungal Druid Shaman with Antler Headdress',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'druid', 'shaman', 'mage', 'fungal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_moss', options: ['biolum_moss', 'crimson_amanita', 'twilight_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['antler_crown', 'mushroom_antler', 'hooded_antler'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Biolum Moss Shaman', values: { colorway: 'biolum_moss', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Hooded Novice', values: { colorway: 'biolum_moss', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'hooded_antler', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Amanita Archdruid', values: { colorway: 'crimson_amanita', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'mushroom_antler', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Twilight Spore Glow', values: { colorway: 'twilight_spore', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'mushroom_antler', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Elder Bark Warden', values: { colorway: 'crimson_amanita', accentColor: '#FF9E2C', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'antler_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mycelium_totem_staff', 'biolum_spore_lantern', 'ancient_fungal_shrine', 'mossback_stag_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeSmoothBlob, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_moss', 'crimson_amanita', 'twilight_spore'], 'biolum_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_crown', 'mushroom_antler', 'hooded_antler'], 'antler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        biolum_moss: {
            robe: '#3B6E52', bark: '#6E4B32', leather: '#4D3320', antler: '#E3D5B8',
            cap: '#2D8A7B', gill: '#F2E7CF', brass: '#D4A24C', skin: '#EED0B6',
            hair: '#2E3028', blush: '#E88B7D', spore: '#42F5C8'
        },
        crimson_amanita: {
            robe: '#56473B', bark: '#634129', leather: '#452B1B', antler: '#EAE0C8',
            cap: '#C63D3B', gill: '#FFF4DE', brass: '#DFAA4E', skin: '#F2CBB0',
            hair: '#3B2820', blush: '#FF8A80', spore: '#FF9E2C'
        },
        twilight_spore: {
            robe: '#363254', bark: '#4A3E4D', leather: '#2F2638', antler: '#D8D4E6',
            cap: '#5B3E8C', gill: '#E4DEF2', brass: '#C49F58', skin: '#DECAC0',
            hair: '#242333', blush: '#D48AA8', spore: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.biolum_moss;
    const sporeHex = resolveHex(accentColor, pal.spore);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.452 * S,
        shoulderLocalY: 0.372 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        pelvisD: 0.21 * S,
        pauldronsTier,
        headgearStyle
    });

    const matSkin = makeMat('mat_druid_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_druid_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.02 });
    const matRobe = makeMat('mat_druid_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBark = makeMat('mat_druid_bark', 'wood_natural', { color: pal.bark, roughness: 0.74, metalness: 0.03, microKind: 'bark' });
    const matLeather = makeMat('mat_druid_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matAntler = makeMat('mat_druid_antler', 'primary_surface', { color: pal.antler, roughness: 0.56, metalness: 0.03, microKind: 'horn_bone' });
    const matCap = makeMat('mat_druid_cap', 'primary_surface', { color: pal.cap, roughness: 0.48, metalness: 0.04 });
    const matGill = makeMat('mat_druid_gill', 'secondary_trim', { color: pal.gill, roughness: 0.82, metalness: 0.02 });
    const matBrass = makeMat('mat_druid_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_druid_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matSpore = makeMat('mat_druid_spore', 'emissive_core', {
        color: sporeHex, roughness: 0.12, metalness: 0.10,
        emissive: sporeHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: sporeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: sporeHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_druid_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#382518';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = sporeHex;
        ctx.lineWidth = w * 0.038;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.25, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.11, cy + Math.sin(a) * w * 0.11);
            ctx.lineTo(cx + Math.cos(a) * w * 0.34, cy + Math.sin(a) * w * 0.34);
            ctx.stroke();
        }
        ctx.fillStyle = sporeHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.38, metalness: 0.12,
        dayEmissive: sporeHex, dayEmissiveIntensity: 0.18,
        nightEmissive: sporeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_moss;
        const sp = rHex(applied.accentColor, p.spore);
        if (matByName.mat_druid_skin) matByName.mat_druid_skin.color.set(p.skin);
        if (matByName.mat_druid_blush) matByName.mat_druid_blush.color.set(p.blush);
        if (matByName.mat_druid_robe) matByName.mat_druid_robe.color.set(p.robe);
        if (matByName.mat_druid_bark) matByName.mat_druid_bark.color.set(p.bark);
        if (matByName.mat_druid_leather) matByName.mat_druid_leather.color.set(p.leather);
        if (matByName.mat_druid_antler) matByName.mat_druid_antler.color.set(p.antler);
        if (matByName.mat_druid_cap) matByName.mat_druid_cap.color.set(p.cap);
        if (matByName.mat_druid_gill) matByName.mat_druid_gill.color.set(p.gill);
        if (matByName.mat_druid_brass) matByName.mat_druid_brass.color.set(p.brass);
        if (matByName.mat_druid_hair) matByName.mat_druid_hair.color.set(p.hair);
        if (matByName.mat_druid_spore) {
            matByName.mat_druid_spore.color.set(sp);
            setDayEmissive(matByName.mat_druid_spore, sp, 0.28);
            setNightEmissive(matByName.mat_druid_spore, sp, 1.40);
        }
        if (matByName.mat_druid_rune_decal) {
            setDayEmissive(matByName.mat_druid_rune_decal, sp, 0.18);
            setNightEmissive(matByName.mat_druid_rune_decal, sp, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('druid_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const barkVestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.92, {
        isArmorPlate: true, openFrontDeg: 44, clearance: 0.008 * S, thickness: 0.016 * S, lapelFlare: 0.012 * S
    });
    const barkVest = markNamedPart(makeMesh('druid_bark_vest', barkVestGeo, matBark));
    barkVest.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(barkVest);
    barkVestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrame = makeMesh('druid_belt_buckle', makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.4), matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleGem = makeMesh('druid_belt_spore', makeSmoothBlob(0.018 * S, { scaleX: 1.1, scaleY: 0.9, scaleZ: 0.7, amp: 0.04 }), matSpore, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, -0.58, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 1.08, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const vialT = [0.34, 0.56];
    for (const [idx, frac] of vialT.entries()) {
        const vy = L.torsoH * (0.82 - frac * 0.62);
        const vang = -0.45 + frac * 1.18;
        const vp = torsoSpec.evalOuterSurfaceAt(vy, vang, 0.022 * S);
        const vialGrp = makeGroup(`spore_vial_${idx}`);
        vialGrp.position.set(vp[0], vp[1], vp[2]);
        vialGrp.rotation.set(0.12, vang * 0.65, -0.42);
        const rVial = 0.015 * S;
        const vialBody = makeMesh(`vial_body_${idx}`, makeLatheProfile([
            [0, -0.022 * S], [rVial * 0.85, -0.020 * S], [rVial, -0.004 * S],
            [rVial * 0.65, 0.016 * S], [rVial * 0.72, 0.024 * S], [0, 0.024 * S]
        ], 10), matSpore, false);
        const vialCork = makeMesh(`vial_cork_${idx}`, makeLatheProfile([
            [0, 0.020 * S], [rVial * 0.58, 0.020 * S], [rVial * 0.68, 0.032 * S], [0, 0.032 * S]
        ], 8), matBark, false);
        vialGrp.add(vialBody, vialCork);
        trunk.torsoPivot.add(vialGrp);
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.38, 0.018 * S);
    const hipPouch = markNamedPart(makeMesh('druid_hip_pouch_l', makeRoundedBox(0.064 * S, 0.088 * S, 0.072 * S, 0.016 * S, 2, 2.3), matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.set(0, 0.25, 0.14);
    trunk.torsoPivot.add(hipPouch);
    const pouchClasp = makeMesh('druid_pouch_clasp', makeRoundedBox(0.024 * S, 0.020 * S, 0.014 * S, 0.004 * S, 2, 2.5), matBrass, false);
    pouchClasp.position.set(pouchPos[0] + 0.026 * S, pouchPos[1] + 0.010 * S, pouchPos[2] + 0.012 * S);
    trunk.torsoPivot.add(pouchClasp);

    const coattailPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 36], y: [-16, 16], z: [-14, 14] }
    });
    const coattailGeo = makeSubdividedSheet(pelvisW * 0.92, 0.34 * S, 0.014 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.88, bottomWidthRatio: 1.24,
        curveZ: -0.05 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('druid_robe_coattail', coattailGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    coattailGeo.dispose();
    for (const b of coattailRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-12, 32], y: [-14, 14], z: [-14, 14] } });
    }

    const packGroup = makeGroup('druid_mycelium_pack');
    packGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.5 + 0.062 * S));
    trunk.upperTorsoHost.add(packGroup);
    const gourdGeo = makeLatheProfile([
        [0, -0.115 * S], [0.068 * S, -0.105 * S], [0.098 * S, -0.045 * S],
        [0.092 * S, 0.045 * S], [0.072 * S, 0.098 * S], [0.082 * S, 0.115 * S], [0, 0.115 * S]
    ], 14, [1.08, 1.0, 0.78]);
    const packBody = markNamedPart(makeMesh('mycelium_pack_body', gourdGeo, matBark));
    packGroup.add(packBody);
    gourdGeo.dispose();

    const packRim = makeMesh('mycelium_pack_rim', makeLatheProfile([
        [0, 0.092 * S], [0.086 * S, 0.092 * S], [0.090 * S, 0.118 * S], [0, 0.118 * S]
    ], 14, [1.08, 1.0, 0.78]), matLeather);
    packGroup.add(packRim);

    const packMedallion = makeMesh('mycelium_pack_medallion', makeLatheProfile([
        [0, -0.008 * S], [0.046 * S, -0.008 * S], [0.048 * S, 0.008 * S], [0, 0.008 * S]
    ], 16), matBrass);
    packMedallion.rotation.x = -Math.PI * 0.5;
    packMedallion.position.set(0, 0.005 * S, -0.078 * S);
    packGroup.add(packMedallion);
    mountSurfaceDecal('pack_rune_seal', packMedallion, matRuneDecal, [0.082 * S, 0.082 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packGroup
    });

    const packMushrooms = [
        { pos: [-0.036 * S, 0.105 * S, 0.005 * S], rot: [0.14, 0, 0.24], rCap: 0.048 * S, stemH: 0.055 * S },
        { pos: [0.040 * S, 0.102 * S, -0.012 * S], rot: [-0.12, 0.3, -0.28], rCap: 0.038 * S, stemH: 0.044 * S },
        { pos: [0.002 * S, 0.112 * S, 0.016 * S], rot: [0.08, -0.2, 0.05], rCap: 0.056 * S, stemH: 0.072 * S }
    ];
    for (const [idx, pm] of packMushrooms.entries()) {
        const mGrp = makeGroup(`pack_shroom_${idx}`);
        mGrp.position.set(pm.pos[0], pm.pos[1], pm.pos[2]);
        mGrp.rotation.set(pm.rot[0], pm.rot[1], pm.rot[2]);
        const stem = makeMesh(`pack_shroom_stem_${idx}`, makeLatheProfile([
            [0, -0.010 * S], [pm.rCap * 0.34, -0.010 * S], [pm.rCap * 0.24, pm.stemH * 0.6],
            [pm.rCap * 0.28, pm.stemH], [0, pm.stemH]
        ], 10), matGill);
        const cap = makeMesh(`pack_shroom_cap_${idx}`, makeLatheProfile([
            [0, pm.stemH - 0.006 * S], [pm.rCap * 0.92, pm.stemH - 0.004 * S],
            [pm.rCap, pm.stemH + pm.rCap * 0.18], [pm.rCap * 0.62, pm.stemH + pm.rCap * 0.56],
            [0, pm.stemH + pm.rCap * 0.68]
        ], 12), matCap);
        const sporeCore = makeMesh(`pack_shroom_glow_${idx}`, makeSmoothBlob(pm.rCap * 0.28, { amp: 0.05 }), matSpore, false);
        sporeCore.position.set(0, pm.stemH - 0.004 * S, 0);
        mGrp.add(stem, cap, sporeCore);
        packGroup.add(mGrp);
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.054 * S, -0.018 * S], [0.098 * S, -0.016 * S], [0.116 * S, 0.014 * S],
        [0.092 * S, 0.036 * S], [0.060 * S, 0.028 * S], [0.054 * S, -0.018 * S]
    ], 16, [1.14, 1.0, 1.04]);
    const neckCollar = markNamedPart(makeMesh('druid_moss_collar', collarGeo, matRobe));
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    for (let i = -2; i <= 2; i++) {
        const ang = i * 0.34;
        const rBead = (i === 0 ? 0.018 : 0.013) * S;
        const bead = makeMesh(`neck_bead_${i + 2}`, makeSmoothBlob(rBead, { amp: 0.04 }), i === 0 ? matSpore : matBrass, false);
        bead.position.set(Math.sin(ang) * 0.105 * S, trunk.toUpperTorsoY(L.torsoH - 0.022 * S) - Math.cos(ang) * 0.016 * S, Math.cos(ang) * 0.108 * S);
        trunk.upperTorsoHost.add(bead);
    }

    const headMesh = markNamedPart(makeMesh('druid_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: sporeHex, pupilShape: roleProfile.pupilShape,
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.022 * S, { scaleX: 1.35, scaleY: 0.72, scaleZ: 0.42, amp: 0.02 }), matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'antler_crown',
        underHelmet: headgearStyle !== 'antler_crown'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const headCenterY = L.headH * 0.46;
    const headdressGroup = makeGroup('druid_antler_headdress');
    headdressGroup.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headdressGroup);

    if (headgearStyle === 'antler_crown') {
        const crownPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const elev = 32 + Math.cos((az * Math.PI) / 180) * 6;
            crownPts.push(evalVinylHeadPoint(L.headH, az, elev, 0.012 * S));
        }
        const circletGeo = makeTaperedTube(crownPts, 0.020 * S, { tubularSeg: 28, radialSeg: 8, closed: true });
        headdressGroup.add(markNamedPart(makeMesh('antler_bark_circlet', circletGeo, matBark)));
        circletGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 38, 0.024 * S);
        const browBezel = makeMesh('crown_brow_bezel', makeRoundedBox(0.044 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.4), matBrass);
        browBezel.position.set(browPt[0], browPt[1], browPt[2]);
        headdressGroup.add(browBezel);
        const browGem = makeMesh('crown_brow_spore', makeSmoothBlob(0.017 * S, { scaleX: 0.9, scaleY: 1.25, scaleZ: 0.75, amp: 0.04 }), matSpore, false);
        browGem.position.set(browPt[0], browPt[1], browPt[2] + 0.010 * S);
        headdressGroup.add(browGem);
    } else if (headgearStyle === 'mushroom_antler') {
        const rHat = L.headRx * 1.92;
        const hatBaseY = L.headH * 0.24;
        const hatCapGeo = makeLatheProfile([
            [0, hatBaseY + 0.04 * S], [rHat * 0.54, hatBaseY + 0.02 * S], [rHat * 0.96, hatBaseY - 0.012 * S],
            [rHat, hatBaseY + 0.025 * S], [rHat * 0.84, hatBaseY + 0.115 * S], [rHat * 0.52, hatBaseY + 0.195 * S],
            [0, hatBaseY + 0.228 * S]
        ], 20);
        headdressGroup.add(markNamedPart(makeMesh('druid_mushroom_hat', hatCapGeo, matCap)));
        hatCapGeo.dispose();

        const gillConeGeo = makeLatheProfile([
            [0, hatBaseY + 0.045 * S], [rHat * 0.90, hatBaseY - 0.006 * S], [rHat * 0.52, hatBaseY + 0.028 * S], [0, hatBaseY + 0.045 * S]
        ], 18);
        headdressGroup.add(makeMesh('druid_mushroom_gills', gillConeGeo, matGill));
        gillConeGeo.dispose();

        const spotSpecs = [
            { az: 18, rFrac: 0.56, yOff: 0.155 * S, rSpot: 0.036 * S },
            { az: -35, rFrac: 0.68, yOff: 0.118 * S, rSpot: 0.032 * S },
            { az: 86, rFrac: 0.62, yOff: 0.138 * S, rSpot: 0.028 * S },
            { az: -112, rFrac: 0.58, yOff: 0.146 * S, rSpot: 0.034 * S },
            { az: 156, rFrac: 0.66, yOff: 0.122 * S, rSpot: 0.030 * S },
            { az: -165, rFrac: 0.34, yOff: 0.198 * S, rSpot: 0.025 * S }
        ];
        for (const [idx, sp] of spotSpecs.entries()) {
            const rad = (sp.az * Math.PI) / 180;
            const dist = rHat * sp.rFrac;
            const spot = makeMesh(`hat_spot_${idx}`, makeSmoothBlob(sp.rSpot, { scaleX: 1.15, scaleY: 0.42, scaleZ: 1.05, amp: 0.03 }), matGill, false);
            spot.position.set(Math.sin(rad) * dist, hatBaseY + sp.yOff, Math.cos(rad) * dist);
            spot.rotation.set(Math.cos(rad) * 0.45, 0, -Math.sin(rad) * 0.45);
            headdressGroup.add(spot);
        }
    } else {
        const hoodGeo = makeHoodShell(L.headH, { style: 'mage_deep', faceOpenHalfWDeg: 56 });
        headdressGroup.add(markNamedPart(makeMesh('druid_hood', hoodGeo, matRobe)));
        hoodGeo.dispose();

        const browBandPts = [];
        for (let i = -4; i <= 4; i++) {
            const az = i * 16;
            browBandPts.push(evalVinylHeadPoint(L.headH, az, 36, 0.024 * S));
        }
        const bandGeo = makeTaperedTube(browBandPts, 0.016 * S, { tubularSeg: 14, radialSeg: 8 });
        headdressGroup.add(makeMesh('hood_bark_brow', bandGeo, matBark));
        bandGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootAz = sgn * (headgearStyle === 'mushroom_antler' ? 46 : 36);
        const rootEl = headgearStyle === 'mushroom_antler' ? 42 : 48;
        const p0 = evalVinylHeadPoint(L.headH, rootAz, rootEl, -0.010 * S);
        const p1 = [p0[0] + sgn * 0.072 * S, p0[1] + 0.095 * S, p0[2] - 0.010 * S];
        const p2 = [p0[0] + sgn * 0.165 * S, p0[1] + 0.215 * S, p0[2] - 0.032 * S];
        const p3 = [p0[0] + sgn * 0.215 * S, p0[1] + 0.345 * S, p0[2] - 0.008 * S];
        const p4 = [p0[0] + sgn * 0.178 * S, p0[1] + 0.435 * S, p0[2] + 0.026 * S];

        const mainBeamGeo = makeTaperedTube([p0, p1, p2, p3, p4], [0.024 * S, 0.020 * S, 0.017 * S, 0.013 * S, 0.005 * S], { tubularSeg: 16, radialSeg: 8 });
        headdressGroup.add(markNamedPart(makeMesh(`antler_${side}_beam`, mainBeamGeo, matAntler)));
        mainBeamGeo.dispose();

        const tineA = makeTaperedTube([
            p1,
            [p1[0] + sgn * 0.022 * S, p1[1] + 0.055 * S, p1[2] + 0.052 * S],
            [p1[0] + sgn * 0.015 * S, p1[1] + 0.118 * S, p1[2] + 0.076 * S]
        ], [0.014 * S, 0.010 * S, 0.004 * S], { tubularSeg: 10, radialSeg: 7 });
        headdressGroup.add(makeMesh(`antler_${side}_tine_fwd`, tineA, matAntler));
        tineA.dispose();

        const tineB = makeTaperedTube([
            p2,
            [p2[0] + sgn * 0.058 * S, p2[1] + 0.068 * S, p2[2] - 0.015 * S],
            [p2[0] + sgn * 0.088 * S, p2[1] + 0.145 * S, p2[2] + 0.006 * S]
        ], [0.013 * S, 0.009 * S, 0.004 * S], { tubularSeg: 10, radialSeg: 7 });
        headdressGroup.add(makeMesh(`antler_${side}_tine_outer`, tineB, matAntler));
        tineB.dispose();

        const tineC = makeTaperedTube([
            p3,
            [p3[0] - sgn * 0.032 * S, p3[1] + 0.052 * S, p3[2] + 0.028 * S],
            [p3[0] - sgn * 0.052 * S, p3[1] + 0.098 * S, p3[2] + 0.044 * S]
        ], [0.010 * S, 0.007 * S, 0.0035 * S], { tubularSeg: 8, radialSeg: 6 });
        headdressGroup.add(makeMesh(`antler_${side}_tine_inner`, tineC, matAntler));
        tineC.dispose();

        const baseRing = makeMesh(`antler_${side}_socket_ring`, makeLatheProfile([
            [0.016 * S, -0.012 * S], [0.032 * S, -0.012 * S], [0.032 * S, 0.014 * S], [0.016 * S, 0.014 * S]
        ], 10), matBark);
        baseRing.position.set(p0[0] + sgn * 0.012 * S, p0[1] + 0.018 * S, p0[2]);
        baseRing.rotation.z = -sgn * 0.55;
        headdressGroup.add(baseRing);

        if (side === 'l') {
            const charmCord = makeMesh('antler_l_charm_cord', new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.062 * S, 6), matLeather, false);
            charmCord.position.set(p2[0], p2[1] - 0.032 * S, p2[2]);
            headdressGroup.add(charmCord);
            const charmOrb = makeMesh('antler_l_spore_charm', makeSmoothBlob(0.022 * S, { amp: 0.05 }), matSpore, false);
            charmOrb.position.set(p2[0], p2[1] - 0.068 * S, p2[2]);
            headdressGroup.add(charmOrb);
            const charmCap = makeMesh('antler_l_charm_cap', makeLatheProfile([
                [0, 0], [0.018 * S, 0], [0.014 * S, 0.016 * S], [0, 0.018 * S]
            ], 8), matBrass, false);
            charmCap.position.set(p2[0], p2[1] - 0.054 * S, p2[2]);
            headdressGroup.add(charmCap);
        } else {
            const miniShroom = makeGroup('antler_r_mini_shroom');
            miniShroom.position.set(p1[0] - 0.010 * S, p1[1] - 0.006 * S, p1[2] + 0.008 * S);
            miniShroom.rotation.set(0.18, 0.12, 0.36);
            const rMini = 0.032 * S;
            miniShroom.add(
                makeMesh('antler_r_shroom_stem', makeLatheProfile([
                    [0, -0.008 * S], [rMini * 0.34, -0.008 * S], [rMini * 0.25, 0.032 * S], [0, 0.032 * S]
                ], 8), matGill),
                makeMesh('antler_r_shroom_cap', makeLatheProfile([
                    [0, 0.026 * S], [rMini, 0.028 * S], [rMini * 0.72, 0.052 * S], [0, 0.062 * S]
                ], 10), matCap)
            );
            headdressGroup.add(miniShroom);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`druid_bracer_${side}`, bracerGeo, matBark));
        bracerGeo.dispose();

        const wristRing = makeMesh(`druid_wrist_ring_${side}`, makeLatheProfile([
            [0.046 * S, -0.008 * S], [0.058 * S, -0.008 * S], [0.058 * S, 0.008 * S], [0.046 * S, 0.008 * S]
        ], 12), matBrass, false);
        wristRing.position.set(0, -L.lowerArmLen * 0.78, 0);
        arm.lowerAttachFrame.add(wristRing);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const wrapGeo = makeCurvedPatch(0.105 * S, 0.115 * S, 0.018 * S, 2.4 / (0.105 * S), 1.2 / (0.115 * S), { oval: 0.78 });
            const wrapMesh = makeMesh(`shoulder_moss_${side}`, wrapGeo, matBark);
            wrapMesh.position.set(sgn * (L.shoulderHalfW + 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.048 * S), 0);
            wrapMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.45);
            trunk.upperTorsoHost.add(wrapMesh);
            wrapGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.5 / (0.145 * S), { oval: 0.80 }), 0.10);
            const pMesh = markNamedPart(makeMesh(`fungal_pauldron_${side}`, pGeo, matCap));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const gillUnder = makeMesh(`pauldron_gill_${side}`, makeCurvedPatch(pW * 0.86, 0.125 * S, 0.012 * S, 2.2 / Math.max(0.05, pW), 1.3 / (0.125 * S), { oval: 0.78 }), matGill);
            gillUnder.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            gillUnder.position.set(sgn * (pW * 0.34), 0.010 * S, 0);
            pPivot.add(gillUnder);

            if (pauldronsTier >= 3) {
                const topTierGeo = makeCurvedPatch(pW * 0.68, 0.102 * S, 0.020 * S, 2.6 / Math.max(0.04, pW * 0.68), 1.5 / (0.102 * S), { oval: 0.82 });
                const topTier = makeMesh(`fungal_pauldron_tier2_${side}`, topTierGeo, matCap);
                topTier.rotation.set(-Math.PI * 0.5, (rand() - 0.5) * 0.08, -sgn * 0.32);
                topTier.position.set(sgn * (pW * 0.24), 0.052 * S, 0.004 * S);
                pPivot.add(topTier);
                topTierGeo.dispose();

                const pOrb = makeMesh(`pauldron_spore_${side}`, makeSmoothBlob(0.018 * S, { amp: 0.05 }), matSpore, false);
                pOrb.position.set(sgn * (pW * 0.48), 0.044 * S, 0.028 * S);
                pPivot.add(pOrb);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.08, yEndFrac: 0.48, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`druid_shin_wrap_${side}`, shinWrapGeo, matBark));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matBark, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(L.torsoD * 0.5 + 0.14 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.032 * S, 0.06 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), 0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_druid_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}