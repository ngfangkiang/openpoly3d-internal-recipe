// Asset: deep_sea_brass_diver_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'deep_sea_brass_diver_knight',
    name: 'Deep-Sea Brass Diver Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'knight', 'diver', 'steampunk', 'underwater', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_brass', options: ['aged_brass', 'abyssal_copper', 'royal_bathysphere'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'diving_helm', options: ['diving_helm', 'visor_open', 'unhelmeted'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Brass Diver', values: { colorway: 'aged_brass', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'diving_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deck Hand', values: { colorway: 'aged_brass', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'unhelmeted', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Bathysphere Dreadnought', values: { colorway: 'royal_bathysphere', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'diving_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Abyssal Night Watch', values: { colorway: 'abyssal_copper', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'visor_open', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Copper Salvage Captain', values: { colorway: 'abyssal_copper', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'visor_open', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['abyssal_harpoon_lance', 'brass_pressure_buckler', 'twin_diving_air_tank', 'sunken_bell_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_brass', 'abyssal_copper', 'royal_bathysphere'], 'aged_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['diving_helm', 'visor_open', 'unhelmeted'], 'diving_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        aged_brass: { brass: '#D4A24C', suit: '#2E4C5E', leather: '#5A3A22', iron: '#3A414A', skin: '#F4C6A8', hair: '#3B2820', glow: '#FF9E2C' },
        abyssal_copper: { brass: '#C4764E', suit: '#283A44', leather: '#4A2F1D', iron: '#343B44', skin: '#F0BEA0', hair: '#262A34', glow: '#00E5FF' },
        royal_bathysphere: { brass: '#E0B85A', suit: '#1F3A5F', leather: '#4D3220', iron: '#3F4854', skin: '#F4C6A8', hair: '#2E231D', glow: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.aged_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.048 * S,
        rNeck: 0.060 * S,
        rTank: 0.056 * S,
        tankH: 0.30 * S,
        rGauge: 0.044 * S
    });

    const matBrass = makeMat('mat_diver_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30
    });
    const matSuit = makeMat('mat_diver_suit', 'cloth_accent', {
        color: pal.suit, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_diver_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_diver_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSkin = makeMat('mat_diver_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matHair = makeMat('mat_diver_hair', 'secondary_trim', {
        color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72
    });
    const matBlush = makeMat('mat_diver_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.46, metalness: 0.0
    });
    const matGlass = makeMat('mat_diver_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_diver_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_depth_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.72, cy + Math.sin(ang) * rad * 0.72);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.90, cy + Math.sin(ang) * rad * 0.90);
            ctx.lineWidth = i % 3 === 0 ? w * 0.025 : w * 0.012;
            ctx.strokeStyle = i >= 8 ? '#C93B4B' : '#2E333B';
            ctx.stroke();
        }
        ctx.fillStyle = '#2E333B';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('DEPTH', cx, cy + rad * 0.46, w * 0.55);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.52, cy - rad * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#3A414A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.25, metalness: 0.05,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_diver_brass) matByName.mat_diver_brass.color.set(p.brass);
        if (matByName.mat_diver_suit) matByName.mat_diver_suit.color.set(p.suit);
        if (matByName.mat_diver_leather) matByName.mat_diver_leather.color.set(p.leather);
        if (matByName.mat_diver_iron) matByName.mat_diver_iron.color.set(p.iron);
        if (matByName.mat_diver_glow) {
            matByName.mat_diver_glow.color.set(g);
            setDayEmissive(matByName.mat_diver_glow, g, 0.22);
            setNightEmissive(matByName.mat_diver_glow, g, 1.40);
        }
        if (matByName.mat_depth_gauge_decal) {
            setNightEmissive(matByName.mat_depth_gauge_decal, g, 0.65);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    trunk.torsoPivot.add(markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSuit)));

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('diver_suit_tunic', tunicGeo, matSuit)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.95, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.020 * S
    }), 0.10);
    const cuirass = markNamedPart(makeMesh('diver_chest_cuirass', cuirassGeo, matBrass));
    cuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirass);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('diver_weight_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.026 * S, 0.009 * S, 2, 2.4);
    const buckle = makeMesh('belt_buckle', buckleGeo, matBrass);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const ballastAngles = [-0.62, 0.62, -2.35, 2.35];
    for (const [idx, ang] of ballastAngles.entries()) {
        const bp = torsoSpec.evalOuterSurfaceAt(0.098 * S, ang, 0.006 * S);
        const bwGeo = makeRoundedBox(0.052 * S, 0.064 * S, 0.028 * S, 0.007 * S, 2, 2.3);
        const bw = makeMesh(`ballast_weight_${idx + 1}`, bwGeo, matIron);
        bw.position.set(bp[0], bp[1], bp[2]);
        bw.rotation.y = ang;
        trunk.torsoPivot.add(bw);
        bwGeo.dispose();
    }

    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.72, 0.006 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.05, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('diver_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.42, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.066 * S, 0.088 * S, 0.046 * S, 0.010 * S, 2, 2.4);
    const pouch = markNamedPart(makeMesh('hip_salvage_pouch_r', pouchGeo, matLeather));
    pouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouch.rotation.y = -Math.PI * 0.5;
    trunk.torsoPivot.add(pouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.3);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matBrass);
    pouchClasp.position.set(pouchPos[0] - 0.022 * S, pouchPos[1] + 0.008 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const gaugeSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0, 0.010 * S);
    const gaugeProfile = [
        [0, -0.014 * S], [L.rGauge * 1.12, -0.014 * S], [L.rGauge * 1.18, 0.004 * S],
        [L.rGauge * 1.06, 0.020 * S], [L.rGauge * 0.90, 0.020 * S], [0, 0.018 * S]
    ];
    const gaugeGeo = makeLatheProfile(gaugeProfile, 18);
    const gaugeHousing = markNamedPart(makeMesh('chest_depth_gauge', gaugeGeo, matBrass));
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeHousing.position.set(gaugeSurf[0], trunk.toUpperTorsoY(gaugeSurf[1]), gaugeSurf[2]);
    trunk.upperTorsoHost.add(gaugeHousing);
    gaugeGeo.dispose();

    mountSurfaceDecal('chest_gauge_dial', gaugeHousing, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const valveSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.62, 0.012 * S);
    const valveStem = makeMesh('chest_valve_stem', new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.030 * S, 8), matIron);
    valveStem.rotation.x = Math.PI * 0.5;
    valveStem.rotation.z = -0.62;
    valveStem.position.set(valveSurf[0], trunk.toUpperTorsoY(valveSurf[1]), valveSurf[2]);
    trunk.upperTorsoHost.add(valveStem);

    const valveWheelGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 14);
    const valveWheel = makeMesh('chest_valve_wheel', valveWheelGeo, matBrass);
    valveWheel.position.set(valveSurf[0] + Math.sin(0.62) * 0.016 * S, trunk.toUpperTorsoY(valveSurf[1]), valveSurf[2] + Math.cos(0.62) * 0.016 * S);
    valveWheel.rotation.y = 0.62;
    trunk.upperTorsoHost.add(valveWheel);
    valveWheelGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck * 0.94, L.rNeck * 1.04, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetProfile = [
        [0, 0], [0.145 * S * buildWidth, 0], [0.152 * S * buildWidth, 0.018 * S],
        [0.128 * S * buildWidth, 0.044 * S], [0.098 * S, 0.068 * S],
        [0.088 * S, 0.072 * S], [0, 0.066 * S]
    ];
    const gorgetGeo = bakeConvexEdgeHighlight(makeLatheProfile(gorgetProfile, 20), 0.10);
    const gorget = markNamedPart(makeMesh('diver_gorget_collar', gorgetGeo, matBrass));
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.045 * S), 0);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rBolt = 0.128 * S * buildWidth;
        const bolt = makeMesh(`gorget_bolt_${i + 1}`, new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.020 * S, 6), matIron);
        bolt.position.set(Math.sin(ang) * rBolt, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), Math.cos(ang) * rBolt);
        trunk.upperTorsoHost.add(bolt);
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, pupilShape: roleProfile.pupilShape,
            highlightStyle: roleProfile.highlightStyle, showLash: roleProfile.showLash, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blushGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        blushGeo.scale(1.4, 0.72, 0.35);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle === 'unhelmeted') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else {
        if (headgearStyle === 'visor_open') {
            const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
            hair.group.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(hair.group);
        }

        const helmCfg = {
            style: 'diving_helm',
            expand: 1.20,
            crownExpand: 1.22,
            sideExpand: 1.20,
            backExpand: 1.20,
            wallThick: 0.022 * S,
            faceOpenHalfWDeg: 50,
            faceTopElevDeg: 28,
            faceBotElevDeg: -26,
            rimBevel: 0.008 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('diver_helmet_shell', helmGeo, matBrass));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotLocal = [0, L.headH * 0.32, L.headRz * 1.18];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotLocal[0], L.headH * 0.46 + visorPivotLocal[1], visorPivotLocal[2]
        ], {
            role: 'helmet_visor', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', {
            rot: [headgearStyle === 'visor_open' ? -1.02 : 0, 0, 0]
        });

        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'eva_dome', pivotOrigin: visorPivotLocal
        });
        visorOffset.add(markNamedPart(makeMesh('diver_helmet_visor', visorGeo, matGlass, false)));
        visorGeo.dispose();

        const frontPortCenter = [0, -visorPivotLocal[1] + 0.004 * S, L.headRz * 1.24 - visorPivotLocal[2]];
        const rFrontPort = 0.132 * S;
        const portBezelGeo = new THREE.TorusGeometry(rFrontPort, 0.015 * S, 10, 20);
        const portBezel = makeMesh('visor_porthole_bezel', portBezelGeo, matIron);
        portBezel.position.set(frontPortCenter[0], frontPortCenter[1], frontPortCenter[2]);
        visorOffset.add(portBezel);
        portBezelGeo.dispose();

        const barHGeo = makeRoundedBox(rFrontPort * 1.92, 0.015 * S, 0.014 * S, 0.004 * S, 2, 2.2);
        const barH = makeMesh('visor_grille_h', barHGeo, matBrass);
        barH.position.set(frontPortCenter[0], frontPortCenter[1], frontPortCenter[2] + 0.014 * S);
        visorOffset.add(barH);
        barHGeo.dispose();

        const barVGeo = makeRoundedBox(0.015 * S, rFrontPort * 1.92, 0.014 * S, 0.004 * S, 2, 2.2);
        const barV = makeMesh('visor_grille_v', barVGeo, matBrass);
        barV.position.set(frontPortCenter[0], frontPortCenter[1], frontPortCenter[2] + 0.014 * S);
        visorOffset.add(barV);
        barVGeo.dispose();

        for (const sgn of [-1, 1]) {
            const sidePt = evalVinylHeadPoint(L.headH, sgn * 90, 2, 0.044 * S);
            const rSidePort = 0.056 * S;
            const sBezelGeo = new THREE.TorusGeometry(rSidePort, 0.011 * S, 8, 16);
            const sBezel = makeMesh(`side_porthole_${sgn > 0 ? 'l' : 'r'}`, sBezelGeo, matIron);
            sBezel.position.set(sidePt[0], L.headH * 0.46 + sidePt[1], sidePt[2]);
            sBezel.rotation.y = Math.PI * 0.5;
            trunk.headPivot.add(sBezel);
            sBezelGeo.dispose();

            const sGlassGeo = new THREE.CylinderGeometry(rSidePort * 0.88, rSidePort * 0.88, 0.010 * S, 14);
            const sGlass = makeMesh(`side_port_glass_${sgn > 0 ? 'l' : 'r'}`, sGlassGeo, matGlass, false);
            sGlass.position.set(sidePt[0], L.headH * 0.46 + sidePt[1], sidePt[2]);
            sGlass.rotation.z = Math.PI * 0.5;
            trunk.headPivot.add(sGlass);
            sGlassGeo.dispose();
        }

        const crownPt = evalVinylHeadPoint(L.headH, 180, 82, 0.045 * S);
        const crownValveGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.036 * S, 0.022 * S], [0.048 * S, 0.036 * S], [0.042 * S, 0.052 * S], [0, 0.056 * S]
        ], 14);
        const crownValve = markNamedPart(makeMesh('helm_crown_valve', crownValveGeo, matIron));
        crownValve.position.set(crownPt[0], L.headH * 0.46 + crownPt[1], crownPt[2]);
        trunk.headPivot.add(crownValve);
        crownValveGeo.dispose();

        const lampPt = evalVinylHeadPoint(L.headH, 34, 46, 0.046 * S);
        const lampHousingGeo = makeLatheProfile([
            [0, -0.026 * S], [0.028 * S, -0.026 * S], [0.036 * S, 0.012 * S], [0.040 * S, 0.026 * S], [0, 0.024 * S]
        ], 14);
        const lampHousing = markNamedPart(makeMesh('helm_headlamp_housing', lampHousingGeo, matIron));
        lampHousing.rotation.x = Math.PI * 0.5;
        lampHousing.position.set(lampPt[0], L.headH * 0.46 + lampPt[1], lampPt[2]);
        trunk.headPivot.add(lampHousing);
        lampHousingGeo.dispose();

        const lampLensGeo = new THREE.SphereGeometry(0.030 * S, 12, 8);
        lampLensGeo.scale(1, 1, 0.48);
        const lampLens = makeMesh('helm_headlamp_lens', lampLensGeo, matGlow, false);
        lampLens.position.set(lampPt[0], L.headH * 0.46 + lampPt[1], lampPt[2] + 0.024 * S);
        trunk.headPivot.add(lampLens);
        lampLensGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const elbowCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.65, yEndFrac: 0.96, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`elbow_guard_${side}`, elbowCuffGeo, matIron));
        elbowCuffGeo.dispose();

        const bracerGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.90, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.012 * S
        }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`diver_bracer_${side}`, bracerGeo, matBrass)));
        bracerGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.132 * S * (0.88 + pauldronsTier * 0.10);
            const pH = 0.142 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBrass));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeCurvedPatch(pW * 1.04, 0.032 * S, 0.016 * S, 2.6 / Math.max(0.05, pW), 0.8, { oval: 0.4 });
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matIron);
            trimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            trimMesh.position.set(sgn * (pW * 0.40), 0.008 * S, 0);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeRoundedBox(0.024 * S, 0.088 * S, 0.11 * S, 0.008 * S, 2, 2.4);
                const finMesh = makeMesh(`pauldron_crest_${side}`, finGeo, matBrass);
                finMesh.position.set(sgn * 0.014 * S, 0.056 * S, 0);
                finMesh.rotation.z = -sgn * 0.22;
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-24, 24], y: [-14, 14], z: [-14, 14] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeRoundedBox(0.086 * S, 0.082 * S, 0.044 * S, 0.018 * S, 2, 2.4);
        const kneeCap = makeMesh(`knee_cop_${side}`, kneeGeo, matBrass);
        kneeCap.position.set(0, -L.upperLegLen + 0.01 * S, 0.052 * S);
        leg.upperAttachFrame.add(kneeCap);
        kneeGeo.dispose();

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.72, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_greave_${side}`, greaveGeo, matIron));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const packBackZ = -(L.torsoD * 0.5 + 0.072 * S);
    const packCenterY = trunk.toUpperTorsoY(L.torsoH * 0.54);
    const tankProfile = [
        [0, -L.tankH * 0.5], [L.rTank * 0.82, -L.tankH * 0.48], [L.rTank, -L.tankH * 0.36],
        [L.rTank, L.tankH * 0.34], [L.rTank * 0.78, L.tankH * 0.46], [L.rTank * 0.34, L.tankH * 0.52], [0, L.tankH * 0.54]
    ];
    const tankOffsetsX = pauldronsTier === 1 ? [0] : [-0.072 * S, 0.072 * S];
    for (const [idx, tx] of tankOffsetsX.entries()) {
        const tGeo = bakeConvexEdgeHighlight(makeLatheProfile(tankProfile, 16), 0.10);
        const tMesh = markNamedPart(makeMesh(`air_tank_${idx + 1}`, tGeo, matBrass));
        tMesh.position.set(tx, packCenterY, packBackZ);
        trunk.upperTorsoHost.add(tMesh);
        tGeo.dispose();

        for (const bandY of [-0.075 * S, 0.075 * S]) {
            const bandGeo = new THREE.TorusGeometry(L.rTank * 1.04, 0.009 * S, 8, 16);
            const band = makeMesh(`tank_band_${idx + 1}_${bandY > 0 ? 'top' : 'bot'}`, bandGeo, matIron);
            band.rotation.x = Math.PI * 0.5;
            band.position.set(tx, packCenterY + bandY, packBackZ);
            trunk.upperTorsoHost.add(band);
            bandGeo.dispose();
        }

        const capWheelGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 12);
        const capWheel = makeMesh(`tank_valve_wheel_${idx + 1}`, capWheelGeo, matIron);
        capWheel.rotation.x = Math.PI * 0.5;
        capWheel.position.set(tx, packCenterY + L.tankH * 0.58, packBackZ);
        trunk.upperTorsoHost.add(capWheel);
        capWheelGeo.dispose();

        makeStrutBetween(`tank_mount_strut_${idx + 1}`, [tx, packCenterY, packBackZ + L.rTank * 0.4], [tx * 0.7, packCenterY, -L.torsoD * 0.38], 0.016 * S, matIron, {
            embed: 0.015 * S, parent: trunk.upperTorsoHost
        });

        const hosePts = [
            [tx, packCenterY + L.tankH * 0.50, packBackZ],
            [tx * 1.15, packCenterY + L.tankH * 0.64, packBackZ + 0.02 * S],
            [tx * 0.85, trunk.toUpperTorsoY(L.torsoH + 0.01 * S), -0.095 * S],
            [tx * 0.55, trunk.toUpperTorsoY(L.torsoH - 0.015 * S), -0.055 * S]
        ];
        const hoseGeo = makeTaperedTube(hosePts, 0.013 * S, 12, 8);
        trunk.upperTorsoHost.add(makeMesh(`air_hose_${idx + 1}`, hoseGeo, matLeather));
        hoseGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, packCenterY, packBackZ - (pauldronsTier === 1 ? L.rTank * 0.88 : 0.022 * S)], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const coreHousingGeo = makeRoundedBox(0.058 * S, 0.072 * S, 0.044 * S, 0.012 * S, 2, 2.3);
    corePivot.add(makeMesh('pressure_core_housing', coreHousingGeo, matIron));
    coreHousingGeo.dispose();
    const coreLensGeo = new THREE.SphereGeometry(0.022 * S, 12, 10);
    const coreLens = makeMesh('pressure_core_orb', coreLensGeo, matGlow, false);
    coreLens.position.set(0, 0, -0.016 * S);
    corePivot.add(coreLens);
    coreLensGeo.dispose();

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.98, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.18 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), packBackZ - L.rTank - 0.015 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.06 * S, -0.02 * S], [0, 0, 0.12], {
        accepts: ['weapon_melee']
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