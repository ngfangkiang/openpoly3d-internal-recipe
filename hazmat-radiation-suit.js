// Asset: hazmat_radiation_suit | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl chibi pressurized hazmat suit with hinged helmet visor, dual SCBA tanks, chest dosimeter & asymmetrical field gear.
// Rig: biped_humanoid (lite_11 / standard_15) + visor_pivot + pauldron_l/r_pivot + 6 sockets.

export const meta = {
    id: 'hazmat_radiation_suit',
    name: 'Hazmat Radiation Suit',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_visor'],
    sceneTags: ['character', 'hazmat', 'radiation', 'scifi', 'trooper', 'emergency', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'caution_yellow', options: ['caution_yellow', 'decon_orange', 'bio_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.94, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'sealed_dome', options: ['sealed_dome', 'rebreather_hood', 'heavy_lead_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Caution Yellow', values: { colorway: 'caution_yellow', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'sealed_dome', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bio-Lab Compact', values: { colorway: 'bio_white', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'rebreather_hood', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Reactor Lead', values: { colorway: 'decon_orange', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'heavy_lead_helm', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Hotzone Alert', values: { colorway: 'caution_yellow', accentColor: '#39FF14', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'heavy_lead_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Decon Field Scout', values: { colorway: 'decon_orange', accentColor: '#00E5FF', buildWidth: 1.00, pauldronsTier: 1, headgearStyle: 'sealed_dome', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['geiger_counter_scanner', 'decon_sprayer_wand', 'biohazard_containment_crate', 'radiation_warning_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeHoodShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['caution_yellow', 'decon_orange', 'bio_white'], 'caution_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.20, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['sealed_dome', 'rebreather_hood', 'heavy_lead_helm'], 'sealed_dome');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        caution_yellow: { suit: '#E6B822', trim: '#2B313B', metal: '#A8B5C2', brass: '#D4A24C', boot: '#232830', visor: '#3A4E5C', skin: '#F2C4A6', glow: '#39FF14' },
        decon_orange: { suit: '#DF5E26', trim: '#2A2E36', metal: '#9AA7B4', brass: '#D6A448', boot: '#22262E', visor: '#4A4438', skin: '#F0C0A0', glow: '#FF9E2C' },
        bio_white: { suit: '#E4EAF0', trim: '#34404E', metal: '#B8C4D0', brass: '#C8A04A', boot: '#28303A', visor: '#2E5872', skin: '#F4C8AC', glow: '#00E5FF' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.caution_yellow;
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
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.202 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        rTank: 0.056 * S,
        tankH: 0.33 * S,
        rFilter: 0.040 * S,
        rGauge: 0.032 * S,
        rEye: 0.062 * 0.42 * S
    });

    const matSuit = makeMat('mat_hazmat_suit', 'primary_surface', {
        color: pal.suit, roughness: 0.44, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_hazmat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
    });
    const matBoot = makeMat('mat_hazmat_boot', 'secondary_trim', {
        color: pal.boot, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_hazmat_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30
    });
    const matBrass = makeMat('mat_hazmat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSkin = makeMat('mat_hazmat_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.46, metalness: 0.02
    });
    const matVisor = makeMat('mat_hazmat_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false,
        clearcoat: 0.80, clearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_hazmat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.2, pulseAmpRange: [0.85, 1.15] });

    const matGaugeDecal = makeCanvasDecal('mat_hazmat_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#F5F7FA';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B313B';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        ctx.strokeStyle = '#D93829';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, -Math.PI * 0.22, Math.PI * 0.18);
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = '#222831';
            ctx.lineWidth = w * 0.02;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.64, cy + Math.sin(ang) * rad * 0.64);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.86, cy + Math.sin(ang) * rad * 0.86);
            ctx.stroke();
        }
        ctx.strokeStyle = '#D93829';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.56, cy - rad * 0.30);
        ctx.stroke();
        ctx.fillStyle = '#222831';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#222831';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('mSv', cx, cy + rad * 0.58, w * 0.5);
    }, { size: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });

    const matHazardDecal = makeCanvasDecal('mat_hazmat_trefoil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.45;
        ctx.fillStyle = '#F2C924';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1E2229';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = '#1E2229';
        for (let i = 0; i < 3; i++) {
            const a0 = -Math.PI * 0.5 + i * (Math.PI * 2 / 3) - 0.52;
            const a1 = a0 + 1.04;
            ctx.beginPath();
            ctx.arc(cx, cy, rad * 0.78, a0, a1);
            ctx.arc(cx, cy, rad * 0.24, a1, a0, true);
            ctx.closePath();
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.caution_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hazmat_suit) matByName.mat_hazmat_suit.color.set(p.suit);
        if (matByName.mat_hazmat_trim) matByName.mat_hazmat_trim.color.set(p.trim);
        if (matByName.mat_hazmat_metal) matByName.mat_hazmat_metal.color.set(p.metal);
        if (matByName.mat_hazmat_brass) matByName.mat_hazmat_brass.color.set(p.brass);
        if (matByName.mat_hazmat_visor) matByName.mat_hazmat_visor.color.set(p.visor);
        if (matByName.mat_hazmat_glow) {
            matByName.mat_hazmat_glow.color.set(g);
            setDayEmissive(matByName.mat_hazmat_glow, g, 0.35);
            setNightEmissive(matByName.mat_hazmat_glow, g, 1.50);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('suit_torso_core', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const suitShellGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.018 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('suit_outer_shell', suitShellGeo, matSuit)));
    suitShellGeo.dispose();

    const chestRigGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.91, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const chestRig = markNamedPart(makeMesh('chest_harness_plate', chestRigGeo, matTrim));
    chestRig.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestRig);
    chestRigGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('utility_belt', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.024 * S, 0.009 * S, 2, 2.5), 0.10);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    // Hero Asymmetry #1: Cross-chest air-supply strap & asymmetrical belt gear
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, 0.48, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.12, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.008 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('cross_chest_strap', strapGeo, matTrim));
    strapGeo.dispose();

    const hipPouchRPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.46, 0.022 * S);
    const geigerPouchGeo = makeRoundedBox(0.052 * S, 0.098 * S, 0.072 * S, 0.012 * S, 2, 2.4);
    const geigerPouch = makeMesh('hip_geiger_pouch', geigerPouchGeo, matTrim);
    geigerPouch.position.set(hipPouchRPos[0], hipPouchRPos[1], hipPouchRPos[2]);
    trunk.torsoPivot.add(geigerPouch);
    geigerPouchGeo.dispose();

    const geigerLedGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const geigerLed = makeMesh('hip_geiger_led', geigerLedGeo, matGlow, false);
    geigerLed.position.set(hipPouchRPos[0] - 0.022 * S, hipPouchRPos[1] + 0.026 * S, hipPouchRPos[2] + 0.016 * S);
    trunk.torsoPivot.add(geigerLed);
    geigerLedGeo.dispose();

    const hipCanLPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.020 * S);
    const deconCanGeo = makeLatheProfile([
        [0, -0.048 * S], [0.024 * S, -0.048 * S], [0.028 * S, -0.038 * S],
        [0.028 * S, 0.034 * S], [0.020 * S, 0.044 * S], [0.020 * S, 0.054 * S], [0, 0.054 * S]
    ], 14);
    const deconCan = makeMesh('hip_decon_canister', deconCanGeo, matBrass);
    deconCan.position.set(hipCanLPos[0], hipCanLPos[1], hipCanLPos[2]);
    trunk.torsoPivot.add(deconCan);
    deconCanGeo.dispose();

    // Front chest dosimeter unit + circular analog gauge
    const dosiPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.24, 0.008 * S);
    const dosiGeo = makeRecessedPanel(0.076 * S, 0.068 * S, 0.032 * S, 0.010 * S, 0.012 * S, 0.006 * S, { face: '+z' });
    const dosiMesh = markNamedPart(makeMesh('chest_dosimeter', dosiGeo, matMetal));
    dosiMesh.position.set(dosiPos[0], trunk.toUpperTorsoY(dosiPos[1]), dosiPos[2]);
    trunk.upperTorsoHost.add(dosiMesh);
    dosiGeo.dispose();

    const dosiLedGeo = makeRoundedBox(0.044 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const dosiLed = makeMesh('chest_dosimeter_led', dosiLedGeo, matGlow, false);
    dosiLed.position.set(dosiPos[0], trunk.toUpperTorsoY(dosiPos[1] + 0.008 * S), dosiPos[2] + 0.012 * S);
    trunk.upperTorsoHost.add(dosiLed);
    dosiLedGeo.dispose();

    const gaugePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.71, -0.34, 0.006 * S);
    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.022 * S], [L.rGauge * 0.90, 0.026 * S], [0, 0.026 * S]
    ], 16);
    const gaugeMesh = makeMesh('chest_pressure_gauge', gaugeGeo, matBrass);
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(gaugePos[0], trunk.toUpperTorsoY(gaugePos[1]), gaugePos[2]);
    trunk.upperTorsoHost.add(gaugeMesh);
    gaugeGeo.dispose();

    mountSurfaceDecal('chest_gauge_dial', gaugeMesh, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    // Neck column + heavy bolted hazmat neck seal collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12), matTrim);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.022 * S], [0.118 * S, -0.022 * S], [0.128 * S, -0.008 * S],
        [0.126 * S, 0.018 * S], [0.110 * S, 0.028 * S], [0, 0.028 * S]
    ], 20);
    const collarMesh = markNamedPart(makeMesh('neck_seal_ring', collarGeo, matMetal));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.010 * S), 0.005 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const boltGeo = makeLatheProfile([[0, -0.008 * S], [0.011 * S, -0.008 * S], [0.011 * S, 0.008 * S], [0, 0.008 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const bolt = makeMesh(`collar_bolt_${i}`, boltGeo, matBrass, false);
        bolt.position.set(Math.cos(ang) * 0.120 * S, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), 0.005 * S + Math.sin(ang) * 0.120 * S);
        trunk.upperTorsoHost.add(bolt);
    }
    boltGeo.dispose();

    // Inner vinyl head (visible through translucent tinted visor)
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: glowHex, showLash: true, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'stoic_line'
    });

    // Headgear & articulated hinged visor_pivot (Zeroed Rest Pose)
    const visorHingeOffset = [0, 0.14 * L.headH, 0.02 * L.headH];
    const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
        visorHingeOffset[0], L.headH * 0.46 + visorHingeOffset[1], visorHingeOffset[2]
    ], {
        role: 'helmet_visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
    });

    if (headgearStyle === 'rebreather_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'nomad_drape', expand: 1.17, crownExpand: 1.22, sideExpand: 1.16, backExpand: 1.18,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 36, faceBotElevDeg: -32, tailLength: 0.05 * S
        });
        const hoodMesh = markNamedPart(makeMesh('hazmat_hood_shell', hoodGeo, matSuit));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, {
            style: 'eva_helmet', expand: 1.16, crownExpand: 1.20, sideExpand: 1.15, backExpand: 1.16,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 36, faceBotElevDeg: -32,
            visorStyle: 'eva_dome', pivotOrigin: visorHingeOffset
        });
        visorPivot.add(markNamedPart(makeMesh('helmet_visor_dome', visorGeo, matVisor, false)));
        visorGeo.dispose();
    } else if (headgearStyle === 'heavy_lead_helm') {
        const helmCfg = {
            style: 'combat_helm', expand: 1.22, crownExpand: 1.26, sideExpand: 1.20, backExpand: 1.22,
            faceOpenHalfWDeg: 50, faceTopElevDeg: 30, faceBotElevDeg: -26, chinGuard: true, wallThick: 0.028 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('hazmat_lead_helmet', helmGeo, matSuit));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'tactical_armored', pivotOrigin: visorHingeOffset
        });
        visorPivot.add(markNamedPart(makeMesh('helmet_visor_shield', visorGeo, matVisor, false)));
        visorGeo.dispose();
    } else {
        const helmCfg = {
            style: 'eva_helmet', expand: 1.18, crownExpand: 1.22, sideExpand: 1.16, backExpand: 1.18,
            faceOpenHalfWDeg: 58, faceTopElevDeg: 38, faceBotElevDeg: -34, wallThick: 0.022 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('hazmat_eva_helmet', helmGeo, matSuit));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'eva_dome', pivotOrigin: visorHingeOffset
        });
        visorPivot.add(markNamedPart(makeMesh('helmet_visor_dome', visorGeo, matVisor, false)));
        visorGeo.dispose();
    }

    // Twin respirator HEPA canisters + corrugated chin breathing hose
    const filterGeo = makeLatheProfile([
        [0, 0], [L.rFilter * 0.82, 0], [L.rFilter, 0.010 * S],
        [L.rFilter, 0.044 * S], [L.rFilter * 0.86, 0.052 * S], [0, 0.052 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const fp = evalVinylHeadPoint(L.headH, sgn * 48, -32, 0.030 * S);
        const canister = makeMesh(`respirator_filter_${sgn > 0 ? 'l' : 'r'}`, filterGeo, matTrim);
        canister.position.set(fp[0], L.headH * 0.46 + fp[1], fp[2]);
        canister.rotation.set(Math.PI * 0.52, sgn * 0.58, 0);
        trunk.headPivot.add(canister);
    }
    filterGeo.dispose();

    // Hero Asymmetry #2: Left helmet tactical headlamp + right comms whip antenna
    const lampPt = evalVinylHeadPoint(L.headH, 76, 16, 0.036 * S);
    const lampGeo = makeLatheProfile([
        [0, -0.026 * S], [0.022 * S, -0.026 * S], [0.025 * S, 0.018 * S], [0.028 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const lampBody = makeMesh('helmet_headlamp_body', lampGeo, matTrim);
    lampBody.rotation.x = Math.PI * 0.5;
    lampBody.position.set(lampPt[0], L.headH * 0.46 + lampPt[1], lampPt[2]);
    trunk.headPivot.add(lampBody);
    lampGeo.dispose();

    const lampLensGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.008 * S], [0, 0.008 * S]], 12);
    const lampLens = makeMesh('helmet_headlamp_lens', lampLensGeo, matGlow, false);
    lampLens.rotation.x = Math.PI * 0.5;
    lampLens.position.set(lampPt[0], L.headH * 0.46 + lampPt[1], lampPt[2] + 0.024 * S);
    trunk.headPivot.add(lampLens);
    lampLensGeo.dispose();

    const antBase = evalVinylHeadPoint(L.headH, -82, 24, 0.032 * S);
    const antGeo = makeTaperedTube([
        [antBase[0], L.headH * 0.46 + antBase[1] - 0.01 * S, antBase[2]],
        [antBase[0] - 0.018 * S, L.headH * 0.46 + antBase[1] + 0.09 * S, antBase[2] - 0.01 * S],
        [antBase[0] - 0.026 * S, L.headH * 0.46 + antBase[1] + 0.17 * S, antBase[2] - 0.02 * S]
    ], [0.010 * S, 0.006 * S, 0.004 * S], 10, 8);
    trunk.headPivot.add(makeMesh('helmet_comms_antenna', antGeo, matMetal));
    antGeo.dispose();

    // Back-3/4 Focal Anchor: Dual SCBA Oxygen Cylinders + Manifold + Radiation Emblem
    const backMidZ = -(torsoSpec.evalOuterAtY(L.torsoH * 0.60, 0.012 * S).rz);
    const packPlateGeo = makeRoundedBox(0.24 * S, 0.30 * S, 0.044 * S, 0.014 * S, 2, 2.4);
    const packPlate = markNamedPart(makeMesh('scba_backplate', packPlateGeo, matTrim));
    packPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.58), backMidZ - 0.006 * S);
    trunk.upperTorsoHost.add(packPlate);
    packPlateGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, -L.tankH * 0.5], [L.rTank * 0.72, -L.tankH * 0.48], [L.rTank, -L.tankH * 0.36],
        [L.rTank, L.tankH * 0.34], [L.rTank * 0.78, L.tankH * 0.46], [L.rTank * 0.32, L.tankH * 0.50], [0, L.tankH * 0.50]
    ], 16);
    const valveGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.032 * S], [0.028 * S, 0.038 * S], [0.028 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);

    const tankZ = backMidZ - 0.068 * S;
    const tankY = trunk.toUpperTorsoY(L.torsoH * 0.58);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tx = sgn * 0.066 * S;
        const tankMesh = markNamedPart(makeMesh(`scba_tank_${side}`, tankGeo, matMetal));
        tankMesh.position.set(tx, tankY, tankZ);
        trunk.upperTorsoHost.add(tankMesh);

        const valveMesh = makeMesh(`scba_valve_${side}`, valveGeo, matBrass);
        valveMesh.position.set(tx, tankY + L.tankH * 0.48, tankZ);
        trunk.upperTorsoHost.add(valveMesh);
    }
    tankGeo.dispose();
    valveGeo.dispose();

    const manifoldGeo = makeTaperedTube([
        [-0.066 * S, tankY + L.tankH * 0.54, tankZ],
        [0, tankY + L.tankH * 0.58, tankZ + 0.012 * S],
        [0.066 * S, tankY + L.tankH * 0.54, tankZ]
    ], [0.012 * S, 0.014 * S, 0.012 * S], 12, 8);
    trunk.upperTorsoHost.add(makeMesh('scba_manifold_pipe', manifoldGeo, matTrim));
    manifoldGeo.dispose();

    const strapBandGeo = makeRoundedBox(0.255 * S, 0.028 * S, 0.132 * S, 0.008 * S, 2, 2.4);
    for (const [idx, dy] of [-0.075 * S, 0.075 * S].entries()) {
        const band = makeMesh(`scba_strap_band_${idx}`, strapBandGeo, matTrim);
        band.position.set(0, tankY + dy, tankZ + 0.012 * S);
        trunk.upperTorsoHost.add(band);
    }
    strapBandGeo.dispose();

    const regPodGeo = makeRoundedBox(0.088 * S, 0.094 * S, 0.036 * S, 0.012 * S, 2, 2.4);
    const regPod = makeMesh('scba_regulator_pod', regPodGeo, matTrim);
    regPod.position.set(0, tankY, tankZ - L.rTank - 0.008 * S);
    trunk.upperTorsoHost.add(regPod);
    regPodGeo.dispose();

    mountSurfaceDecal('scba_hazard_emblem', regPod, matHazardDecal, [0.068 * S, 0.068 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    // Corrugated air hose curving from SCBA manifold over right shoulder into chest rig
    const airHoseGeo = makeTaperedTube([
        [-0.066 * S, tankY + L.tankH * 0.50, tankZ + 0.01 * S],
        [-0.122 * S, trunk.toUpperTorsoY(L.torsoH * 0.96), -0.02 * S],
        [-0.105 * S, trunk.toUpperTorsoY(L.torsoH * 0.88), 0.105 * S],
        [gaugePos[0], trunk.toUpperTorsoY(gaugePos[1]), gaugePos[2]]
    ], [0.015 * S, 0.016 * S, 0.015 * S, 0.013 * S], 18, 10);
    trunk.upperTorsoHost.add(makeMesh('scba_air_hose', airHoseGeo, matTrim));
    airHoseGeo.dispose();

    // Skinned Arms, Sealed Cuffs, Chemical Gloves & Tiered Shoulder Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const wristCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.58, yEndFrac: 0.94,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_seal_${side}`, wristCuffGeo, matTrim));
        wristCuffGeo.dispose();

        const elbowPadGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.64, yEndFrac: 0.96,
            clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`elbow_guard_${side}`, elbowPadGeo, matTrim));
        elbowPadGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBoot, {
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
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, pauldronsTier === 3 ? matMetal : matTrim);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier === 3 && side === 'l') {
                const beaconGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.030 * S], [0, 0.034 * S]], 12);
                const beacon = makeMesh('pauldron_hazard_beacon', beaconGeo, matGlow, false);
                beacon.position.set(0.045 * S, 0.044 * S, 0);
                pPivot.add(beacon);
                beaconGeo.dispose();
            }
        }
    }

    // Skinned Legs, Reinforced Knee Guards & Heavy Hazmat Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGuardGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.34,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`knee_guard_${side}`, kneeGuardGeo, matTrim));
        kneeGuardGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matBoot, sole: matTrim, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Mandatory + Role-Specific Hardware Sockets & Physics Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.98, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.22 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, tankY, tankZ - L.rTank - 0.028 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD + 0.14 * S }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.09 * S, 0.03 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW * 0.72), trunk.toUpperTorsoY(L.torsoH * 0.94), 0.02 * S], [0, 0, 0], {
        accepts: ['tool', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_hazmat_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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