// Asset: flamethrower_trooper | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Pyro Trooper (vinyl_chibi 4.2x head ratio, sealed/hinged visor, dorsal pressurized fuel rig)
// Rig: biped_humanoid (lite_11 / standard_15 ready, hinged visor_pivot, pauldron_l/r_pivot, chest core_pivot)

export const meta = {
    id: 'flamethrower_trooper',
    name: 'Flamethrower Trooper',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'hinged_visor', 'thermal_core'],
    sceneTags: ['character', 'scifi', 'trooper', 'flamethrower', 'pyro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pyro_crimson', options: ['pyro_crimson', 'hazard_amber', 'slate_tactical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.94, max: 1.22, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'sealed_visor', options: ['sealed_visor', 'blast_shield', 'open_visor'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pyro Trooper', values: { colorway: 'pyro_crimson', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'sealed_visor', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout', values: { colorway: 'slate_tactical', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'open_visor', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Incinerator', values: { colorway: 'hazard_amber', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'blast_shield', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops', values: { colorway: 'slate_tactical', accentColor: '#FF6B1A', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'blast_shield', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Breach Veteran', values: { colorway: 'pyro_crimson', accentColor: '#00E5FF', buildWidth: 1.01, pauldronsTier: 3, headgearStyle: 'open_visor', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_flamethrower', 'pyro_fuel_canister', 'napalm_flame_burst', 'industrial_blast_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeOffsetGroup, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pyro_crimson', 'hazard_amber', 'slate_tactical'], 'pyro_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['sealed_visor', 'blast_shield', 'open_visor'], 'sealed_visor');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        pyro_crimson: { armor: '#C93B3B', suit: '#3A3E47', trim: '#282C34', metal: '#7D8794', brass: '#D4A24C', visor: '#1E2A38', tank: '#D95338', glow: '#FF9E2C', skin: '#F2C1A0' },
        hazard_amber: { armor: '#D98B2B', suit: '#353942', trim: '#252930', metal: '#6E7785', brass: '#C99842', visor: '#1A242F', tank: '#C43E32', glow: '#FF7A1A', skin: '#ECC09E' },
        slate_tactical: { armor: '#4C5869', suit: '#2E333C', trim: '#20242B', metal: '#929DAA', brass: '#C79B4B', visor: '#182635', tank: '#B84B36', glow: '#00E5FF', skin: '#F4C6A8' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.pyro_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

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
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        rTank: (pauldronsTier === 1 ? 0.072 : 0.058) * S,
        tankH: (pauldronsTier === 1 ? 0.34 : 0.39) * S,
        tankSpanX: 0.068 * S,
        packBackZ: -(0.125 * S + 0.025 * S)
    });

    const matArmor = makeMat('mat_trooper_armor', 'primary_surface', { color: pal.armor, roughness: 0.42, metalness: 0.10, microKind: 'panel_lines' });
    const matTank = makeMat('mat_trooper_tank', 'primary_surface', { color: pal.tank, roughness: 0.38, metalness: 0.16, microKind: 'metal' });
    const matSuit = makeMat('mat_trooper_suit', 'cloth_accent', { color: pal.suit, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_trooper_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'rubber' });
    const matMetal = makeMat('mat_trooper_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matBrass = makeMat('mat_trooper_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matSkin = makeMat('mat_trooper_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matHair = makeMat('mat_trooper_hair', 'primary_surface', { color: '#262A34', roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matVisor = makeMat('mat_trooper_visor', 'glass_clear', { color: pal.visor, roughness: 0.10, metalness: 0.42, hdrMetalness: 0.78, clearcoat: 0.85, clearcoatRoughness: 0.08 });
    const matGlass = makeMat('mat_trooper_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.56, depthWrite: false, clearcoat: 0.8 });
    const matGlow = makeMat('mat_trooper_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalHazard = makeCanvasDecal('decal_pyro_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#E8A825';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#20242B';
        for (let i = -h; i < w + h; i += 36) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 18, 0);
            ctx.lineTo(i - h + 18, h);
            ctx.lineTo(i - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#20242B';
        ctx.fillRect(w * 0.14, h * 0.22, w * 0.72, h * 0.56);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PYRO-04', w * 0.5, h * 0.52, w * 0.64);
    }, { width: 256, height: 128, roughness: 0.45, transparent: false });

    const decalGauge = makeCanvasDecal('decal_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#F2EDE2';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#282C34';
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 0.85, Math.PI * 2.15);
        ctx.strokeStyle = '#3B8C5A';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 1.78, Math.PI * 2.15);
        ctx.strokeStyle = '#D93B3B';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.strokeStyle = '#20242B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.55, cy - r * 0.45);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.20, dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.10, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.65 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pyro_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trooper_armor) matByName.mat_trooper_armor.color.set(p.armor);
        if (matByName.mat_trooper_tank) matByName.mat_trooper_tank.color.set(p.tank);
        if (matByName.mat_trooper_suit) matByName.mat_trooper_suit.color.set(p.suit);
        if (matByName.mat_trooper_trim) matByName.mat_trooper_trim.color.set(p.trim);
        if (matByName.mat_trooper_metal) matByName.mat_trooper_metal.color.set(p.metal);
        if (matByName.mat_trooper_brass) matByName.mat_trooper_brass.color.set(p.brass);
        if (matByName.mat_trooper_visor) matByName.mat_trooper_visor.color.set(p.visor);
        if (matByName.mat_trooper_glow) {
            matByName.mat_trooper_glow.color.set(g);
            setDayEmissive(matByName.mat_trooper_glow, g, 0.35);
            setNightEmissive(matByName.mat_trooper_glow, g, 1.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matTrim));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const codpieceGeo = makeRoundedBox(0.115 * S, 0.12 * S, 0.052 * S, 0.018 * S, 2, 2.3, 1.15);
    const codpiece = makeMesh('pelvis_armor_plate', codpieceGeo, matArmor);
    codpiece.position.set(0, 0.025 * S, pelvisD * 0.45);
    trunk.hipsPivot.add(codpiece);
    codpieceGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.018 * S });
    trunk.torsoPivot.add(makeMesh('char_undersuit_vest', tunicGeo, matSuit));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.95, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S });
    const cuirass = markNamedPart(makeMesh('char_chest_cuirass', cuirassGeo, matArmor));
    cuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirass);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_utility_belt', beltGeo, matTrim));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.054 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const buckle = makeMesh('belt_buckle', buckleGeo, matBrass);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    // Asymmetric utility pouches on hips (Hero Asymmetry)
    const pouchLPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.46, 0.010 * S);
    const pouchLGeo = makeRoundedBox(0.062 * S, 0.095 * S, 0.075 * S, 0.014 * S, 2, 2.3);
    const pouchL = makeMesh('hip_canister_pouch_l', pouchLGeo, matTrim);
    pouchL.position.set(pouchLPos[0], pouchLPos[1], pouchLPos[2]);
    trunk.torsoPivot.add(pouchL);
    pouchLGeo.dispose();

    const regRPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.48, 0.012 * S);
    const regRGeo = makeRoundedBox(0.054 * S, 0.072 * S, 0.064 * S, 0.010 * S, 2, 2.4);
    const regR = makeMesh('hip_regulator_r', regRGeo, matMetal);
    regR.position.set(regRPos[0], regRPos[1], regRPos[2]);
    trunk.torsoPivot.add(regR);
    regRGeo.dispose();

    // Asymmetric diagonal bandolier strap with 3 thermal igniter cartridges
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.004 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, { mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false });
    const strapMesh = makeMesh('bandolier_strap', strapGeo, matTrim);
    trunk.torsoPivot.add(strapMesh);
    strapGeo.dispose();

    const rCart = 0.012 * S;
    const cartGeo = makeLatheProfile([[0, -0.026 * S], [rCart, -0.024 * S], [rCart, 0.018 * S], [rCart * 0.72, 0.026 * S], [0, 0.028 * S]], 10);
    for (let i = 0; i < 3; i++) {
        const u = 0.28 + i * 0.16;
        const cPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.82 - u * 0.48), 0.56 - u * 0.46, 0.018 * S);
        const cart = makeMesh(`igniter_cart_${i + 1}`, cartGeo, matBrass);
        cart.position.set(cPos[0], cPos[1], cPos[2]);
        cart.rotation.set(0.12, 0.25, -0.52);
        trunk.torsoPivot.add(cart);
    }
    cartGeo.dispose();

    // Recessed Chest Thermal Core (core_pivot)
    const coreSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.73, 0, 0.010 * S);
    const coreHousingGeo = makeRecessedPanel(0.11 * S, 0.072 * S, 0.026 * S, 0.014 * S, 0.012 * S, 0.005 * S, { face: '+z' });
    const coreHousing = makeMesh('chest_core_housing', coreHousingGeo, matMetal);
    coreHousing.position.set(coreSurf[0], trunk.toUpperTorsoY(coreSurf[1]), coreSurf[2] - 0.004 * S);
    trunk.upperTorsoHost.add(coreHousing);
    coreHousingGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreSurf[0], trunk.toUpperTorsoY(coreSurf[1]), coreSurf[2] + 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreOrbGeo = makeRoundedBox(0.062 * S, 0.032 * S, 0.014 * S, 0.008 * S, 2, 2.2);
    corePivot.add(markNamedPart(makeMesh('thermal_core_cell', coreOrbGeo, matGlow)));
    coreOrbGeo.dispose();

    // Armored blast collar around neck_column + neck bridge
    const collarGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.112 * S, 0.022 * S], [0.098 * S, 0.056 * S],
        [0.082 * S, 0.062 * S], [0.074 * S, 0.044 * S], [0.074 * S, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const collarMesh = makeMesh('blast_collar', collarGeo, pauldronsTier >= 3 ? matArmor : matTrim);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.115 * S, 12), matTrim);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    // Head, Facial Features, Helmet & Visor
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const isSealed = headgearStyle === 'sealed_visor';
    if (!isSealed) {
        const rEye = 0.064 * L.headH;
        for (const sgn of [-1, 1]) {
            const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
                radius: rEye, irisColor: glowHex, pupilShape: 'round', highlightStyle: 'single', showLash: true, skinMat: matSkin
            });
            snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22 });
        }
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, vocoderFrame: matMetal, vocoderGlow: matGlow
    }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'visor_vocoder', accentColor: glowHex
    });

    const helmCfg = isSealed
        ? { style: 'eva_helmet', expand: 1.13, wallThick: 0.022 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 34, faceBotElevDeg: -24, crownRidge: 0.014 * S }
        : { style: 'combat_helm', expand: 1.12, wallThick: 0.020 * S, faceOpenHalfWDeg: 58, faceTopElevDeg: 32, faceBotElevDeg: -14, chinGuard: false, browOverhang: 0.014 * S, crownRidge: 0.012 * S };

    const helmGeo = makeHelmetShell(L.headH, helmCfg);
    const helmMesh = markNamedPart(makeMesh('trooper_helmet', helmGeo, matArmor));
    helmMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(helmMesh);
    helmGeo.dispose();

    if (isSealed) {
        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored', keelRidge: 0.015 * S });
        const visorMesh = markNamedPart(makeMesh('trooper_visor', visorGeo, matVisor));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();
    } else {
        const visorOriginLocal = [0, 0.055 * S, 0.018 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + visorOriginLocal[1], visorOriginLocal[2]], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-68, 0] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [headgearStyle === 'open_visor' ? -0.68 : 0, 0, 0] });
        const visorStyle = headgearStyle === 'blast_shield' ? 'riot_shield' : 'combat_goggle';
        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle, pivotOrigin: visorOriginLocal });
        visorOffset.add(markNamedPart(makeMesh('trooper_visor', visorGeo, matGlass)));
        visorGeo.dispose();
    }

    // Twin cheek respirator filter canisters + left comms antenna + right rangefinder
    const rFilter = 0.032 * S;
    const filterGeo = makeLatheProfile([
        [0, -0.022 * S], [rFilter * 0.85, -0.022 * S], [rFilter, -0.014 * S],
        [rFilter, 0.016 * S], [rFilter * 0.78, 0.024 * S], [0, 0.024 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const fPt = evalVinylHeadPoint(L.headH, sgn * 36, -34, 0.024 * S);
        const filt = makeMesh(`respirator_filter_${sgn > 0 ? 'l' : 'r'}`, filterGeo, matMetal);
        filt.position.set(fPt[0], L.headH * 0.46 + fPt[1], fPt[2]);
        filt.rotation.set(Math.PI * 0.45, 0, -sgn * 0.48);
        trunk.headPivot.add(filt);
    }
    filterGeo.dispose();

    const earL = evalVinylHeadPoint(L.headH, 88, 6, 0.028 * S);
    const commsGeo = makeRoundedBox(0.042 * S, 0.072 * S, 0.072 * S, 0.014 * S, 2, 2.3);
    const commsPod = makeMesh('helmet_comms_l', commsGeo, matTrim);
    commsPod.position.set(earL[0], L.headH * 0.46 + earL[1], earL[2]);
    trunk.headPivot.add(commsPod);
    commsGeo.dispose();

    const antGeo = makeTaperedTube([[0, 0, 0], [0.008 * S, 0.07 * S, -0.008 * S], [0.012 * S, 0.145 * S, -0.018 * S]], [0.006 * S, 0.004 * S, 0.003 * S], 6, 6);
    const antMesh = makeMesh('helmet_antenna_l', antGeo, matMetal);
    antMesh.position.set(earL[0] + 0.012 * S, L.headH * 0.46 + earL[1] + 0.024 * S, earL[2] - 0.012 * S);
    trunk.headPivot.add(antMesh);
    antGeo.dispose();

    const earR = evalVinylHeadPoint(L.headH, -86, 12, 0.028 * S);
    const lampGeo = makeRoundedBox(0.038 * S, 0.044 * S, 0.078 * S, 0.010 * S, 2, 2.3);
    const lampBox = makeMesh('helmet_lamp_r', lampGeo, matMetal);
    lampBox.position.set(earR[0], L.headH * 0.46 + earR[1], earR[2] + 0.012 * S);
    trunk.headPivot.add(lampBox);
    lampGeo.dispose();

    const lensGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.012 * S, 10);
    const lampLens = makeMesh('helmet_lamp_lens_r', lensGeo, matGlow, false);
    lampLens.rotation.x = Math.PI * 0.5;
    lampLens.position.set(earR[0], L.headH * 0.46 + earR[1], earR[2] + 0.050 * S);
    trunk.headPivot.add(lampLens);
    lensGeo.dispose();

    // Dorsal Pressurized Pyro Fuel Rig (Back-View Hero Anchor)
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.54);
    const frameW = (pauldronsTier === 1 ? 0.17 : 0.25) * S;
    const frameGeo = makeRoundedBox(frameW, 0.28 * S, 0.075 * S, 0.018 * S, 2, 2.3);
    const packFrame = markNamedPart(makeMesh('pyro_pack_frame', frameGeo, matTrim));
    packFrame.position.set(0, packY, L.packBackZ + 0.022 * S);
    trunk.upperTorsoHost.add(packFrame);
    frameGeo.dispose();

    const rTank = L.rTank;
    const tankHalfH = L.tankH * 0.5;
    const tankGeo = makeLatheProfile([
        [0, -tankHalfH], [rTank * 0.58, -tankHalfH + 0.008 * S], [rTank * 0.94, -tankHalfH + 0.030 * S],
        [rTank, -tankHalfH + 0.055 * S], [rTank, tankHalfH - 0.055 * S],
        [rTank * 0.94, tankHalfH - 0.030 * S], [rTank * 0.58, tankHalfH - 0.008 * S], [0, tankHalfH]
    ], 16);
    const valveGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.024 * S], [0.014 * S, 0.036 * S],
        [0.026 * S, 0.044 * S], [0.026 * S, 0.054 * S], [0, 0.056 * S]
    ], 10);
    const strapBandGeo = makeLatheProfile([
        [0, -0.012 * S], [rTank + 0.006 * S, -0.012 * S], [rTank + 0.006 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);

    const tankOffsetsX = pauldronsTier === 1 ? [0] : [-L.tankSpanX, L.tankSpanX];
    const tankZ = L.packBackZ - rTank * 0.72;
    let mainTankMesh = null;
    for (const [idx, tx] of tankOffsetsX.entries()) {
        const tMesh = markNamedPart(makeMesh(`fuel_tank_${idx + 1}`, tankGeo, matTank));
        tMesh.position.set(tx, packY + 0.02 * S, tankZ);
        trunk.upperTorsoHost.add(tMesh);
        if (idx === 0) mainTankMesh = tMesh;

        const valve = makeMesh(`tank_valve_${idx + 1}`, valveGeo, matBrass);
        valve.position.set(tx, packY + 0.02 * S + tankHalfH - 0.008 * S, tankZ);
        trunk.upperTorsoHost.add(valve);

        for (const by of [-0.08 * S, 0.08 * S]) {
            const band = makeMesh(`tank_band_${idx + 1}_${by > 0 ? 'top' : 'bot'}`, strapBandGeo, matMetal);
            band.position.set(tx, packY + 0.02 * S + by, tankZ);
            trunk.upperTorsoHost.add(band);
        }
    }
    tankGeo.dispose();
    valveGeo.dispose();
    strapBandGeo.dispose();

    if (mainTankMesh) {
        mountSurfaceDecal('decal_tank_hazard', mainTankMesh, decalHazard, [0.085 * S, 0.042 * S], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // Central pressure manifold & round dial gauge
    const maniGeo = makeRoundedBox(pauldronsTier === 1 ? 0.072 * S : 0.16 * S, 0.068 * S, 0.056 * S, 0.012 * S, 2, 2.3);
    const manifold = makeMesh('fuel_manifold', maniGeo, matMetal);
    manifold.position.set(0, packY + 0.04 * S, tankZ - rTank * 0.62);
    trunk.upperTorsoHost.add(manifold);
    maniGeo.dispose();

    const rGauge = 0.028 * S;
    const gaugeBodyGeo = new THREE.CylinderGeometry(rGauge, rGauge * 1.08, 0.022 * S, 14);
    const gaugeBody = makeMesh('pressure_gauge_bezel', gaugeBodyGeo, matBrass);
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(0, packY + 0.04 * S, tankZ - rTank * 0.62 - 0.028 * S);
    trunk.upperTorsoHost.add(gaugeBody);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('decal_pressure_dial', gaugeBody, decalGauge, [rGauge * 1.78, rGauge * 1.78], {
        face: '-y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Pilot-light igniter core on lower manifold
    const pilotGeo = makeRoundedBox(0.042 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.2);
    const pilotMesh = makeMesh('dorsal_pilot_light', pilotGeo, matGlow);
    pilotMesh.position.set(0, packY - 0.095 * S, tankZ - rTank * 0.55);
    trunk.upperTorsoHost.add(pilotMesh);
    pilotGeo.dispose();

    // Flexible armored fuel hose from pack manifold to right hip regulator
    const hosePts = [
        [-0.03 * S, packY - 0.12 * S, tankZ - 0.01 * S],
        [-0.14 * S, packY - 0.18 * S, tankZ + 0.03 * S],
        [-0.19 * S, trunk.toUpperTorsoY(0.14 * S), -0.05 * S],
        [regRPos[0], trunk.toUpperTorsoY(regRPos[1]), regRPos[2] - 0.015 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, [0.014 * S, 0.013 * S, 0.013 * S, 0.014 * S], 14, 8);
    trunk.upperTorsoHost.add(makeMesh('pyro_fuel_hose', hoseGeo, matTrim));
    hoseGeo.dispose();

    if (pauldronsTier >= 3) {
        const cagePts = [
            [-L.tankSpanX - rTank - 0.012 * S, packY - 0.06 * S, tankZ],
            [-L.tankSpanX - rTank - 0.012 * S, packY + tankHalfH + 0.055 * S, tankZ],
            [0, packY + tankHalfH + 0.072 * S, tankZ],
            [L.tankSpanX + rTank + 0.012 * S, packY + tankHalfH + 0.055 * S, tankZ],
            [L.tankSpanX + rTank + 0.012 * S, packY - 0.06 * S, tankZ]
        ];
        const cageGeo = makeTaperedTube(cagePts, 0.010 * S, 16, 8);
        trunk.upperTorsoHost.add(makeMesh('fuel_roll_cage', cageGeo, matMetal));
        cageGeo.dispose();
    }

    // Skinned Arms, Gauntlets, Vinyl Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const gauntletGeo = makeConformedLimbCuff(arm, { clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_${side}`, gauntletGeo, matArmor));
        gauntletGeo.dispose();

        const wristRingGeo = new THREE.CylinderGeometry(0.054 * S, 0.054 * S, 0.022 * S, 12);
        const wristRing = makeMesh(`wrist_coupling_${side}`, wristRingGeo, matBrass);
        wristRing.position.set(0, -L.lowerArmLen * 0.78, 0);
        arm.lowerAttachFrame.add(wristRing);
        wristRingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matTrim, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeRoundedBox(0.095 * S, 0.068 * S, 0.115 * S, 0.024 * S, 2, 2.4);
            const cap = makeMesh(`shoulder_cap_${side}`, capGeo, matArmor);
            cap.position.set(sgn * 0.022 * S, -0.018 * S, 0);
            arm.upperAttachFrame.add(cap);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = (pauldronsTier >= 3 ? 0.155 : 0.132) * S;
            const pH = (pauldronsTier >= 3 ? 0.155 : 0.135) * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.72, 0.022 * S, pH * 0.82, 0.008 * S, 2, 2.3);
            const trimMesh = makeMesh(`pauldron_ridge_${side}`, trimGeo, matMetal);
            trimMesh.rotation.set(0, 0, -sgn * 0.42);
            trimMesh.position.set(sgn * (pW * 0.36), 0.046 * S, 0);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const ventGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.064 * S, 0.008 * S, 2, 2.3);
                const vent = makeMesh(`pauldron_vent_${side}`, ventGeo, matBrass);
                vent.position.set(sgn * (pW * 0.24), 0.064 * S, -0.025 * S);
                pPivot.add(vent);
                ventGeo.dispose();
            }
        }
    }

    // Skinned Legs, Armored Greaves, Knee Pads & Thermal Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-34, 34], y: [-18, 18], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.74, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_armor_${side}`, thighGeo, matArmor));
        thighGeo.dispose();

        const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.62, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_greave_${side}`, greaveGeo, matArmor));
        greaveGeo.dispose();

        const kneeGeo = makeRoundedBox(0.086 * S, 0.078 * S, 0.036 * S, 0.014 * S, 2, 2.3);
        const kneePad = makeMesh(`knee_pad_${side}`, kneeGeo, matMetal);
        kneePad.position.set(0, -0.015 * S, 0.068 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matTrim, sole: matMetal, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard & Role Sockets + Physics Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.13 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, packY, tankZ - rTank - 0.012 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.torsoH * 0.98), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchLPos[0] + 0.028 * S, pouchLPos[1], pouchLPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('thruster_fx', trunk.upperTorsoHost, [0, packY - 0.11 * S, tankZ - rTank * 0.78], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider(animGroup, { name: 'col_trooper_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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