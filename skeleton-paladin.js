// Asset: skeleton_paladin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Undead Paladin | Hybrid Skinned Biped | 3 Headgear Modes & Tiered Pauldrons
// Back Focal Anchor: Reliquary Spine Plate + Optional Skinned Royal Cape

export const meta = {
    id: 'skeleton_paladin',
    name: 'Skeleton Paladin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'hinged_visor'],
    sceneTags: ['character', 'paladin', 'knight', 'skeleton', 'undead', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gilded_oath', options: ['gilded_oath', 'dread_obsidian', 'spectral_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.10, min: 0.94, max: 1.22, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_helm', options: ['open_helm', 'crowned_skull', 'visor_helm'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gilded Oath',
            values: { colorway: 'gilded_oath', accentColor: '', buildWidth: 1.10, pauldronsTier: 2, headgearStyle: 'open_helm', hasCape: true, scale: 1.0 }
        },
        compact_min: {
            label: 'Squire Revenant',
            values: { colorway: 'gilded_oath', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'crowned_skull', hasCape: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Cathedral Champion',
            values: { colorway: 'gilded_oath', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'visor_helm', hasCape: true, scale: 1.20 }
        },
        night_or_state: {
            label: 'Spectral Vigil',
            values: { colorway: 'spectral_frost', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'crowned_skull', hasCape: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dread Templar',
            values: { colorway: 'dread_obsidian', accentColor: '#FF3B6B', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'open_helm', hasCape: false, scale: 1.05 }
        }
    },
    relatedAssets: ['holy_oath_greatsword', 'paladin_kite_shield', 'gothic_crypt_lantern', 'bone_warhorse_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gilded_oath', 'dread_obsidian', 'spectral_frost'], 'gilded_oath');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.22, 1.10);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['open_helm', 'crowned_skull', 'visor_helm'], 'open_helm');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const S = clamp(options.scale, 0.80, 1.25, 1.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        gilded_oath: {
            armor: '#B8C4D0',
            darkIron: '#3A414A',
            gold: '#D4A24C',
            cloth: '#2F5FA8',
            leather: '#5A3A22',
            bone: '#EAE0CE',
            boneDark: '#8C7E6B',
            soul: '#00E5FF'
        },
        dread_obsidian: {
            armor: '#474E5C',
            darkIron: '#252932',
            gold: '#C98A4B',
            cloth: '#9E2A3B',
            leather: '#3B2820',
            bone: '#DDD3C2',
            boneDark: '#73685A',
            soul: '#FF3B6B'
        },
        spectral_frost: {
            armor: '#8DA4BE',
            darkIron: '#2D3A4B',
            gold: '#C8D6E5',
            cloth: '#26466D',
            leather: '#333F4F',
            bone: '#E4EEF5',
            boneDark: '#7E91A3',
            soul: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.gilded_oath;
    const soulHex = resolveHex(accentColor, pal.soul);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        rNeck: 0.054 * S,
        rEye: 0.068 * 0.42 * S,
        rMedallion: 0.046 * S,
        rGem: 0.018 * S,
        rCrown: 0.195 * S
    });

    const matArmor = makeMat('mat_paladin_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30, weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_paladin_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matGold = makeMat('mat_paladin_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matCloth = makeMat('mat_paladin_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_paladin_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBone = makeMat('mat_paladin_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.48, metalness: 0.02, microKind: 'horn_bone', aoBottom: 0.78
    });
    const matBoneDark = makeMat('mat_paladin_bone_dark', 'stone_mineral', {
        color: pal.boneDark, roughness: 0.82, metalness: 0.02
    });
    const matSocketDark = makeMat('mat_paladin_socket', 'secondary_trim', {
        color: '#222632', roughness: 0.88, metalness: 0.02
    });
    const matSoul = makeMat('mat_paladin_soul', 'emissive_core', {
        color: soulHex, roughness: 0.12, metalness: 0.10,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.35,
        nightEmissive: soulHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHeraldryDecal = makeCanvasDecal('decal_paladin_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth,
            primaryColor: pal.gold,
            accentColor: soulHex,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25 });

    const matSkullNoseDecal = makeCanvasDecal('decal_skull_nose', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#222632';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.16);
        ctx.bezierCurveTo(w * 0.66, h * 0.42, w * 0.72, h * 0.76, w * 0.54, h * 0.82);
        ctx.lineTo(w * 0.50, h * 0.66);
        ctx.lineTo(w * 0.46, h * 0.82);
        ctx.bezierCurveTo(w * 0.28, h * 0.76, w * 0.34, h * 0.42, w * 0.50, h * 0.16);
        ctx.closePath();
        ctx.fill();
    }, { size: 128, roughness: 0.88, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gilded_oath;
        const sHex = rHex(applied.accentColor, p.soul);
        if (matByName.mat_paladin_armor) matByName.mat_paladin_armor.color.set(p.armor);
        if (matByName.mat_paladin_iron) matByName.mat_paladin_iron.color.set(p.darkIron);
        if (matByName.mat_paladin_gold) matByName.mat_paladin_gold.color.set(p.gold);
        if (matByName.mat_paladin_cloth) matByName.mat_paladin_cloth.color.set(p.cloth);
        if (matByName.mat_paladin_leather) matByName.mat_paladin_leather.color.set(p.leather);
        if (matByName.mat_paladin_bone) matByName.mat_paladin_bone.color.set(p.bone);
        if (matByName.mat_paladin_bone_dark) matByName.mat_paladin_bone_dark.color.set(p.boneDark);
        if (matByName.mat_paladin_soul) {
            matByName.mat_paladin_soul.color.set(sHex);
            setDayEmissive(matByName.mat_paladin_soul, sHex, 0.35);
            setNightEmissive(matByName.mat_paladin_soul, sHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkIron);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matDarkIron));
    trunk.torsoPivot.add(torsoMesh);

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.90, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_surcoat', surcoatGeo, matCloth)));
    surcoatGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.018 * S
    }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('paladin_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    for (const [idx, yFrac] of [0.34, 0.44].entries()) {
        const ribY = L.torsoH * yFrac;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.014 * S, ribY + 0.014 * S, {
            isTrimBand: true, thickness: 0.012 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`bone_rib_band_${idx + 1}`, ribGeo, matBone)));
        ribGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('paladin_belt_buckle', buckleGeo, matGold);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleCoreGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const buckleCore = makeMesh('belt_buckle_gem', buckleCoreGeo, matSoul, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    const chestCenterPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const medallionGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.014 * S], [L.rMedallion * 0.88, 0.020 * S], [0, 0.020 * S]
    ], 18);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallionMesh = markNamedPart(makeMesh('chest_medallion', medallionGeo, matGold));
    medallionMesh.position.set(chestCenterPos[0], trunk.toUpperTorsoY(chestCenterPos[1]), chestCenterPos[2]);
    trunk.upperTorsoHost.add(medallionMesh);
    medallionGeo.dispose();

    mountSurfaceDecal('decal_chest_crest', medallionMesh, matHeraldryDecal, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestCenterPos[0], trunk.toUpperTorsoY(L.torsoH * 0.55), chestCenterPos[2] + 0.006 * S
    ], { role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] } });
    const coreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.026 * S], [0.018 * S, 0], [0, -0.026 * S], [-0.018 * S, 0]
    ], 0.016 * S, 0.004 * S, { bevelSegments: 2 }), 0.14);
    const coreGem = markNamedPart(makeMesh('reliquary_soul_core', coreGeo, matSoul, false));
    corePivot.add(coreGem);
    coreGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.88, 0.02 * S],
        [-L.torsoW * 0.42, 0.10 * S, 0.02 * S],
        { inBackMountSpace: false, clearance: 0.032 * S, strapWidth: 0.034 * S, strapThick: 0.012 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_oath_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const sealPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.36, 0.016 * S);
    const waxSealGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.020 * S, 0.010 * S], [0.015 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    waxSealGeo.rotateX(Math.PI * 0.5);
    const waxSeal = makeMesh('oath_wax_seal', waxSealGeo, matGold);
    waxSeal.position.set(sealPos[0], trunk.toUpperTorsoY(sealPos[1]), sealPos[2]);
    waxSeal.rotation.y = 0.36;
    trunk.upperTorsoHost.add(waxSeal);
    waxSealGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.52, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.068 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('reliquary_hip_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.015 * S, pouchPos[2]);
    pouchMesh.rotation.z = 0.10;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.020 * S, 0.024 * S, 0.018 * S, 0.004 * S, 2, 2.5);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matGold);
    pouchClasp.position.set(pouchPos[0] - 0.026 * S, pouchPos[1] - 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetPos = torsoSpec.evalOuterSurfaceAt(0.04 * S, sgn * 0.68, 0.006 * S);
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.105 * S, 0.135 * S, 0.016 * S, 1.4 / (0.105 * S), 0.5 / (0.135 * S), { oval: 0.35 }), 0.10);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matArmor);
        tasset.position.set(tassetPos[0], -0.025 * S, tassetPos[2]);
        tasset.rotation.set(-0.18, sgn * 0.68, -sgn * 0.12);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI, 0.006 * S);
    const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.22 * S, 0.036 * S, 0.012 * S, 2, 2.4, 1.12), 0.12);
    const backSpine = markNamedPart(makeMesh('back_reliquary_plate', backSpineGeo, matArmor));
    backSpine.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(backSpine);
    backSpineGeo.dispose();

    for (const [idx, yOff] of [0.065 * S, -0.045 * S].entries()) {
        const studGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.4);
        const stud = makeMesh(`back_vertebra_stud_${idx + 1}`, studGeo, matGold);
        stud.position.set(0, trunk.toUpperTorsoY(backPos[1] + yOff), backPos[2] - 0.020 * S);
        trunk.upperTorsoHost.add(stud);
        studGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(L.rNeck * 0.92, L.rNeck * 1.06, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    for (const [idx, yOff] of [-0.015 * S, 0.022 * S].entries()) {
        const vGeo = makeLatheProfile([
            [0, 0], [L.rNeck * 1.18, 0], [L.rNeck * 1.24, 0.010 * S], [L.rNeck * 1.14, 0.018 * S], [0, 0.018 * S]
        ], 12);
        const vRing = makeMesh(`neck_vertebra_${idx + 1}`, vGeo, matBoneDark);
        vRing.position.set(0, trunk.toUpperTorsoY(L.torsoH + yOff), 0);
        trunk.upperTorsoHost.add(vRing);
        vGeo.dispose();
    }

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.102 * S, 0], [0.116 * S, 0.018 * S], [0.088 * S, 0.046 * S], [0.074 * S, 0.052 * S], [0, 0.052 * S]
    ], 18);
    const gorgetMesh = markNamedPart(makeMesh('paladin_gorget_collar', gorgetGeo, matGold));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.026 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const orbitGeo = makeLatheProfile([
            [0, 0], [L.rEye * 1.48, 0], [L.rEye * 1.52, 0.012 * S], [L.rEye * 1.32, 0.020 * S], [0, 0.020 * S]
        ], 14);
        orbitGeo.rotateX(Math.PI * 0.5);
        const orbitMesh = makeMesh(`skull_orbit_${tag}`, orbitGeo, matSocketDark);
        snapToSurface(orbitMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -0.006 * S
        });
        orbitGeo.dispose();

        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye * 0.88,
            irisColor: soulHex,
            scleraColor: '#1B202C',
            pupilShape: 'round',
            highlightStyle: 'star',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.bone,
            skinMat: matBone
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.10
        });

        const cheekPt = evalVinylHeadPoint(L.headH, sgn * 36, -15, 0.002 * S);
        const cheekGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.032 * S, 0.008 * S, 2, 2.3);
        const cheekMesh = makeMesh(`skull_cheekbone_${tag}`, cheekGeo, matBone);
        cheekMesh.position.set(cheekPt[0], L.headH * 0.46 + cheekPt[1], cheekPt[2]);
        cheekMesh.rotation.set(0, sgn * 0.48, -sgn * 0.16);
        trunk.headPivot.add(cheekMesh);
        cheekGeo.dispose();
    }

    mountSurfaceDecal('decal_skull_nasal', headMesh, matSkullNoseDecal, [0.044 * S, 0.052 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.030 * S], conformToSurface: 'auto', parent: trunk.headPivot
    });

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matBone, lip: matBoneDark, nose: matBoneDark, teeth: matBone
    }, {
        headH: L.headH,
        noseStyle: 'none',
        mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle === 'open_helm') {
        const helmCfg = {
            style: 'open_face',
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 28,
            faceBotElevDeg: -34,
            crownRidge: 0.018 * S,
            browPeak: 0.014 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('paladin_open_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.14 * S, 0], [-0.08 * S, 0.078 * S], [0.04 * S, 0.092 * S], [0.15 * S, 0.034 * S], [0.12 * S, -0.012 * S]
        ], 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 }), 0.14);
        const crestMesh = markNamedPart(makeMesh('helm_crown_crest', crestGeo, matGold));
        crestMesh.position.set(0, L.headH * 0.94, -0.01 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 34, 0.030 * S);
        const browGeo = makeRoundedBox(0.042 * S, 0.042 * S, 0.022 * S, 0.007 * S, 2, 2.5);
        const browEmblem = makeMesh('helm_brow_gem', browGeo, matSoul, false);
        browEmblem.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        browEmblem.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(browEmblem);
        browGeo.dispose();
    } else if (headgearStyle === 'visor_helm') {
        const helmCfg = {
            style: 'combat_helm',
            faceOpenHalfWDeg: 58,
            faceTopElevDeg: 32,
            faceBotElevDeg: -28,
            chinGuard: true,
            crownRidge: 0.018 * S,
            browPeak: 0.012 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('paladin_greathelm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotLocal = [0, L.headH * 0.46 + 0.045 * S, 0.035 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, visorPivotLocal, {
            role: 'helmet_visor', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-62, 0] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.08, 0, 0] });
        const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'tactical_armored',
            pivotOrigin: [0, 0.045 * S, 0.035 * S]
        }), 0.14);
        const visorMesh = markNamedPart(makeMesh('paladin_visor_plate', visorGeo, matGold));
        visorOffset.add(visorMesh);
        visorGeo.dispose();

        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.13 * S, 0], [-0.06 * S, 0.088 * S], [0.06 * S, 0.096 * S], [0.15 * S, 0.040 * S], [0.11 * S, -0.010 * S]
        ], 0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 }), 0.14);
        const crestMesh = markNamedPart(makeMesh('greathelm_crest', crestGeo, matGold));
        crestMesh.position.set(0, L.headH * 0.94, -0.01 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    } else {
        const crownBandGeo = makeLatheProfile([
            [0, 0], [L.rCrown, 0], [L.rCrown * 1.04, 0.022 * S], [L.rCrown * 0.98, 0.044 * S], [0, 0.044 * S]
        ], 20);
        const crownBand = markNamedPart(makeMesh('funerary_crown_band', crownBandGeo, matGold));
        crownBand.position.set(0, L.headH * 0.80, -0.006 * S);
        crownBand.rotation.x = -0.10;
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const ang = (i - 2) * 0.56;
            const spikeH = (i === 2 ? 0.095 : (i === 1 || i === 3 ? 0.068 : 0.050)) * S;
            const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [-0.018 * S, 0], [0, spikeH], [0.018 * S, 0]
            ], 0.016 * S, 0.004 * S, { bevelSegments: 2 }), 0.12);
            const spike = makeMesh(`crown_spike_${i + 1}`, spikeGeo, i === 2 ? matGold : matArmor);
            spike.position.set(Math.sin(ang) * L.rCrown * 0.94, L.headH * 0.835, Math.cos(ang) * L.rCrown * 0.94 - 0.006 * S);
            spike.rotation.y = ang;
            trunk.headPivot.add(spike);
            spikeGeo.dispose();
        }

        const crownGemGeo = makeRoundedBox(0.026 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const crownGem = makeMesh('crown_soul_gem', crownGemGeo, matSoul, false);
        crownGem.position.set(0, L.headH * 0.845, L.rCrown * 1.01 - 0.006 * S);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matDarkIron, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.056 * S,
            rJoint: 0.046 * S,
            rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        const upperArmSpec = { ...arm.jointSpecs.upper, limitsDeg: { x: [-95, 60], y: [-35, 35], z: side === 'l' ? [-15, 75] : [-75, 15] } };
        registerJoint(arm.upperBone, upperArmSpec);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        }), 0.12);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_vambrace_${side}`, vambraceGeo, matArmor)));
        vambraceGeo.dispose();

        const couterGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.068 * S, 0.016 * S, 2, 2.4);
        const couter = makeMesh(`elbow_couter_${side}`, couterGeo, matGold);
        couter.position.set(0, -0.012 * S, -0.016 * S);
        arm.lowerAttachFrame.add(couter);
        couterGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const copGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.42, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
            });
            arm.upperAttachFrame.add(makeMesh(`shoulder_cop_${side}`, copGeo, matArmor));
            copGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S * (0.88 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.70 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.88, 0.020 * S, pH * 0.24, 0.006 * S, 2, 2.4);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matGold);
            trimMesh.position.set(sgn * (pW * 0.46), -0.012 * S, 0);
            trimMesh.rotation.z = -sgn * 0.48;
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const lameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.86, pH * 0.82, 0.022 * S, 2.4 / Math.max(0.05, pW * 0.86), 1.2 / Math.max(0.05, pH * 0.82), { oval: 0.65 }), 0.14);
                const lameMesh = makeMesh(`pauldron_upper_lame_${side}`, lameGeo, matGold);
                lameMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.28);
                lameMesh.position.set(sgn * (pW * 0.22), 0.050 * S, 0);
                pPivot.add(lameMesh);
                lameGeo.dispose();

                const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                    [0, 0], [sgn * 0.075 * S, 0.082 * S], [sgn * 0.095 * S, 0.022 * S], [sgn * 0.032 * S, -0.012 * S]
                ], 0.018 * S, 0.004 * S, { bevelSegments: 2 }), 0.14);
                const wingMesh = makeMesh(`pauldron_finial_${side}`, wingGeo, matGold);
                wingMesh.position.set(sgn * (pW * 0.16), 0.048 * S, 0);
                pPivot.add(wingMesh);
                wingGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDarkIron, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.068 * S,
            rJoint: 0.056 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const tightenedLegSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-24, 24], y: [-18, 18], z: [-18, 18] } };
        registerJoint(leg.upperBone, tightenedLegSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.72, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        }), 0.12);
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_plate_${side}`, greaveGeo, matArmor)));
        greaveGeo.dispose();

        const poleynGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.072 * S, 0.064 * S, 0.018 * S, 2, 2.4), 0.12);
        const poleyn = makeMesh(`knee_poleyn_${side}`, poleynGeo, matGold);
        poleyn.position.set(0, -0.016 * S, 0.032 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matDarkIron, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S,
            style: 'full_cape',
            length: 0.66 * S,
            flareZ: -0.10 * S,
            claspMat: matGold
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.105 * S, 0.02 * S, -0.02 * S], [0.35, 0, 0.18], {
        accepts: ['weapon_melee']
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