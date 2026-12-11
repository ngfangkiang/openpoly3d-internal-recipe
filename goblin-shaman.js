// Asset: goblin_shaman | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Goblin Shaman with articulated ears, tusked jaw morphs, spirit totem pack & 3 headgear silhouettes.

export const meta = {
    id: 'goblin_shaman',
    name: 'Goblin Shaman',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'magic_caster'],
    sceneTags: ['character', 'goblin', 'shaman', 'monster', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'swamp_mystic', options: ['swamp_mystic', 'ember_hex', 'frost_bog'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.9, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'skull_crown', options: ['skull_crown', 'shaman_hood', 'bone_antlers'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Swamp Mystic', values: { colorway: 'swamp_mystic', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'skull_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bog Acolyte', values: { colorway: 'swamp_mystic', accentColor: '', buildWidth: 0.9, pauldronsTier: 1, headgearStyle: 'bone_antlers', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Hexlord', values: { colorway: 'ember_hex', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'skull_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spirit Trance', values: { colorway: 'frost_bog', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'shaman_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ember Antler', values: { colorway: 'ember_hex', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'bone_antlers', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['goblin_totem_staff', 'bone_witch_mask', 'swamp_cauldron_prop', 'goblin_camp_hut'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead,
        makeHelmetShell, makeHoodShell, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, evalVinylHeadPoint,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['swamp_mystic', 'ember_hex', 'frost_bog'], 'swamp_mystic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.24, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['skull_crown', 'shaman_hood', 'bone_antlers'], 'skull_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        swamp_mystic: {
            skin: '#6B9E52', robe: '#5B3E68', trim: '#5A3A22', bone: '#EDE2C8',
            metal: '#D4A24C', wood: '#7C5330', hair: '#2A2E38', gem: '#39E67A'
        },
        ember_hex: {
            skin: '#7D9444', robe: '#8C333B', trim: '#4A2E20', bone: '#F0E4CC',
            metal: '#E2A84B', wood: '#6B4226', hair: '#262830', gem: '#FF8A2B'
        },
        frost_bog: {
            skin: '#5F947A', robe: '#2E4A68', trim: '#363D4A', bone: '#E6ECF2',
            metal: '#A4B6C8', wood: '#544B48', hair: '#232834', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.swamp_mystic;
    const gemHex = resolveHex(accentColor, pal.gem);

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

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRobe = makeMat('mat_goblin_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_goblin_leather', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_goblin_bone', 'primary_surface', { color: pal.bone, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_goblin_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.32 });
    const matWood = makeMat('mat_goblin_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matHair = makeMat('mat_goblin_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_goblin_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    const matDrumDecal = makeCanvasDecal('mat_shaman_drum_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.46;
        ctx.fillStyle = '#E6D4B2';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#4A2B1D';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#8C333B';
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36);
            ctx.lineTo(cx + Math.cos(a) * r * 0.74, cy + Math.sin(a) * r * 0.74);
            ctx.stroke();
        }
        ctx.strokeStyle = '#2B2430';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        for (let t = 0; t <= 40; t++) {
            const u = t / 40;
            const ang = u * Math.PI * 3.6;
            const rad = u * r * 0.34;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (t === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.76, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.swamp_mystic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_goblin_robe) matByName.mat_goblin_robe.color.set(p.robe);
        if (matByName.mat_goblin_leather) matByName.mat_goblin_leather.color.set(p.trim);
        if (matByName.mat_goblin_bone) matByName.mat_goblin_bone.color.set(p.bone);
        if (matByName.mat_goblin_metal) matByName.mat_goblin_metal.color.set(p.metal);
        if (matByName.mat_goblin_wood) matByName.mat_goblin_wood.color.set(p.wood);
        if (matByName.mat_goblin_hair) matByName.mat_goblin_hair.color.set(p.hair);
        if (matByName.mat_goblin_gem) {
            matByName.mat_goblin_gem.color.set(g);
            setDayEmissive(matByName.mat_goblin_gem, g, 0.32);
            setNightEmissive(matByName.mat_goblin_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('goblin_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_robe', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.15 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.056 * S, 0.024 * S, 0.01 * S, 2, 2.4), 0.1);
    const buckleMesh = makeMesh('belt_totem_buckle', buckleGeo, matBone);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Hero Asymmetry #1: Cross-chest shaman bandolier with ritual potion vials
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.28, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.14 * S, -Math.PI * 0.34, 0.012 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.02 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = 0.25 + i * 0.24;
        const vY = L.torsoH * (0.76 - u * 0.56);
        const vAng = (0.24 - u * 0.52) * Math.PI;
        const vPos = torsoSpec.evalOuterSurfaceAt(vY, vAng, 0.024 * S);
        const vialGeo = makeLatheProfile([
            [0, -0.022 * S], [0.012 * S, -0.018 * S], [0.014 * S, -0.002 * S],
            [0.007 * S, 0.014 * S], [0.009 * S, 0.02 * S], [0, 0.022 * S]
        ], 10);
        const vial = makeMesh(`bandolier_vial_${i + 1}`, vialGeo, i === 1 ? matGem : matBone, false);
        vial.position.set(vPos[0], vPos[1], vPos[2]);
        vial.rotation.set(0, vAng * 0.4, (rand() - 0.5) * 0.14 - 0.26);
        trunk.torsoPivot.add(vial);
        vialGeo.dispose();
    }

    // Hero Asymmetry #2: Left hip herbal pouch & right hip bone rattle charm
    const pouchGeo = makeRoundedBox(0.082 * S, 0.095 * S, 0.068 * S, 0.02 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_herb_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pelvisW * 0.5 + 0.022 * S, 0.04 * S, 0.02 * S);
    pouchMesh.rotation.set(0, 0.18, -0.14);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.03 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(pelvisW * 0.5 + 0.056 * S, 0.045 * S, 0.032 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const charmGeo = makeTaperedTube([
        [-pelvisW * 0.5 - 0.012 * S, 0.06 * S, 0.01 * S],
        [-pelvisW * 0.5 - 0.028 * S, -0.01 * S, 0.022 * S],
        [-pelvisW * 0.5 - 0.018 * S, -0.075 * S, 0.015 * S]
    ], [0.008 * S, 0.014 * S, 0.006 * S], 8, 8);
    trunk.hipsPivot.add(makeMesh('hip_bone_charm', charmGeo, matBone));
    charmGeo.dispose();

    // Skinned waist shaman coattail
    const hemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 38], y: [-18, 18], z: [-18, 18] }
    });
    const hemGeo = makeSubdividedSheet(0.26 * S * buildWidth, 0.34 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.24,
        curveZ: -0.055 * S, wrapCurvX: 1.25, pleatAmp: 0.008 * S, pleatCount: 4, centered: false
    });
    const hemRig = bindAutoSkinByAxis('shaman_robe_hem', hemGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: hemPivot
    });
    if (hemRig && hemRig.mesh) hemRig.mesh.receiveShadow = false;
    hemGeo.dispose();

    // Neck column + shaman bone-bead collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarY = trunk.toUpperTorsoY(L.torsoH - 0.012 * S);
    const collarPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.088 * S, collarY - Math.cos(a) * 0.014 * S, Math.cos(a) * 0.086 * S]);
    }
    const collarCordGeo = makeTaperedTube(collarPts, 0.011 * S, 16, 8, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('shaman_necklace_cord', collarCordGeo, matLeather));
    collarCordGeo.dispose();

    for (let i = -2; i <= 2; i++) {
        const ang = i * 0.36;
        const rBead = (i === 0 ? 0.019 : 0.013) * S;
        const beadGeo = makeRoundedBox(rBead * 1.4, rBead * 1.9, rBead * 1.2, rBead * 0.45, 2, 2.3);
        const bead = makeMesh(`necklace_fang_${i + 3}`, beadGeo, i === 0 ? matMetal : matBone, false);
        bead.position.set(Math.sin(ang) * 0.094 * S, collarY - 0.022 * S - (2 - Math.abs(i)) * 0.006 * S, Math.cos(ang) * 0.092 * S);
        bead.rotation.set(0.22, ang, 0);
        trunk.upperTorsoHost.add(bead);
        beadGeo.dispose();
    }

    // Back Focal Anchor: Shaman Spirit Totem Pack (Back-3/4 & Top-Down hero detail)
    const packZ = -(L.torsoD * 0.5 + 0.032 * S);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const postGeo = makeRoundedBox(0.036 * S, 0.38 * S, 0.034 * S, 0.01 * S, 2, 2.3);
    const totemPost = markNamedPart(makeMesh('totem_spine_post', postGeo, matWood));
    totemPost.position.set(0, packY + 0.04 * S, packZ - 0.012 * S);
    trunk.upperTorsoHost.add(totemPost);
    postGeo.dispose();

    const barGeo = makeRoundedBox(0.28 * S, 0.038 * S, 0.036 * S, 0.01 * S, 2, 2.3);
    const totemBar = makeMesh('totem_crossbar', barGeo, matWood);
    totemBar.position.set(0, packY + 0.14 * S, packZ - 0.012 * S);
    totemBar.rotation.z = 0.05;
    trunk.upperTorsoHost.add(totemBar);
    barGeo.dispose();

    // Glowing Spirit Crystal on core_pivot
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, packY + 0.25 * S, packZ - 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    });
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)), 0.16);
    const crystalMesh = markNamedPart(makeMesh('totem_spirit_crystal', crystalGeo, matGem, false));
    crystalMesh.scale.set(0.82, 1.38, 0.82);
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const cradleGeo = makeLatheProfile([
        [0, -0.022 * S], [0.028 * S, -0.02 * S], [0.042 * S, 0.008 * S],
        [0.034 * S, 0.014 * S], [0.018 * S, -0.008 * S], [0, -0.008 * S]
    ], 10);
    const cradleMesh = makeMesh('totem_crystal_cradle', cradleGeo, matMetal);
    cradleMesh.position.set(0, -0.068 * S, 0);
    corePivot.add(cradleMesh);
    cradleGeo.dispose();

    // Circular Tribal Drum Medallion on back pack with 256px canvas decal
    const rDrum = 0.078 * S;
    const drumGeo = makeLatheProfile([
        [0, -0.02 * S], [rDrum, -0.02 * S], [rDrum * 1.04, 0], [rDrum, 0.02 * S], [0, 0.02 * S]
    ], 16);
    const drumMesh = markNamedPart(makeMesh('totem_spirit_drum', drumGeo, matWood));
    drumMesh.rotation.x = Math.PI * 0.5;
    drumMesh.position.set(0, packY - 0.03 * S, packZ - 0.036 * S);
    trunk.upperTorsoHost.add(drumMesh);
    mountSurfaceDecal('shaman_drum_decal', drumMesh, matDrumDecal, [rDrum * 1.72, rDrum * 1.72], {
        face: '-y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    drumGeo.dispose();

    // Twin curved bone tusks & hanging feathers on totem crossbar
    for (const sgn of [-1, 1]) {
        const tuskGeo = makeTaperedTube([
            [sgn * 0.11 * S, packY + 0.14 * S, packZ - 0.012 * S],
            [sgn * 0.16 * S, packY + 0.19 * S, packZ - 0.028 * S],
            [sgn * 0.14 * S, packY + 0.27 * S, packZ - 0.018 * S]
        ], [0.018 * S, 0.013 * S, 0.004 * S], 10, 8);
        trunk.upperTorsoHost.add(makeMesh(`totem_tusk_${sgn > 0 ? 'l' : 'r'}`, tuskGeo, matBone));
        tuskGeo.dispose();

        const featherGeo = makeTaperedTube([
            [sgn * 0.125 * S, packY + 0.12 * S, packZ - 0.016 * S],
            [sgn * 0.135 * S, packY + 0.04 * S, packZ - 0.024 * S],
            [sgn * 0.12 * S, packY - 0.03 * S, packZ - 0.02 * S]
        ], [0.008 * S, 0.018 * S, 0.004 * S], 8, 6, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        trunk.upperTorsoHost.add(makeMesh(`totem_feather_${sgn > 0 ? 'l' : 'r'}`, featherGeo, matRobe));
        featherGeo.dispose();
    }

    // Head, Eyes, Facial Morphs & Articulated Goblin Ears
    const headMesh = markNamedPart(makeMesh('goblin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, lip: matSkin, nose: matSkin, teeth: matBone
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: gemHex
    });

    // Articulated pointed goblin ears
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earPt[0], earPt[1] + L.headH * 0.46, earPt[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-18, 18], z: [-22, 22] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.085 * S, 0.025 * S, -0.02 * S],
            [sgn * 0.165 * S, 0.065 * S, -0.055 * S],
            [sgn * 0.225 * S, 0.095 * S, -0.082 * S]
        ], [0.036 * S, 0.032 * S, 0.02 * S, 0.005 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.55, widthHint: [0, 1, 0]
        });
        earPivot.add(markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
            const earCuff = makeMesh('goblin_ear_cuff_l', cuffGeo, matMetal, false);
            earCuff.position.set(0.115 * S, 0.042 * S, -0.034 * S);
            earCuff.rotation.set(0.25, 1.15, 0.35);
            earPivot.add(earCuff);
            cuffGeo.dispose();
        }
    }

    // Headgear Variants (3 distinct silhouettes)
    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'skull_crown') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'open_face', expand: 1.05, crownExpand: 1.08, wallThick: 0.018 * S,
            frontCutRatio: 0.36, sideCutRatio: 0.28, backCutRatio: 0.18, browPeak: 0.028 * S, browOverhang: 0.022 * S
        };
        const crownGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.1);
        const crownMesh = markNamedPart(makeMesh('shaman_skull_crown', crownGeo, matBone));
        crownMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(crownMesh);
        crownGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 42, 0.032 * S);
        const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
        const browGem = makeMesh('crown_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browPt[0], browPt[1] + headCenterY, browPt[2]);
        browGem.scale.set(0.9, 1.35, 0.7);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 48, 52, 0.016 * S);
            const hornGeo = makeTaperedTube([
                [hBase[0], hBase[1] + headCenterY, hBase[2]],
                [hBase[0] + sgn * 0.065 * S, hBase[1] + headCenterY + 0.075 * S, hBase[2] + 0.015 * S],
                [hBase[0] + sgn * 0.095 * S, hBase[1] + headCenterY + 0.145 * S, hBase[2] - 0.025 * S],
                [hBase[0] + sgn * 0.075 * S, hBase[1] + headCenterY + 0.195 * S, hBase[2] - 0.065 * S]
            ], [0.028 * S, 0.021 * S, 0.013 * S, 0.004 * S], 12, 8);
            trunk.headPivot.add(makeMesh(`crown_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone));
            hornGeo.dispose();
        }
    } else if (headgearStyle === 'shaman_hood') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(underHair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.09, faceOpenHalfWDeg: 56,
            browPeak: 0.032 * S, browOverhang: 0.03 * S, tailLength: 0.28 * S, tailDroop: 0.16 * S
        });
        const hoodMesh = markNamedPart(makeMesh('shaman_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const charmPt = evalVinylHeadPoint(L.headH, 0, 50, 0.052 * S);
        const charmGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
        const hoodCharm = makeMesh('hood_brow_charm', charmGeo, matGem, false);
        hoodCharm.position.set(charmPt[0], charmPt[1] + headCenterY, charmPt[2]);
        trunk.headPivot.add(hoodCharm);
        charmGeo.dispose();
    } else {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matMetal });
        mohawk.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(mohawk.group);

        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = (i / 16) * 360 - 180;
            const pt = evalVinylHeadPoint(L.headH, az, 36, 0.012 * S);
            bandPts.push([pt[0], pt[1] + headCenterY, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 20, 8, { closed: true });
        trunk.headPivot.add(makeMesh('antler_headband', bandGeo, matLeather));
        bandGeo.dispose();

        for (const sgn of [-1, 1]) {
            const aBase = evalVinylHeadPoint(L.headH, sgn * 44, 46, 0.012 * S);
            const mainAntlerGeo = makeTaperedTube([
                [aBase[0], aBase[1] + headCenterY, aBase[2]],
                [aBase[0] + sgn * 0.07 * S, aBase[1] + headCenterY + 0.09 * S, aBase[2] - 0.01 * S],
                [aBase[0] + sgn * 0.13 * S, aBase[1] + headCenterY + 0.19 * S, aBase[2] - 0.04 * S],
                [aBase[0] + sgn * 0.16 * S, aBase[1] + headCenterY + 0.25 * S, aBase[2] - 0.02 * S]
            ], [0.022 * S, 0.016 * S, 0.011 * S, 0.004 * S], 12, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`shaman_antler_${sgn > 0 ? 'l' : 'r'}`, mainAntlerGeo, matBone)));
            mainAntlerGeo.dispose();

            const tineGeo = makeTaperedTube([
                [aBase[0] + sgn * 0.08 * S, aBase[1] + headCenterY + 0.11 * S, aBase[2] - 0.018 * S],
                [aBase[0] + sgn * 0.135 * S, aBase[1] + headCenterY + 0.14 * S, aBase[2] + 0.035 * S],
                [aBase[0] + sgn * 0.155 * S, aBase[1] + headCenterY + 0.185 * S, aBase[2] + 0.055 * S]
            ], [0.012 * S, 0.009 * S, 0.004 * S], 8, 6);
            trunk.headPivot.add(makeMesh(`shaman_antler_tine_${sgn > 0 ? 'l' : 'r'}`, tineGeo, matBone));
            tineGeo.dispose();
        }
    }

    // Arms, Tribal Bracers, Mitten Hands & Bone Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.04 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.08, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_${side}`, sleeveGeo, matRobe));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const bangleGeo = new THREE.TorusGeometry(0.052 * S, 0.007 * S, 6, 14);
        const bangle = makeMesh(`wrist_bangle_${side}`, bangleGeo, matMetal, false);
        bangle.rotation.x = Math.PI * 0.5;
        bangle.position.set(0, -L.lowerArmLen * 0.84, 0);
        arm.lowerAttachFrame.add(bangle);
        bangleGeo.dispose();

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
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeTaperedTube([
                    [sgn * (pW * 0.36), 0.032 * S, 0],
                    [sgn * (pW * 0.58), 0.088 * S, -0.01 * S],
                    [sgn * (pW * 0.68), 0.145 * S, -0.024 * S]
                ], [0.018 * S, 0.012 * S, 0.004 * S], 8, 8);
                pPivot.add(makeMesh(`pauldron_spike_${side}`, spikeGeo, matBone));
                spikeGeo.dispose();
            }
        }
    }

    // Legs, Tribal Shin Wraps & Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matRobe, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const wrapGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.58, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, wrapGeo, matLeather));
        wrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    // Mandatory + Autonomous Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.05 * S, 0.05 * S, 0.03 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-0.14 * S, packY + 0.18 * S, packZ - 0.012 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.02 * S, 0.12 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_goblin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(trunk.headPivot, { name: 'col_goblin_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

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