// Asset: bounty_hunter | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi armored frontier bounty hunter with modular headgear, bandolier, articulated pauldrons & twin-thruster jetpack.

export const meta = {
    id: 'bounty_hunter',
    name: 'Bounty Hunter',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'bounty_hunter', 'scifi', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'beskar_slate', options: ['beskar_slate', 'dune_tracker', 'crimson_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.9, max: 1.22, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tactical_helm', options: ['tactical_helm', 'combat_helm', 'nomad_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Guild Tracker', values: { colorway: 'beskar_slate', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'tactical_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout', values: { colorway: 'dune_tracker', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'combat_helm', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Enforcer', values: { colorway: 'crimson_syndicate', accentColor: '', buildWidth: 1.2, pauldronsTier: 3, headgearStyle: 'tactical_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Recon', values: { colorway: 'beskar_slate', accentColor: '#00E5FF', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'combat_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dune Nomad', values: { colorway: 'dune_tracker', accentColor: '#FF9E2C', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'nomad_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bounty_blaster_carbine', 'thermal_detonator_belt', 'holographic_bounty_puck', 'frontier_hover_speeder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor, makeHoodShell,
        evalVinylHeadPoint, mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['beskar_slate', 'dune_tracker', 'crimson_syndicate'], 'beskar_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['tactical_helm', 'combat_helm', 'nomad_hood'], 'tactical_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        beskar_slate: {
            armor: '#687686', suit: '#353C47', leather: '#5A3A22', metal: '#D4A24C',
            visor: '#1A2430', skin: '#EBC0A2', hair: '#262A34', cloth: '#4C5663', glow: '#FF9E2C'
        },
        dune_tracker: {
            armor: '#B68A5C', suit: '#4A433B', leather: '#5C3820', metal: '#D9A74A',
            visor: '#1E2A2E', skin: '#E6B492', hair: '#3B2820', cloth: '#9E7852', glow: '#00E5FF'
        },
        crimson_syndicate: {
            armor: '#9E323E', suit: '#2C2F38', leather: '#3F281E', metal: '#C8A252',
            visor: '#181C24', skin: '#F0C2A4', hair: '#232732', cloth: '#6E2630', glow: '#FF3B6B'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.beskar_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.345 * S * buildWidth, torsoD: 0.245 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S,
        packW: 0.24 * S * buildWidth, packH: 0.26 * S, packD: 0.11 * S
    });

    const matSkin = makeMat('mat_bh_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matArmor = makeMat('mat_bh_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.3, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.28, microKind: 'panel_lines'
    });
    const matSuit = makeMat('mat_bh_suit', 'cloth_accent', {
        color: pal.suit, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCloth = makeMat('mat_bh_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_bh_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_bh_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matDarkIron = makeMat('mat_bh_iron', 'metal_hardware', {
        color: '#343B44', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matHair = makeMat('mat_bh_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matVisor = makeMat('mat_bh_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.1, metalness: 0.42, hdrMetalness: 0.78, hdrClearcoat: 0.9,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matGlow = makeMat('mat_bh_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.1,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matChestDecal = makeCanvasDecal('mat_bh_chest_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141A22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        const barW = [0.68, 0.44, 0.82, 0.56];
        for (let i = 0; i < barW.length; i++) {
            ctx.fillRect(28, 34 + i * 44, (w - 56) * barW[i], 24);
        }
        ctx.fillStyle = '#E8F2FA';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('TRACK-09', 28, h - 24, w - 56);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.1,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.beskar_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bh_armor) matByName.mat_bh_armor.color.set(p.armor);
        if (matByName.mat_bh_suit) matByName.mat_bh_suit.color.set(p.suit);
        if (matByName.mat_bh_cloth) matByName.mat_bh_cloth.color.set(p.cloth);
        if (matByName.mat_bh_leather) matByName.mat_bh_leather.color.set(p.leather);
        if (matByName.mat_bh_metal) matByName.mat_bh_metal.color.set(p.metal);
        if (matByName.mat_bh_visor) {
            matByName.mat_bh_visor.color.set(p.visor);
            setDayEmissive(matByName.mat_bh_visor, g, 0.12);
            setNightEmissive(matByName.mat_bh_visor, g, 0.55);
        }
        if (matByName.mat_bh_glow) {
            matByName.mat_bh_glow.color.set(g);
            setDayEmissive(matByName.mat_bh_glow, g, 0.35);
            setNightEmissive(matByName.mat_bh_glow, g, 1.4);
        }
        if (matByName.mat_bh_chest_decal) {
            setDayEmissive(matByName.mat_bh_chest_decal, g, 0.28);
            setNightEmissive(matByName.mat_bh_chest_decal, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & armored codpiece
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const codGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.105 * S, 0.045 * S, 0.014 * S, 2, 2.3, 0.78), 0.12);
    const codPiece = makeMesh('pelvis_armor_plate', codGeo, matArmor);
    codPiece.position.set(0, 0.02 * S, pelvisD * 0.45);
    trunk.hipsPivot.add(codPiece);
    codGeo.dispose();

    // Base flightsuit torso
    const torsoMesh = markNamedPart(makeMesh('bh_torso_suit', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    // Outer chest cuirass armor plate
    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.02 * S }),
        0.14
    );
    const cuirassMesh = markNamedPart(makeMesh('bh_chest_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    // Chest recessed telemetry plaque + decal
    const plaquePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const plaqueGeo = makeRecessedPanel(0.088 * S, 0.056 * S, 0.02 * S, 0.009 * S, 0.006 * S, 0.004 * S);
    const chestPlaque = makeMesh('bh_chest_telemetry', plaqueGeo, matDarkIron);
    chestPlaque.position.set(plaquePos[0], trunk.toUpperTorsoY(plaquePos[1]), plaquePos[2]);
    trunk.upperTorsoHost.add(chestPlaque);
    plaqueGeo.dispose();
    mountSurfaceDecal('decal_chest_hud', chestPlaque, matChestDecal, [0.064 * S, 0.036 * S], {
        face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.006 * S
    });

    // Asymmetric diagonal leather bandolier + 4 brass thermal cartridges
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.9, Math.PI * 0.24, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, -Math.PI * 0.38, 0.004 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.007 * S, strapWidth: 0.042 * S, strapThick: 0.013 * S, inBackMountSpace: false
    });
    const bandolierMesh = markNamedPart(makeMesh('bh_bandolier_strap', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const rCartridge = 0.01 * S;
    const cartGeo = makeLatheProfile([
        [0, -0.022 * S], [rCartridge, -0.022 * S], [rCartridge, 0.014 * S], [rCartridge * 0.72, 0.022 * S], [0, 0.022 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const u = 0.2 + i * 0.2;
        const cy = L.torsoH * (0.82 - u * 0.56);
        const cAng = (0.22 - u * 0.52) * Math.PI;
        const cPos = torsoSpec.evalOuterSurfaceAt(cy, cAng, 0.016 * S);
        const cart = makeMesh(`bandolier_cartridge_${i + 1}`, cartGeo, matMetal);
        cart.position.set(cPos[0], cPos[1], cPos[2]);
        cart.rotation.set(0.12, cAng, -0.58);
        trunk.torsoPivot.add(cart);
    }
    cartGeo.dispose();

    // Utility waist belt + buckle + 4 bounty pouches
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bh_utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.1 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.054 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('bh_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleCoreGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.2);
    const buckleCore = makeMesh('bh_buckle_beacon', buckleCoreGeo, matGlow, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    const pouchGeo = makeRoundedBox(0.054 * S, 0.072 * S, 0.038 * S, 0.01 * S, 2, 2.3);
    const pouchAngles = [0.58, -0.58, 1.32, -1.32];
    for (let i = 0; i < pouchAngles.length; i++) {
        const ang = pouchAngles[i];
        const pPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, ang, 0.012 * S);
        const pouch = makeMesh(`bh_belt_pouch_${i + 1}`, pouchGeo, i % 2 === 0 ? matLeather : matDarkIron);
        pouch.position.set(pPos[0], pPos[1], pPos[2]);
        pouch.rotation.y = ang;
        trunk.torsoPivot.add(pouch);
    }
    pouchGeo.dispose();

    // Neck bridge + armored gorget collar
    const neckGeo = new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSuit);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [0.062 * S, -0.022 * S], [0.096 * S, -0.022 * S], [0.102 * S, 0.005 * S], [0.088 * S, 0.024 * S], [0.064 * S, 0.024 * S], [0.062 * S, -0.022 * S]
    ], 16);
    const gorgetMesh = makeMesh('bh_neck_gorget', gorgetGeo, matArmor);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.01 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    // Vinyl head + eyes + facial features (morph-ready across all headgear modes)
    const headMesh = markNamedPart(makeMesh('bh_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, pupilShape: 'round', highlightStyle: 'single', showLash: false, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    // Modular Headgear (tactical_helm | combat_helm | nomad_hood)
    if (headgearStyle === 'tactical_helm') {
        const helmCfg = {
            style: 'eva_helmet',
            expand: 0.036 * S, wallThick: 0.016 * S,
            faceOpenHalfWDeg: 52, faceTopElevDeg: 28, faceBotElevDeg: -26,
            browOverhang: 0.018 * S, napeFlare: 0.014 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('bh_tactical_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored', keelRidge: 0.012 * S });
        const visorMesh = markNamedPart(makeMesh('bh_tactical_visor', visorGeo, matVisor));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        // Central crown fin crest
        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 56, 0.05 * S),
            evalVinylHeadPoint(L.headH, 0, 82, 0.056 * S),
            evalVinylHeadPoint(L.headH, 180, 62, 0.052 * S),
            evalVinylHeadPoint(L.headH, 180, 22, 0.044 * S)
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.014 * S, 0.02 * S, 0.018 * S, 0.012 * S], 12, 6, {
            profile: 'd_trim', widthHint: [1, 0, 0]
        });
        const crestMesh = makeMesh('bh_helm_crest', crestGeo, matMetal);
        crestMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        // Cheek ear-pods
        const earPodGeo = makeRoundedBox(0.032 * S, 0.082 * S, 0.068 * S, 0.01 * S, 2, 2.3);
        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.038 * S);
            const pod = makeMesh(`bh_helm_earpod_${sgn > 0 ? 'l' : 'r'}`, earPodGeo, matDarkIron);
            pod.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
            trunk.headPivot.add(pod);
        }
        earPodGeo.dispose();

        // Articulated right-temple rangefinder antenna (Hero Asymmetry)
        const rfAnchor = evalVinylHeadPoint(L.headH, -90, 2, 0.048 * S);
        const rfPivot = mountPivotAtLocal('rangefinder_pivot', trunk.headPivot, [rfAnchor[0], L.headH * 0.46 + rfAnchor[1], rfAnchor[2]], {
            role: 'sensor_stalk', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 85] }
        });
        const rfOffset = makeOffsetGroup(rfPivot, 'rangefinder_offset', { rot: [0.06, 0, -0.05] });
        const stalkGeo = makeRoundedBox(0.014 * S, 0.165 * S, 0.018 * S, 0.004 * S, 2, 2.2);
        const stalkMesh = makeMesh('bh_rf_stalk', stalkGeo, matMetal);
        stalkMesh.position.set(-0.004 * S, 0.075 * S, 0);
        rfOffset.add(stalkMesh);
        stalkGeo.dispose();

        const rfHeadGeo = makeRoundedBox(0.054 * S, 0.028 * S, 0.044 * S, 0.007 * S, 2, 2.3);
        const rfHead = makeMesh('bh_rf_head', rfHeadGeo, matArmor);
        rfHead.position.set(0.012 * S, 0.162 * S, 0.014 * S);
        rfOffset.add(rfHead);
        rfHeadGeo.dispose();

        const rLens = 0.011 * S;
        const rfLensGeo = makeRoundedBox(rLens * 2.2, rLens * 1.1, 0.01 * S, 0.003 * S, 2, 2.2);
        const rfLens = makeMesh('bh_rf_lens', rfLensGeo, matGlow, false);
        rfLens.position.set(0.012 * S, 0.162 * S, 0.036 * S);
        rfOffset.add(rfLens);
        rfLensGeo.dispose();
    } else if (headgearStyle === 'combat_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm',
            expand: 0.034 * S, wallThick: 0.015 * S,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 24, faceBotElevDeg: -10,
            browPeak: 0.014 * S, napeFlare: 0.012 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('bh_combat_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const goggleGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const goggleMesh = markNamedPart(makeMesh('bh_combat_goggles', goggleGeo, matVisor));
        goggleMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(goggleMesh);
        goggleGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'nomad_drape', expand: 0.038 * S, wallThick: 0.015 * S, faceOpenHalfWDeg: 52, shoulderFlare: 0.025 * S
        });
        const hoodMesh = markNamedPart(makeMesh('bh_nomad_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        // Lower-face tactical respirator mask
        const respPt = evalVinylHeadPoint(L.headH, 0, -28, 0.018 * S);
        const respGeo = makeRoundedBox(0.14 * S, 0.078 * S, 0.068 * S, 0.02 * S, 2, 2.3);
        const respMesh = makeMesh('bh_respirator_mask', respGeo, matDarkIron);
        respMesh.position.set(0, L.headH * 0.46 + respPt[1], respPt[2] - 0.008 * S);
        trunk.headPivot.add(respMesh);
        respGeo.dispose();

        const filterGeo = new THREE.CylinderGeometry(0.02 * S, 0.022 * S, 0.028 * S, 10);
        for (const sgn of [-1, 1]) {
            const flt = makeMesh(`bh_resp_filter_${sgn > 0 ? 'l' : 'r'}`, filterGeo, matMetal);
            flt.rotation.set(Math.PI * 0.5, 0, sgn * 0.35);
            flt.position.set(sgn * 0.056 * S, L.headH * 0.46 + respPt[1] - 0.006 * S, respPt[2] + 0.016 * S);
            trunk.headPivot.add(flt);
        }
        filterGeo.dispose();
    }

    // Skinned Arms, Armored Gauntlets, Asymmetric Wrist Tech, Mitten Hands & Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.06 * S, rJoint: 0.05 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const gauntGeo = bakeConvexEdgeHighlight(
            makeConformedLimbCuff(arm, { clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.007 * S }),
            0.12
        );
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bh_gauntlet_${side}`, gauntGeo, matArmor)));
        gauntGeo.dispose();

        if (side === 'l') {
            // Left wrist micro-scanner + twin whistling dart launcher
            const scanGeo = makeRoundedBox(0.022 * S, 0.072 * S, 0.036 * S, 0.006 * S, 2, 2.2);
            const scanBox = makeMesh('bh_wrist_scanner_l', scanGeo, matDarkIron);
            scanBox.position.set(0.056 * S, -L.lowerArmLen * 0.48, 0.014 * S);
            arm.lowerAttachFrame.add(scanBox);
            scanGeo.dispose();

            const ledGeo = makeRoundedBox(0.008 * S, 0.042 * S, 0.018 * S, 0.002 * S, 2, 2.0);
            const ledMesh = makeMesh('bh_wrist_led_l', ledGeo, matGlow, false);
            ledMesh.position.set(0.066 * S, -L.lowerArmLen * 0.48, 0.014 * S);
            arm.lowerAttachFrame.add(ledMesh);
            ledGeo.dispose();
        } else {
            // Right wrist grapple / flame projector housing
            const projGeo = makeRoundedBox(0.024 * S, 0.088 * S, 0.034 * S, 0.006 * S, 2, 2.2);
            const projBox = makeMesh('bh_wrist_projector_r', projGeo, matDarkIron);
            projBox.position.set(-0.056 * S, -L.lowerArmLen * 0.5, 0.018 * S);
            arm.lowerAttachFrame.add(projBox);
            projGeo.dispose();

            const tipGeo = new THREE.CylinderGeometry(0.009 * S, 0.011 * S, 0.038 * S, 8);
            const tipMesh = makeMesh('bh_wrist_nozzle_r', tipGeo, matMetal);
            tipMesh.position.set(-0.056 * S, -L.lowerArmLen * 0.72, 0.022 * S);
            arm.lowerAttachFrame.add(tipMesh);
            tipGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.14 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.76 }),
                0.14
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, side === 'r' && pauldronsTier === 2 ? matMetal : matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeRoundedBox(0.022 * S, 0.055 * S, 0.115 * S, 0.006 * S, 2, 2.2);
                const finMesh = makeMesh(`pauldron_ridge_${side}`, finGeo, matMetal);
                finMesh.position.set(sgn * (pW * 0.22), 0.052 * S, 0);
                finMesh.rotation.z = -sgn * 0.28;
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    // Skinned Legs, Thigh Plates, Asymmetric Right Holster, Knee Guards & Stylized Boots
    let legRRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.07 * S, rJoint: 0.058 * S, rEnd: 0.05 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (side === 'r') legRRef = leg;

        // Armored thigh plate
        const thighGeo = makeCurvedPatch(0.115 * S, 0.145 * S, 0.016 * S, 5.2 / S, 1.2 / S, { oval: 0.72 });
        const thighPlate = makeMesh(`bh_thigh_plate_${side}`, thighGeo, matArmor);
        thighPlate.position.set(sgn * 0.022 * S, -L.upperLegLen * 0.48, 0.068 * S);
        thighPlate.rotation.y = sgn * 0.32;
        leg.upperAttachFrame.add(thighPlate);
        thighGeo.dispose();

        // Armored knee pad
        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.076 * S, 0.044 * S, 0.014 * S, 2, 2.3), 0.12);
        const kneePad = makeMesh(`bh_knee_guard_${side}`, kneeGeo, matArmor);
        kneePad.position.set(0, -0.025 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        if (side === 'r') {
            // Right-thigh quick-draw holster (Hero Asymmetry + thigh_holster_r socket)
            const holstGeo = makeRoundedBox(0.054 * S, 0.145 * S, 0.084 * S, 0.014 * S, 2, 2.3, 0.76);
            const holster = markNamedPart(makeMesh('bh_thigh_holster_r', holstGeo, matLeather));
            holster.position.set(-0.086 * S, -L.upperLegLen * 0.52, 0.008 * S);
            holster.rotation.z = -0.08;
            leg.upperAttachFrame.add(holster);
            holstGeo.dispose();

            const strapGeo = makeRoundedBox(0.155 * S, 0.028 * S, 0.148 * S, 0.008 * S, 2, 2.2);
            const legStrap = makeMesh('bh_holster_strap_r', strapGeo, matDarkIron);
            legStrap.position.set(-0.008 * S, -L.upperLegLen * 0.5, 0);
            leg.upperAttachFrame.add(legStrap);
            strapGeo.dispose();
        } else {
            // Left-thigh compact utility pouch
            const lPouchGeo = makeRoundedBox(0.042 * S, 0.085 * S, 0.068 * S, 0.012 * S, 2, 2.3);
            const lPouch = makeMesh('bh_thigh_pouch_l', lPouchGeo, matLeather);
            lPouch.position.set(0.082 * S, -L.upperLegLen * 0.46, -0.004 * S);
            leg.upperAttachFrame.add(lPouch);
            lPouchGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDarkIron, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Back-View Focal Anchor: Twin-Thruster Bounty Jetpack (tier >= 2) OR Nomad Scarf + Gear Roll (tier 1)
    if (pauldronsTier >= 2) {
        const packZ = -(L.torsoD * 0.5 + L.packD * 0.42);
        const packY = trunk.toUpperTorsoY(L.torsoH * 0.62);

        const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.4, 0.88), 0.14);
        const packHousing = markNamedPart(makeMesh('bh_jetpack_housing', housingGeo, matArmor));
        packHousing.position.set(0, packY, packZ);
        trunk.upperTorsoHost.add(packHousing);
        housingGeo.dispose();

        // Twin side fuel canisters
        const rTank = 0.042 * S;
        const tankGeo = makeLatheProfile([
            [0, -0.11 * S], [rTank * 0.86, -0.11 * S], [rTank, -0.085 * S], [rTank, 0.085 * S], [rTank * 0.82, 0.115 * S], [0, 0.125 * S]
        ], 14);
        for (const sgn of [-1, 1]) {
            const tank = makeMesh(`bh_jetpack_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matMetal);
            tank.position.set(sgn * (L.packW * 0.44), packY + 0.008 * S, packZ - 0.006 * S);
            trunk.upperTorsoHost.add(tank);
        }
        tankGeo.dispose();

        // Central dorsal targeting missile spire (enhanced at tier 3)
        const spireH = pauldronsTier >= 3 ? 0.19 * S : 0.115 * S;
        const spireGeo = makeLatheProfile([
            [0, 0], [0.03 * S, 0], [0.028 * S, spireH * 0.65], [0.014 * S, spireH * 0.92], [0, spireH]
        ], 12);
        const spireMesh = makeMesh('bh_jetpack_spire', spireGeo, matDarkIron);
        spireMesh.position.set(0, packY + L.packH * 0.44, packZ - 0.004 * S);
        trunk.upperTorsoHost.add(spireMesh);
        spireGeo.dispose();

        // Articulated twin vernier thruster nozzles
        const rNozzle = 0.032 * S;
        const nozGeo = makeLatheProfile([
            [0, 0], [rNozzle * 0.68, 0], [rNozzle * 0.62, -0.025 * S], [rNozzle, -0.072 * S], [rNozzle * 0.82, -0.072 * S], [0, -0.05 * S]
        ], 12);
        const glowCoreGeo = new THREE.CylinderGeometry(rNozzle * 0.64, rNozzle * 0.48, 0.016 * S, 10);

        for (const [idx, side] of ['l', 'r'].entries()) {
            const sgn = side === 'l' ? 1 : -1;
            const tPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.packW * 0.44), packY - L.packH * 0.42, packZ - 0.006 * S
            ], {
                role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
            });
            const tOff = makeOffsetGroup(tPivot, `thruster_${side}_offset`, { rot: [-0.14, 0, sgn * 0.08] });
            tOff.add(makeMesh(`bh_thruster_nozzle_${side}`, nozGeo, matDarkIron));
            const core = makeMesh(`bh_thruster_glow_${side}`, glowCoreGeo, matGlow, false);
            core.position.set(0, -0.062 * S, 0);
            tOff.add(core);

            addSocket(`thruster_fx_${idx + 1}`, tOff, [0, -0.075 * S, 0], [Math.PI * 0.5, 0, 0], {
                accepts: ['vfx_thruster']
            });
        }
        nozGeo.dispose();
        glowCoreGeo.dispose();
    } else {
        buildHumanoidScarf(torsoSpec, trunk, matCloth, { scale: S, side: 'l', tasselMat: matMetal });

        const rollGeo = makeLatheProfile([
            [0, -0.125 * S], [0.044 * S, -0.125 * S], [0.048 * S, 0], [0.044 * S, 0.125 * S], [0, 0.125 * S]
        ], 14);
        const gearRoll = markNamedPart(makeMesh('bh_dorsal_gear_roll', rollGeo, matLeather));
        gearRoll.rotation.z = Math.PI * 0.5;
        gearRoll.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.28), -(L.torsoD * 0.52 + 0.044 * S));
        trunk.upperTorsoHost.add(gearRoll);
        rollGeo.dispose();
    }

    // Standard & Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    if (legRRef) {
        addSocket('thigh_holster_r', legRRef.upperAttachFrame, [-0.11 * S, -L.upperLegLen * 0.46, 0.01 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_ranged', 'weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_bh_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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