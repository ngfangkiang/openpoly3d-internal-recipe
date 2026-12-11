// Asset: frost_giant | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Broad-shouldered Nordic Frost Giant (vinyl_chibi 4.2x ratio, hybrid skinned biped)
// Features: Tusked jaw morphs, braided beard, horned crown / frosted helm, articulated pauldrons, back ice core & fur pelt drape

export const meta = {
    id: 'frost_giant',
    name: 'Frost Giant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'giant', 'frost', 'monster', 'orc_monster', 'nordic', 'fantasy', 'vinyl_chibi'],
    region: ['viking_nordic', 'arctic_tundra'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_jotun', options: ['glacial_jotun', 'abyssal_frost', 'obsidian_rime'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.38, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_crown', options: ['bare_frost', 'horned_crown', 'ice_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Jotun', values: { colorway: 'glacial_jotun', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'horned_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frost Marauder', values: { colorway: 'glacial_jotun', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'bare_frost', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Jotun Warlord', values: { colorway: 'abyssal_frost', accentColor: '', buildWidth: 1.38, pauldronsTier: 3, headgearStyle: 'ice_helm', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Rime Awakened', values: { colorway: 'obsidian_rime', accentColor: '#00E5FF', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'horned_crown', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Runic Berserker', values: { colorway: 'abyssal_frost', accentColor: '#7CE8FF', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'bare_frost', nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['frost_runic_greataxe', 'glacial_pelt_cloak', 'nordic_ice_brazier', 'viking_longhouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell,
        makeBonePivot, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, evalVinylHeadPoint,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_jotun', 'abyssal_frost', 'obsidian_rime'], 'glacial_jotun');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.38, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bare_frost', 'horned_crown', 'ice_helm'], 'horned_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        glacial_jotun: { skin: '#8AB8D6', fur: '#DCE8F2', leather: '#473830', metal: '#485362', bone: '#D8CEBC', hair: '#C9DAE8', ice: '#7CE8FF', rune: '#00E5FF' },
        abyssal_frost: { skin: '#5D8BA8', fur: '#B7C6D4', leather: '#3A2E28', metal: '#363E4A', bone: '#CFC2AE', hair: '#9FB6C9', ice: '#5AD4F5', rune: '#38F2FF' },
        obsidian_rime: { skin: '#4E5E73', fur: '#A9B4C2', leather: '#2C2624', metal: '#2B313B', bone: '#C2B6A3', hair: '#DCE4ED', ice: '#68DCFF', rune: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.glacial_jotun;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.46 * S, torsoW: 0.36 * S * buildWidth, torsoD: 0.26 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.47 * S,
        shoulderLocalY: 0.39 * S, shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.23 * S, lowerArmLen: 0.22 * S,
        hipSpreadX: 0.10 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.048 * S
    });

    const matSkin = makeMat('mat_giant_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, aoMode: 'cool' });
    const matFur = makeMat('mat_giant_fur', 'cloth_accent', { color: pal.fur, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'cool' });
    const matLeather = makeMat('mat_giant_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_giant_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBone = makeMat('mat_giant_bone', 'primary_surface', { color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_giant_hair', 'primary_surface', { color: pal.hair, roughness: 0.52, metalness: 0.04, aoBottom: 0.74, aoMode: 'cool' });
    const matIce = makeMat('mat_giant_ice', 'glass_clear', { color: pal.ice, roughness: 0.14, metalness: 0.14, clearcoat: 0.5, clearcoatRoughness: 0.12 });
    const matRune = makeMat('mat_giant_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.30, nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalRuneMat = makeCanvasDecal('decal_frost_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#24303D';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.58);
        ctx.lineTo(cx, cy + rad * 0.58);
        ctx.moveTo(cx - rad * 0.36, cy - rad * 0.22);
        ctx.lineTo(cx + rad * 0.36, cy + rad * 0.22);
        ctx.moveTo(cx + rad * 0.36, cy - rad * 0.22);
        ctx.lineTo(cx - rad * 0.36, cy + rad * 0.22);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.18,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28, nightEmissive: runeHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_jotun;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_giant_skin) matByName.mat_giant_skin.color.set(p.skin);
        if (matByName.mat_giant_fur) matByName.mat_giant_fur.color.set(p.fur);
        if (matByName.mat_giant_leather) matByName.mat_giant_leather.color.set(p.leather);
        if (matByName.mat_giant_metal) matByName.mat_giant_metal.color.set(p.metal);
        if (matByName.mat_giant_bone) matByName.mat_giant_bone.color.set(p.bone);
        if (matByName.mat_giant_hair) matByName.mat_giant_hair.color.set(p.hair);
        if (matByName.mat_giant_ice) matByName.mat_giant_ice.color.set(p.ice);
        if (matByName.mat_giant_rune) {
            matByName.mat_giant_rune.color.set(g);
            setDayEmissive(matByName.mat_giant_rune, g, 0.30);
            setNightEmissive(matByName.mat_giant_rune, g, 1.45);
        }
        if (matByName.decal_frost_rune) {
            setDayEmissive(matByName.decal_frost_rune, g, 0.28);
            setNightEmissive(matByName.decal_frost_rune, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.082 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('giant_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const kiltGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.42, { clearance: 0.014 * S, thickness: 0.018 * S, hemFlare: 0.028 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('giant_war_kilt', kiltGeo, matLeather)));
    kiltGeo.dispose();

    const furHemGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, 0.072 * S, { isTrimBand: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('giant_kilt_fur_trim', furHemGeo, matFur)));
    furHemGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.065 * S, 0.165 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('giant_runic_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.115 * S, 0, 0.008 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.032 * S, 0.012 * S, 2, 2.5), 0.10);
    const buckleMesh = markNamedPart(makeMesh('giant_belt_buckle', buckleGeo, matMetal));
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('belt_rune_decal', buckleMesh, decalRuneMat, [0.068 * S, 0.068 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.72, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.14 * S, -0.78, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, { mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.048 * S, strapThick: 0.014 * S, inBackMountSpace: false });
    trunk.torsoPivot.add(markNamedPart(makeMesh('giant_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0.18, 0.016 * S);
    const claspMesh = makeMesh('bandolier_iron_clasp', makeRoundedBox(0.052 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.4), matMetal);
    claspMesh.position.set(claspPos[0], claspPos[1], claspPos[2]);
    claspMesh.rotation.z = -0.35;
    trunk.torsoPivot.add(claspMesh);

    const hornPouchPos = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.46, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.088 * S, 0.052 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_trophy_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(hornPouchPos[0], hornPouchPos[1], hornPouchPos[2]);
    pouchMesh.rotation.y = -Math.PI * 0.45;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const furCollarPts = [];
    const collarSegs = 12;
    const collarY = trunk.toUpperTorsoY(L.torsoH * 0.90);
    for (let i = 0; i <= collarSegs; i++) {
        const a = (i / collarSegs) * Math.PI * 2;
        const rx = L.torsoW * 0.40;
        const rz = L.torsoD * 0.42;
        furCollarPts.push([Math.sin(a) * rx, collarY - Math.cos(a) * 0.018 * S, Math.cos(a) * rz]);
    }
    const furCollarGeo = makeTaperedTube(furCollarPts, 0.044 * S, 20, 10, { closed: true, profile: 'round' });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('giant_fur_mantle', furCollarGeo, matFur)));
    furCollarGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.44], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const backRingGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.042 * S, 0.024 * S, 2, 2.4);
    const backRing = makeMesh('back_core_housing', backRingGeo, matMetal);
    corePivot.add(backRing);
    backRingGeo.dispose();
    const backShardSpecs = [
        { pos: [0, 0.04 * S, -0.04 * S], rot: [-0.45, 0, 0.08], h: 0.19 * S, r: 0.036 * S, mat: matRune },
        { pos: [0.045 * S, 0.02 * S, -0.032 * S], rot: [-0.52, 0.18, -0.34], h: 0.14 * S, r: 0.026 * S, mat: matIce },
        { pos: [-0.048 * S, 0.01 * S, -0.030 * S], rot: [-0.48, -0.20, 0.38], h: 0.13 * S, r: 0.024 * S, mat: matIce }
    ];
    for (const [idx, sp] of backShardSpecs.entries()) {
        const rawShard = new THREE.ConeGeometry(sp.r, sp.h, 5);
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(rawShard), 0.14);
        const shardMesh = makeMesh(`back_ice_shard_${idx + 1}`, shardGeo, sp.mat);
        shardMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        shardMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        corePivot.add(shardMesh);
        shardGeo.dispose();
    }

    const peltPivot = makeBonePivot('pelt_pivot', trunk.hipsPivot, [0, 0.055 * S, -(Math.max(hipSlice.rz, 0.11 * S) + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const peltSheetGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.36 * S, 0.018 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.82, bottomWidthRatio: 1.12,
        curveZ: -0.045 * S, wrapCurvX: 1.2, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const peltRig = bindAutoSkinByAxis('giant_back_pelt', peltSheetGeo, matFur, {
        boneCount: 3, bonePrefix: 'pelt', axis: 'y', invert: true, pinRoot: true, parent: peltPivot
    });
    peltRig.mesh.receiveShadow = false;
    peltSheetGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.068 * S, 0.076 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('giant_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.058 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22 });

        const b0 = evalVinylHeadPoint(L.headH, sgn * 10, 9, 0.008 * S);
        const b1 = evalVinylHeadPoint(L.headH, sgn * 24, 15, 0.012 * S);
        const b2 = evalVinylHeadPoint(L.headH, sgn * 38, 12, 0.006 * S);
        const browGeo = makeTaperedTube([b0, b1, b2], [0.012 * S, 0.015 * S, 0.008 * S], 8, 6, { profile: 'd_trim' });
        const browMesh = makeMesh(`giant_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair);
        browMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    const beardPts = [
        evalVinylHeadPoint(L.headH, 0, -44, 0.016 * S),
        [0, -L.headH * 0.50, L.headRz * 0.88],
        [0, -L.headH * 0.72, L.headRz * 0.72],
        [0, -L.headH * 0.90, L.headRz * 0.56]
    ];
    const beardGeo = makeTaperedTube(beardPts, [0.088 * S, 0.076 * S, 0.052 * S, 0.020 * S], 12, 8, { profile: 'ribbon', aspect: 0.62, normalHint: [0, 0, 1] });
    const beardMain = markNamedPart(makeMesh('giant_beard_main', beardGeo, matHair));
    beardMain.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    for (const sgn of [-1, 1]) {
        const braidStart = evalVinylHeadPoint(L.headH, sgn * 36, -34, 0.012 * S);
        const braidPts = [
            braidStart,
            [sgn * 0.085 * S, -L.headH * 0.48, L.headRz * 0.64],
            [sgn * 0.078 * S, -L.headH * 0.72, L.headRz * 0.54]
        ];
        const braidGeo = makeTaperedTube(braidPts, [0.026 * S, 0.020 * S, 0.012 * S], 10, 6);
        const braidMesh = makeMesh(`beard_braid_${sgn > 0 ? 'l' : 'r'}`, braidGeo, matHair);
        braidMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(braidMesh);
        braidGeo.dispose();

        const claspGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.022 * S, 8);
        const braidRing = makeMesh(`beard_ring_${sgn > 0 ? 'l' : 'r'}`, claspGeo, matMetal);
        braidRing.position.set(sgn * 0.080 * S, L.headH * 0.46 - L.headH * 0.62, L.headRz * 0.58);
        trunk.headPivot.add(braidRing);
        claspGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, nose: matSkin, lip: matSkin, teeth: matBone
    }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'tusked_jaw',
        extraFeatureMeshes: [{ mesh: beardMain, partRole: 'beard' }]
    });

    if (headgearStyle === 'bare_frost') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matMetal });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
        for (const [idx, el] of [56, 74, 88].entries()) {
            const p = evalVinylHeadPoint(L.headH, 180, el, 0.010 * S);
            const rawC = new THREE.ConeGeometry(0.024 * S, (0.085 + idx * 0.015) * S, 5);
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(rawC), 0.14);
            const cMesh = makeMesh(`crown_frost_spike_${idx + 1}`, cGeo, matIce);
            cMesh.position.set(p[0], L.headH * 0.46 + p[1], p[2]);
            cMesh.rotation.set(-0.45 + idx * 0.18, 0, (rand() - 0.5) * 0.12);
            trunk.headPivot.add(cMesh);
            cGeo.dispose();
        }
    } else if (headgearStyle === 'horned_crown') {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { hasTail: true, claspMat: matMetal });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = (i / 16) * 360 - 180;
            bandPts.push(evalVinylHeadPoint(L.headH, az, 26, 0.014 * S));
        }
        const bandGeo = makeTaperedTube(bandPts, 0.018 * S, 24, 8, { closed: true, profile: 'rect' });
        const bandMesh = markNamedPart(makeMesh('giant_iron_crown', bandGeo, matMetal));
        bandMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        const crownGemPos = evalVinylHeadPoint(L.headH, 0, 30, 0.022 * S);
        const rawGem = new THREE.OctahedronGeometry(0.026 * S, 0);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGem), 0.16);
        const crownGem = makeMesh('crown_rune_gem', gemGeo, matRune);
        crownGem.position.set(crownGemPos[0], L.headH * 0.46 + crownGemPos[1], crownGemPos[2]);
        trunk.headPivot.add(crownGem);
        gemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const isBroken = sgn < 0;
            const hBase = evalVinylHeadPoint(L.headH, sgn * 62, 34, 0.004 * S);
            const hPts = isBroken
                ? [hBase, [hBase[0] + sgn * 0.07 * S, hBase[1] + 0.04 * S, hBase[2] + 0.02 * S], [hBase[0] + sgn * 0.11 * S, hBase[1] + 0.09 * S, hBase[2] + 0.03 * S]]
                : [hBase, [hBase[0] + sgn * 0.08 * S, hBase[1] + 0.04 * S, hBase[2] + 0.02 * S], [hBase[0] + sgn * 0.14 * S, hBase[1] + 0.13 * S, hBase[2] + 0.05 * S], [hBase[0] + sgn * 0.11 * S, hBase[1] + 0.22 * S, hBase[2] + 0.09 * S]];
            const hRadii = isBroken ? [0.034 * S, 0.026 * S, 0.018 * S] : [0.034 * S, 0.026 * S, 0.018 * S, 0.006 * S];
            const hornGeo = makeTaperedTube(hPts, hRadii, 12, 8);
            const hornMesh = markNamedPart(makeMesh(`giant_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone));
            hornMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(hornMesh);
            hornGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = { style: 'combat_helm', faceOpenHalfWDeg: 52, chinGuard: false, crownRidge: 0.018 * S, wallThick: 0.016 * S };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('giant_ice_helm', helmGeo, matMetal));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 72, 24, 0.018 * S);
            const hPts = [
                hBase,
                [hBase[0] + sgn * 0.08 * S, hBase[1] + 0.03 * S, hBase[2] + 0.02 * S],
                [hBase[0] + sgn * 0.15 * S, hBase[1] + 0.12 * S, hBase[2] + 0.06 * S],
                [hBase[0] + sgn * 0.12 * S, hBase[1] + 0.21 * S, hBase[2] + 0.10 * S]
            ];
            const hornGeo = makeTaperedTube(hPts, [0.032 * S, 0.024 * S, 0.016 * S, 0.005 * S], 12, 8);
            const hornMesh = markNamedPart(makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone));
            hornMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(hornMesh);
            hornGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.82, clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matMetal)));
        bracerGeo.dispose();

        const furCuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.24, clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_fur_${side}`, furCuffGeo, matFur));
        furCuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.14 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.15 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pFurGeo = makeCurvedPatch(pW * 0.92, pH * 0.92, 0.022 * S, 2.5 / Math.max(0.05, pW), 1.3 / Math.max(0.05, pH), { oval: 0.78 });
            const pFur = makeMesh(`pauldron_fur_${side}`, pFurGeo, matFur);
            pFur.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pFur.position.set(sgn * (pW * 0.30), 0.008 * S, 0);
            pPivot.add(pFur);
            pFurGeo.dispose();

            if (pauldronsTier === 3 || side === 'l') {
                const spikeCount = pauldronsTier === 3 ? 2 : 1;
                for (let k = 0; k < spikeCount; k++) {
                    const rawSp = new THREE.ConeGeometry((0.026 - k * 0.005) * S, (0.12 - k * 0.025) * S, 5);
                    const spGeo = bakeConvexEdgeHighlight(makeFaceted(rawSp), 0.14);
                    const spMesh = makeMesh(`pauldron_ice_spike_${side}_${k + 1}`, spGeo, matIce);
                    spMesh.position.set(sgn * (0.045 + k * 0.038) * S, 0.072 * S, (k === 0 ? 0.01 : -0.028) * S);
                    spMesh.rotation.set(-0.18 * k, 0, -sgn * (0.32 + k * 0.24));
                    pPivot.add(spMesh);
                    spGeo.dispose();
                }
            }
        } else {
            const armBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.28, yEndFrac: 0.52, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.008 * S });
            arm.upperAttachFrame.add(makeMesh(`armband_${side}`, armBandGeo, matLeather));
            armBandGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.082 * S, rJoint: 0.068 * S, rEnd: 0.058 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-28, 28], y: [-14, 14], z: [-14, 14] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinFurGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.34, clearance: 0.015 * S, flareTop: 0.016 * S, flareBot: 0.008 * S });
        leg.lowerAttachFrame.add(makeMesh(`boot_fur_cuff_${side}`, shinFurGeo, matFur));
        shinFurGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.082 * S, 0.018 * S, 4.0, 2.5, { oval: 0.72 }), 0.10);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneeMesh.position.set(0, -0.015 * S, 0.076 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matMetal, hardware: matBone }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, faceRes?.jawPivot ? -0.01 * S : L.headH * 0.28, L.headRz * 0.95], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.04 * S, -0.02 * S], [0.25, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_frost_giant_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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