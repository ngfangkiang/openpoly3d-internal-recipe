// Asset: gargoyle_stone_sentinel_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi Gothic Stone Sentinel
// Hero Asymmetry: Diagonal relic bandolier + chest seal, chipped right horn, single right hip relic pouch

export const meta = {
    id: 'gargoyle_stone_sentinel_knight',
    name: 'Gargoyle Stone-Sentinel Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_wings'],
    sceneTags: ['character', 'knight', 'paladin', 'gargoyle', 'stone_sentinel', 'gothic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_granite', options: ['cathedral_granite', 'obsidian_basalt', 'moss_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_helm', options: ['horned_helm', 'sentinel_crown', 'bare_gargoyle'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cathedral Sentinel', values: { colorway: 'cathedral_granite', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Gargoyle', values: { colorway: 'moss_limestone', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'bare_gargoyle', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Arch-Sentinel Titan', values: { colorway: 'cathedral_granite', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Obsidian Nightwatch', values: { colorway: 'obsidian_basalt', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'sentinel_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Moss Spire Warden', values: { colorway: 'moss_limestone', accentColor: '#FF3B6B', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'bare_gargoyle', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_stone_greatsword', 'cathedral_tower_shield', 'gargoyle_rooftop_brazier', 'gothic_belltower_keep'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeCurvedPatch,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeSkinnedTube, makeBackMountWingChain, makeSkinnedWingMembrane,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_granite', 'obsidian_basalt', 'moss_limestone'], 'cathedral_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_helm', 'sentinel_crown', 'bare_gargoyle'], 'horned_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        cathedral_granite: {
            stone: '#7A828E', armor: '#4A5260', metal: '#D4A24C',
            cloth: '#9E2F3D', leather: '#3E322C', horn: '#5B5F68',
            membrane: '#5D6572', rune: '#FF9E2C'
        },
        obsidian_basalt: {
            stone: '#464C58', armor: '#2B303B', metal: '#98A6B8',
            cloth: '#2F4C7A', leather: '#22252D', horn: '#323742',
            membrane: '#363C47', rune: '#00E5FF'
        },
        moss_limestone: {
            stone: '#8E9184', armor: '#5A6258', metal: '#C99D52',
            cloth: '#3B6E4C', leather: '#4A3A28', horn: '#6A6D60',
            membrane: '#6B7366', rune: '#3FB950'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.cathedral_granite;
    const runeHex = resolveHex(accentColor, pal.rune);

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
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        hasWings: pauldronsTier >= 2,
        wingScale: S * (pauldronsTier === 3 ? 1.04 : 0.86),
        tailLen: 0.44 * S
    });

    const matStone = makeMat('mat_gargoyle_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_sentinel_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.54, metalness: 0.30, microKind: 'stone', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_sentinel_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matCloth = makeMat('mat_sentinel_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_sentinel_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matHorn = makeMat('mat_gargoyle_horn', 'organic_skin', {
        color: pal.horn, roughness: 0.44, metalness: 0.05, microKind: 'horn_bone', aoBottom: 0.72
    });
    const matMembrane = makeMat('mat_wing_membrane', 'primary_surface', {
        color: pal.membrane, roughness: 0.82, metalness: 0.02, microKind: 'stone', side: THREE.DoubleSide
    });
    const matRune = makeMat('mat_sentinel_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.32,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_sentinel_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B303B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.24, cy + Math.sin(a) * rad * 0.24);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.74, cy + Math.sin(a) * rad * 0.74);
            ctx.stroke();
        }
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.34);
        ctx.lineTo(cx + rad * 0.22, cy);
        ctx.lineTo(cx, cy + rad * 0.34);
        ctx.lineTo(cx - rad * 0.22, cy);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35,
        emissive: runeHex, emissiveIntensity: nightMode ? 0.95 : 0.20,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_granite;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_gargoyle_stone) matByName.mat_gargoyle_stone.color.set(p.stone);
        if (matByName.mat_sentinel_armor) matByName.mat_sentinel_armor.color.set(p.armor);
        if (matByName.mat_sentinel_metal) matByName.mat_sentinel_metal.color.set(p.metal);
        if (matByName.mat_sentinel_cloth) matByName.mat_sentinel_cloth.color.set(p.cloth);
        if (matByName.mat_sentinel_leather) matByName.mat_sentinel_leather.color.set(p.leather);
        if (matByName.mat_gargoyle_horn) matByName.mat_gargoyle_horn.color.set(p.horn);
        if (matByName.mat_wing_membrane) matByName.mat_wing_membrane.color.set(p.membrane);
        if (matByName.mat_sentinel_rune) {
            matByName.mat_sentinel_rune.color.set(r);
            setDayEmissive(matByName.mat_sentinel_rune, r, 0.32);
            setNightEmissive(matByName.mat_sentinel_rune, r, 1.45);
        }
        if (matByName.mat_sentinel_crest_decal) {
            setDayEmissive(matByName.mat_sentinel_crest_decal, r, 0.20);
            setNightEmissive(matByName.mat_sentinel_crest_decal, r, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matArmor);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('gargoyle_torso', torsoSpec.makeTorsoGeo(), matStone));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('sentinel_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.45, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.020 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('sentinel_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const chestMedallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const chestBezelGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.060 * S, 0.008 * S], [0.054 * S, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const chestBezel = makeMesh('chest_crest_bezel', chestBezelGeo, matMetal);
    chestBezel.rotation.x = Math.PI * 0.5;
    chestBezel.position.set(chestMedallionPos[0], trunk.toUpperTorsoY(chestMedallionPos[1]), chestMedallionPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(chestBezel);
    chestBezelGeo.dispose();

    mountSurfaceDecal('chest_crest_sigil', chestBezel, matCrestDecal, [0.092 * S, 0.092 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.138 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('sentinel_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.003 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.072 * S, 0.064 * S, 0.024 * S, 0.009 * S, 2, 2.4)), 0.14);
    const buckleFrame = makeMesh('belt_keystone_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.030 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.2)), 0.10);
    const buckleGem = makeMesh('belt_rune_gem', buckleGemGeo, matRune, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.58, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.12, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.038 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('relic_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const sealPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.42, 0.016 * S);
    const sealGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S], [0.022 * S, 0.015 * S], [0, 0.015 * S]
    ], 12);
    const chestSeal = makeMesh('bandolier_seal_clasp', sealGeo, matMetal);
    chestSeal.rotation.set(Math.PI * 0.5, 0, -0.35);
    chestSeal.position.set(sealPos[0], sealPos[1], sealPos[2]);
    trunk.torsoPivot.add(chestSeal);
    sealGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.42, 0.020 * S);
    const hipPouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.056 * S, 0.014 * S, 2, 2.4);
    const hipPouch = makeMesh('hip_relic_pouch_r', hipPouchGeo, matLeather);
    hipPouch.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    hipPouch.rotation.y = -Math.PI * 0.42;
    trunk.torsoPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.2);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(0, 0.012 * S, 0.028 * S);
    hipPouch.add(pouchClasp);
    pouchClaspGeo.dispose();

    const frontTassetGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.135 * S, 0.165 * S, 0.022 * S, 0.007 * S, 2, 2.3, 0.82)), 0.12);
    const frontTasset = makeMesh('front_tabard_plate', frontTassetGeo, matCloth);
    frontTasset.position.set(0, -0.055 * S, pelvisD * 0.5 + 0.012 * S);
    frontTasset.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTasset);
    frontTassetGeo.dispose();

    const tassetTrimGeo = makeRoundedBox(0.118 * S, 0.022 * S, 0.026 * S, 0.005 * S, 2, 2.3);
    const tassetTrim = makeMesh('front_tabard_trim', tassetTrimGeo, matMetal);
    tassetTrim.position.set(0, -0.065 * S, 0.004 * S);
    frontTasset.add(tassetTrim);
    tassetTrimGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.102 * S, 0.018 * S], [0.088 * S, 0.044 * S],
        [0.066 * S, 0.048 * S], [0.064 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const gorgetMesh = makeMesh('sentinel_gorget', gorgetGeo, matMetal);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matStone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('gargoyle_head', makeVinylHead(L.headH, 20), matStone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, scleraColor: '#2B303B',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false,
            showEyelid: true, eyelidColor: pal.stone, skinMat: matStone
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matStone, nose: matStone, lip: matArmor
    }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 86, 4, -0.014 * S);
        const earPts = [
            [earRoot[0], earRoot[1] + L.headH * 0.46, earRoot[2]],
            [earRoot[0] + sgn * 0.065 * S, earRoot[1] + L.headH * 0.46 + 0.032 * S, earRoot[2] - 0.038 * S],
            [earRoot[0] + sgn * 0.118 * S, earRoot[1] + L.headH * 0.46 + 0.072 * S, earRoot[2] - 0.088 * S]
        ];
        const earGeo = bakeConvexEdgeHighlight(makeTaperedTube(earPts, [0.034 * S, 0.024 * S, 0.005 * S], 8, 8, {
            profile: 'blade_lock', aspect: 0.42, widthHint: [0, 1, 0]
        }), 0.12);
        trunk.headPivot.add(makeMesh(`gargoyle_ear_${tag}`, earGeo, matStone));
        earGeo.dispose();

        const hornLenScale = sgn < 0 ? 0.84 : 1.0;
        const hRoot = evalVinylHeadPoint(L.headH, sgn * 42, 46, -0.016 * S);
        const hPts = [
            [hRoot[0], hRoot[1] + L.headH * 0.46, hRoot[2]],
            [hRoot[0] + sgn * 0.055 * S, hRoot[1] + L.headH * 0.46 + 0.075 * S * hornLenScale, hRoot[2] - 0.035 * S],
            [hRoot[0] + sgn * 0.082 * S, hRoot[1] + L.headH * 0.46 + 0.145 * S * hornLenScale, hRoot[2] - 0.095 * S * hornLenScale],
            [hRoot[0] + sgn * 0.062 * S, hRoot[1] + L.headH * 0.46 + 0.195 * S * hornLenScale, hRoot[2] - 0.145 * S * hornLenScale]
        ];
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hPts, [0.034 * S, 0.026 * S, 0.016 * S, 0.005 * S], 12, 8, {
            profile: 'd_trim', aspect: 0.92
        }), 0.14);
        trunk.headPivot.add(markNamedPart(makeMesh(`gargoyle_horn_${tag}`, hornGeo, matHorn)));
        hornGeo.dispose();

        const rHornRing = 0.032 * S;
        const ringGeo = new THREE.TorusGeometry(rHornRing, 0.007 * S, 8, 12);
        const hornRing = makeMesh(`horn_ring_${tag}`, ringGeo, matMetal);
        hornRing.position.set(hPts[1][0], hPts[1][1] - 0.028 * S, hPts[1][2] + 0.012 * S);
        hornRing.rotation.set(Math.PI * 0.35, sgn * 0.32, 0);
        trunk.headPivot.add(hornRing);
        ringGeo.dispose();
    }

    if (headgearStyle === 'horned_helm') {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.07,
            crownExpand: 1.12,
            sideExpand: 1.08,
            backExpand: 1.09,
            wallThick: 0.022 * S,
            faceOpenHalfWDeg: 52,
            faceTopElevDeg: 20,
            faceBotElevDeg: -34,
            browPeak: 0.024 * S,
            browOverhang: 0.020 * S,
            crownRidge: 0.026 * S,
            cheekDropDeg: 28,
            napeDropDeg: 32
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('sentinel_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotOffsetY = 0.048 * S;
        const visorPivot = makeBonePivot('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + visorPivotOffsetY, 0], {
            role: 'visor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-52, 0] }
        });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'combat_goggle',
            visorThick: 0.012 * S,
            pivotOrigin: [0, visorPivotOffsetY, 0]
        });
        const visorMesh = markNamedPart(makeMesh('sentinel_visor', visorGeo, matMetal));
        visorPivot.add(visorMesh);
        visorGeo.dispose();
    } else if (headgearStyle === 'sentinel_crown') {
        const crownY = L.headH * 0.46 + L.headH * 0.27;
        const circletGeo = makeLatheProfile([
            [0.190 * S, 0], [0.214 * S, 0], [0.218 * S, 0.056 * S], [0.194 * S, 0.056 * S], [0.190 * S, 0]
        ], 20);
        const circlet = markNamedPart(makeMesh('sentinel_crown_band', circletGeo, matMetal));
        circlet.position.set(0, crownY, 0);
        trunk.headPivot.add(circlet);
        circletGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const ang = (i - 2) * 0.44;
            const spireH = (i === 2 ? 0.095 : (Math.abs(i - 2) === 1 ? 0.070 : 0.054)) * S;
            const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.036 * S, spireH, 0.022 * S, 0.006 * S, 2, 2.2, 0.48)), 0.14);
            const spire = makeMesh(`crown_merlon_${i}`, spireGeo, matArmor);
            spire.position.set(Math.sin(ang) * 0.205 * S, crownY + 0.048 * S + spireH * 0.45, Math.cos(ang) * 0.198 * S);
            spire.rotation.y = ang;
            trunk.headPivot.add(spire);
            spireGeo.dispose();
        }

        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.026 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.2)), 0.10);
        const crownGem = makeMesh('crown_rune_keystone', crownGemGeo, matRune, false);
        crownGem.position.set(0, crownY + 0.052 * S, 0.212 * S);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    } else {
        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 56, -0.008 * S),
            evalVinylHeadPoint(L.headH, 180, 82, 0.026 * S),
            evalVinylHeadPoint(L.headH, 180, 48, 0.028 * S),
            evalVinylHeadPoint(L.headH, 180, 12, 0.014 * S)
        ].map((p) => [p[0], p[1] + L.headH * 0.46, p[2]]);
        const crestGeo = bakeConvexEdgeHighlight(makeTaperedTube(crestPts, [0.012 * S, 0.028 * S, 0.024 * S, 0.010 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.45, widthHint: [1, 0, 0]
        }), 0.14);
        trunk.headPivot.add(markNamedPart(makeMesh('gargoyle_dorsal_crest', crestGeo, matArmor)));
        crestGeo.dispose();

        for (const sgn of [-1, 1]) {
            const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 16, 0.004 * S);
            const browGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.068 * S, 0.026 * S, 0.024 * S, 0.007 * S, 2, 2.3)), 0.12);
            const brow = makeMesh(`stone_brow_ridge_${sgn > 0 ? 'l' : 'r'}`, browGeo, matArmor);
            brow.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
            brow.rotation.set(0.18, sgn * 0.30, -sgn * 0.16);
            trunk.headPivot.add(brow);
            browGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matStone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.88,
            clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`sentinel_bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const elbowGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.044 * S, 0.052 * S, 0.042 * S, 0.012 * S, 2, 2.2)), 0.12);
        const elbowCap = makeMesh(`elbow_couter_${side}`, elbowGeo, matMetal);
        elbowCap.position.set(sgn * 0.044 * S, -0.01 * S, -0.022 * S);
        arm.lowerAttachFrame.add(elbowCap);
        elbowGeo.dispose();

        if (pauldronsTier === 3) {
            const finGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.018 * S, 0.115 * S, 0.056 * S, 0.005 * S, 2, 2.2, 0.55)), 0.14);
            const finMesh = makeMesh(`vambrace_fin_${side}`, finGeo, matMetal);
            finMesh.position.set(sgn * 0.062 * S, -L.lowerArmLen * 0.45, -0.012 * S);
            arm.lowerAttachFrame.add(finMesh);
            finGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matStone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.040 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.145 * S * (0.86 + pauldronsTier * 0.11);
            const pH = 0.155 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.76 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.72, 0.022 * S, 0.032 * S, 0.006 * S, 2, 2.3);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matMetal);
            trimMesh.position.set(sgn * (pW * 0.36), 0.044 * S, 0);
            trimMesh.rotation.z = -sgn * 0.40;
            pPivot.add(trimMesh);
            trimGeo.dispose();

            const studGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.024 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.2)), 0.10);
            const stud = makeMesh(`pauldron_rune_${side}`, studGeo, matRune, false);
            stud.position.set(sgn * (pW * 0.48), 0.028 * S, 0.046 * S);
            pPivot.add(stud);
            studGeo.dispose();

            if (pauldronsTier === 3) {
                const crestGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.024 * S, 0.115 * S, 0.095 * S, 0.007 * S, 2, 2.2, 0.52)), 0.15);
                const crest = makeMesh(`pauldron_wing_crest_${side}`, crestGeo, matMetal);
                crest.position.set(sgn * (pW * 0.24), 0.088 * S, -0.015 * S);
                crest.rotation.z = -sgn * 0.28;
                pPivot.add(crest);
                crestGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matStone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-24, 24], y: [-14, 14], z: side === 'l' ? [-12, 20] : [-20, 12] }
        });
        registerJoint(leg.lowerBone, {
            ...leg.jointSpecs.lower,
            limitsDeg: { x: [0, 95] }
        });

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.82,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`sentinel_greave_${side}`, greaveGeo, matArmor));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.068 * S, 0.074 * S, 0.044 * S, 0.014 * S, 2, 2.3)), 0.14);
        const kneeCap = makeMesh(`knee_poleyn_${side}`, kneeGeo, matMetal);
        kneeCap.position.set(0, -0.008 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeCap);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matLeather, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -pelvisD * 0.44], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-22, 28], y: [-35, 35] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, -0.06 * S, -L.tailLen * 0.34],
        [0, -0.09 * S, -L.tailLen * 0.72],
        [0, -0.02 * S, -L.tailLen]
    ];
    const tailRig = makeSkinnedTube('gargoyle_tail', tailPts, [0.042 * S, 0.032 * S, 0.022 * S, 0.014 * S], matStone, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 14, radialSeg: 8
    });
    const tailSpadeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.068 * S, 0.026 * S, 0.096 * S, 0.008 * S, 2, 2.2, 0.45)), 0.14);
    const tailSpade = makeMesh('tail_stone_spade', tailSpadeGeo, matArmor);
    tailSpade.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2] - 0.028 * S);
    tailRig.tipBone.add(tailSpade);
    tailSpadeGeo.dispose();

    if (L.hasWings) {
        const wingHubBone = makeBonePivot('wing_hub_pivot', trunk.upperTorsoHost, [
            0, trunk.toUpperTorsoY(L.torsoH * 0.70), -L.torsoD * 0.48
        ], {
            role: 'wing_hub', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-12, 18], y: [-14, 14] }
        });

        const dorsalPlateGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.18 * S, 0.20 * S, 0.056 * S, 0.014 * S, 2, 2.3)), 0.14);
        const dorsalPlate = markNamedPart(makeMesh('dorsal_wing_clasp', dorsalPlateGeo, matArmor));
        dorsalPlate.position.set(0, 0, -0.006 * S);
        wingHubBone.add(dorsalPlate);
        dorsalPlateGeo.dispose();

        const dorsalCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.044 * S, 0.072 * S, 0.024 * S, 0.008 * S, 2, 2.2)), 0.10);
        const dorsalCore = makeMesh('dorsal_rune_core', dorsalCoreGeo, matRune, false);
        dorsalCore.position.set(0, 0.010 * S, -0.032 * S);
        wingHubBone.add(dorsalCore);
        dorsalCoreGeo.dispose();

        for (const side of ['l', 'r']) {
            const chain = makeBackMountWingChain(side, wingHubBone, {
                space: 'humanoid_back',
                wingType: 'bat_dragon',
                scale: L.wingScale,
                scapulaHalfW: 0.075 * S,
                scapulaY: 0.02 * S,
                scapulaZ: -0.022 * S,
                humerusLength: 0.24 * L.wingScale,
                radiusLength: 0.27 * L.wingScale,
                manusLength: 0.22 * L.wingScale,
                foldAmount: 0.16
            });

            makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.024 * L.wingScale, 0.020 * L.wingScale], matStone, {
                embed: 0.015 * S, radialSeg: 8, parent: chain.shoulderHost
            });
            makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.020 * L.wingScale, 0.016 * L.wingScale], matStone, {
                embed: 0.015 * S, radialSeg: 8, parent: chain.elbowHost
            });

            const clawGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.022 * S, 0.064 * S, 0.026 * S, 0.006 * S, 2, 2.2, 0.35)), 0.14);
            const wingClaw = makeMesh(`wing_thumb_claw_${side}`, clawGeo, matMetal);
            wingClaw.position.set(0, 0.032 * S, 0.006 * S);
            wingClaw.rotation.x = 0.22;
            chain.wristHost.add(wingClaw);
            clawGeo.dispose();

            for (let fi = 0; fi < chain.fingerSparsInWrist.length; fi++) {
                const spar = chain.fingerSparsInWrist[fi];
                makeStrutBetween(`wing_spar_${side}_${fi}`, spar.start, spar.end, [
                    (spar.isLeadingEdge ? 0.016 : 0.012) * L.wingScale,
                    0.006 * L.wingScale
                ], spar.isLeadingEdge ? matArmor : matStone, {
                    embed: 0.010 * S, radialSeg: 6, parent: chain.wristHost
                });
            }

            makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
                parent: wingHubBone,
                scallopDepth: 0.18,
                camber: 0.055,
                curvesInRootBoneSpace: true,
                receiveShadow: false
            });
        }
    } else {
        const reliquaryGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.19 * S, 0.24 * S, 0.068 * S, 0.016 * S, 2, 2.3, 0.86)), 0.14);
        const reliquary = markNamedPart(makeMesh('back_stone_reliquary', reliquaryGeo, matArmor));
        reliquary.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.52);
        trunk.upperTorsoHost.add(reliquary);
        reliquaryGeo.dispose();

        const relGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.048 * S, 0.082 * S, 0.022 * S, 0.008 * S, 2, 2.2)), 0.10);
        const relGem = makeMesh('back_reliquary_rune', relGemGeo, matRune, false);
        relGem.position.set(0, 0.01 * S, -0.032 * S);
        reliquary.add(relGem);
        relGemGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.04 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_sentinel_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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