// Asset: thruster_exhaust_bell | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'thruster_exhaust_bell',
    name: 'Thruster Exhaust Bell',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['thruster', 'rocket', 'nozzle', 'exhaust', 'space', 'machinery', 'turbine', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'mars_ceramic', 'deep_void_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        vaneCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasGimbalFrame: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Titanium Bell',
            values: { colorway: 'orbital_titanium', accentColor: '', bellFlare: 1.0, vaneCount: 8, hasGimbalFrame: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Maneuvering Thruster',
            values: { colorway: 'mars_ceramic', accentColor: '', bellFlare: 0.85, vaneCount: 6, hasGimbalFrame: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Space Booster',
            values: { colorway: 'deep_void_gold', accentColor: '', bellFlare: 1.20, vaneCount: 12, hasGimbalFrame: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Afterburner Ignition Active',
            values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', bellFlare: 1.05, vaneCount: 10, hasGimbalFrame: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide-Bell Stripped Nozzle',
            values: { colorway: 'mars_ceramic', accentColor: '#FF9E2C', bellFlare: 1.15, vaneCount: 8, hasGimbalFrame: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_fuel_manifold', 'cryo_propellant_tank', 'launch_gantry_arm', 'plasma_reactor_core'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'mars_ceramic', 'deep_void_gold'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellFlare = clamp(options.bellFlare, 0.85, 1.20, 1.0);
    const vaneCount = clampInt(options.vaneCount, 6, 12, 8);
    const hasGimbalFrame = options.hasGimbalFrame !== undefined ? Boolean(options.hasGimbalFrame) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bellFlare, vaneCount, hasGimbalFrame, nightMode, scale: S });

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
        orbital_titanium: {
            bell: '#9AA8B8',
            housing: '#3B424D',
            rotor: '#CBD6E2',
            trim: '#D4A24C',
            base: '#252932',
            dark: '#22262E',
            glow: '#00E5FF'
        },
        mars_ceramic: {
            bell: '#C86D4A',
            housing: '#443D3B',
            rotor: '#D8CFC4',
            trim: '#D4A24C',
            base: '#2A2625',
            dark: '#241F1E',
            glow: '#FF9E2C'
        },
        deep_void_gold: {
            bell: '#505866',
            housing: '#2B303A',
            rotor: '#DFB15B',
            trim: '#B8C4D0',
            base: '#1E222A',
            dark: '#191C22',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bellFlare,
        baseW: 1.38 * S,
        baseH: 0.16 * S,
        baseD: 1.56 * S,
        axleY: 0.86 * S,
        rChamber: 0.36 * S,
        rThroat: 0.24 * S,
        rExit: 0.48 * S * bellFlare,
        rRotor: 0.21 * S,
        rGimbal: 0.43 * S,
        chamberRearZ: -0.68 * S,
        chamberFrontZ: -0.14 * S,
        throatZ: -0.02 * S,
        bellMidZ: 0.28 * S,
        bellExitZ: 0.78 * S,
        gimbalZ: -0.22 * S,
        coreZ: -0.08 * S,
        rotorZ: 0.06 * S
    });

    const matBase = makeMat('mat_thruster_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber',
        weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_thruster_housing', 'metal_hardware', {
        color: pal.housing,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matBell = makeMat('mat_thruster_bell', 'primary_surface', {
        color: pal.bell,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matRotor = makeMat('mat_thruster_rotor', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matTrim = makeMat('mat_thruster_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matDark = makeMat('mat_thruster_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.76,
        metalness: 0.08,
        microKind: 'carbon_weave'
    });
    const matGlow = makeMat('mat_thruster_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_thruster_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(22 + i * 38, h - 42, 22, 18);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV THRUST', w * 0.5, 62, w - 36);
        ctx2d.fillStyle = '#9AA8B8';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('CAUTION: EXHAUST', w * 0.5, 96, w - 36);
    }, { width: 256, height: 160, transparent: false, roughness: 0.45, metalness: 0.10 });

    const matGauge = makeCanvasDecal('mat_thruster_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const ang = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 6 ? '#FF3B6B' : '#9AA8B8';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.48);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_thruster_base) matByName.mat_thruster_base.color.set(p.base);
        if (matByName.mat_thruster_housing) matByName.mat_thruster_housing.color.set(p.housing);
        if (matByName.mat_thruster_bell) matByName.mat_thruster_bell.color.set(p.bell);
        if (matByName.mat_thruster_rotor) matByName.mat_thruster_rotor.color.set(p.rotor);
        if (matByName.mat_thruster_trim) matByName.mat_thruster_trim.color.set(p.trim);
        if (matByName.mat_thruster_dark) matByName.mat_thruster_dark.color.set(p.dark);
        if (matByName.mat_thruster_core) {
            matByName.mat_thruster_core.color.set(g);
            setDayEmissive(matByName.mat_thruster_core, g, 0.35);
            setNightEmissive(matByName.mat_thruster_core, g, 1.65);
        }
        if (matByName.mat_thruster_gauge) {
            setDayEmissive(matByName.mat_thruster_gauge, g, 0.25);
            setNightEmissive(matByName.mat_thruster_gauge, g, 1.25);
        }
    });

    // ---- 1. Test-Stand Plinth & Shock-Mount Cradle ----
    const basePlinth = markNamedPart(makeMesh(
        'thruster_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, -0.08 * S);
    animGroup.add(basePlinth);

    const upperDeck = makeMesh(
        'thruster_base_deck',
        makeRoundedBox(L.baseW - 0.14 * S, 0.05 * S, L.baseD - 0.16 * S, 0.014 * S, 1, 2.5),
        matHousing
    );
    upperDeck.position.set(0, L.baseH + 0.02 * S, -0.08 * S);
    animGroup.add(upperDeck);

    const boltGeo = makeRoundedBox(0.056 * S, 0.038 * S, 0.056 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`thruster_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.016 * S, -0.08 * S + sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const stanchionPts = [
        [-0.14 * S, 0],
        [0.14 * S, 0],
        [0.09 * S, L.axleY - L.baseH],
        [-0.09 * S, L.axleY - L.baseH]
    ];
    const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionPts, 0.11 * S, 0.016 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const stanchion = markNamedPart(makeMesh(`thruster_cradle_stanchion_${sgn > 0 ? 'l' : 'r'}`, stanchionGeo, matHousing));
        stanchion.position.set(sgn * (L.rGimbal + 0.08 * S), L.baseH + 0.02 * S, L.gimbalZ);
        animGroup.add(stanchion);

        const pad = makeMesh(
            `thruster_damper_pad_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.18 * S, 0.06 * S, 0.34 * S, 0.014 * S, 1, 2.4),
            matDark
        );
        pad.position.set(sgn * (L.rGimbal + 0.08 * S), L.baseH + 0.05 * S, L.gimbalZ);
        animGroup.add(pad);

        makeStrutBetween(
            `thruster_aft_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.rGimbal + 0.08 * S), L.baseH + 0.05 * S, L.chamberRearZ + 0.08 * S],
            [sgn * (L.rGimbal + 0.07 * S), L.axleY - 0.14 * S, L.gimbalZ - 0.04 * S],
            [0.032 * S, 0.026 * S],
            matHousing,
            { embed: 0.025 * S, parent: animGroup }
        );
    }
    stanchionGeo.dispose();

    // ---- 2. Combustion Chamber, Injector Dome & Rear Bulkhead ----
    const chamberPairs = [
        [0, -0.26 * S],
        [0.24 * S, -0.26 * S],
        [L.rChamber * 0.94, -0.20 * S],
        [L.rChamber, -0.10 * S],
        [L.rChamber, 0.24 * S],
        [L.rThroat + 0.05 * S, 0.36 * S],
        [0, 0.36 * S]
    ];
    const chamberGeo = bakeConvexEdgeHighlight(makeLatheProfile(chamberPairs, 24));
    chamberGeo.rotateX(Math.PI * 0.5);
    const chamberMesh = markNamedPart(makeMesh('thruster_combustion_chamber', chamberGeo, matHousing));
    chamberMesh.position.set(0, L.axleY, -0.44 * S);
    animGroup.add(chamberMesh);

    const domePairs = [
        [0, -0.22 * S],
        [0.14 * S, -0.21 * S],
        [0.24 * S, -0.15 * S],
        [0.29 * S, -0.05 * S],
        [0.30 * S, 0.04 * S],
        [0, 0.04 * S]
    ];
    const domeGeo = makeLatheProfile(domePairs, 20);
    domeGeo.rotateX(Math.PI * 0.5);
    const domeMesh = markNamedPart(makeMesh('thruster_injector_dome', domeGeo, matBell));
    domeMesh.position.set(0, L.axleY, L.chamberRearZ - 0.01 * S);
    animGroup.add(domeMesh);

    const rearFinGeo = makeRoundedBox(0.036 * S, 0.14 * S, 0.28 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const fin = makeMesh(`thruster_chamber_fin_${i + 1}`, rearFinGeo, matDark);
        fin.position.set(
            Math.cos(ang) * (L.rChamber + 0.02 * S),
            L.axleY + Math.sin(ang) * (L.rChamber + 0.02 * S),
            -0.44 * S
        );
        fin.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const gimbalCollarGeo = makeLatheProfile([
        [L.rChamber - 0.01 * S, -0.08 * S],
        [L.rGimbal + 0.02 * S, -0.08 * S],
        [L.rGimbal + 0.04 * S, -0.05 * S],
        [L.rGimbal + 0.04 * S, 0.05 * S],
        [L.rGimbal + 0.02 * S, 0.08 * S],
        [L.rChamber - 0.01 * S, 0.08 * S]
    ], 24);
    gimbalCollarGeo.rotateX(Math.PI * 0.5);
    const gimbalCollar = markNamedPart(makeMesh('thruster_gimbal_collar', bakeConvexEdgeHighlight(gimbalCollarGeo), matTrim));
    gimbalCollar.position.set(0, L.axleY, L.gimbalZ);
    animGroup.add(gimbalCollar);

    const stencilHousing = makeMesh(
        'thruster_stencil_plate_host',
        makeRoundedBox(0.28 * S, 0.04 * S, 0.20 * S, 0.008 * S, 1, 2.5),
        matHousing
    );
    stencilHousing.position.set(0, L.axleY + L.rChamber + 0.01 * S, -0.45 * S);
    animGroup.add(stencilHousing);
    mountSurfaceDecal('thruster_id_stencil', stencilHousing, matStencil, [0.24 * S, 0.15 * S], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // ---- 3. Thick-Walled Watertight Parabolic Exhaust Bell ----
    const bellLen = L.bellExitZ - L.throatZ;
    const bellPairs = [
        [0, -0.06 * S],
        [L.rThroat + 0.045 * S, -0.06 * S],
        [L.rThroat + 0.035 * S, 0.05 * S],
        [L.rThroat + (L.rExit - L.rThroat) * 0.34 + 0.03 * S, bellLen * 0.25],
        [L.rThroat + (L.rExit - L.rThroat) * 0.68 + 0.025 * S, bellLen * 0.55],
        [L.rThroat + (L.rExit - L.rThroat) * 0.90 + 0.022 * S, bellLen * 0.80],
        [L.rExit + 0.022 * S, bellLen - 0.02 * S],
        [L.rExit + 0.012 * S, bellLen],
        [L.rExit - 0.028 * S, bellLen],
        [L.rExit - 0.036 * S, bellLen - 0.025 * S],
        [L.rThroat + (L.rExit - L.rThroat) * 0.86 - 0.025 * S, bellLen * 0.80],
        [L.rThroat + (L.rExit - L.rThroat) * 0.62 - 0.025 * S, bellLen * 0.55],
        [L.rThroat + (L.rExit - L.rThroat) * 0.28 - 0.02 * S, bellLen * 0.25],
        [L.rThroat - 0.025 * S, 0.04 * S],
        [0, 0.02 * S]
    ];
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellPairs, 28));
    bellGeo.rotateX(Math.PI * 0.5);
    const bellMesh = markNamedPart(makeMesh('thruster_exhaust_bell', bellGeo, matBell));
    bellMesh.position.set(0, L.axleY, L.throatZ);
    animGroup.add(bellMesh);

    // Regenerative cooling manifold rings along exterior bell contour
    const ribStations = [
        { t: 0.22, r: L.rThroat + (L.rExit - L.rThroat) * 0.31 + 0.036 * S },
        { t: 0.54, r: L.rThroat + (L.rExit - L.rThroat) * 0.67 + 0.032 * S },
        { t: 0.82, r: L.rThroat + (L.rExit - L.rThroat) * 0.92 + 0.028 * S }
    ];
    for (let i = 0; i < ribStations.length; i++) {
        const st = ribStations[i];
        const ribGeo = new THREE.TorusGeometry(st.r, 0.020 * S, 8, 24);
        const rib = makeMesh(`thruster_cooling_ring_${i + 1}`, ribGeo, i === 1 ? matTrim : matHousing);
        rib.position.set(0, L.axleY, L.throatZ + bellLen * st.t);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // ---- 4. Core Pivot (Plasma Injector & Afterburner Igniter) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axleY, L.coreZ], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rRotor * 0.78, 0.024 * S, 8, 20);
    corePivot.add(markNamedPart(makeMesh('thruster_plasma_ring', coreRingGeo, matGlow, false)));
    coreRingGeo.dispose();

    const igniterGeo = makeLatheProfile([
        [0, -0.04 * S],
        [0.095 * S, -0.04 * S],
        [0.085 * S, 0.04 * S],
        [0.04 * S, 0.09 * S],
        [0, 0.10 * S]
    ], 14);
    igniterGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('thruster_plasma_igniter', igniterGeo, matGlow, false)));
    igniterGeo.dispose();

    // ---- 5. Rotor Pivot (Concentric Inner Turbine Impeller, aoAxis: 'radial_z') ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.05 * S],
        [0.075 * S, -0.05 * S],
        [0.068 * S, 0.04 * S],
        [0.025 * S, 0.13 * S],
        [0, 0.14 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('thruster_rotor_cone', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.028 * S, L.rRotor * 0.88, 0.075 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < vaneCount; i++) {
        const ang = (i / vaneCount) * Math.PI * 2;
        const blade = makeMesh(`thruster_turbine_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * L.rRotor * 0.54, Math.sin(ang) * L.rRotor * 0.54, 0);
        blade.rotation.z = ang - Math.PI * 0.5;
        blade.rotation.y = 0.38;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // ---- 6. Outer Vectoring Ring Pivot (Concentric Counter-Rotating Iris Collar) ----
    const rOuterCollar = L.rThroat + (L.rExit - L.rThroat) * 0.44 + 0.055 * S;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.axleY, L.bellMidZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerRingGeo = new THREE.TorusGeometry(rOuterCollar, 0.026 * S, 8, 24);
    ringOuterPivot.add(markNamedPart(makeMesh('thruster_vector_ring', outerRingGeo, matRotor)));
    outerRingGeo.dispose();

    const lugGeo = makeRoundedBox(0.05 * S, 0.045 * S, 0.08 * S, 0.009 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const lug = makeMesh(`thruster_ring_lug_${i + 1}`, lugGeo, matRotor);
        lug.position.set(Math.cos(ang) * (rOuterCollar + 0.024 * S), Math.sin(ang) * (rOuterCollar + 0.024 * S), 0);
        lug.rotation.z = ang - Math.PI * 0.5;
        ringOuterPivot.add(lug);
    }
    lugGeo.dispose();

    // ---- 7. Structural Vectoring Nozzle Petals (Driven by vaneCount) ----
    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.028 * S, 0.26 * S, 0.007 * S, 1, 2.5));
    const rPetalMid = L.rExit + 0.015 * S;
    for (let i = 0; i < vaneCount; i++) {
        const ang = (i / vaneCount) * Math.PI * 2;
        const petal = makeMesh(`thruster_nozzle_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matHousing : matDark);
        petal.position.set(
            Math.cos(ang) * rPetalMid,
            L.axleY + Math.sin(ang) * rPetalMid,
            L.bellExitZ - 0.14 * S
        );
        petal.rotation.z = ang - Math.PI * 0.5;
        petal.rotation.x = -0.18 * bellFlare;
        animGroup.add(petal);
    }
    petalGeo.dispose();

    // ---- 8. Propellant Flange Ports & Status Beacon ----
    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.036 * S],
        [0.095 * S, 0.036 * S],
        [0.095 * S, 0.15 * S],
        [0.065 * S, 0.15 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`thruster_propellant_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rChamber - 0.02 * S), L.axleY, -0.46 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const beaconBase = makeMesh(
        'thruster_beacon_base',
        makeLatheProfile([[0.062 * S, 0], [0.062 * S, 0.035 * S], [0.045 * S, 0.055 * S], [0, 0.055 * S]], 10),
        matHousing
    );
    beaconBase.position.set(0.24 * S, L.axleY + L.rGimbal + 0.01 * S, L.gimbalZ);
    const beaconLens = makeMesh('thruster_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconLens.position.set(0.24 * S, L.axleY + L.rGimbal + 0.075 * S, L.gimbalZ);
    animGroup.add(beaconBase, beaconLens);

    // ---- 9. Optional Gimbal Actuators, Cryo Turbopump & Telemetry Gauge (hasGimbalFrame) ----
    if (hasGimbalFrame) {
        for (const sgn of [-1, 1]) {
            buildTelescopingPiston(
                `thruster_gimbal_piston_${sgn > 0 ? 'l' : 'r'}`,
                animGroup,
                [sgn * (L.rGimbal + 0.08 * S), L.baseH + 0.16 * S, L.gimbalZ + 0.12 * S],
                animGroup,
                [sgn * (L.rExit * 0.72), L.axleY + 0.10 * S, L.bellMidZ + 0.14 * S],
                [0.036 * S, 0.020 * S],
                { cylinder: matHousing, rod: matRotor },
                { embed: 0.022 * S }
            );
        }

        // Asymmetric -X side cryogenic turbopump & curved feed conduit
        const pumpGeo = makeLatheProfile([
            [0, -0.14 * S],
            [0.11 * S, -0.14 * S],
            [0.14 * S, -0.06 * S],
            [0.14 * S, 0.06 * S],
            [0.10 * S, 0.14 * S],
            [0, 0.14 * S]
        ], 14);
        pumpGeo.rotateX(Math.PI * 0.5);
        const turboPump = markNamedPart(makeMesh('thruster_cryo_turbopump', pumpGeo, matBell));
        turboPump.position.set(-L.rChamber - 0.16 * S, L.axleY - 0.18 * S, -0.44 * S);
        animGroup.add(turboPump);

        const feedPipeGeo = makeTaperedTube([
            [-L.rChamber - 0.16 * S, L.axleY - 0.12 * S, -0.52 * S],
            [-L.rChamber - 0.18 * S, L.axleY - 0.02 * S, -0.66 * S],
            [-0.18 * S, L.axleY + 0.08 * S, L.chamberRearZ - 0.12 * S],
            [-0.08 * S, L.axleY + 0.04 * S, L.chamberRearZ - 0.04 * S]
        ], [0.042 * S, 0.038 * S, 0.036 * S, 0.038 * S], 14, 10);
        animGroup.add(makeMesh('thruster_feed_conduit', feedPipeGeo, matTrim));

        // Asymmetric +X side telemetry console & circular pressure gauge
        const gaugePod = markNamedPart(makeMesh(
            'thruster_telemetry_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.28 * S, 0.26 * S, 0.020 * S, 1, 2.5)),
            matHousing
        ));
        gaugePod.position.set(L.rGimbal + 0.14 * S, L.axleY - 0.24 * S, L.gimbalZ - 0.20 * S);
        animGroup.add(gaugePod);

        const dialCapGeo = makeLatheProfile([
            [0, 0],
            [0.105 * S, 0],
            [0.105 * S, 0.025 * S],
            [0.095 * S, 0.032 * S],
            [0, 0.032 * S]
        ], 16);
        dialCapGeo.rotateZ(-Math.PI * 0.5);
        const dialCap = makeMesh('thruster_gauge_housing', dialCapGeo, matTrim);
        dialCap.position.set(L.rGimbal + 0.22 * S, L.axleY - 0.22 * S, L.gimbalZ - 0.20 * S);
        animGroup.add(dialCap);

        mountSurfaceDecal('thruster_pressure_gauge', dialCap, matGauge, [0.165 * S, 0.165 * S], {
            face: '+x',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.rChamber + 0.13 * S), L.axleY, -0.46 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rChamber + 0.13 * S, L.axleY, -0.46 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.axleY, L.bellExitZ], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(basePlinth, { name: 'col_thruster_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([chamberMesh, bellMesh], { name: 'col_thruster_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'mechanism' });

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