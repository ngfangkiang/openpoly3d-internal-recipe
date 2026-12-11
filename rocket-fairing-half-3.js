// Asset: rocket_fairing_half | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Hollow ogive payload fairing half resting in an aerospace transport & indexing cradle.

export const meta = {
    id: 'rocket_fairing_half',
    name: 'Rocket Fairing Half',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'aerospace_cradle'],
    sceneTags: ['rocket', 'fairing', 'space', 'aerospace', 'payload', 'cradle', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'reentry_char', 'prototype_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fairingLength: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.2 },
        ribCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasRecoveryPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Flight Shell',
            values: { colorway: 'orbital_white', accentColor: '', fairingLength: 3.2, ribCount: 4, hasRecoveryPack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Prototype Shell',
            values: { colorway: 'prototype_steel', accentColor: '', fairingLength: 2.6, ribCount: 3, hasRecoveryPack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Extended Heavy-Lift Fairing',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', fairingLength: 3.8, ribCount: 6, hasRecoveryPack: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Recovery Bay Telemetry',
            values: { colorway: 'reentry_char', accentColor: '#00E5FF', fairingLength: 3.2, ribCount: 5, hasRecoveryPack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Reentry Shell',
            values: { colorway: 'reentry_char', accentColor: '#FF3B6B', fairingLength: 3.0, ribCount: 4, hasRecoveryPack: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rocket_booster_stage', 'payload_satellite_bus', 'launch_gantry_crane', 'orbital_recovery_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'reentry_char', 'prototype_steel'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fairingLength = clamp(options.fairingLength, 2.6, 3.8, 3.2);
    const ribCount = clampInt(options.ribCount, 3, 6, 4);
    const hasRecoveryPack = options.hasRecoveryPack !== undefined ? Boolean(options.hasRecoveryPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fairingLength, ribCount, hasRecoveryPack, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#EEF3F8',
            thermal: '#2B313B',
            acoustic: '#3A404B',
            cradle: '#3B4858',
            machined: '#C0CCD8',
            gear: '#D4A24C',
            rubber: '#23272F',
            parafoil: '#E86A2C',
            glow: '#00E5FF'
        },
        reentry_char: {
            hull: '#B8BFC8',
            thermal: '#20242B',
            acoustic: '#343942',
            cradle: '#454D58',
            machined: '#AEB8C4',
            gear: '#C8923E',
            rubber: '#1E2229',
            parafoil: '#D85838',
            glow: '#FF9E2C'
        },
        prototype_steel: {
            hull: '#9AA8B8',
            thermal: '#2E3540',
            acoustic: '#3C4452',
            cradle: '#2F465C',
            machined: '#D0DAE4',
            gear: '#D8B058',
            rubber: '#252A32',
            parafoil: '#E29A2E',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: fairingLength * S,
        halfLen: fairingLength * 0.5 * S,
        rOuter: 0.72 * S,
        wallT: 0.068 * S,
        rInner: (0.72 - 0.068) * S,
        baseH: 0.13 * S,
        cradleW: fairingLength * 0.68 * S,
        cradleD: 1.24 * S,
        axisY: (0.13 + 0.18 + 0.72) * S,
        rGear: 0.16 * S,
        rWinch: 0.13 * S,
        ribCount,
        hasRecoveryPack
    });

    const evalOgiveR = (t) => {
        const tc = Math.max(0, Math.min(1, t));
        if (tc <= 0.44) return L.rOuter;
        const u = (tc - 0.44) / 0.56;
        return L.rOuter * (0.15 + 0.85 * Math.pow(Math.max(0, 1 - Math.pow(u, 1.85)), 0.72));
    };

    const makeCShellProfile = (innerRatio, arcSegs = 12) => {
        const pts = [];
        for (let i = 0; i <= arcSegs; i++) {
            const a = (i / arcSegs) * Math.PI;
            pts.push([-Math.sin(a), Math.cos(a)]);
        }
        for (let i = arcSegs; i >= 0; i--) {
            const a = (i / arcSegs) * Math.PI;
            pts.push([-innerRatio * Math.sin(a), innerRatio * Math.cos(a)]);
        }
        return pts;
    };

    const matHull = makeMat('mat_fairing_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matThermal = makeMat('mat_fairing_thermal', 'secondary_trim', {
        color: pal.thermal, roughness: 0.62, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matAcoustic = makeMat('mat_fairing_acoustic', 'cloth_accent', {
        color: pal.acoustic, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCradle = makeMat('mat_cradle_steel', 'metal_hardware', {
        color: pal.cradle, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matMachined = makeMat('mat_fairing_machined', 'metal_hardware', {
        color: pal.machined, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_cradle_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_cradle_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matParafoil = makeMat('mat_parafoil_pack', 'cloth_accent', {
        color: pal.parafoil, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_fairing_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fairing_hull) matByName.mat_fairing_hull.color.set(p.hull);
        if (matByName.mat_fairing_thermal) matByName.mat_fairing_thermal.color.set(p.thermal);
        if (matByName.mat_fairing_acoustic) matByName.mat_fairing_acoustic.color.set(p.acoustic);
        if (matByName.mat_cradle_steel) matByName.mat_cradle_steel.color.set(p.cradle);
        if (matByName.mat_fairing_machined) matByName.mat_fairing_machined.color.set(p.machined);
        if (matByName.mat_cradle_gear) matByName.mat_cradle_gear.color.set(p.gear);
        if (matByName.mat_parafoil_pack) matByName.mat_parafoil_pack.color.set(p.parafoil);
        if (matByName.mat_fairing_beacon) {
            matByName.mat_fairing_beacon.color.set(g);
            setDayEmissive(matByName.mat_fairing_beacon, g, 0.28);
            setNightEmissive(matByName.mat_fairing_beacon, g, 1.6);
        }
    });

    // ---- 1. Primary Hollow Ogive Fairing Half-Shell ----
    const shellPts = [];
    const shellStations = [];
    const stationCount = 14;
    for (let i = 0; i <= stationCount; i++) {
        const t = i / stationCount;
        const x = -L.halfLen + t * L.len;
        const rOut = evalOgiveR(t);
        const innerRatio = Math.max(0.42, (rOut - L.wallT) / rOut);
        shellPts.push([x, L.axisY, 0]);
        shellStations.push({ t, profile: makeCShellProfile(innerRatio, 12), scaleX: rOut, scaleY: rOut });
    }
    const hullGeo = makeLoftSurface(shellPts, shellStations, {
        tubularSeg: 28, radialSeg: 26, closed: false, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
    });
    const fairingHull = markNamedPart(makeMesh('fairing_ogive_shell', hullGeo, matHull));
    animGroup.add(fairingHull);

    // Thermal Nosecone Tip Cap (blunt carbon-composite heat shield)
    const nosePts = [];
    const noseStations = [];
    for (let i = 0; i <= 5; i++) {
        const u = i / 5;
        const tGlobal = 0.87 + u * 0.13;
        const x = -L.halfLen + L.len * (0.87 + u * 0.155);
        const rBase = u < 0.82 ? evalOgiveR(Math.min(1, tGlobal)) + 0.011 * S : Math.max(0.035 * S, evalOgiveR(1) * (1 - (u - 0.82) * 3.8));
        nosePts.push([x, L.axisY, 0]);
        noseStations.push({ t: u, profile: makeCShellProfile(0.35, 10), scaleX: rBase, scaleY: rBase });
    }
    const noseCap = markNamedPart(makeMesh('fairing_thermal_nose_cap', makeLoftSurface(nosePts, noseStations, {
        tubularSeg: 10, radialSeg: 22, closed: false, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
    }), matThermal));
    animGroup.add(noseCap);

    // Aft Structural Separation Ring Collar
    const aftPts = [
        [-L.halfLen - 0.025 * S, L.axisY, 0],
        [-L.halfLen + 0.095 * S, L.axisY, 0]
    ];
    const aftRing = markNamedPart(makeMesh('fairing_aft_sep_ring', makeLoftSurface(aftPts, [
        { t: 0, profile: makeCShellProfile(0.86, 12), scaleX: L.rOuter + 0.018 * S, scaleY: L.rOuter + 0.018 * S },
        { t: 1, profile: makeCShellProfile(0.86, 12), scaleX: L.rOuter + 0.018 * S, scaleY: L.rOuter + 0.018 * S }
    ], { tubularSeg: 4, radialSeg: 26, closed: false, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }), matMachined));
    animGroup.add(aftRing);

    // Aft Circumferential Separation Clamp Lugs
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.055 * S, 0.065 * S, 0.010 * S, 1, 2.5));
    for (let k = 0; k < 5; k++) {
        const ang = 0.16 * Math.PI + (k / 4) * 0.68 * Math.PI;
        const lug = makeMesh(`fairing_aft_lug_${k + 1}`, lugGeo, matThermal);
        lug.position.set(-L.halfLen + 0.03 * S, L.axisY - Math.sin(ang) * (L.rOuter + 0.024 * S), Math.cos(ang) * (L.rOuter + 0.024 * S));
        lug.rotation.x = ang - Math.PI * 0.5;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // ---- 2. Interior Circumferential Ring Frames, Acoustic Blankets & Rim Latches ----
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.062 * S, 0.078 * S, 0.012 * S, 1, 2.5));
    const pinGeo = makeLatheProfile([[0, -0.03 * S], [0.022 * S, -0.03 * S], [0.022 * S, 0.035 * S], [0, 0.035 * S]], 10);

    for (let i = 0; i < L.ribCount; i++) {
        const tRib = 0.13 + (i / Math.max(1, L.ribCount - 1)) * 0.60;
        const xRib = -L.halfLen + tRib * L.len;
        const rOutAt = evalOgiveR(tRib);
        const rRib = rOutAt - L.wallT - 0.008 * S;
        const ribCurve = [];
        for (let j = 0; j <= 10; j++) {
            const a = 0.05 * Math.PI + (j / 10) * 0.90 * Math.PI;
            ribCurve.push([xRib, L.axisY - Math.sin(a) * rRib, Math.cos(a) * rRib]);
        }
        const ribMesh = makeMesh(`fairing_inner_rib_${i + 1}`, makeTaperedTube(ribCurve, 0.028 * S, 14, 6, {
            profile: 'rect', aspect: 1.35, normalHint: [1, 0, 0]
        }), matMachined);
        animGroup.add(ribMesh);

        // Split-Flange Pneumatic Separation Latches on both +Z and -Z top rims
        for (const sgn of [-1, 1]) {
            const zRim = sgn * (rOutAt - L.wallT * 0.48);
            const latch = makeMesh(`fairing_sep_latch_${i + 1}_${sgn > 0 ? 'f' : 'b'}`, latchGeo, matMachined);
            latch.position.set(xRib, L.axisY + 0.022 * S, zRim);
            animGroup.add(latch);

            const pin = makeMesh(`fairing_latch_pin_${i + 1}_${sgn > 0 ? 'f' : 'b'}`, pinGeo, matGear);
            pin.position.set(xRib, L.axisY + 0.048 * S, zRim);
            animGroup.add(pin);
        }
    }
    latchGeo.dispose();
    pinGeo.dispose();

    // Quilted Acoustic Absorption Blanket Liner (concave interior)
    const acPts = [];
    const acStations = [];
    for (let i = 0; i <= 6; i++) {
        const u = i / 6;
        const tG = 0.09 + u * 0.65;
        const x = -L.halfLen + tG * L.len;
        const rAc = evalOgiveR(tG) - L.wallT - 0.014 * S;
        acPts.push([x, L.axisY, 0]);
        acStations.push({ t: u, profile: makeCShellProfile(0.955, 10), scaleX: rAc, scaleY: rAc });
    }
    const acousticLiner = markNamedPart(makeMesh('fairing_acoustic_blanket', makeLoftSurface(acPts, acStations, {
        tubularSeg: 12, radialSeg: 22, closed: false, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
    }), matAcoustic));
    animGroup.add(acousticLiner);

    // Longitudinal Rubber Seal Gaskets along +Z and -Z Split Flanges
    for (const sgn of [-1, 1]) {
        const sealPts = [];
        for (let i = 0; i <= 10; i++) {
            const t = 0.02 + (i / 10) * 0.86;
            const x = -L.halfLen + t * L.len;
            const rEdge = evalOgiveR(t) - L.wallT * 0.5;
            sealPts.push([x, L.axisY + 0.008 * S, sgn * rEdge]);
        }
        const seal = makeMesh(`fairing_rim_seal_${sgn > 0 ? 'f' : 'b'}`, makeTaperedTube(sealPts, 0.018 * S, 16, 6, {
            profile: 'strap', aspect: 0.7, normalHint: [0, 1, 0]
        }), matRubber);
        animGroup.add(seal);
    }

    // ---- 3. Hull Side Stencil Panel + Mission Decal (512x256) ----
    const stencilPlate = markNamedPart(makeMesh('fairing_stencil_plate', makeRoundedBox(0.86 * S, 0.34 * S, 0.032 * S, 0.010 * S, 1, 2.5), matHull));
    const stAng = 0.24 * Math.PI;
    stencilPlate.position.set(-0.18 * L.len, L.axisY - Math.sin(stAng) * (L.rOuter + 0.004 * S), Math.cos(stAng) * (L.rOuter + 0.004 * S));
    stencilPlate.rotation.x = stAng;
    animGroup.add(stencilPlate);

    const matHullDecal = makeCanvasDecal('mat_fairing_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(16, 18, w - 32, 16);
        ctx2d.fillStyle = '#D95B26';
        ctx2d.fillRect(16, h - 38, w - 32, 18);
        ctx2d.fillStyle = '#1E2530';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('FAIRING HALF · L-01', 26, 118, w - 130);
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillStyle = '#4A5568';
        ctx2d.fillText('COMPOSITE SHELL // NO STEP', 26, 174, w - 130);
        // Mission Chevron Emblem
        ctx2d.strokeStyle = '#1E2530';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w - 86, 152);
        ctx2d.lineTo(w - 52, 72);
        ctx2d.lineTo(w - 18, 152);
        ctx2d.stroke();
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.05 });
    mountSurfaceDecal('fairing_side_stencil_decal', stencilPlate, matHullDecal, [0.78 * S, 0.28 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 4. Optional Parafoil Recovery Pack, Winch Rotor & RCS Thruster Pod ----
    if (L.hasRecoveryPack) {
        const xRec = 0.25 * L.len;
        const rRec = evalOgiveR(0.75) - L.wallT;
        const yRecFloor = L.axisY - rRec + 0.13 * S;

        const recBay = markNamedPart(makeMesh('fairing_recovery_bay', makeRecessedPanel(0.46 * S, 0.22 * S, 0.44 * S, 0.04 * S, 0.05 * S, 0.012 * S, { upAxis: '+y' }), matThermal));
        recBay.position.set(xRec, yRecFloor, 0);
        animGroup.add(recBay);

        const parafoilRoll = markNamedPart(makeMesh('fairing_parafoil_roll', makeRoundedBox(0.32 * S, 0.15 * S, 0.28 * S, 0.055 * S, 2, 2.3), matParafoil));
        parafoilRoll.position.set(xRec + 0.02 * S, yRecFloor + 0.12 * S, 0);
        animGroup.add(parafoilRoll);

        const strapGeo = makeRoundedBox(0.036 * S, 0.165 * S, 0.30 * S, 0.008 * S, 1, 2.5);
        for (const dx of [-0.08 * S, 0.08 * S]) {
            const st = makeMesh(`fairing_parafoil_strap_${dx > 0 ? 'f' : 'r'}`, strapGeo, matRubber);
            st.position.set(xRec + 0.02 * S + dx, yRecFloor + 0.12 * S, 0);
            animGroup.add(st);
        }
        strapGeo.dispose();

        // Motorized Parafoil Winch Reel (rotor_pivot)
        const winchPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [xRec - 0.34 * S, yRecFloor + 0.08 * S, 0], {
            role: 'winch_reel', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const drumGeo = makeLatheProfile([
            [0, -0.14 * S], [L.rWinch, -0.14 * S], [L.rWinch, -0.11 * S],
            [L.rWinch * 0.68, -0.10 * S], [L.rWinch * 0.68, 0.10 * S],
            [L.rWinch, 0.11 * S], [L.rWinch, 0.14 * S], [0, 0.14 * S]
        ], 14);
        drumGeo.rotateX(Math.PI * 0.5);
        winchPivot.add(markNamedPart(makeMesh('fairing_winch_drum', drumGeo, matGear)));
        drumGeo.dispose();

        // Winch Stanchion Bracket anchored to floor
        const wBracketGeo = makeRoundedBox(0.11 * S, 0.16 * S, 0.04 * S, 0.008 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const wb = makeMesh(`fairing_winch_bracket_${sz > 0 ? 'f' : 'b'}`, wBracketGeo, matMachined);
            wb.position.set(xRec - 0.34 * S, yRecFloor + 0.01 * S, sz * 0.16 * S);
            animGroup.add(wb);
        }
        wBracketGeo.dispose();

        // External Cold-Gas Nitrogen RCS Thruster Pod on +Z forward shoulder
        const rRcs = evalOgiveR(0.76);
        const rcsPod = markNamedPart(makeMesh('fairing_rcs_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.18 * S, 0.025 * S, 2, 2.4)), matThermal));
        rcsPod.position.set(0.26 * L.len, L.axisY - rRcs * 0.38, rRcs * 0.88);
        rcsPod.rotation.x = 0.36;
        animGroup.add(rcsPod);

        const nozzleGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.04 * S], [0.046 * S, 0.10 * S], [0.038 * S, 0.10 * S], [0, 0.04 * S]], 12);
        const nozzleFwd = makeMesh('fairing_rcs_nozzle_fwd', nozzleGeo, matMachined);
        nozzleFwd.position.set(0.26 * L.len + 0.06 * S, L.axisY - rRcs * 0.34, rRcs * 0.96);
        nozzleFwd.rotation.x = Math.PI * 0.5 + 0.25;
        const nozzleAft = makeMesh('fairing_rcs_nozzle_aft', nozzleGeo, matMachined);
        nozzleAft.position.set(0.26 * L.len - 0.06 * S, L.axisY - rRcs * 0.34, rRcs * 0.96);
        nozzleAft.rotation.x = Math.PI * 0.5 + 0.25;
        animGroup.add(nozzleFwd, nozzleAft);
        nozzleGeo.dispose();

        addSocket('thruster_fx', animGroup, [0.26 * L.len + 0.06 * S, L.axisY - rRcs * 0.37, rRcs * 1.06], [0.25, 0, 0], { accepts: ['vfx_thruster'] });
    }

    // ---- 5. Heavy-Duty Aerospace Transport & Indexing Cradle ----
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.baseH, 0.16 * S, 0.022 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`cradle_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matCradle));
        rail.position.set(-0.08 * L.len, L.baseH * 0.5, sz * (L.cradleD * 0.44));
        animGroup.add(rail);
    }
    railGeo.dispose();

    const crossXList = [-0.36 * L.len, -0.08 * L.len, 0.18 * L.len];
    const crossGeo = makeRoundedBox(0.14 * S, L.baseH * 0.84, L.cradleD * 0.84, 0.018 * S, 1, 2.5);
    for (const [idx, cx] of crossXList.entries()) {
        const beam = makeMesh(`cradle_crossbeam_${idx + 1}`, crossGeo, matCradle);
        beam.position.set(cx, L.baseH * 0.48, 0);
        animGroup.add(beam);
    }
    crossGeo.dispose();

    // 4 Corner Rubberized Leveling Jack Pads
    const padGeo = makeRoundedBox(0.22 * S, 0.05 * S, 0.22 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`cradle_jack_pad_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(-0.08 * L.len + sx * (L.cradleW * 0.44), 0.025 * S, sz * (L.cradleD * 0.44));
            animGroup.add(pad);
        }
    }
    padGeo.dispose();

    // Twin Curved V-Saddle Support Frames hugging exact fairing radius
    const cradlePositions = [
        { tag: 'aft', x: -0.32 * L.len, t: 0.18 },
        { tag: 'fwd', x: 0.16 * L.len, t: 0.66 }
    ];
    for (const cp of cradlePositions) {
        const rLocal = evalOgiveR(cp.t);
        const yBelly = L.axisY - rLocal;
        const stH = Math.max(0.22 * S, yBelly + 0.34 * S - L.baseH);

        for (const sz of [-1, 1]) {
            const zPost = sz * (L.cradleD * 0.44);
            const post = makeMesh(`cradle_stanchion_${cp.tag}_${sz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, stH, 0.14 * S, 0.02 * S, 1, 2.5)), matCradle);
            post.position.set(cp.x, L.baseH + stH * 0.5 - 0.02 * S, zPost);
            animGroup.add(post);

            // Diagonal Truss Brace from post top to center crossbeam
            makeStrutBetween(
                `cradle_brace_${cp.tag}_${sz > 0 ? 'f' : 'b'}`,
                [cp.x, L.baseH + 0.04 * S, sz * 0.10 * S],
                [cp.x, L.baseH + stH * 0.72, zPost],
                0.032 * S,
                matCradle,
                { embed: 0.02 * S, parent: animGroup }
            );
        }

        // Curved Neoprene Rubber Saddle Pad conforming to fairing belly
        const padArc = [];
        for (let j = 0; j <= 8; j++) {
            const a = 0.24 * Math.PI + (j / 8) * 0.52 * Math.PI;
            padArc.push([cp.x, L.axisY - Math.sin(a) * (rLocal + 0.022 * S), Math.cos(a) * (rLocal + 0.022 * S)]);
        }
        const saddlePad = markNamedPart(makeMesh(`cradle_saddle_pad_${cp.tag}`, makeTaperedTube(padArc, 0.065 * S, 12, 8, {
            profile: 'rect', aspect: 1.5, normalHint: [1, 0, 0]
        }), matRubber));
        animGroup.add(saddlePad);

        // Steel Cradle Yoke Arch beneath rubber pad
        const yokeArc = [];
        for (let j = 0; j <= 8; j++) {
            const a = 0.20 * Math.PI + (j / 8) * 0.60 * Math.PI;
            yokeArc.push([cp.x, L.axisY - Math.sin(a) * (rLocal + 0.085 * S), Math.cos(a) * (rLocal + 0.085 * S)]);
        }
        const yoke = makeMesh(`cradle_yoke_${cp.tag}`, makeTaperedTube(yokeArc, 0.052 * S, 12, 8, {
            profile: 'rect', aspect: 1.2, normalHint: [1, 0, 0]
        }), matCradle);
        animGroup.add(yoke);
    }

    // ---- 6. Mandatory Rotary Indexing Drive Gear (gear_pivot — always active) ----
    const gearX = 0.16 * L.len;
    const gearY = L.baseH + 0.30 * S;
    const gearZ = L.cradleD * 0.44 + 0.11 * S;
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [gearX, gearY, gearZ], {
        role: 'indexing_gear', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.065 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('cradle_indexing_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.055 * S], [0.062 * S, -0.055 * S], [0.062 * S, 0.055 * S], [0, 0.055 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('cradle_gear_hub', hubGeo, matMachined));
    hubGeo.dispose();

    // ---- 7. Telemetry Control Console, Pressure Gauge & Purge Flanges ----
    const consoleX = -0.32 * L.len;
    const consoleY = L.baseH + 0.28 * S;
    const consoleZ = L.cradleD * 0.44 + 0.12 * S;
    const telemetryBox = markNamedPart(makeMesh('cradle_telemetry_console', makeRecessedPanel(0.36 * S, 0.28 * S, 0.16 * S, 0.032 * S, 0.025 * S, 0.010 * S, { face: '+z' }), matThermal));
    telemetryBox.position.set(consoleX, consoleY, consoleZ);
    animGroup.add(telemetryBox);

    const matScreen = makeCanvasDecal('mat_fairing_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('N2 PURGE: NOMINAL', 28, 72, w - 56);
        ctx2d.fillStyle = '#E2EDF8';
        ctx2d.font = '26px monospace';
        ctx2d.fillText('LATCH BUS: LOCKED', 28, 122, w - 56);
        ctx2d.fillText('RCS PSI: 2840', 28, 166, w - 56);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(28, 192, w - 120, 26);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('cradle_telemetry_screen_decal', telemetryBox, matScreen, [0.28 * S, 0.19 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Circular Pressure Gauge Dial on -X aft crossbeam stanchion
    const dialGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.045 * S], [0, 0.045 * S]], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBody = makeMesh('cradle_pressure_dial', dialGeo, matMachined);
    dialBody.position.set(consoleX + 0.28 * S, consoleY + 0.02 * S, L.cradleD * 0.44 + 0.08 * S);
    animGroup.add(dialBody);
    dialGeo.dispose();

    const matDial = makeCanvasDecal('mat_fairing_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.0 });
    mountSurfaceDecal('cradle_pressure_dial_decal', dialBody, matDial, [0.145 * S, 0.145 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Twin Cryogenic / Nitrogen Purge Pipe Flanges (port_a, port_b)
    const flangeGeo = makeLatheProfile([[0.06 * S, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.088 * S, 0.032 * S], [0.088 * S, 0.14 * S], [0.06 * S, 0.14 * S]], 14);
    const portX = -0.08 * L.len - L.cradleW * 0.5;
    for (const sz of [-1, 1]) {
        const flange = makeMesh(`cradle_purge_flange_${sz > 0 ? 'a' : 'b'}`, flangeGeo, matMachined);
        flange.rotation.z = Math.PI * 0.5;
        flange.position.set(portX, L.baseH * 0.55, sz * (L.cradleD * 0.44));
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Twin Corner Warning Beacons (emissive_core)
    const bBaseGeo = makeLatheProfile([[0.055 * S, 0], [0.055 * S, 0.035 * S], [0.042 * S, 0.052 * S], [0, 0.052 * S]], 10);
    const bBulbGeo = new THREE.SphereGeometry(0.048 * S, 10, 8);
    for (const [idx, bx] of [-0.32 * L.len, 0.16 * L.len].entries()) {
        const zB = (idx === 0 ? 1 : -1) * (L.cradleD * 0.44);
        const yB = L.baseH + 0.52 * S;
        const bBase = makeMesh(`cradle_beacon_base_${idx + 1}`, bBaseGeo, matThermal);
        bBase.position.set(bx, yB, zB);
        const bBulb = makeMesh(`cradle_status_beacon_${idx + 1}`, bBulbGeo, matGlow, false);
        bBulb.position.set(bx, yB + 0.065 * S, zB);
        animGroup.add(bBase, bBulb);
    }
    bBaseGeo.dispose();
    bBulbGeo.dispose();

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [portX - 0.14 * S, L.baseH * 0.55, L.cradleD * 0.44], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [portX - 0.14 * S, L.baseH * 0.55, -L.cradleD * 0.44], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([fairingHull, noseCap, aftRing], { name: 'col_fairing_hull', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_fairing_cradle_bounds', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}