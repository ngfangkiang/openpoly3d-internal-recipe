// Asset: goblin_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'goblin_knight',
    name: 'Goblin Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_visor'],
    sceneTags: ['character', 'goblin', 'knight', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_bog', options: ['iron_bog', 'crimson_raider', 'gilded_scrap'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'pot_helm', options: ['pot_helm', 'horned_visor', 'bare_ears'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Bog Knight', values: { colorway: 'iron_bog', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'pot_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Goblin Squire', values: { colorway: 'iron_bog', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'bare_ears', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Gilded Warlord', values: { colorway: 'gilded_scrap', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'horned_visor', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Raider', values: { colorway: 'crimson_raider', accentColor: '#FF9E2C', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'horned_visor', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare-Headed Champion', values: { colorway: 'crimson_raider', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'bare_ears', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['goblin_cleaver_sword', 'scrap_kite_shield', 'goblin_war_banner', 'bog_watch_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_bog', 'crimson_raider', 'gilded_scrap'], 'iron_bog');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['pot_helm', 'horned_visor', 'bare_ears'], 'pot_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.82, 1.22, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        iron_bog: { skin: '#6B9B4E', armor: '#5A6470', ironDark: '#3A414A', tunic: '#8C3B3B', leather: '#5A3A22', brass: '#D4A24C', hair: '#2A2E35', horn: '#E2D4B7', gem: '#FF9E2C' },
        crimson_raider: { skin: '#5E8F47', armor: '#3A414A', ironDark: '#262B32', tunic: '#C93B4B', leather: '#462C1A', brass: '#D4A24C', hair: '#232732', horn: '#DDD0B4', gem: '#FF3B6B' },
        gilded_scrap: { skin: '#7AA856', armor: '#7E8A96', ironDark: '#3E4652', tunic: '#2F6FD6', leather: '#5E3D24', brass: '#E6B84C', hair: '#3B2820', horn: '#EFE4CE', gem: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.iron_bog;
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
    const matLip = makeMat('mat_goblin_lip', 'organic_skin', { color: '#4E7539', roughness: 0.48, metalness: 0.02 });
    const matOral = makeMat('mat_goblin_oral', 'organic_skin', { color: '#5A2A2E', roughness: 0.52, metalness: 0.0 });
    const matTeeth = makeMat('mat_goblin_teeth', 'secondary_trim', { color: '#FFF6E5', roughness: 0.30, metalness: 0.04 });
    const matTongue = makeMat('mat_goblin_tongue', 'organic_skin', { color: '#C86464', roughness: 0.46, metalness: 0.0 });
    const matBlush = makeMat('mat_goblin_blush', 'organic_skin', { color: '#8FB562', roughness: 0.46, metalness: 0.02 });
    const matArmor = makeMat('mat_goblin_armor', 'primary_surface', { color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.25, weathering: 'subtle' });
    const matIronDark = makeMat('mat_goblin_iron_dark', 'metal_hardware', { color: pal.ironDark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_goblin_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matTunic = makeMat('mat_goblin_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_goblin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matHair = makeMat('mat_goblin_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matHorn = makeMat('mat_goblin_horn', 'secondary_trim', { color: pal.horn, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone' });
    const matGem = makeMat('mat_goblin_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('decal_goblin_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fillStyle = pal.ironDark;
        ctx.fill();
        ctx.lineWidth = w * 0.055;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.62);
        ctx.lineTo(cx + rOuter * 0.48, cy - rOuter * 0.28);
        ctx.lineTo(cx + rOuter * 0.36, cy + rOuter * 0.42);
        ctx.lineTo(cx, cy + rOuter * 0.66);
        ctx.lineTo(cx - rOuter * 0.36, cy + rOuter * 0.42);
        ctx.lineTo(cx - rOuter * 0.48, cy - rOuter * 0.28);
        ctx.closePath();
        ctx.fillStyle = pal.tunic;
        ctx.fill();
        ctx.lineWidth = w * 0.03;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();

        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(cx - rOuter * 0.24, cy - rOuter * 0.10);
        ctx.lineTo(cx - rOuter * 0.06, cy - rOuter * 0.02);
        ctx.lineTo(cx - rOuter * 0.18, cy + rOuter * 0.10);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx + rOuter * 0.24, cy - rOuter * 0.10);
        ctx.lineTo(cx + rOuter * 0.06, cy - rOuter * 0.02);
        ctx.lineTo(cx + rOuter * 0.18, cy + rOuter * 0.10);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx - rOuter * 0.20, cy + rOuter * 0.32);
        ctx.lineTo(cx - rOuter * 0.10, cy + rOuter * 0.12);
        ctx.lineTo(cx - rOuter * 0.03, cy + rOuter * 0.30);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx + rOuter * 0.20, cy + rOuter * 0.32);
        ctx.lineTo(cx + rOuter * 0.10, cy + rOuter * 0.12);
        ctx.lineTo(cx + rOuter * 0.03, cy + rOuter * 0.30);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_bog;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_goblin_armor) matByName.mat_goblin_armor.color.set(p.armor);
        if (matByName.mat_goblin_iron_dark) matByName.mat_goblin_iron_dark.color.set(p.ironDark);
        if (matByName.mat_goblin_tunic) matByName.mat_goblin_tunic.color.set(p.tunic);
        if (matByName.mat_goblin_leather) matByName.mat_goblin_leather.color.set(p.leather);
        if (matByName.mat_goblin_brass) matByName.mat_goblin_brass.color.set(p.brass);
        if (matByName.mat_goblin_hair) matByName.mat_goblin_hair.color.set(p.hair);
        if (matByName.mat_goblin_horn) matByName.mat_goblin_horn.color.set(p.horn);
        if (matByName.mat_goblin_gem) {
            matByName.mat_goblin_gem.color.set(g);
            setDayEmissive(matByName.mat_goblin_gem, g, 0.25);
            setNightEmissive(matByName.mat_goblin_gem, g, 1.4);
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

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.020 * S }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    mountSurfaceDecal('chest_emblem', cuirassMesh, matCrest, [0.115 * S, 0.115 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, 0.01 * S], conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const chestTrimGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.50, { isTrimBand: true, thickness: 0.012 * S });
    const chestTrim = markNamedPart(makeMesh('cuirass_lower_trim', chestTrimGeo, matBrass));
    chestTrim.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestTrim);
    chestTrimGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.072 * S, 0.060 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.016 * S, 0.008 * S, 2, 2.6);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.38, 0.11 * S, 0.03 * S],
        { mode: 'cross_chest', clearance: 0.032 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    const bandolierMesh = markNamedPart(makeMesh('asymmetric_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.44, 0.022 * S);
    const hipPouchGeo = makeRoundedBox(0.076 * S, 0.095 * S, 0.056 * S, 0.018 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_r', hipPouchGeo, matLeather));
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1], hipPouchPos[2]);
    hipPouch.rotation.set(0, -0.35, -0.10);
    trunk.torsoPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(hipPouchPos[0] - 0.012 * S, hipPouchPos[1] + 0.012 * S, hipPouchPos[2] + 0.026 * S);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const tassetPos = torsoSpec.evalOuterSurfaceAt(0.04 * S, Math.PI * 0.46, 0.012 * S);
    const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.14 * S, 0.018 * S, 2.2 / Math.max(0.05, 0.11 * S), 0.6 / Math.max(0.05, 0.14 * S), { oval: 0.45 }), 0.12);
    const tassetL = markNamedPart(makeMesh('hip_tasset_l', tassetGeo, matArmor));
    tassetL.position.set(tassetPos[0] + 0.010 * S, tassetPos[1] - 0.03 * S, tassetPos[2]);
    tassetL.rotation.set(0, Math.PI * 0.5, 0.18);
    trunk.hipsPivot.add(tassetL);
    tassetGeo.dispose();

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.68, 0.006 * S);
    const backPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.21 * S, 0.085 * S, 0.024 * S, 2, 2.3), 0.10);
    const backPack = markNamedPart(makeMesh('dorsal_scrap_pack', backPackGeo, matIronDark));
    backPack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.032 * S));
    trunk.upperTorsoHost.add(backPack);
    backPackGeo.dispose();

    const bedrollGeo = makeLatheProfile([
        [0, -0.11 * S], [0.044 * S, -0.105 * S], [0.048 * S, -0.06 * S],
        [0.046 * S, 0], [0.048 * S, 0.06 * S], [0.044 * S, 0.105 * S], [0, 0.11 * S]
    ], 14);
    const bedroll = markNamedPart(makeMesh('dorsal_bedroll', bedrollGeo, matTunic));
    bedroll.rotation.set(0, 0, Math.PI * 0.5);
    bedroll.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.80), -(backSlice.rz + 0.046 * S));
    trunk.upperTorsoHost.add(bedroll);
    bedrollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strapBandGeo = makeLatheProfile([
            [0, -0.012 * S], [0.053 * S, -0.012 * S], [0.053 * S, 0.012 * S], [0, 0.012 * S]
        ], 12);
        const strapBand = makeMesh(`bedroll_strap_${sgn > 0 ? 'l' : 'r'}`, strapBandGeo, matLeather, false);
        strapBand.rotation.set(0, 0, Math.PI * 0.5);
        strapBand.position.set(sgn * 0.062 * S, trunk.toUpperTorsoY(L.torsoH * 0.80), -(backSlice.rz + 0.046 * S));
        trunk.upperTorsoHost.add(strapBand);
        strapBandGeo.dispose();
    }

    const coattailGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.25 * S, 0.014 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.18,
        curveZ: -0.05 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('back_coattail', coattailGeo, matTunic, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: trunk.hipsPivot
    });
    coattailRig.group.position.set(0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S));
    coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();
    for (let i = 0; i < coattailRig.bones.length; i++) {
        registerJoint(coattailRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 35], z: [-15, 15] }
        });
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.022 * S],
        [0.088 * S, 0.052 * S], [0.072 * S, 0.058 * S], [0, 0.058 * S]
    ], 16);
    const gorgetMesh = markNamedPart(makeMesh('neck_gorget', gorgetGeo, matArmor));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.044 * S, 0.020 * S, 0.010 * S, 0.005 * S, 2, 2.5);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin, lip: matLip, nose: matSkin, oralCavity: matOral, teeth: matTeeth, tongue: matTongue },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw' }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.018 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-22, 22], z: [-18, 18] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.085 * S, 0.022 * S, -0.025 * S],
            [sgn * 0.165 * S, 0.056 * S, -0.055 * S],
            [sgn * 0.225 * S, 0.088 * S, -0.078 * S]
        ], [0.036 * S, 0.028 * S, 0.018 * S, 0.006 * S], 10, 8, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] });
        earPivot.add(markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 14);
            const earRing = makeMesh('goblin_ear_ring_l', ringGeo, matBrass, false);
            earRing.position.set(sgn * 0.125 * S, 0.018 * S, -0.038 * S);
            earRing.rotation.set(0.2, 0.35, 0);
            earPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    if (headgearStyle === 'bare_ears') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circletPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.006 * S);
            circletPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.013 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.8 });
        trunk.headPivot.add(markNamedPart(makeMesh('knight_brow_circlet', circletGeo, matBrass)));
        circletGeo.dispose();
    } else if (headgearStyle === 'pot_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', crownExpand: 1.14, sideExpand: 1.12, backExpand: 1.13,
            wallThick: 0.022 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 22, faceBotElevDeg: -26,
            crownRidge: 0.022 * S, browOverhang: 0.028 * S, napeFlare: 0.024 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('goblin_pot_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const plumeBase = evalVinylHeadPoint(L.headH, 180, 86, 0.036 * S);
        const plumeGeo = makeTaperedTube([
            [0, plumeBase[1] + L.headH * 0.46 - 0.01 * S, 0.01 * S],
            [0, plumeBase[1] + L.headH * 0.46 + 0.075 * S, -0.05 * S],
            [0, plumeBase[1] + L.headH * 0.46 + 0.045 * S, -0.15 * S],
            [0, plumeBase[1] + L.headH * 0.46 - 0.055 * S, -0.22 * S]
        ], [0.024 * S, 0.038 * S, 0.030 * S, 0.010 * S], 12, 8, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('helm_plume_crest', plumeGeo, matTunic)));
        plumeGeo.dispose();

        const crestSocketGeo = makeRoundedBox(0.042 * S, 0.034 * S, 0.056 * S, 0.008 * S, 2, 2.4);
        const crestSocket = makeMesh('helm_crest_holder', crestSocketGeo, matBrass);
        crestSocket.position.set(0, plumeBase[1] + L.headH * 0.46 - 0.006 * S, 0.005 * S);
        trunk.headPivot.add(crestSocket);
        crestSocketGeo.dispose();

        const rRivet = 0.0085 * S;
        for (const az of [-36, -18, 0, 18, 36]) {
            const rp = evalVinylHeadPoint(L.headH, az, 28, 0.036 * S);
            const rGeo = new THREE.SphereGeometry(rRivet, 8, 6);
            const rMesh = makeMesh(`helm_rivet_${az + 40}`, rGeo, matBrass, false);
            rMesh.position.set(rp[0], rp[1] + L.headH * 0.46, rp[2]);
            trunk.headPivot.add(rMesh);
            rGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', crownExpand: 1.15, sideExpand: 1.13, backExpand: 1.14,
            wallThick: 0.024 * S, faceOpenHalfWDeg: 54, faceTopElevDeg: 26, faceBotElevDeg: -30,
            chinGuard: false, crownRidge: 0.026 * S, browPeak: 0.022 * S, napeFlare: 0.026 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('goblin_warlord_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivot = makeBonePivot('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + 0.04 * S, 0], {
            role: 'visor_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-55, 0] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.22, 0, 0] });
        const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: [0, 0.04 * S, 0]
        }), 0.12);
        visorOffset.add(markNamedPart(makeMesh('goblin_helm_visor', visorGeo, matBrass)));
        visorGeo.dispose();

        const hornLBase = evalVinylHeadPoint(L.headH, 58, 52, 0.020 * S);
        const hornLGeo = makeTaperedTube([
            [hornLBase[0], hornLBase[1] + L.headH * 0.46, hornLBase[2]],
            [hornLBase[0] + 0.065 * S, hornLBase[1] + L.headH * 0.46 + 0.048 * S, hornLBase[2] + 0.015 * S],
            [hornLBase[0] + 0.105 * S, hornLBase[1] + L.headH * 0.46 + 0.125 * S, hornLBase[2] + 0.042 * S],
            [hornLBase[0] + 0.088 * S, hornLBase[1] + L.headH * 0.46 + 0.195 * S, hornLBase[2] + 0.065 * S]
        ], [0.032 * S, 0.025 * S, 0.016 * S, 0.005 * S], 12, 8);
        trunk.headPivot.add(markNamedPart(makeMesh('helm_horn_l', hornLGeo, matHorn)));
        hornLGeo.dispose();

        const hornRBase = evalVinylHeadPoint(L.headH, -58, 52, 0.020 * S);
        const hornRGeo = makeTaperedTube([
            [hornRBase[0], hornRBase[1] + L.headH * 0.46, hornRBase[2]],
            [hornRBase[0] - 0.062 * S, hornRBase[1] + L.headH * 0.46 + 0.044 * S, hornRBase[2] + 0.015 * S],
            [hornRBase[0] - 0.088 * S, hornRBase[1] + L.headH * 0.46 + 0.095 * S, hornRBase[2] + 0.030 * S]
        ], [0.032 * S, 0.024 * S, 0.018 * S], 8, 8);
        trunk.headPivot.add(markNamedPart(makeMesh('helm_horn_r_broken', hornRGeo, matHorn)));
        hornRGeo.dispose();

        const hornBandGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 12);
        const hornBand = makeMesh('helm_horn_r_band', hornBandGeo, matBrass, false);
        hornBand.position.set(hornRBase[0] - 0.052 * S, hornRBase[1] + L.headH * 0.46 + 0.038 * S, hornRBase[2] + 0.012 * S);
        hornBand.rotation.set(0.35, -0.5, 0.85);
        trunk.headPivot.add(hornBand);
        hornBandGeo.dispose();
    }

    const armorLimitScale = pauldronsTier >= 2 ? Math.min(roleProfile.limitsScale, 0.80) : roleProfile.limitsScale;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.35, yEndFrac: 0.82, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`upper_arm_guard_${side}`, vambraceGeo, matLeather));
        vambraceGeo.dispose();

        const bracerGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.006 * S }), 0.12);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const elbowCopGeo = makeLatheProfile([[0, -0.014 * S], [0.036 * S, -0.012 * S], [0.032 * S, 0.012 * S], [0, 0.016 * S]], 12);
        const elbowCop = makeMesh(`elbow_cop_${side}`, elbowCopGeo, matBrass, false);
        elbowCop.rotation.set(0, 0, -sgn * Math.PI * 0.5);
        elbowCop.position.set(sgn * 0.056 * S, -0.02 * S, -0.015 * S);
        arm.lowerAttachFrame.add(elbowCop);
        elbowCopGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeCurvedPatch(0.105 * S, 0.105 * S, 0.016 * S, 2.4 / Math.max(0.05, 0.105 * S), 1.4 / Math.max(0.05, 0.105 * S), { oval: 0.72 });
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matLeather);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.35);
            capMesh.position.set(sgn * 0.036 * S, 0.026 * S, 0);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.88 + pauldronsTier * 0.12);
            const pH = 0.145 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.70 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.85, 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_trim_${side}`, pRimGeo, matBrass, false);
            pRim.position.set(sgn * (pW * 0.48), -0.016 * S, 0);
            pRim.rotation.set(0, 0, -sgn * 0.42);
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const rSpike = 0.020 * S;
                const spikeGeo = makeLatheProfile([[0, 0], [rSpike, 0], [rSpike * 0.65, 0.040 * S], [0.003 * S, 0.082 * S], [0, 0.086 * S]], 10);
                const spikeMesh = makeMesh(`pauldron_spike_${side}`, spikeGeo, matIronDark);
                spikeMesh.position.set(sgn * (pW * 0.38), 0.044 * S, 0);
                spikeMesh.rotation.set(0, 0, -sgn * 0.52);
                pPivot.add(spikeMesh);
                spikeGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [Math.round(-36 * armorLimitScale), Math.round(36 * armorLimitScale)], z: [-20, 20] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.66, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S }), 0.12);
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`shin_greave_${side}`, greaveGeo, matArmor)));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.078 * S, 0.040 * S, 0.018 * S, 2, 2.5), 0.12);
        const kneeCop = makeMesh(`knee_cop_${side}`, kneeGeo, matBrass);
        kneeCop.position.set(0, -0.015 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeCop);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIronDark, hardware: matBrass, trim: matArmor
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.082 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-pelvisW * 0.54, 0.02 * S, 0.01 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['tool', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_goblin_knight_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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