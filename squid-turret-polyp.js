// Asset: squid_turret_polyp | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi bio-organic reef polyp base + 360° rotary squid mantle turret + recoil ink-siphon cannon
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot, core_pivot) | Socket: turret_muzzle

export const meta = {
    id: 'squid_turret_polyp',
    name: 'Squid Turret Polyp',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_aim', 'bioluminescent_night', 'vfx_muzzle'],
    sceneTags: ['turret', 'squid', 'polyp', 'tower_defense', 'underwater', 'coral', 'bio_organic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_coral', options: ['abyssal_coral', 'kelp_kraken', 'royal_nautilus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentacleCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasBiolumCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Coral Polyp', values: { colorway: 'abyssal_coral', accentColor: '', tentacleCount: 6, hasBiolumCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Reef Sprout', values: { colorway: 'kelp_kraken', accentColor: '', tentacleCount: 4, hasBiolumCrown: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Kraken Citadel', values: { colorway: 'royal_nautilus', accentColor: '', tentacleCount: 8, hasBiolumCrown: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Night Watch', values: { colorway: 'abyssal_coral', accentColor: '#00E5FF', tentacleCount: 6, hasBiolumCrown: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Armored Kelp Battery', values: { colorway: 'kelp_kraken', accentColor: '#FF3B6B', tentacleCount: 8, hasBiolumCrown: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['coral_mortar_anemone', 'barnacle_shield_wall', 'nautilus_sonar_beacon', 'kelp_snare_trap'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeImplicitBlob, buildStylizedEye, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_coral', 'kelp_kraken', 'royal_nautilus'], 'abyssal_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentacleCount = clampInt(options.tentacleCount, 4, 8, 6);
    const hasBiolumCrown = options.hasBiolumCrown !== undefined ? Boolean(options.hasBiolumCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tentacleCount, hasBiolumCrown, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_coral: {
            reef: '#5C6472', calyx: '#D8B99B', mantle: '#D94E67', tentacle: '#B83652',
            sucker: '#FFF1DC', brass: '#D4A24C', iron: '#38404B', iris: '#FF9E2C', glow: '#00E5FF'
        },
        kelp_kraken: {
            reef: '#53625C', calyx: '#C9C4A8', mantle: '#348C72', tentacle: '#246B58',
            sucker: '#F4EED7', brass: '#C99848', iron: '#323C3B', iris: '#FF3B6B', glow: '#6BFF95'
        },
        royal_nautilus: {
            reef: '#59556B', calyx: '#E0CBAE', mantle: '#6A4CA8', tentacle: '#4E3485',
            sucker: '#FFF4E4', brass: '#DEB054', iron: '#373548', iris: '#00E5FF', glow: '#FF4FD8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tentacleCount,
        hasBiolumCrown,
        rPlinth: 1.08 * S,
        plinthH: 0.36 * S,
        calyxBotY: 0.24 * S,
        calyxH: 0.66 * S,
        rCalyxBot: 0.56 * S,
        rCalyxTop: 0.44 * S,
        yawY: 0.94 * S,
        rSlew: 0.48 * S,
        rMantle: 0.50 * S,
        mantleH: 0.94 * S,
        mantleTopY: 0.98 * S,
        pitchLocalY: 0.36 * S,
        pitchLocalZ: 0.34 * S,
        barrelLen: 0.78 * S,
        rBarrel: 0.145 * S,
        recoilStroke: 0.16 * S,
        rEye: 0.115 * S,
        rGauge: 0.135 * S
    });

    const matReef = makeMat('mat_polyp_reef', 'stone_mineral', {
        color: pal.reef, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matCalyx = makeMat('mat_polyp_calyx', 'secondary_trim', {
        color: pal.calyx, roughness: 0.72, metalness: 0.04, microKind: 'horn_bone'
    });
    const matMantle = makeMat('mat_squid_mantle', 'organic_skin', {
        color: pal.mantle, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matTentacle = makeMat('mat_squid_tentacle', 'primary_surface', {
        color: pal.tentacle, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matSucker = makeMat('mat_sucker_cream', 'cloth_accent', {
        color: pal.sucker, roughness: 0.58, metalness: 0.02
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matIron = makeMat('mat_turret_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_biolum_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_polyp_reef) matByName.mat_polyp_reef.color.set(p.reef);
        if (matByName.mat_polyp_calyx) matByName.mat_polyp_calyx.color.set(p.calyx);
        if (matByName.mat_squid_mantle) matByName.mat_squid_mantle.color.set(p.mantle);
        if (matByName.mat_squid_tentacle) matByName.mat_squid_tentacle.color.set(p.tentacle);
        if (matByName.mat_sucker_cream) matByName.mat_sucker_cream.color.set(p.sucker);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_iron) matByName.mat_turret_iron.color.set(p.iron);
        if (matByName.mat_biolum_glow) {
            matByName.mat_biolum_glow.color.set(g);
            setDayEmissive(matByName.mat_biolum_glow, g, 0.32);
            setNightEmissive(matByName.mat_biolum_glow, g, 1.60);
        }
    });

    // ---- 1. BASE: POROUS CORAL REEF PLINTH & POLYP CALYX (Static animGroup, strictly below yawY - 0.08*S) ----
    const reefGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.16 * S, 0], rx: L.rPlinth * 0.96, ry: 0.24 * S, rz: L.rPlinth * 0.92 },
        { op: 'add', pos: [0.58 * S, 0.15 * S, 0.44 * S], rx: 0.44 * S, ry: 0.20 * S, rz: 0.40 * S },
        { op: 'add', pos: [-0.60 * S, 0.15 * S, 0.38 * S], rx: 0.42 * S, ry: 0.20 * S, rz: 0.42 * S },
        { op: 'add', pos: [0.52 * S, 0.16 * S, -0.50 * S], rx: 0.44 * S, ry: 0.22 * S, rz: 0.38 * S },
        { op: 'add', pos: [-0.54 * S, 0.15 * S, -0.46 * S], rx: 0.42 * S, ry: 0.20 * S, rz: 0.40 * S },
        { op: 'sub', pos: [0.64 * S, 0.28 * S, 0.22 * S], r: 0.18 * S },
        { op: 'sub', pos: [-0.58 * S, 0.28 * S, -0.18 * S], r: 0.17 * S }
    ], { resolution: lodSeg(18, 12), blend: 0.22, noiseAmp: 0.022, noiseFreq: 3.4, seed: 41 });
    reefGeo.computeBoundingBox();
    if (reefGeo.boundingBox) reefGeo.translate(0, -reefGeo.boundingBox.min.y, 0);
    const reefPlinth = markNamedPart(makeMesh('polyp_reef_plinth', reefGeo, matReef));
    animGroup.add(reefPlinth);

    const calyxPts = [
        [0, 0],
        [L.rCalyxBot * 1.08, 0],
        [L.rCalyxBot * 1.02, L.calyxH * 0.18],
        [L.rCalyxBot * 0.84, L.calyxH * 0.48],
        [L.rCalyxTop * 0.92, L.calyxH * 0.78],
        [L.rCalyxTop * 1.12, L.calyxH * 0.94],
        [L.rCalyxTop * 1.02, L.calyxH],
        [0, L.calyxH]
    ];
    const calyxMesh = markNamedPart(makeMesh('polyp_calyx_pedestal', makeLatheProfile(calyxPts, lodSeg(18, 12)), matCalyx));
    calyxMesh.position.set(0, L.calyxBotY, 0);
    animGroup.add(calyxMesh);

    const ribGeo = makeRoundedBox(0.11 * S, L.calyxH * 0.78, 0.14 * S, 0.03 * S, 2, 2.4, 0.82);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rib = makeMesh(`polyp_calyx_rib_${i + 1}`, ribGeo, matCalyx);
        rib.position.set(Math.sin(ang) * (L.rCalyxBot * 0.86), L.calyxBotY + L.calyxH * 0.44, Math.cos(ang) * (L.rCalyxBot * 0.86));
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const slewPts = [
        [0, 0], [L.rSlew, 0], [L.rSlew * 1.04, 0.035 * S], [L.rSlew * 0.96, 0.08 * S],
        [L.rSlew * 0.86, 0.11 * S], [0, 0.11 * S]
    ];
    const slewCollar = markNamedPart(makeMesh('polyp_slew_collar', makeLatheProfile(slewPts, lodSeg(20, 12)), matBrass));
    slewCollar.position.set(0, L.yawY - 0.08 * S, 0);
    animGroup.add(slewCollar);

    // Gripping Basal Polyp Tentacles (clamped inside reef plinth radius, zero overhang)
    const suckerGeo = new THREE.SphereGeometry(0.038 * S, 8, 6);
    suckerGeo.scale(1.0, 0.55, 1.0);
    for (let t = 0; t < tentacleCount; t++) {
        const ang = (t / tentacleCount) * Math.PI * 2 + 0.18;
        const jitter = (rand() - 0.5) * 0.14;
        const cA = Math.cos(ang + jitter);
        const sA = Math.sin(ang + jitter);
        const rStart = L.rCalyxTop * 0.82;
        const rMid = L.rPlinth * 0.62;
        const rTip = L.rPlinth * 0.82;
        const pts = [
            [sA * rStart, L.yawY - 0.18 * S, cA * rStart],
            [sA * rMid, L.calyxBotY + 0.36 * S, cA * rMid],
            [sA * (rMid + 0.16 * S), L.plinthH * 0.62, cA * (rMid + 0.16 * S)],
            [sA * rTip, L.plinthH * 0.38, cA * rTip],
            [sA * (rTip - 0.05 * S), L.plinthH * 0.54, cA * (rTip - 0.05 * S)]
        ];
        const tGeo = makeTaperedTube(pts, [0.095 * S, 0.082 * S, 0.068 * S, 0.048 * S, 0.030 * S], lodSeg(14, 10), lodSeg(8, 6));
        animGroup.add(makeMesh(`polyp_base_tentacle_${t + 1}`, tGeo, matTentacle));

        for (let k = 0; k < 2; k++) {
            const p = pts[k + 1];
            const sk = makeMesh(`polyp_sucker_${t + 1}_${k + 1}`, suckerGeo, matSucker);
            sk.position.set(p[0] * 1.06, p[1] - 0.045 * S, p[2] * 1.06);
            sk.rotation.y = ang;
            animGroup.add(sk);
        }
    }
    suckerGeo.dispose();

    // Hero Asymmetry 1 (Right-Front Base): Coral Barnacle Chimneys + Glowing Tide-Pool Pearl (strictly < yawY - 0.08*S)
    const chimneyPts = [[0, 0], [0.13 * S, 0], [0.10 * S, 0.18 * S], [0.12 * S, 0.24 * S], [0.07 * S, 0.24 * S], [0.06 * S, 0.16 * S], [0, 0.16 * S]];
    const barnacle1 = makeMesh('polyp_barnacle_chimney_1', makeLatheProfile(chimneyPts, 10), matCalyx);
    barnacle1.position.set(-0.56 * S, L.plinthH * 0.52, 0.44 * S);
    barnacle1.rotation.set(0.12, 0.3, 0.14);
    const barnacle2 = makeMesh('polyp_barnacle_chimney_2', makeLatheProfile(chimneyPts, 10), matCalyx);
    barnacle2.position.set(-0.72 * S, L.plinthH * 0.46, 0.24 * S);
    barnacle2.scale.setScalar(0.76);
    barnacle2.rotation.set(-0.08, 1.1, 0.22);
    const pearlOrb = makeMesh('polyp_tidepool_pearl', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlow, false);
    pearlOrb.position.set(-0.56 * S, L.plinthH * 0.52 + 0.21 * S, 0.44 * S);
    animGroup.add(barnacle1, barnacle2, pearlOrb);

    // Hero Asymmetry 2 (Left-Rear Base): Sunken Brass Pressure-Gauge Buttress + Circular Decal
    const gaugeBlock = markNamedPart(makeMesh('polyp_gauge_buttress', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.32 * S, 0.24 * S, 0.03 * S, 2, 2.5)), matIron));
    gaugeBlock.position.set(0.56 * S, L.plinthH * 0.58 + 0.14 * S, -0.44 * S);
    gaugeBlock.rotation.y = Math.PI * 0.78;
    animGroup.add(gaugeBlock);

    const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.84, 0.016 * S, 8, 16);
    const gaugeBezel = makeMesh('polyp_gauge_bezel', gaugeBezelGeo, matBrass);
    gaugeBezel.position.set(0.56 * S + Math.sin(Math.PI * 0.78) * 0.125 * S, L.plinthH * 0.58 + 0.15 * S, -0.44 * S + Math.cos(Math.PI * 0.78) * 0.125 * S);
    gaugeBezel.rotation.y = Math.PI * 0.78;
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matDial = makeCanvasDecal('mat_polyp_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#E6EEF5';
        ctx2d.lineWidth = 6;
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#E6EEF5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.74, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.30 });
    mountSurfaceDecal('polyp_pressure_dial', gaugeBlock, matDial, [L.rGauge * 1.48, L.rGauge * 1.48], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear Bio-Conduit Hose tucked safely below slew ring
    const conduitGeo = makeTaperedTube([
        [0.44 * S, L.plinthH * 0.58 + 0.16 * S, -0.36 * S],
        [0.24 * S, L.calyxBotY + 0.38 * S, -0.46 * S],
        [0, L.calyxBotY + 0.44 * S, -0.36 * S]
    ], [0.042 * S, 0.046 * S, 0.042 * S], 10, 8);
    animGroup.add(makeMesh('polyp_rear_conduit', conduitGeo, matIron));

    // ---- 2. ROTARY TURRET HEAD: SQUID MANTLE & EYES (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turntablePts = [
        [0, -0.02 * S], [L.rSlew * 0.96, -0.02 * S], [L.rSlew * 1.02, 0.03 * S],
        [L.rSlew * 0.94, 0.10 * S], [0, 0.10 * S]
    ];
    turretYaw.add(markNamedPart(makeMesh('squid_turntable_base', makeLatheProfile(turntablePts, lodSeg(20, 12)), matIron)));

    const rivetGeo = new THREE.SphereGeometry(0.028 * S, 7, 6);
    for (let r = 0; r < 6; r++) {
        const ang = (r / 6) * Math.PI * 2;
        const rv = makeMesh(`turntable_rivet_${r + 1}`, rivetGeo, matBrass);
        rv.position.set(Math.sin(ang) * (L.rSlew * 0.94), 0.065 * S, Math.cos(ang) * (L.rSlew * 0.94));
        turretYaw.add(rv);
    }
    rivetGeo.dispose();

    // Sculpted Bulbous Squid Mantle Dome (swept slightly back via offset group so yaw_pivot stays zeroed)
    const mantleHost = makeOffsetGroup(turretYaw, 'squid_mantle_offset', { rot: [-0.22, 0, 0], pos: [0, 0.08 * S, -0.04 * S] });
    const mantlePts = [
        [0, 0],
        [L.rMantle * 0.84, 0],
        [L.rMantle * 0.96, L.mantleH * 0.16],
        [L.rMantle * 1.06, L.mantleH * 0.42],
        [L.rMantle * 0.96, L.mantleH * 0.68],
        [L.rMantle * 0.66, L.mantleH * 0.88],
        [L.rMantle * 0.28, L.mantleH * 0.98],
        [0, L.mantleH]
    ];
    const mantleMesh = markNamedPart(makeMesh('squid_mantle_dome', makeLatheProfile(mantlePts, lodSeg(22, 14), [1.0, 1.0, 1.08]), matMantle));
    mantleHost.add(mantleMesh);

    // Flared Lateral Squid Fins (swept vinyl-chibi ear fins on upper mantle)
    const finPts = [
        [0, 0], [0.36 * S, 0.10 * S], [0.44 * S, 0.28 * S],
        [0.24 * S, 0.44 * S], [0, 0.34 * S]
    ];
    const finGeo = makeBeveledExtrude(finPts, 0.075 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.05 * S, bevelSegments: 2, smoothBevel: true });
    for (const sgn of [-1, 1]) {
        const fin = markNamedPart(makeMesh(`squid_lateral_fin_${sgn > 0 ? 'l' : 'r'}`, finGeo, matTentacle));
        fin.position.set(sgn * (L.rMantle * 0.66), L.mantleH * 0.56, -0.04 * S);
        fin.scale.x = sgn;
        fin.rotation.set(0.14, -sgn * 0.32, sgn * 0.18);
        mantleHost.add(fin);
    }
    finGeo.dispose();

    // Rear Ink-Sac Reservoir Pack & Twin Coiled Tubes (strong back_34 & top_down silhouette)
    const inkPack = markNamedPart(makeMesh('squid_rear_ink_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.28 * S, 0.06 * S, 2, 2.4)), matCalyx));
    inkPack.position.set(0, 0.44 * S, -0.44 * S);
    turretYaw.add(inkPack);

    const matCrest = makeCanvasDecal('mat_squid_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.iron, primaryColor: pal.brass, accentColor: glowHex });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('squid_rear_compass_crest', inkPack, matCrest, [0.24 * S, 0.24 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    for (const sgn of [-1, 1]) {
        const tubeGeo = makeTaperedTube([
            [sgn * 0.22 * S, 0.54 * S, -0.42 * S],
            [sgn * 0.36 * S, 0.44 * S, -0.26 * S],
            [sgn * 0.34 * S, 0.32 * S, -0.04 * S]
        ], [0.036 * S, 0.042 * S, 0.036 * S], 10, 7);
        turretYaw.add(makeMesh(`squid_ink_tube_${sgn > 0 ? 'l' : 'r'}`, tubeGeo, matIron));
    }

    // Expressive Cephalopod Eyes + Organic Brow Ridges
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeRes = buildStylizedEye(`squid_eye_${tag}`, {
            radius: L.rEye, irisColor: pal.iris, scleraColor: '#FFF8EC',
            pupilShape: 'horizontal', highlightStyle: 'anime_dual',
            showEyelid: true, eyelidColor: pal.tentacle, skinMat: matMantle
        });
        eyeRes.group.position.set(sgn * 0.34 * S, 0.54 * S, 0.34 * S);
        eyeRes.group.rotation.set(-0.08, sgn * 0.56, 0);
        turretYaw.add(eyeRes.group);

        const browGeo = makeTaperedTube([
            [sgn * 0.20 * S, 0.67 * S, 0.42 * S],
            [sgn * 0.35 * S, 0.70 * S, 0.36 * S],
            [sgn * 0.46 * S, 0.62 * S, 0.22 * S]
        ], [0.036 * S, 0.046 * S, 0.030 * S], 10, 7);
        turretYaw.add(makeMesh(`squid_brow_${tag}`, browGeo, matTentacle));
    }

    // Hero Asymmetry on Turret Head: Tactical Brass Target-Finder Monocle on Right Eye (-X)
    const monocleGeo = new THREE.TorusGeometry(L.rEye * 1.18, 0.022 * S, 8, 16);
    const monocleRing = markNamedPart(makeMesh('squid_target_monocle', monocleGeo, matBrass));
    monocleRing.position.set(-0.36 * S, 0.54 * S, 0.36 * S);
    monocleRing.rotation.set(-0.08, -0.56, 0);
    turretYaw.add(monocleRing);
    monocleGeo.dispose();

    const finderFin = makeMesh('squid_rangefinder_fin', makeRoundedBox(0.05 * S, 0.16 * S, 0.12 * S, 0.012 * S, 1, 2.5), matBrass);
    finderFin.position.set(-0.48 * S, 0.58 * S, 0.26 * S);
    finderFin.rotation.y = -0.56;
    turretYaw.add(finderFin);

    // Core Pivot (Energy Core standard node at mantle apex)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, L.mantleTopY, -0.18 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreSocket = makeMesh('squid_core_bezel', makeLatheProfile([[0, -0.05 * S], [0.11 * S, -0.05 * S], [0.12 * S, 0.02 * S], [0.08 * S, 0.04 * S], [0, 0.04 * S]], 12), matBrass);
    const coreCrystal = makeMesh('squid_biolum_core', new THREE.OctahedronGeometry(0.095 * S, 1), matGlow, false);
    coreCrystal.position.set(0, 0.075 * S, 0);
    corePivot.add(coreSocket, coreCrystal);

    // Optional Structure Knob: Bioluminescent Crown, Lure Antennae & Lateral Ink-Pressure Pods
    if (hasBiolumCrown) {
        const crestPts = [[0, 0], [0.24 * S, 0.06 * S], [0.34 * S, 0.22 * S], [0.16 * S, 0.34 * S], [0, 0.28 * S]];
        const crestGeo = makeBeveledExtrude(crestPts, 0.08 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2, smoothBevel: true });
        const crestMesh = markNamedPart(makeMesh('squid_dorsal_crest', crestGeo, matCalyx));
        crestMesh.position.set(0, L.mantleH * 0.64, -0.34 * S);
        crestMesh.rotation.y = Math.PI;
        mantleHost.add(crestMesh);
        crestGeo.dispose();

        const bulbGeo = new THREE.SphereGeometry(0.052 * S, 10, 8);
        for (const [li, lx, ly, lz, tipX, tipY, tipZ] of [
            [1, 0, L.mantleH * 0.88, 0.14 * S, 0, L.mantleH * 1.18, 0.42 * S],
            [2, 0.20 * S, L.mantleH * 0.82, 0.06 * S, 0.38 * S, L.mantleH * 1.08, 0.28 * S],
            [3, -0.20 * S, L.mantleH * 0.82, 0.06 * S, -0.38 * S, L.mantleH * 1.08, 0.28 * S]
        ]) {
            const stalkGeo = makeTaperedTube([
                [lx, ly, lz],
                [(lx + tipX) * 0.5, tipY + 0.06 * S, (lz + tipZ) * 0.5],
                [tipX, tipY, tipZ]
            ], [0.028 * S, 0.020 * S, 0.016 * S], 10, 6);
            mantleHost.add(makeMesh(`squid_lure_stalk_${li}`, stalkGeo, matTentacle));
            const bulb = makeMesh(`squid_lure_bulb_${li}`, bulbGeo, matGlow, false);
            bulb.position.set(tipX, tipY, tipZ);
            mantleHost.add(bulb);
        }
        bulbGeo.dispose();

        const podGeo = makeLatheProfile([[0, -0.14 * S], [0.095 * S, -0.10 * S], [0.115 * S, 0], [0.095 * S, 0.10 * S], [0, 0.14 * S]], 12);
        podGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const pod = makeMesh(`squid_pressure_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matCalyx);
            pod.position.set(sgn * 0.46 * S, 0.36 * S, -0.18 * S);
            turretYaw.add(pod);
        }
        podGeo.dispose();
    }

    // Twin Cheek Trunnion Mounts carrying barrel_pitch_pivot
    const trunnionGeo = makeRoundedBox(0.09 * S, 0.24 * S, 0.26 * S, 0.025 * S, 2, 2.5);
    const pinGeo = makeLatheProfile([[0, -0.05 * S], [0.052 * S, -0.05 * S], [0.052 * S, 0.05 * S], [0, 0.05 * S]], 10);
    pinGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, trunnionGeo, matCalyx);
        cheek.position.set(sgn * 0.22 * S, L.pitchLocalY, L.pitchLocalZ - 0.02 * S);
        const pin = makeMesh(`turret_trunnion_pin_${sgn > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
        pin.position.set(sgn * 0.26 * S, L.pitchLocalY, L.pitchLocalZ);
        turretYaw.add(cheek, pin);
    }
    trunnionGeo.dispose();
    pinGeo.dispose();

    // ---- 3. ARTICULATED SIPHON INK-CANNON (barrel_pitch_pivot -> recoil_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.pitchLocalY, L.pitchLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const breechHousing = markNamedPart(makeMesh('squid_siphon_breech', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.34 * S, 0.04 * S, 2, 2.4)), matIron));
    breechHousing.position.set(0, 0, 0.06 * S);
    barrelPitch.add(breechHousing);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Watertight Hollow-Bore Siphon Cannon Barrel (+Z)
    const barrelPts = [
        [0, 0.04 * S],
        [L.rBarrel * 1.12, 0.04 * S],
        [L.rBarrel * 1.02, L.barrelLen * 0.36],
        [L.rBarrel * 0.90, L.barrelLen * 0.72],
        [L.rBarrel * 1.18, L.barrelLen * 0.92],
        [L.rBarrel * 1.12, L.barrelLen],
        [L.rBarrel * 0.64, L.barrelLen],
        [L.rBarrel * 0.56, L.barrelLen * 0.45],
        [0, L.barrelLen * 0.45]
    ];
    const barrelGeo = makeLatheProfile(barrelPts, lodSeg(18, 12));
    barrelGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('squid_siphon_barrel', barrelGeo, matTentacle)));

    // 3 Brass Containment Rings + Glowing Bioluminescent Charge Ring
    const bandGeo = new THREE.TorusGeometry(L.rBarrel * 1.04, 0.022 * S, 8, 16);
    for (const [bi, bz, bScale] of [[1, L.barrelLen * 0.26, 1.04], [2, L.barrelLen * 0.54, 0.96], [3, L.barrelLen * 0.84, 1.06]]) {
        const band = makeMesh(`siphon_brass_ring_${bi}`, bandGeo, matBrass);
        band.position.set(0, 0, bz);
        band.scale.setScalar(bScale);
        recoilPivot.add(band);
    }
    bandGeo.dispose();

    const chargeRingGeo = new THREE.TorusGeometry(L.rBarrel * 0.96, 0.024 * S, 8, 16);
    const chargeRing = makeMesh('siphon_charge_ring', chargeRingGeo, matGlow, false);
    chargeRing.position.set(0, 0, L.barrelLen * 0.70);
    recoilPivot.add(chargeRing);
    chargeRingGeo.dispose();

    // 4 Diagonal Muzzle Stabilizer Tentacles hugging outer barrel
    for (let k = 0; k < 4; k++) {
        const ang = Math.PI * 0.25 + k * Math.PI * 0.5;
        const cA = Math.cos(ang);
        const sA = Math.sin(ang);
        const stabGeo = makeTaperedTube([
            [cA * (L.rBarrel * 0.92), sA * (L.rBarrel * 0.92), L.barrelLen * 0.20],
            [cA * (L.rBarrel * 1.24), sA * (L.rBarrel * 1.24), L.barrelLen * 0.56],
            [cA * (L.rBarrel * 1.32), sA * (L.rBarrel * 1.32), L.barrelLen * 0.94]
        ], [0.036 * S, 0.030 * S, 0.020 * S], 10, 6);
        recoilPivot.add(makeMesh(`siphon_stabilizer_tentacle_${k + 1}`, stabGeo, matMantle));
    }

    // ---- 4. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_exhaust', turretYaw, [0, 0.44 * S, -0.60 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([reefPlinth, calyxMesh, slewCollar], { name: 'col_polyp_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_squid_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}