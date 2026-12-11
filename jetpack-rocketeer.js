// Asset: jetpack_rocketeer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi Art-Deco Rocketeer
// Hero Features: Twin-Thruster Vectoring Jetpack, Swappable Helmet/Visor, Chest Gauge & Aviator Scarf

export const meta = {
    id: 'jetpack_rocketeer',
    name: 'Jetpack Rocketeer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'jetpack_flight'],
    sceneTags: ['character', 'rocketeer', 'jetpack', 'aviator', 'retro_scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_ace', options: ['crimson_ace', 'brass_aviator', 'orbital_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'fin_helmet', options: ['fin_helmet', 'open_goggles', 'eva_visor'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Ace', values: { colorway: 'crimson_ace', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'fin_helmet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout', values: { colorway: 'brass_aviator', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'open_goggles', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Rocketeer', values: { colorway: 'crimson_ace', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'eva_visor', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Afterburner', values: { colorway: 'orbital_cobalt', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'eva_visor', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Brass Barnstormer', values: { colorway: 'brass_aviator', accentColor: '#FF3B6B', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'fin_helmet', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['retro_ray_pistol', 'twin_rocket_jetpack', 'aviator_wing_goggles', 'airship_launch_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeCurvedPatch, makeStrutBetween, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_ace', 'brass_aviator', 'orbital_cobalt'], 'crimson_ace');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['fin_helmet', 'open_goggles', 'eva_visor'], 'fin_helmet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_ace: { jacket: '#8C3B2B', suit: '#3E4652', brass: '#D4A24C', chrome: '#B8C4D0', accent: '#C93B4B', skin: '#F4C6A8', hair: '#3B2820', glow: '#FF9E2C' },
        brass_aviator: { jacket: '#6E4726', suit: '#525964', brass: '#E0AE52', chrome: '#9EA8B4', accent: '#2F6FD6', skin: '#F2C1A0', hair: '#262A34', glow: '#00E5FF' },
        orbital_cobalt: { jacket: '#28446E', suit: '#2B303C', brass: '#B8C4D0', chrome: '#E8EEF5', accent: '#FF9E2C', skin: '#EBC0A3', hair: '#262A34', glow: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_ace;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        rEye: 0.064 * 0.42 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        packW: 0.24 * S, packH: 0.31 * S, packD: 0.10 * S,
        packBackZ: -(0.24 * S * 0.5 + 0.052 * S),
        rTank: 0.066 * S, tankLen: 0.30 * S, tankSpreadX: 0.098 * S,
        nozzleLen: 0.082 * S, rNozzleTop: 0.036 * S, rNozzleBot: 0.056 * S
    });

    const matSkin = makeMat('mat_rocketeer_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_rocketeer_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.02 });
    const matJacket = makeMat('mat_rocketeer_jacket', 'primary_surface', { color: pal.jacket, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matSuit = makeMat('mat_rocketeer_suit', 'secondary_trim', { color: pal.suit, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matAccent = makeMat('mat_rocketeer_accent', 'cloth_accent', { color: pal.accent, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_rocketeer_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matChrome = makeMat('mat_rocketeer_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.45 });
    const matDarkMetal = makeMat('mat_rocketeer_darkmetal', 'metal_hardware', { color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matHair = makeMat('mat_rocketeer_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_rocketeer_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_rocketeer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_rocketeer_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#1E242E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ctx.strokeStyle = i >= 9 ? '#FF3B6B' : '#FFF6E5';
            ctx.lineWidth = i % 3 === 0 ? w * 0.028 : w * 0.015;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.42, w * 0.5);
    }, { size: 256, clipCircle: true, roughness: 0.20, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    const matBadgeDecal = makeCanvasDecal('mat_rocketeer_badge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#262A34';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.22, cy + r * 0.26);
        ctx.lineTo(cx, cy + r * 0.10);
        ctx.lineTo(cx - r * 0.22, cy + r * 0.26);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('X-1', cx, cy + r * 0.62, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_ace;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rocketeer_jacket) matByName.mat_rocketeer_jacket.color.set(p.jacket);
        if (matByName.mat_rocketeer_suit) matByName.mat_rocketeer_suit.color.set(p.suit);
        if (matByName.mat_rocketeer_accent) matByName.mat_rocketeer_accent.color.set(p.accent);
        if (matByName.mat_rocketeer_brass) matByName.mat_rocketeer_brass.color.set(p.brass);
        if (matByName.mat_rocketeer_chrome) matByName.mat_rocketeer_chrome.color.set(p.chrome);
        if (matByName.mat_rocketeer_glow) {
            matByName.mat_rocketeer_glow.color.set(g);
            setDayEmissive(matByName.mat_rocketeer_glow, g, 0.28);
            setNightEmissive(matByName.mat_rocketeer_glow, g, 1.45);
        }
        if (matByName.mat_rocketeer_gauge) {
            setDayEmissive(matByName.mat_rocketeer_gauge, g, 0.15);
            setNightEmissive(matByName.mat_rocketeer_gauge, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('rocketeer_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 18, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rocketeer_jacket', jacketGeo, matJacket)));
    jacketGeo.dispose();

    const harnessGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.015 * S
    });
    const harnessPlate = markNamedPart(makeMesh('rocketeer_chest_plate', harnessGeo, matBrass));
    harnessPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(harnessPlate);
    harnessGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('rocketeer_belt', beltGeo, matJacket));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('rocketeer_belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.42, L.torsoH * 0.92, 0.02 * S],
        [-L.torsoW * 0.44, 0.11 * S, 0.04 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.020 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S }
    );
    trunk.torsoPivot.add(makeMesh('chest_bandolier_strap', strapGeo, matDarkMetal));
    strapGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.48, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.052 * S, 0.095 * S, 0.074 * S, 0.014 * S, 2, 2.4);
    const hipPouch = makeMesh('hip_tool_pouch_r', pouchGeo, matJacket);
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1], hipPouchPos[2]);
    hipPouch.rotation.z = -0.10;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const gaugeAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.005 * S);
    const rGaugeBezel = 0.044 * S;
    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [rGaugeBezel, 0], [rGaugeBezel * 1.04, 0.010 * S],
        [rGaugeBezel * 0.88, 0.020 * S], [0, 0.020 * S]
    ], 20);
    const gaugeBezel = makeMesh('chest_pressure_gauge', gaugeBezelGeo, matBrass);
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(gaugeAnchor[0], trunk.toUpperTorsoY(gaugeAnchor[1]), gaugeAnchor[2]);
    trunk.upperTorsoHost.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const gaugeFaceGeo = new THREE.CylinderGeometry(rGaugeBezel * 0.78, rGaugeBezel * 0.78, 0.006 * S, 18);
    const gaugeFace = makeMesh('chest_gauge_face', gaugeFaceGeo, matDarkMetal, false);
    gaugeFace.rotation.x = Math.PI * 0.5;
    gaugeFace.position.set(gaugeAnchor[0], trunk.toUpperTorsoY(gaugeAnchor[1]), gaugeAnchor[2] + 0.019 * S);
    trunk.upperTorsoHost.add(gaugeFace);
    gaugeFaceGeo.dispose();
    mountSurfaceDecal('decal_chest_gauge', gaugeFace, matGaugeDecal, [rGaugeBezel * 1.40, rGaugeBezel * 1.40], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.094 * S, 0.024 * S], [0.080 * S, 0.046 * S], [0.064 * S, 0.044 * S], [0, 0.018 * S]
    ], 18);
    const collarMesh = makeMesh('bomber_collar', collarGeo, matAccent);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('rocketeer_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: colorway === 'orbital_cobalt' ? '#00E5FF' : '#2F6FD6',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });
        const blushGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
        blushGeo.scale(1.3, 0.65, 0.35);
        const blush = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle === 'none' ? 'chiseled_bridge' : roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'fin_helmet') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.08, crownExpand: 1.12, sideExpand: 1.09, backExpand: 1.10,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 22, faceBotElevDeg: -38, wallThick: 0.015 * S, chinGuard: false
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('rocketeer_helmet', helmGeo, matBrass));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const finPts = [
            [0.02 * S, 0.16 * S], [0.10 * S, 0.21 * S], [-0.04 * S, 0.30 * S],
            [-0.24 * S, 0.24 * S], [-0.21 * S, 0.11 * S], [-0.06 * S, 0.13 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 }), 0.14);
        const finMesh = markNamedPart(makeMesh('helmet_aero_fin', finGeo, matAccent));
        finMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(finMesh);
        finGeo.dispose();

        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46, 0], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        });
        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', visorThick: 0.010 * S });
        visorPivot.add(markNamedPart(makeMesh('helmet_visor', visorGeo, matGlass, false)));
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earCapGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.016 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]], 14);
            const earCap = makeMesh(`helmet_ear_hinge_${sgn > 0 ? 'l' : 'r'}`, earCapGeo, matChrome);
            earCap.rotation.z = -sgn * Math.PI * 0.5;
            earCap.position.set(sgn * (L.headRx * 1.07), L.headH * 0.46, 0.01 * S);
            trunk.headPivot.add(earCap);
            earCapGeo.dispose();
        }
    } else if (headgearStyle === 'open_goggles') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const capGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', expand: 1.06, crownExpand: 1.09, sideExpand: 1.07, backExpand: 1.08,
            frontCutRatio: 0.24, sideCutRatio: -0.08, backCutRatio: -0.22, wallThick: 0.012 * S
        });
        const capMesh = markNamedPart(makeMesh('aviator_leather_cap', capGeo, matJacket));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const rGoggle = 0.048 * S;
        const goggleRimGeo = makeLatheProfile([
            [0, 0], [rGoggle, 0], [rGoggle, 0.024 * S], [rGoggle * 0.80, 0.028 * S], [0, 0.022 * S]
        ], 16);
        const goggleLensGeo = new THREE.CylinderGeometry(rGoggle * 0.78, rGoggle * 0.78, 0.008 * S, 16);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pt = evalVinylHeadPoint(L.headH, sgn * 20, 28, 0.016 * S);
            const rim = makeMesh(`aviator_goggle_${tag}`, goggleRimGeo, matBrass);
            rim.position.set(pt[0], L.headH * 0.46 + pt[1], pt[2]);
            rim.rotation.set(Math.PI * 0.36, sgn * 0.26, 0);
            trunk.headPivot.add(rim);
            const lens = makeMesh(`aviator_goggle_lens_${tag}`, goggleLensGeo, matGlass, false);
            lens.position.set(0, 0.023 * S, 0);
            rim.add(lens);
        }
        goggleRimGeo.dispose();
        goggleLensGeo.dispose();
    } else {
        const evaCfg = {
            style: 'eva_helmet', expand: 1.11, crownExpand: 1.14, sideExpand: 1.11, backExpand: 1.11,
            faceOpenHalfWDeg: 60, faceTopElevDeg: 32, faceBotElevDeg: -34, wallThick: 0.016 * S
        };
        const evaGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, evaCfg), 0.14);
        const evaMesh = markNamedPart(makeMesh('rocketeer_eva_helmet', evaGeo, matChrome));
        evaMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(evaMesh);
        evaGeo.dispose();

        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46, 0], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-50, 0] }
        });
        const evaVisorGeo = makeHelmetVisor(L.headH, { ...evaCfg, visorStyle: 'eva_dome', visorThick: 0.010 * S });
        visorPivot.add(markNamedPart(makeMesh('eva_dome_visor', evaVisorGeo, matGlass, false)));
        evaVisorGeo.dispose();

        const crestPts = [
            [-0.02 * S, 0.18 * S], [0.06 * S, 0.21 * S], [-0.08 * S, 0.29 * S],
            [-0.22 * S, 0.23 * S], [-0.18 * S, 0.13 * S]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.022 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 }), 0.12);
        const crestMesh = makeMesh('eva_helmet_crest', crestGeo, matBrass);
        crestMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const antTop = evalVinylHeadPoint(L.headH, -88, 12, 0.032 * S);
        const antMesh = makeStrutBetween('helmet_comms_antenna',
            [antTop[0], L.headH * 0.46 + antTop[1] - 0.02 * S, antTop[2]],
            [antTop[0] - 0.015 * S, L.headH * 0.46 + antTop[1] + 0.16 * S, antTop[2] - 0.04 * S],
            [0.008 * S, 0.004 * S], matBrass, { parent: trunk.headPivot });
        const tipGlow = makeMesh('antenna_beacon', new THREE.SphereGeometry(0.010 * S, 10, 8), matGlow, false);
        tipGlow.position.set(antTop[0] - 0.015 * S, L.headH * 0.46 + antTop[1] + 0.16 * S, antTop[2] - 0.04 * S);
        trunk.headPivot.add(tipGlow);
        void antMesh;
    }

    const jetpackGroup = makeGroup('jetpack_assembly');
    jetpackGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), L.packBackZ);
    trunk.upperTorsoHost.add(jetpackGroup);

    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.022 * S, 2, 2.5, 0.90), 0.12);
    const packChassis = markNamedPart(makeMesh('jetpack_chassis', chassisGeo, matBrass));
    jetpackGroup.add(packChassis);
    chassisGeo.dispose();

    const ventGeo = makeRecessedPanel(L.packW * 0.68, L.packH * 0.42, 0.024 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
    const ventPanel = makeMesh('jetpack_vent_panel', ventGeo, matDarkMetal);
    ventPanel.position.set(0, L.packH * 0.18, -(L.packD * 0.5 + 0.008 * S));
    jetpackGroup.add(ventPanel);
    ventGeo.dispose();

    const badgeBackingGeo = new THREE.CylinderGeometry(0.046 * S, 0.046 * S, 0.012 * S, 18);
    const badgeBacking = makeMesh('jetpack_emblem_plate', badgeBackingGeo, matChrome);
    badgeBacking.rotation.x = Math.PI * 0.5;
    badgeBacking.position.set(0, -L.packH * 0.14, -(L.packD * 0.5 + 0.006 * S));
    jetpackGroup.add(badgeBacking);
    badgeBackingGeo.dispose();
    mountSurfaceDecal('decal_jetpack_emblem', badgeBacking, matBadgeDecal, [0.082 * S, 0.082 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const corePivot = mountPivotAtLocal('core_pivot', jetpackGroup, [0, L.packH * 0.18, -(L.packD * 0.5 + 0.014 * S)], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z' }
    });
    const coreRingGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.014 * S], [0.024 * S, 0.020 * S], [0, 0.020 * S]
    ], 16);
    const coreMesh = markNamedPart(makeMesh('jetpack_ignition_core', coreRingGeo, matGlow, false));
    coreMesh.rotation.x = -Math.PI * 0.5;
    corePivot.add(coreMesh);
    coreRingGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, -L.tankLen * 0.50],
        [L.rTank * 0.72, -L.tankLen * 0.50],
        [L.rTank, -L.tankLen * 0.36],
        [L.rTank, L.tankLen * 0.22],
        [L.rTank * 0.78, L.tankLen * 0.42],
        [L.rTank * 0.32, L.tankLen * 0.54],
        [0, L.tankLen * 0.58]
    ], 20);
    const bandGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rTank * 1.09, -0.014 * S], [L.rTank * 1.12, 0],
        [L.rTank * 1.09, 0.014 * S], [0, 0.014 * S]
    ], 20);
    const nozzleGeo = makeLatheProfile([
        [0, 0], [L.rNozzleTop, 0], [L.rNozzleTop * 0.84, -L.nozzleLen * 0.28],
        [L.rNozzleBot, -L.nozzleLen], [L.rNozzleBot * 0.76, -L.nozzleLen],
        [L.rNozzleTop * 0.60, -L.nozzleLen * 0.32], [0, -L.nozzleLen * 0.26]
    ], 18);
    const plumeCoreGeo = makeLatheProfile([
        [0, -L.nozzleLen * 0.22], [L.rNozzleTop * 0.55, -L.nozzleLen * 0.34],
        [L.rNozzleBot * 0.62, -L.nozzleLen * 0.92], [0, -L.nozzleLen * 1.06]
    ], 14);

    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = side === 'l' ? 1 : -1;
        const tx = sgn * L.tankSpreadX;
        const tz = -0.022 * S;
        const tankMesh = markNamedPart(makeMesh(`jetpack_tank_${side}`, tankGeo, matChrome));
        tankMesh.position.set(tx, 0.02 * S, tz);
        jetpackGroup.add(tankMesh);

        for (const by of [-0.075 * S, 0.075 * S]) {
            const band = makeMesh(`jetpack_band_${side}_${by > 0 ? 'top' : 'bot'}`, bandGeo, matAccent);
            band.position.set(tx, 0.02 * S + by, tz);
            jetpackGroup.add(band);
        }
        makeStrutBetween(`jetpack_manifold_pipe_${side}`, [sgn * 0.03 * S, 0.11 * S, -0.01 * S], [tx, 0.09 * S, tz], [0.012 * S, 0.012 * S], matBrass, { parent: jetpackGroup });
        makeStrutBetween(`jetpack_lower_brace_${side}`, [sgn * 0.03 * S, -0.09 * S, 0.01 * S], [tx, -0.09 * S, tz], [0.014 * S, 0.014 * S], matDarkMetal, { parent: jetpackGroup });

        const thrusterPivot = mountPivotAtLocal(`thruster_${side}_pivot`, jetpackGroup, [tx, 0.02 * S - L.tankLen * 0.48, tz], {
            role: 'thruster_gimbal', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-18, 18] }
        });
        thrusterPivot.add(markNamedPart(makeMesh(`thruster_nozzle_${side}`, nozzleGeo, matDarkMetal)));
        const afterburner = makeMesh(`thruster_core_${side}`, plumeCoreGeo, matGlow, false);
        thrusterPivot.add(afterburner);

        addSocket(`thruster_fx_${idx + 1}`, thrusterPivot, [0, -L.nozzleLen, 0], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });

        if (pauldronsTier >= 2) {
            const wingSpan = (pauldronsTier === 3 ? 0.18 : 0.11) * S;
            const wingPts = [
                [0, 0.08 * S], [wingSpan, 0.01 * S], [wingSpan * 0.85, -0.09 * S], [0, -0.07 * S]
            ];
            const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
            const wingMesh = makeMesh(`jetpack_winglet_${side}`, wingGeo, matAccent);
            if (sgn < 0) wingMesh.rotation.y = Math.PI;
            wingMesh.position.set(tx + sgn * (L.rTank * 0.72), -0.01 * S, tz - 0.01 * S);
            jetpackGroup.add(wingMesh);
            wingGeo.dispose();
        }
    }
    tankGeo.dispose();
    bandGeo.dispose();
    nozzleGeo.dispose();
    plumeCoreGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matJacket, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_${side}`, cuffGeo, matDarkMetal));
        cuffGeo.dispose();

        if (side === 'l') {
            const throttleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.064 * S, 0.024 * S, 0.006 * S, 2, 2.5), 0.12);
            const throttle = makeMesh('wrist_throttle_l', throttleGeo, matBrass);
            throttle.position.set(0.044 * S, -L.lowerArmLen * 0.55, 0.018 * S);
            arm.lowerAttachFrame.add(throttle);
            throttleGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matJacket, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.12 * S * (0.88 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matBrass);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.30, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`knee_pad_${side}`, kneeGeo, matBrass));
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matJacket, sole: matDarkMetal, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matAccent, {
        scale: S, side: 'l', hasFrontDrape: false, tailLen: 0.28 * S, tailSweepX: 0.15 * S, tailFlareZ: -0.05 * S, tasselMat: matBrass
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), L.packBackZ - L.packD * 0.5], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-(L.torsoW * 0.54), 0.02 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(jetpackGroup, { name: 'col_jetpack', type: 'box', parentNode: trunk.upperTorsoHost, layer: 'equipment' });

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