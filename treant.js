// Asset: treant | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi
// Features: Conformed moss mantle, articulated bark pauldrons, 3 canopy crowns, glowing heartwood core_pivot & 6-channel facial morphs.

export const meta = {
    id: 'treant',
    name: 'Ancient Forest Treant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'treant', 'monster', 'forest', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_oak', options: ['ancient_oak', 'autumn_maple', 'blighted_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.16, min: 0.96, max: 1.32, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        canopyStyle: { type: 'select', group: 'structure', default: 'branch_crown', options: ['branch_crown', 'mushroom_cap', 'hollow_antlers'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ancient Oak Guardian', values: { colorway: 'ancient_oak', accentColor: '', buildWidth: 1.16, pauldronsTier: 2, canopyStyle: 'branch_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sapling Sentinel', values: { colorway: 'ancient_oak', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, canopyStyle: 'hollow_antlers', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Autumn Colossus', values: { colorway: 'autumn_maple', accentColor: '', buildWidth: 1.32, pauldronsTier: 3, canopyStyle: 'branch_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Birch Spirit', values: { colorway: 'blighted_birch', accentColor: '#00E5FF', buildWidth: 1.16, pauldronsTier: 3, canopyStyle: 'hollow_antlers', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Toadstool Grove Keeper', values: { colorway: 'autumn_maple', accentColor: '#FF9E2C', buildWidth: 1.08, pauldronsTier: 2, canopyStyle: 'mushroom_cap', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['druid_gnarled_staff', 'forest_spirit_lantern', 'mossy_runestone_altar', 'ancient_hollow_oak'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, makeHairCap, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_oak', 'autumn_maple', 'blighted_birch'], 'ancient_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.32, 1.16);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const canopyStyle = pick(options.canopyStyle, ['branch_crown', 'mushroom_cap', 'hollow_antlers'], 'branch_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, canopyStyle, nightMode, scale: S });

    const PALETTES = {
        ancient_oak: {
            bark: '#7E5634', barkDark: '#4D321E', heartwood: '#C89B6E',
            moss: '#488F3E', foliageTip: '#72B84A', metal: '#D4A24C',
            stone: '#7A828E', cap: '#C94A38', rune: '#3FB950'
        },
        autumn_maple: {
            bark: '#6A4329', barkDark: '#422818', heartwood: '#C48F65',
            moss: '#C85A28', foliageTip: '#E69A2E', metal: '#C88D3E',
            stone: '#7D7670', cap: '#D96B27', rune: '#FF9E2C'
        },
        blighted_birch: {
            bark: '#B9B2A4', barkDark: '#4B4843', heartwood: '#DDD5C7',
            moss: '#3E6E5E', foliageTip: '#67A592', metal: '#8EA2B0',
            stone: '#5E6873', cap: '#5A4A78', rune: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ancient_oak;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matBark = makeMat('mat_treant_bark', 'primary_surface', {
        color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark', aoBottom: 0.68
    });
    const matBarkDark = makeMat('mat_treant_bark_dark', 'wood_natural', {
        color: pal.barkDark, roughness: 0.86, metalness: 0.02, microKind: 'bark', aoBottom: 0.62
    });
    const matHeartwood = makeMat('mat_treant_heartwood', 'organic_skin', {
        color: pal.heartwood, roughness: 0.46, metalness: 0.02, microKind: 'wood'
    });
    const matMoss = makeMat('mat_treant_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matFoliageTip = makeMat('mat_treant_foliage_tip', 'secondary_trim', {
        color: pal.foliageTip, roughness: 0.74, metalness: 0.02
    });
    const matCap = makeMat('mat_treant_mushroom_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.56, metalness: 0.03
    });
    const matMetal = makeMat('mat_treant_bronze', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.32
    });
    const matStone = makeMat('mat_treant_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matRuneCore = makeMat('mat_treant_rune_core', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_treant_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.43;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.048;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.76);
        ctx.lineTo(cx, cy + rOuter * 0.76);
        ctx.moveTo(cx, cy - rOuter * 0.12);
        ctx.lineTo(cx - rOuter * 0.44, cy - rOuter * 0.52);
        ctx.moveTo(cx, cy - rOuter * 0.12);
        ctx.lineTo(cx + rOuter * 0.44, cy - rOuter * 0.52);
        ctx.moveTo(cx, cy + rOuter * 0.26);
        ctx.lineTo(cx - rOuter * 0.36, cy + rOuter * 0.62);
        ctx.moveTo(cx, cy + rOuter * 0.26);
        ctx.lineTo(cx + rOuter * 0.36, cy + rOuter * 0.62);
        ctx.stroke();

        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.arc(cx, cy - rOuter * 0.12, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, transparent: true, roughness: 0.35, metalness: 0.12,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_oak;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_treant_bark) matByName.mat_treant_bark.color.set(p.bark);
        if (matByName.mat_treant_bark_dark) matByName.mat_treant_bark_dark.color.set(p.barkDark);
        if (matByName.mat_treant_heartwood) matByName.mat_treant_heartwood.color.set(p.heartwood);
        if (matByName.mat_treant_moss) matByName.mat_treant_moss.color.set(p.moss);
        if (matByName.mat_treant_foliage_tip) matByName.mat_treant_foliage_tip.color.set(p.foliageTip);
        if (matByName.mat_treant_mushroom_cap) matByName.mat_treant_mushroom_cap.color.set(p.cap);
        if (matByName.mat_treant_bronze) matByName.mat_treant_bronze.color.set(p.metal);
        if (matByName.mat_treant_stone) matByName.mat_treant_stone.color.set(p.stone);
        if (matByName.mat_treant_rune_core) {
            matByName.mat_treant_rune_core.color.set(r);
            setDayEmissive(matByName.mat_treant_rune_core, r, 0.28);
            setNightEmissive(matByName.mat_treant_rune_core, r, 1.45);
        }
        if (matByName.mat_treant_rune_decal) {
            setDayEmissive(matByName.mat_treant_rune_decal, r, 0.22);
            setNightEmissive(matByName.mat_treant_rune_decal, r, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5,
        waistTuck: 0.14, hipFlare: 0.10
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.074 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matBarkDark));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const rootAngles = [0.55, -0.55, 2.55, -2.55];
    for (const [idx, ang] of rootAngles.entries()) {
        const rx = Math.sin(ang) * (pelvisW * 0.44);
        const rz = Math.cos(ang) * (pelvisD * 0.44);
        const rootGeo = makeTaperedTube(
            [[rx * 0.72, 0.07 * S, rz * 0.72], [rx * 1.02, -0.01 * S, rz * 1.02], [rx * 1.14, -0.09 * S, rz * 1.14]],
            [0.036 * S, 0.028 * S, 0.014 * S], 8, 7, { profile: 'd_trim' }
        );
        trunk.hipsPivot.add(makeMesh(`pelvis_root_flange_${idx}`, rootGeo, matBark));
        rootGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('treant_torso', torsoSpec.makeTorsoGeo(), matBark));
    trunk.torsoPivot.add(torsoMesh);

    const mossTunicGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 68, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('treant_moss_mantle', mossTunicGeo, matMoss)));
    mossTunicGeo.dispose();

    const barkCuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S, openFrontDeg: 28
    });
    const barkCuirass = markNamedPart(makeMesh('treant_bark_cuirass', barkCuirassGeo, matBarkDark));
    barkCuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(barkCuirass);
    barkCuirassGeo.dispose();

    const vineBeltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('treant_vine_belt', vineBeltGeo, matBarkDark)));
    vineBeltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.026 * S, 0.010 * S, 2, 2.4), 0.12);
    const buckleMesh = makeMesh('treant_belt_clasp', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const coreY = L.torsoH * 0.68;
    const coreSurf = torsoSpec.evalOuterSurfaceAt(coreY, 0, 0.004 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        0, trunk.toUpperTorsoY(coreY), coreSurf[2]
    ], { role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] } });

    const bezelGeo = makeLatheProfile([
        [0.038 * S, -0.014 * S], [0.058 * S, -0.012 * S], [0.062 * S, 0.008 * S],
        [0.048 * S, 0.018 * S], [0.036 * S, 0.012 * S], [0.038 * S, -0.014 * S]
    ], 14);
    const bezelMesh = makeMesh('treant_core_bezel', bezelGeo, matMetal);
    bezelMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(bezelMesh);
    bezelGeo.dispose();

    const rawCrystalGeo = new THREE.OctahedronGeometry(0.042 * S, 0);
    rawCrystalGeo.scale(0.82, 1.32, 0.62);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo, true), 0.18);
    const crystalMesh = markNamedPart(makeMesh('treant_heart_crystal', crystalGeo, matRuneCore, false));
    crystalMesh.position.set(0, 0, 0.008 * S);
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const sashGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.34, L.torsoH * 0.90, 0],
        [L.torsoW * 0.38, 0.11 * S, 0],
        { mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('treant_vine_bandolier', sashGeo, matBarkDark)));
    sashGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.42, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.072 * S, 0.092 * S, 0.052 * S, 0.018 * S, 2, 2.3, 0.92);
    const pouchMesh = markNamedPart(makeMesh('treant_seed_pouch', pouchGeo, matBark));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    pouchMesh.rotation.set(0.08, -Math.PI * 0.42, 0.10);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchCapGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.1, scaleY: 0.72, scaleZ: 0.9, seed: 41 });
    const pouchCap = makeMesh('treant_seed_pouch_moss', pouchCapGeo, matFoliageTip);
    pouchCap.position.set(pouchPos[0], pouchPos[1] + 0.024 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchCap);
    pouchCapGeo.dispose();

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.62, 0);
    const shrineZ = -(backSlice.rz + 0.020 * S);
    const shrineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.185 * S, 0.056 * S, 0.018 * S, 2, 2.2, 0.88), 0.10);
    const shrineStone = markNamedPart(makeMesh('treant_back_runestone', shrineGeo, matStone));
    shrineStone.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), shrineZ);
    trunk.upperTorsoHost.add(shrineStone);
    shrineGeo.dispose();

    mountSurfaceDecal('treant_back_rune_crest', shrineStone, matRuneDecal, [0.105 * S, 0.105 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    for (const sgn of [-1, 1]) {
        const backBranchGeo = makeTaperedTube([
            [sgn * 0.06 * S, trunk.toUpperTorsoY(L.torsoH * 0.56), shrineZ + 0.018 * S],
            [sgn * 0.14 * S, trunk.toUpperTorsoY(L.torsoH * 0.78), shrineZ - 0.038 * S],
            [sgn * 0.19 * S, trunk.toUpperTorsoY(L.torsoH * 0.98), shrineZ - 0.068 * S]
        ], [0.028 * S, 0.020 * S, 0.010 * S], 10, 8, { profile: 'round' });
        trunk.upperTorsoHost.add(makeMesh(`treant_back_branch_${sgn > 0 ? 'l' : 'r'}`, backBranchGeo, matBark));
        backBranchGeo.dispose();

        const backLeafGeo = makeSmoothBlob(0.062 * S, { wSeg: 12, hSeg: 9, amp: 0.16, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: sgn > 0 ? 17 : 29 });
        const backLeaf = makeMesh(`treant_back_foliage_${sgn > 0 ? 'l' : 'r'}`, backLeafGeo, sgn > 0 ? matMoss : matFoliageTip);
        backLeaf.position.set(sgn * 0.19 * S, trunk.toUpperTorsoY(L.torsoH * 1.01), shrineZ - 0.072 * S);
        trunk.upperTorsoHost.add(backLeaf);
        backLeafGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.068 * S, 0.11 * S, 12), matBark);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.064 * S, -0.024 * S], [0.096 * S, -0.018 * S], [0.104 * S, 0.006 * S],
        [0.082 * S, 0.024 * S], [0.062 * S, 0.018 * S], [0.064 * S, -0.024 * S]
    ], 14);
    const collarMesh = makeMesh('treant_neck_bark_collar', collarGeo, matMoss);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('treant_head', makeVinylHead(L.headH, 20), matHeartwood));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.bark, skinMat: matBark
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const b0 = evalVinylHeadPoint(L.headH, sgn * 10, 14, 0.010 * S);
        const b1 = evalVinylHeadPoint(L.headH, sgn * 26, 20, 0.014 * S);
        const b2 = evalVinylHeadPoint(L.headH, sgn * 42, 13, 0.008 * S);
        const browGeo = makeTaperedTube([
            [b0[0], b0[1] + L.headH * 0.46, b0[2]],
            [b1[0], b1[1] + L.headH * 0.46, b1[2]],
            [b2[0], b2[1] + L.headH * 0.46, b2[2]]
        ], [0.016 * S, 0.022 * S, 0.012 * S], 8, 7, { profile: 'd_trim' });
        trunk.headPivot.add(makeMesh(`treant_brow_moss_${sgn > 0 ? 'l' : 'r'}`, browGeo, matMoss));
        browGeo.dispose();

        const cPt = evalVinylHeadPoint(L.headH, sgn * 62, -10, 0.006 * S);
        const cheekGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 0.72, scaleY: 1.25, scaleZ: 0.95, seed: sgn > 0 ? 53 : 61 });
        const cheekMesh = makeMesh(`treant_cheek_bark_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBark);
        cheekMesh.position.set(cPt[0], cPt[1] + L.headH * 0.46, cPt[2]);
        trunk.headPivot.add(cheekMesh);
        cheekGeo.dispose();
    }

    const chinPt = evalVinylHeadPoint(L.headH, 0, -54, 0.008 * S);
    const beardGeo = makeSmoothBlob(0.082 * S, { wSeg: 12, hSeg: 10, amp: 0.18, scaleX: 1.18, scaleY: 0.92, scaleZ: 0.72, seed: 73 });
    const beardMesh = markNamedPart(makeMesh('treant_moss_beard', beardGeo, matMoss));
    beardMesh.position.set(chinPt[0], chinPt[1] + L.headH * 0.46 - 0.012 * S, chinPt[2] + 0.012 * S);
    trunk.headPivot.add(beardMesh);
    beardGeo.dispose();

    buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matHeartwood, nose: matBark, lip: matBarkDark },
        {
            headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line',
            extraFeatureMeshes: [{ mesh: beardMesh, partRole: 'beard' }]
        }
    );

    const barkCapGeo = makeHairCap(L.headH, {
        crownExpand: 1.09, sideExpand: 1.08, backExpand: 1.10, frontCutRatio: 0.24, backCutRatio: -0.46
    });
    const barkCap = markNamedPart(makeMesh('treant_bark_scalp', barkCapGeo, matBark));
    barkCap.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(barkCap);
    barkCapGeo.dispose();

    const headCenterY = L.headH * 0.46;
    if (canopyStyle === 'branch_crown') {
        const branchSpecs = [
            { az: 38, el: 60, tip: [0.22 * S, 0.28 * S, 0.04 * S], r: [0.036 * S, 0.024 * S, 0.012 * S], leafR: 0.105 * S, mat: matMoss, seed: 11 },
            { az: -42, el: 58, tip: [-0.21 * S, 0.25 * S, 0.02 * S], r: [0.034 * S, 0.022 * S, 0.011 * S], leafR: 0.095 * S, mat: matFoliageTip, seed: 19 },
            { az: 145, el: 56, tip: [0.14 * S, 0.26 * S, -0.18 * S], r: [0.034 * S, 0.022 * S, 0.011 * S], leafR: 0.112 * S, mat: matMoss, seed: 23 },
            { az: -148, el: 56, tip: [-0.15 * S, 0.24 * S, -0.17 * S], r: [0.032 * S, 0.020 * S, 0.010 * S], leafR: 0.098 * S, mat: matFoliageTip, seed: 31 }
        ];
        for (const [idx, b] of branchSpecs.entries()) {
            const p0 = evalVinylHeadPoint(L.headH, b.az, b.el, -0.012 * S);
            const mid = [
                (p0[0] + b.tip[0]) * 0.52,
                (p0[1] + b.tip[1]) * 0.55 + 0.02 * S,
                (p0[2] + b.tip[2]) * 0.52
            ];
            const bGeo = makeTaperedTube([
                [p0[0], p0[1] + headCenterY, p0[2]],
                [mid[0], mid[1] + headCenterY, mid[2]],
                [b.tip[0], b.tip[1] + headCenterY, b.tip[2]]
            ], b.r, 10, 8, { profile: 'round' });
            trunk.headPivot.add(makeMesh(`treant_crown_branch_${idx}`, bGeo, matBark));
            bGeo.dispose();

            const fGeo = makeSmoothBlob(b.leafR, { wSeg: 14, hSeg: 10, amp: 0.18, scaleX: 1.18, scaleY: 0.84, scaleZ: 1.08, seed: b.seed });
            const fMesh = makeMesh(`treant_crown_foliage_${idx}`, fGeo, b.mat);
            fMesh.position.set(b.tip[0], b.tip[1] + headCenterY + 0.02 * S, b.tip[2]);
            trunk.headPivot.add(fMesh);
            fGeo.dispose();
        }
        const topLeafGeo = makeSmoothBlob(0.118 * S, { wSeg: 14, hSeg: 10, amp: 0.16, scaleX: 1.24, scaleY: 0.78, scaleZ: 1.15, seed: 47 });
        const topLeaf = markNamedPart(makeMesh('treant_crown_canopy_top', topLeafGeo, matMoss));
        topLeaf.position.set(0.02 * S, headCenterY + 0.30 * S, -0.04 * S);
        trunk.headPivot.add(topLeaf);
        topLeafGeo.dispose();

        const acornGeo = makeLatheProfile([
            [0, -0.028 * S], [0.022 * S, -0.012 * S], [0.024 * S, 0.012 * S], [0.014 * S, 0.024 * S], [0, 0.028 * S]
        ], 10);
        const acornMesh = makeMesh('treant_crown_glow_acorn', acornGeo, matRuneCore, false);
        acornMesh.position.set(0.24 * S, headCenterY + 0.22 * S, 0.08 * S);
        acornMesh.rotation.z = -0.22;
        trunk.headPivot.add(acornMesh);
        acornGeo.dispose();
    } else if (canopyStyle === 'mushroom_cap') {
        const capPivotY = headCenterY + L.headH * 0.44;
        const capGeo = makeLatheProfile([
            [0, 0.002 * S], [0.16 * S, 0.004 * S], [0.27 * S, 0.022 * S],
            [0.29 * S, 0.056 * S], [0.23 * S, 0.135 * S], [0.12 * S, 0.195 * S], [0, 0.215 * S]
        ], 20);
        const capMesh = markNamedPart(makeMesh('treant_mushroom_canopy', capGeo, matCap));
        capMesh.position.set(0.015 * S, capPivotY, -0.01 * S);
        capMesh.rotation.set(-0.06, 0, -0.09);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const gillGeo = makeLatheProfile([
            [0, -0.016 * S], [0.22 * S, -0.012 * S], [0.24 * S, 0.012 * S], [0, 0.014 * S]
        ], 18);
        const gillMesh = makeMesh('treant_mushroom_gills', gillGeo, matHeartwood);
        gillMesh.position.set(0.015 * S, capPivotY - 0.002 * S, -0.01 * S);
        gillMesh.rotation.set(-0.06, 0, -0.09);
        trunk.headPivot.add(gillMesh);
        gillGeo.dispose();

        const spotOffsets = [
            [0.14 * S, 0.12 * S, 0.11 * S, 0.032 * S],
            [-0.15 * S, 0.11 * S, 0.10 * S, 0.028 * S],
            [0.02 * S, 0.17 * S, 0.12 * S, 0.026 * S],
            [0.12 * S, 0.13 * S, -0.13 * S, 0.030 * S],
            [-0.11 * S, 0.14 * S, -0.12 * S, 0.026 * S]
        ];
        for (const [idx, sp] of spotOffsets.entries()) {
            const spGeo = makeSmoothBlob(sp[3], { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.15, seed: 80 + idx });
            const spMesh = makeMesh(`treant_mushroom_spot_${idx}`, spGeo, idx % 2 === 0 ? matRuneCore : matHeartwood, false);
            spMesh.position.set(sp[0] + 0.015 * S, capPivotY + sp[1], sp[2] - 0.01 * S);
            trunk.headPivot.add(spMesh);
            spGeo.dispose();
        }
    } else {
        for (const sgn of [-1, 1]) {
            const p0 = evalVinylHeadPoint(L.headH, sgn * 48, 56, -0.012 * S);
            const antlerGeo = makeTaperedTube([
                [p0[0], p0[1] + headCenterY, p0[2]],
                [sgn * 0.21 * S, headCenterY + 0.24 * S, -0.02 * S],
                [sgn * 0.29 * S, headCenterY + 0.36 * S, -0.08 * S],
                [sgn * 0.22 * S, headCenterY + 0.45 * S, -0.04 * S]
            ], [0.034 * S, 0.026 * S, 0.018 * S, 0.008 * S], 12, 8, { profile: 'round' });
            trunk.headPivot.add(markNamedPart(makeMesh(`treant_antler_${sgn > 0 ? 'l' : 'r'}`, antlerGeo, matBarkDark)));
            antlerGeo.dispose();

            const tineGeo = makeTaperedTube([
                [sgn * 0.23 * S, headCenterY + 0.27 * S, -0.03 * S],
                [sgn * 0.16 * S, headCenterY + 0.35 * S, 0.05 * S],
                [sgn * 0.12 * S, headCenterY + 0.41 * S, 0.08 * S]
            ], [0.020 * S, 0.014 * S, 0.006 * S], 8, 7, { profile: 'round' });
            trunk.headPivot.add(makeMesh(`treant_antler_tine_${sgn > 0 ? 'l' : 'r'}`, tineGeo, matBark));
            tineGeo.dispose();
        }
        const orbRaw = new THREE.OctahedronGeometry(0.036 * S, 0);
        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(orbRaw, true), 0.16);
        const orbMesh = makeMesh('treant_antler_spirit_orb', orbGeo, matRuneCore, false);
        orbMesh.position.set(0, headCenterY + 0.34 * S, -0.02 * S);
        orbMesh.userData.allowFloat = true;
        trunk.headPivot.add(orbMesh);
        orbGeo.dispose();
    }

    const armLimitScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBark, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.84,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bark_bracer_${side}`, cuffGeo, matBarkDark));
        cuffGeo.dispose();

        const ringGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.24,
            clearance: 0.018 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bronze_arm_ring_${side}`, ringGeo, matMetal));
        ringGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matHeartwood, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`bark_pauldron_${side}`, pGeo, matBarkDark));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.32), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pMossGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.25, scaleY: 0.56, scaleZ: 1.12, seed: sgn > 0 ? 91 : 97 });
            const pMoss = makeMesh(`pauldron_moss_${side}`, pMossGeo, matMoss);
            pMoss.position.set(sgn * (pW * 0.34), 0.054 * S, -0.008 * S);
            pPivot.add(pMoss);
            pMossGeo.dispose();

            if (pauldronsTier >= 3) {
                const spurGeo = makeTaperedTube([
                    [sgn * (pW * 0.28), 0.042 * S, -0.01 * S],
                    [sgn * (pW * 0.62), 0.105 * S, -0.035 * S],
                    [sgn * (pW * 0.76), 0.175 * S, -0.055 * S]
                ], [0.024 * S, 0.017 * S, 0.008 * S], 8, 7, { profile: 'round' });
                pPivot.add(makeMesh(`pauldron_branch_spur_${side}`, spurGeo, matBark));
                spurGeo.dispose();

                if (side === 'l') {
                    const shelfGeo = makeLatheProfile([
                        [0, -0.008 * S], [0.046 * S, -0.004 * S], [0.052 * S, 0.010 * S],
                        [0.034 * S, 0.024 * S], [0, 0.028 * S]
                    ], 12);
                    const shelfMesh = makeMesh('pauldron_shelf_mushroom_l', shelfGeo, matCap);
                    shelfMesh.position.set(pW * 0.56, 0.072 * S, 0.022 * S);
                    shelfMesh.rotation.z = -0.18 + (rand() - 0.5) * 0.06;
                    pPivot.add(shelfMesh);
                    shelfGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBark, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.074 * S, rJoint: 0.062 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const legSpec = { ...leg.jointSpecs.upper };
        if (legSpec.limitsDeg && legSpec.limitsDeg.x) {
            legSpec.limitsDeg = {
                ...legSpec.limitsDeg,
                x: [Math.round(legSpec.limitsDeg.x[0] * Math.min(1, armLimitScale)), Math.round(legSpec.limitsDeg.x[1] * Math.min(1, armLimitScale))]
            };
        }
        registerJoint(leg.upperBone, legSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.44,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`bark_greave_${side}`, greaveGeo, matBarkDark));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matBarkDark, sole: matStone, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.54 + 0.025 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW + 0.04 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.11 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_treant_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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