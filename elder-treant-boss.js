// Asset: elder_treant_boss | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Ancient gnarled treant boss with recessed glowing heartwood core, bark armor, mossy asymmetry, and crown variants.
// Rig: biped_humanoid (hybrid skinned limbs + articulated pauldrons + rotating core_pivot + tusked jaw morphs).

export const meta = {
    id: 'elder_treant_boss',
    name: 'Elder Treant Boss',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_enemy', 'equippable_sockets', 'facial_morphs', 'glowing_core'],
    sceneTags: ['character', 'boss', 'treant', 'monster', 'forest', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_oak', options: ['ancient_oak', 'autumn_elder', 'blighted_marsh'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.36, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'branch_crown', options: ['branch_crown', 'mushroom_cap', 'bare_bark'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ancient Oak Elder', values: { colorway: 'ancient_oak', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'branch_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sapling Warden', values: { colorway: 'ancient_oak', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'bare_bark', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal World-Tree', values: { colorway: 'autumn_elder', accentColor: '#FF9E2C', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'branch_crown', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Blighted Night-Root', values: { colorway: 'blighted_marsh', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'mushroom_cap', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Autumn Mycelium', values: { colorway: 'autumn_elder', accentColor: '#FF9E2C', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'mushroom_cap', nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['ancient_root_maul', 'forest_spirit_lantern', 'mossy_runestone_altar', 'elven_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_oak', 'autumn_elder', 'blighted_marsh'], 'ancient_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.36, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['branch_crown', 'mushroom_cap', 'bare_bark'], 'branch_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ancient_oak: {
            bark: '#6E4726', innerWood: '#9C6B3F', moss: '#4D9A3E', stone: '#6B7580',
            metal: '#C99A48', fungi: '#D8B888', core: '#39E67B', darkRoot: '#4B301B'
        },
        autumn_elder: {
            bark: '#5A3924', innerWood: '#8E5B36', moss: '#C86232', stone: '#706A64',
            metal: '#D9A441', fungi: '#E6C596', core: '#FF9E2C', darkRoot: '#3E2516'
        },
        blighted_marsh: {
            bark: '#3E4348', innerWood: '#5B645E', moss: '#3B6B5C', stone: '#4D545E',
            metal: '#8A96A6', fungi: '#9BB8B0', core: '#00E5FF', darkRoot: '#282E34'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ancient_oak;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.46 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.27 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.47 * S,
        shoulderLocalY: 0.39 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.24 * S,
        lowerArmLen: 0.23 * S,
        hipSpreadX: 0.105 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.31 * S,
        soleH: 0.050 * S,
        rNeck: 0.062 * S,
        rEye: 0.068 * 0.42 * S,
        rCore: 0.044 * S
    });

    const matBark = makeMat('mat_treant_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark', aoBottom: 0.66
    });
    const matInnerWood = makeMat('mat_treant_heartwood', 'organic_skin', {
        color: pal.innerWood, roughness: 0.68, metalness: 0.02, microKind: 'wood', aoBottom: 0.72
    });
    const matDarkRoot = makeMat('mat_treant_dark_root', 'primary_surface', {
        color: pal.darkRoot, roughness: 0.82, metalness: 0.02, microKind: 'bark', aoBottom: 0.64
    });
    const matMoss = makeMat('mat_treant_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.88, metalness: 0.02, microKind: 'cloth', aoBottom: 0.74
    });
    const matStone = makeMat('mat_treant_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone', aoBottom: 0.70
    });
    const matMetal = makeMat('mat_treant_bronze', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25
    });
    const matFungi = makeMat('mat_treant_fungi', 'secondary_trim', {
        color: pal.fungi, roughness: 0.48, metalness: 0.02, microKind: 'cork', aoBottom: 0.76
    });
    const matCore = makeMat('mat_treant_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    const matRuneDecal = makeCanvasDecal('mat_treant_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#383E46';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.26);
        ctx.lineTo(cx, cy + h * 0.26);
        ctx.moveTo(cx - w * 0.18, cy - h * 0.08);
        ctx.lineTo(cx, cy - h * 0.22);
        ctx.lineTo(cx + w * 0.18, cy - h * 0.08);
        ctx.moveTo(cx - w * 0.16, cy + h * 0.10);
        ctx.lineTo(cx, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.16, cy + h * 0.10);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.1 : 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.1,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_oak;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_treant_bark) matByName.mat_treant_bark.color.set(p.bark);
        if (matByName.mat_treant_heartwood) matByName.mat_treant_heartwood.color.set(p.innerWood);
        if (matByName.mat_treant_dark_root) matByName.mat_treant_dark_root.color.set(p.darkRoot);
        if (matByName.mat_treant_moss) matByName.mat_treant_moss.color.set(p.moss);
        if (matByName.mat_treant_stone) matByName.mat_treant_stone.color.set(p.stone);
        if (matByName.mat_treant_bronze) matByName.mat_treant_bronze.color.set(p.metal);
        if (matByName.mat_treant_fungi) matByName.mat_treant_fungi.color.set(p.fungi);
        if (matByName.mat_treant_core) {
            matByName.mat_treant_core.color.set(g);
            setDayEmissive(matByName.mat_treant_core, g, 0.35);
            setNightEmissive(matByName.mat_treant_core, g, 1.45);
        }
        if (matByName.mat_treant_rune_decal) {
            setDayEmissive(matByName.mat_treant_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_treant_rune_decal, g, 1.1);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.14
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.082 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkRoot);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('treant_heartwood_torso', torsoSpec.makeTorsoGeo(), matInnerWood));
    trunk.torsoPivot.add(torsoMesh);

    const barkShellGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.96, {
        clearance: 0.014 * S, thickness: 0.022 * S, openFrontDeg: 46, lapelFlare: 0.018 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('treant_bark_cuirass', barkShellGeo, matBark)));
    barkShellGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('treant_root_girdle', beltGeo, matDarkRoot)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.076 * S, 0.028 * S, 0.014 * S, 2, 2.4), 0.12);
    const buckleMesh = makeMesh('treant_rune_buckle', buckleGeo, matStone);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeFaceted(makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleZ: 0.65, seed: 11 }));
    const buckleGem = makeMesh('treant_buckle_gem', buckleGemGeo, matCore, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    for (const [idx, zDir] of [1, -1].entries()) {
        const loinPts = [
            [0, 0.06 * S, zDir * (hipSlice.rz + 0.018 * S)],
            [0, -0.02 * S, zDir * (hipSlice.rz + 0.036 * S)],
            [0, -0.10 * S, zDir * (hipSlice.rz + 0.042 * S)]
        ];
        const loinGeo = makeTaperedTube(loinPts, [0.044 * S, 0.036 * S, 0.018 * S], 8, 6, {
            profile: 'strap', aspect: 0.42, normalHint: [0, 0, zDir]
        });
        trunk.hipsPivot.add(makeMesh(`root_tasset_${idx === 0 ? 'front' : 'back'}`, loinGeo, matBark));
        loinGeo.dispose();
    }

    const chestY = L.torsoH * 0.66;
    const chestFrontPos = torsoSpec.evalSurfaceAt(chestY, 0, 0.012 * S);
    const coreRingGeo = makeLatheProfile([
        [0.048 * S, -0.012 * S], [0.078 * S, -0.014 * S], [0.082 * S, 0.010 * S],
        [0.064 * S, 0.022 * S], [0.046 * S, 0.014 * S], [0.048 * S, -0.012 * S]
    ], 16);
    const coreRing = markNamedPart(makeMesh('treant_core_bezel', coreRingGeo, matStone));
    coreRing.rotation.x = Math.PI * 0.5;
    coreRing.position.set(0, trunk.toUpperTorsoY(chestY), chestFrontPos[2] + 0.004 * S);
    trunk.upperTorsoHost.add(coreRing);
    coreRingGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(chestY), chestFrontPos[2] + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rCore, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 0.86, scaleY: 1.15, scaleZ: 0.62, seed: 23 })), 0.14);
    corePivot.add(markNamedPart(makeMesh('treant_spirit_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    for (const [idx, rotZ] of [0.55, -0.55].entries()) {
        const cageGeo = makeRoundedBox(0.014 * S, L.rCore * 2.15, 0.014 * S, 0.004 * S, 2, 2.4);
        const cageBar = makeMesh(`core_cage_${idx}`, cageGeo, matMetal);
        cageBar.rotation.z = rotZ;
        cageBar.position.set(0, 0, 0.012 * S);
        corePivot.add(cageBar);
        cageGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 1.12, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.25, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.014 * S, strapWidth: 0.036 * S, strapThick: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('treant_vine_bandolier', bandolierGeo, matMoss)));
    bandolierGeo.dispose();

    for (const [idx, frac] of [0.28, 0.52, 0.74].entries()) {
        const yCharm = (0.12 + frac * (L.torsoH * 0.76 - 0.12));
        const angCharm = -0.95 + frac * 1.95;
        const cPos = torsoSpec.evalOuterSurfaceAt(yCharm, angCharm, 0.018 * S);
        const charmGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.5);
        const charm = makeMesh(`bandolier_charm_${idx}`, charmGeo, idx === 1 ? matMetal : matStone);
        charm.position.set(cPos[0], cPos[1], cPos[2]);
        charm.rotation.y = angCharm;
        trunk.torsoPivot.add(charm);
        charmGeo.dispose();
    }

    const shroomSpecs = [
        { y: L.torsoH * 0.72, ang: -1.35, rCap: 0.056 * S, tiltZ: -0.28 },
        { y: L.torsoH * 0.58, ang: -1.55, rCap: 0.042 * S, tiltZ: -0.34 },
        { y: L.torsoH * 0.46, ang: -1.22, rCap: 0.032 * S, tiltZ: -0.22 }
    ];
    for (const [idx, sh] of shroomSpecs.entries()) {
        const sPos = torsoSpec.evalOuterSurfaceAt(sh.y, sh.ang, -0.008 * S);
        const capGeo = makeLatheProfile([
            [0, -0.008 * S], [sh.rCap * 0.85, -0.006 * S], [sh.rCap, 0.004 * S],
            [sh.rCap * 0.68, 0.020 * S], [0, 0.024 * S]
        ], 14);
        const capMesh = makeMesh(`rib_shelf_shroom_${idx}`, capGeo, matFungi);
        capMesh.position.set(sPos[0], sPos[1], sPos[2]);
        capMesh.rotation.set(0.12, sh.ang, sh.tiltZ);
        trunk.torsoPivot.add(capMesh);
        capGeo.dispose();
    }

    const backY = L.torsoH * 0.62;
    const backPos = torsoSpec.evalOuterSurfaceAt(backY, Math.PI, 0.006 * S);
    const backPlaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.096 * S, 0.016 * S], [0.084 * S, 0.028 * S], [0, 0.030 * S]
    ], 16), 0.10);
    const backPlaque = markNamedPart(makeMesh('treant_dorsal_runestone', backPlaqueGeo, matStone));
    backPlaque.rotation.x = -Math.PI * 0.5;
    backPlaque.position.set(0, trunk.toUpperTorsoY(backY), backPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(backPlaque);
    backPlaqueGeo.dispose();

    mountSurfaceDecal('dorsal_rune_glyph', backPlaque, matRuneDecal, [0.135 * S, 0.135 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: backPlaque
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.82, Math.PI - sgn * 0.52, -0.016 * S);
        const dorsalBranchPts = [
            [bStart[0], trunk.toUpperTorsoY(bStart[1]), bStart[2]],
            [bStart[0] + sgn * 0.08 * S, trunk.toUpperTorsoY(bStart[1] + 0.11 * S), bStart[2] - 0.07 * S],
            [bStart[0] + sgn * 0.15 * S, trunk.toUpperTorsoY(bStart[1] + 0.22 * S), bStart[2] - 0.05 * S]
        ];
        const bGeo = makeTaperedTube(dorsalBranchPts, [0.036 * S, 0.024 * S, 0.012 * S], 10, 7);
        trunk.upperTorsoHost.add(makeMesh(`dorsal_bough_${side}`, bGeo, matBark));
        bGeo.dispose();

        const tuftGeo = makeSmoothBlob(0.068 * S, { wSeg: 12, hSeg: 10, amp: 0.22, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.05, seed: side === 'l' ? 31 : 37 });
        const tuft = makeMesh(`dorsal_canopy_${side}`, tuftGeo, matMoss);
        tuft.position.set(dorsalBranchPts[2][0], dorsalBranchPts[2][1] + 0.01 * S, dorsalBranchPts[2][2]);
        trunk.upperTorsoHost.add(tuft);
        tuftGeo.dispose();
    }

    const dorsalMossSpecs = [
        [0.09 * S, L.torsoH * 0.86, -L.torsoD * 0.44, 0.062 * S, 41],
        [-0.08 * S, L.torsoH * 0.82, -L.torsoD * 0.42, 0.056 * S, 43],
        [0.0, L.torsoH * 0.36, -L.torsoD * 0.48, 0.058 * S, 47]
    ];
    for (const [idx, [mx, my, mz, rM, sd]] of dorsalMossSpecs.entries()) {
        const mGeo = makeSmoothBlob(rM, { wSeg: 10, hSeg: 8, amp: 0.2, scaleX: 1.3, scaleY: 0.72, scaleZ: 0.78, seed: sd });
        const mMesh = makeMesh(`dorsal_moss_${idx}`, mGeo, matMoss);
        mMesh.position.set(mx, trunk.toUpperTorsoY(my), mz);
        trunk.upperTorsoHost.add(mMesh);
        mGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck * 0.94, L.rNeck * 1.12, 0.12 * S, 12), matInnerWood);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const neckCollarGeo = makeLatheProfile([
        [L.rNeck * 0.92, -0.024 * S], [L.rNeck * 1.55, -0.020 * S],
        [L.rNeck * 1.48, 0.022 * S], [L.rNeck * 0.94, 0.024 * S], [L.rNeck * 0.92, -0.024 * S]
    ], 14);
    const neckCollar = makeMesh('neck_moss_collar', neckCollarGeo, matMoss);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.008 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('treant_head', makeVinylHead(L.headH, 20), matInnerWood));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: coreHex, scleraColor: '#1F2622',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.bark
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const browA = evalVinylHeadPoint(L.headH, sgn * 8, 12, 0.012 * S);
        const browB = evalVinylHeadPoint(L.headH, sgn * 24, 15, 0.016 * S);
        const browC = evalVinylHeadPoint(L.headH, sgn * 38, 10, 0.010 * S);
        const browGeo = makeTaperedTube([browA, browB, browC], [0.018 * S, 0.022 * S, 0.012 * S], 8, 6);
        const browMesh = makeMesh(`treant_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matBark);
        browMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    const beardExtras = [];
    for (const [idx, az] of [-16, 0, 16].entries()) {
        const bTop = evalVinylHeadPoint(L.headH, az, -36, 0.006 * S);
        const bMid = [bTop[0] * 1.08, bTop[1] - 0.08 * S, bTop[2] + 0.022 * S];
        const bTip = [bTop[0] * 0.72, bTop[1] - (idx === 1 ? 0.17 : 0.13) * S, bTop[2] + 0.010 * S];
        const beardGeo = makeTaperedTube([bTop, bMid, bTip], [0.026 * S, 0.022 * S, 0.008 * S], 9, 6);
        const beardMesh = makeMesh(`treant_root_beard_${idx}`, beardGeo, idx === 1 ? matMoss : matBark);
        beardMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(beardMesh);
        beardGeo.dispose();
        beardExtras.push({ mesh: beardMesh, partRole: 'beard' });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matInnerWood, nose: matBark, lip: matBark, teeth: matFungi
    }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'broad_veteran' : roleProfile.noseStyle,
        mouthStyle: 'tusked_jaw',
        extraFeatureMeshes: beardExtras
    });

    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'branch_crown') {
        const circletGeo = makeLatheProfile([
            [L.headRx * 0.94, -0.024 * S], [L.headRx * 1.14, -0.016 * S],
            [L.headRx * 1.12, 0.026 * S], [L.headRx * 0.92, 0.024 * S], [L.headRx * 0.94, -0.024 * S]
        ], 18);
        const circlet = markNamedPart(makeMesh('treant_crown_band', circletGeo, matBark));
        circlet.position.set(0, headCenterY + L.headH * 0.28, 0);
        trunk.headPivot.add(circlet);
        circletGeo.dispose();

        const antlerSpecs = [
            { az: 52, el: 58, dx: 0.17 * S, dy: 0.24 * S, dz: -0.04 * S, r: 0.030 * S, sd: 51 },
            { az: -52, el: 58, dx: -0.17 * S, dy: 0.24 * S, dz: -0.04 * S, r: 0.030 * S, sd: 53 },
            { az: 118, el: 56, dx: 0.14 * S, dy: 0.20 * S, dz: -0.12 * S, r: 0.024 * S, sd: 57 },
            { az: -118, el: 56, dx: -0.14 * S, dy: 0.20 * S, dz: -0.12 * S, r: 0.024 * S, sd: 59 }
        ];
        for (const [idx, ant] of antlerSpecs.entries()) {
            const p0 = evalVinylHeadPoint(L.headH, ant.az, ant.el, -0.014 * S);
            const p1 = [p0[0] + ant.dx * 0.55, p0[1] + ant.dy * 0.52, p0[2] + ant.dz * 0.5];
            const p2 = [p0[0] + ant.dx, p0[1] + ant.dy, p0[2] + ant.dz];
            const aGeo = makeTaperedTube([p0, p1, p2], [ant.r, ant.r * 0.68, ant.r * 0.32], 10, 7);
            const aMesh = makeMesh(`crown_branch_${idx}`, aGeo, matBark);
            aMesh.position.set(0, headCenterY, 0);
            trunk.headPivot.add(aMesh);
            aGeo.dispose();

            const leafGeo = makeSmoothBlob(0.068 * S, { wSeg: 12, hSeg: 10, amp: 0.22, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.1, seed: ant.sd });
            const leaf = makeMesh(`crown_foliage_${idx}`, leafGeo, matMoss);
            leaf.position.set(p2[0], headCenterY + p2[1], p2[2]);
            trunk.headPivot.add(leaf);
            leafGeo.dispose();

            if (idx < 2) {
                const budGeo = makeFaceted(makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.1, seed: ant.sd + 5 }));
                const bud = makeMesh(`crown_spirit_bud_${idx}`, budGeo, matCore, false);
                bud.position.set(p1[0], headCenterY + p1[1] + 0.024 * S, p1[2] + 0.018 * S);
                trunk.headPivot.add(bud);
                budGeo.dispose();
            }
        }
    } else if (headgearStyle === 'mushroom_cap') {
        const rCap = L.headRx * 1.62;
        const capGeo = makeLatheProfile([
            [0, -0.010 * S], [rCap * 0.82, -0.018 * S], [rCap, 0.008 * S],
            [rCap * 0.88, 0.072 * S], [rCap * 0.54, 0.135 * S], [0, 0.162 * S]
        ], 20);
        const capMesh = markNamedPart(makeMesh('treant_mushroom_cap', capGeo, matMoss));
        capMesh.position.set(0, headCenterY + L.headH * 0.34, -0.01 * S);
        capMesh.rotation.set(-0.08, 0, 0.06);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const gillGeo = makeLatheProfile([
            [0, -0.020 * S], [rCap * 0.78, -0.020 * S], [rCap * 0.80, -0.008 * S], [0, -0.008 * S]
        ], 18);
        const gillMesh = makeMesh('treant_mushroom_gills', gillGeo, matFungi);
        gillMesh.position.copy(capMesh.position);
        gillMesh.rotation.copy(capMesh.rotation);
        trunk.headPivot.add(gillMesh);
        gillGeo.dispose();

        const spotOffsets = [
            [0.08 * S, 0.125 * S, 0.11 * S, 0.036 * S],
            [-0.12 * S, 0.112 * S, 0.08 * S, 0.032 * S],
            [0.14 * S, 0.095 * S, -0.09 * S, 0.034 * S],
            [-0.07 * S, 0.120 * S, -0.12 * S, 0.030 * S],
            [0.01 * S, 0.152 * S, 0.02 * S, 0.038 * S]
        ];
        for (const [idx, [sx, sy, sz, rSpot]] of spotOffsets.entries()) {
            const spotGeo = makeSmoothBlob(rSpot, { wSeg: 10, hSeg: 8, amp: 0.1, scaleY: 0.45, seed: 61 + idx });
            const spot = makeMesh(`mushroom_spot_${idx}`, spotGeo, idx === 4 ? matCore : matFungi, idx !== 4);
            spot.position.set(sx, sy, sz);
            capMesh.add(spot);
            spotGeo.dispose();
        }
    } else {
        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 56, 0.016 * S),
            evalVinylHeadPoint(L.headH, 0, 82, 0.036 * S),
            evalVinylHeadPoint(L.headH, 180, 62, 0.028 * S),
            evalVinylHeadPoint(L.headH, 180, 22, 0.014 * S)
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.026 * S, 0.038 * S, 0.034 * S, 0.018 * S], 10, 7, {
            profile: 'blade_lock', widthHint: [1, 0, 0]
        });
        const crestMesh = markNamedPart(makeMesh('treant_bark_crest', crestGeo, matBark));
        crestMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const crownMossGeo = makeSmoothBlob(0.064 * S, { wSeg: 10, hSeg: 8, amp: 0.22, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.15, seed: 71 });
        const crownMoss = makeMesh('treant_crown_moss', crownMossGeo, matMoss);
        crownMoss.position.set(0.03 * S, headCenterY + L.headH * 0.46, -0.02 * S);
        trunk.headPivot.add(crownMoss);
        crownMossGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBark, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.072 * S, rJoint: 0.062 * S, rEnd: 0.056 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
            clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bark_bracer_${side}`, bracerGeo, matDarkRoot)));
        bracerGeo.dispose();

        const ringGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.62, yEndFrac: 0.78,
            clearance: 0.022 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bronze_armband_${side}`, ringGeo, matMetal));
        ringGeo.dispose();

        const twigPts = [
            [sgn * 0.048 * S, -L.lowerArmLen * 0.35, -0.01 * S],
            [sgn * 0.095 * S, -L.lowerArmLen * 0.18, -0.025 * S],
            [sgn * 0.125 * S, -L.lowerArmLen * 0.02, -0.012 * S]
        ];
        const twigGeo = makeTaperedTube(twigPts, [0.016 * S, 0.011 * S, 0.005 * S], 8, 6);
        arm.lowerAttachFrame.add(makeMesh(`forearm_twig_${side}`, twigGeo, matBark));
        twigGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matInnerWood, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 38] } : { z: [-38, 10] }
            });
            const pW = 0.14 * S * (0.85 + pauldronsTier * 0.12);
            const pH = 0.15 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`bark_pauldron_${side}`, pGeo, matBark));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pMossGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.22, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05, seed: side === 'l' ? 81 : 83 });
            const pMoss = makeMesh(`pauldron_moss_${side}`, pMossGeo, matMoss);
            pMoss.position.set(sgn * (pW * 0.30), 0.058 * S, 0.006 * S);
            pPivot.add(pMoss);
            pMossGeo.dispose();

            if (pauldronsTier >= 3) {
                const hornPts = [
                    [sgn * (pW * 0.36), 0.045 * S, -0.01 * S],
                    [sgn * (pW * 0.62), 0.135 * S, -0.025 * S],
                    [sgn * (pW * 0.76), 0.215 * S, 0.008 * S]
                ];
                const hGeo = makeTaperedTube(hornPts, [0.028 * S, 0.018 * S, 0.008 * S], 9, 6);
                pPivot.add(makeMesh(`pauldron_bough_${side}`, hGeo, matDarkRoot));
                hGeo.dispose();

                const orbGeo = makeFaceted(makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.12, seed: side === 'l' ? 87 : 89 }));
                const orb = makeMesh(`pauldron_spirit_orb_${side}`, orbGeo, matCore, false);
                orb.position.set(hornPts[2][0], hornPts[2][1] - 0.032 * S, hornPts[2][2]);
                pPivot.add(orb);
                orbGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBark, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.078 * S, rJoint: 0.066 * S, rEnd: 0.058 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.34,
            clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`knee_bark_guard_${side}`, kneeGeo, matStone));
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matDarkRoot, sole: matStone, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const rJitter = (rand() - 0.5) * 0.04;
    if (backPlaque) backPlaque.rotation.z = rJitter;

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.06 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, faceRes?.jawPivot ? 0 : L.headH * 0.24, L.headRz * 0.92], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider(animGroup, { name: 'col_treant_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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