// Asset: foxkin_shaman | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Foxkin Shaman with articulated fox ears, skinned fluffy tail, spirit-totem back drum & ritual tabard.
// Hybrid Rig: biped_humanoid (lite_11 / standard_15) + ear_l/r_pivot, tail_1..4_bone, tabard_1..2_bone, core_pivot.

export const meta = {
    id: 'foxkin_shaman',
    name: 'Foxkin Shaman',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'tail_skinning', 'ear_articulation'],
    sceneTags: ['character', 'foxkin', 'shaman', 'mage', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ember_kitsune', options: ['ember_kitsune', 'snow_spirit', 'moss_mystic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'shaman_antler_crown', options: ['shaman_antler_crown', 'spirit_mask_brow', 'mystic_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ember Kitsune',
            values: { colorway: 'ember_kitsune', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'shaman_antler_crown', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Novice Mystic',
            values: { colorway: 'ember_kitsune', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'spirit_mask_brow', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Snow Oracle',
            values: { colorway: 'snow_spirit', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'shaman_antler_crown', nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Spirit Ritual',
            values: { colorway: 'moss_mystic', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'mystic_hood', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Masked Shrine Seer',
            values: { colorway: 'snow_spirit', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'spirit_mask_brow', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['spirit_totem_staff', 'kitsune_spirit_lantern', 'fox_shrine_gate', 'spirit_fox_familiar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeLoftSurface, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ember_kitsune', 'snow_spirit', 'moss_mystic'], 'ember_kitsune');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['shaman_antler_crown', 'spirit_mask_brow', 'mystic_hood'], 'shaman_antler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ember_kitsune: {
            fur: '#D66B36', furCream: '#FFF2DE', furTip: '#3A2318',
            robe: '#27586B', sash: '#C93B4B', leather: '#523422',
            wood: '#6E4726', bone: '#EAE1CE', brass: '#D4A24C',
            hair: '#4A2518', blush: '#FF8A80', gem: '#00E5FF'
        },
        snow_spirit: {
            fur: '#E6EAF2', furCream: '#FFF9F0', furTip: '#485060',
            robe: '#B83846', sash: '#2E3B52', leather: '#453126',
            wood: '#5E3E26', bone: '#F4EFE6', brass: '#E2B454',
            hair: '#323846', blush: '#FF9E96', gem: '#FF3B6B'
        },
        moss_mystic: {
            fur: '#B86A3B', furCream: '#F7ECD8', furTip: '#2D241C',
            robe: '#2F6B4C', sash: '#D9822B', leather: '#423020',
            wood: '#5C4024', bone: '#E4DCC6', brass: '#C69548',
            hair: '#2B241D', blush: '#F48B7B', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ember_kitsune;
    const gemHex = resolveHex(accentColor, pal.gem);
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        tailLength: 0.62 * S
    });

    const matFur = makeMat('mat_fox_fur', 'organic_skin', { color: pal.fur, roughness: 0.46, metalness: 0.02, aoBottom: 0.74 });
    const matCream = makeMat('mat_fox_cream', 'organic_skin', { color: pal.furCream, roughness: 0.48, metalness: 0.02, aoBottom: 0.78 });
    const matFurTip = makeMat('mat_fox_tip', 'organic_skin', { color: pal.furTip, roughness: 0.50, metalness: 0.02 });
    const matRobe = makeMat('mat_shaman_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_shaman_sash', 'cloth_accent', { color: pal.sash, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_shaman_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_shaman_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matBone = makeMat('mat_shaman_bone', 'stone_mineral', { color: pal.bone, roughness: 0.66, metalness: 0.03, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_shaman_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_shaman_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', { color: pal.blush, roughness: 0.52, metalness: 0.0 });
    const matGem = makeMat('mat_shaman_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalDrumMat = makeCanvasDecal('decal_spirit_drum', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#F5ECD7';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#27586B';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * w * 0.17;
            const py = cy + Math.sin(ang) * w * 0.17;
            ctx.fillStyle = '#C93B4B';
            ctx.beginPath();
            ctx.arc(px, py, w * 0.085, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#C93B4B';
            ctx.lineWidth = w * 0.036;
            ctx.beginPath();
            ctx.arc(cx, cy, w * 0.17, ang, ang + 1.05);
            ctx.stroke();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.78 });

    const decalOfudaMat = makeCanvasDecal('decal_ofuda_charm', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.07;
        ctx.strokeRect(w * 0.10, h * 0.06, w * 0.80, h * 0.88);
        ctx.fillStyle = '#2A2320';
        ctx.fillRect(w * 0.30, h * 0.22, w * 0.40, h * 0.05);
        ctx.fillRect(w * 0.46, h * 0.22, w * 0.08, h * 0.52);
        ctx.fillRect(w * 0.26, h * 0.44, w * 0.48, h * 0.05);
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.80, w * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 128, height: 256, roughness: 0.82 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ember_kitsune;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_fox_cream) matByName.mat_fox_cream.color.set(p.furCream);
        if (matByName.mat_fox_tip) matByName.mat_fox_tip.color.set(p.furTip);
        if (matByName.mat_shaman_robe) matByName.mat_shaman_robe.color.set(p.robe);
        if (matByName.mat_shaman_sash) matByName.mat_shaman_sash.color.set(p.sash);
        if (matByName.mat_shaman_leather) matByName.mat_shaman_leather.color.set(p.leather);
        if (matByName.mat_shaman_wood) matByName.mat_shaman_wood.color.set(p.wood);
        if (matByName.mat_shaman_bone) matByName.mat_shaman_bone.color.set(p.bone);
        if (matByName.mat_shaman_brass) matByName.mat_shaman_brass.color.set(p.brass);
        if (matByName.mat_shaman_hair) matByName.mat_shaman_hair.color.set(p.hair);
        if (matByName.mat_shaman_gem) {
            matByName.mat_shaman_gem.color.set(g);
            setDayEmissive(matByName.mat_shaman_gem, g, 0.28);
            setNightEmissive(matByName.mat_shaman_gem, g, 1.45);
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

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matCream));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.015 * S, hemFlare: 0.025 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_robe', robeGeo, matRobe)));
    robeGeo.dispose();

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.148 * S, {
        overOuterGarment: true, thickness: 0.017 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_obi_sash', obiGeo, matSash)));
    obiGeo.dispose();

    const obiFront = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const obiKnotGeo = makeRoundedBox(0.088 * S, 0.062 * S, 0.032 * S, 0.014 * S, 2, 2.5);
    const obiKnot = makeMesh('obi_front_knot', obiKnotGeo, matSash);
    obiKnot.position.set(obiFront[0], obiFront[1], obiFront[2]);
    trunk.torsoPivot.add(obiKnot);
    obiKnotGeo.dispose();

    const obiRingGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 16);
    const obiRing = makeMesh('obi_brass_ring', obiRingGeo, matBrass);
    obiRing.position.set(obiFront[0], obiFront[1], obiFront[2] + 0.014 * S);
    trunk.torsoPivot.add(obiRing);
    obiRingGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.shoulderHalfW * 0.62, L.torsoH * 0.90, 0.02 * S],
        [L.torsoW * 0.48, 0.095 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.028 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const rBead = 0.014 * S;
    const beadGeo = new THREE.SphereGeometry(rBead, 10, 8);
    for (let i = 0; i < 5; i++) {
        const u = 0.18 + i * 0.16;
        const bY = L.torsoH * (0.24 + u * 0.62);
        const bAng = (0.58 - u * 1.12);
        const bPos = torsoSpec.evalOuterSurfaceAt(bY, bAng, 0.012 * S);
        const bead = makeMesh(`bandolier_bead_${i}`, beadGeo, i % 2 === 0 ? matWood : matBrass);
        bead.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(bead);
    }
    beadGeo.dispose();

    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0.08, 0.016 * S);
    const corePivot = makeBonePivot('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
        idleMotion: { bobAmpMeters: 0.004, bobHz: 1.2 }
    });
    const coreBezelGeo = makeLatheProfile([[0, -0.014 * S], [0.028 * S, -0.012 * S], [0.032 * S, 0.0], [0.024 * S, 0.012 * S], [0, 0.012 * S]], 14);
    const coreBezel = makeMesh('spirit_amulet_bezel', coreBezelGeo, matBrass);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();
    const coreCrystalRaw = new THREE.OctahedronGeometry(0.022 * S, 0);
    coreCrystalRaw.scale(0.88, 1.32, 0.72);
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(coreCrystalRaw, true), 0.16);
    const coreCrystal = markNamedPart(makeMesh('spirit_core_crystal', coreCrystalGeo, matGem, false));
    coreCrystal.position.set(0, 0, 0.012 * S);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.44, 0.010 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.068 * S, 0.018 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('shaman_hip_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchAnchor[0] + 0.018 * S, pouchAnchor[1] - 0.022 * S, pouchAnchor[2]);
    pouchMesh.rotation.set(0.08, 0.14, -0.18);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const gourdAnchor = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.46, 0.012 * S);
    const gourdGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0.008 * S], [0.036 * S, 0.032 * S], [0.022 * S, 0.056 * S],
        [0.016 * S, 0.068 * S], [0.024 * S, 0.088 * S], [0.012 * S, 0.108 * S], [0, 0.112 * S]
    ], 14);
    const gourdMesh = markNamedPart(makeMesh('shaman_spirit_gourd', gourdGeo, matWood));
    gourdMesh.position.set(gourdAnchor[0] - 0.016 * S, gourdAnchor[1] - 0.085 * S, gourdAnchor[2]);
    gourdMesh.rotation.set(0.06, 0, 0.22);
    trunk.torsoPivot.add(gourdMesh);
    gourdGeo.dispose();

    const tabardPivot = makeBonePivot('tabard_pivot', trunk.hipsPivot, [0, 0.055 * S, hipSlice.rz + 0.026 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-38, 16], z: [-15, 15] }
    });
    const tabardGeo = makeSubdividedSheet(0.115 * S, 0.28 * S, 0.010 * S, {
        segX: 4, segY: 8, topWidthRatio: 0.76, bottomWidthRatio: 1.18,
        curveZ: 0.028 * S, wrapCurvX: -0.45, pleatAmp: 0.004 * S, pleatCount: 2, centered: false
    });
    const tabardRig = bindAutoSkinByAxis('shaman_front_tabard', tabardGeo, matSash, {
        boneCount: 2, bonePrefix: 'tabard', axis: 'y', invert: true, pinRoot: true, parent: tabardPivot
    });
    tabardGeo.dispose();
    if (tabardRig.mesh) tabardRig.mesh.receiveShadow = false;
    tabardRig.bones.forEach((b) => registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 18], z: [-14, 14] } }));

    const drumBackPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.024 * S);
    const drumY = trunk.toUpperTorsoY(drumBackPos[1]);
    const drumZ = drumBackPos[2] - 0.016 * S;
    const drumRimGeo = new THREE.TorusGeometry(0.095 * S, 0.015 * S, 10, 22);
    const drumRim = markNamedPart(makeMesh('back_spirit_drum_rim', drumRimGeo, matWood));
    drumRim.position.set(0, drumY, drumZ);
    trunk.upperTorsoHost.add(drumRim);
    drumRimGeo.dispose();

    const drumBodyGeo = new THREE.CylinderGeometry(0.092 * S, 0.092 * S, 0.024 * S, 20);
    drumBodyGeo.rotateX(Math.PI * 0.5);
    const drumBody = makeMesh('back_spirit_drum_head', drumBodyGeo, matBone);
    drumBody.position.set(0, drumY, drumZ);
    trunk.upperTorsoHost.add(drumBody);
    drumBodyGeo.dispose();

    mountSurfaceDecal('back_spirit_drum_crest', drumBody, decalDrumMat, [0.165 * S, 0.165 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    for (const sgn of [-1, 1]) {
        const ofudaGeo = makeRoundedBox(0.036 * S, 0.088 * S, 0.005 * S, 0.002 * S, 1, 2.2);
        const ofuda = makeMesh(`back_ofuda_${sgn > 0 ? 'l' : 'r'}`, ofudaGeo, matBone);
        ofuda.position.set(sgn * 0.068 * S, drumY - 0.105 * S, drumZ - 0.006 * S);
        ofuda.rotation.set(0.14, 0, sgn * 0.12);
        trunk.upperTorsoHost.add(ofuda);
        ofudaGeo.dispose();
        mountSurfaceDecal(`back_ofuda_ink_${sgn > 0 ? 'l' : 'r'}`, ofuda, decalOfudaMat, [0.032 * S, 0.080 * S], {
            face: '-z', shape: 'rect', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
        });
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.074 * S, trunk.toUpperTorsoY(L.torsoH - 0.018 * S) - Math.cos(a) * 0.012 * S, Math.cos(a) * 0.078 * S]);
    }
    const collarCordGeo = makeTaperedTube(collarPts, 0.012 * S, 18, 8, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('shaman_neck_cord', collarCordGeo, matSash));
    collarCordGeo.dispose();

    const rNeckBead = 0.016 * S;
    const neckBeadGeo = new THREE.SphereGeometry(rNeckBead, 10, 8);
    for (let i = 0; i < 7; i++) {
        const a = -0.95 + (i / 6) * 1.90;
        const nb = makeMesh(`shaman_neck_bead_${i}`, neckBeadGeo, i === 3 ? matGem : (i % 2 === 0 ? matWood : matBrass));
        nb.position.set(Math.sin(a) * 0.084 * S, trunk.toUpperTorsoY(L.torsoH - 0.034 * S) - Math.cos(a) * 0.010 * S, Math.cos(a) * 0.088 * S);
        trunk.upperTorsoHost.add(nb);
    }
    neckBeadGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
        blushGeo.scale(1.4, 0.72, 0.35);
        const blush = makeMesh(`fox_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();

        const ruffOrigin = evalVinylHeadPoint(L.headH, sgn * 68, -16, -0.012 * S);
        const ruffPts = [
            [ruffOrigin[0], ruffOrigin[1] + L.headH * 0.46, ruffOrigin[2]],
            [ruffOrigin[0] + sgn * 0.055 * S, ruffOrigin[1] + L.headH * 0.46 - 0.012 * S, ruffOrigin[2] - 0.018 * S],
            [ruffOrigin[0] + sgn * 0.095 * S, ruffOrigin[1] + L.headH * 0.46 - 0.028 * S, ruffOrigin[2] - 0.036 * S]
        ];
        const ruffGeo = makeTaperedTube(ruffPts, [0.032 * S, 0.026 * S, 0.005 * S], 8, 8, { profile: 'blade_lock', aspect: 1.4 });
        trunk.headPivot.add(makeMesh(`fox_cheek_ruff_${sgn > 0 ? 'l' : 'r'}`, ruffGeo, matCream));
        ruffGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matFurTip, lip: matSash }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'cat_omega'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 48, 50, -0.016 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: side === 'l' ? { x: [-18, 22], z: [-28, 12] } : { x: [-18, 22], z: [-12, 28] }
        });
        const earPath = [
            [0, -0.012 * S, 0],
            [sgn * 0.048 * S, 0.085 * S, -0.008 * S],
            [sgn * 0.092 * S, 0.195 * S, -0.024 * S]
        ];
        const earOuterGeo = makeLoftSurface(earPath, [
            { t: 0, profile: 'circle', scaleX: 0.056 * S, scaleY: 0.038 * S },
            { t: 0.45, profile: 'circle', scaleX: 0.048 * S, scaleY: 0.030 * S },
            { t: 0.85, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.016 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.006 * S, scaleY: 0.005 * S }
        ], { tubularSeg: 10, radialSeg: 10, normalHint: [0, 0, 1] });
        earPivot.add(markNamedPart(makeMesh(`fox_ear_${side}`, earOuterGeo, matFur)));
        earOuterGeo.dispose();

        const earInnerPts = [
            [sgn * 0.014 * S, 0.018 * S, 0.020 * S],
            [sgn * 0.046 * S, 0.088 * S, 0.012 * S],
            [sgn * 0.072 * S, 0.145 * S, -0.002 * S]
        ];
        const earInnerGeo = makeTaperedTube(earInnerPts, [0.026 * S, 0.020 * S, 0.005 * S], 8, 8, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 0, 1] });
        earPivot.add(makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matCream));
        earInnerGeo.dispose();

        const earTipGeo = new THREE.ConeGeometry(0.020 * S, 0.048 * S, 10);
        const earTip = makeMesh(`fox_ear_tip_${side}`, earTipGeo, matFurTip);
        earTip.position.set(sgn * 0.086 * S, 0.184 * S, -0.022 * S);
        earTip.rotation.set(-0.14, 0, -sgn * 0.42);
        earPivot.add(earTip);
        earTipGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.032 * S, 0.007 * S, 8, 14);
            const cuff = makeMesh('fox_ear_cuff_l', cuffGeo, matBrass);
            cuff.position.set(0.062 * S, 0.118 * S, -0.012 * S);
            cuff.rotation.set(Math.PI * 0.45, 0.35, -0.35);
            earPivot.add(cuff);
            cuffGeo.dispose();

            const charmGeo = new THREE.OctahedronGeometry(0.012 * S, 0);
            const charm = makeMesh('fox_ear_charm_l', charmGeo, matGem, false);
            charm.position.set(0.086 * S, 0.095 * S, -0.004 * S);
            earPivot.add(charm);
            charmGeo.dispose();
        }
    }

    if (headgearStyle === 'mystic_hood') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, tailLength: 0.16 * S, tailDroop: 0.08 * S, foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('shaman_mystic_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodTasselGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.014 * S], [0.012 * S, 0.044 * S], [0, 0.052 * S]], 10);
        const hoodTassel = makeMesh('hood_tail_tassel', hoodTasselGeo, matBrass);
        hoodTassel.position.set(0, L.headH * 0.44, -(L.headRz + 0.16 * S));
        hoodTassel.rotation.x = 0.45;
        trunk.headPivot.add(hoodTassel);
        hoodTasselGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: true, partXRatio: 0.22 });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        if (headgearStyle === 'shaman_antler_crown') {
            const bandPts = [];
            for (let i = 0; i < 14; i++) {
                const az = -180 + (i / 14) * 360;
                const pt = evalVinylHeadPoint(L.headH, az, 32, 0.014 * S);
                bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
            }
            const bandGeo = makeTaperedTube(bandPts, 0.013 * S, 20, 8, { closed: true });
            trunk.headPivot.add(markNamedPart(makeMesh('shaman_crown_band', bandGeo, matWood)));
            bandGeo.dispose();

            const browPt = evalVinylHeadPoint(L.headH, 0, 34, 0.022 * S);
            const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0), true), 0.14);
            const browGem = makeMesh('crown_brow_gem', browGemGeo, matGem, false);
            browGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
            trunk.headPivot.add(browGem);
            browGemGeo.dispose();

            for (const sgn of [-1, 1]) {
                const aBase = evalVinylHeadPoint(L.headH, sgn * 22, 54, -0.008 * S);
                const y0 = aBase[1] + L.headH * 0.46;
                const mainAntlerGeo = makeTaperedTube([
                    [aBase[0], y0, aBase[2]],
                    [aBase[0] + sgn * 0.048 * S, y0 + 0.088 * S, aBase[2] + 0.018 * S],
                    [aBase[0] + sgn * 0.088 * S, y0 + 0.175 * S, aBase[2] - 0.014 * S]
                ], [0.016 * S, 0.011 * S, 0.004 * S], 10, 8);
                trunk.headPivot.add(markNamedPart(makeMesh(`shaman_antler_${sgn > 0 ? 'l' : 'r'}`, mainAntlerGeo, matBone)));
                mainAntlerGeo.dispose();

                const tineGeo = makeTaperedTube([
                    [aBase[0] + sgn * 0.046 * S, y0 + 0.084 * S, aBase[2] + 0.016 * S],
                    [aBase[0] + sgn * 0.022 * S, y0 + 0.145 * S, aBase[2] + 0.046 * S]
                ], [0.009 * S, 0.003 * S], 6, 6);
                trunk.headPivot.add(makeMesh(`shaman_antler_tine_${sgn > 0 ? 'l' : 'r'}`, tineGeo, matBone));
                tineGeo.dispose();
            }
        } else {
            const maskAnchor = evalVinylHeadPoint(L.headH, 28, 38, 0.022 * S);
            const maskGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.145 * S, 0.125 * S, 0.016 * S, 3.2, 2.4, { oval: 0.80 }), 0.10);
            const maskMesh = markNamedPart(makeMesh('kitsune_brow_mask', maskGeo, matBone));
            maskMesh.position.set(maskAnchor[0], maskAnchor[1] + L.headH * 0.46, maskAnchor[2]);
            maskMesh.rotation.set(-0.46, 0.44, 0.24);
            trunk.headPivot.add(maskMesh);
            maskGeo.dispose();

            const maskSnoutGeo = new THREE.ConeGeometry(0.026 * S, 0.056 * S, 8);
            maskSnoutGeo.rotateX(Math.PI * 0.5);
            const maskSnout = makeMesh('kitsune_mask_snout', maskSnoutGeo, matSash);
            maskSnout.position.set(0, -0.016 * S, 0.022 * S);
            maskMesh.add(maskSnout);
            maskSnoutGeo.dispose();

            for (const sgn of [-1, 1]) {
                const mEarGeo = new THREE.ConeGeometry(0.018 * S, 0.044 * S, 6);
                const mEar = makeMesh(`kitsune_mask_ear_${sgn > 0 ? 'l' : 'r'}`, mEarGeo, matSash);
                mEar.position.set(sgn * 0.044 * S, 0.068 * S, -0.004 * S);
                mEar.rotation.z = -sgn * 0.22;
                maskMesh.add(mEar);
                mEarGeo.dispose();
            }
        }
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -(hipSlice.rz + 0.004 * S)], {
        role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 35], y: [-45, 45], z: [-20, 20] }
    });
    const tailPts = [
        [0, 0, 0.025 * S],
        [0, -0.03 * S, -0.14 * S],
        [0, 0.04 * S, -0.32 * S],
        [0, 0.20 * S, -0.45 * S],
        [0, 0.36 * S, -0.42 * S]
    ];
    const tailRadii = [0.044 * S, 0.088 * S, 0.112 * S, 0.084 * S, 0.024 * S];
    const tailRig = makeSkinnedTube('fox_fluffy_tail', tailPts, tailRadii, matFur, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 20, radialSeg: 12
    });
    tailRig.bones.forEach((b) => registerJoint(b, {
        role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    }));
    const tipTuftGeo = makeLatheProfile([
        [0, -0.02 * S], [0.056 * S, 0.01 * S], [0.064 * S, 0.055 * S], [0.036 * S, 0.115 * S], [0, 0.155 * S]
    ], 12);
    const tipTuft = markNamedPart(makeMesh('fox_tail_tip_tuft', tipTuftGeo, matCream));
    tipTuft.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1] - 0.035 * S, tailRig.tipLocalPos[2]);
    tipTuft.rotation.x = 0.28;
    tailRig.tipBone.add(tipTuft);
    tipTuftGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.12, yEndFrac: 0.84, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.028 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`shaman_sleeve_${side}`, sleeveGeo, matRobe));
        sleeveGeo.dispose();

        const bangleGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.78, yEndFrac: 0.94, clearance: 0.010 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_bangle_${side}`, bangleGeo, matBrass));
        bangleGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`shaman_pauldron_${side}`, pGeo, matWood));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.016 * S, 0.008 * S, 2, 2.4);
            const pTrim = makeMesh(`pauldron_boss_${side}`, pTrimGeo, matBrass);
            pTrim.position.set(sgn * (pW * 0.46), 0.036 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const hornGeo = makeTaperedTube([
                    [sgn * (pW * 0.36), 0.030 * S, -0.012 * S],
                    [sgn * (pW * 0.66), 0.095 * S, -0.020 * S],
                    [sgn * (pW * 0.56), 0.155 * S, -0.006 * S]
                ], [0.018 * S, 0.012 * S, 0.004 * S], 8, 8);
                pPivot.add(makeMesh(`pauldron_totem_horn_${side}`, hornGeo, matBone));
                hornGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const legUpperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-40, 32], y: [-18, 18], z: side === 'l' ? [-12, 34] : [-34, 12] } };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const wrapGeo = makeConformedLimbCuff(leg, {
            yStartFrac: 0.14, yEndFrac: 0.56, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, wrapGeo, matSash));
        wrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matWood, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.06 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_fox_tail', type: 'sphere', parentNode: tailPivot,
        center: [0, 0.14 * S, -0.26 * S], radius: 0.15 * S, layer: 'character'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLength.toFixed(4))
        }
    });
}