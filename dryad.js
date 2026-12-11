// Asset: dryad | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Forest Dryad (biped_humanoid, 1.75m) with living bark corset, leaf petal coattails,
// articulated fae ears, heartwood core, diagonal vine bandolier, and interchangeable antler/blossom crowns.

export const meta = {
    id: 'dryad',
    name: 'Forest Dryad',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dryad', 'forest', 'nature', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spring_grove', options: ['spring_grove', 'autumn_ember', 'moonlit_glade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.88, max: 1.16, step: 0.04 },
        antlerStyle: { type: 'select', group: 'structure', default: 'branch_crown', options: ['branch_crown', 'blossom_wreath', 'ancient_stag'] },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Grove', values: { colorway: 'spring_grove', accentColor: '', buildWidth: 0.96, antlerStyle: 'branch_crown', pauldronsTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sprout Nymph', values: { colorway: 'spring_grove', accentColor: '', buildWidth: 0.88, antlerStyle: 'blossom_wreath', pauldronsTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Dryad', values: { colorway: 'autumn_ember', accentColor: '', buildWidth: 1.12, antlerStyle: 'ancient_stag', pauldronsTier: 3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Glade', values: { colorway: 'moonlit_glade', accentColor: '#00E5FF', buildWidth: 0.96, antlerStyle: 'ancient_stag', pauldronsTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Blossom', values: { colorway: 'autumn_ember', accentColor: '#FF9E2C', buildWidth: 1.04, antlerStyle: 'blossom_wreath', pauldronsTier: 3, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['living_oak_staff', 'glowing_dew_lantern', 'ancient_grove_shrine', 'forest_stag_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spring_grove', 'autumn_ember', 'moonlit_glade'], 'spring_grove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 0.96);
    const antlerStyle = pick(options.antlerStyle, ['branch_crown', 'blossom_wreath', 'ancient_stag'], 'branch_crown');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, antlerStyle, pauldronsTier, nightMode, scale: S });

    const PALETTES = {
        spring_grove: {
            skin: '#EBD7BD', leaf: '#3B8C5A', leafDeep: '#2A6340', bark: '#6E4C30',
            barkDark: '#47301E', hair: '#2E6242', petal: '#F7B2C4', amber: '#D4A24C',
            core: '#4CE68A', blush: '#FF8A80'
        },
        autumn_ember: {
            skin: '#EED0B4', leaf: '#B85334', leafDeep: '#7D3520', bark: '#5C3A24',
            barkDark: '#3B2416', hair: '#6B3423', petal: '#FFC25C', amber: '#D9A048',
            core: '#FF9E2C', blush: '#FF8872'
        },
        moonlit_glade: {
            skin: '#DCE2EC', leaf: '#2E6275', leafDeep: '#1E4150', bark: '#394254',
            barkDark: '#232836', hair: '#253246', petal: '#C8B6FF', amber: '#A8B8CC',
            core: '#00E5FF', blush: '#D498C8'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.spring_grove;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rNeckTop: 0.054 * S,
        rNeckBot: 0.062 * S,
        rEye: 0.066 * 0.42 * S,
        rCharm: 0.036 * S
    });

    const matSkin = makeMat('mat_dryad_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matLeaf = makeMat('mat_dryad_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeafDeep = makeMat('mat_dryad_leaf_deep', 'cloth_accent', { color: pal.leafDeep, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matBark = makeMat('mat_dryad_bark', 'wood_natural', { color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark' });
    const matBarkDark = makeMat('mat_dryad_bark_dark', 'wood_natural', { color: pal.barkDark, roughness: 0.88, metalness: 0.02, microKind: 'bark' });
    const matHair = makeMat('mat_dryad_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matPetal = makeMat('mat_dryad_petal', 'secondary_trim', { color: pal.petal, roughness: 0.54, metalness: 0.02 });
    const matBlush = makeMat('mat_dryad_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0 });
    const matAmber = makeMat('mat_dryad_amber', 'metal_hardware', {
        color: pal.amber, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.88, hdrClearcoat: 0.35
    });
    const matCore = makeMat('mat_dryad_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_dryad_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = pal.barkDark;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.amber;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy + rOuter * 0.54);
        ctx.lineTo(cx, cy - rOuter * 0.52);
        ctx.moveTo(cx, cy + rOuter * 0.12);
        ctx.quadraticCurveTo(cx - rOuter * 0.36, cy - rOuter * 0.04, cx - rOuter * 0.28, cy - rOuter * 0.34);
        ctx.moveTo(cx, cy + rOuter * 0.12);
        ctx.quadraticCurveTo(cx + rOuter * 0.36, cy - rOuter * 0.04, cx + rOuter * 0.28, cy - rOuter * 0.34);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy - rOuter * 0.52, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spring_grove;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_dryad_skin) matByName.mat_dryad_skin.color.set(p.skin);
        if (matByName.mat_dryad_leaf) matByName.mat_dryad_leaf.color.set(p.leaf);
        if (matByName.mat_dryad_leaf_deep) matByName.mat_dryad_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_dryad_bark) matByName.mat_dryad_bark.color.set(p.bark);
        if (matByName.mat_dryad_bark_dark) matByName.mat_dryad_bark_dark.color.set(p.barkDark);
        if (matByName.mat_dryad_hair) matByName.mat_dryad_hair.color.set(p.hair);
        if (matByName.mat_dryad_petal) matByName.mat_dryad_petal.color.set(p.petal);
        if (matByName.mat_dryad_blush) matByName.mat_dryad_blush.color.set(p.blush);
        if (matByName.mat_dryad_amber) matByName.mat_dryad_amber.color.set(p.amber);
        if (matByName.mat_dryad_core) {
            matByName.mat_dryad_core.color.set(c);
            setDayEmissive(matByName.mat_dryad_core, c, 0.28);
            setNightEmissive(matByName.mat_dryad_core, c, 1.45);
        }
        if (matByName.mat_dryad_rune_decal) {
            setDayEmissive(matByName.mat_dryad_rune_decal, c, 0.22);
            setNightEmissive(matByName.mat_dryad_rune_decal, c, 1.15);
        }
    });

    const addBlossom = (name, parent, pos, rot, radius, petalMat, centerMat) => {
        const g = new THREE.Group();
        g.name = name;
        g.position.set(pos[0], pos[1], pos[2]);
        g.rotation.set(rot[0], rot[1], rot[2]);
        const pGeo = makeRoundedBox(radius * 0.92, radius * 0.34, radius * 1.15, radius * 0.16, 2, 2.5);
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const pm = makeMesh(`${name}_p${i}`, pGeo, petalMat, false);
            pm.position.set(Math.sin(ang) * radius * 0.58, 0, Math.cos(ang) * radius * 0.58);
            pm.rotation.set(0.22, ang, 0);
            g.add(pm);
        }
        pGeo.dispose();
        const cGeo = new THREE.SphereGeometry(radius * 0.36, 8, 6);
        const cm = makeMesh(`${name}_center`, cGeo, centerMat, false);
        cm.position.set(0, radius * 0.14, 0);
        g.add(cm);
        cGeo.dispose();
        parent.add(g);
        return g;
    };

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.195 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeafDeep);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, {
        clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('dryad_leaf_tunic', tunicGeo, matLeaf)));
    tunicGeo.dispose();

    const corsetGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.28, L.torsoH * 0.84, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const corsetMesh = markNamedPart(makeMesh('dryad_bark_corset', corsetGeo, matBark));
    corsetMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(corsetMesh);
    corsetGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.13 * S, {
        overOuterGarment: true, thickness: 0.015 * S
    });
    trunk.torsoPivot.add(makeMesh('dryad_vine_belt', beltGeo, matBarkDark));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.048 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const buckleMesh = makeMesh('dryad_belt_buckle', buckleGeo, matAmber, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0, 0.005 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { bobAmpMeters: 0.003 * S, bobHz: 0.75 }
    });
    const coreBezelGeo = makeLatheProfile([
        [0, -0.012 * S], [0.036 * S, -0.012 * S], [0.042 * S, 0.0], [0.032 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const coreBezel = makeMesh('heartwood_bezel', coreBezelGeo, matAmber, false);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreGemGeo = makeLatheProfile([
        [0, -0.026 * S], [0.022 * S, -0.006 * S], [0.024 * S, 0.008 * S], [0, 0.030 * S]
    ], 10);
    const coreGem = markNamedPart(makeMesh('heartwood_core_gem', coreGemGeo, matCore, false));
    coreGem.position.set(0, 0, 0.010 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.72, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.46, 0.08 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.026 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(makeMesh('vine_bandolier', strapGeo, matBarkDark));
    strapGeo.dispose();

    const sashBlossomPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0.52, 0.014 * S);
    addBlossom('sash_blossom_top', trunk.torsoPivot, sashBlossomPos, [1.25, 0.45, 0.15], 0.028 * S, matPetal, matCore);

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.72, 0.006 * S);
    const backRosetteGeo = makeLatheProfile([
        [0, -0.014 * S], [0.056 * S, -0.012 * S], [0.062 * S, 0.004 * S], [0.044 * S, 0.018 * S], [0, 0.020 * S]
    ], 12);
    const backRosette = markNamedPart(makeMesh('back_heartwood_rosette', backRosetteGeo, matBark));
    backRosette.rotation.x = -Math.PI * 0.5;
    backRosette.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.72), -(backSlice.rz + 0.004 * S));
    trunk.upperTorsoHost.add(backRosette);
    backRosetteGeo.dispose();

    const backGemGeo = new THREE.OctahedronGeometry(0.022 * S, 1);
    const backGem = makeMesh('back_seed_crystal', backGemGeo, matCore, false);
    backGem.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.72), -(backSlice.rz + 0.022 * S));
    trunk.upperTorsoHost.add(backGem);
    backGemGeo.dispose();

    for (const sgn of [-1, 1]) {
        const frondPts = [
            [sgn * 0.02 * S, trunk.toUpperTorsoY(L.torsoH * 0.70), -(backSlice.rz + 0.006 * S)],
            [sgn * 0.085 * S, trunk.toUpperTorsoY(L.torsoH * 0.82), -(backSlice.rz + 0.036 * S)],
            [sgn * 0.125 * S, trunk.toUpperTorsoY(L.torsoH * 0.94), -(backSlice.rz + 0.028 * S)],
            [sgn * 0.105 * S, trunk.toUpperTorsoY(L.torsoH * 1.02), -(backSlice.rz + 0.008 * S)]
        ];
        const frondGeo = makeTaperedTube(frondPts, [0.014 * S, 0.018 * S, 0.012 * S, 0.004 * S], 10, 6, {
            profile: 'blade_lock', aspect: 0.65, widthHint: [0, 0, 1]
        });
        trunk.upperTorsoHost.add(makeMesh(`back_sprout_frond_${sgn > 0 ? 'l' : 'r'}`, frondGeo, matLeafDeep));
        frondGeo.dispose();
    }

    const pouchPos = [pelvisW * 0.5 + 0.012 * S, 0.04 * S, 0.018 * S];
    const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.088 * S, 0.020 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('herb_pouch_l', pouchGeo, matBark));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, 0.12, -0.14);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const charmGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rCharm, -0.008 * S], [L.rCharm, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const charmMesh = makeMesh('herb_pouch_charm', charmGeo, matAmber, false);
    charmMesh.rotation.z = -Math.PI * 0.5;
    charmMesh.position.set(pouchPos[0] + 0.036 * S, pouchPos[1] + 0.008 * S, pouchPos[2] + 0.002 * S);
    trunk.hipsPivot.add(charmMesh);
    charmGeo.dispose();

    mountSurfaceDecal('dryad_rune_seal', charmMesh, matRuneDecal, [L.rCharm * 1.72, L.rCharm * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.hipsPivot
    });

    const robePivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(hipSlice.rz + 0.018 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 38], z: [-18, 18] }
    });
    const skirtGeo = makeSubdividedSheet(0.30 * S * buildWidth, 0.42 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.24,
        curveZ: -0.055 * S, wrapCurvX: 1.35, pleatAmp: 0.012 * S, pleatCount: 4, centered: false
    });
    const skirtRig = bindAutoSkinByAxis('leaf_coattail', skirtGeo, matLeafDeep, {
        boneCount: 3, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robePivot
    });
    skirtGeo.dispose();
    for (const b of skirtRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 34], z: [-16, 16] } });
    }

    const flapSpecs = [
        { name: 'petal_flap_fl', ang: 0.52, w: 0.11 * S, h: 0.21 * S, mat: matLeaf, rExtra: 0.018 * S },
        { name: 'petal_flap_fr', ang: -0.52, w: 0.11 * S, h: 0.21 * S, mat: matLeaf, rExtra: 0.018 * S },
        { name: 'petal_flap_l', ang: 1.35, w: 0.12 * S, h: 0.24 * S, mat: matLeafDeep, rExtra: 0.012 * S },
        { name: 'petal_flap_r', ang: -1.35, w: 0.12 * S, h: 0.24 * S, mat: matLeafDeep, rExtra: 0.012 * S }
    ];
    for (const fs of flapSpecs) {
        const fGeo = makeCurvedPatch(fs.w, fs.h, 0.012 * S, 1.8 / Math.max(0.05, fs.w), 0.6 / Math.max(0.05, fs.h), { oval: 0.85 });
        const fm = makeMesh(fs.name, fGeo, fs.mat);
        const fp = torsoSpec.evalOuterSurfaceAt(0.05 * S, fs.ang, fs.rExtra);
        fm.position.set(fp[0], 0.04 * S - fs.h * 0.42, fp[2]);
        fm.rotation.set(-0.16, fs.ang, 0);
        trunk.hipsPivot.add(fm);
        fGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeckTop, L.rNeckBot, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rCol = 0.072 * S;
        collarPts.push([Math.sin(a) * rCol, trunk.toUpperTorsoY(L.torsoH - 0.006 * S + Math.cos(a) * 0.008 * S), Math.cos(a) * rCol]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 16, 6, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('dryad_leaf_collar', collarGeo, matLeaf));
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: coreHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        blushGeo.scale(1.35, 0.65, 0.35);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S
        });
        blushGeo.dispose();

        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${sgn > 0 ? 'l' : 'r'}_pivot`, trunk.headPivot, [earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['z', 'y'],
            limitsDeg: { z: [-14, 14], y: [-16, 16] }
        });
        const earOff = makeOffsetGroup(earPivot, `ear_${sgn > 0 ? 'l' : 'r'}_offset`, { rot: [0.06, -sgn * 0.22, sgn * 0.14] });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.055 * S, 0.014 * S, -0.012 * S],
            [sgn * 0.115 * S, 0.036 * S, -0.028 * S]
        ], [0.020 * S, 0.015 * S, 0.003 * S], 8, 6, { profile: 'blade_lock', aspect: 0.55, widthHint: [0, 0, 1] });
        earOff.add(makeMesh(`fae_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin));
        earGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: true });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const circletPts = [];
    for (let i = 0; i <= 16; i++) {
        const az = -180 + (i / 16) * 360;
        const el = 46 - 10 * Math.pow(Math.abs(az) / 180, 1.4);
        const pt = evalVinylHeadPoint(L.headH, az, el, 0.022 * S);
        circletPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
    }
    const circletGeo = makeTaperedTube(circletPts, 0.012 * S, 20, 6, { closed: true });
    trunk.headPivot.add(markNamedPart(makeMesh('dryad_twig_circlet', circletGeo, matBark)));
    circletGeo.dispose();

    if (antlerStyle === 'branch_crown' || antlerStyle === 'ancient_stag') {
        const isStag = antlerStyle === 'ancient_stag';
        const antlerH = isStag ? 0.28 * S : 0.18 * S;
        const antlerW = isStag ? 0.22 * S : 0.14 * S;
        for (const sgn of [-1, 1]) {
            const basePt = evalVinylHeadPoint(L.headH, sgn * 44, 54, -0.010 * S);
            const bx = basePt[0];
            const by = L.headH * 0.46 + basePt[1];
            const bz = basePt[2];
            const mainPts = [
                [bx, by, bz],
                [bx + sgn * antlerW * 0.36, by + antlerH * 0.42, bz - 0.015 * S],
                [bx + sgn * antlerW * 0.78, by + antlerH * 0.78, bz - 0.025 * S],
                [bx + sgn * antlerW, by + antlerH, bz + 0.01 * S]
            ];
            const mainGeo = makeTaperedTube(mainPts, [0.020 * S, 0.015 * S, 0.010 * S, 0.004 * S], 10, 6);
            trunk.headPivot.add(markNamedPart(makeMesh(`antler_main_${sgn > 0 ? 'l' : 'r'}`, mainGeo, matBark)));
            mainGeo.dispose();

            const tine1Pts = [
                mainPts[1],
                [mainPts[1][0] + sgn * 0.03 * S, mainPts[1][1] + antlerH * 0.32, mainPts[1][2] + 0.038 * S],
                [mainPts[1][0] + sgn * 0.04 * S, mainPts[1][1] + antlerH * 0.48, mainPts[1][2] + 0.055 * S]
            ];
            const tine1Geo = makeTaperedTube(tine1Pts, [0.012 * S, 0.008 * S, 0.003 * S], 6, 5);
            trunk.headPivot.add(makeMesh(`antler_tine1_${sgn > 0 ? 'l' : 'r'}`, tine1Geo, matBark));
            tine1Geo.dispose();

            const tine2Pts = [
                mainPts[2],
                [mainPts[2][0] - sgn * 0.025 * S, mainPts[2][1] + antlerH * 0.28, mainPts[2][2] - 0.018 * S]
            ];
            const tine2Geo = makeTaperedTube(tine2Pts, [0.010 * S, 0.003 * S], 6, 5);
            trunk.headPivot.add(makeMesh(`antler_tine2_${sgn > 0 ? 'l' : 'r'}`, tine2Geo, matBark));
            tine2Geo.dispose();

            if (isStag) {
                const dewCord = makeTaperedTube([mainPts[2], [mainPts[2][0], mainPts[2][1] - 0.048 * S, mainPts[2][2]]], 0.003 * S, 4, 4);
                trunk.headPivot.add(makeMesh(`antler_cord_${sgn > 0 ? 'l' : 'r'}`, dewCord, matAmber, false));
                dewCord.dispose();
                const dewGeo = new THREE.OctahedronGeometry(0.016 * S, 1);
                const dewMesh = makeMesh(`antler_dew_${sgn > 0 ? 'l' : 'r'}`, dewGeo, matCore, false);
                dewMesh.position.set(mainPts[2][0], mainPts[2][1] - 0.056 * S, mainPts[2][2]);
                trunk.headPivot.add(dewMesh);
                dewGeo.dispose();
            }
            if (sgn > 0) {
                addBlossom('antler_blossom_l', trunk.headPivot, mainPts[1], [0.55, 0.4, -0.35], 0.030 * S, matPetal, matCore);
            }
        }
    } else {
        const wreathAngles = [-120, -78, -36, 0, 36, 78, 120];
        for (const [idx, az] of wreathAngles.entries()) {
            const el = 50 - 6 * (Math.abs(az) / 120);
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.030 * S);
            const pos = [pt[0], L.headH * 0.46 + pt[1], pt[2]];
            addBlossom(`wreath_blossom_${idx}`, trunk.headPivot, pos, [0.75, (az * Math.PI) / 180, 0], (idx % 2 === 0 ? 0.030 : 0.024) * S, matPetal, idx === 3 ? matCore : matAmber);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.055 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.24, yEndFrac: 0.86,
            clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bark_bracer_${side}`, bracerGeo, matBark));
        bracerGeo.dispose();

        const cuffLeafGeo = makeCurvedPatch(0.056 * S, 0.082 * S, 0.008 * S, 1.4 / (0.056 * S), 0.5 / (0.082 * S), { oval: 0.88 });
        const cuffLeaf = makeMesh(`bracer_leaf_${side}`, cuffLeafGeo, matLeaf, false);
        cuffLeaf.position.set(sgn * 0.048 * S, -L.lowerArmLen * 0.42, 0);
        cuffLeaf.rotation.set(0, sgn * Math.PI * 0.5, 0);
        arm.lowerAttachFrame.add(cuffLeaf);
        cuffLeafGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeCurvedPatch(0.095 * S, 0.095 * S, 0.012 * S, 2.2 / (0.095 * S), 1.4 / (0.095 * S), { oval: 0.85 });
            const capMesh = makeMesh(`shoulder_petal_${side}`, capGeo, matLeaf);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.45);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.115 * S * (0.88 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.4 / (0.135 * S), { oval: 0.82 }), 0.10);
            const pMesh = makeMesh(`leaf_pauldron_${side}`, pGeo, matBark);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const subW = pW * 0.86;
            const subGeo = makeCurvedPatch(subW, 0.105 * S, 0.012 * S, 2.4 / Math.max(0.05, subW), 1.2 / (0.105 * S), { oval: 0.86 });
            const subMesh = makeMesh(`leaf_pauldron_frond_${side}`, subGeo, matLeaf);
            subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
            subMesh.position.set(sgn * (pW * 0.48), 0.002 * S, 0);
            pPivot.add(subMesh);
            subGeo.dispose();

            if (pauldronsTier >= 3) {
                const budGeo = new THREE.OctahedronGeometry(0.018 * S, 1);
                const budMesh = makeMesh(`pauldron_dew_bud_${side}`, budGeo, matCore, false);
                budMesh.position.set(sgn * (pW * 0.36), 0.044 * S, 0.012 * S);
                pPivot.add(budMesh);
                budGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeafDeep, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.62,
            clearance: 0.013 * S, flareTop: 0.009 * S, flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`vine_greave_${side}`, shinWrapGeo, matBark));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matBark, sole: matBarkDark, hardware: matAmber
        }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.52 + 0.022 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.05 * S, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW - 0.04 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_dryad_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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