// Asset: arcane_puppeteer_bard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Arcane Puppeteer Bard with Back-Mounted Marionette (vinyl_chibi · biped_humanoid)
// Rig: Tiered 11/15-Joint Unified Skeleton + Coattail Soft Chain + Articulated Back Marionette Rig

export const meta = {
    id: 'arcane_puppeteer_bard',
    name: 'Arcane Puppeteer Bard with Back-Mounted Marionette',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_marionette'],
    sceneTags: ['character', 'bard', 'puppeteer', 'arcane', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'velvet_troupe', options: ['velvet_troupe', 'midnight_operetta', 'gilded_carnival'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'plumed_tricorne', options: ['plumed_tricorne', 'jester_coronet', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Velvet Troupe Bard',
            values: { colorway: 'velvet_troupe', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'plumed_tricorne', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stage Apprentice',
            values: { colorway: 'velvet_troupe', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Maestro',
            values: { colorway: 'gilded_carnival', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'plumed_tricorne', nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Midnight Operetta',
            values: { colorway: 'midnight_operetta', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'jester_coronet', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Carnival Jester',
            values: { colorway: 'gilded_carnival', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'jester_coronet', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arcane_stage_lute', 'enchanted_marionette_case', 'baroque_puppet_theater', 'astral_thread_grimoire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSubdividedSheet, makeFeatherGeo, makeStrutBetween, bakeConvexEdgeHighlight, makeVinylHead,
        makeBonePivot, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['velvet_troupe', 'midnight_operetta', 'gilded_carnival'], 'velvet_troupe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['plumed_tricorne', 'jester_coronet', 'bare_head'], 'plumed_tricorne');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        velvet_troupe: {
            coat: '#5E2750', shirt: '#F2E6D0', leather: '#4B2E22', brass: '#D4A24C',
            wood: '#8B5A34', porcelain: '#EFE4D4', skin: '#F4C6A8', hair: '#2A2538',
            plume: '#C93B4B', gem: '#00E5FF', blush: '#FF8A80'
        },
        midnight_operetta: {
            coat: '#263052', shirt: '#E5EBF5', leather: '#242733', brass: '#B8C4D0',
            wood: '#6B442A', porcelain: '#E6E9F2', skin: '#ECC0A6', hair: '#1F2433',
            plume: '#8A4FFF', gem: '#FF3B6B', blush: '#F48A8A'
        },
        gilded_carnival: {
            coat: '#8C2336', shirt: '#FFF4DE', leather: '#4D3120', brass: '#E6B84C',
            wood: '#A67244', porcelain: '#F7ECD8', skin: '#F2C1A0', hair: '#3B2820',
            plume: '#2F6FD6', gem: '#FF9E2C', blush: '#FF8A80'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.velvet_troupe;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        packW: 0.22 * S, packH: 0.26 * S, packD: 0.10 * S,
        crossbarY: 0.78 * S, crossbarZ: -0.32 * S, crossbarHalfW: 0.26 * S, crossbarDepth: 0.14 * S,
        puppetH: 0.31 * S, puppetDropY: -0.15 * S
    });

    const matSkin = makeMat('mat_bard_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matCoat = makeMat('mat_bard_coat', 'cloth_accent', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCoatDouble = makeMat('mat_bard_coat_double', 'cloth_accent', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matShirt = makeMat('mat_bard_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_bard_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_bard_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matWood = makeMat('mat_marionette_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matPorcelain = makeMat('mat_marionette_porcelain', 'primary_surface', { color: pal.porcelain, roughness: 0.36, metalness: 0.04 });
    const matHair = makeMat('mat_bard_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matPlume = makeMat('mat_bard_plume', 'cloth_accent', { color: pal.plume, roughness: 0.76, metalness: 0.02 });
    const matBlush = makeMat('mat_bard_blush', 'organic_skin', { color: pal.blush, roughness: 0.54, metalness: 0.0 });
    const matArcane = makeMat('mat_bard_arcane', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalSigil = makeCanvasDecal('decal_arcane_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#24182E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.66, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.lineTo(cx, cy + r * 0.56);
        ctx.moveTo(cx - r * 0.48, cy - r * 0.18);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.18);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.font = `bold ${Math.round(w * 0.16)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCANA', cx, cy + r * 0.32, w * 0.56);
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.velvet_troupe;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bard_coat) matByName.mat_bard_coat.color.set(p.coat);
        if (matByName.mat_bard_coat_double) matByName.mat_bard_coat_double.color.set(p.coat);
        if (matByName.mat_bard_shirt) matByName.mat_bard_shirt.color.set(p.shirt);
        if (matByName.mat_bard_leather) matByName.mat_bard_leather.color.set(p.leather);
        if (matByName.mat_bard_brass) matByName.mat_bard_brass.color.set(p.brass);
        if (matByName.mat_marionette_wood) matByName.mat_marionette_wood.color.set(p.wood);
        if (matByName.mat_marionette_porcelain) matByName.mat_marionette_porcelain.color.set(p.porcelain);
        if (matByName.mat_bard_hair) matByName.mat_bard_hair.color.set(p.hair);
        if (matByName.mat_bard_plume) matByName.mat_bard_plume.color.set(p.plume);
        if (matByName.mat_bard_arcane) {
            matByName.mat_bard_arcane.color.set(g);
            setDayEmissive(matByName.mat_bard_arcane, g, 0.32);
            setNightEmissive(matByName.mat_bard_arcane, g, 1.45);
        }
        if (matByName.decal_arcane_sigil) {
            setDayEmissive(matByName.decal_arcane_sigil, g, 0.12);
            setNightEmissive(matByName.decal_arcane_sigil, g, 0.55);
        }
    });

    // ---- 1. Tiered Humanoid Rig Trunk ----
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- 2. Pelvis, Torso & Layered Bard Doublet ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('bard_torso_shirt', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const doubletGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 40, lapelFlare: 0.015 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bard_velvet_doublet', doubletGeo, matCoat)));
    doubletGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('bard_waist_sash', sashGeo, matLeather));
    sashGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('bard_buckle_frame', buckleFrameGeo, matBrass, false);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('bard_buckle_gem', buckleGemGeo, matArcane, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Asymmetric diagonal arcane bandolier across chest
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -0.92, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('bard_bandolier', bandolierGeo, matLeather));
    bandolierGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.34, 0.012 * S);
    const broochGeo = makeLatheProfile([[0, -0.01 * S], [0.024 * S, -0.008 * S], [0.028 * S, 0], [0.022 * S, 0.01 * S], [0, 0.012 * S]], 12);
    const brooch = makeMesh('bard_chest_brooch', broochGeo, matBrass, false);
    brooch.rotation.x = Math.PI * 0.5;
    brooch.position.set(broochPos[0], broochPos[1], broochPos[2]);
    trunk.torsoPivot.add(brooch);
    broochGeo.dispose();

    const broochGem = makeMesh('bard_brooch_gem', new THREE.OctahedronGeometry(0.015 * S, 0), matArcane, false);
    broochGem.position.set(broochPos[0], broochPos[1], broochPos[2] + 0.010 * S);
    trunk.torsoPivot.add(broochGem);

    // Asymmetric left-hip scroll pouch
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, Math.PI * 0.48, 0.026 * S);
    const pouchGeo = makeRoundedBox(0.065 * S, 0.088 * S, 0.072 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = makeMesh('bard_scroll_pouch', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    pouchMesh.rotation.z = -0.14;
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const scrollGeo = makeLatheProfile([[0, -0.042 * S], [0.016 * S, -0.042 * S], [0.016 * S, 0.042 * S], [0, 0.042 * S]], 10);
    const scrollMesh = makeMesh('bard_pouch_scroll', scrollGeo, matShirt, false);
    scrollMesh.rotation.set(0.32, 0, -0.25);
    scrollMesh.position.set(pouchPos[0] + 0.008 * S, pouchPos[1] + 0.036 * S, pouchPos[2]);
    trunk.hipsPivot.add(scrollMesh);
    scrollGeo.dispose();

    // Soft-skinned rear velvet coattail (pure Bone->Bone under hipsPivot)
    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.28 * S * buildWidth, 0.36 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.24,
        curveZ: -0.055 * S, wrapCurvX: 1.15, pleatAmp: 0.012 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('bard_coattail', coattailGeo, matCoatDouble, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true,
        parent: coattailPivot, ignoreGroundAlign: true, shadow: true
    });
    coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();

    // ---- 3. Neck, Ruffled Bard Collar, Vinyl Head, Face, Hair & Headgear ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.062 * S, -0.018 * S], [0.112 * S, -0.014 * S], [0.128 * S, 0.004 * S],
        [0.118 * S, 0.022 * S], [0.076 * S, 0.026 * S], [0.062 * S, 0.012 * S]
    ], 16);
    const collarMesh = makeMesh('bard_ruff_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('bard_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeLatheProfile([[0, -0.004 * S], [0.022 * S, -0.002 * S], [0.024 * S, 0.003 * S], [0, 0.005 * S]], 10, [1.25, 0.72, 1.0]);
        const blushMesh = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        blushMesh.rotation.x = Math.PI * 0.5;
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'bare_head',
        underHelmet: headgearStyle !== 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'plumed_tricorne') {
        const hatGroup = makeOffsetGroup(trunk.headPivot, 'bard_tricorne_offset', [-0.08, 0.06, -0.10], [0, L.headH * 0.88, -0.01 * S]);
        const crownGeo = makeLatheProfile([
            [0, 0], [0.165 * S, 0], [0.175 * S, 0.025 * S], [0.148 * S, 0.115 * S],
            [0.108 * S, 0.142 * S], [0, 0.150 * S]
        ], 18);
        hatGroup.add(markNamedPart(makeMesh('bard_hat_crown', crownGeo, matCoat)));
        crownGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0.168 * S, 0.016 * S], [0.178 * S, 0.022 * S], [0.174 * S, 0.050 * S], [0.164 * S, 0.052 * S]
        ], 18);
        hatGroup.add(makeMesh('bard_hat_band', bandGeo, matBrass, false));
        bandGeo.dispose();

        const brimGeo = makeLatheProfile([
            [0.140 * S, -0.008 * S], [0.275 * S, 0.006 * S], [0.290 * S, 0.036 * S],
            [0.268 * S, 0.052 * S], [0.155 * S, 0.020 * S]
        ], 18, [1.06, 1.0, 1.12]);
        hatGroup.add(makeMesh('bard_hat_brim', brimGeo, matCoat));
        brimGeo.dispose();

        const plumeGeo = makeFeatherGeo(0.28 * S, 0.072 * S, 0.014 * S, { droop: 0.065 * S, curveX: -0.04 * S, side: 'r', style: 'plume_phoenix' });
        const plumeMesh = makeMesh('bard_hat_plume', plumeGeo, matPlume);
        plumeMesh.position.set(-0.155 * S, 0.055 * S, 0.04 * S);
        plumeMesh.rotation.set(0.45, -2.55, 0.28);
        hatGroup.add(plumeMesh);
        plumeGeo.dispose();

        const hatClasp = makeMesh('bard_hat_clasp', new THREE.OctahedronGeometry(0.022 * S, 0), matArcane, false);
        hatClasp.position.set(-0.165 * S, 0.042 * S, 0.055 * S);
        hatGroup.add(hatClasp);
    } else if (headgearStyle === 'jester_coronet') {
        const crownGroup = makeOffsetGroup(trunk.headPivot, 'bard_coronet_offset', [-0.06, 0, 0], [0, L.headH * 0.84, 0.01 * S]);
        const circletGeo = makeLatheProfile([
            [0.162 * S, 0], [0.184 * S, 0.005 * S], [0.186 * S, 0.048 * S], [0.164 * S, 0.054 * S]
        ], 18);
        crownGroup.add(markNamedPart(makeMesh('bard_coronet_band', circletGeo, matBrass)));
        circletGeo.dispose();

        const rBell = 0.024 * S;
        for (const sgn of [-1, 1]) {
            const hornPts = [
                [sgn * 0.14 * S, 0.04 * S, 0.02 * S],
                [sgn * 0.22 * S, 0.14 * S, -0.02 * S],
                [sgn * 0.28 * S, 0.16 * S, -0.08 * S],
                [sgn * 0.26 * S, 0.09 * S, -0.10 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.036 * S, 0.026 * S, 0.018 * S, 0.010 * S], 12, 8);
            crownGroup.add(makeMesh(`bard_jester_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matCoat));
            hornGeo.dispose();

            const bellGeo = new THREE.SphereGeometry(rBell, 10, 8);
            const bellMesh = makeMesh(`bard_jester_bell_${sgn > 0 ? 'l' : 'r'}`, bellGeo, matBrass, false);
            bellMesh.position.set(sgn * 0.26 * S, 0.075 * S, -0.10 * S);
            crownGroup.add(bellMesh);
        }

        const crestGem = makeMesh('bard_coronet_gem', new THREE.OctahedronGeometry(0.026 * S, 0), matArcane, false);
        crestGem.position.set(0, 0.062 * S, 0.185 * S);
        crownGroup.add(crestGem);
    } else {
        const clipGeo = makeRoundedBox(0.038 * S, 0.020 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const clipMesh = makeMesh('bard_hair_clip', clipGeo, matBrass, false);
        snapToSurface(clipMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: 44, elevationDeg: 26, normalOffset: 0.018 * S });
        clipGeo.dispose();
    }

    // ---- 4. Arms, Cuffs, Mitten Hands & Tiered Baroque Pauldrons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.98,
            clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bard_cuff_${side}`, cuffGeo, matShirt));
        cuffGeo.dispose();

        const trimCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.48, yEndFrac: 0.62,
            clearance: 0.018 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bard_cuff_trim_${side}`, trimCuffGeo, matBrass, false));
        trimCuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }),
                0.12
            );
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matCoat);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(pW * 0.92, 0.020 * S, 0.032 * S, 0.006 * S, 2, 2.4);
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matBrass, false);
            pTrim.position.set(sgn * (pW * 0.36), 0.036 * S, 0);
            pTrim.rotation.z = -sgn * 0.35;
            pPivot.add(pTrim);
            pTrimGeo.dispose();
        }
    }

    // ---- 5. Legs & Sculpted Bard Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matShirt, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // ---- 6. Back-Mounted Arcane Marionette Harness, Resonator Core & Puppet Rig ----
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const packZ = -(L.torsoD * 0.50 + L.packD * 0.38);

    const dorsalBoxGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.022 * S, 2, 2.35, 0.92);
    const dorsalBox = markNamedPart(makeMesh('marionette_dorsal_pack', dorsalBoxGeo, matWood));
    dorsalBox.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(dorsalBox);
    dorsalBoxGeo.dispose();

    // Brass corner frame & harness brackets embedding into torso
    const dorsalRimGeo = makeRoundedBox(L.packW + 0.018 * S, L.packH * 0.24, L.packD + 0.014 * S, 0.012 * S, 2, 2.5);
    const dorsalRimTop = makeMesh('marionette_pack_rim_top', dorsalRimGeo, matBrass, false);
    dorsalRimTop.position.set(0, packY + L.packH * 0.36, packZ);
    trunk.upperTorsoHost.add(dorsalRimTop);
    const dorsalRimBot = makeMesh('marionette_pack_rim_bot', dorsalRimGeo, matBrass, false);
    dorsalRimBot.position.set(0, packY - L.packH * 0.36, packZ);
    trunk.upperTorsoHost.add(dorsalRimBot);
    dorsalRimGeo.dispose();

    // Circular back-pack sigil medallion (face: '-z' outer back)
    const medalPlateGeo = makeLatheProfile([
        [0, -0.008 * S], [0.068 * S, -0.008 * S], [0.072 * S, 0.006 * S], [0.066 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const medalPlate = makeMesh('marionette_sigil_plate', medalPlateGeo, matBrass, false);
    medalPlate.rotation.x = -Math.PI * 0.5;
    medalPlate.position.set(0, packY - 0.015 * S, packZ - L.packD * 0.5 - 0.004 * S);
    trunk.upperTorsoHost.add(medalPlate);
    medalPlateGeo.dispose();
    mountSurfaceDecal('decal_pack_sigil', medalPlate, decalSigil, [0.118 * S, 0.118 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    // Standard energy core_pivot mounted at top of dorsal pack
    const corePivot = makeBonePivot('core_pivot', trunk.upperTorsoHost, [0, packY + L.packH * 0.54, packZ - 0.01 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    });
    const coreCrystal = markNamedPart(makeMesh('arcane_resonator_core', new THREE.OctahedronGeometry(0.044 * S, 0), matArcane, false));
    coreCrystal.scale.set(0.85, 1.35, 0.85);
    corePivot.add(coreCrystal);

    const coreCageGeo = makeLatheProfile([
        [0, -0.02 * S], [0.048 * S, -0.018 * S], [0.056 * S, 0.006 * S], [0.042 * S, 0.012 * S], [0, 0.008 * S]
    ], 12);
    const coreCradle = makeMesh('arcane_core_cradle', coreCageGeo, matBrass, false);
    coreCradle.position.set(0, packY + L.packH * 0.48, packZ - 0.01 * S);
    trunk.upperTorsoHost.add(coreCradle);
    coreCageGeo.dispose();

    // Twin arched brass support booms rising from dorsal pack to the overhead crossbar
    const crossbarLocalY = trunk.toUpperTorsoY(L.crossbarY);
    for (const sgn of [-1, 1]) {
        const boomPts = [
            [sgn * L.packW * 0.34, packY + L.packH * 0.32, packZ],
            [sgn * (L.packW * 0.42), packY + L.packH * 0.85, packZ - 0.07 * S],
            [sgn * (L.packW * 0.24), crossbarLocalY - 0.04 * S, L.crossbarZ + 0.02 * S],
            [sgn * 0.045 * S, crossbarLocalY, L.crossbarZ]
        ];
        const boomGeo = makeTaperedTube(boomPts, [0.020 * S, 0.017 * S, 0.015 * S, 0.014 * S], 14, 8);
        trunk.upperTorsoHost.add(makeMesh(`marionette_boom_${sgn > 0 ? 'l' : 'r'}`, boomGeo, matBrass));
        boomGeo.dispose();
    }

    // Articulated Marionette Control Crossbar Pivot
    const crossbarPivot = makeBonePivot('marionette_crossbar_pivot', trunk.upperTorsoHost, [0, crossbarLocalY, L.crossbarZ], {
        role: 'mechanism_rocker', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-24, 24], z: [-18, 18] },
        idleMotion: { swayAmpDeg: 5, swayHz: 0.55 }
    });

    const mainBarGeo = makeRoundedBox(L.crossbarHalfW * 2, 0.032 * S, 0.036 * S, 0.008 * S, 2, 2.4);
    crossbarPivot.add(markNamedPart(makeMesh('marionette_crossbar_main', mainBarGeo, matWood)));
    mainBarGeo.dispose();

    const crossBarGeo = makeRoundedBox(0.036 * S, 0.030 * S, L.crossbarDepth * 2, 0.008 * S, 2, 2.4);
    crossbarPivot.add(makeMesh('marionette_crossbar_cross', crossBarGeo, matWood));
    crossBarGeo.dispose();

    const hubCapGeo = makeLatheProfile([[0, -0.026 * S], [0.034 * S, -0.022 * S], [0.040 * S, 0], [0.032 * S, 0.028 * S], [0, 0.038 * S]], 12);
    crossbarPivot.add(makeMesh('marionette_crossbar_hub', hubCapGeo, matBrass, false));
    hubCapGeo.dispose();

    const rSpool = 0.018 * S;
    for (const sgn of [-1, 1]) {
        const capGeo = makeLatheProfile([[0, -0.022 * S], [rSpool, -0.020 * S], [rSpool * 1.15, 0], [rSpool, 0.020 * S], [0, 0.024 * S]], 10);
        const cap = makeMesh(`crossbar_spool_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass, false);
        cap.rotation.z = sgn * Math.PI * 0.5;
        cap.position.set(sgn * L.crossbarHalfW, 0, 0);
        crossbarPivot.add(cap);
        capGeo.dispose();

        const spoolGlow = makeMesh(`crossbar_glow_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.012 * S, 8, 6), matArcane, false);
        spoolGlow.position.set(sgn * (L.crossbarHalfW + 0.022 * S), 0, 0);
        crossbarPivot.add(spoolGlow);

        if (pauldronsTier === 3) {
            const lanternStrut = makeStrutBetween(
                `crossbar_lantern_chain_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.crossbarHalfW - 0.02 * S), -0.01 * S, 0],
                [sgn * (L.crossbarHalfW - 0.02 * S), -0.095 * S, 0],
                0.004 * S, matBrass, { parent: crossbarPivot, embed: 0.008 * S, shadow: false }
            );
            lanternStrut.castShadow = false;
            const lanternGeo = makeLatheProfile([
                [0, -0.036 * S], [0.022 * S, -0.026 * S], [0.026 * S, 0], [0.020 * S, 0.026 * S], [0, 0.034 * S]
            ], 8);
            const lantern = makeMesh(`crossbar_lantern_${sgn > 0 ? 'l' : 'r'}`, lanternGeo, matArcane, false);
            lantern.position.set(sgn * (L.crossbarHalfW - 0.02 * S), -0.118 * S, 0);
            crossbarPivot.add(lantern);
            lanternGeo.dispose();
        }
    }

    // Articulated Suspended Marionette Puppet Companion (parented under crossbarPivot)
    const marionettePivot = makeBonePivot('marionette_pivot', crossbarPivot, [0, L.puppetDropY, -0.02 * S], {
        role: 'companion_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-28, 28], z: [-22, 22] },
        idleMotion: { swayAmpDeg: 8, swayHz: 0.65 }
    });

    const rMarionetteHead = 0.056 * S;
    const pHeadGeo = makeLatheProfile([
        [0, -rMarionetteHead * 0.92], [rMarionetteHead * 0.65, -rMarionetteHead * 0.72],
        [rMarionetteHead, -rMarionetteHead * 0.08], [rMarionetteHead * 0.96, rMarionetteHead * 0.55],
        [rMarionetteHead * 0.55, rMarionetteHead * 0.95], [0, rMarionetteHead]
    ], 14);
    const pHead = markNamedPart(makeMesh('marionette_head', pHeadGeo, matPorcelain));
    pHead.position.set(0, 0, 0);
    marionettePivot.add(pHead);
    pHeadGeo.dispose();

    // Marionette glowing theatrical eyes & tiny conical jester cap
    for (const sgn of [-1, 1]) {
        const pEye = makeMesh(`marionette_eye_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.011 * S, 8, 6), matArcane, false);
        pEye.position.set(sgn * 0.022 * S, -0.004 * S, -rMarionetteHead * 0.88);
        marionettePivot.add(pEye);
    }

    const pCapGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0.005 * S], [0.046 * S, 0.025 * S], [0.018 * S, 0.085 * S], [0, 0.098 * S]
    ], 12);
    const pCap = makeMesh('marionette_cap', pCapGeo, matCoat);
    pCap.position.set(0, rMarionetteHead * 0.72, 0);
    pCap.rotation.z = 0.18;
    marionettePivot.add(pCap);
    pCapGeo.dispose();

    const pRuffGeo = makeLatheProfile([
        [0.024 * S, -0.010 * S], [0.064 * S, -0.006 * S], [0.068 * S, 0.006 * S], [0.024 * S, 0.010 * S]
    ], 12);
    const pRuff = makeMesh('marionette_ruff', pRuffGeo, matShirt, false);
    pRuff.position.set(0, -rMarionetteHead * 0.96, 0);
    marionettePivot.add(pRuff);
    pRuffGeo.dispose();

    // Sculpted hourglass wooden marionette torso
    const pTorsoGeo = makeLatheProfile([
        [0, -0.11 * S], [0.042 * S, -0.105 * S], [0.026 * S, -0.055 * S],
        [0.048 * S, -0.012 * S], [0.036 * S, 0.006 * S], [0, 0.010 * S]
    ], 12);
    const pTorso = markNamedPart(makeMesh('marionette_torso', pTorsoGeo, matWood));
    pTorso.position.set(0, -rMarionetteHead * 1.04, 0);
    marionettePivot.add(pTorso);
    pTorsoGeo.dispose();

    const pHeart = makeMesh('marionette_heart_gem', new THREE.OctahedronGeometry(0.014 * S, 0), matArcane, false);
    pHeart.position.set(0, -rMarionetteHead * 1.04 - 0.035 * S, -0.046 * S);
    marionettePivot.add(pHeart);

    // Marionette ball-jointed wooden arms & legs
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shPos = [sgn * 0.052 * S, -rMarionetteHead * 1.04 - 0.018 * S, 0];
        const handPos = [sgn * 0.145 * S, -rMarionetteHead * 1.04 - 0.068 * S, -0.035 * S];
        const pJoint = makeMesh(`marionette_sh_${tag}`, new THREE.SphereGeometry(0.015 * S, 8, 6), matBrass, false);
        pJoint.position.set(shPos[0], shPos[1], shPos[2]);
        marionettePivot.add(pJoint);
        makeStrutBetween(`marionette_arm_${tag}`, shPos, handPos, [0.013 * S, 0.010 * S], matWood, { parent: marionettePivot, embed: 0.008 * S });
        const pHand = makeMesh(`marionette_hand_${tag}`, new THREE.SphereGeometry(0.016 * S, 8, 6), matPorcelain, false);
        pHand.position.set(handPos[0], handPos[1], handPos[2]);
        marionettePivot.add(pHand);

        const hipPos = [sgn * 0.026 * S, -rMarionetteHead * 1.04 - 0.105 * S, 0];
        const footPos = [sgn * 0.046 * S, -rMarionetteHead * 1.04 - 0.215 * S, -0.015 * S];
        makeStrutBetween(`marionette_leg_${tag}`, hipPos, footPos, [0.014 * S, 0.010 * S], matWood, { parent: marionettePivot, embed: 0.008 * S });
        const pFoot = makeMesh(`marionette_foot_${tag}`, makeRoundedBox(0.026 * S, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.3), matLeather, false);
        pFoot.position.set(footPos[0], footPos[1], footPos[2]);
        marionettePivot.add(pFoot);
    }

    // 4 Taut Arcane Marionette Strings bridging crossbarPivot directly to marionettePivot (zero floating!)
    makeStrutBetween('arcane_string_head', [0, -0.01 * S, -0.02 * S], [0, L.puppetDropY + rMarionetteHead * 0.85, -0.02 * S], 0.0032 * S, matArcane, { parent: crossbarPivot, embed: 0.010 * S, shadow: false });
    makeStrutBetween('arcane_string_hand_l', [L.crossbarHalfW * 0.62, -0.01 * S, -0.02 * S], [0.145 * S, L.puppetDropY - rMarionetteHead * 1.04 - 0.068 * S, -0.055 * S], 0.0032 * S, matArcane, { parent: crossbarPivot, embed: 0.010 * S, shadow: false });
    makeStrutBetween('arcane_string_hand_r', [-L.crossbarHalfW * 0.62, -0.01 * S, -0.02 * S], [-0.145 * S, L.puppetDropY - rMarionetteHead * 1.04 - 0.068 * S, -0.055 * S], 0.0032 * S, matArcane, { parent: crossbarPivot, embed: 0.010 * S, shadow: false });
    makeStrutBetween('arcane_string_back', [0, -0.01 * S, -L.crossbarDepth * 0.72], [0, L.puppetDropY - rMarionetteHead * 1.04 - 0.035 * S, -0.04 * S], 0.0032 * S, matArcane, { parent: crossbarPivot, embed: 0.010 * S, shadow: false });

    // ---- 7. Standard & Role-Specific Sockets + Analytical Collider ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.02 * S, pouchPos[1], pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', crossbarPivot, [0, 0.042 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_bard_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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