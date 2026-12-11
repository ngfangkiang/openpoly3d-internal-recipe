// Asset: vacuum_space_suit | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character (biped_humanoid) | Vinyl-Chibi EVA Astronaut
// Features: Sealed EVA Helmet + Hinged Sun Visor, DCM Telemetry Chest, PLSS Backpack & MMU Thrusters

export const meta = {
    id: 'vacuum_space_suit',
    name: 'Vacuum Space Suit',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'eva_life_support', 'hinged_visor'],
    sceneTags: ['character', 'astronaut', 'scifi', 'space', 'eva', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_white', options: ['apollo_white', 'orbital_orange', 'deep_void'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.94, max: 1.22, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasPlssPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apollo EVA', values: { colorway: 'apollo_white', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, hasPlssPack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cabin IVA', values: { colorway: 'orbital_orange', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, hasPlssPack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Orbital', values: { colorway: 'apollo_white', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 3, hasPlssPack: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Deep Void EVA', values: { colorway: 'deep_void', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, hasPlssPack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Light Pilot', values: { colorway: 'orbital_orange', accentColor: '#FF9E2C', buildWidth: 1.01, pauldronsTier: 2, hasPlssPack: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['eva_plasma_cutter', 'orbital_jetpack_unit', 'lunar_rover_buggy', 'airlock_module_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_white', 'orbital_orange', 'deep_void'], 'apollo_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasPlssPack = options.hasPlssPack !== undefined ? Boolean(options.hasPlssPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hasPlssPack, nightMode, scale: S });

    const PALETTES = {
        apollo_white: {
            suit: '#EEF3F8', panel: '#D6DFE8', trim: '#394250', metal: '#B8C4D0',
            visor: '#D4A24C', stripe: '#C93B4B', skin: '#F4C6A8', glow: '#00E5FF'
        },
        orbital_orange: {
            suit: '#D9642A', panel: '#F0E6D8', trim: '#2E3440', metal: '#C2CBD4',
            visor: '#D4A24C', stripe: '#2F6FD6', skin: '#F2C1A0', glow: '#FF9E2C'
        },
        deep_void: {
            suit: '#38404F', panel: '#4E586B', trim: '#222732', metal: '#98A4B4',
            visor: '#52C4F5', stripe: '#FF9E2C', skin: '#E8BCA0', glow: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.apollo_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.205 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.255 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        plssW: 0.30 * S * Math.min(1.12, buildWidth),
        plssH: 0.36 * S,
        plssD: 0.145 * S
    });

    const matSuit = makeMat('mat_eva_suit', 'cloth_accent', {
        color: pal.suit, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPanel = makeMat('mat_eva_panel', 'primary_surface', {
        color: pal.panel, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_eva_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_eva_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matStripe = makeMat('mat_eva_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matSkin = makeMat('mat_eva_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matVisor = makeMat('mat_eva_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.42, hdrMetalness: 0.85,
        transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide, renderOrder: 6
    });
    const matSunShield = makeMat('mat_eva_sunshield', 'metal_hardware', {
        color: pal.visor, roughness: 0.14, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.45
    });
    const matGlow = makeMat('mat_eva_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });

    const matChestHud = makeCanvasDecal('mat_eva_chest_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0D1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B425B';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 44px monospace';
        ctx.fillText('O2  98%', 34, 82, w - 68);
        ctx.fillStyle = '#1E3145';
        ctx.fillRect(34, 104, w - 68, 30);
        ctx.fillStyle = '#38E58C';
        ctx.fillRect(34, 104, (w - 68) * 0.92, 30);
        ctx.fillStyle = '#E8F1FA';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('PSI 4.3  H2O OK', 34, 196, w - 68);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('EVA-01  NOMINAL', 34, 256, w - 68);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(34, 330);
        ctx.lineTo(120, 330);
        ctx.lineTo(155, 290);
        ctx.lineTo(190, 375);
        ctx.lineTo(228, 330);
        ctx.lineTo(w - 34, 330);
        ctx.stroke();
    }, {
        width: 512, height: 420, transparent: false, roughness: 0.18, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    const matPatch = makeCanvasDecal('mat_eva_patch', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#192942';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath();
        ctx.arc(cx, cy - 18, rad * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.ellipse(cx, cy - 12, rad * 0.62, rad * 0.22, -0.35, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('EVA', cx, cy + rad * 0.66, rad * 1.4);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.58, metalness: 0.04
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eva_suit) matByName.mat_eva_suit.color.set(p.suit);
        if (matByName.mat_eva_panel) matByName.mat_eva_panel.color.set(p.panel);
        if (matByName.mat_eva_trim) matByName.mat_eva_trim.color.set(p.trim);
        if (matByName.mat_eva_metal) matByName.mat_eva_metal.color.set(p.metal);
        if (matByName.mat_eva_stripe) matByName.mat_eva_stripe.color.set(p.stripe);
        if (matByName.mat_eva_visor) matByName.mat_eva_visor.color.set(p.visor);
        if (matByName.mat_eva_sunshield) matByName.mat_eva_sunshield.color.set(p.visor);
        if (matByName.mat_eva_glow) {
            matByName.mat_eva_glow.color.set(g);
            setDayEmissive(matByName.mat_eva_glow, g, 0.32);
            setNightEmissive(matByName.mat_eva_glow, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.032 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('suit_torso_core', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const hutGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.34, L.torsoH * 0.96, {
        isArmorPlate: true, clearance: 0.012 * S, thickness: 0.018 * S
    }), 0.10);
    const hutMesh = markNamedPart(makeMesh('hard_upper_torso', hutGeo, matPanel));
    hutMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(hutMesh);
    hutGeo.dispose();

    const waistRingGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('waist_bearing_ring', waistRingGeo, matTrim)));
    waistRingGeo.dispose();

    const beltBucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.026 * S, 0.009 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('waist_latch_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(beltBucklePos[0], beltBucklePos[1], beltBucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.44, 0.010 * S);
    const hipPouchGeo = makeRoundedBox(0.048 * S, 0.092 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_sample_pouch_r', hipPouchGeo, matPanel));
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1], hipPouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const pouchLatchGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.036 * S, 0.005 * S, 2, 2.4);
    const pouchLatch = makeMesh('hip_pouch_latch_r', pouchLatchGeo, matStripe);
    pouchLatch.position.set(hipPouchPos[0] - 0.022 * S, hipPouchPos[1] + 0.016 * S, hipPouchPos[2]);
    trunk.torsoPivot.add(pouchLatch);
    pouchLatchGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.58, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.008 * S);
    const tetherStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        inBackMountSpace: false, mode: 'cross_chest', clearance: 0.012 * S,
        strapWidth: 0.034 * S, strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('eva_tether_strap', tetherStrapGeo, matStripe)));
    tetherStrapGeo.dispose();

    const dcmY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const chestFrontPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0, 0.006 * S);
    const dcmW = 0.165 * S;
    const dcmH = 0.145 * S;
    const dcmD = 0.056 * S;
    const dcmGeo = bakeConvexEdgeHighlight(makeRecessedPanel(dcmW, dcmH, dcmD, 0.016 * S, 0.012 * S, 0.008 * S, { upAxis: '+z' }), 0.12);
    const dcmMesh = markNamedPart(makeMesh('dcm_chest_module', dcmGeo, matPanel));
    dcmMesh.position.set(0, dcmY, chestFrontPt[2] + dcmD * 0.34);
    trunk.upperTorsoHost.add(dcmMesh);
    dcmGeo.dispose();

    mountSurfaceDecal('dcm_hud_screen', dcmMesh, matChestHud, [dcmW * 0.72, dcmH * 0.64], {
        face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.003 * S,
        offsetUV: [0, 0.008 * S], parent: trunk.upperTorsoHost
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, dcmY - dcmH * 0.36, chestFrontPt[2] + dcmD * 0.84], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreRingGeo = makeLatheProfile([
        [0, -0.006 * S], [0.018 * S, -0.006 * S], [0.020 * S, 0.004 * S], [0.014 * S, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const coreRing = makeMesh('dcm_status_bezel', coreRingGeo, matMetal);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    const coreLedGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.014 * S, 0.006 * S, 2, 2.5);
    const coreLed = markNamedPart(makeMesh('dcm_status_core', coreLedGeo, matGlow, false));
    coreLed.position.set(0, 0, 0.006 * S);
    corePivot.add(coreLed);
    coreLedGeo.dispose();

    for (const [idx, sx] of [-0.048 * S, 0.048 * S].entries()) {
        const dialGeo = makeLatheProfile([
            [0, -0.008 * S], [0.014 * S, -0.008 * S], [0.015 * S, 0.008 * S], [0.011 * S, 0.012 * S], [0, 0.012 * S]
        ], 12);
        const dial = makeMesh(`dcm_valve_${idx}`, dialGeo, idx === 0 ? matStripe : matMetal);
        dial.rotation.x = Math.PI * 0.5;
        dial.position.set(sx, dcmY - dcmH * 0.36, chestFrontPt[2] + dcmD * 0.82);
        trunk.upperTorsoHost.add(dial);
        dialGeo.dispose();
    }

    const patchDiscGeo = makeLatheProfile([
        [0, -0.005 * S], [0.032 * S, -0.005 * S], [0.033 * S, 0.004 * S], [0.029 * S, 0.007 * S], [0, 0.007 * S]
    ], 16);
    const patchPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0.52, 0.004 * S);
    const patchDisc = makeMesh('chest_mission_badge', patchDiscGeo, matPanel);
    patchDisc.position.set(patchPos[0], trunk.toUpperTorsoY(patchPos[1]), patchPos[2]);
    patchDisc.rotation.set(Math.PI * 0.5, 0, -0.45);
    trunk.upperTorsoHost.add(patchDisc);
    patchDiscGeo.dispose();

    mountSurfaceDecal('chest_mission_patch_decal', patchDisc, matPatch, [0.052 * S, 0.052 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: patchDisc
    });

    const neckColGeo = new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.12 * S, 14);
    const neckMesh = makeMesh('neck_column', neckColGeo, matTrim);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckColGeo.dispose();

    const neckRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [0.132 * S, -0.018 * S], [0.146 * S, -0.004 * S],
        [0.146 * S, 0.020 * S], [0.134 * S, 0.032 * S], [0, 0.032 * S]
    ], 24), 0.12);
    const neckRing = markNamedPart(makeMesh('neck_disconnect_ring', neckRingGeo, matMetal));
    neckRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), 0);
    trunk.upperTorsoHost.add(neckRing);
    neckRingGeo.dispose();

    const headMesh = markNamedPart(makeMesh('astronaut_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: '#2F6FD6', showLash: false, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    const helmCfg = {
        style: 'eva_helmet',
        expand: 0.044 * S,
        crownExpand: 0.050 * S,
        sideExpand: 0.046 * S,
        backExpand: 0.050 * S,
        wallThick: 0.022 * S,
        faceOpenHalfWDeg: 60,
        faceTopElevDeg: 38,
        faceBotElevDeg: -32,
        aperturePower: 2.35
    };
    const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
    const helmMesh = markNamedPart(makeMesh('eva_helmet_shell', helmGeo, matPanel));
    helmMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(helmMesh);
    helmGeo.dispose();

    const visorDomeGeo = makeHelmetVisor(L.headH, {
        ...helmCfg, visorStyle: 'eva_dome', domeBulge: 0.036 * S, visorThick: 0.008 * S
    });
    const visorDome = markNamedPart(makeMesh('eva_visor_dome', visorDomeGeo, matVisor, false));
    visorDome.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(visorDome);
    visorDomeGeo.dispose();

    const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46, 0], {
        role: 'helmet_visor', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-52, 0] }, defaultOpenRatio: 0
    });
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', [0, 0, 0], [0, 0, 0]);
    const sunShieldGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
        ...helmCfg, visorStyle: 'combat_goggle',
        expand: 0.056 * S, crownExpand: 0.060 * S, sideExpand: 0.058 * S,
        faceTopElevDeg: 42, faceBotElevDeg: 14, domeBulge: 0.046 * S, visorThick: 0.010 * S,
        pivotOrigin: [0, 0, 0]
    }), 0.12);
    const sunShield = markNamedPart(makeMesh('eva_sun_glare_shield', sunShieldGeo, matSunShield));
    visorOffset.add(sunShield);
    sunShieldGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBossGeo = makeLatheProfile([
            [0, -0.014 * S], [0.042 * S, -0.014 * S], [0.046 * S, 0.004 * S],
            [0.036 * S, 0.022 * S], [0, 0.022 * S]
        ], 16);
        const earBoss = makeMesh(`helmet_ear_hinge_${side}`, earBossGeo, matMetal);
        earBoss.rotation.z = -sgn * Math.PI * 0.5;
        earBoss.position.set(sgn * (L.headRx + 0.046 * S), L.headH * 0.46, 0.010 * S);
        trunk.headPivot.add(earBoss);
        earBossGeo.dispose();

        const lampPodGeo = makeRoundedBox(0.036 * S, 0.046 * S, 0.064 * S, 0.010 * S, 2, 2.4);
        const lampPod = makeMesh(`helmet_lamp_pod_${side}`, lampPodGeo, matTrim);
        lampPod.position.set(sgn * (L.headRx + 0.058 * S), L.headH * 0.52, 0.054 * S);
        trunk.headPivot.add(lampPod);
        lampPodGeo.dispose();

        const lampLensGeo = makeLatheProfile([
            [0, -0.004 * S], [0.013 * S, -0.004 * S], [0.013 * S, 0.006 * S], [0, 0.008 * S]
        ], 12);
        const lampLens = makeMesh(`helmet_lamp_lens_${side}`, lampLensGeo, matGlow, false);
        lampLens.rotation.x = Math.PI * 0.5;
        lampLens.position.set(sgn * (L.headRx + 0.058 * S), L.headH * 0.52, 0.086 * S);
        trunk.headPivot.add(lampLens);
        lampLensGeo.dispose();
    }

    const dorsalSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, 0.042 * S, 0.012 * S, 2, 2.4), 0.10);
    const dorsalSpine = markNamedPart(makeMesh('dorsal_manifold_plate', dorsalSpineGeo, matTrim));
    dorsalSpine.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.52));
    trunk.upperTorsoHost.add(dorsalSpine);
    dorsalSpineGeo.dispose();

    if (hasPlssPack) {
        const plssZ = -(L.torsoD * 0.52 + L.plssD * 0.44);
        const plssY = trunk.toUpperTorsoY(L.torsoH * 0.58);
        const plssGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plssW, L.plssH, L.plssD, 0.026 * S, 2, 2.3), 0.12);
        const plssMesh = markNamedPart(makeMesh('plss_backpack_core', plssGeo, matPanel));
        plssMesh.position.set(0, plssY, plssZ);
        trunk.upperTorsoHost.add(plssMesh);
        plssGeo.dispose();

        const radGeo = makeRecessedPanel(L.plssW * 0.72, L.plssH * 0.56, 0.026 * S, 0.014 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
        const radMesh = makeMesh('plss_radiator_bay', radGeo, matTrim);
        radMesh.position.set(0, plssY + 0.018 * S, plssZ - L.plssD * 0.48);
        trunk.upperTorsoHost.add(radMesh);
        radGeo.dispose();

        const stripeBandGeo = makeRoundedBox(L.plssW + 0.012 * S, 0.036 * S, L.plssD + 0.012 * S, 0.008 * S, 2, 2.5);
        const stripeBand = makeMesh('plss_mission_stripe', stripeBandGeo, matStripe);
        stripeBand.position.set(0, plssY + L.plssH * 0.28, plssZ);
        trunk.upperTorsoHost.add(stripeBand);
        stripeBandGeo.dispose();

        const rTank = 0.044 * S;
        const tankGeo = makeLatheProfile([
            [0, -0.145 * S], [rTank * 0.72, -0.138 * S], [rTank, -0.110 * S],
            [rTank, 0.110 * S], [rTank * 0.72, 0.138 * S], [rTank * 0.34, 0.152 * S], [0, 0.156 * S]
        ], 16);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const tank = markNamedPart(makeMesh(`plss_o2_tank_${side}`, tankGeo, matMetal));
            tank.position.set(sgn * (L.plssW * 0.48), plssY - 0.012 * S, plssZ + 0.012 * S);
            trunk.upperTorsoHost.add(tank);
        }
        tankGeo.dispose();

        const antGeo = makeTaperedTube([
            [L.plssW * 0.34, plssY + L.plssH * 0.44, plssZ + 0.010 * S],
            [L.plssW * 0.37, plssY + L.plssH * 0.44 + 0.14 * S, plssZ - 0.012 * S],
            [L.plssW * 0.38, plssY + L.plssH * 0.44 + 0.27 * S, plssZ - 0.024 * S]
        ], [0.012 * S, 0.007 * S, 0.004 * S], 12, 8);
        trunk.upperTorsoHost.add(markNamedPart(makeMesh('plss_comms_antenna', antGeo, matMetal)));
        antGeo.dispose();

        const antTipGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.007 * S, 2, 2.5);
        const antTip = makeMesh('plss_antenna_beacon', antTipGeo, matGlow, false);
        antTip.position.set(L.plssW * 0.38, plssY + L.plssH * 0.44 + 0.275 * S, plssZ - 0.024 * S);
        trunk.upperTorsoHost.add(antTip);
        antTipGeo.dispose();

        const hoseGeo = makeTaperedTube([
            [-L.plssW * 0.44, plssY - L.plssH * 0.30, plssZ + 0.025 * S],
            [-(L.torsoW * 0.56), plssY - L.plssH * 0.36, -0.02 * S],
            [-(L.torsoW * 0.52), dcmY - dcmH * 0.38, chestFrontPt[2] * 0.65],
            [-0.055 * S, dcmY - dcmH * 0.44, chestFrontPt[2] + dcmD * 0.45]
        ], [0.017 * S, 0.016 * S, 0.016 * S, 0.014 * S], 18, 10);
        trunk.upperTorsoHost.add(markNamedPart(makeMesh('eva_umbilical_hose', hoseGeo, matTrim)));
        hoseGeo.dispose();

        const rNozzle = 0.032 * S;
        const nozzleGeo = makeLatheProfile([
            [0, 0.024 * S], [rNozzle * 0.68, 0.024 * S], [rNozzle * 0.56, 0.004 * S],
            [rNozzle, -0.044 * S], [rNozzle * 0.78, -0.048 * S], [0, -0.028 * S]
        ], 16);
        const ionCoreGeo = makeLatheProfile([
            [0, -0.040 * S], [rNozzle * 0.62, -0.040 * S], [rNozzle * 0.52, -0.024 * S], [0, -0.024 * S]
        ], 12);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const thrPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.plssW * 0.34), plssY - L.plssH * 0.46, plssZ - 0.018 * S
            ], {
                role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
            });
            thrPivot.add(markNamedPart(makeMesh(`mmu_thruster_${side}`, nozzleGeo, matMetal)));
            thrPivot.add(makeMesh(`mmu_thruster_glow_${side}`, ionCoreGeo, matGlow, false));
            if (side === 'l') {
                addSocket('thruster_fx', thrPivot, [0, -0.048 * S, 0], [Math.PI * 0.5, 0, 0], {
                    accepts: ['vfx_thruster']
                });
            }
        }
        nozzleGeo.dispose();
        ionCoreGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.72,
            clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_sleeve_guard_${side}`, upperCuffGeo, matPanel));
        upperCuffGeo.dispose();

        const elbowBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.78, yEndFrac: 0.96,
            clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.upperAttachFrame.add(makeMesh(`elbow_bellows_${side}`, elbowBandGeo, matTrim));
        elbowBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.86,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.010 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`wrist_cuff_${side}`, bracerGeo, matPanel)));
        bracerGeo.dispose();

        const wristRingGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.84, yEndFrac: 0.98,
            clearance: 0.016 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_disconnect_ring_${side}`, wristRingGeo, matMetal));
        wristRingGeo.dispose();

        if (side === 'l') {
            const wristPadGeo = makeRoundedBox(0.036 * S, 0.064 * S, 0.020 * S, 0.006 * S, 2, 2.4);
            const wristPad = makeMesh('wrist_checklist_pad_l', wristPadGeo, matTrim);
            wristPad.position.set(0.044 * S, -L.lowerArmLen * 0.52, 0.022 * S);
            arm.lowerAttachFrame.add(wristPad);
            wristPadGeo.dispose();

            const wristLedGeo = makeRoundedBox(0.016 * S, 0.038 * S, 0.008 * S, 0.003 * S, 2, 2.4);
            const wristLed = makeMesh('wrist_hud_glow_l', wristLedGeo, matGlow, false);
            wristLed.position.set(0.052 * S, -L.lowerArmLen * 0.52, 0.028 * S);
            arm.lowerAttachFrame.add(wristLed);
            wristLedGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matPanel, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
                pW, pH, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.78 }
            ), 0.12);
            const pMesh = markNamedPart(makeMesh(`eva_pauldron_${side}`, pGeo, matPanel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pStripeGeo = makeRoundedBox(pW * 0.65, 0.018 * S, 0.034 * S, 0.005 * S, 2, 2.4);
            const pStripe = makeMesh(`pauldron_stripe_${side}`, pStripeGeo, matStripe);
            pStripe.position.set(sgn * (pW * 0.36), 0.036 * S, 0);
            pStripe.rotation.z = -sgn * 0.38;
            pPivot.add(pStripe);
            pStripeGeo.dispose();

            if (pauldronsTier >= 3) {
                const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.068 * S, 0.010 * S, 2, 2.4), 0.10);
                const pod = makeMesh(`pauldron_sensor_pod_${side}`, podGeo, matMetal);
                pod.position.set(sgn * (pW * 0.24), 0.058 * S, 0.012 * S);
                pPivot.add(pod);
                podGeo.dispose();

                const podLedGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4);
                const podLed = makeMesh(`pauldron_sensor_led_${side}`, podLedGeo, matGlow, false);
                podLed.position.set(sgn * (pW * 0.24), 0.058 * S, 0.048 * S);
                pPivot.add(podLed);
                podLedGeo.dispose();
            }
        }
    }

    const legLimitsScale = roleProfile.limitsScale ?? 0.85;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperLegSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-36 * legLimitsScale), Math.round(32 * legLimitsScale)], y: [-18, 18], z: [-18, 18] }
        };
        registerJoint(leg.upperBone, upperLegSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighCuffGeo = makeConformedLimbCuff(armSafeLegSpec(leg), {
            segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.72,
            clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_suit_panel_${side}`, thighCuffGeo, matPanel));
        thighCuffGeo.dispose();

        const kneePadGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.28,
            clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`knee_bellows_guard_${side}`, kneePadGeo, matTrim)));
        kneePadGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matPanel, sole: matTrim, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    function armSafeLegSpec(limb) {
        return limb;
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 1.03, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.18 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [
        0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(L.torsoD * 0.56 + (hasPlssPack ? L.plssD * 0.85 : 0))
    ], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [
        -(L.shoulderHalfW + 0.025 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.075 * S), 0.010 * S
    ], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [
        -(L.hipSpreadX + 0.115 * S), 0.02 * S, 0.02 * S
    ], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_eva_suit_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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