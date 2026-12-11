// Asset: astral_mage_boss | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi boss archmage with articulated dorsal astrolabe halo, layered celestial robes,
// asymmetric star bandolier & belt pouch, skinned robe coattails, and 6-channel facial morphs.

export const meta = {
    id: 'astral_mage_boss',
    name: 'Astral Mage Boss',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'boss_enemy', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'mage', 'boss', 'astral', 'cosmic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'celestial_indigo', options: ['celestial_indigo', 'solar_eclipse', 'nebula_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.96, max: 1.24, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'astral_crown', options: ['astral_crown', 'mage_hood', 'bare_waves'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Celestial Archon', values: { colorway: 'celestial_indigo', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'astral_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Stargazer', values: { colorway: 'celestial_indigo', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'bare_waves', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Solar Eclipse Lord', values: { colorway: 'solar_eclipse', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'astral_crown', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Astral Awakening', values: { colorway: 'celestial_indigo', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'mage_hood', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Nebula Cultist', values: { colorway: 'nebula_crimson', accentColor: '#FF3B6B', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['astral_archmage_staff', 'celestial_spell_tome', 'arcane_rune_circle', 'starlight_familiar_owl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        makeBonePivot, makeOffsetGroup, registerJoint, registerStyleUpdater, snapToSurface,
        makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['celestial_indigo', 'solar_eclipse', 'nebula_crimson'], 'celestial_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['astral_crown', 'mage_hood', 'bare_waves'], 'astral_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        celestial_indigo: {
            robe: '#2B3263', lining: '#1D2245', trim: '#4B3A6B', leather: '#3B2B47',
            metal: '#E2B857', skin: '#F4C8AE', hair: '#272B3F', gem: '#00E5FF', blush: '#FF8A80'
        },
        solar_eclipse: {
            robe: '#262938', lining: '#1B1D29', trim: '#6B3E2E', leather: '#473127',
            metal: '#E8B04B', skin: '#F0C0A0', hair: '#302624', gem: '#FF9E2C', blush: '#FF8A80'
        },
        nebula_crimson: {
            robe: '#5E233A', lining: '#3B1828', trim: '#2E264A', leather: '#3A2333',
            metal: '#D8B36A', skin: '#F4C6A8', hair: '#252230', gem: '#FF3B6B', blush: '#FF8A80'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.celestial_indigo;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rHaloOuter: 0.27 * S,
        rHaloInner: 0.175 * S,
        haloZ: -(0.245 * S * 0.5 + 0.105 * S)
    });

    const matSkin = makeMat('mat_astral_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRobe = makeMat('mat_astral_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLining = makeMat('mat_astral_lining', 'cloth_accent', { color: pal.lining, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matTrimCloth = makeMat('mat_astral_trim_cloth', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_astral_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_astral_metal', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_astral_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_astral_blush', 'organic_skin', { color: pal.blush, roughness: 0.52, metalness: 0.0 });
    const matGem = makeMat('mat_astral_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_astral_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181C3A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E2B857';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.64, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI / 2;
            const rad = i % 2 === 0 ? r * 0.56 : r * 0.22;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    const matTabardDecal = makeCanvasDecal('mat_astral_tabard_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E2B857';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.12, h * 0.08, w * 0.76, h * 0.84);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, w * 0.19, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E2B857';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.66, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.15);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.stroke();
    }, {
        width: 256, height: 384, roughness: 0.42, metalness: 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.08,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.celestial_indigo;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_astral_robe) matByName.mat_astral_robe.color.set(p.robe);
        if (matByName.mat_astral_lining) matByName.mat_astral_lining.color.set(p.lining);
        if (matByName.mat_astral_trim_cloth) matByName.mat_astral_trim_cloth.color.set(p.trim);
        if (matByName.mat_astral_leather) matByName.mat_astral_leather.color.set(p.leather);
        if (matByName.mat_astral_metal) matByName.mat_astral_metal.color.set(p.metal);
        if (matByName.mat_astral_hair) matByName.mat_astral_hair.color.set(p.hair);
        if (matByName.mat_astral_gem) {
            matByName.mat_astral_gem.color.set(g);
            setDayEmissive(matByName.mat_astral_gem, g, 0.32);
            setNightEmissive(matByName.mat_astral_gem, g, 1.45);
        }
        if (matByName.mat_astral_sigil_decal) {
            setDayEmissive(matByName.mat_astral_sigil_decal, g, 0.12);
            setNightEmissive(matByName.mat_astral_sigil_decal, g, 0.75);
        }
        if (matByName.mat_astral_tabard_decal) {
            setDayEmissive(matByName.mat_astral_tabard_decal, g, 0.08);
            setNightEmissive(matByName.mat_astral_tabard_decal, g, 0.55);
        }
    });

    // ---- 1. Tiered Trunk & Layered Celestial Torso ----
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrimCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTrimCloth));
    trunk.torsoPivot.add(torsoMesh);

    const robeTunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 18, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_robe_tunic', robeTunicGeo, matRobe)));
    robeTunicGeo.dispose();

    const mantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.56, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.018 * S
    });
    const mantleMesh = markNamedPart(makeMesh('char_mantle_cuirass', mantleGeo, matMetal));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.148 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_obi_sash', obiGeo, matLeather));
    obiGeo.dispose();

    // Belt centerpiece medallion + astral core gem
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.005 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.4), 0.12);
    const buckle = makeMesh('char_sash_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const buckleGem = makeMesh('char_sash_gem', buckleGemGeo, matGem, false);
    buckleGem.scale.set(0.95, 1.25, 0.55);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Chest circular astral sigil plate + decal
    const chestMedallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0, 0.006 * S);
    const chestDiscGeo = new THREE.CylinderGeometry(0.044 * S, 0.048 * S, 0.016 * S, 16);
    chestDiscGeo.rotateX(Math.PI * 0.5);
    const chestDisc = makeMesh('char_chest_sigil_plate', chestDiscGeo, matMetal);
    chestDisc.position.set(chestMedallionPos[0], trunk.toUpperTorsoY(chestMedallionPos[1]), chestMedallionPos[2]);
    trunk.upperTorsoHost.add(chestDisc);
    mountSurfaceDecal('char_chest_sigil_decal', chestDisc, matSigilDecal, [0.076 * S, 0.076 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    chestDiscGeo.dispose();

    // Hero Asymmetry: diagonal celestial bandolier + off-center brooch + right-hip scroll pouch
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [0.105 * S * buildWidth, L.torsoH * 0.90, 0.045 * S],
        [-0.125 * S * buildWidth, 0.095 * S, 0.055 * S],
        { mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(makeMesh('char_bandolier_strap', bandolierGeo, matLeather));
    bandolierGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.58, 0.014 * S);
    const broochGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
    const brooch = makeMesh('char_chest_brooch', broochGeo, matGem, false);
    brooch.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    trunk.upperTorsoHost.add(brooch);
    broochGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.25, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.062 * S, 0.092 * S, 0.048 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = makeMesh('char_belt_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, -1.25, -0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('char_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(0, 0.012 * S, 0.022 * S);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Sculpted high mage collar around neck_column (watertight torus + flared rear mantle collar)
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.072 * S, 0, Math.cos(a) * 0.070 * S]);
    }
    const collarRingGeo = makeTaperedTube(collarPts, 0.018 * S, 20, 8, { closed: true });
    const collarRing = makeMesh('char_neck_collar_ring', collarRingGeo, matTrimCloth);
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(collarRing);
    collarRingGeo.dispose();

    const highCollarGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S * buildWidth, 0.14 * S, 0.018 * S, 4.2 / Math.max(0.1, 0.24 * S), 0.9 / Math.max(0.08, 0.14 * S), { oval: 0.45 }), 0.10);
    const highCollar = makeMesh('char_high_collar_back', highCollarGeo, matRobe);
    highCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.036 * S), -0.078 * S);
    highCollar.rotation.set(-0.24, Math.PI, 0);
    trunk.upperTorsoHost.add(highCollar);
    highCollarGeo.dispose();

    // Front ceremonial tabard + decal
    const tabardGeo = makeRoundedBox(0.118 * S, 0.27 * S, 0.018 * S, 0.006 * S, 2, 2.2, 0.86);
    const tabardMesh = makeMesh('char_front_tabard', tabardGeo, matRobe);
    tabardMesh.position.set(0, -0.078 * S, hipSlice.rz + 0.018 * S);
    tabardMesh.rotation.set(-0.08, 0, 0);
    trunk.hipsPivot.add(tabardMesh);
    mountSurfaceDecal('char_tabard_sigil_decal', tabardMesh, matTabardDecal, [0.095 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.0045
    });
    tabardGeo.dispose();

    // Skinned rear robe coattail (robe_hem_pivot -> robe_hem_1..3_bone)
    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.055 * S, -(hipSlice.rz + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 38], y: [-18, 18], z: [-15, 15] }
    });
    const coattailGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.56 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.86, bottomWidthRatio: 1.38,
        curveZ: -0.065 * S, wrapCurvX: 1.15, pleatAmp: 0.011 * S, pleatCount: 5, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('char_robe_coattail', coattailGeo, matLining, {
        boneCount: 3, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot, shadow: true
    });
    coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();

    // ---- 2. Back-View Focal Anchor: Dorsal Astral Astrolabe Halo (halo_pivot -> core_pivot) ----
    const bracketPosY = trunk.toUpperTorsoY(L.torsoH * 0.78);
    const backMountZ = -(L.torsoD * 0.5 - 0.008 * S);
    const haloBracketGeo = makeRoundedBox(0.082 * S, 0.082 * S, 0.042 * S, 0.012 * S, 2, 2.4);
    const haloBracket = makeMesh('halo_back_bracket', haloBracketGeo, matMetal);
    haloBracket.position.set(0, bracketPosY, backMountZ - 0.014 * S);
    trunk.upperTorsoHost.add(haloBracket);
    haloBracketGeo.dispose();

    makeStrutBetween('halo_mount_strut', [0, bracketPosY, backMountZ], [0, bracketPosY, L.haloZ + 0.01 * S], [0.018 * S, 0.014 * S], matMetal, {
        embed: 0.015 * S, radialSeg: 8, parent: trunk.upperTorsoHost
    });

    const haloPivot = makeBonePivot('halo_pivot', trunk.upperTorsoHost, [0, bracketPosY, L.haloZ], {
        role: 'vfx_spinner', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 10, spinAxis: 'z' }
    });

    const haloHubGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.028 * S, 14);
    haloHubGeo.rotateX(Math.PI * 0.5);
    haloPivot.add(makeMesh('halo_center_hub', haloHubGeo, matMetal));
    haloHubGeo.dispose();

    const haloOuterGeo = new THREE.TorusGeometry(L.rHaloOuter, 0.014 * S, 10, 32);
    haloPivot.add(markNamedPart(makeMesh('halo_outer_ring', haloOuterGeo, matMetal)));
    haloOuterGeo.dispose();

    const haloInnerGeo = new THREE.TorusGeometry(L.rHaloInner, 0.010 * S, 8, 28);
    haloPivot.add(makeMesh('halo_inner_ring', haloInnerGeo, matMetal));
    haloInnerGeo.dispose();

    const rOrb = 0.021 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        makeStrutBetween(`halo_spoke_${i + 1}`, [cosA * 0.024 * S, sinA * 0.024 * S, 0], [cosA * (L.rHaloOuter + 0.048 * S), sinA * (L.rHaloOuter + 0.048 * S), 0], [0.010 * S, 0.004 * S], matMetal, {
            embed: 0.008 * S, radialSeg: 6, parent: haloPivot
        });
        const orbGeo = makeFaceted(new THREE.OctahedronGeometry(rOrb, 0));
        const orb = makeMesh(`halo_star_orb_${i + 1}`, orbGeo, matGem, false);
        orb.position.set(cosA * L.rHaloOuter, sinA * L.rHaloOuter, 0);
        orb.rotation.set(0, 0, ang);
        haloPivot.add(orb);
        orbGeo.dispose();
    }

    const corePivot = makeBonePivot('core_pivot', haloPivot, [0, 0, -0.012 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z']
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.14);
    corePivot.add(markNamedPart(makeMesh('astral_core_gem', coreGeo, matGem, false)));
    coreGeo.dispose();

    // ---- 3. Head, Face, Hair & Headgear ----
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.024 * L.headH, 10, 8);
        blushGeo.scale(1.45, 0.72, 0.35);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'bare_waves',
        underHelmet: headgearStyle === 'mage_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'astral_crown') {
        const crownGroup = makeOffsetGroup(trunk.headPivot, 'astral_crown_offset', { pos: [0, L.headH * 0.46, 0], rot: [0.06, 0, -0.05] });
        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 46, 0.012 * S);
            bandPts.push(pt);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.013 * S, 24, 8, { closed: true });
        crownGroup.add(markNamedPart(makeMesh('astral_crown_band', bandGeo, matMetal)));
        bandGeo.dispose();

        const spireSpecs = [
            { name: 'crown_spire_center', az: 0, h: 0.125 * S, r: 0.020 * S },
            { name: 'crown_spire_l', az: 34, h: 0.088 * S, r: 0.015 * S },
            { name: 'crown_spire_r', az: -34, h: 0.088 * S, r: 0.015 * S }
        ];
        for (const sp of spireSpecs) {
            const basePt = evalVinylHeadPoint(L.headH, sp.az, 46, 0.012 * S);
            const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(sp.r, sp.h, 4)), 0.14);
            const spire = makeMesh(sp.name, spireGeo, matMetal);
            spire.position.set(basePt[0], basePt[1] + sp.h * 0.45, basePt[2]);
            spire.rotation.set(0.18, (sp.az * Math.PI) / 180, 0);
            crownGroup.add(spire);
            spireGeo.dispose();
        }
        const gemPt = evalVinylHeadPoint(L.headH, 0, 50, 0.022 * S);
        const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
        const crownGem = makeMesh('crown_center_gem', crownGemGeo, matGem, false);
        crownGem.scale.set(0.85, 1.3, 0.7);
        crownGem.position.set(gemPt[0], gemPt[1] + 0.032 * S, gemPt[2] + 0.010 * S);
        crownGroup.add(crownGem);
        crownGemGeo.dispose();
    } else if (headgearStyle === 'mage_hood') {
        const hoodGeo = makeHoodShell(L.headH, { style: 'mage_deep', tailLength: 0.20 * S, browOverhang: 0.032 * S });
        const hoodMesh = markNamedPart(makeMesh('astral_mage_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 48, 0.044 * S);
        const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        const browGem = makeMesh('hood_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    }

    // ---- 4. Arms, Flared Mage Cuffs, Mitten Hands & Tiered Pauldrons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.049 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.022 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matTrimCloth));
        cuffGeo.dispose();

        const cuffTrimGeo = new THREE.TorusGeometry(0.062 * S, 0.008 * S, 8, 16);
        cuffTrimGeo.rotateX(Math.PI * 0.5);
        const cuffTrim = makeMesh(`cuff_gold_trim_${side}`, cuffTrimGeo, matMetal);
        cuffTrim.position.set(0, -L.lowerArmLen * 0.78, 0);
        arm.lowerAttachFrame.add(cuffTrim);
        cuffTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const epGeo = makeRoundedBox(0.095 * S, 0.042 * S, 0.105 * S, 0.016 * S, 2, 2.4);
            const epMesh = makeMesh(`shoulder_epaulet_${side}`, epGeo, matMetal);
            epMesh.position.set(sgn * (L.shoulderHalfW - 0.008 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0);
            epMesh.rotation.set(0, 0, -sgn * 0.25);
            trunk.upperTorsoHost.add(epMesh);
            epGeo.dispose();
        } else {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.022 * S, 2.6 / Math.max(0.06, pW), 1.4 / Math.max(0.06, 0.145 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_plate_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.026 * S, 0.115 * S, 4)), 0.14);
                const finMesh = makeMesh(`pauldron_spire_${side}`, finGeo, matMetal);
                finMesh.position.set(sgn * (pW * 0.62), 0.065 * S, 0);
                finMesh.rotation.set(0, 0, -sgn * 0.52);
                pPivot.add(finMesh);
                finGeo.dispose();

                const pGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0));
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.42), 0.044 * S, 0.028 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    // ---- 5. Legs, Knee Guards & Ornate Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrimCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.062 * S, 0.026 * S, 0.010 * S, 2, 2.4), 0.10);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneeMesh.position.set(0, -0.022 * S, 0.050 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    // ---- 6. Standard & Mage Role Sockets + Collider + Finalization ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.075 * S, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW + 0.04 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.11 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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