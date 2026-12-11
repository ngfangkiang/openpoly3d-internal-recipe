// Asset: foxkin_assassin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl Chibi Foxkin Assassin (biped_humanoid + articulated ears, fluffy skinned fox tail, cowl/mask/headband, kunai bandolier)

export const meta = {
    id: 'foxkin_assassin',
    name: 'Foxkin Assassin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'stealth_assassin'],
    sceneTags: ['character', 'assassin', 'foxkin', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_kitsune', options: ['crimson_kitsune', 'shadow_obsidian', 'snow_vulpine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_cowl', options: ['assassin_cowl', 'half_mask', 'open_ears'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Kitsune', values: { colorway: 'crimson_kitsune', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'assassin_cowl', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Cub Scout', values: { colorway: 'crimson_kitsune', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'open_ears', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Shadow Master', values: { colorway: 'shadow_obsidian', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'assassin_cowl', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Shinobi', values: { colorway: 'shadow_obsidian', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'half_mask', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Snow Vulpine', values: { colorway: 'snow_vulpine', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'half_mask', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['kitsune_twin_daggers', 'shadow_kunai_bandolier', 'fox_spirit_mask', 'moonlit_shrine_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeLoftSurface, makeSmoothBlob, makeDiamondBlade, bakeConvexEdgeHighlight, makeVinylHead,
        evalVinylHeadPoint, makeHoodShell, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_kitsune', 'shadow_obsidian', 'snow_vulpine'], 'crimson_kitsune');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['assassin_cowl', 'half_mask', 'open_ears'], 'assassin_cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_kitsune: {
            fur: '#D96B38', furLight: '#FFF2DF', earInner: '#F0A899',
            tunic: '#252A36', scarf: '#B83242', leather: '#3E2B22',
            metal: '#C8A252', steel: '#8B96A5', hair: '#2B252C', gem: '#FF3B6B'
        },
        shadow_obsidian: {
            fur: '#4A4E5C', furLight: '#D8DEE8', earInner: '#8B7A8E',
            tunic: '#1D212B', scarf: '#3C3566', leather: '#2A252C',
            metal: '#A8B2C0', steel: '#4B5362', hair: '#1E222B', gem: '#00E5FF'
        },
        snow_vulpine: {
            fur: '#EDEFF5', furLight: '#FFFFFF', earInner: '#F4B4B8',
            tunic: '#2B3B54', scarf: '#C93B4B', leather: '#4D3A30',
            metal: '#D4A24C', steel: '#B4C0CE', hair: '#3B3442', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_kitsune;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.33 * S * buildWidth, torsoD: 0.235 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        earLen: 0.195 * S, tailLen: 0.58 * S
    });

    const matFur = makeMat('mat_fox_fur', 'organic_skin', { color: pal.fur, roughness: 0.56, metalness: 0.02, aoMode: 'warm' });
    const matFurLight = makeMat('mat_fox_fur_light', 'primary_surface', { color: pal.furLight, roughness: 0.62, metalness: 0.02, aoMode: 'warm' });
    const matEarInner = makeMat('mat_fox_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.48, metalness: 0.02 });
    const matTunic = makeMat('mat_fox_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_fox_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_fox_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_fox_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matSteel = makeMat('mat_fox_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matHair = makeMat('mat_fox_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matGem = makeMat('mat_fox_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_kitsune_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.tunic;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.scarf;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy + h * 0.28);
        ctx2d.lineTo(cx - w * 0.24, cy - h * 0.04);
        ctx2d.lineTo(cx - w * 0.20, cy - h * 0.30);
        ctx2d.lineTo(cx - w * 0.06, cy - h * 0.14);
        ctx2d.lineTo(cx + w * 0.06, cy - h * 0.14);
        ctx2d.lineTo(cx + w * 0.20, cy - h * 0.30);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.04);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = gemHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - w * 0.14, cy - h * 0.01);
        ctx2d.lineTo(cx - w * 0.04, cy + h * 0.04);
        ctx2d.lineTo(cx - w * 0.12, cy + h * 0.06);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(cx + w * 0.14, cy - h * 0.01);
        ctx2d.lineTo(cx + w * 0.04, cy + h * 0.04);
        ctx2d.lineTo(cx + w * 0.12, cy + h * 0.06);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.24,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.08,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_kitsune;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_fox_fur_light) matByName.mat_fox_fur_light.color.set(p.furLight);
        if (matByName.mat_fox_ear_inner) matByName.mat_fox_ear_inner.color.set(p.earInner);
        if (matByName.mat_fox_tunic) matByName.mat_fox_tunic.color.set(p.tunic);
        if (matByName.mat_fox_scarf) matByName.mat_fox_scarf.color.set(p.scarf);
        if (matByName.mat_fox_leather) matByName.mat_fox_leather.color.set(p.leather);
        if (matByName.mat_fox_metal) matByName.mat_fox_metal.color.set(p.metal);
        if (matByName.mat_fox_steel) matByName.mat_fox_steel.color.set(p.steel);
        if (matByName.mat_fox_hair) matByName.mat_fox_hair.color.set(p.hair);
        if (matByName.mat_fox_gem) {
            matByName.mat_fox_gem.color.set(g);
            setDayEmissive(matByName.mat_fox_gem, g, 0.25);
            setNightEmissive(matByName.mat_fox_gem, g, 1.35);
        }
        if (matByName.decal_kitsune_crest) {
            setDayEmissive(matByName.decal_kitsune_crest, g, 0.08);
            setNightEmissive(matByName.decal_kitsune_crest, g, 0.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTunic);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTunic));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.013 * S, thickness: 0.015 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('assassin_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const chestGuardGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.88, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.015 * S
    });
    const chestGuard = markNamedPart(makeMesh('assassin_chest_guard', chestGuardGeo, matLeather));
    chestGuard.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestGuard);
    chestGuardGeo.dispose();

    mountSurfaceDecal('chest_kitsune_crest', chestGuard, decalCrest, [0.072 * S, 0.072 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.006 * S], conformToSurface: 'auto'
    });

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('assassin_obi', obiGeo, matScarf)));
    obiGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.058 * S, 0.050 * S, 0.020 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('obi_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const rGem = 0.016 * S;
    const gemGeo = new THREE.OctahedronGeometry(rGem, 1);
    const gemMesh = makeMesh('obi_spirit_gem', gemGeo, matGem, false);
    gemMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(gemMesh);
    gemGeo.dispose();

    const backObiPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, Math.PI, 0.004 * S);
    const obiKnotGeo = makeRoundedBox(0.095 * S, 0.052 * S, 0.036 * S, 0.014 * S, 2, 2.4);
    const obiKnot = makeMesh('obi_rear_knot', obiKnotGeo, matScarf);
    obiKnot.position.set(backObiPos[0], backObiPos[1], backObiPos[2] - 0.008 * S);
    trunk.torsoPivot.add(obiKnot);
    obiKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ribPts = [
            [sgn * 0.022 * S, backObiPos[1] - 0.012 * S, backObiPos[2] - 0.012 * S],
            [sgn * 0.048 * S, backObiPos[1] - 0.085 * S, backObiPos[2] - 0.028 * S],
            [sgn * 0.068 * S, backObiPos[1] - 0.155 * S, backObiPos[2] - 0.038 * S]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.016 * S, 0.019 * S, 0.012 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, -1] });
        trunk.torsoPivot.add(makeMesh(`obi_ribbon_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matScarf));
        ribGeo.dispose();
    }

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.88, 0.02 * S],
        [-L.torsoW * 0.42, 0.14 * S, 0.03 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('kunai_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const tFrac = 0.24 + i * 0.22;
        const kY = L.torsoH * (0.30 + tFrac * 0.50);
        const kAng = (0.32 - i * 0.34);
        const kPos = torsoSpec.evalOuterSurfaceAt(kY, kAng, 0.018 * S);
        const kunaiGrp = new THREE.Group();
        kunaiGrp.name = `bandolier_kunai_${i + 1}`;
        kunaiGrp.position.set(kPos[0], kPos[1], kPos[2]);
        kunaiGrp.rotation.set(0.08, kAng, -0.58);
        const kBladeGeo = makeDiamondBlade(0.064 * S, 0.014 * S, 0.018 * S, 0.005 * S, 0.35);
        const kBlade = makeMesh(`kunai_blade_${i + 1}`, kBladeGeo, matSteel);
        kBlade.position.set(0, -0.028 * S, 0);
        kunaiGrp.add(kBlade);
        kBladeGeo.dispose();
        const kRingGeo = new THREE.TorusGeometry(0.010 * S, 0.0028 * S, 6, 12);
        const kRing = makeMesh(`kunai_ring_${i + 1}`, kRingGeo, matMetal, false);
        kRing.position.set(0, 0.024 * S, 0);
        kunaiGrp.add(kRing);
        kRingGeo.dispose();
        trunk.torsoPivot.add(kunaiGrp);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.145 * S, 0.014 * S, 2.2 / Math.max(0.05, 0.11 * S), 0.8 / Math.max(0.05, 0.145 * S), { oval: 0.42 }), 0.10);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matLeather);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.008 * S), 0.01 * S, 0.01 * S);
        tasset.rotation.set(0.08, sgn * Math.PI * 0.5, sgn * 0.14);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const pouchGeo = makeRoundedBox(0.052 * S, 0.072 * S, 0.068 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = makeMesh('hip_utility_pouch_l', pouchGeo, matLeather);
    pouchMesh.position.set(pelvisW * 0.5 + 0.024 * S, 0.055 * S, 0.015 * S);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(pelvisW * 0.5 + 0.050 * S, 0.058 * S, 0.015 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.060 * S, 0], [0.076 * S, 0.006 * S], [0.080 * S, 0.028 * S],
        [0.072 * S, 0.044 * S], [0.062 * S, 0.042 * S], [0.060 * S, 0]
    ], 18);
    const collarMesh = makeMesh('shinobi_neck_collar', collarGeo, matTunic);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.42 });
        const blushMesh = makeMesh(`cheek_blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();

        const tuftPt = evalVinylHeadPoint(L.headH, sgn * 68, -16, -0.008 * S);
        const tuftGeo = makeLoftSurface([
            [0, 0, 0],
            [sgn * 0.036 * S, -0.008 * S, 0.008 * S],
            [sgn * 0.066 * S, -0.018 * S, 0.004 * S]
        ], [
            { t: 0, profile: 'circle', scaleX: 0.032 * S, scaleY: 0.026 * S },
            { t: 0.55, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.018 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.004 * S, scaleY: 0.003 * S }
        ], { tubularSeg: 8, radialSeg: 10, smoothCapNormals: true });
        const tuftMesh = makeMesh(`fox_cheek_tuft_${side}`, tuftGeo, matFurLight);
        tuftMesh.position.set(tuftPt[0], tuftPt[1] + L.headH * 0.46, tuftPt[2]);
        trunk.headPivot.add(tuftMesh);
        tuftGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matHair }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: headgearStyle === 'half_mask' ? 'none' : 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, {
        hasAhoge: headgearStyle !== 'assassin_cowl',
        underHelmet: headgearStyle === 'assassin_cowl'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 48, 56, -0.016 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: sgn > 0 ? [-15, 30] : [-30, 15] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [-0.14, sgn * 0.24, -sgn * 0.30] });

        const earOuterGeo = makeLoftSurface([
            [0, 0, 0],
            [0, L.earLen * 0.42, 0.006 * S],
            [0, L.earLen * 0.78, 0.002 * S],
            [0, L.earLen, -0.008 * S]
        ], [
            { t: 0, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.032 * S },
            { t: 0.42, profile: 'circle', scaleX: 0.038 * S, scaleY: 0.022 * S },
            { t: 0.78, profile: 'circle', scaleX: 0.022 * S, scaleY: 0.013 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.005 * S, scaleY: 0.004 * S }
        ], { tubularSeg: 10, radialSeg: 12, smoothCapNormals: true });
        earOffset.add(markNamedPart(makeMesh(`fox_ear_outer_${side}`, earOuterGeo, matFur)));
        earOuterGeo.dispose();

        const earTipGeo = makeLoftSurface([
            [0, L.earLen * 0.64, 0.004 * S],
            [0, L.earLen * 0.86, -0.002 * S],
            [0, L.earLen * 1.03, -0.010 * S]
        ], [
            { t: 0, profile: 'circle', scaleX: 0.029 * S, scaleY: 0.017 * S },
            { t: 0.6, profile: 'circle', scaleX: 0.018 * S, scaleY: 0.011 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.004 * S, scaleY: 0.003 * S }
        ], { tubularSeg: 6, radialSeg: 10, smoothCapNormals: true });
        earOffset.add(makeMesh(`fox_ear_tip_${side}`, earTipGeo, matHair));
        earTipGeo.dispose();

        const earInnerGeo = makeLoftSurface([
            [0, L.earLen * 0.14, 0.014 * S],
            [0, L.earLen * 0.48, 0.016 * S],
            [0, L.earLen * 0.74, 0.011 * S]
        ], [
            { t: 0, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.010 * S },
            { t: 0.55, profile: 'circle', scaleX: 0.020 * S, scaleY: 0.008 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.006 * S, scaleY: 0.004 * S }
        ], { tubularSeg: 6, radialSeg: 8, smoothCapNormals: true });
        earOffset.add(makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matEarInner));
        earInnerGeo.dispose();

        if (side === 'l') {
            const rEarRing = 0.014 * S;
            const cuffGeo = new THREE.TorusGeometry(rEarRing, 0.0038 * S, 6, 12);
            const cuffMesh = makeMesh('fox_ear_cuff_l', cuffGeo, matMetal, false);
            cuffMesh.position.set(0.032 * S, L.earLen * 0.42, 0.006 * S);
            cuffMesh.rotation.set(0, Math.PI * 0.5, 0.2);
            earOffset.add(cuffMesh);
            cuffGeo.dispose();
        }
    }

    if (headgearStyle === 'assassin_cowl') {
        const cowlGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', expand: 1.07, crownExpand: 1.09, sideExpand: 1.07,
            faceOpenHalfWDeg: 54, browPeak: 0.032 * S, browOverhang: 0.024 * S,
            tailLength: 0.16 * S, neckDrapeDrop: 0.05 * S
        });
        const cowlMesh = markNamedPart(makeMesh('assassin_cowl', cowlGeo, matTunic));
        cowlMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(cowlMesh);
        cowlGeo.dispose();

        const trimPts = [];
        for (let i = -4; i <= 4; i++) {
            const az = i * 13;
            const el = 34 - Math.abs(i) * 11;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.028 * S);
            trimPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const cowlTrimGeo = makeTaperedTube(trimPts, 0.008 * S, 16, 6, { profile: 'd_trim' });
        trunk.headPivot.add(makeMesh('assassin_cowl_trim', cowlTrimGeo, matScarf));
        cowlTrimGeo.dispose();
    } else if (headgearStyle === 'half_mask') {
        const maskPt = evalVinylHeadPoint(L.headH, 0, -24, 0.015 * S);
        const maskGeo = makeCurvedPatch(0.18 * S, 0.125 * S, 0.014 * S, 4.4 / Math.max(0.06, 0.18 * S), 1.6 / Math.max(0.05, 0.125 * S), { oval: 0.45 });
        const maskMesh = markNamedPart(makeMesh('shinobi_half_mask', maskGeo, matTunic));
        maskMesh.position.set(maskPt[0], maskPt[1] + L.headH * 0.46, maskPt[2]);
        maskMesh.rotation.x = 0.16;
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();

        const bridgePt = evalVinylHeadPoint(L.headH, 0, -10, 0.022 * S);
        const bridgeGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.5);
        const bridgeMesh = makeMesh('mask_nose_plate', bridgeGeo, matMetal);
        bridgeMesh.position.set(bridgePt[0], bridgePt[1] + L.headH * 0.46, bridgePt[2]);
        trunk.headPivot.add(bridgeMesh);
        bridgeGeo.dispose();

        const maskStudGeo = new THREE.OctahedronGeometry(0.008 * S, 0);
        const maskStud = makeMesh('mask_rune_stud', maskStudGeo, matGem, false);
        maskStud.position.set(bridgePt[0], bridgePt[1] + L.headH * 0.46, bridgePt[2] + 0.009 * S);
        trunk.headPivot.add(maskStud);
        maskStudGeo.dispose();
    } else {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = (i / 16) * 360 - 180;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.014 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 24, 6, { profile: 'strap', aspect: 0.45, closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('shinobi_headband', bandGeo, matScarf)));
        bandGeo.dispose();

        const platePt = evalVinylHeadPoint(L.headH, 0, 26, 0.022 * S);
        const plateGeo = makeRoundedBox(0.082 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const plateMesh = makeMesh('headband_steel_plate', plateGeo, matSteel);
        plateMesh.position.set(platePt[0], platePt[1] + L.headH * 0.46, platePt[2]);
        plateMesh.rotation.x = -0.22;
        trunk.headPivot.add(plateMesh);
        plateGeo.dispose();
    }

    const tailRootPos = [0, 0.045 * S, -(Math.max(hipSlice.rz, 0.10 * S) - 0.012 * S)];
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, tailRootPos, {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 35], y: [-45, 45], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, 0.02 * S, -L.tailLen * 0.26],
        [0, 0.11 * S, -L.tailLen * 0.56],
        [0, 0.25 * S, -L.tailLen * 0.80],
        [0, 0.36 * S, -L.tailLen * 0.96]
    ];
    const tailRadii = [0.038 * S, 0.078 * S, 0.098 * S, 0.072 * S, 0.024 * S];
    const tailRig = makeSkinnedTube('fox_fluffy_tail', tailPts, tailRadii, matFur, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, pinRoot: true,
        tubularSeg: 20, radialSeg: 12, normalHint: [0, 1, 0]
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-18, 28], y: [-35, 35], z: [-20, 20] }
        });
    }
    const tailTipGeo = makeLatheProfile([
        [0, -0.02 * S], [0.046 * S, 0.005 * S], [0.042 * S, 0.048 * S],
        [0.026 * S, 0.092 * S], [0.008 * S, 0.125 * S], [0, 0.135 * S]
    ], 12);
    const tailTipMesh = makeMesh('fox_tail_white_tip', tailTipGeo, matFurLight);
    tailTipMesh.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailTipMesh.rotation.x = -0.62;
    tailRig.tipBone.add(tailTipMesh);
    tailTipGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`shinobi_bracer_${side}`, bracerGeo, matSteel));
        bracerGeo.dispose();

        const wrapGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.68, yEndFrac: 0.94, clearance: 0.017 * S, flareTop: 0.005 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_wrap_${side}`, wrapGeo, matScarf));
        wrapGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.115 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.018 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matSteel);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const pSubGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.78, 0.095 * S, 0.015 * S, 2.6 / Math.max(0.05, pW * 0.78), 1.3 / Math.max(0.05, 0.095 * S), { oval: 0.65 }), 0.10);
                const pSub = makeMesh(`pauldron_tier3_${side}`, pSubGeo, matMetal);
                pSub.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.52);
                pSub.position.set(sgn * (pW * 0.52), -0.018 * S, 0);
                pPivot.add(pSub);
                pSubGeo.dispose();

                const upperGuardGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.32, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
                arm.upperAttachFrame.add(makeMesh(`upper_arm_guard_${side}`, upperGuardGeo, matLeather));
                upperGuardGeo.dispose();
            }
        }
    }

    let legR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTunic, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.055 * S, rEnd: 0.047 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-25, 25], z: [-25, 25] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinGuardGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.14, yEndFrac: 0.56, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_guard_${side}`, shinGuardGeo, matSteel));
        shinGuardGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });

        if (side === 'r') {
            legR = leg;
            const strapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.56, clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', strapGeo, matLeather));
            strapGeo.dispose();

            const sheathGeo = makeRoundedBox(0.026 * S, 0.115 * S, 0.036 * S, 0.008 * S, 2, 2.4);
            const sheath = makeMesh('thigh_dagger_sheath_r', sheathGeo, matLeather);
            sheath.position.set(-0.072 * S, -L.upperLegLen * 0.45, 0.012 * S);
            leg.upperAttachFrame.add(sheath);
            sheathGeo.dispose();
        }
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', tailLen: 0.46 * S, tailFlareZ: -0.08 * S, tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.048 * S, 0.055 * S, 0.015 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (legR) {
        addSocket('thigh_holster_r', legR.upperAttachFrame, [-0.084 * S, -L.upperLegLen * 0.45, 0.012 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_foxkin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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