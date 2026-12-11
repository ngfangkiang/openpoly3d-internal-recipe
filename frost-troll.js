// Asset: frost_troll | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-Chibi Arctic Brute | Hybrid Skinned Biped + Articulated Jaw/Ears/Tail/Pauldrons
// Role Track: orc_monster | 60-30-10 Frost Hide, Tundra Fur/Leather, Glacial Ice & Glowing Rune Accents

export const meta = {
    id: 'frost_troll',
    name: 'Frost Troll',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'monster', 'troll', 'frost', 'arctic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_brute', options: ['glacier_brute', 'blizzard_alpha', 'tundra_shaman'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.38, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'ice_crest', options: ['ice_crest', 'horned_mane', 'bone_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Brute', values: { colorway: 'glacier_brute', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'ice_crest', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frost Runt', values: { colorway: 'glacier_brute', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'bone_crown', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Juggernaut', values: { colorway: 'blizzard_alpha', accentColor: '', buildWidth: 1.38, pauldronsTier: 3, headgearStyle: 'horned_mane', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Rime Awakened', values: { colorway: 'blizzard_alpha', accentColor: '#00E5FF', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'ice_crest', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tundra Shaman', values: { colorway: 'tundra_shaman', accentColor: '#FF9E2C', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'bone_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['glacial_ice_club', 'arctic_bone_shield', 'frozen_totem_shrine', 'tundra_ice_cavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeRoundedBox, makeCurvedPatch,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_brute', 'blizzard_alpha', 'tundra_shaman'], 'glacier_brute');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.38, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['ice_crest', 'horned_mane', 'bone_crown'], 'ice_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        glacier_brute: { skin: '#6E94B0', fur: '#DCE8F2', leather: '#4A3B32', iron: '#4A5564', bone: '#D8CEB8', ice: '#7FD4F5', rune: '#00E5FF', eye: '#FF9E2C' },
        blizzard_alpha: { skin: '#8FA6B8', fur: '#B8CCE0', leather: '#323842', iron: '#3A4350', bone: '#E5DEC9', ice: '#66C4FF', rune: '#7B61FF', eye: '#00E5FF' },
        tundra_shaman: { skin: '#5A8A8C', fur: '#E0D8C8', leather: '#5C4028', iron: '#7A6442', bone: '#CFC2A8', ice: '#6FE0D8', rune: '#FF9E2C', eye: '#FFB830' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.glacier_brute;
    const runeHex = resolveHex(accentColor, pal.rune);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.046 * S,
        rArmTop: 0.068 * S,
        rArmJoint: 0.056 * S,
        rArmEnd: 0.048 * S,
        rLegTop: 0.078 * S,
        rLegJoint: 0.064 * S,
        rLegEnd: 0.054 * S
    });

    const matSkin = makeMat('mat_troll_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matFur = makeMat('mat_troll_fur', 'cloth_accent', { color: pal.fur, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_troll_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_troll_bone', 'stone_mineral', { color: pal.bone, roughness: 0.64, metalness: 0.03, microKind: 'horn_bone' });
    const matIron = makeMat('mat_troll_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88, hdrClearcoat: 0.3 });
    const matIce = makeMat('mat_troll_ice', 'primary_surface', {
        color: pal.ice, roughness: 0.14, metalness: 0.16, hdrClearcoat: 0.75,
        emissive: runeHex, emissiveIntensity: nightMode ? 0.38 : 0.08,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.08, nightEmissive: runeHex, nightEmissiveIntensity: 0.38
    });
    const matRune = makeMat('mat_troll_rune', 'emissive_core', {
        color: runeHex, roughness: 0.10, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.30, nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalRuneMat = makeCanvasDecal('decal_frost_rune', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#25313E';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.bone;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.62);
        ctx.lineTo(cx, cy + rOuter * 0.62);
        ctx.moveTo(cx - rOuter * 0.42, cy - rOuter * 0.26);
        ctx.lineTo(cx + rOuter * 0.42, cy + rOuter * 0.26);
        ctx.moveTo(cx + rOuter * 0.42, cy - rOuter * 0.26);
        ctx.lineTo(cx - rOuter * 0.42, cy + rOuter * 0.26);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.18, nightEmissive: runeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_brute;
        const rCol = rHex(applied.accentColor, p.rune);
        if (matByName.mat_troll_skin) matByName.mat_troll_skin.color.set(p.skin);
        if (matByName.mat_troll_fur) matByName.mat_troll_fur.color.set(p.fur);
        if (matByName.mat_troll_leather) matByName.mat_troll_leather.color.set(p.leather);
        if (matByName.mat_troll_bone) matByName.mat_troll_bone.color.set(p.bone);
        if (matByName.mat_troll_iron) matByName.mat_troll_iron.color.set(p.iron);
        if (matByName.mat_troll_ice) {
            matByName.mat_troll_ice.color.set(p.ice);
            setDayEmissive(matByName.mat_troll_ice, rCol, 0.08);
            setNightEmissive(matByName.mat_troll_ice, rCol, 0.38);
        }
        if (matByName.mat_troll_rune) {
            matByName.mat_troll_rune.color.set(rCol);
            setDayEmissive(matByName.mat_troll_rune, rCol, 0.30);
            setNightEmissive(matByName.mat_troll_rune, rCol, 1.45);
        }
        if (matByName.decal_frost_rune) {
            setNightEmissive(matByName.decal_frost_rune, rCol, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + L.rLegTop * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.025 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const loinApron = makeMesh('troll_loin_pelt', makeRoundedBox(pelvisW * 0.52, 0.18 * S, 0.036 * S, 0.012 * S, 2, 2.3, 0.85), matFur);
    loinApron.position.set(0, -0.02 * S, Math.max(hipSlice.rz, 0.11 * S) + 0.008 * S);
    trunk.hipsPivot.add(loinApron);

    const torsoMesh = markNamedPart(makeMesh('troll_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const furVestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.92, {
        clearance: 0.014 * S, thickness: 0.020 * S, openFrontDeg: 78, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('troll_fur_vest', furVestGeo, matFur)));
    furVestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('troll_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const rBuckle = 0.046 * S;
    const buckleGeo = makeLatheProfile([
        [0, -0.012 * S], [rBuckle * 0.92, -0.012 * S], [rBuckle, -0.004 * S],
        [rBuckle, 0.008 * S], [rBuckle * 0.88, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const buckleMesh = markNamedPart(makeMesh('troll_rune_buckle', buckleGeo, matIron));
    buckleMesh.rotation.x = Math.PI * 0.5;
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    mountSurfaceDecal('troll_buckle_rune_decal', buckleMesh, decalRuneMat, [rBuckle * 1.68, rBuckle * 1.68], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.88, 0.02 * S],
        [-L.torsoW * 0.38, 0.12 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.046 * S, strapThick: 0.014 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('troll_bandolier_strap', strapGeo, matLeather)));

    const charmPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0.38, 0.018 * S);
    const skullCharm = makeMesh('troll_bandolier_totem', makeRoundedBox(0.052 * S, 0.058 * S, 0.036 * S, 0.014 * S, 2, 2.4, 0.84), matBone);
    skullCharm.position.set(charmPos[0], charmPos[1], charmPos[2]);
    skullCharm.rotation.set(0.08, 0.34, -0.14);
    trunk.torsoPivot.add(skullCharm);

    const charmEye = makeMesh('troll_totem_core', makeRoundedBox(0.022 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.2), matRune, false);
    charmEye.position.set(0, 0.004 * S, 0.014 * S);
    skullCharm.add(charmEye);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.25, 0.018 * S);
    const hipPouch = markNamedPart(makeMesh('troll_hip_pouch', makeRoundedBox(0.072 * S, 0.095 * S, 0.066 * S, 0.018 * S, 2, 2.3), matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.y = -0.32;
    trunk.torsoPivot.add(hipPouch);
    const pouchClasp = makeMesh('troll_pouch_clasp', makeRoundedBox(0.034 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.2), matBone);
    pouchClasp.position.set(0, 0.016 * S, 0.032 * S);
    hipPouch.add(pouchClasp);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.062 * S, 0.074 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const ruffGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0.006 * S], [0.132 * S, 0.034 * S], [0.118 * S, 0.064 * S], [0.072 * S, 0.072 * S], [0, 0.068 * S]
    ], 16, [1.18, 1.0, 0.96]);
    const furRuff = markNamedPart(makeMesh('troll_fur_collar', ruffGeo, matFur));
    furRuff.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.042 * S), -0.008 * S);
    trunk.upperTorsoHost.add(furRuff);

    const backMountPlate = markNamedPart(makeMesh('troll_back_plate', makeCurvedPatch(0.19 * S, 0.21 * S, 0.026 * S, 2.2 / Math.max(0.05, 0.19 * S), 1.0 / Math.max(0.05, 0.21 * S), { oval: 0.78 }), matIron));
    backMountPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(L.torsoD * 0.5 + 0.028 * S));
    backMountPlate.rotation.y = Math.PI;
    trunk.upperTorsoHost.add(backMountPlate);

    const backCore = makeMesh('troll_back_rune_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)), 0.14), matRune, false);
    backCore.scale.set(0.85, 1.45, 0.65);
    backCore.position.set(0, 0, 0.018 * S);
    backMountPlate.add(backCore);

    const dorsalSpineSpecs = pauldronsTier === 1
        ? [[0, 0.78, 0.11, 0.032, -0.42, 0]]
        : pauldronsTier === 2
            ? [[0, 0.84, 0.16, 0.040, -0.45, 0], [-0.075, 0.68, 0.12, 0.032, -0.52, 0.22], [0.075, 0.64, 0.11, 0.030, -0.50, -0.24]]
            : [[0, 0.88, 0.21, 0.046, -0.40, 0], [-0.088, 0.74, 0.16, 0.038, -0.48, 0.26], [0.088, 0.70, 0.15, 0.036, -0.46, -0.28], [0, 0.46, 0.13, 0.034, -0.62, 0.05]];

    for (let i = 0; i < dorsalSpineSpecs.length; i++) {
        const [ox, yFrac, hSpike, rSpike, rx, rz] = dorsalSpineSpecs[i];
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [rSpike * S, 0.02 * S], [rSpike * 0.88 * S, hSpike * 0.52 * S], [0, hSpike * S]
        ], 6)), 0.16);
        const crystal = makeMesh(`dorsal_ice_crystal_${i + 1}`, crystalGeo, matIce);
        crystal.position.set(ox * S, trunk.toUpperTorsoY(L.torsoH * yFrac), -(L.torsoD * 0.5 + 0.010 * S));
        crystal.rotation.set(rx, 0, rz);
        trunk.upperTorsoHost.add(crystal);
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -(Math.max(hipSlice.rz, 0.11 * S) - 0.015 * S)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 25], y: [-35, 35] }
    });
    const rTailBase = 0.042 * S;
    const tailRig = makeSkinnedTube('troll_tail', [
        [0, 0, 0], [0, -0.025 * S, -0.09 * S], [0, -0.04 * S, -0.19 * S], [0, -0.015 * S, -0.28 * S]
    ], [rTailBase, rTailBase * 0.78, rTailBase * 0.52, rTailBase * 0.24], matSkin, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 14, radialSeg: 8
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-20, 20], y: [-30, 30] }
        });
    }

    const headMesh = markNamedPart(makeMesh('troll_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: eyeHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -2, normalOffset: -rEye * 0.22 });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, teeth: matBone, lip: matLeather
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw'
    });

    const hairStyleName = headgearStyle === 'bone_crown' ? 'short_crop' : 'mohawk';
    const hair = buildStylizedHairstyle(L.headH, hairStyleName, matFur, { hasTail: headgearStyle !== 'bone_crown', claspMat: matBone });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]], {
            role: 'ear_hinge', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: [-18, 18] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0.08, -sgn * 0.22, -sgn * 0.34] });
        const earGeo = makeTaperedTube([
            [0, 0, 0], [sgn * 0.055 * S, 0.028 * S, -0.015 * S], [sgn * 0.115 * S, 0.062 * S, -0.036 * S]
        ], [0.030 * S, 0.022 * S, 0.006 * S], 8, 8, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] });
        earOffset.add(makeMesh(`troll_ear_${side}`, earGeo, matSkin));
        if (side === 'l') {
            const earRing = makeMesh('troll_ear_ring_l', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 6, 12), matIron);
            earRing.position.set(0.062 * S, 0.018 * S, -0.014 * S);
            earRing.rotation.y = Math.PI * 0.42;
            earOffset.add(earRing);
        }
    }

    if (headgearStyle === 'ice_crest') {
        const crestAngles = [[0, 62, 0.095, 0.024, 0.22], [180, 74, 0.115, 0.028, -0.18], [180, 48, 0.088, 0.022, -0.58]];
        for (let i = 0; i < crestAngles.length; i++) {
            const [az, el, hSh, rSh, tiltX] = crestAngles[i];
            const pt = evalVinylHeadPoint(L.headH, az, el, -0.012 * S);
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [rSh * S, 0.015 * S], [rSh * 0.78 * S, hSh * 0.56 * S], [0, hSh * S]
            ], 6)), 0.16);
            const shard = makeMesh(`head_ice_crest_${i + 1}`, shardGeo, matIce);
            shard.position.set(pt[0], L.headH * 0.46 + pt[1], pt[2]);
            shard.rotation.x = tiltX;
            trunk.headPivot.add(shard);
        }
    } else if (headgearStyle === 'horned_mane') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const isChipped = side === 'r';
            const pt = evalVinylHeadPoint(L.headH, sgn * 56, 48, -0.014 * S);
            const hornPts = isChipped
                ? [[0, 0, 0], [sgn * 0.055 * S, 0.052 * S, 0.018 * S], [sgn * 0.088 * S, 0.095 * S, 0.036 * S]]
                : [[0, 0, 0], [sgn * 0.065 * S, 0.062 * S, 0.022 * S], [sgn * 0.115 * S, 0.135 * S, 0.055 * S], [sgn * 0.092 * S, 0.195 * S, 0.082 * S]];
            const hornRadii = isChipped
                ? [0.032 * S, 0.024 * S, 0.015 * S]
                : [0.034 * S, 0.025 * S, 0.016 * S, 0.005 * S];
            const hornMesh = makeMesh(`troll_horn_${side}`, makeTaperedTube(hornPts, hornRadii, 10, 8), matBone);
            hornMesh.position.set(pt[0], L.headH * 0.46 + pt[1], pt[2]);
            trunk.headPivot.add(hornMesh);
        }
    } else {
        const crownBandPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -110 + (i / 12) * 220;
            const pt = evalVinylHeadPoint(L.headH, az, 46, 0.008 * S);
            crownBandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        trunk.headPivot.add(makeMesh('troll_bone_diadem', makeTaperedTube(crownBandPts, 0.016 * S, 16, 8, { profile: 'strap', aspect: 1.5 }), matIron));
        const crownSpikes = [-44, 0, 44];
        for (let i = 0; i < crownSpikes.length; i++) {
            const az = crownSpikes[i];
            const pt = evalVinylHeadPoint(L.headH, az, 52, 0.004 * S);
            const hSp = (i === 1 ? 0.092 : 0.068) * S;
            const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [0.018 * S, 0.012 * S], [0.012 * S, hSp * 0.6], [0, hSp]
            ], 6)), 0.14);
            const sp = makeMesh(`crown_bone_spike_${i + 1}`, spGeo, i === 1 ? matIce : matBone);
            sp.position.set(pt[0], L.headH * 0.46 + pt[1], pt[2]);
            sp.rotation.set(0.18, 0, -az * (Math.PI / 180) * 0.45);
            trunk.headPivot.add(sp);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: L.rArmTop, rJoint: L.rArmJoint, rEnd: L.rArmEnd,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S }), matLeather));
        const bracerBand = makeMesh(`bracer_iron_band_${side}`, makeConformedLimbCuff(arm, { yStartFrac: 0.28, yEndFrac: 0.56, clearance: 0.022 * S, flareTop: 0.004 * S, flareBot: 0.004 * S }), matIron);
        arm.lowerAttachFrame.add(bracerBand);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.14 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.15 * S, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.15 * S), { oval: 0.76 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, pauldronsTier === 3 ? matIron : matFur));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (side === 'l' || pauldronsTier === 3) {
                const spH = (pauldronsTier === 3 ? 0.12 : 0.088) * S;
                const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                    [0, 0], [0.028 * S, 0.016 * S], [0.022 * S, spH * 0.54], [0, spH]
                ], 6)), 0.16);
                const spMesh = makeMesh(`pauldron_ice_spike_${side}`, spGeo, matIce);
                spMesh.position.set(sgn * (pW * 0.42), 0.042 * S, -0.008 * S);
                spMesh.rotation.set(-0.14, 0, -sgn * 0.46);
                pPivot.add(spMesh);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: L.rLegTop, rJoint: L.rLegJoint, rEnd: L.rLegEnd,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrap = makeMesh(`shin_fur_wrap_${side}`, makeConformedLimbCuff(leg, { yStartFrac: 0.12, yEndFrac: 0.54, clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.006 * S }), matFur);
        leg.lowerAttachFrame.add(shinWrap);

        const kneePad = makeMesh(`knee_bone_guard_${side}`, makeCurvedPatch(0.082 * S, 0.088 * S, 0.020 * S, 3.2 / Math.max(0.05, 0.082 * S), 1.6 / Math.max(0.05, 0.088 * S), { oval: 0.8 }), matBone);
        kneePad.position.set(0, -0.025 * S, L.rLegJoint + 0.016 * S);
        leg.lowerAttachFrame.add(kneePad);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBone
        }, { leg, soleH: L.soleH, scale: S });
    }

    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.02 * S, 0.16 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.52 + 0.02 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });

    addAutoCollider(animGroup, { name: 'col_frost_troll_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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