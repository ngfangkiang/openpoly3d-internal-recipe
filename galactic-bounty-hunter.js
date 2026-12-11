// Asset: galactic_bounty_hunter | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: #1 humanoid_character (scifi_trooper) | Rig: biped_humanoid | Vinyl Chibi (4.2x)
// Hero Features: Sealed Tactical Helmet + Articulated Rangefinder + Tiered Twin Jet-Thruster Pack

export const meta = {
    id: 'galactic_bounty_hunter',
    name: 'Galactic Bounty Hunter with Jet-Thruster Pack',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'jetpack_thrusters'],
    sceneTags: ['character', 'scifi', 'trooper', 'bounty_hunter', 'jetpack', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'beskar_slate', options: ['beskar_slate', 'crimson_syndicate', 'desert_nomad'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        jetpackTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Beskar Vanguard', values: { colorway: 'beskar_slate', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, jetpackTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Tracker', values: { colorway: 'desert_nomad', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, jetpackTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Enforcer', values: { colorway: 'crimson_syndicate', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, jetpackTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Hunter', values: { colorway: 'beskar_slate', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, jetpackTier: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Mercenary', values: { colorway: 'desert_nomad', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 3, jetpackTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['plasma_bounty_carbine', 'twin_jet_thruster_pack', 'holo_bounty_puck', 'orbital_bounty_skiff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeStrutBetween, bakeConvexEdgeHighlight, makeVinylHead,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildHumanoidFacialFeatures, makeSkinnedLimb, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['beskar_slate', 'crimson_syndicate', 'desert_nomad'], 'beskar_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const jetpackTier = clampInt(options.jetpackTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, jetpackTier, nightMode, scale: S });

    const PALETTES = {
        beskar_slate: {
            armor: '#7D8A99', suit: '#353C48', leather: '#5A3A22', darkTrim: '#2A303B',
            brass: '#D4A24C', visor: '#131C26', glow: '#00E5FF', thruster: '#38D6FF'
        },
        crimson_syndicate: {
            armor: '#A83846', suit: '#2B2E38', leather: '#472B20', darkTrim: '#22262E',
            brass: '#D9A74E', visor: '#1B1418', glow: '#FF9E2C', thruster: '#FF6B2B'
        },
        desert_nomad: {
            armor: '#C2A578', suit: '#4D5B52', leather: '#6E4726', darkTrim: '#3B342D',
            brass: '#B8C4D0', visor: '#17201E', glow: '#FF7A2F', thruster: '#FFB13B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.beskar_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const thrusterHex = resolveHex(accentColor, pal.thruster);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.45 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.245 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S,
        packW: 0.27 * S * (0.94 + jetpackTier * 0.06),
        packH: 0.34 * S * (0.92 + jetpackTier * 0.06),
        packD: 0.135 * S,
        packCenterY: 0.26 * S,
        rTank: 0.048 * S * (0.92 + jetpackTier * 0.06),
        rNozzle: 0.040 * S,
        rEar: 0.042 * S,
        rCore: 0.036 * S
    });

    const matSuit = makeMat('mat_hunter_suit', 'cloth_accent', { color: pal.suit, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_hunter_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matDarkTrim = makeMat('mat_hunter_dark', 'secondary_trim', { color: pal.darkTrim, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines' });
    const matArmor = makeMat('mat_hunter_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.32, microKind: 'metal'
    });
    const matBrass = makeMat('mat_hunter_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.38
    });
    const matVisor = makeMat('mat_hunter_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.44, hdrMetalness: 0.78, hdrClearcoat: 0.88, clearcoat: 0.72
    });
    const matGlow = makeMat('mat_hunter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matThrusterGlow = makeMat('mat_hunter_thruster', 'emissive_core', {
        color: thrusterHex, roughness: 0.14, metalness: 0.08,
        emissive: thrusterHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: thrusterHex, dayEmissiveIntensity: 0.38,
        nightEmissive: thrusterHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matThrusterGlow, { pulseHz: 2.4, pulseAmpRange: [0.76, 1.24] });

    const matChestDecal = makeCanvasDecal('mat_chest_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.darkTrim;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.72, h * 0.56);
        ctx.lineTo(w * 0.5, h * 0.46);
        ctx.lineTo(w * 0.28, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.brass;
        ctx.fillRect(w * 0.36, h * 0.64, w * 0.28, h * 0.07);
    }, { size: 256, clipCircle: true, roughness: 0.34, emissive: glowHex, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    const matPackDecal = makeCanvasDecal('mat_pack_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(26,30,38,0.85)';
        ctx.fillRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.08, h * 0.10, w * 0.84, h * 0.80);
        ctx.fillStyle = pal.brass;
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(w * (0.14 + i * 0.19), h * 0.18, w * 0.12, h * 0.14);
        }
        ctx.fillStyle = '#E8EDF2';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('JT-7', w * 0.5, h * 0.64, w * 0.74);
        ctx.fillStyle = glowHex;
        ctx.fillRect(w * 0.20, h * 0.74, w * 0.60, h * 0.08);
    }, { size: 256, roughness: 0.42, emissive: glowHex, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.beskar_slate;
        const g = rHex(applied.accentColor, p.glow);
        const t = rHex(applied.accentColor, p.thruster);
        if (matByName.mat_hunter_armor) matByName.mat_hunter_armor.color.set(p.armor);
        if (matByName.mat_hunter_suit) matByName.mat_hunter_suit.color.set(p.suit);
        if (matByName.mat_hunter_leather) matByName.mat_hunter_leather.color.set(p.leather);
        if (matByName.mat_hunter_dark) matByName.mat_hunter_dark.color.set(p.darkTrim);
        if (matByName.mat_hunter_brass) matByName.mat_hunter_brass.color.set(p.brass);
        if (matByName.mat_hunter_visor) matByName.mat_hunter_visor.color.set(p.visor);
        if (matByName.mat_hunter_glow) {
            matByName.mat_hunter_glow.color.set(g);
            setDayEmissive(matByName.mat_hunter_glow, g, 0.30);
            setNightEmissive(matByName.mat_hunter_glow, g, 1.45);
        }
        if (matByName.mat_hunter_thruster) {
            matByName.mat_hunter_thruster.color.set(t);
            setDayEmissive(matByName.mat_hunter_thruster, t, 0.38);
            setNightEmissive(matByName.mat_hunter_thruster, t, 1.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Pelvis & Torso ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const codGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.11 * S, 0.045 * S, 0.016 * S, 2, 2.4, 0.78), 0.12);
    const codPlate = makeMesh('pelvis_armor_guard', codGeo, matArmor);
    codPlate.position.set(0, 0.025 * S, pelvisD * 0.44);
    trunk.hipsPivot.add(codPlate);
    codGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('tactical_flak_vest', vestGeo, matDarkTrim)));
    vestGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.019 * S }),
        0.10
    );
    const cuirassMesh = markNamedPart(makeMesh('char_chest_plate', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    // Chest Energy Core (core_pivot) & Circular Crest Decal
    const chestCorePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.002 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [chestCorePos[0], trunk.toUpperTorsoY(chestCorePos[1]), chestCorePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreBezelGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rCore * 1.18, -0.012 * S], [L.rCore * 1.24, 0.002 * S],
        [L.rCore * 1.06, 0.012 * S], [L.rCore * 0.78, 0.012 * S], [L.rCore * 0.72, 0.004 * S], [0, 0.004 * S]
    ], 16);
    const coreBezel = markNamedPart(makeMesh('chest_core_bezel', coreBezelGeo, matBrass));
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreLensGeo = makeLatheProfile([
        [0, 0.002 * S], [L.rCore * 0.72, 0.002 * S], [L.rCore * 0.64, 0.011 * S], [0, 0.013 * S]
    ], 16);
    const coreLens = makeMesh('chest_core_lens', coreLensGeo, matGlow, false);
    coreLens.rotation.x = Math.PI * 0.5;
    corePivot.add(coreLens);
    coreLensGeo.dispose();

    const chestBadgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.38, 0.002 * S);
    const badgeBaseGeo = makeLatheProfile([
        [0, -0.008 * S], [0.032 * S, -0.008 * S], [0.032 * S, 0.006 * S], [0, 0.006 * S]
    ], 14);
    const badgeBase = makeMesh('chest_crest_plate', badgeBaseGeo, matDarkTrim);
    badgeBase.position.set(chestBadgePos[0], trunk.toUpperTorsoY(chestBadgePos[1]), chestBadgePos[2]);
    badgeBase.rotation.set(Math.PI * 0.5, 0, -0.34);
    trunk.upperTorsoHost.add(badgeBase);
    badgeBaseGeo.dispose();
    mountSurfaceDecal('chest_crest_decal', badgeBase, matChestDecal, [0.056 * S, 0.056 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Utility Belt, Buckle & Asymmetric Hip Gear
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('belt_buckle', buckleGeo, matBrass);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0.72, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.044 * S, 0.012 * S, 2, 2.3);
    const pouchL = makeMesh('belt_pouch_l', pouchGeo, matLeather);
    pouchL.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchL.rotation.y = 0.65;
    trunk.torsoPivot.add(pouchL);
    pouchGeo.dispose();

    const detonatorPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, Math.PI - 0.58, 0.016 * S);
    const detGeo = makeLatheProfile([
        [0, -0.052 * S], [0.022 * S, -0.052 * S], [0.024 * S, -0.042 * S],
        [0.024 * S, 0.042 * S], [0.022 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const detonator = makeMesh('thermal_detonator_back', detGeo, matBrass);
    detonator.position.set(detonatorPos[0], detonatorPos[1], detonatorPos[2]);
    detonator.rotation.set(0, 0.4, Math.PI * 0.5);
    trunk.torsoPivot.add(detonator);
    detGeo.dispose();

    // Hero Asymmetry #1: Diagonal Cross-Chest Ammo Bandolier
    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.58, 0.006 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.68, 0.006 * S);
    const bandGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    const bandMesh = markNamedPart(makeMesh('ammo_bandolier', bandGeo, matLeather));
    trunk.torsoPivot.add(bandMesh);
    bandGeo.dispose();

    const shellGeo = makeLatheProfile([
        [0, -0.020 * S], [0.0085 * S, -0.020 * S], [0.0085 * S, 0.012 * S], [0.005 * S, 0.022 * S], [0, 0.024 * S]
    ], 8);
    for (let i = 0; i < 4; i++) {
        const u = 0.24 + i * 0.17;
        const yS = L.torsoH * 0.90 * (1 - u) + 0.11 * S * u;
        const angS = 0.58 * (1 - u) + (-0.68) * u;
        const pS = torsoSpec.evalOuterSurfaceAt(yS, angS, 0.016 * S);
        const shell = makeMesh(`bandolier_charge_${i + 1}`, shellGeo, matBrass);
        shell.position.set(pS[0], pS[1], pS[2]);
        shell.rotation.set(0.08, angS * 0.7, 0.55);
        trunk.torsoPivot.add(shell);
    }
    shellGeo.dispose();

    // ---- Neck, Sealed Bounty Hunter Helmet, Visor & Articulated Rangefinder ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.12 * S, 12), matDarkTrim);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.024 * S], [0.078 * S, -0.024 * S], [0.084 * S, 0], [0.076 * S, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const collarMesh = makeMesh('armor_neck_seal', collarGeo, matArmor);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matDarkTrim));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matDarkTrim, vocoderFrame: matArmor, vocoderGlow: matGlow
    }, { headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle, accentColor: glowHex });

    const helmCfg = {
        style: 'eva_helmet',
        expand: 1.13,
        crownExpand: 1.14,
        sideExpand: 1.12,
        backExpand: 1.14,
        wallThick: 0.018 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 32,
        faceBotElevDeg: -24,
        aperturePower: 2.3,
        cheekDamp: 0.34,
        browOverhang: 0.012 * S
    };
    const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
    const helmMesh = markNamedPart(makeMesh('bounty_helmet_shell', helmGeo, matArmor));
    helmMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(helmMesh);
    helmGeo.dispose();

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg, visorStyle: 'tactical_armored', domeBulge: 0.014 * S, keelRidge: 0.010 * S, browStep: 0.008 * S
    });
    const visorMesh = markNamedPart(makeMesh('bounty_helmet_visor', visorGeo, matVisor));
    visorMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(visorMesh);
    visorGeo.dispose();

    // Helmet Crown Crest (safe elevation >= 48 deg on front, sweeping to rear)
    const crestPts = [
        evalVinylHeadPoint(L.headH, 0, 50, 0.036 * S),
        evalVinylHeadPoint(L.headH, 0, 74, 0.046 * S),
        evalVinylHeadPoint(L.headH, 180, 78, 0.046 * S),
        evalVinylHeadPoint(L.headH, 180, 42, 0.042 * S),
        evalVinylHeadPoint(L.headH, 180, 12, 0.036 * S)
    ];
    const crestGeo = makeTaperedTube(crestPts, [0.014 * S, 0.020 * S, 0.022 * S, 0.018 * S, 0.012 * S], 14, 8, {
        profile: 'd_trim', widthHint: [1, 0, 0]
    });
    const crestMesh = makeMesh('helmet_crown_crest', crestGeo, matBrass);
    crestMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(crestMesh);
    crestGeo.dispose();

    // Helmet Ear Caps & Rear Vent Detail
    const earCapGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rEar, -0.016 * S], [L.rEar * 0.94, 0.012 * S], [L.rEar * 0.72, 0.020 * S], [0, 0.020 * S]
    ], 14);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.022 * S);
        const earCap = makeMesh(`helmet_ear_cap_${side}`, earCapGeo, matBrass);
        earCap.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        earCap.rotation.z = -sgn * Math.PI * 0.5;
        trunk.headPivot.add(earCap);
    }
    earCapGeo.dispose();

    const rearHelmPt = evalVinylHeadPoint(L.headH, 180, -8, 0.022 * S);
    const rearVentGeo = makeRecessedPanel(0.11 * S, 0.068 * S, 0.028 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
    const rearVent = makeMesh('helmet_rear_vent', rearVentGeo, matDarkTrim);
    rearVent.position.set(rearHelmPt[0], L.headH * 0.46 + rearHelmPt[1], rearHelmPt[2]);
    trunk.headPivot.add(rearVent);
    rearVentGeo.dispose();

    // Hero Asymmetry #2: Articulated Right-Ear Rangefinder Stalk (rangefinder_pivot)
    const rfBasePt = evalVinylHeadPoint(L.headH, -90, 2, 0.036 * S);
    const rfPivot = mountPivotAtLocal('rangefinder_pivot', trunk.headPivot, [rfBasePt[0], L.headH * 0.46 + rfBasePt[1], rfBasePt[2]], {
        role: 'rangefinder_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 15] }
    });
    const rfStalkH = 0.165 * S;
    const rfStalk = makeStrutBetween('rangefinder_stalk', [0, 0, 0], [-0.016 * S, rfStalkH, 0.008 * S], [0.008 * S, 0.006 * S], matBrass, { embed: 0.008 * S, parent: rfPivot });
    const rfHeadGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.044 * S, 0.007 * S, 2, 2.5);
    const rfHead = markNamedPart(makeMesh('rangefinder_head', rfHeadGeo, matDarkTrim));
    rfHead.position.set(-0.002 * S, rfStalkH + 0.008 * S, 0.014 * S);
    rfPivot.add(rfHead);
    rfHeadGeo.dispose();
    const rfOpticGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const rfOptic = makeMesh('rangefinder_optic', rfOpticGeo, matGlow, false);
    rfOptic.position.set(0.010 * S, rfStalkH + 0.008 * S, 0.034 * S);
    rfPivot.add(rfOptic);
    rfOpticGeo.dispose();

    // ---- Hero Back Focal Anchor: Tiered Twin Jet-Thruster Pack ----
    const packBackZ = -(L.torsoD * 0.5 + L.packD * 0.42);
    const packY = trunk.toUpperTorsoY(L.packCenterY);
    const packBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.026 * S, 2, 2.4, 0.90), 0.12);
    const packBody = markNamedPart(makeMesh('jetpack_chassis', packBodyGeo, matArmor));
    packBody.position.set(0, packY, packBackZ);
    trunk.upperTorsoHost.add(packBody);
    packBodyGeo.dispose();

    const packBridgeGeo = makeRoundedBox(L.packW * 0.72, L.packH * 0.68, 0.065 * S, 0.016 * S, 2, 2.4);
    const packBridge = makeMesh('jetpack_mount_harness', packBridgeGeo, matDarkTrim);
    packBridge.position.set(0, packY, -(L.torsoD * 0.44));
    trunk.upperTorsoHost.add(packBridge);
    packBridgeGeo.dispose();

    const packPanelGeo = makeRecessedPanel(L.packW * 0.64, L.packH * 0.44, 0.032 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
    const packPanel = makeMesh('jetpack_back_panel', packPanelGeo, matDarkTrim);
    packPanel.position.set(0, packY - 0.01 * S, packBackZ - L.packD * 0.46);
    trunk.upperTorsoHost.add(packPanel);
    packPanelGeo.dispose();
    mountSurfaceDecal('jetpack_stencil_decal', packPanel, matPackDecal, [L.packW * 0.48, L.packH * 0.30], {
        face: '-z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.014 * S
    });

    // Twin Propellant Tanks & Articulated Thruster Nozzles (thruster_l/r_pivot)
    const tankH = L.packH * 0.94;
    const tankGeo = makeLatheProfile([
        [0, -tankH * 0.5], [L.rTank * 0.76, -tankH * 0.5], [L.rTank, -tankH * 0.38],
        [L.rTank, tankH * 0.36], [L.rTank * 0.82, tankH * 0.48], [L.rTank * 0.45, tankH * 0.52], [0, tankH * 0.52]
    ], 16);
    const bandRingGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rTank * 1.12, -0.012 * S], [L.rTank * 1.12, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const nozzleGeo = makeLatheProfile([
        [0, 0.024 * S], [L.rNozzle * 0.68, 0.024 * S], [L.rNozzle * 0.58, 0.0],
        [L.rNozzle * 0.96, -0.068 * S], [L.rNozzle * 1.05, -0.078 * S], [L.rNozzle * 0.74, -0.078 * S],
        [L.rNozzle * 0.44, -0.018 * S], [0, -0.018 * S]
    ], 16);
    const flameCoreGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rNozzle * 0.62, -0.016 * S], [L.rNozzle * 0.48, -0.066 * S], [0, -0.088 * S]
    ], 12);

    const tankOffsetX = L.packW * 0.5 + L.rTank * 0.66;
    const thrusterPivots = {};
    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = side === 'l' ? 1 : -1;
        const tx = sgn * tankOffsetX;
        const tz = packBackZ - 0.008 * S;
        const tankMesh = markNamedPart(makeMesh(`jetpack_tank_${side}`, tankGeo, matArmor));
        tankMesh.position.set(tx, packY + 0.01 * S, tz);
        trunk.upperTorsoHost.add(tankMesh);

        for (const bY of [-0.08 * S, 0.08 * S]) {
            const band = makeMesh(`jetpack_tank_band_${side}_${bY > 0 ? 'top' : 'bot'}`, bandRingGeo, matBrass);
            band.position.set(tx, packY + 0.01 * S + bY, tz);
            trunk.upperTorsoHost.add(band);
        }
        makeStrutBetween(`jetpack_tank_strut_${side}`, [sgn * (L.packW * 0.36), packY, packBackZ], [tx, packY, tz], 0.018 * S, matDarkTrim, {
            embed: 0.015 * S, parent: trunk.upperTorsoHost
        });

        const tPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [tx, packY - tankH * 0.46, tz], {
            role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
        });
        thrusterPivots[side] = tPivot;
        const tOffset = makeOffsetGroup(tPivot, `thruster_${side}_offset`, { rot: [0.18, 0, sgn * 0.16] });
        tOffset.add(markNamedPart(makeMesh(`jetpack_nozzle_${side}`, nozzleGeo, matDarkTrim)));
        tOffset.add(makeMesh(`jetpack_thruster_core_${side}`, flameCoreGeo, matThrusterGlow, false));
        addSocket(`thruster_fx_${idx + 1}`, tOffset, [0, -0.084 * S, 0], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });
    }
    tankGeo.dispose();
    bandRingGeo.dispose();
    nozzleGeo.dispose();
    flameCoreGeo.dispose();

    // Jetpack Tier >= 2: Central Dorsal Rocket Warhead & Upper Intake Cowls
    if (jetpackTier >= 2) {
        const rocketGeo = makeLatheProfile([
            [0, -0.06 * S], [0.032 * S, -0.06 * S], [0.034 * S, 0.04 * S],
            [0.026 * S, 0.095 * S], [0.014 * S, 0.145 * S], [0, 0.165 * S]
        ], 14);
        const rocketMesh = markNamedPart(makeMesh('jetpack_dorsal_rocket', rocketGeo, matBrass));
        rocketMesh.position.set(0, packY + L.packH * 0.50, packBackZ - 0.004 * S);
        trunk.upperTorsoHost.add(rocketMesh);
        rocketGeo.dispose();

        const cowlGeo = makeRoundedBox(0.056 * S, 0.042 * S, 0.052 * S, 0.012 * S, 2, 2.3);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cowl = makeMesh(`jetpack_intake_${side}`, cowlGeo, matDarkTrim);
            cowl.position.set(sgn * (L.packW * 0.34), packY + L.packH * 0.50, packBackZ + 0.01 * S);
            trunk.upperTorsoHost.add(cowl);
        }
        cowlGeo.dispose();
    }

    // Jetpack Tier >= 3: Swept Orbital Stabilizer Wings & Glowing Aux Boost Vents
    if (jetpackTier >= 3) {
        const wingPts = [
            [0, -0.065 * S], [0.165 * S, -0.025 * S], [0.195 * S, 0.045 * S], [0.065 * S, 0.075 * S], [0, 0.055 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.10);
        const ventGlowGeo = makeRoundedBox(0.014 * S, 0.052 * S, 0.016 * S, 0.004 * S, 2, 2.4);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wing = markNamedPart(makeMesh(`jetpack_stabilizer_wing_${side}`, wingGeo, matArmor));
            wing.position.set(sgn * (tankOffsetX + L.rTank * 0.55), packY + 0.04 * S, packBackZ - 0.012 * S);
            wing.rotation.set(0, sgn < 0 ? Math.PI : 0, sgn * 0.14);
            trunk.upperTorsoHost.add(wing);

            const auxVent = makeMesh(`jetpack_aux_glow_${side}`, ventGlowGeo, matGlow, false);
            auxVent.position.set(sgn * (tankOffsetX + L.rTank * 0.96), packY - 0.04 * S, packBackZ - 0.014 * S);
            trunk.upperTorsoHost.add(auxVent);
        }
        wingGeo.dispose();
        ventGlowGeo.dispose();
    }

    // ---- Arms, Tiered Pauldrons, Asymmetric Gauntlets & Mitten Hands ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matArmor)));
        vambraceGeo.dispose();

        if (side === 'l') {
            const padGeo = makeRoundedBox(0.036 * S, 0.072 * S, 0.022 * S, 0.006 * S, 2, 2.4);
            const wristPad = makeMesh('wrist_datapad_l', padGeo, matDarkTrim);
            wristPad.position.set(0.048 * S, -L.lowerArmLen * 0.48, 0.014 * S);
            arm.lowerAttachFrame.add(wristPad);
            padGeo.dispose();

            const ledGeo = makeRoundedBox(0.016 * S, 0.026 * S, 0.008 * S, 0.002 * S, 2, 2.4);
            const wristLed = makeMesh('wrist_datapad_glow', ledGeo, matGlow, false);
            wristLed.position.set(0.056 * S, -L.lowerArmLen * 0.48, 0.016 * S);
            arm.lowerAttachFrame.add(wristLed);
            ledGeo.dispose();
        } else {
            const emitterGeo = makeLatheProfile([
                [0, -0.048 * S], [0.012 * S, -0.048 * S], [0.012 * S, 0.042 * S], [0.008 * S, 0.052 * S], [0, 0.052 * S]
            ], 10);
            const emitter = makeMesh('wrist_flamer_emitter_r', emitterGeo, matBrass);
            emitter.position.set(-0.048 * S, -L.lowerArmLen * 0.52, 0.016 * S);
            arm.lowerAttachFrame.add(emitter);
            emitterGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capW = 0.105 * S;
            const capGeo = makeCurvedPatch(capW, 0.105 * S, 0.018 * S, 3.0 / capW, 1.5 / capW, { oval: 0.74 });
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matArmor);
            capMesh.position.set(sgn * 0.025 * S, -0.02 * S, 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.132 * S * (0.88 + pauldronsTier * 0.09);
            const pH = 0.145 * S * (0.90 + pauldronsTier * 0.06);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / pW, 1.4 / pH, { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeCurvedPatch(pW * 0.90, pH * 0.24, 0.014 * S, 2.7 / pW, 1.2 / pH, { oval: 0.65 });
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matBrass);
            trimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            trimMesh.position.set(sgn * (pW * 0.38), 0.036 * S, 0);
            pPivot.add(trimMesh);
            trimGeo.dispose();
        }
    }

    // Tier 3 Asymmetric Right-Shoulder Micro-Missile Pod
    if (pauldronsTier >= 3) {
        const podPivot = mountPivotAtLocal('pod_lid_pivot', trunk.upperTorsoHost, [
            -(L.shoulderHalfW + 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.092 * S), -0.015 * S
        ], {
            role: 'weapon_pod', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 30] }
        });
        const podGeo = makeRoundedBox(0.088 * S, 0.068 * S, 0.115 * S, 0.012 * S, 2, 2.5);
        podPivot.add(markNamedPart(makeMesh('shoulder_missile_pod', podGeo, matDarkTrim)));
        podGeo.dispose();

        const warheadGeo = makeLatheProfile([[0, -0.012 * S], [0.012 * S, -0.012 * S], [0.012 * S, 0.008 * S], [0, 0.016 * S]], 10);
        for (const [dx, dy] of [[-0.020 * S, 0.014 * S], [0.020 * S, 0.014 * S], [-0.020 * S, -0.014 * S], [0.020 * S, -0.014 * S]]) {
            const wh = makeMesh(`pod_warhead_${dx > 0 ? 'l' : 'r'}_${dy > 0 ? 't' : 'b'}`, warheadGeo, matBrass);
            wh.position.set(dx, dy, 0.056 * S);
            wh.rotation.x = Math.PI * 0.5;
            podPivot.add(wh);
        }
        warheadGeo.dispose();
    }

    // ---- Legs, Thigh Armor, Knee Guards & Armored Boots ----
    let legR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        if (side === 'r') legR = leg;
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighPlateGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.78, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_armor_${side}`, thighPlateGeo, matArmor));
        thighPlateGeo.dispose();

        if (side === 'r') {
            const holsterGeo = makeRoundedBox(0.042 * S, 0.135 * S, 0.072 * S, 0.012 * S, 2, 2.4);
            const holster = makeMesh('thigh_holster_r', holsterGeo, matLeather);
            holster.position.set(-0.076 * S, -L.upperLegLen * 0.46, 0.008 * S);
            leg.upperAttachFrame.add(holster);
            holsterGeo.dispose();
        }

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.082 * S, 0.018 * S, 3.6 / (0.088 * S), 1.8 / (0.082 * S), { oval: 0.70 }), 0.10);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matBrass);
        kneeGuard.position.set(0, -0.025 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matDarkTrim, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- Sockets & Colliders ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.98, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, packY, packBackZ - L.packD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.11 * S), 0], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    if (legR) {
        addSocket('thigh_holster_r', legR.upperBone, [-0.088 * S, -L.upperLegLen * 0.46, 0.01 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_ranged', 'weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_jetpack',
        type: 'box',
        parentNode: trunk.upperTorsoHost,
        center: [0, packY, packBackZ],
        halfExtents: [tankOffsetX + L.rTank, L.packH * 0.52, L.packD * 0.58],
        layer: 'equipment'
    });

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