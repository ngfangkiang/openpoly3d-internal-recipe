// Asset: dwarf_necromancer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Dwarf Necromancer — vinyl_chibi biped humanoid with braided dwarven beard, dorsal soul-reliquary,
// skinned robe coattails & beard braids, bone-ribbed chestplate, and modular headgear/pauldrons.

export const meta = {
    id: 'dwarf_necromancer',
    name: 'Dwarf Necromancer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'necromancer', 'dark_fantasy', 'mage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_obsidian', options: ['crypt_obsidian', 'bone_ash', 'blood_runic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.36, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mage_hood', options: ['mage_hood', 'bone_crown', 'bare_braids'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crypt Runemaster', values: { colorway: 'crypt_obsidian', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ash Acolyte', values: { colorway: 'bone_ash', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'bare_braids', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Blood Archlich', values: { colorway: 'blood_runic', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'bone_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spectral Vigil', values: { colorway: 'crypt_obsidian', accentColor: '#00E5FF', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'mage_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bone-Crown Elder', values: { colorway: 'bone_ash', accentColor: '#FF3B6B', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'bone_crown', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['necromancer_skull_staff', 'dwarven_soul_phylactery', 'bone_reliquary_tome', 'crypt_altar_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSubdividedSheet, makeSmoothBlob, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, makeBonePivot, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_obsidian', 'bone_ash', 'blood_runic'], 'crypt_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mage_hood', 'bone_crown', 'bare_braids'], 'mage_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crypt_obsidian: { robe: '#2D2638', trim: '#4A352A', bone: '#DDD2BE', iron: '#3A414A', brass: '#C89B4B', skin: '#E8C4AE', hair: '#4B4E59', gem: '#38E89A' },
        bone_ash: { robe: '#48454C', trim: '#3B2D24', bone: '#EDE4D3', iron: '#525964', brass: '#D4A24C', skin: '#E4C0AA', hair: '#C8C4BC', gem: '#00E5FF' },
        blood_runic: { robe: '#59222C', trim: '#2E2220', bone: '#D9CCB4', iron: '#353942', brass: '#D99E44', skin: '#EBC2A8', hair: '#2B2528', gem: '#FF3B6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crypt_obsidian;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.26 * S,
        hipY: 0.56 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.21 * S, lowerArmLen: 0.20 * S,
        hipSpreadX: 0.105 * S * buildWidth, upperLegLen: 0.26 * S, lowerLegLen: 0.26 * S, soleH: 0.044 * S,
        reliquaryW: 0.22 * S, reliquaryH: 0.26 * S, reliquaryD: 0.11 * S
    });

    const matSkin = makeMat('mat_dwarf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRobe = makeMat('mat_dwarf_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_dwarf_leather', 'secondary_trim', { color: pal.trim, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_dwarf_bone', 'stone_mineral', { color: pal.bone, roughness: 0.78, metalness: 0.02, microKind: 'horn_bone' });
    const matIron = makeMat('mat_dwarf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_dwarf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_dwarf_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.03, aoBottom: 0.72 });
    const matGlass = makeMat('mat_dwarf_glass', 'glass_clear', { color: '#BCE8F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matSoul = makeMat('mat_dwarf_soul', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneSeal = makeCanvasDecal('mat_dwarf_rune_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#1E1A24';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.58);
        ctx.lineTo(cx, cy + rOuter * 0.58);
        ctx.moveTo(cx - rOuter * 0.38, cy - rOuter * 0.22);
        ctx.lineTo(cx, cy - rOuter * 0.58);
        ctx.lineTo(cx + rOuter * 0.38, cy - rOuter * 0.22);
        ctx.moveTo(cx - rOuter * 0.32, cy + rOuter * 0.18);
        ctx.lineTo(cx + rOuter * 0.32, cy - rOuter * 0.10);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18, nightEmissive: gemHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_obsidian;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_dwarf_robe) matByName.mat_dwarf_robe.color.set(p.robe);
        if (matByName.mat_dwarf_leather) matByName.mat_dwarf_leather.color.set(p.trim);
        if (matByName.mat_dwarf_bone) matByName.mat_dwarf_bone.color.set(p.bone);
        if (matByName.mat_dwarf_iron) matByName.mat_dwarf_iron.color.set(p.iron);
        if (matByName.mat_dwarf_brass) matByName.mat_dwarf_brass.color.set(p.brass);
        if (matByName.mat_dwarf_hair) matByName.mat_dwarf_hair.color.set(p.hair);
        if (matByName.mat_dwarf_soul) {
            matByName.mat_dwarf_soul.color.set(g);
            setDayEmissive(matByName.mat_dwarf_soul, g, 0.35);
            setNightEmissive(matByName.mat_dwarf_soul, g, 1.45);
        }
        if (matByName.mat_dwarf_rune_seal) {
            setDayEmissive(matByName.mat_dwarf_rune_seal, g, 0.18);
            setNightEmissive(matByName.mat_dwarf_rune_seal, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('dwarf_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 22, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('necromancer_surcoat', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('bone_iron_cuirass', cuirassGeo, matIron));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    for (const [idx, ribY] of [L.torsoH * 0.64, L.torsoH * 0.79].entries()) {
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.018 * S, ribY + 0.018 * S, {
            isTrimBand: true, thickness: 0.012 * S
        });
        const ribMesh = markNamedPart(makeMesh(`bone_rib_band_${idx + 1}`, ribGeo, matBone));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('runic_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrame = makeMesh('belt_buckle_frame', makeRoundedBox(0.072 * S, 0.062 * S, 0.024 * S, 0.009 * S, 2, 2.5), matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    const buckleGem = makeMesh('belt_buckle_gem', makeSmoothBlob(0.019 * S, { scaleX: 1.0, scaleY: 1.15, scaleZ: 0.65 }), matSoul, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.34, L.torsoH * 0.90, L.torsoD * 0.28],
        [L.torsoW * 0.44, L.torsoH * 0.15, L.torsoD * 0.22],
        { mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const talismanPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, -0.58, 0.018 * S);
    const talisman = makeMesh('chest_skull_talisman', makeSmoothBlob(0.024 * S, { scaleX: 0.9, scaleY: 1.15, scaleZ: 0.72 }), matBone);
    talisman.position.set(talismanPos[0], talismanPos[1], talismanPos[2]);
    trunk.torsoPivot.add(talisman);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.022 * S);
    const pouchBody = makeMesh('soul_phial_pouch', makeRoundedBox(0.056 * S, 0.082 * S, 0.048 * S, 0.014 * S, 2, 2.4), matLeather);
    pouchBody.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.hipsPivot.add(pouchBody);
    const phialGlass = makeMesh('hip_soul_phial_glass', new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.058 * S, 10), matGlass, false);
    phialGlass.position.set(pouchPos[0] + 0.018 * S, pouchPos[1] + 0.036 * S, pouchPos[2] + 0.014 * S);
    trunk.hipsPivot.add(phialGlass);
    const phialCore = makeMesh('hip_soul_phial_core', new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.038 * S, 8), matSoul, false);
    phialCore.position.set(pouchPos[0] + 0.018 * S, pouchPos[1] + 0.030 * S, pouchPos[2] + 0.014 * S);
    trunk.hipsPivot.add(phialCore);
    const phialCap = makeMesh('hip_soul_phial_cap', new THREE.CylinderGeometry(0.014 * S, 0.017 * S, 0.016 * S, 8), matBrass);
    phialCap.position.set(pouchPos[0] + 0.018 * S, pouchPos[1] + 0.068 * S, pouchPos[2] + 0.014 * S);
    trunk.hipsPivot.add(phialCap);

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 36], z: [-14, 14] }
    });
    const robeSheetGeo = makeSubdividedSheet(pelvisW * 0.94, 0.42 * S, 0.014 * S, {
        segX: 10, segY: 8, topWidthRatio: 0.88, bottomWidthRatio: 1.24,
        curveZ: -0.045 * S, slopeZ: -0.04 * S, wrapCurvX: 1.15, pleatAmp: 0.012 * S, pleatCount: 4, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('robe_coattail', robeSheetGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot, ignoreGroundAlign: true
    });
    robeSheetGeo.dispose();
    if (robeHemRig.mesh) robeHemRig.mesh.receiveShadow = false;
    for (const b of robeHemRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 34], z: [-14, 14] } });
    }

    const reliquaryZ = -(L.torsoD * 0.5 + L.reliquaryD * 0.36);
    const reliquaryY = trunk.toUpperTorsoY(L.torsoH * 0.58);
    const reliquaryBody = markNamedPart(makeMesh(
        'dorsal_reliquary_frame',
        makeRoundedBox(L.reliquaryW, L.reliquaryH, L.reliquaryD, 0.022 * S, 2, 2.3),
        matIron
    ));
    reliquaryBody.position.set(0, reliquaryY, reliquaryZ);
    trunk.upperTorsoHost.add(reliquaryBody);

    mountSurfaceDecal('reliquary_rune_seal', reliquaryBody, matRuneSeal, [0.12 * S, 0.12 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    for (const sgn of [-1, 1]) {
        const capStrap = makeMesh(
            `reliquary_trim_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.026 * S, L.reliquaryH * 0.96, L.reliquaryD + 0.012 * S, 0.006 * S, 2, 2.5),
            matBrass
        );
        capStrap.position.set(sgn * L.reliquaryW * 0.36, reliquaryY, reliquaryZ);
        trunk.upperTorsoHost.add(capStrap);

        const hornProng = makeMesh(
            `reliquary_bone_prong_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube([
                [sgn * L.reliquaryW * 0.38, reliquaryY + L.reliquaryH * 0.36, reliquaryZ],
                [sgn * L.reliquaryW * 0.58, reliquaryY + L.reliquaryH * 0.62, reliquaryZ - 0.02 * S],
                [sgn * L.reliquaryW * 0.42, reliquaryY + L.reliquaryH * 0.88, reliquaryZ - 0.04 * S]
            ], [0.022 * S, 0.016 * S, 0.006 * S], 10, 8),
            matBone
        );
        trunk.upperTorsoHost.add(hornProng);
    }

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, reliquaryY + L.reliquaryH * 0.64, reliquaryZ - 0.015 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
    });
    const rCrystal = 0.036 * S;
    const crystalGeo = makeLatheProfile([
        [0, -0.056 * S], [rCrystal, -0.012 * S], [rCrystal * 0.92, 0.018 * S], [0, 0.062 * S]
    ], 6);
    corePivot.add(markNamedPart(makeMesh('soul_reliquary_crystal', crystalGeo, matSoul, false)));
    crystalGeo.dispose();

    const lanternGlobe = makeMesh('soul_reliquary_globe', makeSmoothBlob(0.064 * S, { wSeg: 14, hSeg: 10, amp: 0.0 }), matGlass, false);
    lanternGlobe.position.set(0, reliquaryY + L.reliquaryH * 0.64, reliquaryZ - 0.015 * S);
    trunk.upperTorsoHost.add(lanternGlobe);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.064 * S, -0.015 * S], [0.098 * S, 0.005 * S], [0.118 * S, 0.055 * S], [0.096 * S, 0.062 * S], [0.068 * S, 0.018 * S]
    ], 16, [1.05, 1.0, 0.92]);
    const collarMesh = markNamedPart(makeMesh('necromancer_collar', collarGeo, matRobe));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), -0.012 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('dwarf_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const browA = evalVinylHeadPoint(L.headH, sgn * 10, 10, 0.008 * S);
        const browB = evalVinylHeadPoint(L.headH, sgn * 24, 15, 0.011 * S);
        const browC = evalVinylHeadPoint(L.headH, sgn * 36, 12, 0.007 * S);
        const browGeo = makeTaperedTube([
            [browA[0], browA[1] + headCenterY, browA[2]],
            [browB[0], browB[1] + headCenterY, browB[2]],
            [browC[0], browC[1] + headCenterY, browC[2]]
        ], [0.015 * S, 0.017 * S, 0.010 * S], 8, 8);
        trunk.headPivot.add(makeMesh(`dwarf_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair));
        browGeo.dispose();
    }

    const chinAnchor = evalVinylHeadPoint(L.headH, 0, -56, 0.012 * S);
    const beardGeo = makeSmoothBlob(0.115 * S, { wSeg: 14, hSeg: 12, amp: 0.06, freq: 3.2, scaleX: 1.18, scaleY: 1.12, scaleZ: 0.78 });
    const beardMesh = markNamedPart(makeMesh('dwarf_beard_main', beardGeo, matHair));
    beardMesh.position.set(0, chinAnchor[1] + headCenterY - 0.048 * S, chinAnchor[2] + 0.022 * S);
    trunk.headPivot.add(beardMesh);
    beardGeo.dispose();

    for (const sgn of [-1, 1]) {
        const stacheStart = evalVinylHeadPoint(L.headH, sgn * 4, -26, 0.012 * S);
        const stacheMid = evalVinylHeadPoint(L.headH, sgn * 24, -30, 0.016 * S);
        const stacheTip = evalVinylHeadPoint(L.headH, sgn * 40, -40, 0.012 * S);
        const stacheGeo = makeTaperedTube([
            [stacheStart[0], stacheStart[1] + headCenterY, stacheStart[2]],
            [stacheMid[0], stacheMid[1] + headCenterY, stacheMid[2]],
            [stacheTip[0], stacheTip[1] + headCenterY, stacheTip[2]]
        ], [0.020 * S, 0.022 * S, 0.011 * S], 10, 8);
        trunk.headPivot.add(makeMesh(`dwarf_moustache_${sgn > 0 ? 'l' : 'r'}`, stacheGeo, matHair));
        stacheGeo.dispose();

        const braidSide = sgn > 0 ? 'l' : 'r';
        const braidOrigin = [sgn * 0.062 * S, chinAnchor[1] + headCenterY - 0.095 * S, chinAnchor[2] + 0.036 * S];
        const braidPivot = makeBonePivot(`braid_${braidSide}_pivot`, trunk.headPivot, braidOrigin, {
            role: 'hair_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 28], z: [-18, 18] }
        });
        const braidRig = makeSkinnedTube(`dwarf_beard_braid_${braidSide}`, [
            [0, 0, 0],
            [sgn * 0.012 * S, -0.095 * S, 0.022 * S],
            [sgn * 0.008 * S, -0.195 * S, 0.018 * S]
        ], [0.026 * S, 0.022 * S, 0.014 * S], matHair, {
            boneCount: 2, bonePrefix: `braid_${braidSide}`, parent: braidPivot, pinRoot: true, ignoreGroundAlign: true, radialSeg: 8
        });
        for (const b of braidRig.bones) {
            registerJoint(b, { role: 'hair_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 26], z: [-18, 18] } });
        }
        const beadGeo = makeLatheProfile([
            [0, -0.018 * S], [0.020 * S, -0.014 * S], [0.023 * S, 0], [0.020 * S, 0.014 * S], [0, 0.018 * S]
        ], 10);
        const beadMesh = makeMesh(`beard_rune_bead_${braidSide}`, beadGeo, matBrass);
        beadMesh.position.set(braidRig.tipLocalPos[0], braidRig.tipLocalPos[1] + 0.024 * S, braidRig.tipLocalPos[2]);
        braidRig.tipBone.add(beadMesh);
        beadGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle,
        extraFeatureMeshes: [{ mesh: beardMesh, partRole: 'beard' }]
    });

    if (headgearStyle === 'mage_hood') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(underHair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 0.028 * S, browPeak: 0.044 * S, browOverhang: 0.032 * S,
            tailLength: 0.24 * S, tailDroop: 0.08 * S
        });
        const hoodMesh = markNamedPart(makeMesh('necromancer_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 56, 0.048 * S);
        const hoodClasp = makeMesh('hood_brow_clasp', makeRoundedBox(0.042 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.5), matBrass);
        hoodClasp.position.set(browGemPos[0], browGemPos[1] + headCenterY, browGemPos[2]);
        trunk.headPivot.add(hoodClasp);
    } else if (headgearStyle === 'bone_crown') {
        const topknot = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matBrass });
        topknot.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(topknot.group);

        const crownBandGeo = makeLatheProfile([
            [L.headRx * 0.94, -0.024 * S], [L.headRx * 1.08, -0.018 * S],
            [L.headRx * 1.10, 0.022 * S], [L.headRx * 0.94, 0.024 * S]
        ], 20, [1.0, 1.0, L.headRz / L.headRx]);
        const crownBand = markNamedPart(makeMesh('bone_crown_band', crownBandGeo, matIron));
        crownBand.position.set(0, headCenterY + L.headH * 0.22, 0);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        for (const [idx, azDeg] of [-52, -24, 0, 24, 52].entries()) {
            const spBase = evalVinylHeadPoint(L.headH, azDeg, 36, 0.016 * S);
            const spH = (idx === 2 ? 0.115 : (idx === 1 || idx === 3 ? 0.085 : 0.062)) * S;
            const spGeo = makeTaperedTube([
                [spBase[0], spBase[1] + headCenterY, spBase[2]],
                [spBase[0] * 1.10, spBase[1] + headCenterY + spH, spBase[2] * 1.08]
            ], [0.016 * S, 0.004 * S], 6, 6);
            trunk.headPivot.add(makeMesh(`crown_bone_spike_${idx + 1}`, spGeo, matBone));
            spGeo.dispose();
        }
        const crownGemPos = evalVinylHeadPoint(L.headH, 0, 38, 0.030 * S);
        const crownGem = makeMesh('crown_soul_gem', makeSmoothBlob(0.020 * S, { scaleX: 0.85, scaleY: 1.25, scaleZ: 0.65 }), matSoul, false);
        crownGem.position.set(crownGemPos[0], crownGemPos[1] + headCenterY, crownGemPos[2]);
        trunk.headPivot.add(crownGem);
    } else {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        mohawk.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(mohawk.group);

        const earCuffPos = evalVinylHeadPoint(L.headH, 92, -6, 0.014 * S);
        const earCuff = makeMesh('asymmetric_ear_cuff', makeRoundedBox(0.018 * S, 0.042 * S, 0.026 * S, 0.005 * S, 2, 2.5), matBrass);
        earCuff.position.set(earCuffPos[0], earCuffPos[1] + headCenterY, earCuffPos[2]);
        trunk.headPivot.add(earCuff);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.066 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, cuffGeo, matIron));
        cuffGeo.dispose();

        const wristRingGeo = makeLatheProfile([
            [0.050 * S, -0.012 * S], [0.064 * S, -0.010 * S], [0.064 * S, 0.010 * S], [0.050 * S, 0.012 * S]
        ], 12);
        const wristRing = makeMesh(`wrist_brass_ring_${side}`, wristRingGeo, matBrass);
        wristRing.position.set(0, -L.lowerArmLen * 0.78, 0);
        arm.lowerAttachFrame.add(wristRing);
        wristRingGeo.dispose();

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
                [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
                }
            );
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrim = makeMesh(`pauldron_stud_${side}`, makeSmoothBlob(0.022 * S, { scaleX: 1.0, scaleY: 0.7, scaleZ: 1.0 }), matBrass);
            pTrim.position.set(sgn * (pW * 0.42), 0.052 * S, 0.018 * S);
            pPivot.add(pTrim);

            if (pauldronsTier >= 3) {
                const hornGeo = makeTaperedTube([
                    [sgn * (pW * 0.36), 0.044 * S, 0],
                    [sgn * (pW * 0.68), 0.102 * S, -0.012 * S],
                    [sgn * (pW * 0.82), 0.158 * S, -0.026 * S]
                ], [0.020 * S, 0.014 * S, 0.005 * S], 8, 8);
                pPivot.add(makeMesh(`pauldron_bone_horn_${side}`, hornGeo, matBone));
                hornGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.074 * S, rJoint: 0.062 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-34, 34], z: [-18, 18] } });
        registerJoint(leg.lowerBone, { ...leg.jointSpecs.lower, limitsDeg: { x: [0, 105] } });

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.072 * S, 0.068 * S, 0.016 * S, 3.6, 2.4, { oval: 0.8 }), 0.10);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneeGuard.position.set(0, -0.012 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.5 + L.reliquaryD * 0.88)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.025 * S, pouchPos[1], pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.96, trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_dwarf_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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