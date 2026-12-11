// Asset: mushroom_man | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Forest Myconid Character · Hybrid Skinned Biped · 3 Cap Silhouettes

export const meta = {
    id: 'mushroom_man',
    name: 'Mushroom Man',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'mushroom', 'myconid', 'forest', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amanita_red', options: ['amanita_red', 'biolum_cyan', 'chanterelle_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.92, max: 1.22, step: 0.06 },
        capStyle: { type: 'select', group: 'structure', default: 'dome_spotted', options: ['dome_spotted', 'parasol_tiered', 'morel_peaked'] },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amanita Sprout', values: { colorway: 'amanita_red', accentColor: '', buildWidth: 1.06, capStyle: 'dome_spotted', pauldronsTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Forager', values: { colorway: 'amanita_red', accentColor: '', buildWidth: 0.92, capStyle: 'dome_spotted', pauldronsTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Canopy', values: { colorway: 'chanterelle_gold', accentColor: '', buildWidth: 1.22, capStyle: 'parasol_tiered', pauldronsTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Biolum Myconid', values: { colorway: 'biolum_cyan', accentColor: '#00E5FF', buildWidth: 1.06, capStyle: 'parasol_tiered', pauldronsTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Morel Sage', values: { colorway: 'chanterelle_gold', accentColor: '#FF9E2C', buildWidth: 0.98, capStyle: 'morel_peaked', pauldronsTier: 3, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['fungal_spore_staff', 'woven_mushroom_basket', 'giant_glowing_toadstool', 'mossy_forest_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amanita_red', 'biolum_cyan', 'chanterelle_gold'], 'amanita_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.22, 1.06);
    const capStyle = pick(options.capStyle, ['dome_spotted', 'parasol_tiered', 'morel_peaked'], 'dome_spotted');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, capStyle, pauldronsTier, nightMode, scale: S });

    const PALETTES = {
        amanita_red: {
            cap: '#C93B4B', spot: '#FFF6E5', stem: '#F2E4CC', gill: '#E4CCA6',
            moss: '#3B8C5A', bark: '#6E4726', sole: '#3E2A1B', brass: '#D4A24C',
            blush: '#FF8A80', glow: '#FF9E2C'
        },
        biolum_cyan: {
            cap: '#2E5283', spot: '#C4EEFF', stem: '#DCE9E5', gill: '#8FB9B6',
            moss: '#2E6F5E', bark: '#3E4652', sole: '#262C36', brass: '#B8C4D0',
            blush: '#7CC6D4', glow: '#00E5FF'
        },
        chanterelle_gold: {
            cap: '#D8862B', spot: '#FFF3D1', stem: '#F5E1BC', gill: '#E2BA72',
            moss: '#527B38', bark: '#5A3A22', sole: '#332215', brass: '#E0AE4C',
            blush: '#F4976C', glow: '#FF3B6B'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.amanita_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const capHVal = capStyle === 'morel_peaked' ? 0.35 * S : capStyle === 'parasol_tiered' ? 0.25 * S : 0.27 * S;
    const capRVal = capStyle === 'parasol_tiered' ? 0.39 * S : capStyle === 'morel_peaked' ? 0.29 * S : 0.34 * S;

    const L = strictLayout({
        S,
        headH: 0.41 * S, headRx: 0.215 * S, headRz: 0.20 * S,
        capH: capHVal, rCap: capRVal, capBaseY: 0.27 * S,
        torsoH: 0.43 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.67 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.315 * S, lowerLegLen: 0.315 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_mush_stem', 'organic_skin', { color: pal.stem, roughness: 0.48, metalness: 0.02, aoMode: 'warm' });
    const matCap = makeMat('mat_mush_cap', 'primary_surface', { color: pal.cap, roughness: 0.36, metalness: 0.04, clearcoat: 0.22, clearcoatRoughness: 0.32 });
    const matSpot = makeMat('mat_mush_spot', 'secondary_trim', { color: pal.spot, roughness: 0.46, metalness: 0.02 });
    const matGill = makeMat('mat_mush_gill', 'secondary_trim', { color: pal.gill, roughness: 0.74, metalness: 0.02 });
    const matMoss = makeMat('mat_mush_moss', 'cloth_accent', { color: pal.moss, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBark = makeMat('mat_mush_bark', 'wood_natural', { color: pal.bark, roughness: 0.72, metalness: 0.04, microKind: 'bark' });
    const matSole = makeMat('mat_mush_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matBrass = makeMat('mat_mush_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matBlush = makeMat('mat_mush_blush', 'organic_skin', { color: pal.blush, roughness: 0.52, metalness: 0.0 });
    const matGlow = makeMat('mat_mush_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_spore_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3B281A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.06, r * 0.48, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(cx - r * 0.14, cy - h * 0.06, r * 0.28, r * 0.46);
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx - r * 0.20, cy - h * 0.18, r * 0.08, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.18, cy - h * 0.16, r * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amanita_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mush_cap) matByName.mat_mush_cap.color.set(p.cap);
        if (matByName.mat_mush_spot) matByName.mat_mush_spot.color.set(p.spot);
        if (matByName.mat_mush_stem) matByName.mat_mush_stem.color.set(p.stem);
        if (matByName.mat_mush_gill) matByName.mat_mush_gill.color.set(p.gill);
        if (matByName.mat_mush_moss) matByName.mat_mush_moss.color.set(p.moss);
        if (matByName.mat_mush_bark) matByName.mat_mush_bark.color.set(p.bark);
        if (matByName.mat_mush_sole) matByName.mat_mush_sole.color.set(p.sole);
        if (matByName.mat_mush_brass) matByName.mat_mush_brass.color.set(p.brass);
        if (matByName.mat_mush_blush) matByName.mat_mush_blush.color.set(p.blush);
        if (matByName.mat_mush_spore_glow) {
            matByName.mat_mush_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_mush_spore_glow, g, 0.22);
            setNightEmissive(matByName.mat_mush_spore_glow, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matBark);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.90, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('moss_tunic', tunicGeo, matMoss)));
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.065 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('bark_belt', beltGeo, matBark));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.010 * S, 2, 2.4);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.65 });
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGlow, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [0.10 * S * buildWidth, L.torsoH * 0.92, -0.02 * S],
        [-0.14 * S * buildWidth, 0.12 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', strapGeo, matBark)));
    strapGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0.34, 0.018 * S);
    const medallionGeo = new THREE.CylinderGeometry(0.034 * S, 0.036 * S, 0.014 * S, 16);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallion = makeMesh('chest_medallion', medallionGeo, matBrass);
    medallion.position.set(broochPos[0], broochPos[1], broochPos[2]);
    medallion.rotation.y = 0.28;
    trunk.torsoPivot.add(medallion);
    medallionGeo.dispose();
    mountSurfaceDecal('chest_crest_decal', medallion, matCrestDecal, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.45, 0.014 * S);
    const pouchGroup = makeGroup('belt_pouch_l_group');
    pouchGroup.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchGroup.rotation.y = Math.PI * 0.45;
    const pouchBodyGeo = makeRoundedBox(0.072 * S, 0.078 * S, 0.046 * S, 0.014 * S, 2, 2.4);
    pouchGroup.add(makeMesh('belt_pouch_body', pouchBodyGeo, matBark));
    pouchBodyGeo.dispose();
    const pouchFlapGeo = makeRoundedBox(0.076 * S, 0.036 * S, 0.050 * S, 0.010 * S, 2, 2.2);
    const pouchFlap = makeMesh('belt_pouch_flap', pouchFlapGeo, matMoss);
    pouchFlap.position.set(0, 0.024 * S, 0.004 * S);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();
    const pouchStudGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 8);
    pouchStudGeo.rotateX(Math.PI * 0.5);
    const pouchStud = makeMesh('belt_pouch_stud', pouchStudGeo, matBrass);
    pouchStud.position.set(0, 0.010 * S, 0.028 * S);
    pouchGroup.add(pouchStud);
    pouchStudGeo.dispose();
    trunk.torsoPivot.add(pouchGroup);

    const collarProfile = [
        [0, -0.022 * S], [0.064 * S, -0.022 * S], [0.128 * S, -0.014 * S],
        [0.132 * S, 0.004 * S], [0.092 * S, 0.024 * S], [0.064 * S, 0.024 * S], [0, 0.024 * S]
    ];
    const collarGeo = makeLatheProfile(collarProfile, 18);
    const collarMesh = markNamedPart(makeMesh('annulus_collar', collarGeo, matGill));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.015 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const packZ = -(L.torsoD * 0.5 + 0.064 * S);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const packGroup = makeGroup('spore_pack_group');
    packGroup.position.set(0, packY, packZ);
    const packBodyGeo = makeRoundedBox(0.20 * S, 0.22 * S, 0.13 * S, 0.036 * S, 2, 2.3, 1.08);
    packGroup.add(markNamedPart(makeMesh('spore_pack_body', packBodyGeo, matBark)));
    packBodyGeo.dispose();
    const packRimGeo = makeRoundedBox(0.215 * S, 0.032 * S, 0.145 * S, 0.012 * S, 2, 2.2);
    const packRim = makeMesh('spore_pack_rim', packRimGeo, matMoss);
    packRim.position.set(0, 0.102 * S, 0);
    packGroup.add(packRim);
    packRimGeo.dispose();
    for (const [idx, by] of [-0.045 * S, 0.032 * S].entries()) {
        const bandGeo = makeRoundedBox(0.208 * S, 0.018 * S, 0.138 * S, 0.006 * S, 2, 2.2);
        const band = makeMesh(`spore_pack_band_${idx}`, bandGeo, matBrass);
        band.position.set(0, by, 0);
        packGroup.add(band);
        bandGeo.dispose();
    }
    const bulbOffsets = [[-0.046 * S, 0.128 * S, -0.012 * S, 0.032 * S], [0.036 * S, 0.136 * S, 0.008 * S, 0.036 * S], [-0.004 * S, 0.124 * S, -0.034 * S, 0.026 * S]];
    for (const [idx, b] of bulbOffsets.entries()) {
        const bGeo = makeSmoothBlob(b[3], { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 10 + idx });
        const bMesh = makeMesh(`spore_bulb_${idx}`, bGeo, matGlow, false);
        bMesh.position.set(b[0], b[1], b[2]);
        packGroup.add(bMesh);
        bGeo.dispose();
    }
    const packShroomStemGeo = new THREE.CylinderGeometry(0.010 * S, 0.014 * S, 0.055 * S, 8);
    const packShroomStem = makeMesh('pack_mini_shroom_stem', packShroomStemGeo, matSkin);
    packShroomStem.position.set(0.072 * S, 0.128 * S, -0.026 * S);
    packShroomStem.rotation.z = -0.26;
    packGroup.add(packShroomStem);
    packShroomStemGeo.dispose();
    const packShroomCapGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.042 * S, 0.012 * S], [0.024 * S, 0.034 * S], [0, 0.040 * S]
    ], 12);
    const packShroomCap = makeMesh('pack_mini_shroom_cap', packShroomCapGeo, matCap);
    packShroomCap.position.set(0.080 * S, 0.150 * S, -0.026 * S);
    packShroomCap.rotation.z = -0.26;
    packGroup.add(packShroomCap);
    packShroomCapGeo.dispose();
    trunk.upperTorsoHost.add(packGroup);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.stem, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.45 });
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    const capGroup = makeGroup('mushroom_cap_group');
    capGroup.position.set(0, L.capBaseY, -0.008 * S);
    capGroup.rotation.set(0.05, 0, -0.075);

    let capProfile;
    if (capStyle === 'parasol_tiered') {
        capProfile = [
            [0, 0.02 * S], [L.rCap * 0.56, 0.015 * S], [L.rCap * 0.94, -0.008 * S],
            [L.rCap, 0.022 * S], [L.rCap * 0.84, 0.088 * S], [L.rCap * 0.58, 0.165 * S],
            [L.rCap * 0.26, L.capH * 0.92], [0, L.capH]
        ];
    } else if (capStyle === 'morel_peaked') {
        capProfile = [
            [0, 0.01 * S], [L.rCap * 0.52, 0.01 * S], [L.rCap * 0.92, 0.005 * S],
            [L.rCap, 0.055 * S], [L.rCap * 0.86, 0.135 * S], [L.rCap * 0.60, 0.23 * S],
            [L.rCap * 0.26, L.capH * 0.88], [0, L.capH]
        ];
    } else {
        capProfile = [
            [0, 0.015 * S], [L.rCap * 0.54, 0.012 * S], [L.rCap * 0.92, -0.004 * S],
            [L.rCap, 0.042 * S], [L.rCap * 0.92, 0.115 * S], [L.rCap * 0.68, 0.195 * S],
            [L.rCap * 0.34, L.capH * 0.92], [0, L.capH]
        ];
    }
    const capMainGeo = makeLatheProfile(capProfile, 26);
    capGroup.add(markNamedPart(makeMesh('mushroom_cap_main', capMainGeo, matCap)));
    capMainGeo.dispose();

    const gillDiskGeo = makeLatheProfile([
        [0, 0.006 * S], [L.rCap * 0.88, 0.006 * S], [L.rCap * 0.88, 0.022 * S], [0, 0.024 * S]
    ], 22);
    capGroup.add(makeMesh('mushroom_gill_disk', gillDiskGeo, matGill));
    gillDiskGeo.dispose();

    const gillRibCount = 12;
    for (let i = 0; i < gillRibCount; i++) {
        const ang = (i / gillRibCount) * Math.PI * 2;
        const ribLen = L.rCap * 0.42;
        const ribGeo = makeRoundedBox(0.009 * S, 0.018 * S, ribLen, 0.003 * S, 1, 2.0);
        const ribMesh = makeMesh(`cap_gill_rib_${i}`, ribGeo, matGill, false);
        const rMid = L.rCap * 0.62;
        ribMesh.position.set(Math.sin(ang) * rMid, 0.004 * S, Math.cos(ang) * rMid);
        ribMesh.rotation.y = ang;
        capGroup.add(ribMesh);
        ribGeo.dispose();
    }

    if (capStyle === 'parasol_tiered') {
        const tierGeo = makeLatheProfile([
            [0, L.capH * 0.72], [L.rCap * 0.44, L.capH * 0.72], [L.rCap * 0.48, L.capH * 0.80],
            [L.rCap * 0.34, L.capH * 1.05], [0, L.capH * 1.18]
        ], 20);
        capGroup.add(markNamedPart(makeMesh('mushroom_cap_upper_tier', tierGeo, matCap)));
        tierGeo.dispose();
    }

    const spotCoords = [
        [0.0, 0.84, 0.16, 0.044], [0.22, 0.56, 0.72, 0.042], [-0.24, 0.62, 0.68, 0.036],
        [0.74, 0.44, 0.24, 0.040], [-0.72, 0.48, 0.18, 0.038], [0.54, 0.42, -0.58, 0.042],
        [-0.48, 0.52, -0.60, 0.036], [0.04, 0.44, -0.82, 0.044], [-0.14, 0.76, -0.34, 0.032]
    ];
    for (const [idx, sc] of spotCoords.entries()) {
        const dir = new THREE.Vector3(sc[0], sc[1], sc[2]).normalize();
        const rHoriz = Math.hypot(dir.x, dir.z);
        const surfR = L.rCap * (0.28 + 0.68 * Math.pow(rHoriz, 0.72));
        const surfY = L.capH * (0.14 + 0.82 * Math.max(0, dir.y));
        const az = Math.atan2(dir.x, dir.z);
        const rSpot = sc[3] * S * (0.9 + rand() * 0.2);
        const sGeo = makeSmoothBlob(rSpot, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 30 + idx });
        const sMesh = makeMesh(`cap_spot_${idx}`, sGeo, matSpot, false);
        sMesh.position.set(Math.sin(az) * surfR * 0.94, surfY, Math.cos(az) * surfR * 0.94);
        sMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        capGroup.add(sMesh);
        sGeo.dispose();
    }

    const sproutGroup = makeGroup('cap_baby_sprout');
    sproutGroup.position.set(L.rCap * 0.56, L.capH * 0.62, 0.05 * S);
    sproutGroup.rotation.set(0.12, 0, -0.46);
    const sproutStemGeo = new THREE.CylinderGeometry(0.015 * S, 0.020 * S, 0.072 * S, 10);
    const sproutStem = makeMesh('baby_shroom_stem', sproutStemGeo, matSkin);
    sproutStem.position.set(0, 0.024 * S, 0);
    sproutGroup.add(sproutStem);
    sproutStemGeo.dispose();
    const sproutCapGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.058 * S, 0.016 * S], [0.036 * S, 0.044 * S], [0, 0.054 * S]
    ], 14);
    const sproutCap = markNamedPart(makeMesh('baby_shroom_cap', sproutCapGeo, matCap));
    sproutCap.position.set(0, 0.052 * S, 0);
    sproutGroup.add(sproutCap);
    sproutCapGeo.dispose();
    const sproutSpotGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0 });
    const sproutSpot = makeMesh('baby_shroom_spot', sproutSpotGeo, matSpot, false);
    sproutSpot.position.set(0.018 * S, 0.094 * S, 0.014 * S);
    sproutGroup.add(sproutSpot);
    sproutSpotGeo.dispose();
    capGroup.add(sproutGroup);

    trunk.headPivot.add(capGroup);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.047 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bark_bracer_${side}`, cuffGeo, matBark));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.032 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.78 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`shelf_pauldron_${side}`, pGeo, matCap));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
            pMesh.position.set(sgn * (pW * 0.36), 0.018 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(
                    makeCurvedPatch(pW * 0.72, 0.095 * S, 0.020 * S, 2.4 / Math.max(0.05, pW * 0.72), 1.3 / Math.max(0.05, 0.095 * S), { oval: 0.80 }),
                    0.10
                );
                const subMesh = makeMesh(`shelf_pauldron_upper_${side}`, subGeo, matMoss);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.24);
                subMesh.position.set(sgn * (pW * 0.26), 0.044 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();

                const beadGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6 });
                const bead = makeMesh(`pauldron_spore_bead_${side}`, beadGeo, matGlow, false);
                bead.position.set(sgn * (pW * 0.42), 0.052 * S, 0.022 * S);
                pPivot.add(bead);
                beadGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeCurvedPatch(0.072 * S, 0.068 * S, 0.016 * S, 18 / S, 14 / S, { oval: 0.75 });
        const kneePad = makeMesh(`moss_knee_pad_${side}`, kneeGeo, matMoss);
        kneePad.position.set(0, -0.018 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(
            side,
            footPivot ?? leg.lowerAttachFrame,
            { leather: matBark, sole: matSole, hardware: matBrass },
            { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true }
        );
    }

    const headTopY = L.capBaseY + L.capH * (capStyle === 'parasol_tiered' ? 1.18 : 1.0);
    addSocket('head_top', trunk.headPivot, [0, headTopY, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(L.torsoD * 0.5 + 0.132 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0], pouchPos[1] + 0.06 * S, pouchPos[2]], [0, Math.PI * 0.45, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_mushroom_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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