// Asset: kobold_miner | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Kobold Miner · Biped Humanoid Hybrid-Skinned Rig + Articulated Ears/Jaw/Tail + Wicker Ore Pack

export const meta = {
    id: 'kobold_miner',
    name: 'Kobold Miner',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'kobold', 'miner', 'monster', 'fantasy', 'cave', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_scale', options: ['rust_scale', 'slate_delver', 'ember_vein'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'candle_helm', options: ['candle_helm', 'lamp_helm', 'bare_horns'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Candle Delver',
            values: { colorway: 'rust_scale', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'candle_helm', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tunnel Scout',
            values: { colorway: 'rust_scale', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_horns', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep Foreman',
            values: { colorway: 'ember_vein', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'lamp_helm', nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Cavern Glow',
            values: { colorway: 'slate_delver', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'candle_helm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Headlamp Sappers',
            values: { colorway: 'slate_delver', accentColor: '#FF9E2C', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'lamp_helm', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['iron_mining_pickaxe', 'ore_minecart', 'cave_crystal_cluster', 'wooden_mine_support'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_scale', 'slate_delver', 'ember_vein'], 'rust_scale');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['candle_helm', 'lamp_helm', 'bare_horns'], 'candle_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        rust_scale: {
            scale: '#C45335', belly: '#E6BE96', tunic: '#4C6B58', leather: '#5A3A22',
            iron: '#48505C', brass: '#D4A24C', wood: '#8E5E35', horn: '#E8DEC8',
            crystal: '#FF9E2C', eyeIris: '#FFB833'
        },
        slate_delver: {
            scale: '#5B6E80', belly: '#C2CDD6', tunic: '#4A4E69', leather: '#3B343E',
            iron: '#3E4552', brass: '#C9A85C', wood: '#755336', horn: '#E0DCD0',
            crystal: '#00E5FF', eyeIris: '#38E8FF'
        },
        ember_vein: {
            scale: '#9E3830', belly: '#E0AC88', tunic: '#694938', leather: '#472B1C',
            iron: '#524743', brass: '#E09F3E', wood: '#7D4E2B', horn: '#EDE2CE',
            crystal: '#FF4D6D', eyeIris: '#FF6B4A'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.rust_scale;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.044 * S,
        basketW: 0.24 * S * Math.min(1.12, buildWidth),
        basketH: 0.27 * S,
        basketD: 0.16 * S
    });

    const matScale = makeMat('mat_kobold_scale', 'organic_skin', {
        color: pal.scale, roughness: 0.46, metalness: 0.04, microKind: 'scales', aoMode: 'warm', aoBottom: 0.72
    });
    const matBelly = makeMat('mat_kobold_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matTunic = makeMat('mat_miner_tunic', 'cloth_accent', {
        color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_miner_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_miner_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.20
    });
    const matBrass = makeMat('mat_miner_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matWood = makeMat('mat_ore_basket', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matHorn = makeMat('mat_kobold_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone'
    });
    const matRock = makeMat('mat_ore_rock', 'stone_mineral', {
        color: '#5C636E', roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matCrystal = makeMat('mat_ore_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.14, metalness: 0.12,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.30,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.44, depthWrite: false
    });

    const matGuildDecal = makeCanvasDecal('mat_mine_guild_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B241E';
        ctx.beginPath();
        ctx.roundRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84, w * 0.12);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.72);
        ctx.lineTo(w * 0.72, h * 0.28);
        ctx.moveTo(w * 0.28, h * 0.28);
        ctx.lineTo(w * 0.72, h * 0.72);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('DELVE', w * 0.5, h * 0.86, w * 0.72);
    }, { size: 256, roughness: 0.55, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_scale;
        const c = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_kobold_scale) matByName.mat_kobold_scale.color.set(p.scale);
        if (matByName.mat_kobold_belly) matByName.mat_kobold_belly.color.set(p.belly);
        if (matByName.mat_miner_tunic) matByName.mat_miner_tunic.color.set(p.tunic);
        if (matByName.mat_miner_leather) matByName.mat_miner_leather.color.set(p.leather);
        if (matByName.mat_miner_iron) matByName.mat_miner_iron.color.set(p.iron);
        if (matByName.mat_miner_brass) matByName.mat_miner_brass.color.set(p.brass);
        if (matByName.mat_ore_basket) matByName.mat_ore_basket.color.set(p.wood);
        if (matByName.mat_kobold_horn) matByName.mat_kobold_horn.color.set(p.horn);
        if (matByName.mat_ore_crystal) {
            matByName.mat_ore_crystal.color.set(c);
            setDayEmissive(matByName.mat_ore_crystal, c, 0.30);
            setNightEmissive(matByName.mat_ore_crystal, c, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matScale));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('miner_overalls', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const apronGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.88, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.014 * S
    });
    const apronMesh = markNamedPart(makeMesh('miner_leather_bib', apronGeo, matLeather));
    apronMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(apronMesh);
    apronGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('miner_tool_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('belt_brass_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.004 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.004 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.016 * S, strapWidth: 0.040 * S, strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.60, 0.16, 0.026 * S);
    const vialCapGeo = makeLatheProfile([[0, -0.026 * S], [0.016 * S, -0.026 * S], [0.018 * S, -0.016 * S], [0.016 * S, 0.022 * S], [0.019 * S, 0.030 * S], [0, 0.030 * S]], 10);
    const vialBody = makeMesh('chest_crystal_vial', vialCapGeo, matCrystal, false);
    vialBody.position.set(vialPos[0], vialPos[1], vialPos[2]);
    vialBody.rotation.z = -0.35;
    trunk.torsoPivot.add(vialBody);
    vialCapGeo.dispose();

    const pouchPosR = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.48, 0.024 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.088 * S, 0.078 * S, 0.014 * S, 2, 2.4, 0.92);
    const hipPouchR = markNamedPart(makeMesh('hip_tool_pouch_r', pouchGeo, matLeather));
    hipPouchR.position.set(pouchPosR[0], pouchPosR[1], pouchPosR[2]);
    hipPouchR.rotation.z = -0.10;
    trunk.torsoPivot.add(hipPouchR);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.020 * S, 0.024 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPosR[0] - 0.028 * S, pouchPosR[1] + 0.008 * S, pouchPosR[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const pouchPosL = torsoSpec.evalOuterSurfaceAt(0.090 * S, Math.PI * 0.50, 0.022 * S);
    const gemSackGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.85, scaleY: 1.15, scaleZ: 0.92, seed: 17 });
    const gemSackL = makeMesh('hip_gem_sack_l', gemSackGeo, matTunic);
    gemSackL.position.set(pouchPosL[0], pouchPosL[1] - 0.01 * S, pouchPosL[2]);
    trunk.torsoPivot.add(gemSackL);
    gemSackGeo.dispose();

    // ---- Back-View Hero Focal Anchor: Wicker Ore Basket + Glowing Crystals ----
    const basketBackZ = -(L.torsoD * 0.5 + L.basketD * 0.44);
    const basketCenterY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const basketGeo = makeRoundedBox(L.basketW, L.basketH, L.basketD, 0.028 * S, 2, 2.4, 1.16);
    const basketMesh = markNamedPart(makeMesh('ore_basket_body', basketGeo, matWood));
    basketMesh.position.set(0, basketCenterY, basketBackZ);
    trunk.upperTorsoHost.add(basketMesh);
    basketGeo.dispose();

    for (const [idx, fracY] of [0.36, -0.36].entries()) {
        const rimW = L.basketW * (fracY > 0 ? 1.12 : 0.96);
        const rimD = L.basketD * (fracY > 0 ? 1.10 : 0.96);
        const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimW, 0.026 * S, rimD, 0.008 * S, 2, 2.5), 0.10);
        const rimMesh = makeMesh(`ore_basket_rim_${idx}`, rimGeo, matIron);
        rimMesh.position.set(0, basketCenterY + fracY * L.basketH, basketBackZ);
        trunk.upperTorsoHost.add(rimMesh);
        rimGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const strapPts = [
            [sgn * L.basketW * 0.34, basketCenterY + L.basketH * 0.34, basketBackZ + L.basketD * 0.35],
            [sgn * L.torsoW * 0.32, trunk.toUpperTorsoY(L.torsoH * 0.90), -0.02 * S],
            [sgn * L.torsoW * 0.34, trunk.toUpperTorsoY(L.torsoH * 0.72), L.torsoD * 0.42]
        ];
        const hStrapGeo = makeTaperedTube(strapPts, 0.015 * S, 10, 6, { profile: 'strap', aspect: 0.45 });
        trunk.upperTorsoHost.add(makeMesh(`basket_harness_${sgn > 0 ? 'l' : 'r'}`, hStrapGeo, matLeather));
        hStrapGeo.dispose();
    }

    const backPlateGeo = makeRoundedBox(L.basketW * 0.56, L.basketH * 0.42, 0.016 * S, 0.006 * S, 2, 2.5);
    const backPlate = makeMesh('ore_basket_badge_plate', backPlateGeo, matIron, false);
    backPlate.position.set(0, basketCenterY, basketBackZ - L.basketD * 0.52);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();
    mountSurfaceDecal('decal_mine_guild', backPlate, matGuildDecal, [L.basketW * 0.46, L.basketH * 0.36], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const oreConfigs = [
        { x: -0.055, y: 0.145, z: -0.015, r: 0.044, h: 0.115, rx: 0.18, rz: 0.28, isCrystal: true },
        { x: 0.048, y: 0.150, z: 0.012, r: 0.038, h: 0.105, rx: -0.14, rz: -0.24, isCrystal: true },
        { x: -0.008, y: 0.155, z: -0.025, r: 0.036, h: 0.095, rx: -0.22, rz: 0.08, isCrystal: true },
        { x: 0.015, y: 0.120, z: 0.024, r: 0.046, h: 0.068, rx: 0.12, rz: -0.10, isCrystal: false },
        { x: -0.052, y: 0.118, z: 0.022, r: 0.040, h: 0.060, rx: -0.10, rz: 0.18, isCrystal: false }
    ];
    for (const [idx, oc] of oreConfigs.entries()) {
        const rawOre = oc.isCrystal
            ? makeLatheProfile([[0, -oc.h * 0.45 * S], [oc.r * 0.85 * S, -oc.h * 0.35 * S], [oc.r * S, oc.h * 0.15 * S], [0, oc.h * 0.55 * S]], 6)
            : makeSmoothBlob(oc.r * S, { wSeg: 7, hSeg: 6, amp: 0.22, scaleY: 0.82, seed: 31 + idx });
        const facOre = bakeConvexEdgeHighlight(makeFaceted(rawOre, true), 0.14);
        const oreMesh = makeMesh(`basket_ore_${idx}`, facOre, oc.isCrystal ? matCrystal : matRock);
        oreMesh.position.set(oc.x * S, basketCenterY + oc.y * S, basketBackZ + oc.z * S);
        oreMesh.rotation.set(oc.rx, rand() * 1.4, oc.rz);
        trunk.upperTorsoHost.add(oreMesh);
        facOre.dispose();
    }

    // ---- Skinned Reptilian Kobold Tail (Bone -> Bone Unified Skeleton) ----
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.torsoD * 0.42)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 25], y: [-40, 40] }
    });
    const tailPts = [
        [0, 0.01 * S, 0.04 * S],
        [0, -0.05 * S, -0.14 * S],
        [0.03 * S, -0.12 * S, -0.30 * S],
        [0.08 * S, -0.08 * S, -0.44 * S]
    ];
    const tailRig = makeSkinnedTube('kobold_tail', tailPts, [0.058 * S, 0.044 * S, 0.028 * S, 0.012 * S], matScale, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 14, radialSeg: 8
    });
    for (const [bIdx, bNode] of tailRig.bones.entries()) {
        registerJoint(bNode, {
            role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 22], y: [-35, 35] }
        });
        const rSpine = (0.015 - bIdx * 0.003) * S;
        const spineGeo = makeLatheProfile([[0, 0], [rSpine, 0.004 * S], [rSpine * 0.55, rSpine * 1.5], [0, rSpine * 2.1]], 6);
        const spineMesh = makeMesh(`tail_ridge_${bIdx}`, spineGeo, matHorn, false);
        spineMesh.position.set(0, (0.042 - bIdx * 0.010) * S, -0.03 * S);
        spineMesh.rotation.x = -0.35;
        bNode.add(spineMesh);
        spineGeo.dispose();
    }

    // ---- Neck, Head, Feral Snout & Articulated Kobold Ears ----
    const neckGeo = makeLatheProfile([[0, -0.055 * S], [0.062 * S, -0.055 * S], [0.056 * S, 0.055 * S], [0, 0.055 * S]], 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matScale);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matScale));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.eyeIris, pupilShape: 'slit',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.scale, skinMat: matScale
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matScale, nose: matBelly, lip: matLeather, teeth: matHorn
    }, {
        headH: L.headH,
        noseStyle: 'feral_snout',
        mouthStyle: 'tusked_jaw',
        roleHint: roleProfile.roleTrack
    });

    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.01 * S, 0.095 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 84, 6, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earPt[0], earPt[1] + headCenterY, earPt[2]], {
            role: 'ear_emote', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-18, 18], z: [-20, 20] }
        });
        const earPts = [
            [0, 0, 0],
            [sgn * 0.085 * S, 0.032 * S, -0.022 * S],
            [sgn * 0.165 * S, 0.068 * S, -0.055 * S],
            [sgn * 0.215 * S, 0.088 * S, -0.082 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.042 * S, 0.046 * S, 0.026 * S, 0.008 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.48, normalHint: [0, 0, 1]
        });
        earPivot.add(markNamedPart(makeMesh(`kobold_ear_${side}`, earGeo, matScale)));
        earGeo.dispose();

        const innerEarGeo = makeTaperedTube(
            [[sgn * 0.025 * S, 0.005 * S, 0.012 * S], [sgn * 0.115 * S, 0.042 * S, -0.020 * S], [sgn * 0.165 * S, 0.062 * S, -0.048 * S]],
            [0.022 * S, 0.020 * S, 0.006 * S], 8, 6, { profile: 'blade_lock', aspect: 0.35, normalHint: [0, 0, 1] }
        );
        earPivot.add(makeMesh(`kobold_ear_inner_${side}`, innerEarGeo, matBelly, false));
        innerEarGeo.dispose();

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
            const ringMesh = makeMesh('ear_brass_ring_l', ringGeo, matBrass, false);
            ringMesh.position.set(0.115 * S, 0.024 * S, -0.025 * S);
            ringMesh.rotation.set(0.25, 0.55, 0.15);
            earPivot.add(ringMesh);
            ringGeo.dispose();
        }
    }

    // ---- Headgear: Candle Hard Hat / Headlamp Hard Hat / Bare Horns + Goggles ----
    if (headgearStyle === 'candle_helm' || headgearStyle === 'lamp_helm') {
        const helmCfg = {
            style: 'hard_hat',
            expand: 1.07,
            crownExpand: 1.10,
            brimWidth: 0.036 * S,
            crownRidge: 0.016 * S,
            wallThick: 0.016 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('miner_hard_hat', helmGeo, matIron));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            bandPts.push([Math.sin(a) * L.headRx * 1.11, headCenterY + L.headH * 0.16, Math.cos(a) * L.headRz * 1.11]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.012 * S, 18, 6, { profile: 'strap', aspect: 0.55, closed: true });
        trunk.headPivot.add(makeMesh('helm_brass_band', bandGeo, matBrass, false));
        bandGeo.dispose();

        if (headgearStyle === 'candle_helm') {
            const cupY = headCenterY + L.headH * 0.54;
            const cupGeo = makeLatheProfile([
                [0, -0.016 * S], [0.042 * S, -0.016 * S], [0.052 * S, 0.014 * S],
                [0.044 * S, 0.022 * S], [0.032 * S, 0.012 * S], [0, 0.012 * S]
            ], 12);
            const candleCup = markNamedPart(makeMesh('helm_candle_holder', cupGeo, matBrass));
            candleCup.position.set(0.015 * S, cupY, 0.028 * S);
            candleCup.rotation.set(0.06, 0, -0.08);
            trunk.headPivot.add(candleCup);
            cupGeo.dispose();

            const waxGeo = makeLatheProfile([
                [0, 0], [0.032 * S, 0], [0.030 * S, 0.055 * S], [0.034 * S, 0.088 * S],
                [0.026 * S, 0.112 * S], [0, 0.106 * S]
            ], 12);
            const waxMesh = markNamedPart(makeMesh('helm_candle_wax', waxGeo, matHorn));
            waxMesh.position.set(0, 0.008 * S, 0);
            candleCup.add(waxMesh);
            waxGeo.dispose();

            const flameGeo = makeFaceted(makeLatheProfile([
                [0, 0], [0.016 * S, 0.018 * S], [0.022 * S, 0.042 * S], [0.011 * S, 0.072 * S], [0, 0.092 * S]
            ], 8), true);
            const flameMesh = markNamedPart(makeMesh('helm_candle_flame', flameGeo, matCrystal, false));
            flameMesh.position.set(0, 0.110 * S, 0);
            candleCup.add(flameMesh);
            flameGeo.dispose();
        } else {
            const lampY = headCenterY + L.headH * 0.28;
            const lampZ = L.headRz * 1.12;
            const housingGeo = makeLatheProfile([
                [0, -0.038 * S], [0.044 * S, -0.038 * S], [0.054 * S, 0.018 * S],
                [0.058 * S, 0.032 * S], [0, 0.032 * S]
            ], 14);
            const lampHousing = markNamedPart(makeMesh('helm_headlamp_housing', housingGeo, matBrass));
            lampHousing.position.set(0, lampY, lampZ);
            lampHousing.rotation.x = Math.PI * 0.5;
            trunk.headPivot.add(lampHousing);
            housingGeo.dispose();

            const emitterGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.034 * S, 0.012 * S], [0, 0.016 * S]], 12);
            const lampEmitter = makeMesh('helm_headlamp_core', emitterGeo, matCrystal, false);
            lampEmitter.position.set(0, 0.024 * S, 0);
            lampHousing.add(lampEmitter);
            emitterGeo.dispose();

            const lensGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.040 * S, 0.016 * S], [0, 0.024 * S]], 12);
            const lampLens = makeMesh('helm_headlamp_lens', lensGeo, matGlass, false);
            lampLens.position.set(0, 0.032 * S, 0);
            lampHousing.add(lampLens);
            lensGeo.dispose();
        }
    }

    // Swept Kobold Horns (full heroic horns in bare_horns, shorter peeking horns under hard hat)
    const hornScale = headgearStyle === 'bare_horns' ? 1.0 : 0.55;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const az = headgearStyle === 'bare_horns' ? sgn * 36 : sgn * 128;
        const el = headgearStyle === 'bare_horns' ? 48 : 22;
        const hBase = evalVinylHeadPoint(L.headH, az, el, -0.016 * S);
        const chipped = side === 'r' && headgearStyle === 'bare_horns';
        const hornPts = [
            [hBase[0], hBase[1] + headCenterY, hBase[2]],
            [hBase[0] + sgn * 0.045 * S * hornScale, hBase[1] + headCenterY + 0.065 * S * hornScale, hBase[2] - 0.055 * S * hornScale],
            [hBase[0] + sgn * 0.082 * S * hornScale, hBase[1] + headCenterY + 0.095 * S * hornScale, hBase[2] - 0.135 * S * hornScale],
            [hBase[0] + sgn * (chipped ? 0.088 : 0.105) * S * hornScale, hBase[1] + headCenterY + (chipped ? 0.102 : 0.132) * S * hornScale, hBase[2] - (chipped ? 0.155 : 0.195) * S * hornScale]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.032 * S * hornScale, 0.024 * S * hornScale, 0.015 * S * hornScale, (chipped ? 0.011 : 0.005) * S * hornScale], 10, 8);
        trunk.headPivot.add(markNamedPart(makeMesh(`kobold_horn_${side}`, hornGeo, matHorn)));
        hornGeo.dispose();
    }

    if (headgearStyle === 'bare_horns') {
        const gStrapPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            gStrapPts.push([Math.sin(a) * L.headRx * 1.04, headCenterY + L.headH * 0.22, Math.cos(a) * L.headRz * 1.04]);
        }
        const gStrapGeo = makeTaperedTube(gStrapPts, 0.014 * S, 18, 6, { profile: 'strap', aspect: 0.45, closed: true });
        trunk.headPivot.add(makeMesh('forehead_goggle_strap', gStrapGeo, matLeather, false));
        gStrapGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const gPt = evalVinylHeadPoint(L.headH, sgn * 22, 26, 0.014 * S);
            const rimGeo = makeLatheProfile([[0, -0.016 * S], [0.044 * S, -0.016 * S], [0.048 * S, 0.014 * S], [0.036 * S, 0.016 * S], [0, 0.016 * S]], 12);
            const gRim = makeMesh(`goggle_rim_${side}`, rimGeo, matBrass, false);
            gRim.position.set(gPt[0], gPt[1] + headCenterY, gPt[2]);
            gRim.rotation.set(Math.PI * 0.42, sgn * 0.28, 0);
            trunk.headPivot.add(gRim);
            rimGeo.dispose();

            const gGlassGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.010 * S], [0, 0.014 * S]], 10);
            const gGlass = makeMesh(`goggle_lens_${side}`, gGlassGeo, matGlass, false);
            gGlass.position.set(0, 0.014 * S, 0);
            gRim.add(gGlass);
            gGlassGeo.dispose();
        }
    }

    // ---- Arms, Pauldrons, Bracers, Mitten Hands & Sockets ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matScale, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.25, yEndFrac: 0.94,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`miner_bracer_${side}`, cuffGeo, matLeather)));
        cuffGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.36,
            clearance: 0.020 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_brass_trim_${side}`, cuffTrimGeo, matBrass, false));
        cuffTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rivetGeo = makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 6, amp: 0 });
            const rivet = makeMesh(`pauldron_rivet_${side}`, rivetGeo, matBrass, false);
            rivet.position.set(sgn * (pW * 0.46), 0.044 * S, 0.022 * S);
            pPivot.add(rivet);
            rivetGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.85, 0.088 * S, 0.018 * S, 2.5 / Math.max(0.05, pW * 0.85), 1.2 / Math.max(0.05, 0.088 * S), { oval: 0.78 }), 0.12);
                const subMesh = makeMesh(`pauldron_tier3_${side}`, subGeo, matBrass);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                subMesh.position.set(sgn * (pW * 0.50), -0.022 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    // ---- Legs, Knee Pads & Heavy Steel-Toed Mining Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTunic, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeCurvedPatch(0.072 * S, 0.068 * S, 0.016 * S, 8.5, 5.0, { oval: 0.78 });
        const kneePad = makeMesh(`knee_pad_${side}`, kneeGeo, matLeather, false);
        kneePad.position.set(0, -0.012 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- Mandatory & Role-Specific Hardware Sockets ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52 + L.basketD * 0.85)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.09 * S, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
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