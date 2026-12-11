// Asset: stone_golem | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Ancient Rune Stone Golem — Vinyl Chibi Hybrid-Skinned Biped Construct
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'stone_golem',
    name: 'Ancient Rune Stone Golem',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'golem', 'stone', 'fantasy', 'monster', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_granite', options: ['mossy_granite', 'obsidian_magma', 'sandstone_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.06, max: 1.36, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'rune_crown', options: ['rune_crown', 'moss_cap', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossy Guardian', values: { colorway: 'mossy_granite', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'rune_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stone Sentinel', values: { colorway: 'mossy_granite', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Monolith Colossus', values: { colorway: 'obsidian_magma', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'rune_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Awakened Core', values: { colorway: 'obsidian_magma', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'moss_cap', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Relic', values: { colorway: 'sandstone_relic', accentColor: '#00E5FF', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'moss_cap', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['runic_stone_hammer', 'mossy_monolith_altar', 'arcane_crystal_cluster', 'dungeon_stone_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_granite', 'obsidian_magma', 'sandstone_relic'], 'mossy_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['rune_crown', 'moss_cap', 'none'], 'rune_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        mossy_granite: { stone: '#7A828E', slate: '#4B525E', face: '#8E97A4', moss: '#4C8F44', metal: '#C89B4B', core: '#00E5FF', crystal: '#6AE8FF' },
        obsidian_magma: { stone: '#3A3E48', slate: '#23262E', face: '#4E5360', moss: '#6B4235', metal: '#B87A3D', core: '#FF6B2B', crystal: '#FFA24C' },
        sandstone_relic: { stone: '#C4A478', slate: '#7D6347', face: '#D4B68C', moss: '#6A8A54', metal: '#D4A24C', core: '#00E5FF', crystal: '#7BE4F5' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.mossy_granite;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.46 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.66 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.47 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.215 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.31 * S,
        soleH: 0.048 * S,
        rEye: 0.062 * 0.42 * S,
        rCore: 0.056 * S
    });

    const matStone = makeMat('mat_golem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matSlate = makeMat('mat_golem_slate', 'secondary_trim', {
        color: pal.slate, roughness: 0.84, metalness: 0.05, microKind: 'stone'
    });
    const matFace = makeMat('mat_golem_face', 'organic_skin', {
        color: pal.face, roughness: 0.50, metalness: 0.04, microKind: 'stone'
    });
    const matMoss = makeMat('mat_golem_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, microKind: 'bark'
    });
    const matMetal = makeMat('mat_golem_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30
    });
    const matCore = makeMat('mat_golem_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_golem_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.85 : 0.15,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.15,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_golem_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8D5A3';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rOut * 0.68;
            const py = cy + Math.sin(a) * rOut * 0.68;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E8D5A3';
        ctx.font = `bold ${Math.round(w * 0.11)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RUNE', cx, cy + rOut * 0.42, w * 0.48);
    }, {
        size: 256, clipCircle: true, transparent: true, roughness: 0.36, metalness: 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_golem_stone) matByName.mat_golem_stone.color.set(p.stone);
        if (matByName.mat_golem_slate) matByName.mat_golem_slate.color.set(p.slate);
        if (matByName.mat_golem_face) matByName.mat_golem_face.color.set(p.face);
        if (matByName.mat_golem_moss) matByName.mat_golem_moss.color.set(p.moss);
        if (matByName.mat_golem_metal) matByName.mat_golem_metal.color.set(p.metal);
        if (matByName.mat_golem_core) {
            matByName.mat_golem_core.color.set(cHex);
            setDayEmissive(matByName.mat_golem_core, cHex, 0.38);
            setNightEmissive(matByName.mat_golem_core, cHex, 1.45);
        }
        if (matByName.mat_golem_crystal) {
            matByName.mat_golem_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_golem_crystal, cHex, 0.15);
            setNightEmissive(matByName.mat_golem_crystal, cHex, 0.85);
        }
        if (matByName.mat_golem_rune_decal) {
            setDayEmissive(matByName.mat_golem_rune_decal, cHex, 0.22);
            setNightEmissive(matByName.mat_golem_rune_decal, cHex, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5,
        waistTuck: 0.78, hipFlare: 0.94
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.08 * S * 1.32);
    const pelvisGeo = bakeConvexEdgeHighlight(makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.036 * S, 2, 2.2, 1.0), 0.10);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matSlate));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('golem_torso_inner', torsoSpec.makeTorsoGeo(), matSlate));
    trunk.torsoPivot.add(torsoMesh);

    const chestShellGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.022 * S, hemFlare: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('golem_torso_stone', chestShellGeo, matStone)));
    chestShellGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.96, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.024 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('golem_chest_monolith', cuirassGeo, matStone));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.14 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('golem_bronze_girdle', beltGeo, matMetal)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.006 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.068 * S, 0.028 * S, 0.010 * S, 2, 2.2), 0.12);
    const buckleMesh = makeMesh('golem_belt_clasp', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleRune = makeMesh('golem_belt_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), 0.14), matCore, false);
    buckleRune.scale.set(1.0, 1.2, 0.55);
    buckleRune.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleRune);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.58, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.62, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('golem_rune_bandolier', strapGeo, matMetal)));
    strapGeo.dispose();

    const talismanPos = torsoSpec.evalOuterSurfaceAt(0.05 * S, -1.25, 0.012 * S);
    const talismanGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.11 * S, 0.072 * S, 0.008 * S, 2, 2.2), 0.10);
    const talismanMesh = markNamedPart(makeMesh('hip_rune_tablet_r', talismanGeo, matStone));
    talismanMesh.position.set(talismanPos[0], 0.02 * S, talismanPos[2]);
    talismanMesh.rotation.set(0.06, 0.12, -0.14);
    trunk.hipsPivot.add(talismanMesh);
    talismanGeo.dispose();

    const chestCorePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.010 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestCorePos[0], trunk.toUpperTorsoY(chestCorePos[1]), chestCorePos[2]
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const bezelPairs = [
        [0, -0.016 * S], [L.rCore * 1.42, -0.016 * S], [L.rCore * 1.48, 0.006 * S],
        [L.rCore * 1.25, 0.022 * S], [L.rCore * 0.88, 0.022 * S], [L.rCore * 0.82, 0.002 * S], [0, 0.002 * S]
    ];
    const bezelGeo = makeLatheProfile(bezelPairs, 12);
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = markNamedPart(makeMesh('chest_core_bezel', bezelGeo, matMetal));
    corePivot.add(bezelMesh);
    bezelGeo.dispose();

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.92, 0)), 0.16);
    const coreCrystal = markNamedPart(makeMesh('chest_core_crystal', coreCrystalGeo, matCore, false));
    coreCrystal.scale.set(0.95, 1.18, 0.65);
    coreCrystal.position.set(0, 0, 0.014 * S);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const yBack = L.torsoH * (0.28 + i * 0.26);
        const backPt = torsoSpec.evalOuterSurfaceAt(yBack, Math.PI, 0.006 * S);
        const slabW = (0.14 - i * 0.014) * S * buildWidth;
        const slabH = 0.095 * S;
        const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(slabW, slabH, 0.056 * S, 0.012 * S, 2, 2.2), 0.10);
        const slab = makeMesh(`dorsal_monolith_${i + 1}`, slabGeo, matSlate);
        slab.position.set(0, trunk.toUpperTorsoY(backPt[1]), backPt[2] - 0.012 * S);
        slab.rotation.set(-0.12 + i * 0.05, 0, (rand() - 0.5) * 0.06);
        trunk.upperTorsoHost.add(slab);
        slabGeo.dispose();
        if (i === 1) {
            mountSurfaceDecal('dorsal_rune_seal', slab, matRuneDecal, [slabW * 0.72, slabW * 0.72], {
                face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
        if (i < 2) {
            const seam = makeMesh(`dorsal_rune_seam_${i + 1}`, makeRoundedBox(slabW * 0.58, 0.020 * S, 0.022 * S, 0.005 * S, 2, 2.2), matCore, false);
            seam.position.set(0, trunk.toUpperTorsoY(backPt[1] + 0.062 * S), backPt[2] - 0.004 * S);
            trunk.upperTorsoHost.add(seam);
        }
    }

    const mossBackPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, Math.PI * 0.78, 0.002 * S);
    const mossBackGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.35, scaleY: 0.58, scaleZ: 0.95, seed: 17 });
    const mossBack = makeMesh('back_moss_patch_l', mossBackGeo, matMoss);
    mossBack.position.set(mossBackPt[0], trunk.toUpperTorsoY(mossBackPt[1]), mossBackPt[2]);
    trunk.upperTorsoHost.add(mossBack);
    mossBackGeo.dispose();

    const crystalSpecs = [
        { pos: [0.01 * S, 0.045 * S, -0.01 * S], rot: [-0.35, 0.15, 0.32], r: 0.028 * S, h: 0.13 * S },
        { pos: [-0.028 * S, 0.032 * S, -0.024 * S], rot: [-0.52, -0.20, 0.58], r: 0.022 * S, h: 0.095 * S },
        { pos: [0.036 * S, 0.022 * S, 0.012 * S], rot: [-0.18, 0.25, 0.14], r: 0.019 * S, h: 0.082 * S }
    ];
    for (const [ci, cs] of crystalSpecs.entries()) {
        const cPairs = [[0, 0], [cs.r, cs.h * 0.18], [cs.r * 0.82, cs.h * 0.78], [0, cs.h]];
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cPairs, 6)), 0.16);
        const cMesh = makeMesh(`shoulder_crystal_l_${ci + 1}`, cGeo, ci === 0 ? matCore : matCrystal, ci !== 0);
        cMesh.position.set(mossBackPt[0] + cs.pos[0], trunk.toUpperTorsoY(mossBackPt[1]) + cs.pos[1], mossBackPt[2] + cs.pos[2]);
        cMesh.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
        trunk.upperTorsoHost.add(cMesh);
        cGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.062 * S, 0.072 * S, 0.12 * S, 10), matSlate);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('golem_head', makeVinylHead(L.headH, 20), matFace));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${sideTag}`, {
            radius: L.rEye, irisColor: coreHex, scleraColor: '#1C222B',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.slate
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 19, 0.008 * S);
        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.044 * S, 0.008 * S, 2, 2.2), 0.10);
        const browMesh = makeMesh(`stone_brow_${sideTag}`, browGeo, matStone);
        browMesh.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        browMesh.rotation.set(0.10, sgn * 0.28, -sgn * 0.14);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();

        const cheekPt = evalVinylHeadPoint(L.headH, sgn * 72, -12, 0.004 * S);
        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.115 * S, 0.088 * S, 0.010 * S, 2, 2.2), 0.10);
        const cheekMesh = makeMesh(`stone_cheek_${sideTag}`, cheekGeo, matSlate);
        cheekMesh.position.set(cheekPt[0], L.headH * 0.46 + cheekPt[1], cheekPt[2]);
        cheekMesh.rotation.set(0.05, sgn * 0.22, sgn * 0.10);
        trunk.headPivot.add(cheekMesh);
        cheekGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFace, lip: matSlate, nose: matStone }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'rune_crown') {
        const crownGeo = makeHelmetShell(L.headH, {
            style: 'open_face', expand: 0.020 * S, crownExpand: 0.032 * S, sideExpand: 0.022 * S, backExpand: 0.024 * S,
            wallThick: 0.024 * S, faceOpenHalfWDeg: 62, faceTopElevDeg: 28, faceBotElevDeg: -48, browPeak: 0.016 * S
        });
        const crownShell = markNamedPart(makeMesh('golem_rune_crown', crownGeo, matStone));
        crownShell.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crownShell);
        crownGeo.dispose();

        const crestSpecs = [
            { az: 0, el: 66, w: 0.056 * S, h: 0.092 * S, d: 0.044 * S },
            { az: 38, el: 58, w: 0.044 * S, h: 0.072 * S, d: 0.038 * S },
            { az: -38, el: 58, w: 0.044 * S, h: 0.072 * S, d: 0.038 * S }
        ];
        for (const [ki, ks] of crestSpecs.entries()) {
            const kPt = evalVinylHeadPoint(L.headH, ks.az, ks.el, 0.022 * S);
            const kGeo = bakeConvexEdgeHighlight(makeRoundedBox(ks.w, ks.h, ks.d, 0.008 * S, 2, 2.1, 0.72), 0.12);
            const kMesh = makeMesh(`crown_monolith_${ki + 1}`, kGeo, ki === 0 ? matMetal : matSlate);
            kMesh.position.set(kPt[0], L.headH * 0.46 + kPt[1], kPt[2]);
            kMesh.rotation.set(0.18, (ks.az * Math.PI) / 180, -(ks.az * Math.PI) / 360);
            trunk.headPivot.add(kMesh);
            kGeo.dispose();
        }

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 34, 0.036 * S);
        const browGem = makeMesh('crown_forehead_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.16), matCore, false);
        browGem.scale.set(0.9, 1.35, 0.55);
        browGem.position.set(browGemPt[0], L.headH * 0.46 + browGemPt[1], browGemPt[2]);
        trunk.headPivot.add(browGem);
    } else if (headgearStyle === 'moss_cap') {
        const capGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', expand: 0.024 * S, crownExpand: 0.036 * S, wallThick: 0.026 * S,
            frontCutRatio: 0.34, backCutRatio: 0.56
        });
        const capMesh = markNamedPart(makeMesh('golem_moss_cap', capGeo, matMoss));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const capCrystalPt = evalVinylHeadPoint(L.headH, 46, 62, 0.028 * S);
        const cPairs = [[0, 0], [0.020 * S, 0.018 * S], [0.015 * S, 0.072 * S], [0, 0.096 * S]];
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cPairs, 6)), 0.16);
        const capCrystal = makeMesh('head_moss_crystal', cGeo, matCore, false);
        capCrystal.position.set(capCrystalPt[0], L.headH * 0.46 + capCrystalPt[1], capCrystalPt[2]);
        capCrystal.rotation.set(-0.22, 0.30, -0.34);
        trunk.headPivot.add(capCrystal);
        cGeo.dispose();
    } else {
        const bareMossPt = evalVinylHeadPoint(L.headH, 52, 62, 0.004 * S);
        const bareMossGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.0, seed: 31 });
        const bareMoss = makeMesh('head_bare_moss', bareMossGeo, matMoss);
        bareMoss.position.set(bareMossPt[0], L.headH * 0.46 + bareMossPt[1], bareMossPt[2]);
        trunk.headPivot.add(bareMoss);
        bareMossGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSlate, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.056 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const gauntGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.92,
            clearance: 0.016 * S, flareTop: 0.014 * S, flareBot: 0.010 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`stone_gauntlet_${side}`, gauntGeo, matStone)));
        gauntGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.68, yEndFrac: 0.86,
            clearance: 0.023 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_bronze_band_${side}`, bandGeo, matMetal));
        bandGeo.dispose();

        const elbowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.076 * S, 0.052 * S, 0.012 * S, 2, 2.2), 0.10);
        const elbowGuard = makeMesh(`elbow_rock_guard_${side}`, elbowGeo, matStone);
        elbowGuard.position.set(sgn * 0.036 * S, -0.02 * S, -0.042 * S);
        arm.lowerAttachFrame.add(elbowGuard);
        elbowGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matStone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12
        });
        const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.032 * S, 0.026 * S, 0.006 * S, 2, 2.2), 0.12);
        const knuckle = makeMesh(`knuckle_plate_${side}`, knuckleGeo, matMetal);
        knuckle.position.set(mitten.gripLocalPos[0] + sgn * 0.026 * S, mitten.gripLocalPos[1] - 0.008 * S, mitten.gripLocalPos[2]);
        mitten.host.add(knuckle);
        knuckleGeo.dispose();

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.12 * S, 0.12 * S, 0.024 * S, 2.4 / (0.12 * S), 1.4 / (0.12 * S), { oval: 0.72 }), 0.12);
            const capMesh = makeMesh(`shoulder_slab_${side}`, capGeo, matStone);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.35);
            capMesh.position.set(sgn * 0.026 * S, -0.012 * S, 0);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = (0.155 + (pauldronsTier - 2) * 0.036) * S;
            const pH = (0.145 + (pauldronsTier - 2) * 0.028) * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.034 * S, 2.6 / Math.max(0.06, pW), 1.4 / Math.max(0.06, pH), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`boulder_pauldron_${side}`, pGeo, matStone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(pW * 0.82, 0.026 * S, pH * 0.28, 0.006 * S, 2, 2.2), 0.12);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matMetal);
            trimMesh.position.set(sgn * (pW * 0.32), 0.052 * S, 0);
            trimMesh.rotation.set(0, 0, -sgn * 0.38);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const spPairs = [[0, 0], [0.026 * S, 0.022 * S], [0.020 * S, 0.088 * S], [0, 0.122 * S]];
                const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spPairs, 6)), 0.16);
                const spMesh = makeMesh(`pauldron_crystal_${side}`, spGeo, side === 'l' ? matCore : matCrystal, side !== 'l');
                spMesh.position.set(sgn * (pW * 0.42), 0.046 * S, -0.012 * S);
                spMesh.rotation.set(-0.14, 0, -sgn * 0.46);
                pPivot.add(spMesh);
                spGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSlate, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.080 * S, rJoint: 0.068 * S, rEnd: 0.060 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-28, 28], y: [-12, 12], z: [-14, 14] } });
        registerJoint(leg.lowerBone, { ...leg.jointSpecs.lower, limitsDeg: { x: [0, 95] } });

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, 2.2), 0.10);
        const kneePad = makeMesh(`stone_knee_guard_${side}`, kneeGeo, matStone);
        kneePad.position.set(0, -0.025 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matStone, sole: matSlate, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.02 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_golem_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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