// Asset: astronaut_botanist | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Astronaut Botanist with Glass Terrarium Life-Support Backpack (Vinyl Chibi)
export const meta = {
    id: 'astronaut_botanist',
    name: 'Astronaut Botanist with Terrarium Backpack',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'emissive_state'],
    sceneTags: ['character', 'astronaut', 'botanist', 'scifi', 'terrarium', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_cream', options: ['orbital_cream', 'mars_terracotta', 'deep_nebula'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'eva_sealed', options: ['eva_sealed', 'eva_open', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Botanist', values: { colorway: 'orbital_cream', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'eva_sealed', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lab Barehead', values: { colorway: 'orbital_cream', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Mars Exo-Botanist', values: { colorway: 'mars_terracotta', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'eva_sealed', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Night', values: { colorway: 'deep_nebula', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'eva_open', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Explorer', values: { colorway: 'mars_terracotta', accentColor: '#FF9E2C', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'eva_open', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['botanical_sample_scanner', 'exoplanet_sprout_pod', 'orbital_greenhouse_dome', 'lunar_rover_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
        makeRecessedPanel, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_cream', 'mars_terracotta', 'deep_nebula'], 'orbital_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['eva_sealed', 'eva_open', 'bare_head'], 'eva_sealed');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        orbital_cream: {
            suit: '#EFECE4', trim: '#4B5866', cloth: '#3B8C5A', metal: '#D4A24C',
            skin: '#F4C6A8', hair: '#3B2820', foliage: '#56A846', wood: '#6E4726',
            soil: '#5A3A22', glass: '#AEE4FA', glow: '#3FB950', iris: '#2E6F40'
        },
        mars_terracotta: {
            suit: '#D87A4A', trim: '#3D4552', cloth: '#2E6F40', metal: '#E6B84C',
            skin: '#F2C1A0', hair: '#2B303C', foliage: '#68B852', wood: '#7A4F2B',
            soil: '#6E4726', glass: '#C7E8F3', glow: '#FF9E2C', iris: '#8C4B28'
        },
        deep_nebula: {
            suit: '#344055', trim: '#222936', cloth: '#2E7D6B', metal: '#B8C4D0',
            skin: '#E8BCA0', hair: '#262A34', foliage: '#3CC88C', wood: '#4F392A',
            soil: '#3E2D22', glass: '#8FD3F4', glow: '#00E5FF', iris: '#00A8CC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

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
        soleH: 0.044 * S,
        rDome: 0.115 * S,
        packH: 0.34 * S,
        packBaseY: 0.11 * S,
        packCenterZ: -(0.12 * S + 0.145 * S)
    });

    const matSuit = makeMat('mat_suit_primary', 'primary_surface', {
        color: pal.suit, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_suit_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.06, microKind: 'rubber'
    });
    const matCloth = makeMat('mat_botany_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matSkin = makeMat('mat_char_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.52, metalness: 0.0
    });
    const matHair = makeMat('mat_char_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72
    });
    const matSoil = makeMat('mat_soil_bed', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02
    });
    const matWood = makeMat('mat_sapling_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matFoliage = makeMat('mat_foliage_leaf', 'cloth_accent', {
        color: pal.foliage, roughness: 0.62, metalness: 0.02
    });
    const matGlass = makeMat('mat_glass_dome', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matChestHud = makeCanvasDecal('decal_chest_hud', (ctx, w, h) => {
        ctx.fillStyle = '#12202A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('O2 98%', 22, 54, w - 44);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('BIO-LAB', 22, 96, w - 44);
        const bars = [0.65, 0.88, 0.52, 0.94, 0.76];
        for (let i = 0; i < bars.length; i++) {
            const bh = Math.round(bars[i] * 92);
            ctx.fillStyle = i % 2 === 0 ? glowHex : '#56A846';
            ctx.fillRect(24 + i * 42, h - 22 - bh, 28, bh);
        }
    }, {
        size: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matMissionPatch = makeCanvasDecal('decal_botany_patch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = '#243B32';
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(w * 0.42, h * 0.46, w * 0.14, h * 0.22, -0.45, 0, Math.PI * 2);
        ctx.fillStyle = '#56A846';
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(w * 0.58, h * 0.46, w * 0.14, h * 0.22, 0.45, 0, Math.PI * 2);
        ctx.fillStyle = '#7ED957';
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('FLORA-01', w * 0.5, h * 0.80, w * 0.72);
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_suit_primary) matByName.mat_suit_primary.color.set(p.suit);
        if (matByName.mat_suit_trim) matByName.mat_suit_trim.color.set(p.trim);
        if (matByName.mat_botany_cloth) matByName.mat_botany_cloth.color.set(p.cloth);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.metal);
        if (matByName.mat_foliage_leaf) matByName.mat_foliage_leaf.color.set(p.foliage);
        if (matByName.mat_soil_bed) matByName.mat_soil_bed.color.set(p.soil);
        if (matByName.mat_glass_dome) matByName.mat_glass_dome.color.set(p.glass);
        if (matByName.mat_bio_glow) {
            matByName.mat_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_bio_glow, g, 0.30);
            setNightEmissive(matByName.mat_bio_glow, g, 1.45);
        }
        if (matByName.decal_chest_hud) {
            setDayEmissive(matByName.decal_chest_hud, g, 0.22);
            setNightEmissive(matByName.decal_chest_hud, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('eva_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.08 * S, L.torsoH * 0.92, {
        clearance: 0.013 * S, thickness: 0.015 * S, openFrontDeg: 28, lapelFlare: 0.012 * S, hemFlare: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('botany_vest', vestGeo, matCloth)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(makeMesh('eva_utility_belt', beltGeo, matTrim));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.050 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('eva_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    // Hero Asymmetry 1: Diagonal specimen sling across chest + right-hip seed pouch + left-hip trowel clip
    const slingStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.28, 0.008 * S);
    const slingEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -Math.PI * 0.42, 0.008 * S);
    const slingGeo = makeTorsoConformedStrap(torsoSpec, slingStart, slingEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.032 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('specimen_sling_strap', slingGeo, matTrim));
    slingGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.46, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.088 * S, 0.072 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('seed_sample_pouch', pouchGeo, matCloth));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, -0.18, -0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const claspGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('seed_pouch_clasp', claspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] - 0.028 * S, pouchPos[1] + 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    claspGeo.dispose();

    const trowelPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.012 * S);
    const trowelRingGeo = makeLatheProfile([
        [0, -0.012 * S], [0.024 * S, -0.012 * S], [0.026 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const trowelClip = makeMesh('hip_tool_mount', trowelRingGeo, matMetal);
    trowelClip.position.set(trowelPos[0], trowelPos[1], trowelPos[2]);
    trowelClip.rotation.z = Math.PI * 0.5;
    trunk.torsoPivot.add(trowelClip);
    trowelRingGeo.dispose();

    // Chest life-support telemetry box with recessed screen decal
    const chestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.65, 0, 0.006 * S);
    const chestBoxW = 0.135 * S;
    const chestBoxH = 0.105 * S;
    const chestBoxD = 0.044 * S;
    const chestBoxGeo = makeRecessedPanel(chestBoxW, chestBoxH, chestBoxD, 0.014 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
    const chestBox = markNamedPart(makeMesh('chest_life_support', chestBoxGeo, matSuit));
    chestBox.position.set(chestPos[0], trunk.toUpperTorsoY(chestPos[1]), chestPos[2] + chestBoxD * 0.35);
    trunk.upperTorsoHost.add(chestBox);
    chestBoxGeo.dispose();

    mountSurfaceDecal('chest_hud_screen', chestBox, matChestHud, [chestBoxW - 0.032 * S, chestBoxH - 0.032 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.003 * S, parent: trunk.upperTorsoHost
    });

    for (const sgn of [-1, 1]) {
        const knobGeo = makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.012 * S, 0.016 * S], [0.008 * S, 0.020 * S], [0, 0.020 * S]
        ], 10);
        const knobMesh = makeMesh(`chest_valve_${sgn > 0 ? 'l' : 'r'}`, knobGeo, matMetal);
        knobMesh.position.set(
            chestBox.position.x + sgn * (chestBoxW * 0.5 + 0.004 * S),
            chestBox.position.y - 0.018 * S,
            chestBox.position.z
        );
        knobMesh.rotation.z = -sgn * Math.PI * 0.5;
        trunk.upperTorsoHost.add(knobMesh);
        knobGeo.dispose();
    }

    // Neck bridge + sculpted brass EVA collar ring
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rCollarOuter = 0.118 * S;
    const collarGeo = makeLatheProfile([
        [0, -0.018 * S], [rCollarOuter * 0.94, -0.018 * S], [rCollarOuter, -0.004 * S],
        [rCollarOuter, 0.018 * S], [rCollarOuter * 0.88, 0.026 * S], [0, 0.026 * S]
    ], 20);
    const collarRing = markNamedPart(makeMesh('eva_neck_ring', collarGeo, matMetal));
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), 0.005 * S);
    trunk.upperTorsoHost.add(collarRing);
    collarGeo.dispose();

    // Head, Eyes, Blush & 6-Channel Facial Features
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, highlightStyle: 'anime_dual', showLash: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    // Headgear & Hair (strictly following underHelmet / sealed EVA rules)
    if (headgearStyle === 'bare_head') {
        const hair = buildStylizedHairstyle(L.headH, 'bob_cut', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        // Asymmetric botanical sprout hairclip on left crown
        const clipPt = evalVinylHeadPoint(L.headH, 36, 58, 0.012 * S);
        const clipStem = makeTaperedTube([
            [clipPt[0], clipPt[1] + L.headH * 0.46, clipPt[2]],
            [clipPt[0] + 0.012 * S, clipPt[1] + L.headH * 0.46 + 0.042 * S, clipPt[2] + 0.008 * S]
        ], [0.006 * S, 0.004 * S], 6, 8);
        trunk.headPivot.add(makeMesh('hair_sprout_stem', clipStem, matFoliage));
        clipStem.dispose();

        for (const sgn of [-1, 1]) {
            const lfGeo = makeCurvedPatch(0.032 * S, 0.022 * S, 0.005 * S, 6.0, 2.0, { oval: 0.85 });
            const lf = makeMesh(`hair_sprout_leaf_${sgn > 0 ? 'l' : 'r'}`, lfGeo, matFoliage);
            lf.position.set(
                clipPt[0] + 0.012 * S + sgn * 0.016 * S,
                clipPt[1] + L.headH * 0.46 + 0.044 * S,
                clipPt[2] + 0.008 * S
            );
            lf.rotation.set(0.3, sgn * 0.4, -sgn * 0.55);
            trunk.headPivot.add(lf);
            lfGeo.dispose();
        }
    } else {
        const isSealed = headgearStyle === 'eva_sealed';
        if (!isSealed) {
            const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
            hair.group.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(hair.group);
        }

        const helmCfg = {
            style: isSealed ? 'eva_helmet' : 'open_face',
            expand: isSealed ? 1.26 : 1.24,
            crownExpand: isSealed ? 1.28 : 1.26,
            sideExpand: 1.25,
            backExpand: 1.25,
            wallThick: 0.022 * S,
            faceOpenHalfWDeg: 58,
            faceTopElevDeg: 40,
            faceBotElevDeg: -32
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('eva_helmet_shell', helmGeo, matSuit));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Hinged visor_pivot with zeroed rest pose + offset group for open/closed preview
        const visorOriginRel = [0, 0.02 * S, -0.02 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorOriginRel[0], L.headH * 0.46 + visorOriginRel[1], visorOriginRel[2]
        ], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 5] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [isSealed ? 0 : -0.92, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'eva_dome', pivotOrigin: visorOriginRel
        });
        visorOffset.add(markNamedPart(makeMesh('eva_bubble_visor', visorGeo, matGlass, false)));
        visorGeo.dispose();

        // Side ear-pods & asymmetric right comm-antenna
        for (const sgn of [-1, 1]) {
            const podPt = evalVinylHeadPoint(L.headH, sgn * 90, 2, 0.062 * S);
            const podGeo = makeLatheProfile([
                [0, -0.016 * S], [0.044 * S, -0.016 * S], [0.048 * S, 0.008 * S],
                [0.036 * S, 0.020 * S], [0, 0.020 * S]
            ], 14);
            const podMesh = makeMesh(`helmet_ear_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matMetal);
            podMesh.position.set(podPt[0], podPt[1] + L.headH * 0.46, podPt[2]);
            podMesh.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(podMesh);
            podGeo.dispose();
        }

        const antBase = evalVinylHeadPoint(L.headH, -90, 12, 0.070 * S);
        const antGeo = makeTaperedTube([
            [antBase[0], antBase[1] + L.headH * 0.46, antBase[2]],
            [antBase[0] - 0.016 * S, antBase[1] + L.headH * 0.46 + 0.14 * S, antBase[2] - 0.02 * S]
        ], [0.009 * S, 0.004 * S], 6, 8);
        trunk.headPivot.add(makeMesh('helmet_comm_antenna', antGeo, matTrim));
        antGeo.dispose();

        const antTipGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6 });
        const antTip = makeMesh('helmet_antenna_led', antTipGeo, matGlow, false);
        antTip.position.set(antBase[0] - 0.016 * S, antBase[1] + L.headH * 0.46 + 0.145 * S, antBase[2] - 0.02 * S);
        trunk.headPivot.add(antTip);
        antTipGeo.dispose();
    }

    // Hero Back Focal Anchor: Glass Terrarium Life-Support Backpack
    const packHostY = trunk.toUpperTorsoY(L.packBaseY);
    const packGroup = makeOffsetGroup(trunk.upperTorsoHost, 'terrarium_pack_group', {
        pos: [0, packHostY, L.packCenterZ]
    });

    // Backplate cradle + mounting brackets embedded into torso
    const cradleGeo = makeRoundedBox(L.rDome * 2.15, L.packH * 0.88, 0.055 * S, 0.016 * S, 2, 2.4);
    const cradleMesh = markNamedPart(makeMesh('terrarium_backplate', cradleGeo, matTrim));
    cradleMesh.position.set(0, L.packH * 0.46, L.rDome * 0.72);
    packGroup.add(cradleMesh);
    cradleGeo.dispose();

    for (const sgn of [-1, 1]) {
        for (const yFrac of [0.24, 0.72]) {
            makeStrutBetween(
                `pack_bracket_${sgn > 0 ? 'l' : 'r'}_${yFrac > 0.5 ? 'top' : 'bot'}`,
                [sgn * 0.075 * S, packHostY + L.packH * yFrac, L.packCenterZ + L.rDome * 0.70],
                [sgn * 0.075 * S, packHostY + L.packH * yFrac, -L.torsoD * 0.36],
                [0.018 * S, 0.020 * S], matMetal, { embed: 0.020 * S, parent: trunk.upperTorsoHost }
            );
        }
    }

    // Lower reservoir plinth (watertight lathe)
    const rBase = L.rDome * 1.08;
    const basePlinthGeo = makeLatheProfile([
        [0, 0], [rBase * 0.90, 0], [rBase, 0.016 * S],
        [rBase, 0.068 * S], [L.rDome * 1.02, 0.082 * S], [0, 0.082 * S]
    ], 24);
    const basePlinth = markNamedPart(makeMesh('terrarium_base_plinth', basePlinthGeo, matSuit));
    packGroup.add(basePlinth);
    basePlinthGeo.dispose();

    // Brass pressure flange ring at soil line
    const lowerRingGeo = makeLatheProfile([
        [0, 0.068 * S], [rBase * 1.04, 0.068 * S], [rBase * 1.04, 0.088 * S], [0, 0.088 * S]
    ], 24);
    packGroup.add(makeMesh('terrarium_lower_flange', lowerRingGeo, matMetal));
    lowerRingGeo.dispose();

    // Upper dome cap + ventilation fins + top-down mission patch
    const capBotY = L.packH - 0.055 * S;
    const topCapGeo = makeLatheProfile([
        [0, capBotY], [rBase * 1.04, capBotY], [rBase * 1.04, capBotY + 0.024 * S],
        [rBase * 0.88, capBotY + 0.052 * S], [rBase * 0.68, capBotY + 0.062 * S], [0, capBotY + 0.062 * S]
    ], 24);
    const topCap = markNamedPart(makeMesh('terrarium_top_cap', topCapGeo, matSuit));
    packGroup.add(topCap);
    topCapGeo.dispose();

    const patchDiam = rBase * 1.12;
    mountSurfaceDecal('terrarium_top_patch', topCap, matMissionPatch, [patchDiam, patchDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: packGroup
    });

    // 4 vertical brass cage ribs framing the glass cylinder
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rx = Math.cos(ang) * (L.rDome + 0.008 * S);
        const rz = Math.sin(ang) * (L.rDome + 0.008 * S);
        makeStrutBetween(`terrarium_cage_rib_${i}`, [rx, 0.078 * S, rz], [rx, capBotY + 0.012 * S, rz],
            0.009 * S, matMetal, { embed: 0.012 * S, parent: packGroup });
    }

    // Articulated core_pivot for internal grow-light ring
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        0, packHostY + capBotY - 0.006 * S, L.packCenterZ
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    });
    const growRingGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rDome * 0.72, -0.008 * S], [L.rDome * 0.78, 0],
        [L.rDome * 0.72, 0.008 * S], [0, 0.008 * S]
    ], 20);
    corePivot.add(markNamedPart(makeMesh('terrarium_grow_light', growRingGeo, matGlow, false)));
    growRingGeo.dispose();

    // Interior Mini-Ecosystem: Soil mound, gnarled sapling, lush leaves & glowing mushrooms
    const soilGeo = makeSmoothBlob(L.rDome * 0.84, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 17
    });
    const soilMesh = markNamedPart(makeMesh('terrarium_soil_mound', soilGeo, matSoil));
    soilMesh.position.set(0, 0.095 * S, 0);
    packGroup.add(soilMesh);
    soilGeo.dispose();

    const saplingTrunkGeo = makeTaperedTube([
        [0, 0.095 * S, 0],
        [-0.012 * S, 0.145 * S, 0.006 * S],
        [0.010 * S, 0.195 * S, -0.008 * S],
        [0.002 * S, 0.235 * S, 0]
    ], [0.020 * S, 0.014 * S, 0.010 * S, 0.006 * S], 10, 8);
    packGroup.add(markNamedPart(makeMesh('terrarium_sapling_trunk', saplingTrunkGeo, matWood)));
    saplingTrunkGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.35;
        const tierY = (0.175 + (i % 3) * 0.024) * S;
        const lfGeo = makeCurvedPatch(0.052 * S, 0.036 * S, 0.006 * S, 4.5, 2.2, { oval: 0.82 });
        const lf = makeMesh(`terrarium_leaf_${i}`, lfGeo, matFoliage);
        lf.position.set(Math.cos(ang) * 0.032 * S, tierY, Math.sin(ang) * 0.032 * S);
        lf.rotation.set(0.35, -ang + Math.PI * 0.5, 0.22);
        packGroup.add(lf);
        lfGeo.dispose();
    }

    const mushSpecs = [
        { x: -0.042 * S, z: -0.032 * S, h: 0.032 * S, r: 0.016 * S },
        { x: 0.044 * S, z: -0.025 * S, h: 0.026 * S, r: 0.013 * S },
        { x: 0.018 * S, z: -0.048 * S, h: 0.022 * S, r: 0.011 * S }
    ];
    for (let i = 0; i < mushSpecs.length; i++) {
        const m = mushSpecs[i];
        const stemGeo = new THREE.CylinderGeometry(m.r * 0.32, m.r * 0.42, m.h, 8);
        const stem = makeMesh(`terrarium_mush_stem_${i}`, stemGeo, matSuit);
        stem.position.set(m.x, 0.105 * S + m.h * 0.5, m.z);
        packGroup.add(stem);
        stemGeo.dispose();

        const capGeo = makeSmoothBlob(m.r, { wSeg: 10, hSeg: 8, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.15 });
        const cap = makeMesh(`terrarium_mush_cap_${i}`, capGeo, matGlow, false);
        cap.position.set(m.x, 0.105 * S + m.h, m.z);
        packGroup.add(cap);
        capGeo.dispose();
    }

    // Clear glass biosphere cylinder (single transparent shell, FrontSide, depthWrite: false)
    const glassGeo = makeLatheProfile([
        [0, 0.082 * S], [L.rDome * 0.96, 0.082 * S], [L.rDome, 0.100 * S],
        [L.rDome, capBotY - 0.008 * S], [L.rDome * 0.96, capBotY + 0.004 * S], [0, capBotY + 0.004 * S]
    ], 24);
    packGroup.add(markNamedPart(makeMesh('terrarium_glass_chamber', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // Oxygen / irrigation hoses looping from terrarium flanks to chest life-support unit
    for (const sgn of [-1, 1]) {
        const hoseGeo = makeTaperedTube([
            [sgn * (L.rDome * 0.92), packHostY + 0.048 * S, L.packCenterZ + 0.01 * S],
            [sgn * (L.torsoW * 0.56), packHostY + 0.032 * S, -0.02 * S],
            [sgn * (L.torsoW * 0.52), trunk.toUpperTorsoY(L.torsoH * 0.52), L.torsoD * 0.42],
            [sgn * (chestBoxW * 0.42), chestBox.position.y - 0.02 * S, chestBox.position.z - 0.008 * S]
        ], [0.013 * S, 0.013 * S, 0.012 * S, 0.011 * S], 16, 8);
        trunk.upperTorsoHost.add(makeMesh(`oxygen_hose_${sgn > 0 ? 'l' : 'r'}`, hoseGeo, matTrim));
        hoseGeo.dispose();
    }

    // Structural tier expansions on Terrarium Pack (pauldronsTier >= 2 and === 3)
    if (pauldronsTier >= 2) {
        const rCan = 0.032 * S;
        const canGeo = makeLatheProfile([
            [0, 0], [rCan * 0.85, 0], [rCan, 0.015 * S],
            [rCan, 0.16 * S], [rCan * 0.72, 0.185 * S], [0.012 * S, 0.195 * S], [0, 0.195 * S]
        ], 14);
        for (const sgn of [-1, 1]) {
            const can = makeMesh(`o2_canister_${sgn > 0 ? 'l' : 'r'}`, canGeo, matCloth);
            can.position.set(sgn * (L.rDome + rCan * 0.82), 0.055 * S, 0.015 * S);
            packGroup.add(can);
            makeStrutBetween(`o2_clamp_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.rDome * 0.88), 0.13 * S, 0.015 * S],
                [sgn * (L.rDome + rCan * 0.82), 0.13 * S, 0.015 * S],
                0.014 * S, matMetal, { embed: 0.010 * S, parent: packGroup });
        }
        canGeo.dispose();
    }

    if (pauldronsTier >= 3) {
        const archGeo = makeTaperedTube([
            [-L.rDome * 0.72, capBotY + 0.038 * S, 0],
            [-L.rDome * 0.56, capBotY + 0.125 * S, -0.012 * S],
            [0, capBotY + 0.155 * S, -0.016 * S],
            [L.rDome * 0.56, capBotY + 0.125 * S, -0.012 * S],
            [L.rDome * 0.72, capBotY + 0.038 * S, 0]
        ], [0.010 * S, 0.010 * S, 0.012 * S, 0.010 * S, 0.010 * S], 16, 8);
        packGroup.add(makeMesh('terrarium_sensor_arch', archGeo, matMetal));
        archGeo.dispose();

        const lampGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.032 * S, 0.006 * S, 2, 2.4);
        const lamp = makeMesh('terrarium_top_beacon', lampGeo, matGlow, false);
        lamp.position.set(0, capBotY + 0.156 * S, -0.016 * S);
        packGroup.add(lamp);
        lampGeo.dispose();
    }

    // Arms, Wrist Bio-Scanner, Mitten Hands & EVA Shoulder Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.009 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`eva_wrist_cuff_${side}`, cuffGeo, matMetal));
        cuffGeo.dispose();

        // Hero Asymmetry 2: Left forearm wrist bio-scanner pad
        if (side === 'l') {
            const padGeo = makeRoundedBox(0.042 * S, 0.072 * S, 0.024 * S, 0.006 * S, 2, 2.4);
            const pad = makeMesh('wrist_bio_scanner', padGeo, matTrim);
            pad.position.set(0.052 * S, -L.lowerArmLen * 0.45, 0.016 * S);
            arm.lowerAttachFrame.add(pad);
            padGeo.dispose();

            const ledGeo = makeRoundedBox(0.012 * S, 0.036 * S, 0.014 * S, 0.003 * S, 2, 2.2);
            const led = makeMesh('wrist_scanner_led', ledGeo, matGlow, false);
            led.position.set(0.064 * S, -L.lowerArmLen * 0.45, 0.018 * S);
            arm.lowerAttachFrame.add(led);
            ledGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matTrim, {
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
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
                pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.76 }
            ), 0.12);
            const pMesh = makeMesh(`eva_pauldron_${side}`, pGeo, matSuit);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    // Legs, Knee Pressure Cuffs & Chunky EVA Moon-Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.34,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`eva_knee_guard_${side}`, kneeGeo, matTrim));
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matSuit, sole: matTrim, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Mandatory & Role-Specific Hardware Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [
        0, trunk.toUpperTorsoY(L.packBaseY + L.packH * 0.5), L.packCenterZ - L.rDome - 0.015 * S
    ], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.08 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'tool']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [
        -(L.shoulderHalfW + 0.04 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), -0.02 * S
    ], [0, 0, 0], {
        accepts: ['tool', 'weapon_ranged']
    });

    // Analytical Physics Colliders
    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_terrarium_pack', type: 'box', parentNode: trunk.upperTorsoHost,
        center: [0, packHostY + L.packH * 0.5, L.packCenterZ],
        halfExtents: [L.rDome * 1.15, L.packH * 0.54, L.rDome * 1.12],
        layer: 'equipment'
    });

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