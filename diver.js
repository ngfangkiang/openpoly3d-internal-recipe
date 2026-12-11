// Asset: diver | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Deep-sea vinyl_chibi diver with swappable diving helmet/bathysphere/scuba gear, twin O2 tanks, and articulated biped rig.
export const meta = {
    id: 'diver',
    name: 'Deep Sea Diver',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'diver', 'underwater', 'explorer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_brass', options: ['vintage_brass', 'abyssal_orange', 'stealth_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.9, max: 1.22, step: 0.06 },
        gearTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'diving_helm', options: ['diving_helm', 'eva_dome', 'open_mask'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Brass Diver', values: { colorway: 'vintage_brass', accentColor: '', buildWidth: 1.06, gearTier: 2, headgearStyle: 'diving_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Reef Scuba Scout', values: { colorway: 'abyssal_orange', accentColor: '', buildWidth: 0.9, gearTier: 1, headgearStyle: 'open_mask', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Bathysphere Suit', values: { colorway: 'vintage_brass', accentColor: '', buildWidth: 1.22, gearTier: 3, headgearStyle: 'diving_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Abyssal Night Diver', values: { colorway: 'stealth_navy', accentColor: '#00E5FF', buildWidth: 1.06, gearTier: 3, headgearStyle: 'eva_dome', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rescue Bathy-Diver', values: { colorway: 'abyssal_orange', accentColor: '#FF9E2C', buildWidth: 1.0, gearTier: 2, headgearStyle: 'eva_dome', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['harpoon_speargun', 'deep_sea_lantern', 'sunken_treasure_chest', 'mini_submersible'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_brass', 'abyssal_orange', 'stealth_navy'], 'vintage_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.22, 1.06);
    const gearTier = clampInt(options.gearTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['diving_helm', 'eva_dome', 'open_mask'], 'diving_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, gearTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        vintage_brass: { suit: '#D8C5A0', trim: '#5A3A22', metal: '#D4A24C', darkMetal: '#3A414A', accent: '#C93B4B', skin: '#F4C6A8', hair: '#3B2820', glass: '#8FD3F4', glow: '#FF9E2C' },
        abyssal_orange: { suit: '#D95B2B', trim: '#2E333B', metal: '#B8C4D0', darkMetal: '#3A414A', accent: '#F2C94C', skin: '#F2C1A0', hair: '#2B303C', glass: '#8FD3F4', glow: '#00E5FF' },
        stealth_navy: { suit: '#2B3A4E', trim: '#1F2430', metal: '#8E99A8', darkMetal: '#2A3038', accent: '#FF3B6B', skin: '#E8BCA0', hair: '#232732', glass: '#8FD3F4', glow: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.vintage_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.048 * S,
        rEye: 0.064 * 0.42 * S, rTank: 0.06 * S, tankH: 0.35 * S, rGauge: 0.044 * S, rCollar: 0.076 * S
    });

    const matSuit = makeMat('mat_diver_suit', 'cloth_accent', { color: pal.suit, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_diver_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'rubber' });
    const matMetal = makeMat('mat_diver_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matDarkMetal = makeMat('mat_diver_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85 });
    const matAccent = makeMat('mat_diver_accent', 'primary_surface', { color: pal.accent, roughness: 0.42, metalness: 0.08 });
    const matSkin = makeMat('mat_diver_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matHair = makeMat('mat_diver_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_diver_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matGlass = makeMat('mat_diver_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.44, depthWrite: false });
    const matGlow = makeMat('mat_diver_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('decal_depth_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#18222E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#FF4D4F' : '#EAF6FF';
            ctx.lineWidth = i % 2 === 0 ? w * 0.024 : w * 0.014;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#EAF6FF';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.48, w * 0.5);
    }, {
        size: 256, clipCircle: true, roughness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_diver_suit) matByName.mat_diver_suit.color.set(p.suit);
        if (matByName.mat_diver_trim) matByName.mat_diver_trim.color.set(p.trim);
        if (matByName.mat_diver_metal) matByName.mat_diver_metal.color.set(p.metal);
        if (matByName.mat_diver_dark_metal) matByName.mat_diver_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_diver_accent) matByName.mat_diver_accent.color.set(p.accent);
        if (matByName.mat_diver_glow) {
            matByName.mat_diver_glow.color.set(g);
            setDayEmissive(matByName.mat_diver_glow, g, 0.25);
            setNightEmissive(matByName.mat_diver_glow, g, 1.45);
        }
        if (matByName.decal_depth_gauge) {
            setDayEmissive(matByName.decal_depth_gauge, g, 0.15);
            setNightEmissive(matByName.decal_depth_gauge, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.92, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('diver_harness_vest', vestGeo, matTrim)));
    vestGeo.dispose();

    const corseletGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.62, L.torsoH * 0.95, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const corseletMesh = markNamedPart(makeMesh('diver_corselet', corseletGeo, matMetal));
    corseletMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(corseletMesh);
    corseletGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const ang of [-0.95, -0.45, 0.45, 0.95, Math.PI - 0.65, Math.PI + 0.65]) {
        const rp = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, ang, 0.002 * S);
        const rv = makeMesh(`corselet_rivet_${Math.round((ang + 4) * 10)}`, rivetGeo, matDarkMetal, false);
        rv.position.set(rp[0], trunk.toUpperTorsoY(rp[1]), rp[2]);
        trunk.upperTorsoHost.add(rv);
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('diver_weight_belt', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const weightBlockGeo = makeRoundedBox(0.052 * S, 0.056 * S, 0.032 * S, 0.008 * S, 2, 2.4);
    for (const [idx, ang] of [-0.72, 0.72, -2.35, 2.35].entries()) {
        const wp = torsoSpec.evalOuterSurfaceAt(0.10 * S, ang, 0.005 * S);
        const wb = makeMesh(`lead_weight_${idx + 1}`, weightBlockGeo, matDarkMetal);
        wb.position.set(wp[0], wp[1], wp[2]);
        wb.rotation.y = ang;
        trunk.torsoPivot.add(wb);
    }
    weightBlockGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(torsoSpec, [L.torsoW * 0.34, L.torsoH * 0.88, 0.02 * S], [-L.torsoW * 0.36, 0.12 * S, 0.02 * S], {
        inBackMountSpace: false, clearance: 0.018 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('diagonal_harness_strap', strapGeo, matAccent)));
    strapGeo.dispose();

    const gaugePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.38, 0.008 * S);
    const gaugeGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rGauge * 0.96, -0.016 * S], [L.rGauge * 1.04, -0.004 * S],
        [L.rGauge * 1.04, 0.012 * S], [L.rGauge * 0.92, 0.016 * S], [0, 0.016 * S]
    ], 18);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeMesh = markNamedPart(makeMesh('chest_depth_gauge', gaugeGeo, matMetal));
    gaugeMesh.position.set(gaugePos[0], trunk.toUpperTorsoY(gaugePos[1]), gaugePos[2]);
    gaugeMesh.rotation.y = 0.32;
    trunk.upperTorsoHost.add(gaugeMesh);
    gaugeGeo.dispose();
    mountSurfaceDecal('decal_chest_gauge', gaugeMesh, matGaugeDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.48, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.052 * S, 0.095 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_dive_pouch_l', pouchGeo, matTrim));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const tankHostZ = -(L.torsoD * 0.5 + 0.068 * S);
    const tankOffsetsX = gearTier === 1 ? [0] : [-0.074 * S, 0.074 * S];
    const tankProfile = [
        [0, -L.tankH * 0.5], [L.rTank * 0.85, -L.tankH * 0.5], [L.rTank, -L.tankH * 0.42],
        [L.rTank, L.tankH * 0.34], [L.rTank * 0.72, L.tankH * 0.46], [L.rTank * 0.34, L.tankH * 0.5],
        [L.rTank * 0.34, L.tankH * 0.56], [0, L.tankH * 0.56]
    ];
    const tankGeo = makeLatheProfile(tankProfile, 16);
    const tankBandGeo = makeRoundedBox(gearTier === 1 ? L.rTank * 2.3 : 0.275 * S, 0.036 * S, L.rTank * 2.15, 0.008 * S, 2, 2.4);
    for (const [idx, tx] of tankOffsetsX.entries()) {
        const tankMesh = markNamedPart(makeMesh(`oxygen_tank_${idx + 1}`, tankGeo, matMetal));
        tankMesh.position.set(tx, trunk.toUpperTorsoY(L.torsoH * 0.54), tankHostZ);
        trunk.upperTorsoHost.add(tankMesh);
        const capGeo = makeRoundedBox(0.038 * S, 0.044 * S, 0.038 * S, 0.008 * S, 2, 2.4);
        const valveBlock = makeMesh(`tank_valve_${idx + 1}`, capGeo, matDarkMetal);
        valveBlock.position.set(tx, trunk.toUpperTorsoY(L.torsoH * 0.54 + L.tankH * 0.58), tankHostZ);
        trunk.upperTorsoHost.add(valveBlock);
        capGeo.dispose();
    }
    tankGeo.dispose();

    for (const [bIdx, by] of [L.torsoH * 0.36, L.torsoH * 0.70].entries()) {
        const band = makeMesh(`tank_strap_band_${bIdx + 1}`, tankBandGeo, matTrim);
        band.position.set(0, trunk.toUpperTorsoY(by), tankHostZ + 0.012 * S);
        trunk.upperTorsoHost.add(band);
    }
    tankBandGeo.dispose();

    const valveWheelGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 16);
    const valveWheel = makeMesh('tank_valve_wheel', valveWheelGeo, matAccent);
    valveWheel.position.set(tankOffsetsX[0], trunk.toUpperTorsoY(L.torsoH * 0.54 + L.tankH * 0.62), tankHostZ - 0.028 * S);
    trunk.upperTorsoHost.add(valveWheel);
    valveWheelGeo.dispose();

    const statusLedGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const statusLed = makeMesh('tank_status_led', statusLedGeo, matGlow, false);
    statusLed.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.70), tankHostZ - L.rTank - 0.006 * S);
    trunk.upperTorsoHost.add(statusLed);
    statusLedGeo.dispose();

    const airHoseGeo = makeTaperedTube([
        [tankOffsetsX[tankOffsetsX.length - 1], trunk.toUpperTorsoY(L.torsoH * 0.54 + L.tankH * 0.56), tankHostZ],
        [-0.095 * S, trunk.toUpperTorsoY(L.torsoH * 1.02), tankHostZ + 0.025 * S],
        [-0.088 * S, trunk.toUpperTorsoY(L.torsoH * 1.05), -0.02 * S],
        [-0.055 * S, trunk.toUpperTorsoY(L.torsoH * 0.98), 0.045 * S]
    ], 0.014 * S, 16, 10);
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('breathing_air_hose', airHoseGeo, matTrim)));
    airHoseGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarRingGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 1.18, 0], [L.rCollar * 1.24, 0.018 * S],
        [L.rCollar * 1.14, 0.042 * S], [L.rCollar * 0.96, 0.048 * S], [0, 0.048 * S]
    ], 18);
    const collarRing = markNamedPart(makeMesh('neck_seal_ring', collarRingGeo, matMetal));
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarRing);
    collarRingGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const blushGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    blushGeo.scale(1.3, 0.72, 0.45);
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: glowHex, pupilShape: roleProfile.pupilShape,
            highlightStyle: roleProfile.highlightStyle, showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
    }
    blushGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'diving_helm') {
        const helmCfg = { style: 'diving_helm', expand: 0.044 * S, wallThick: 0.018 * S, faceOpenHalfWDeg: 48, faceTopElevDeg: 32, faceBotElevDeg: -26 };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('diving_helmet_shell', helmGeo, matMetal));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'eva_dome' });
        const visorMesh = markNamedPart(makeMesh('diving_helmet_visor', visorGeo, matGlass, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const topValveGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.056 * S, 0.022 * S], [0.036 * S, 0.044 * S], [0, 0.048 * S]
        ], 14);
        const topValve = makeMesh('helmet_top_valve', topValveGeo, matDarkMetal);
        topValve.position.set(0, L.headH * 0.96, 0);
        trunk.headPivot.add(topValve);
        topValveGeo.dispose();

        const portRingGeo = new THREE.TorusGeometry(0.058 * S, 0.013 * S, 10, 18);
        const portGlassGeo = new THREE.CylinderGeometry(0.052 * S, 0.052 * S, 0.014 * S, 16);
        for (const sgn of [-1, 1]) {
            const pp = evalVinylHeadPoint(L.headH, sgn * 90, 2, 0.048 * S);
            const ring = makeMesh(`helmet_porthole_${sgn > 0 ? 'l' : 'r'}`, portRingGeo, matDarkMetal);
            ring.position.set(pp[0], pp[1] + L.headH * 0.46, pp[2]);
            ring.rotation.y = Math.PI * 0.5;
            trunk.headPivot.add(ring);
            const pGlass = makeMesh(`helmet_porthole_glass_${sgn > 0 ? 'l' : 'r'}`, portGlassGeo, matGlass, false);
            pGlass.position.set(pp[0], pp[1] + L.headH * 0.46, pp[2]);
            pGlass.rotation.z = Math.PI * 0.5;
            trunk.headPivot.add(pGlass);
        }
        portRingGeo.dispose();
        portGlassGeo.dispose();

        const lampPt = evalVinylHeadPoint(L.headH, -46, 38, 0.052 * S);
        const lampBodyGeo = makeLatheProfile([
            [0, -0.032 * S], [0.028 * S, -0.032 * S], [0.034 * S, 0.024 * S], [0.038 * S, 0.034 * S], [0, 0.034 * S]
        ], 14);
        lampBodyGeo.rotateX(Math.PI * 0.5);
        const lampBody = markNamedPart(makeMesh('helmet_headlamp', lampBodyGeo, matDarkMetal));
        lampBody.position.set(lampPt[0], lampPt[1] + L.headH * 0.46, lampPt[2]);
        lampBody.rotation.set(0.18, -0.35, 0);
        trunk.headPivot.add(lampBody);
        lampBodyGeo.dispose();

        const lampLensGeo = new THREE.SphereGeometry(0.026 * S, 12, 10);
        lampLensGeo.scale(1, 1, 0.45);
        const lampLens = makeMesh('helmet_headlamp_lens', lampLensGeo, matGlow, false);
        lampLens.position.set(0, 0, 0.032 * S);
        lampBody.add(lampLens);
        lampLensGeo.dispose();
    } else if (headgearStyle === 'eva_dome') {
        const helmCfg = { style: 'eva_helmet', expand: 0.04 * S, wallThick: 0.016 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 36, faceBotElevDeg: -28 };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('bathy_helmet_shell', helmGeo, matMetal));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'eva_dome' });
        const visorMesh = markNamedPart(makeMesh('bathy_helmet_visor', visorGeo, matGlass, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const podGeo = makeRoundedBox(0.13 * S, 0.048 * S, 0.072 * S, 0.014 * S, 2, 2.4);
        const pod = markNamedPart(makeMesh('bathy_floodlight_pod', podGeo, matDarkMetal));
        pod.position.set(0, L.headH * 0.99, 0.055 * S);
        trunk.headPivot.add(pod);
        podGeo.dispose();

        const barLensGeo = makeRoundedBox(0.092 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const barLens = makeMesh('bathy_floodlight_lens', barLensGeo, matGlow, false);
        barLens.position.set(0, 0, 0.036 * S);
        pod.add(barLens);
        barLensGeo.dispose();

        const antPt = evalVinylHeadPoint(L.headH, 90, 16, 0.046 * S);
        const antGeo = makeTaperedTube([[0, 0, 0], [0.028 * S, 0.12 * S, -0.018 * S]], [0.011 * S, 0.005 * S], 8, 8);
        const antMesh = makeMesh('comms_antenna_l', antGeo, matAccent);
        antMesh.position.set(antPt[0], antPt[1] + L.headH * 0.46, antPt[2]);
        trunk.headPivot.add(antMesh);
        antGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const gogglePt = evalVinylHeadPoint(L.headH, 0, 32, 0.024 * S);
        const goggleFrameGeo = makeRoundedBox(0.22 * S, 0.076 * S, 0.055 * S, 0.018 * S, 2, 2.4);
        const goggleFrame = markNamedPart(makeMesh('scuba_goggles_frame', goggleFrameGeo, matTrim));
        goggleFrame.position.set(gogglePt[0], gogglePt[1] + L.headH * 0.46, gogglePt[2]);
        goggleFrame.rotation.x = -0.34;
        trunk.headPivot.add(goggleFrame);
        goggleFrameGeo.dispose();

        const lensGeo = makeRoundedBox(0.18 * S, 0.052 * S, 0.016 * S, 0.01 * S, 2, 2.4);
        const goggleLens = makeMesh('scuba_goggles_lens', lensGeo, matGlass, false);
        goggleLens.position.set(0, 0, 0.025 * S);
        goggleFrame.add(goggleLens);
        lensGeo.dispose();

        const snkPt = evalVinylHeadPoint(L.headH, -88, 6, 0.022 * S);
        const snorkelGeo = makeTaperedTube([
            [0, -0.06 * S, 0.06 * S], [0, -0.02 * S, 0.01 * S], [-0.015 * S, 0.14 * S, -0.02 * S]
        ], 0.013 * S, 12, 10);
        const snorkel = makeMesh('scuba_snorkel_r', snorkelGeo, matAccent);
        snorkel.position.set(snkPt[0], snkPt[1] + L.headH * 0.46, snkPt[2]);
        trunk.headPivot.add(snorkel);
        snorkelGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.06 * S, rJoint: 0.05 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_cuff_${side}`, cuffGeo, matMetal));
        cuffGeo.dispose();

        if (side === 'l') {
            const compGeo = makeRoundedBox(0.046 * S, 0.058 * S, 0.028 * S, 0.008 * S, 2, 2.4);
            const diveComp = markNamedPart(makeMesh('wrist_dive_computer', compGeo, matDarkMetal));
            diveComp.position.set(0.042 * S, -L.lowerArmLen * 0.62, 0.018 * S);
            arm.lowerAttachFrame.add(diveComp);
            compGeo.dispose();
            const screenGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.01 * S, 0.003 * S, 2, 2.4);
            const compScreen = makeMesh('wrist_computer_screen', screenGeo, matGlow, false);
            compScreen.position.set(0.018 * S, 0, 0.008 * S);
            diveComp.add(compScreen);
            screenGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matTrim, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (gearTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 38] } : { z: [-38, 10] }
            });
            const pW = 0.125 * S * (0.88 + gearTier * 0.09);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.76 }), 0.12);
            const pMesh = makeMesh(`shoulder_guard_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (gearTier >= 3) {
                const trimBarGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.082 * S, 0.006 * S, 2, 2.4);
                const trimBar = makeMesh(`shoulder_rib_${side}`, trimBarGeo, matDarkMetal);
                trimBar.position.set(sgn * (pW * 0.38), 0.044 * S, 0);
                pPivot.add(trimBar);
                trimBarGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.07 * S, rJoint: 0.058 * S, rEnd: 0.05 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.30, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`knee_pad_${side}`, kneeGeo, matTrim));
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matTrim, sole: matDarkMetal, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    rivetGeo.dispose();

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: gearTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.02 * S, 0], [0, 0, 0], {
        accepts: ['weapon_melee', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.08 * S, 0.06 * S, 0.06 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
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