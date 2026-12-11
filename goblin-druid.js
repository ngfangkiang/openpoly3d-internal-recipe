// Asset: goblin_druid | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Goblin Druid with articulated ears, tusked jaw morphs, modular druidic headgear, and herbalist totem gear.

export const meta = {
    id: 'goblin_druid',
    name: 'Goblin Druid',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'druid', 'fantasy', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_grove', options: ['moss_grove', 'autumn_spore', 'moonlit_bog'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.18, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['antler_crown', 'leaf_hood', 'mushroom_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Grove Druid', values: { colorway: 'moss_grove', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sprout Apprentice', values: { colorway: 'moss_grove', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'leaf_hood', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Barkwarden', values: { colorway: 'autumn_spore', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'antler_crown', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Sporecaller', values: { colorway: 'moonlit_bog', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'mushroom_cap', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fungal Forager', values: { colorway: 'autumn_spore', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'mushroom_cap', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gnarled_druid_staff', 'moss_herbalist_satchel', 'glowing_spore_lantern', 'ancient_forest_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        makeOffsetGroup, mountPivotAtLocal, snapToSurface, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_grove', 'autumn_spore', 'moonlit_bog'], 'moss_grove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_crown', 'leaf_hood', 'mushroom_cap'], 'antler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moss_grove: {
            skin: '#7BA457', robe: '#3B6E4C', leather: '#5A3A22', wood: '#8D6239',
            leaf: '#56A846', cap: '#C94A38', spots: '#FFF3DC', metal: '#D4A24C',
            hair: '#2E2620', blush: '#C8785A', gem: '#4EE870'
        },
        autumn_spore: {
            skin: '#869B4D', robe: '#8C4B32', leather: '#4D321E', wood: '#754C29',
            leaf: '#D48A3B', cap: '#B8472A', spots: '#FCE8C8', metal: '#DFAC48',
            hair: '#33241D', blush: '#CC6F52', gem: '#FF9E2C'
        },
        moonlit_bog: {
            skin: '#5E8A72', robe: '#2D3F54', leather: '#332A38', wood: '#5A4A42',
            leaf: '#3C8C7E', cap: '#5A448C', spots: '#DCF5FF', metal: '#9FB0C2',
            hair: '#232734', blush: '#8A6F8C', gem: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moss_grove;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.43 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.66 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.215 * S,
        lowerArmLen: 0.205 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.31 * S,
        soleH: 0.042 * S
    });

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_goblin_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_druid_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeaf = makeMat('mat_druid_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_druid_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_druid_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark' });
    const matCap = makeMat('mat_druid_cap', 'primary_surface', { color: pal.cap, roughness: 0.46, metalness: 0.04 });
    const matSpots = makeMat('mat_druid_spots', 'secondary_trim', { color: pal.spots, roughness: 0.56, metalness: 0.02 });
    const matMetal = makeMat('mat_druid_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_goblin_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', { color: '#B4F0E0', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGem = makeMat('mat_druid_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_druid_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.fillStyle = '#3B281B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.05;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.54);
        ctx.lineTo(cx, cy + r * 0.54);
        ctx.moveTo(cx, cy - r * 0.14);
        ctx.lineTo(cx - r * 0.34, cy - r * 0.40);
        ctx.moveTo(cx, cy - r * 0.14);
        ctx.lineTo(cx + r * 0.34, cy - r * 0.40);
        ctx.moveTo(cx, cy + r * 0.18);
        ctx.lineTo(cx - r * 0.28, cy + r * 0.42);
        ctx.moveTo(cx, cy + r * 0.18);
        ctx.lineTo(cx + r * 0.28, cy + r * 0.42);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.12,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_grove;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_goblin_blush) matByName.mat_goblin_blush.color.set(p.blush);
        if (matByName.mat_druid_robe) matByName.mat_druid_robe.color.set(p.robe);
        if (matByName.mat_druid_leaf) matByName.mat_druid_leaf.color.set(p.leaf);
        if (matByName.mat_druid_leather) matByName.mat_druid_leather.color.set(p.leather);
        if (matByName.mat_druid_wood) matByName.mat_druid_wood.color.set(p.wood);
        if (matByName.mat_druid_cap) matByName.mat_druid_cap.color.set(p.cap);
        if (matByName.mat_druid_spots) matByName.mat_druid_spots.color.set(p.spots);
        if (matByName.mat_druid_metal) matByName.mat_druid_metal.color.set(p.metal);
        if (matByName.mat_goblin_hair) matByName.mat_goblin_hair.color.set(p.hair);
        if (matByName.mat_druid_gem) {
            matByName.mat_druid_gem.color.set(g);
            setDayEmissive(matByName.mat_druid_gem, g, 0.28);
            setNightEmissive(matByName.mat_druid_gem, g, 1.4);
        }
        if (matByName.mat_druid_rune_decal) {
            setDayEmissive(matByName.mat_druid_rune_decal, g, 0.14);
            setNightEmissive(matByName.mat_druid_rune_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const trimBandGeo = makeConformedGarmentShell(torsoSpec, 0.025 * S, 0.062 * S, {
        isTrimBand: true, thickness: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('tunic_leaf_trim', trimBandGeo, matLeaf)));
    trimBandGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.065 * S, 0.140 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.4);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeSmoothBlob(0.018 * S, { scaleX: 1.0, scaleY: 1.15, scaleZ: 0.65, amp: 0.04, seed: 11 });
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.42, 0.10 * S, 0.03 * S],
        { mode: 'cross_chest', clearance: 0.034 * S, strapWidth: 0.038 * S, strapThick: 0.011 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.58, 0.24, 0.020 * S);
    const medGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.018 * S, 0.018 * S, 2, 2.4);
    const medallion = markNamedPart(makeMesh('chest_totem_medallion', medGeo, matWood));
    medallion.position.set(medPos[0], medPos[1], medPos[2]);
    medallion.rotation.y = 0.22;
    trunk.torsoPivot.add(medallion);
    medGeo.dispose();
    mountSurfaceDecal('chest_rune_decal', medallion, matRuneDecal, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.48, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.072 * S, 0.088 * S, 0.068 * S, 0.018 * S, 2, 2.3);
    const pouchBody = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    pouchBody.position.set(pouchPos[0], pouchPos[1] - 0.025 * S, pouchPos[2]);
    pouchBody.rotation.z = -0.14;
    trunk.torsoPivot.add(pouchBody);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.078 * S, 0.042 * S, 0.074 * S, 0.014 * S, 2, 2.3);
    const pouchFlap = makeMesh('hip_pouch_flap_l', pouchFlapGeo, matLeaf);
    pouchFlap.position.set(pouchPos[0] + 0.004 * S, pouchPos[1] + 0.008 * S, pouchPos[2]);
    pouchFlap.rotation.z = -0.14;
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] + 0.036 * S, pouchPos[1] - 0.006 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.44, 0.020 * S);
    const rVial = 0.026 * S;
    const vialGlassGeo = makeLatheProfile([
        [0, 0], [rVial * 0.72, 0.004 * S], [rVial, 0.028 * S],
        [rVial * 0.88, 0.056 * S], [rVial * 0.44, 0.074 * S], [rVial * 0.52, 0.086 * S], [0, 0.086 * S]
    ], 12);
    const vialGlass = makeMesh('hip_vial_glass_r', vialGlassGeo, matGlass, false);
    vialGlass.position.set(vialPos[0], vialPos[1] - 0.068 * S, vialPos[2]);
    vialGlass.rotation.z = 0.16;
    trunk.torsoPivot.add(vialGlass);
    vialGlassGeo.dispose();

    const vialCoreGeo = makeLatheProfile([
        [0, 0.008 * S], [rVial * 0.76, 0.024 * S], [rVial * 0.72, 0.048 * S], [0, 0.052 * S]
    ], 10);
    const vialCore = makeMesh('hip_vial_liquid_r', vialCoreGeo, matGem, false);
    vialCore.position.copy(vialGlass.position);
    vialCore.rotation.copy(vialGlass.rotation);
    trunk.torsoPivot.add(vialCore);
    vialCoreGeo.dispose();

    const vialCorkGeo = makeLatheProfile([
        [0, 0.080 * S], [rVial * 0.42, 0.080 * S], [rVial * 0.48, 0.102 * S], [0, 0.102 * S]
    ], 10);
    const vialCork = makeMesh('hip_vial_cork_r', vialCorkGeo, matWood);
    vialCork.position.copy(vialGlass.position);
    vialCork.rotation.copy(vialGlass.rotation);
    trunk.torsoPivot.add(vialCork);
    vialCorkGeo.dispose();

    const backY = trunk.toUpperTorsoY(L.torsoH * 0.34);
    const backZ = -(L.torsoD * 0.5 + 0.040 * S);
    const herbRollGeo = makeLatheProfile([
        [0, -0.105 * S], [0.042 * S, -0.105 * S], [0.048 * S, 0], [0.042 * S, 0.105 * S], [0, 0.105 * S]
    ], 12);
    const herbRoll = markNamedPart(makeMesh('back_herb_roll', herbRollGeo, matLeaf));
    herbRoll.rotation.z = Math.PI * 0.5;
    herbRoll.position.set(0, backY, backZ);
    trunk.upperTorsoHost.add(herbRoll);
    herbRollGeo.dispose();

    for (const [idx, tx] of [-0.062 * S, 0.062 * S].entries()) {
        const tieGeo = makeLatheProfile([
            [0, -0.010 * S], [0.053 * S, -0.010 * S], [0.053 * S, 0.010 * S], [0, 0.010 * S]
        ], 12);
        const tie = makeMesh(`back_herb_tie_${idx + 1}`, tieGeo, matLeather);
        tie.rotation.z = Math.PI * 0.5;
        tie.position.set(tx, backY, backZ);
        trunk.upperTorsoHost.add(tie);
        tieGeo.dispose();
    }

    const totemPostGeo = makeTaperedTube([
        [-0.085 * S, backY - 0.04 * S, backZ + 0.015 * S],
        [-0.098 * S, backY + 0.10 * S, backZ - 0.008 * S],
        [-0.118 * S, backY + 0.22 * S, backZ - 0.025 * S]
    ], [0.016 * S, 0.014 * S, 0.010 * S], 10, 8, { profile: 'round' });
    trunk.upperTorsoHost.add(makeMesh('back_totem_post', totemPostGeo, matWood));
    totemPostGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0.004 * S], [0.024 * S, 0.022 * S], [0, 0.032 * S]
    ], 10);
    const lanternCap = makeMesh('back_spore_cap', lanternCapGeo, matMetal);
    lanternCap.position.set(-0.118 * S, backY + 0.195 * S, backZ - 0.025 * S);
    trunk.upperTorsoHost.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternCoreGeo = makeSmoothBlob(0.024 * S, { scaleX: 0.9, scaleY: 1.2, scaleZ: 0.9, amp: 0.06, seed: 29 });
    const lanternCore = makeMesh('back_spore_core', lanternCoreGeo, matGem, false);
    lanternCore.position.set(-0.118 * S, backY + 0.172 * S, backZ - 0.025 * S);
    trunk.upperTorsoHost.add(lanternCore);
    lanternCoreGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.024 * S], [0.072 * S, -0.024 * S], [0.086 * S, 0], [0.072 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const collarMesh = makeMesh('neck_vine_collar', collarGeo, matWood);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.026 * S, { scaleX: 1.35, scaleY: 0.72, scaleZ: 0.45, amp: 0.02, seed: sgn > 0 ? 3 : 5 });
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'feral_snout' : 'feral_snout',
        mouthStyle: 'tusked_jaw'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [sgn * (L.headRx * 0.90), L.headH * 0.44, -0.015 * S], {
            role: 'ear_flap', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: [-18, 18] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0.06, -sgn * 0.24, sgn * 0.14] });
        const earGeo = makeTaperedTube([
            [-sgn * 0.028 * S, 0, 0],
            [sgn * 0.048 * S, 0.012 * S, -0.006 * S],
            [sgn * 0.125 * S, 0.032 * S, -0.020 * S],
            [sgn * 0.190 * S, 0.056 * S, -0.032 * S]
        ], [0.042 * S, 0.036 * S, 0.020 * S, 0.005 * S], 12, 8, {
            profile: 'blade_lock', aspect: 0.46, normalHint: [0, 0, 1], widthHint: [0, 1, 0]
        });
        earOffset.add(markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14);
            const earCuff = makeMesh('ear_cuff_l', ringGeo, matMetal);
            earCuff.position.set(0.092 * S, 0.014 * S, -0.014 * S);
            earCuff.rotation.y = Math.PI * 0.45;
            earOffset.add(earCuff);
            ringGeo.dispose();
        }
    }

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, {
        hasAhoge: headgearStyle === 'antler_crown',
        underHelmet: headgearStyle !== 'antler_crown'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'antler_crown') {
        const crownPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = (i / 16) * 360 - 180;
            const pt = evalVinylHeadPoint(L.headH, az, 36, 0.016 * S);
            crownPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circletGeo = makeTaperedTube(crownPts, 0.016 * S, 24, 8, { profile: 'round', closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('druid_vine_circlet', circletGeo, matWood)));
        circletGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 36, 0.026 * S);
        const browGemGeo = makeSmoothBlob(0.024 * S, { scaleX: 0.85, scaleY: 1.25, scaleZ: 0.65, amp: 0.05, seed: 17 });
        const browGem = makeMesh('crown_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rootPt = evalVinylHeadPoint(L.headH, sgn * 44, 42, 0.008 * S);
            const ry = rootPt[1] + L.headH * 0.46;
            const hScale = side === 'l' ? 1.12 : 0.94;
            const mainGeo = makeTaperedTube([
                [rootPt[0], ry - 0.01 * S, rootPt[2]],
                [rootPt[0] + sgn * 0.045 * S, ry + 0.075 * S * hScale, rootPt[2] - 0.015 * S],
                [rootPt[0] + sgn * 0.095 * S, ry + 0.165 * S * hScale, rootPt[2] - 0.032 * S],
                [rootPt[0] + sgn * 0.078 * S, ry + 0.235 * S * hScale, rootPt[2] - 0.012 * S]
            ], [0.018 * S, 0.014 * S, 0.010 * S, 0.004 * S], 12, 8, { profile: 'round' });
            trunk.headPivot.add(markNamedPart(makeMesh(`druid_antler_${side}`, mainGeo, matWood)));
            mainGeo.dispose();

            const tineGeo = makeTaperedTube([
                [rootPt[0] + sgn * 0.068 * S, ry + 0.115 * S * hScale, rootPt[2] - 0.022 * S],
                [rootPt[0] + sgn * 0.135 * S, ry + 0.155 * S * hScale, rootPt[2] + 0.018 * S],
                [rootPt[0] + sgn * 0.148 * S, ry + 0.198 * S * hScale, rootPt[2] + 0.035 * S]
            ], [0.011 * S, 0.008 * S, 0.0035 * S], 8, 6, { profile: 'round' });
            trunk.headPivot.add(makeMesh(`druid_antler_tine_${side}`, tineGeo, matWood));
            tineGeo.dispose();
        }
    } else if (headgearStyle === 'leaf_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', expand: 1.07, crownExpand: 1.09, faceOpenHalfWDeg: 56,
            browPeak: 0.028 * S, tailLength: 0.16 * S, foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('druid_leaf_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leafGeo = makeTaperedTube([
                [sgn * 0.035 * S, L.headH * 0.90, 0.15 * S],
                [sgn * 0.095 * S, L.headH * 0.96, 0.11 * S],
                [sgn * 0.140 * S, L.headH * 0.92, 0.05 * S]
            ], [0.022 * S, 0.028 * S, 0.006 * S], 8, 6, { profile: 'blade_lock', aspect: 0.35, normalHint: [0, 1, 0] });
            trunk.headPivot.add(makeMesh(`hood_leaf_crest_${side}`, leafGeo, matLeaf));
            leafGeo.dispose();
        }

        const hoodGemGeo = makeSmoothBlob(0.020 * S, { scaleX: 1.0, scaleY: 1.2, scaleZ: 0.65, amp: 0.04, seed: 23 });
        const hoodGem = makeMesh('hood_brow_gem', hoodGemGeo, matGem, false);
        hoodGem.position.set(0, L.headH * 0.89, 0.195 * S);
        trunk.headPivot.add(hoodGem);
        hoodGemGeo.dispose();
    } else {
        const rCap = 0.285 * S;
        const capGroup = makeOffsetGroup(trunk.headPivot, 'mushroom_hat_offset', { rot: [-0.08, 0, 0.09], pos: [0, L.headH * 0.82, -0.012 * S] });
        const capGeo = makeLatheProfile([
            [0, 0.015 * S], [rCap * 0.55, 0.010 * S], [rCap * 0.94, 0.018 * S],
            [rCap, 0.045 * S], [rCap * 0.86, 0.108 * S], [rCap * 0.52, 0.156 * S], [0, 0.172 * S]
        ], 18);
        capGroup.add(markNamedPart(makeMesh('druid_mushroom_cap', capGeo, matCap)));
        capGeo.dispose();

        const gillGeo = makeLatheProfile([
            [0, -0.006 * S], [rCap * 0.88, 0.008 * S], [rCap * 0.88, 0.014 * S], [0, 0.014 * S]
        ], 16);
        capGroup.add(makeMesh('druid_mushroom_gills', gillGeo, matSpots));
        gillGeo.dispose();

        const spotOffsets = [
            [0.14 * S, 0.095 * S, 0.14 * S, 0.038 * S],
            [-0.16 * S, 0.082 * S, 0.12 * S, 0.032 * S],
            [0.02 * S, 0.148 * S, 0.09 * S, 0.034 * S],
            [-0.12 * S, 0.105 * S, -0.14 * S, 0.036 * S],
            [0.15 * S, 0.088 * S, -0.13 * S, 0.030 * S]
        ];
        for (const [idx, sp] of spotOffsets.entries()) {
            const spotGeo = makeSmoothBlob(sp[3], { scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, amp: 0.04, seed: 40 + idx });
            const spotMesh = makeMesh(`mushroom_spot_${idx + 1}`, spotGeo, matSpots, false);
            spotMesh.position.set(sp[0], sp[1], sp[2]);
            spotMesh.rotation.set(sp[2] * 2.2, 0, -sp[0] * 2.2);
            capGroup.add(spotMesh);
            spotGeo.dispose();
        }

        const miniSporeGeo = makeSmoothBlob(0.022 * S, { scaleX: 0.9, scaleY: 1.15, scaleZ: 0.9, amp: 0.05, seed: 51 });
        const miniSpore = makeMesh('mushroom_crown_gem', miniSporeGeo, matGem, false);
        miniSpore.position.set(0.11 * S, 0.135 * S, 0.06 * S);
        capGroup.add(miniSpore);
        miniSporeGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bark_bracer_${side}`, bracerGeo, matWood));
        bracerGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.35, yEndFrac: 0.55, clearance: 0.018 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_band_${side}`, bandGeo, matMetal));
        bandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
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
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.76 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`bark_pauldron_${side}`, pGeo, matWood));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const leafLayerGeo = makeCurvedPatch(pW * 0.88, 0.11 * S, 0.014 * S, 2.5 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.11 * S), { oval: 0.80 });
            const leafLayer = makeMesh(`pauldron_moss_${side}`, leafLayerGeo, matLeaf);
            leafLayer.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            leafLayer.position.set(sgn * (pW * 0.30), 0.034 * S, 0);
            pPivot.add(leafLayer);
            leafLayerGeo.dispose();

            if (pauldronsTier >= 3) {
                const hornGeo = makeTaperedTube([
                    [sgn * (pW * 0.36), 0.035 * S, 0],
                    [sgn * (pW * 0.58), 0.088 * S, -0.012 * S],
                    [sgn * (pW * 0.52), 0.140 * S, -0.022 * S]
                ], [0.016 * S, 0.011 * S, 0.004 * S], 8, 6, { profile: 'round' });
                pPivot.add(makeMesh(`pauldron_twig_${side}`, hornGeo, matWood));
                hornGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const wrapGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.12, yEndFrac: 0.62, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, wrapGeo, matLeaf));
        wrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matWood, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S
        });
    }

    buildHumanoidScarf(torsoSpec, trunk, matLeaf, {
        scale: S, side: 'l', cowlRadius: 0.024 * S, tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.68), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.56, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), 0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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