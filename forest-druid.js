// Asset: forest_druid | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Forest Druid with layered bark/cloth garments, antler/hood/leaf headgear, herbalist asymmetry & dorsal rune totem.

export const meta = {
    id: 'forest_druid',
    name: 'Forest Druid',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'druid', 'mage', 'nature', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_grove', options: ['emerald_grove', 'autumn_hearth', 'moonlit_glade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.88, max: 1.20, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_circlet', options: ['antler_circlet', 'ranger_hood', 'leaf_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Grove', values: { colorway: 'emerald_grove', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'antler_circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sapling Initiate', values: { colorway: 'emerald_grove', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'leaf_crown', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Archdruid', values: { colorway: 'autumn_hearth', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'antler_circlet', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Glade', values: { colorway: 'moonlit_glade', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Wanderer', values: { colorway: 'autumn_hearth', accentColor: '#FF9E2C', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['druid_gnarled_staff', 'forest_spirit_owl', 'mossy_rune_stone', 'elven_grove_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeHoodShell, bakeConvexEdgeHighlight, makeVinylHead,
        mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, evalVinylHeadPoint,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, snapToSurface, registerJoint,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_grove', 'autumn_hearth', 'moonlit_glade'], 'emerald_grove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.20, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_circlet', 'ranger_hood', 'leaf_crown'], 'antler_circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        emerald_grove: {
            robe: '#3B8C5A', bark: '#7A5230', leather: '#5A3A22', leaf: '#56A846',
            antler: '#E2D4BC', brass: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', rune: '#4AF67A'
        },
        autumn_hearth: {
            robe: '#A85832', bark: '#5C3B22', leather: '#4A2E1B', leaf: '#D97E2A',
            antler: '#D8C5A4', brass: '#E0A842', skin: '#F0BE9E', hair: '#4A2C1E', rune: '#FF9E2C'
        },
        moonlit_glade: {
            robe: '#2D5863', bark: '#545A66', leather: '#2E3340', leaf: '#4BA39C',
            antler: '#D6E2E8', brass: '#B8C4D0', skin: '#EBD0BC', hair: '#262A34', rune: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.emerald_grove;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_druid_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_druid_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_druid_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBark = makeMat('mat_druid_bark', 'wood_natural', { color: pal.bark, roughness: 0.74, metalness: 0.03, microKind: 'bark' });
    const matLeather = makeMat('mat_druid_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matLeaf = makeMat('mat_druid_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.54, metalness: 0.02, microKind: 'cloth_fold' });
    const matAntler = makeMat('mat_druid_antler', 'stone_mineral', { color: pal.antler, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_druid_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBrass = makeMat('mat_druid_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matGlass = makeMat('mat_druid_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide });
    const matRune = makeMat('mat_druid_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.30,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matRune, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.18] });

    const matEmblem = makeCanvasDecal('mat_druid_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#4B321C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#56A846';
        ctx.lineWidth = w * 0.05;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy + r * 0.52);
        ctx.lineTo(cx, cy - r * 0.42);
        ctx.moveTo(cx, cy + r * 0.10);
        ctx.quadraticCurveTo(cx - r * 0.36, cy - r * 0.05, cx - r * 0.30, cy - r * 0.34);
        ctx.moveTo(cx, cy + r * 0.10);
        ctx.quadraticCurveTo(cx + r * 0.36, cy - r * 0.05, cx + r * 0.30, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.48, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_grove;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_druid_robe) matByName.mat_druid_robe.color.set(p.robe);
        if (matByName.mat_druid_bark) matByName.mat_druid_bark.color.set(p.bark);
        if (matByName.mat_druid_leather) matByName.mat_druid_leather.color.set(p.leather);
        if (matByName.mat_druid_leaf) matByName.mat_druid_leaf.color.set(p.leaf);
        if (matByName.mat_druid_antler) matByName.mat_druid_antler.color.set(p.antler);
        if (matByName.mat_druid_brass) matByName.mat_druid_brass.color.set(p.brass);
        if (matByName.mat_druid_skin) matByName.mat_druid_skin.color.set(p.skin);
        if (matByName.mat_druid_hair) matByName.mat_druid_hair.color.set(p.hair);
        if (matByName.mat_druid_rune) {
            matByName.mat_druid_rune.color.set(g);
            setDayEmissive(matByName.mat_druid_rune, g, 0.30);
            setNightEmissive(matByName.mat_druid_rune, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 22, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_robe_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const corsetGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.36, L.torsoH * 0.84, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const corsetMesh = markNamedPart(makeMesh('druid_bark_corset', corsetGeo, matBark));
    corsetMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(corsetMesh);
    corsetGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.024 * S, 0.009 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('druid_belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = makeLatheProfile([[0, -0.012 * S], [0.016 * S, -0.004 * S], [0.018 * S, 0.004 * S], [0, 0.014 * S]], 10);
    const buckleGem = makeMesh('druid_belt_gem', buckleGemGeo, matRune, false);
    buckleGem.rotation.x = Math.PI * 0.5;
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const talismanPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const talismanGeo = makeLatheProfile([
        [0, -0.008 * S], [0.036 * S, -0.008 * S], [0.042 * S, 0], [0.038 * S, 0.009 * S], [0, 0.009 * S]
    ], 16);
    const talismanMesh = makeMesh('druid_chest_talisman', talismanGeo, matBark, false);
    talismanMesh.rotation.x = Math.PI * 0.5;
    talismanMesh.position.set(talismanPos[0], trunk.toUpperTorsoY(talismanPos[1]), talismanPos[2]);
    trunk.upperTorsoHost.add(talismanMesh);
    talismanGeo.dispose();
    mountSurfaceDecal('druid_talisman_decal', talismanMesh, matEmblem, [0.066 * S, 0.066 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.40, L.torsoH * 0.88, 0.02 * S],
        [-L.torsoW * 0.42, 0.12 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(makeMesh('druid_bandolier', bandolierGeo, matLeather));
    bandolierGeo.dispose();

    const satchelX = pelvisW * 0.5 + 0.028 * S;
    const satchelGeo = makeRoundedBox(0.068 * S, 0.105 * S, 0.095 * S, 0.016 * S, 2, 2.3);
    const satchelMesh = markNamedPart(makeMesh('druid_herb_satchel', satchelGeo, matLeather));
    satchelMesh.position.set(satchelX, 0.01 * S, 0.015 * S);
    satchelMesh.rotation.set(0.06, 0.08, -0.10);
    trunk.hipsPivot.add(satchelMesh);
    satchelGeo.dispose();

    const flapGeo = makeRoundedBox(0.074 * S, 0.044 * S, 0.102 * S, 0.012 * S, 2, 2.3);
    const flapMesh = makeMesh('druid_satchel_flap', flapGeo, matBark, false);
    flapMesh.position.set(0.004 * S, 0.036 * S, 0);
    satchelMesh.add(flapMesh);
    flapGeo.dispose();

    const claspGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    const claspMesh = makeMesh('druid_satchel_clasp', claspGeo, matBrass, false);
    claspMesh.position.set(0.038 * S, 0.014 * S, 0);
    satchelMesh.add(claspMesh);
    claspGeo.dispose();

    for (const i of [0, 1]) {
        const sprigGeo = makeCurvedPatch(0.028 * S, 0.062 * S, 0.007 * S, 4.0, 2.5, { oval: 0.85 });
        const sprig = makeMesh(`druid_satchel_leaf_${i}`, sprigGeo, matLeaf, false);
        sprig.position.set(0.012 * S, 0.062 * S, (i === 0 ? -0.018 : 0.020) * S);
        sprig.rotation.set(0.25 * (i === 0 ? -1 : 1), 0.4, -0.35 + i * 0.25);
        satchelMesh.add(sprig);
        sprigGeo.dispose();
    }

    const vialX = -(pelvisW * 0.5 + 0.026 * S);
    const vialGroup = new THREE.Group();
    vialGroup.name = 'druid_vial_group';
    vialGroup.position.set(vialX, 0.02 * S, 0.025 * S);
    vialGroup.rotation.set(0.05, 0, 0.14);
    trunk.hipsPivot.add(vialGroup);

    const vialBodyGeo = makeLatheProfile([
        [0, -0.042 * S], [0.020 * S, -0.040 * S], [0.028 * S, -0.018 * S],
        [0.024 * S, 0.014 * S], [0.013 * S, 0.028 * S], [0.015 * S, 0.038 * S], [0, 0.038 * S]
    ], 12);
    vialGroup.add(makeMesh('druid_seed_vial', vialBodyGeo, matGlass, false));
    vialBodyGeo.dispose();

    const vialCoreGeo = makeLatheProfile([[0, -0.032 * S], [0.018 * S, -0.022 * S], [0.019 * S, 0.004 * S], [0, 0.012 * S]], 10);
    vialGroup.add(makeMesh('druid_vial_glow', vialCoreGeo, matRune, false));
    vialCoreGeo.dispose();

    const vialCapGeo = makeLatheProfile([[0, 0.032 * S], [0.015 * S, 0.032 * S], [0.017 * S, 0.050 * S], [0, 0.052 * S]], 10);
    vialGroup.add(makeMesh('druid_vial_cap', vialCapGeo, matBark, false));
    vialCapGeo.dispose();

    const backZ = -(L.torsoD * 0.5 + 0.042 * S);
    const totemY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const totemRingPts = [];
    const rTotem = 0.092 * S;
    for (let i = 0; i <= 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        totemRingPts.push([Math.cos(a) * rTotem, totemY + Math.sin(a) * rTotem * 1.12, backZ]);
    }
    const totemRingGeo = makeTaperedTube(totemRingPts, 0.014 * S, 18, 8, { closed: true, profile: 'round' });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('druid_back_totem', totemRingGeo, matBark)));
    totemRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        const hornPts = [
            [sgn * rTotem * 0.72, totemY + rTotem * 0.58, backZ + 0.006 * S],
            [sgn * (rTotem + 0.045 * S), totemY + rTotem * 1.25, backZ - 0.016 * S],
            [sgn * (rTotem + 0.025 * S), totemY + rTotem * 1.85, backZ - 0.028 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.015 * S, 0.011 * S, 0.005 * S], 10, 7);
        trunk.upperTorsoHost.add(makeMesh(`druid_totem_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matAntler));
        hornGeo.dispose();

        const beadGeo = makeLatheProfile([[0, -0.014 * S], [0.012 * S, 0], [0, 0.014 * S]], 8);
        const bead = makeMesh(`druid_totem_bead_${sgn > 0 ? 'l' : 'r'}`, beadGeo, matBrass, false);
        bead.position.set(sgn * rTotem * 0.52, totemY - rTotem * 1.18, backZ);
        trunk.upperTorsoHost.add(bead);
        beadGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, totemY, backZ - 0.006 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
    });
    const crystalGeo = makeLatheProfile([
        [0, -0.052 * S], [0.026 * S, -0.012 * S], [0.028 * S, 0.012 * S], [0, 0.056 * S]
    ], 6);
    corePivot.add(markNamedPart(makeMesh('druid_totem_crystal', crystalGeo, matRune, false)));
    crystalGeo.dispose();

    const robeTailPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.018 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 32], z: [-14, 14] }
    });
    const robeTailGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.36 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.85, bottomWidthRatio: 1.28,
        curveZ: -0.045 * S, wrapCurvX: 1.25, pleatAmp: 0.009 * S, pleatCount: 3, centered: false
    });
    const robeTailRig = bindAutoSkinByAxis('druid_robe_coattail', robeTailGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeTailPivot
    });
    robeTailGeo.dispose();
    robeTailRig.mesh.receiveShadow = false;
    robeTailRig.bones.forEach((b) => registerJoint(b, {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-14, 30], z: [-14, 14] }
    }));

    buildHumanoidScarf(torsoSpec, trunk, matLeaf, { scale: S, side: 'l', tasselMat: matBrass });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.094 * S, 0.012 * S], [0.088 * S, 0.032 * S], [0.066 * S, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const collarMesh = makeMesh('druid_leaf_collar', collarGeo, matLeaf);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.016 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.010 * S);
        const earPts = [
            [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]],
            [earBase[0] + sgn * 0.048 * S, earBase[1] + L.headH * 0.46 + 0.012 * S, earBase[2] - 0.014 * S],
            [earBase[0] + sgn * 0.086 * S, earBase[1] + L.headH * 0.46 + 0.028 * S, earBase[2] - 0.026 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.020 * S, 0.014 * S, 0.004 * S], 8, 7, { profile: 'blade_lock', normalHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh(`druid_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin));
        earGeo.dispose();
    }

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeLatheProfile([[0, -0.003 * S], [0.022 * S, 0], [0, 0.003 * S]], 10);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        blushMesh.rotation.x = Math.PI * 0.5;
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle !== 'ranger_hood',
        underHelmet: headgearStyle === 'ranger_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'antler_circlet') {
        const bandPts = [];
        for (let i = 0; i <= 18; i++) {
            const az = -180 + (i / 18) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 36, 0.016 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.013 * S, 24, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('druid_antler_circlet', bandGeo, matBark)));
        bandGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 36, 0.024 * S);
        const browBezelGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.008 * S, 2, 2.5);
        const browBezel = makeMesh('druid_circlet_bezel', browBezelGeo, matBrass, false);
        browBezel.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        browBezel.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(browBezel);
        browBezelGeo.dispose();

        const browGemGeo = makeLatheProfile([[0, -0.010 * S], [0.012 * S, 0], [0, 0.012 * S]], 8);
        const browGem = makeMesh('druid_circlet_gem', browGemGeo, matRune, false);
        browGem.rotation.x = Math.PI * 0.5;
        browGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2] + 0.008 * S);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const rootPt = evalVinylHeadPoint(L.headH, sgn * 48, 44, 0.008 * S);
            const ry = rootPt[1] + L.headH * 0.46;
            const mainPts = [
                [rootPt[0], ry, rootPt[2]],
                [rootPt[0] + sgn * 0.075 * S, ry + 0.078 * S, rootPt[2] - 0.018 * S],
                [rootPt[0] + sgn * 0.145 * S, ry + 0.165 * S, rootPt[2] - 0.012 * S],
                [rootPt[0] + sgn * 0.125 * S, ry + 0.245 * S, rootPt[2] + 0.022 * S]
            ];
            const mainGeo = makeTaperedTube(mainPts, [0.018 * S, 0.014 * S, 0.010 * S, 0.005 * S], 14, 7);
            trunk.headPivot.add(markNamedPart(makeMesh(`druid_antler_main_${sgn > 0 ? 'l' : 'r'}`, mainGeo, matAntler)));
            mainGeo.dispose();

            const tine1Pts = [
                [rootPt[0] + sgn * 0.068 * S, ry + 0.072 * S, rootPt[2] - 0.015 * S],
                [rootPt[0] + sgn * 0.082 * S, ry + 0.132 * S, rootPt[2] + 0.036 * S]
            ];
            const tine1Geo = makeTaperedTube(tine1Pts, [0.011 * S, 0.004 * S], 8, 6);
            trunk.headPivot.add(makeMesh(`druid_antler_tine1_${sgn > 0 ? 'l' : 'r'}`, tine1Geo, matAntler));
            tine1Geo.dispose();

            const tine2Pts = [
                [rootPt[0] + sgn * 0.132 * S, ry + 0.152 * S, rootPt[2] - 0.014 * S],
                [rootPt[0] + sgn * 0.188 * S, ry + 0.198 * S, rootPt[2] - 0.032 * S]
            ];
            const tine2Geo = makeTaperedTube(tine2Pts, [0.009 * S, 0.004 * S], 8, 6);
            trunk.headPivot.add(makeMesh(`druid_antler_tine2_${sgn > 0 ? 'l' : 'r'}`, tine2Geo, matAntler));
            tine2Geo.dispose();

            if (sgn > 0) {
                const sproutGeo = makeCurvedPatch(0.032 * S, 0.056 * S, 0.007 * S, 4.2, 2.2, { oval: 0.85 });
                const sprout = makeMesh('druid_antler_sprout_leaf', sproutGeo, matLeaf, false);
                sprout.position.set(rootPt[0] + 0.125 * S, ry + 0.175 * S, rootPt[2] + 0.004 * S);
                sprout.rotation.set(0.3, 0.5, -0.65);
                trunk.headPivot.add(sprout);
                sproutGeo.dispose();
            }
        }
    } else if (headgearStyle === 'ranger_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', expand: 0.028 * S, browOverhang: 0.022 * S, faceOpenHalfWDeg: 56
        });
        const hoodMesh = markNamedPart(makeMesh('druid_ranger_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const pinPt = evalVinylHeadPoint(L.headH, 28, 34, 0.036 * S);
        const pinGeo = makeLatheProfile([[0, -0.006 * S], [0.016 * S, 0], [0, 0.008 * S]], 10);
        const pinMesh = makeMesh('druid_hood_pin', pinGeo, matBrass, false);
        pinMesh.rotation.x = Math.PI * 0.5;
        pinMesh.position.set(pinPt[0], pinPt[1] + L.headH * 0.46, pinPt[2]);
        trunk.headPivot.add(pinMesh);
        pinGeo.dispose();

        const hoodLeafGeo = makeCurvedPatch(0.034 * S, 0.068 * S, 0.007 * S, 3.8, 2.2, { oval: 0.84 });
        const hoodLeaf = makeMesh('druid_hood_leaf', hoodLeafGeo, matLeaf, false);
        hoodLeaf.position.set(pinPt[0] + 0.014 * S, pinPt[1] + L.headH * 0.46 + 0.016 * S, pinPt[2] - 0.006 * S);
        hoodLeaf.rotation.set(-0.25, 0.45, -0.55);
        trunk.headPivot.add(hoodLeaf);
        hoodLeafGeo.dispose();
    } else {
        const vinePts = [];
        for (let i = 0; i <= 18; i++) {
            const az = -180 + (i / 18) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 38, 0.016 * S);
            vinePts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const vineGeo = makeTaperedTube(vinePts, 0.012 * S, 24, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('druid_leaf_crown_vine', vineGeo, matBark)));
        vineGeo.dispose();

        const leafAngles = [-145, -95, -48, 0, 45, 92, 140];
        for (const [idx, az] of leafAngles.entries()) {
            const pt = evalVinylHeadPoint(L.headH, az, 42, 0.022 * S);
            const lfGeo = makeCurvedPatch(0.044 * S, 0.072 * S, 0.008 * S, 3.6, 2.0, { oval: 0.86 });
            const lf = makeMesh(`druid_crown_leaf_${idx}`, lfGeo, matLeaf, false);
            lf.position.set(pt[0], pt[1] + L.headH * 0.46 + 0.012 * S, pt[2]);
            lf.rotation.set(-0.35 + (rand() - 0.5) * 0.14, (az * Math.PI) / 180, (rand() - 0.5) * 0.22);
            trunk.headPivot.add(lf);
            lfGeo.dispose();
        }
        for (const [idx, az] of [-24, 24, 180].entries()) {
            const pt = evalVinylHeadPoint(L.headH, az, 40, 0.026 * S);
            const budGeo = makeLatheProfile([[0, -0.010 * S], [0.011 * S, 0], [0, 0.012 * S]], 8);
            const bud = makeMesh(`druid_crown_bud_${idx}`, budGeo, matRune, false);
            bud.position.set(pt[0], pt[1] + L.headH * 0.46, pt[2]);
            trunk.headPivot.add(bud);
            budGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matBark)));
        bracerGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.68, yEndFrac: 0.84, clearance: 0.018 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_band_${side}`, bandGeo, matBrass, false));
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
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBark));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const mossGeo = makeCurvedPatch(pW * 0.86, 0.11 * S, 0.012 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, 0.11 * S), { oval: 0.78 });
            const mossMesh = makeMesh(`pauldron_leaf_${side}`, mossGeo, matLeaf, false);
            mossMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            mossMesh.position.set(sgn * (pW * 0.36), 0.036 * S, 0);
            pPivot.add(mossMesh);
            mossGeo.dispose();

            if (pauldronsTier >= 3) {
                const spurPts = [
                    [sgn * (pW * 0.48), 0.034 * S, -0.008 * S],
                    [sgn * (pW * 0.82), 0.095 * S, -0.020 * S],
                    [sgn * (pW * 0.74), 0.145 * S, -0.012 * S]
                ];
                const spurGeo = makeTaperedTube(spurPts, [0.016 * S, 0.011 * S, 0.005 * S], 10, 6);
                pPivot.add(makeMesh(`pauldron_spur_${side}`, spurGeo, matAntler));
                spurGeo.dispose();

                const orbGeo = makeLatheProfile([[0, -0.012 * S], [0.014 * S, 0], [0, 0.012 * S]], 8);
                const orb = makeMesh(`pauldron_rune_${side}`, orbGeo, matRune, false);
                orb.position.set(sgn * (pW * 0.38), 0.044 * S, 0.028 * S);
                pPivot.add(orb);
                orbGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matBark, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S });

        const bootCuffGeo = makeConformedLimbCuff(leg, {
            yStartFrac: 0.44, yEndFrac: 0.60, clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_leaf_cuff_${side}`, bootCuffGeo, matLeaf, false));
        bootCuffGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [satchelX, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), -0.02 * S], [0, 0, 0], {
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