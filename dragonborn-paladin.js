// Asset: dragonborn_paladin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Dragonborn Paladin with scaled snout, swept horns, layered plate armor, radiant oath core, soft-skinned dragon tail, and optional knight cape.

export const meta = {
    id: 'dragonborn_paladin',
    name: 'Dragonborn Paladin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'paladin', 'dragonborn', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_oath', options: ['crimson_oath', 'sapphire_aegis', 'obsidian_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.24, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_crest', options: ['horned_crest', 'paladin_helm', 'bare_scales'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Oath', values: { colorway: 'crimson_oath', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'horned_crest', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Initiate Squire', values: { colorway: 'crimson_oath', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'bare_scales', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Templar', values: { colorway: 'sapphire_aegis', accentColor: '#FFD166', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'paladin_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Radiant Smite', values: { colorway: 'obsidian_vanguard', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'horned_crest', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aegis Warden', values: { colorway: 'sapphire_aegis', accentColor: '#FF9E2C', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'paladin_helm', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['radiant_paladin_greatsword', 'dragon_crest_kite_shield', 'oathbreaker_war_banner', 'cathedral_oath_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_oath', 'sapphire_aegis', 'obsidian_vanguard'], 'crimson_oath');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_crest', 'paladin_helm', 'bare_scales'], 'horned_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_oath: { scales: '#B33A3A', belly: '#E2BE8A', steel: '#C2CDD8', gold: '#D9A84E', cloth: '#2F5EA8', leather: '#4E3220', horn: '#E6D5B8', gem: '#FFAE2B' },
        sapphire_aegis: { scales: '#2D639E', belly: '#DCE4EC', steel: '#D2DCE6', gold: '#E5B754', cloth: '#B83242', leather: '#3D2B22', horn: '#EFE3CA', gem: '#FFD166' },
        obsidian_vanguard: { scales: '#353B48', belly: '#7C8494', steel: '#4D5666', gold: '#C88D48', cloth: '#7A2438', leather: '#262930', horn: '#C8C2B8', gem: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_oath;
    const gemHex = resolveHex(accentColor, pal.gem);
    const hasCape = pauldronsTier >= 2 && roleProfile.recommendCape !== false;

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        rEye: 0.064 * 0.42 * S,
        rNeck: 0.060 * S,
        pelvisD: 0.22 * S
    });

    const matScales = makeMat('mat_dragon_scales', 'organic_skin', { color: pal.scales, roughness: 0.44, metalness: 0.04, microKind: 'scales' });
    const matBelly = makeMat('mat_dragon_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, microKind: 'scales' });
    const matSteel = makeMat('mat_paladin_steel', 'primary_surface', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matGold = makeMat('mat_paladin_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matCloth = makeMat('mat_paladin_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_paladin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matHorn = makeMat('mat_dragon_horn', 'secondary_trim', { color: pal.horn, roughness: 0.52, metalness: 0.03, microKind: 'horn_bone' });
    const matGem = makeMat('mat_oath_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_paladin_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const r = i % 2 === 0 ? w * 0.32 : w * 0.13;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35, dayEmissive: gemHex, dayEmissiveIntensity: 0.12, nightEmissive: gemHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_oath;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_dragon_scales) matByName.mat_dragon_scales.color.set(p.scales);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_paladin_steel) matByName.mat_paladin_steel.color.set(p.steel);
        if (matByName.mat_paladin_gold) matByName.mat_paladin_gold.color.set(p.gold);
        if (matByName.mat_paladin_cloth) matByName.mat_paladin_cloth.color.set(p.cloth);
        if (matByName.mat_paladin_leather) matByName.mat_paladin_leather.color.set(p.leather);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_oath_gem) {
            matByName.mat_oath_gem.color.set(g);
            setDayEmissive(matByName.mat_oath_gem, g, 0.30);
            setNightEmissive(matByName.mat_oath_gem, g, 1.45);
        }
        if (matByName.mat_paladin_crest_decal) {
            setDayEmissive(matByName.mat_paladin_crest_decal, g, 0.12);
            setNightEmissive(matByName.mat_paladin_crest_decal, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, L.pelvisD), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSteel);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matScales));
    trunk.torsoPivot.add(torsoMesh);

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.93, { clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_surcoat', surcoatGeo, matCloth)));
    surcoatGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.009 * S, thickness: 0.020 * S }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('paladin_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.005 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.026 * S, 0.010 * S, 2, 2.4), 0.14);
    const buckleMesh = makeMesh('paladin_belt_buckle', buckleGeo, matGold);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const crestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.010 * S);
    const crestDiscGeo = makeLatheProfile([[0, -0.008 * S], [0.054 * S, -0.008 * S], [0.058 * S, 0], [0.052 * S, 0.012 * S], [0, 0.012 * S]], 18);
    const crestDisc = markNamedPart(makeMesh('chest_oath_medallion', crestDiscGeo, matGold));
    crestDisc.rotation.x = Math.PI * 0.5;
    crestDisc.position.set(crestPos[0], trunk.toUpperTorsoY(crestPos[1]), crestPos[2]);
    trunk.upperTorsoHost.add(crestDisc);
    crestDiscGeo.dispose();

    mountSurfaceDecal('chest_oath_decal', crestDisc, matCrestDecal, [0.092 * S, 0.092 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [crestPos[0], trunk.toUpperTorsoY(crestPos[1]), crestPos[2] + 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 0, bobAmpMeters: 0, bobHz: 0 }
    });
    const coreGemGeo = makeRoundedBox(0.028 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.2);
    const coreGem = makeMesh('oath_core_gem', coreGemGeo, matGem, false);
    coreGem.rotation.z = Math.PI * 0.25;
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.88, 0.02 * S],
        [-L.torsoW * 0.42, 0.11 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.042 * S, strapWidth: 0.038 * S, strapThick: 0.011 * S, inBackMountSpace: false }
    );
    const bandolier = markNamedPart(makeMesh('oath_bandolier', strapGeo, matLeather));
    trunk.torsoPivot.add(bandolier);
    strapGeo.dispose();

    const claspAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, 0.36, 0.014 * S);
    const claspGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const claspMesh = makeMesh('bandolier_reliquary_clasp', claspGeo, matGold);
    claspMesh.position.set(claspAnchor[0], claspAnchor[1], claspAnchor[2]);
    claspMesh.rotation.y = 0.36;
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.46, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.075 * S, 0.095 * S, 0.052 * S, 0.012 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('oath_tome_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.025 * S, pouchPos[2]);
    pouchMesh.rotation.set(0, -Math.PI * 0.46, 0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchLockGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const pouchLock = makeMesh('oath_tome_clasp', pouchLockGeo, matGold);
    pouchLock.position.set(0, 0.008 * S, 0.028 * S);
    pouchMesh.add(pouchLock);
    pouchLockGeo.dispose();

    const tabardGeo = makeSubdividedSheet(0.145 * S, 0.30 * S, 0.014 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.78, bottomWidthRatio: 1.08, curveZ: 0.022 * S, wrapCurvX: 0.9, centered: false
    });
    const frontTabard = markNamedPart(makeMesh('paladin_front_tabard', tabardGeo, matCloth));
    frontTabard.position.set(0, 0.05 * S, L.pelvisD * 0.5 + 0.022 * S);
    trunk.hipsPivot.add(frontTabard);
    tabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.142 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    const tabardTrim = makeMesh('paladin_tabard_hem_trim', tabardTrimGeo, matGold);
    tabardTrim.position.set(0, -0.275 * S, 0.020 * S);
    frontTabard.add(tabardTrim);
    tabardTrimGeo.dispose();

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.008 * S);
    const backReliquaryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.17 * S, 0.048 * S, 0.014 * S, 2, 2.4), 0.12);
    const backReliquary = markNamedPart(makeMesh('back_oath_reliquary', backReliquaryGeo, matSteel));
    backReliquary.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.012 * S);
    trunk.upperTorsoHost.add(backReliquary);
    backReliquaryGeo.dispose();

    const backTrimGeo = makeRoundedBox(0.046 * S, 0.14 * S, 0.058 * S, 0.008 * S, 2, 2.4);
    const backTrim = makeMesh('back_reliquary_crest', backTrimGeo, matGold);
    backTrim.position.set(0, 0, -0.006 * S);
    backReliquary.add(backTrim);
    backTrimGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(L.rNeck * 0.94, L.rNeck * 1.06, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matScales);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rNeck * 1.15, 0], [L.rNeck * 1.62, 0.018 * S],
        [L.rNeck * 1.54, 0.056 * S], [L.rNeck * 1.24, 0.062 * S], [0, 0.054 * S]
    ], 16), 0.12);
    const gorgetMesh = markNamedPart(makeMesh('paladin_gorget', gorgetGeo, matGold));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0.008 * S);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matScales));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.scales, skinMat: matScales
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 23, elevationDeg: -3, normalOffset: -L.rEye * 0.22 });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matScales, nose: matBelly, lip: matLeather
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: gemHex
    });

    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.012 * S, 0.14 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hStart = evalVinylHeadPoint(L.headH, sgn * 34, 46, -0.014 * S);
        const hMid1 = evalVinylHeadPoint(L.headH, sgn * 50, 56, 0.068 * S);
        const hMid2 = evalVinylHeadPoint(L.headH, sgn * 72, 52, 0.145 * S);
        const hTip = [hMid2[0] + sgn * 0.036 * S, hMid2[1] + 0.052 * S, hMid2[2] - 0.105 * S];
        const hornGeo = makeTaperedTube([hStart, hMid1, hMid2, hTip], [0.032 * S, 0.025 * S, 0.016 * S, 0.005 * S], 12, 8);
        const hornMesh = markNamedPart(makeMesh(`dragon_horn_${tag}`, hornGeo, matHorn));
        hornMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hornMesh);
        hornGeo.dispose();

        const frillStart = evalVinylHeadPoint(L.headH, sgn * 72, 6, -0.010 * S);
        const frillMid = evalVinylHeadPoint(L.headH, sgn * 96, 2, 0.048 * S);
        const frillTip = [frillMid[0] + sgn * 0.024 * S, frillMid[1] - 0.012 * S, frillMid[2] - 0.072 * S];
        const frillGeo = makeTaperedTube([frillStart, frillMid, frillTip], [0.020 * S, 0.014 * S, 0.004 * S], 8, 6);
        const frillMesh = makeMesh(`dragon_cheek_frill_${tag}`, frillGeo, matHorn);
        frillMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(frillMesh);
        frillGeo.dispose();
    }

    if (headgearStyle === 'paladin_helm') {
        const helmCfg = {
            style: 'open_face',
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 28,
            faceBotElevDeg: -40,
            crownRidge: 0.018 * S,
            browPeak: 0.014 * S,
            expand: 1.075,
            wallThick: 0.018 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('paladin_open_helm', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crownPts = [-66, -38, -14, 0, 14, 38, 66].map((az) => evalVinylHeadPoint(L.headH, az, 33, 0.028 * S));
        const crownBandGeo = makeTaperedTube(crownPts, [0.012 * S, 0.015 * S, 0.018 * S, 0.022 * S, 0.018 * S, 0.015 * S, 0.012 * S], 14, 6, { profile: 'ribbon', aspect: 1.4 });
        const crownBand = makeMesh('helm_gold_brow_band', crownBandGeo, matGold);
        crownBand.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 36, 0.036 * S);
        const browGemGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.2);
        const browGem = makeMesh('helm_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPos[0], L.headH * 0.46 + browGemPos[1], browGemPos[2]);
        browGem.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else {
        for (const [idx, elev] of [62, 42, 20].entries()) {
            const cPos = evalVinylHeadPoint(L.headH, 180, elev, 0.004 * S);
            const ridgeGeo = makeRoundedBox(0.026 * S, 0.046 * S - idx * 0.006 * S, 0.048 * S, 0.007 * S, 2, 2.3);
            const ridgeMesh = makeMesh(`dragon_crest_scale_${idx + 1}`, ridgeGeo, matHorn);
            ridgeMesh.position.set(cPos[0], L.headH * 0.46 + cPos[1], cPos[2] - 0.012 * S);
            ridgeMesh.rotation.x = -0.35 - idx * 0.22;
            trunk.headPivot.add(ridgeMesh);
            ridgeGeo.dispose();
        }
        if (headgearStyle === 'horned_crest') {
            const circPts = [-72, -44, -18, 0, 18, 44, 72].map((az) => evalVinylHeadPoint(L.headH, az, 32, 0.012 * S));
            const circGeo = makeTaperedTube(circPts, [0.009 * S, 0.012 * S, 0.015 * S, 0.019 * S, 0.015 * S, 0.012 * S, 0.009 * S], 14, 6, { profile: 'ribbon', aspect: 1.5 });
            const circMesh = markNamedPart(makeMesh('paladin_brow_circlet', circGeo, matGold));
            circMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(circMesh);
            circGeo.dispose();

            const gemPos = evalVinylHeadPoint(L.headH, 0, 34, 0.022 * S);
            const browGemGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.2);
            const browGem = makeMesh('circlet_radiant_gem', browGemGeo, matGem, false);
            browGem.position.set(gemPos[0], L.headH * 0.46 + gemPos[1], gemPos[2]);
            browGem.rotation.z = Math.PI * 0.25;
            trunk.headPivot.add(browGem);
            browGemGeo.dispose();
        }
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, -0.015 * S, -(L.pelvisD * 0.44)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 25], y: [-35, 35] }
    });
    const tailPts = [
        [0, 0.01 * S, 0.04 * S],
        [0, -0.03 * S, -0.14 * S],
        [0.02 * S, -0.09 * S, -0.32 * S],
        [0.05 * S, -0.05 * S, -0.50 * S]
    ];
    const tailRig = makeSkinnedTube('dragon_tail', tailPts, [0.068 * S, 0.050 * S, 0.032 * S, 0.012 * S], matScales, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 14, radialSeg: 10
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-18, 22], y: [-28, 28] }
        });
        const scSize = (0.036 - i * 0.007) * S;
        const scGeo = makeRoundedBox(0.018 * S, scSize, scSize * 1.15, 0.005 * S, 2, 2.2);
        const scMesh = makeMesh(`tail_ridge_scale_${i + 1}`, scGeo, matHorn);
        scMesh.position.set(0, (0.042 - i * 0.010) * S, -0.04 * S);
        scMesh.rotation.x = -0.35;
        tailRig.bones[i].add(scMesh);
        scGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matScales, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.062 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, {
            ...arm.jointSpecs.upper,
            limitsDeg: { x: [-105, 55], y: [-50, 50], z: side === 'l' ? [-20, 95] : [-95, 20] }
        });
        registerJoint(arm.lowerBone, {
            ...arm.jointSpecs.lower,
            limitsDeg: { x: [-98, 0] }
        });

        const rerebraceGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.72, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, rerebraceGeo, matSteel));
        rerebraceGeo.dispose();

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { segment: 'lower', clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S }), 0.12);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matSteel)));
        vambraceGeo.dispose();

        const elbowCopGeo = makeRoundedBox(0.062 * S, 0.064 * S, 0.056 * S, 0.014 * S, 2, 2.3);
        const elbowCop = makeMesh(`elbow_cop_${side}`, elbowCopGeo, matGold);
        elbowCop.position.set(sgn * 0.014 * S, 0, -0.026 * S);
        arm.lowerAttachFrame.add(elbowCop);
        elbowCopGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSteel, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.040 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.132 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeRoundedBox(pW * 0.92, 0.020 * S, pH * 0.84, 0.008 * S, 2, 2.4);
            const rimMesh = makeMesh(`pauldron_rim_${side}`, rimGeo, matGold);
            rimMesh.position.set(sgn * (pW * 0.42), -0.018 * S, 0);
            rimMesh.rotation.z = -sgn * 0.42;
            pPivot.add(rimMesh);
            rimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeBeveledExtrude([[0, 0], [0.068 * S, 0.018 * S], [0.095 * S, 0.082 * S], [0.032 * S, 0.064 * S], [-0.010 * S, 0.020 * S]], 0.016 * S, 0.004 * S);
                const finMesh = makeMesh(`pauldron_wing_fin_${side}`, finGeo, matGold);
                finMesh.position.set(sgn * (pW * 0.24), 0.036 * S, 0);
                if (sgn < 0) finMesh.rotation.y = Math.PI;
                pPivot.add(finMesh);
                finGeo.dispose();

                const pGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.2);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.46), 0.022 * S, pH * 0.38);
                pGem.rotation.z = Math.PI * 0.25;
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-26, 26], y: [-18, 18], z: [-16, 16] }
        });
        registerJoint(leg.lowerBone, {
            ...leg.jointSpecs.lower,
            limitsDeg: { x: [0, 95] }
        });

        const cuisseGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.008 * S });
        leg.upperAttachFrame.add(makeMesh(`cuisse_${side}`, cuisseGeo, matSteel));
        cuisseGeo.dispose();

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.68, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S }), 0.12);
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_${side}`, greaveGeo, matSteel)));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.078 * S, 0.058 * S, 0.016 * S, 2, 2.3), 0.14);
        const kneeMesh = makeMesh(`knee_poleyn_${side}`, kneeGeo, matGold);
        kneeMesh.position.set(0, 0, 0.048 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matSteel, sole: matLeather, hardware: matGold }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.68 * S, flareZ: -0.11 * S, extraBackClearance: 0.032 * S, claspMat: matGold
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.56)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.11 * S, 0.04 * S, -0.02 * S], [0.25, 0, 0], {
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