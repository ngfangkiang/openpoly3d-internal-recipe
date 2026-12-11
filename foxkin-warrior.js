// Asset: foxkin_warrior | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Foxkin Warrior with articulated ears, bushy skinned tail, lacquered lamellar armor & 6-channel facial morphs.

export const meta = {
    id: 'foxkin_warrior',
    name: 'Foxkin Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'foxkin', 'beastkin', 'warrior', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_fox', options: ['crimson_fox', 'arctic_kitsune', 'shadow_ronin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.9, max: 1.22, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'war_band', options: ['none', 'war_band', 'combat_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Foxkin', values: { colorway: 'crimson_fox', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'war_band', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Scout', values: { colorway: 'crimson_fox', accentColor: '', buildWidth: 0.9, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Shogun Vanguard', values: { colorway: 'arctic_kitsune', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'combat_crest', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Spirit', values: { colorway: 'shadow_ronin', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'combat_crest', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Snowfield Ronin', values: { colorway: 'arctic_kitsune', accentColor: '#FF9E2C', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'war_band', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['foxkin_katana_blade', 'kitsune_war_mask', 'bamboo_quiver_pack', 'shrine_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeBonePivot,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_fox', 'arctic_kitsune', 'shadow_ronin'], 'crimson_fox');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['none', 'war_band', 'combat_crest'], 'war_band');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_fox: {
            fur: '#D96528', cream: '#FFF3DF', armor: '#8C2332', cloth: '#2D323E',
            leather: '#4E3120', metal: '#D4A24C', hair: '#3B241A', gem: '#FF9E2C', blush: '#FF8A80'
        },
        arctic_kitsune: {
            fur: '#E6EDF5', cream: '#FFFFFF', armor: '#2A528A', cloth: '#263042',
            leather: '#4A3C35', metal: '#C6D2E0', hair: '#2E3545', gem: '#00E5FF', blush: '#FFA3A3'
        },
        shadow_ronin: {
            fur: '#525764', cream: '#DFD8CC', armor: '#2C303C', cloth: '#1E222B',
            leather: '#3B271F', metal: '#D4A24C', hair: '#242832', gem: '#FF3B6B', blush: '#E57A7A'
        }
    };
    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_fox;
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
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        tailLen: 0.56 * S
    });

    const matFur = makeMat('mat_fox_fur', 'organic_skin', { color: pal.fur, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matCream = makeMat('mat_fox_cream', 'organic_skin', { color: pal.cream, roughness: 0.54, metalness: 0.02 });
    const matCloth = makeMat('mat_fox_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_fox_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_fox_armor', 'primary_surface', { color: pal.armor, roughness: 0.36, metalness: 0.18, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.25 });
    const matMetal = makeMat('mat_fox_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_fox_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matGem = makeMat('mat_fox_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalClanCrest = makeCanvasDecal('decal_fox_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = pal.armor;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.moveTo(cx, cy + rOuter * 0.52);
        ctx.lineTo(cx - rOuter * 0.46, cy - rOuter * 0.08);
        ctx.lineTo(cx - rOuter * 0.36, cy - rOuter * 0.56);
        ctx.lineTo(cx - rOuter * 0.12, cy - rOuter * 0.22);
        ctx.lineTo(cx + rOuter * 0.12, cy - rOuter * 0.22);
        ctx.lineTo(cx + rOuter * 0.36, cy - rOuter * 0.56);
        ctx.lineTo(cx + rOuter * 0.46, cy - rOuter * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy + rOuter * 0.06, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_fox;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_fox_cream) matByName.mat_fox_cream.color.set(p.cream);
        if (matByName.mat_fox_cloth) matByName.mat_fox_cloth.color.set(p.cloth);
        if (matByName.mat_fox_leather) matByName.mat_fox_leather.color.set(p.leather);
        if (matByName.mat_fox_armor) matByName.mat_fox_armor.color.set(p.armor);
        if (matByName.mat_fox_metal) matByName.mat_fox_metal.color.set(p.metal);
        if (matByName.mat_fox_hair) matByName.mat_fox_hair.color.set(p.hair);
        if (matByName.mat_fox_blush) matByName.mat_fox_blush.color.set(p.blush);
        if (matByName.mat_fox_gem) {
            matByName.mat_fox_gem.color.set(g);
            setDayEmissive(matByName.mat_fox_gem, g, 0.28);
            setNightEmissive(matByName.mat_fox_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matCloth));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 22, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('char_chest_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const ribY = L.torsoH * (0.48 + i * 0.14);
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.018 * S, ribY + 0.018 * S, {
            isTrimBand: true, thickness: 0.010 * S
        });
        const ribMesh = markNamedPart(makeMesh(`cuirass_lamellar_${i + 1}`, ribGeo, matMetal));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const chestMedallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0, 0.004 * S);
    const chestMedallionGeo = makeLatheProfile([
        [0, -0.008 * S], [0.056 * S, -0.008 * S], [0.060 * S, 0.004 * S], [0.052 * S, 0.012 * S], [0, 0.012 * S]
    ], 20);
    const chestMedallion = makeMesh('chest_clan_medallion', chestMedallionGeo, matMetal);
    chestMedallion.rotation.x = Math.PI * 0.5;
    chestMedallion.position.set(chestMedallionPos[0], trunk.toUpperTorsoY(chestMedallionPos[1]), chestMedallionPos[2]);
    trunk.upperTorsoHost.add(chestMedallion);
    chestMedallionGeo.dispose();
    mountSurfaceDecal('chest_crest_decal', chestMedallion, decalClanCrest, [0.092 * S, 0.092 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: chestMedallion
    });

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.005 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S * buildWidth, 0.18 * S, 0.028 * S, 0.012 * S, 2, 2.4), 0.12);
    const backPlate = markNamedPart(makeMesh('back_armor_plate', backPlateGeo, matArmor));
    backPlate.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();
    mountSurfaceDecal('back_crest_decal', backPlate, decalClanCrest, [0.105 * S, 0.105 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backPlate
    });

    for (const sgn of [-1, 1]) {
        const tieRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 16);
        const tieRing = makeMesh(`back_tie_ring_${sgn > 0 ? 'l' : 'r'}`, tieRingGeo, matMetal);
        tieRing.position.set(sgn * 0.062 * S * buildWidth, trunk.toUpperTorsoY(L.torsoH * 0.78), backPlatePos[2] - 0.018 * S);
        trunk.upperTorsoHost.add(tieRing);
        tieRingGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_obi_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('obi_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 1.1, scaleZ: 0.65 });
    const buckleGem = makeMesh('obi_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.62, L.torsoH * 0.92, 0.02 * S],
        [-L.torsoW * 0.48, 0.12 * S, 0.01 * S],
        { inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const charmPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.38, 0.016 * S);
    const charmGeo = makeRoundedBox(0.028 * S, 0.034 * S, 0.014 * S, 0.006 * S, 2, 2.5);
    const charmMesh = makeMesh('bandolier_charm', charmGeo, matMetal);
    charmMesh.position.set(charmPos[0], charmPos[1], charmPos[2]);
    charmMesh.rotation.y = 0.35;
    trunk.torsoPivot.add(charmMesh);
    charmGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.44, 0.008 * S);
    const pouchGeo = makeRoundedBox(0.054 * S, 0.076 * S, 0.088 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0] - 0.014 * S, 0.02 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.020 * S, 0.024 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] - 0.042 * S, 0.026 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const sheathRingPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.46, 0.012 * S);
    const sheathRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 16);
    const sheathRing = makeMesh('hip_sheath_ring_l', sheathRingGeo, matMetal);
    sheathRing.rotation.y = Math.PI * 0.5;
    sheathRing.position.set(sheathRingPos[0] + 0.008 * S, 0.025 * S, sheathRingPos[2]);
    trunk.hipsPivot.add(sheathRing);
    sheathRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.145 * S, 0.018 * S, 1.8 / S, 0.6 / S, { oval: 0.35 }), 0.10);
        const tasset = makeMesh(`waist_tasset_${sgn > 0 ? 'l' : 'r'}`, tassetGeo, matArmor);
        tasset.position.set(sgn * (pelvisW * 0.52 + 0.008 * S), -0.02 * S, 0.01 * S);
        tasset.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.16);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }
    const backTassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.16 * S * buildWidth, 0.13 * S, 0.016 * S, 1.4 / S, 0.5 / S, { oval: 0.30 }), 0.10);
    const backTasset = makeMesh('waist_tasset_back', backTassetGeo, matArmor);
    backTasset.position.set(0, -0.025 * S, -(hipSlice.rz + 0.022 * S));
    backTasset.rotation.set(0.18, Math.PI, 0);
    trunk.hipsPivot.add(backTasset);
    backTassetGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.035 * S, -(hipSlice.rz + 0.004 * S)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 35], y: [-40, 40], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, -0.04 * S, -0.14 * S],
        [0, 0.03 * S, -0.32 * S],
        [0, 0.17 * S, -0.46 * S],
        [0, 0.28 * S, -0.54 * S]
    ];
    const tailRadii = [0.052 * S, 0.088 * S, 0.118 * S, 0.098 * S, 0.048 * S];
    const tailRig = makeSkinnedTube('fox_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, ignoreGroundAlign: true,
        tubularSeg: 16, radialSeg: 12, normalHint: [0, 1, 0]
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-20, 20] }
        });
    }
    const tailTipGeo = makeLatheProfile([
        [0, -0.02 * S], [0.054 * S, 0.0], [0.062 * S, 0.045 * S], [0.042 * S, 0.115 * S], [0, 0.165 * S]
    ], 12);
    const tailTip = markNamedPart(makeMesh('fox_tail_tip', tailTipGeo, matCream));
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1] - 0.01 * S, tailRig.tipLocalPos[2] + 0.01 * S);
    tailTip.rotation.x = -0.68;
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        collarPts.push([Math.cos(a) * 0.088 * S, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), Math.sin(a) * 0.084 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.024 * S, 18, 8, { closed: true, profile: 'round' });
    trunk.upperTorsoHost.add(makeMesh('neck_fur_collar', collarGeo, matCream));
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 29, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();

        const tuftBase = evalVinylHeadPoint(L.headH, sgn * 72, -16, -0.008 * S);
        const tuftMid = evalVinylHeadPoint(L.headH, sgn * 84, -22, 0.032 * S);
        const tuftTip = evalVinylHeadPoint(L.headH, sgn * 92, -28, 0.062 * S);
        const tuftGeo = makeTaperedTube(
            [
                [tuftBase[0], tuftBase[1] + L.headH * 0.46, tuftBase[2]],
                [tuftMid[0], tuftMid[1] + L.headH * 0.46, tuftMid[2]],
                [tuftTip[0], tuftTip[1] + L.headH * 0.46, tuftTip[2]]
            ],
            [0.032 * S, 0.024 * S, 0.006 * S],
            8, 6, { profile: 'blade_lock', widthHint: [0, 1, 0] }
        );
        trunk.headPivot.add(makeMesh(`cheek_fur_tuft_${sgn > 0 ? 'l' : 'r'}`, tuftGeo, matCream));
        tuftGeo.dispose();
    }

    buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matCream, nose: matHair, lip: matLeather },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'cat_omega', accentColor: gemHex }
    );

    const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matMetal, hasTail: true });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 52, 54, -0.016 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [
            earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]
        ], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-24, 18], z: side === 'l' ? [-15, 32] : [-32, 15] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [-0.14, sgn * 0.24, -sgn * 0.34] });
        const earOuterGeo = makeTaperedTube(
            [[0, -0.015 * S, 0], [0, 0.075 * S, 0.006 * S], [0, 0.165 * S, -0.004 * S], [0, 0.225 * S, -0.014 * S]],
            [0.056 * S, 0.052 * S, 0.028 * S, 0.005 * S],
            10, 8, { profile: 'd_trim', aspect: 0.62, normalHint: [0, 0, 1] }
        );
        earOffset.add(markNamedPart(makeMesh(`fox_ear_outer_${side}`, earOuterGeo, matFur)));
        earOuterGeo.dispose();

        const earInnerGeo = makeTaperedTube(
            [[0, 0.010 * S, 0.012 * S], [0, 0.078 * S, 0.018 * S], [0, 0.145 * S, 0.010 * S]],
            [0.032 * S, 0.026 * S, 0.006 * S],
            8, 6, { profile: 'd_trim', aspect: 0.42, normalHint: [0, 0, 1] }
        );
        earOffset.add(makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matCream));
        earInnerGeo.dispose();

        if (side === 'l') {
            const earCuffGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 16);
            const earCuff = makeMesh('ear_cuff_l', earCuffGeo, matMetal);
            earCuff.position.set(0.024 * S, 0.095 * S, 0.004 * S);
            earCuff.rotation.set(Math.PI * 0.5, 0.2, 0.3);
            earOffset.add(earCuff);
            earCuffGeo.dispose();
        }
    }

    if (headgearStyle !== 'none') {
        const bandPts = [];
        for (let i = 0; i <= 14; i++) {
            const az = -170 + (i / 14) * 340;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.008 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.016 * S, 20, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('warrior_headband', bandGeo, matArmor)));
        bandGeo.dispose();

        const browCenter = evalVinylHeadPoint(L.headH, 0, 27, 0.016 * S);
        const browPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
        const browPlate = markNamedPart(makeMesh('headband_crest_plate', browPlateGeo, matMetal));
        browPlate.position.set(browCenter[0], browCenter[1] + L.headH * 0.46, browCenter[2]);
        browPlate.rotation.x = -0.22;
        trunk.headPivot.add(browPlate);
        browPlateGeo.dispose();

        const browGemGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 1.2, scaleZ: 0.6 });
        const browGem = makeMesh('headband_crest_gem', browGemGeo, matGem, false);
        browGem.position.set(browCenter[0], browCenter[1] + L.headH * 0.46, browCenter[2] + 0.012 * S);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        if (headgearStyle === 'combat_crest') {
            for (const sgn of [-1, 1]) {
                const hornGeo = makeTaperedTube(
                    [
                        [sgn * 0.022 * S, browCenter[1] + L.headH * 0.46 + 0.008 * S, browCenter[2] + 0.004 * S],
                        [sgn * 0.095 * S, browCenter[1] + L.headH * 0.46 + 0.068 * S, browCenter[2] + 0.016 * S],
                        [sgn * 0.145 * S, browCenter[1] + L.headH * 0.46 + 0.145 * S, browCenter[2] - 0.006 * S]
                    ],
                    [0.018 * S, 0.014 * S, 0.003 * S],
                    10, 6, { profile: 'blade_lock', widthHint: [0, 0, 1] }
                );
                trunk.headPivot.add(markNamedPart(makeMesh(`shogun_crest_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matMetal)));
                hornGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const wristTrimGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.72, yEndFrac: 0.94, clearance: 0.018 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_band_${side}`, wristTrimGeo, matMetal));
        wristTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pOffset = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, { rot: [0, 0, -sgn * 0.36] });
            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.022 * S, 2.4 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.145 * S), { oval: 0.55 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_main_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, 0);
            pMesh.position.set(sgn * (pW * 0.36), 0.022 * S, 0);
            pOffset.add(pMesh);
            pGeo.dispose();

            const pLowerGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.92, 0.125 * S, 0.018 * S, 2.2 / Math.max(0.05, pW), 1.1 / Math.max(0.05, 0.125 * S), { oval: 0.45 }), 0.10);
            const pLower = makeMesh(`pauldron_lame_${side}`, pLowerGeo, matMetal);
            pLower.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.18);
            pLower.position.set(sgn * (pW * 0.54), -0.028 * S, 0);
            pOffset.add(pLower);
            pLowerGeo.dispose();

            if (pauldronsTier >= 3) {
                const pCrestGeo = makeRoundedBox(0.024 * S, 0.048 * S, 0.13 * S, 0.008 * S, 2, 2.4);
                const pCrest = makeMesh(`pauldron_crest_${side}`, pCrestGeo, matMetal);
                pCrest.position.set(sgn * (pW * 0.28), 0.054 * S, 0);
                pOffset.add(pCrest);
                pCrestGeo.dispose();

                const pGemGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, scaleX: 0.8, scaleY: 1.0, scaleZ: 1.0 });
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.48), 0.022 * S, 0.055 * S);
                pOffset.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.084 * S, 0.018 * S, 2.2 / S, 1.8 / S, { oval: 0.72 }), 0.10);
        const kneeMesh = makeMesh(`kneepad_${side}`, kneeGeo, matArmor);
        kneeMesh.position.set(0, -0.028 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const greaveGeo = makeConformedLimbCuff(leg, {
            yStartFrac: 0.18, yEndFrac: 0.78, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_greave_${side}`, greaveGeo, matMetal));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.68), -(L.torsoD * 0.54)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.025 * S, 0.01 * S], [0.25, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-L.torsoW * 0.24, trunk.toUpperTorsoY(L.torsoH * 0.74), -(L.torsoD * 0.54)], [0, Math.PI, -0.35], {
        accepts: ['ammo_quiver']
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}