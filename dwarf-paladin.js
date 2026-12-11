// Asset: dwarf_paladin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Stocky vinyl-chibi dwarven paladin with braided beard, conformal armor, helmet variants, and skinned cape.

export const meta = {
    id: 'dwarf_paladin',
    name: 'Dwarf Paladin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'paladin', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_citadel', options: ['golden_citadel', 'ironforge_slate', 'crimson_oath'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.08, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_helm', options: ['open_helm', 'winged_helm', 'bare_braids'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Citadel', values: { colorway: 'golden_citadel', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'open_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forge Initiate', values: { colorway: 'ironforge_slate', accentColor: '', buildWidth: 1.10, pauldronsTier: 1, headgearStyle: 'bare_braids', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Thane', values: { colorway: 'golden_citadel', accentColor: '#FF9E2C', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'winged_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Runelight Vigil', values: { colorway: 'ironforge_slate', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'open_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Oath', values: { colorway: 'crimson_oath', accentColor: '#FFD54F', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'winged_helm', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dwarven_runehammer', 'paladin_tower_shield', 'dwarven_war_ram', 'forge_sanctuary_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeBonePivot, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_citadel', 'ironforge_slate', 'crimson_oath'], 'golden_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['open_helm', 'winged_helm', 'bare_braids'], 'open_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        golden_citadel: { armor: '#C2CCD6', trim: '#D8A54B', cloth: '#2B5EB8', leather: '#5A3A22', skin: '#F2C2A2', hair: '#B45326', sole: '#343A42', gem: '#38D6FF' },
        ironforge_slate: { armor: '#687382', trim: '#C89B4B', cloth: '#344763', leather: '#3F2D20', skin: '#ECC0A3', hair: '#8D939E', sole: '#2A2F36', gem: '#00E5FF' },
        crimson_oath: { armor: '#B8BFC8', trim: '#E0B24C', cloth: '#A62D3B', leather: '#4B2A1E', skin: '#F4C5A6', hair: '#4A2B1B', sole: '#30343B', gem: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.golden_citadel;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.62 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.202 * S * buildWidth,
        upperArmLen: 0.21 * S,
        lowerArmLen: 0.20 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.29 * S,
        lowerLegLen: 0.28 * S,
        soleH: 0.05 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matArmor = makeMat('mat_char_armor', 'primary_surface', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.35, microKind: 'metal' });
    const matTrim = makeMat('mat_char_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.40 });
    const matCloth = makeMat('mat_char_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matHair = makeMat('mat_char_hair', 'wood_natural', { color: pal.hair, roughness: 0.50, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_char_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.06 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_paladin_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.cloth;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.trim;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * h * 0.18);
            ctx.lineTo(cx + Math.cos(a - 0.14) * w * 0.34, cy + Math.sin(a - 0.14) * h * 0.34);
            ctx.lineTo(cx + Math.cos(a + 0.14) * w * 0.34, cy + Math.sin(a + 0.14) * h * 0.34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(cx - w * 0.16, cy - h * 0.07, w * 0.32, h * 0.10);
        ctx.fillRect(cx - w * 0.09, cy + h * 0.03, w * 0.18, h * 0.11);
        ctx.fillRect(cx - w * 0.14, cy + h * 0.13, w * 0.28, h * 0.05);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_citadel;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_armor) matByName.mat_char_armor.color.set(p.armor);
        if (matByName.mat_char_trim) matByName.mat_char_trim.color.set(p.trim);
        if (matByName.mat_char_cloth) matByName.mat_char_cloth.color.set(p.cloth);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_sole) matByName.mat_char_sole.color.set(p.sole);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.25);
            setNightEmissive(matByName.mat_char_gem, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.93, { clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_surcoat', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.022 * S });
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    // Belt buckle + paladin holy rune core_pivot
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.078 * S, 0.024 * S, 0.012 * S, 2, 2.4), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matTrim);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.torsoPivot, [bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const runeGemGeo = makeBeveledExtrude([[0, 0.024 * S], [0.018 * S, 0], [0, -0.024 * S], [-0.018 * S, 0]], 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    corePivot.add(markNamedPart(makeMesh('paladin_rune_core', runeGemGeo, matGem, false)));
    runeGemGeo.dispose();

    // Hero Asymmetry 1: Cross-chest oath bandolier + right-hip reliquary tome pouch
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.44, 0.10 * S, 0.02 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.028 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('oath_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.56, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.11 * S, 0.092 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('reliquary_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.03 * S, pouchPos[2]);
    pouchMesh.rotation.set(0.06, 0.15, -0.14);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.032 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('reliquary_pouch_clasp', pouchClaspGeo, matTrim);
    pouchClasp.position.set(pouchPos[0] - 0.032 * S, pouchPos[1] - 0.025 * S, pouchPos[2] + 0.01 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Front tabard with unobstructed circular paladin heraldic crest + side hip tassets
    const tabardGeo = makeRoundedBox(0.145 * S, 0.25 * S, 0.020 * S, 0.008 * S, 2, 2.3, 0.88);
    const tabardMesh = markNamedPart(makeMesh('front_tabard', tabardGeo, matCloth));
    tabardMesh.position.set(0, -0.075 * S, hipSlice.rz + 0.030 * S);
    tabardMesh.rotation.x = -0.09;
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardHemGeo = makeRoundedBox(0.148 * S, 0.028 * S, 0.026 * S, 0.006 * S, 2, 2.4);
    const tabardHem = makeMesh('front_tabard_hem', tabardHemGeo, matTrim);
    tabardHem.position.set(0, -0.19 * S, hipSlice.rz + 0.042 * S);
    tabardHem.rotation.x = -0.09;
    trunk.hipsPivot.add(tabardHem);
    tabardHemGeo.dispose();

    const tabardMedallionGeo = makeLatheProfile([[0, -0.007 * S], [0.052 * S, -0.007 * S], [0.056 * S, 0], [0.050 * S, 0.007 * S], [0, 0.007 * S]], 16);
    const tabardMedallion = makeMesh('tabard_crest_disc', tabardMedallionGeo, matTrim);
    tabardMedallion.rotation.x = Math.PI * 0.5 - 0.09;
    tabardMedallion.position.set(0, -0.078 * S, hipSlice.rz + 0.044 * S);
    trunk.hipsPivot.add(tabardMedallion);
    tabardMedallionGeo.dispose();

    mountSurfaceDecal('decal_tabard_crest', tabardMedallion, matCrestDecal, [0.092 * S, 0.092 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.165 * S, 0.018 * S, 2.2 / (0.115 * S), 0.8 / (0.165 * S), { oval: 0.4 }), 0.10);
        const tassetMesh = makeMesh(`hip_tasset_${side}`, tassetGeo, matArmor);
        tassetMesh.position.set(sgn * (hipSlice.rx + 0.036 * S), -0.04 * S, 0.025 * S);
        tassetMesh.rotation.set(0.06, sgn * Math.PI * 0.46, sgn * 0.14);
        trunk.hipsPivot.add(tassetMesh);
        tassetGeo.dispose();
    }

    // Backplate housing & dwarven sun-forge relief (always visible in back_34, especially when no cape)
    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.66, 0.004 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * buildWidth, 0.21 * S, 0.042 * S, 0.014 * S, 2, 2.4, 1.08), 0.12);
    const backPlate = markNamedPart(makeMesh('dwarven_backplate', backPlateGeo, matArmor));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.012 * S));
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const backEmblemGeo = makeBeveledExtrude([[0, 0.065 * S], [0.055 * S, 0], [0, -0.065 * S], [-0.055 * S, 0]], 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const backEmblem = makeMesh('backplate_emblem', backEmblemGeo, matTrim);
    backEmblem.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.036 * S));
    trunk.upperTorsoHost.add(backEmblem);
    backEmblemGeo.dispose();

    // Neck column + sculpted paladin armored gorget
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.066 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.125 * S, 0.018 * S], [0.095 * S, 0.052 * S], [0.074 * S, 0.058 * S], [0, 0.058 * S]
    ], 16, [1.08, 1.0, 0.96]);
    const gorgetMesh = makeMesh('paladin_gorget', gorgetGeo, matTrim);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    // Head, eyes, brows, mighty dwarven beard & skinned braid
    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22 });

        // Thick dwarven eyebrows
        const pIn = evalVinylHeadPoint(L.headH, sgn * 10, 8, 0.008 * S);
        const pMid = evalVinylHeadPoint(L.headH, sgn * 23, 12, 0.010 * S);
        const pOut = evalVinylHeadPoint(L.headH, sgn * 36, 9, 0.006 * S);
        const browGeo = makeTaperedTube([
            [pIn[0], pIn[1] + headCenterY, pIn[2]],
            [pMid[0], pMid[1] + headCenterY, pMid[2]],
            [pOut[0], pOut[1] + headCenterY, pOut[2]]
        ], [0.013 * S, 0.016 * S, 0.010 * S], 8, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh(`dwarf_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair));
        browGeo.dispose();
    }

    // Sculpted jaw beard + twin sweeping mustaches
    const beardGeo = makeRoundedBox(0.26 * S, 0.17 * S, 0.15 * S, 0.055 * S, 3, 2.3, 1.18);
    const beardMain = markNamedPart(makeMesh('dwarf_beard_main', beardGeo, matHair));
    beardMain.position.set(0, headCenterY - 0.135 * S, 0.118 * S);
    beardMain.rotation.x = 0.14;
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    const mustacheMeshes = [];
    for (const sgn of [-1, 1]) {
        const mGeo = makeTaperedTube([
            [sgn * 0.006 * S, headCenterY - 0.068 * S, 0.205 * S],
            [sgn * 0.072 * S, headCenterY - 0.082 * S, 0.202 * S],
            [sgn * 0.138 * S, headCenterY - 0.118 * S, 0.168 * S],
            [sgn * 0.165 * S, headCenterY - 0.095 * S, 0.142 * S]
        ], [0.022 * S, 0.026 * S, 0.018 * S, 0.009 * S], 10, 8);
        const mMesh = makeMesh(`dwarf_mustache_${sgn > 0 ? 'l' : 'r'}`, mGeo, matHair);
        trunk.headPivot.add(mMesh);
        mustacheMeshes.push(mMesh);
        mGeo.dispose();
    }

    // Skinned central beard braid (braid_pivot -> braid_1..2_bone) with brass clasp rings
    const braidPivot = makeBonePivot('braid_pivot', trunk.headPivot, [0, headCenterY - 0.195 * S, 0.158 * S], {
        role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-18, 28], z: [-22, 22] }
    });
    const braidRig = makeSkinnedTube('dwarf_beard_braid', [
        [0, 0.02 * S, 0],
        [0, -0.065 * S, 0.016 * S],
        [0, -0.145 * S, 0.010 * S],
        [0, -0.215 * S, -0.004 * S]
    ], [0.048 * S, 0.044 * S, 0.036 * S, 0.018 * S], matHair, {
        boneCount: 2, bonePrefix: 'braid', parent: braidPivot, pinRoot: true, tubularSeg: 10, radialSeg: 10
    });
    for (const bBone of braidRig.bones) {
        registerJoint(bBone, { role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 25], z: [-20, 20] } });
    }
    const rRing = 0.046 * S;
    const ringGeo1 = makeLatheProfile([[0, -0.012 * S], [rRing, -0.012 * S], [rRing + 0.007 * S, 0], [rRing, 0.012 * S], [0, 0.012 * S]], 12);
    const braidRing1 = makeMesh('beard_clasp_upper', ringGeo1, matTrim);
    braidRing1.position.set(0, -0.065 * S, 0.014 * S);
    braidRig.bones[0].add(braidRing1);
    ringGeo1.dispose();

    const ringGeo2 = makeLatheProfile([[0, -0.011 * S], [rRing * 0.80, -0.011 * S], [rRing * 0.88, 0], [rRing * 0.80, 0.011 * S], [0, 0.011 * S]], 12);
    const braidRing2 = makeMesh('beard_clasp_lower', ringGeo2, matTrim);
    braidRing2.position.set(0, -0.045 * S, -0.002 * S);
    braidRig.bones[1].add(braidRing2);
    ringGeo2.dispose();

    // Hero Asymmetry 2: Single gold beard ring on left cheek braid tuft
    const sideBraidGeo = makeTaperedTube([
        [0.095 * S, headCenterY - 0.15 * S, 0.145 * S],
        [0.105 * S, headCenterY - 0.23 * S, 0.148 * S],
        [0.092 * S, headCenterY - 0.28 * S, 0.142 * S]
    ], [0.024 * S, 0.022 * S, 0.012 * S], 8, 8);
    trunk.headPivot.add(makeMesh('side_beard_braid_l', sideBraidGeo, matHair));
    sideBraidGeo.dispose();

    const sideRingGeo = new THREE.TorusGeometry(0.023 * S, 0.006 * S, 8, 12);
    const sideRing = makeMesh('side_beard_ring_l', sideRingGeo, matTrim);
    sideRing.position.set(0.102 * S, headCenterY - 0.235 * S, 0.147 * S);
    sideRing.rotation.x = Math.PI * 0.5;
    trunk.headPivot.add(sideRing);
    sideRingGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'broad_veteran',
        mouthStyle: 'stoic_line',
        extraFeatureMeshes: [
            { mesh: beardMain, partRole: 'beard' },
            { mesh: mustacheMeshes[0], partRole: 'beard' },
            { mesh: mustacheMeshes[1], partRole: 'beard' }
        ]
    });

    // Hair + Headgear variants ('open_helm' | 'winged_helm' | 'bare_braids')
    if (headgearStyle === 'bare_braids') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: false });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const circletGeo = new THREE.TorusGeometry(L.headRx * 1.04, 0.016 * S, 8, 20);
        const circlet = markNamedPart(makeMesh('paladin_circlet', circletGeo, matTrim));
        circlet.position.set(0, headCenterY + L.headH * 0.17, 0.004 * S);
        circlet.rotation.x = Math.PI * 0.5 - 0.08;
        trunk.headPivot.add(circlet);
        circletGeo.dispose();

        const circletGemGeo = makeBeveledExtrude([[0, 0.024 * S], [0.018 * S, 0], [0, -0.024 * S], [-0.018 * S, 0]], 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
        const circletGem = makeMesh('circlet_gem', circletGemGeo, matGem, false);
        circletGem.position.set(0, headCenterY + L.headH * 0.18, L.headRz * 1.09);
        trunk.headPivot.add(circletGem);
        circletGemGeo.dispose();
    } else {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'open_face',
            expand: 1.07,
            crownExpand: 1.09,
            sideExpand: 1.06,
            backExpand: 1.07,
            wallThick: 0.016 * S,
            faceOpenHalfWDeg: 52,
            faceTopElevDeg: 22,
            faceBotElevDeg: -42,
            crownRidge: 0.020 * S,
            browPeak: 0.016 * S,
            browOverhang: 0.014 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('paladin_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Brass brow band + nasal guard + sagittal crown crest
        const pBrowL = evalVinylHeadPoint(L.headH, 52, 23, 0.026 * S);
        const pBrowC = evalVinylHeadPoint(L.headH, 0, 26, 0.032 * S);
        const pBrowR = evalVinylHeadPoint(L.headH, -52, 23, 0.026 * S);
        const browBandGeo = makeTaperedTube([
            [pBrowL[0], pBrowL[1] + headCenterY, pBrowL[2]],
            [pBrowC[0], pBrowC[1] + headCenterY, pBrowC[2]],
            [pBrowR[0], pBrowR[1] + headCenterY, pBrowR[2]]
        ], [0.013 * S, 0.018 * S, 0.013 * S], 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh('helm_brow_trim', browBandGeo, matTrim));
        browBandGeo.dispose();

        const nasalGeo = makeRoundedBox(0.028 * S, 0.072 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        const nasalMesh = makeMesh('helm_nasal_guard', nasalGeo, matTrim);
        nasalMesh.position.set(0, headCenterY + pBrowC[1] - 0.038 * S, pBrowC[2] + 0.006 * S);
        trunk.headPivot.add(nasalMesh);
        nasalGeo.dispose();

        const pCrestF = evalVinylHeadPoint(L.headH, 0, 52, 0.034 * S);
        const pCrestT = evalVinylHeadPoint(L.headH, 0, 88, 0.044 * S);
        const pCrestB = evalVinylHeadPoint(L.headH, 180, 52, 0.030 * S);
        const crestGeo = makeTaperedTube([
            [pCrestF[0], pCrestF[1] + headCenterY, pCrestF[2]],
            [pCrestT[0], pCrestT[1] + headCenterY, pCrestT[2]],
            [pCrestB[0], pCrestB[1] + headCenterY, pCrestB[2]]
        ], [0.016 * S, 0.024 * S, 0.014 * S], 12, 8, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        trunk.headPivot.add(makeMesh('helm_crown_crest', crestGeo, matTrim));
        crestGeo.dispose();

        const helmGemGeo = makeBeveledExtrude([[0, 0.022 * S], [0.015 * S, 0], [0, -0.022 * S], [-0.015 * S, 0]], 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
        const helmGem = makeMesh('helm_brow_gem', helmGemGeo, matGem, false);
        helmGem.position.set(0, headCenterY + pBrowC[1] + 0.004 * S, pBrowC[2] + 0.012 * S);
        trunk.headPivot.add(helmGem);
        helmGemGeo.dispose();

        if (headgearStyle === 'winged_helm') {
            const wingPts = [
                [0, 0], [0.035 * S, 0.025 * S], [0.065 * S, 0.095 * S],
                [0.052 * S, 0.165 * S], [0.012 * S, 0.135 * S], [-0.018 * S, 0.078 * S], [-0.022 * S, 0.012 * S]
            ];
            for (const sgn of [-1, 1]) {
                const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.014 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 }), 0.14);
                const wingMesh = markNamedPart(makeMesh(`helm_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matTrim));
                wingMesh.position.set(sgn * (L.headRx * 1.07), headCenterY + L.headH * 0.12, 0.018 * S);
                wingMesh.rotation.set(-0.22, sgn * 0.28, -sgn * 0.26);
                trunk.headPivot.add(wingMesh);
                wingGeo.dispose();
            }
        }
    }

    // Skinned Arms, Heavy Gauntlets, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, {
            ...arm.jointSpecs.upper,
            limitsDeg: { x: [-95, 45], y: [-55, 55], z: side === 'l' ? [-15, 78] : [-78, 15] }
        });
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const gauntletGeo = makeConformedLimbCuff(arm, { segment: 'lower', clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, gauntletGeo, matArmor)));
        gauntletGeo.dispose();

        const elbowGeo = makeRoundedBox(0.068 * S, 0.064 * S, 0.058 * S, 0.018 * S, 2, 2.4);
        const elbowMesh = makeMesh(`elbow_cop_${side}`, elbowGeo, matTrim);
        elbowMesh.position.set(sgn * 0.012 * S, 0.008 * S, -0.022 * S);
        arm.lowerAttachFrame.add(elbowMesh);
        elbowGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matArmor, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.115 * S, 0.018 * S, 2.6 / (0.11 * S), 1.4 / (0.115 * S), { oval: 0.72 }), 0.12);
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matLeather);
            capMesh.position.set(sgn * 0.026 * S, 0.012 * S, 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.45);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.145 * S * (0.88 + pauldronsTier * 0.10);
            const pH = 0.155 * S * (0.88 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / pW, 1.3 / pH, { oval: 0.68 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeRoundedBox(0.024 * S, 0.024 * S, pH * 0.88, 0.008 * S, 2, 2.4);
            const rimMesh = makeMesh(`pauldron_trim_${side}`, rimGeo, matTrim);
            rimMesh.position.set(sgn * (pW * 0.58), -0.022 * S, 0);
            rimMesh.rotation.z = -sgn * 0.42;
            pPivot.add(rimMesh);
            rimGeo.dispose();

            const rRivet = 0.011 * S;
            for (const rz of [-0.036 * S, 0, 0.036 * S]) {
                const rivet = makeMesh(`pauldron_rivet_${side}_${rz >= 0 ? 'f' : 'b'}`, new THREE.SphereGeometry(rRivet, 8, 6), matTrim);
                rivet.position.set(sgn * (pW * 0.46), 0.018 * S, rz);
                pPivot.add(rivet);
            }

            if (pauldronsTier >= 3) {
                const finPts = [[0, 0], [0.055 * S, 0.018 * S], [0.038 * S, 0.095 * S], [0, 0.068 * S]];
                const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
                const finMesh = makeMesh(`pauldron_crest_${side}`, finGeo, matTrim);
                finMesh.position.set(sgn * (pW * 0.16), 0.042 * S, 0);
                if (sgn < 0) finMesh.rotation.y = Math.PI;
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    // Skinned Legs, Greaves, Knee Poleyns & Iron-Shod Dwarven Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.074 * S, rJoint: 0.062 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-26, 26], y: [-18, 18], z: side === 'l' ? [-8, 22] : [-22, 8] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`greave_${side}`, greaveGeo, matArmor));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.084 * S, 0.048 * S, 0.018 * S, 2, 2.4), 0.12);
        const kneeMesh = markNamedPart(makeMesh(`knee_guard_${side}`, kneeGeo, matTrim));
        kneeMesh.position.set(0, -0.012 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matSole, hardware: matTrim }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // Paladin Skinned Cape (enabled for Tier 2+ heavy armor)
    if (pauldronsTier >= 2 && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.62 * S, flareZ: -0.10 * S, claspMat: matTrim, shoulderStrap: true
        });
    }

    // Standard + Paladin Autonomous Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.045 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [hipSlice.rx + 0.055 * S, 0.02 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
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