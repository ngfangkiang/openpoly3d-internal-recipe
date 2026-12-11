// Asset: altimeter_sensor | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'altimeter_sensor',
    name: 'Barometric Altimeter Sensor',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'barometric_gauge', 'telemetry_sensor'],
    sceneTags: ['science', 'sensor', 'altimeter', 'barometer', 'aviation', 'telemetry', 'instrument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aero_slate', options: ['aero_slate', 'clinical_white', 'brass_expedition'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        housingDepth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hasPitotProbe: { type: 'boolean', group: 'structure', default: true },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aero Slate Altimeter',
            values: { colorway: 'aero_slate', accentColor: '', housingDepth: 0.28, hasPitotProbe: true, hasRollCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Lab Module',
            values: { colorway: 'clinical_white', accentColor: '', housingDepth: 0.22, hasPitotProbe: false, hasRollCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Expedition Brass Unit',
            values: { colorway: 'brass_expedition', accentColor: '', housingDepth: 0.36, hasPitotProbe: true, hasRollCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'aero_slate', accentColor: '#00E5FF', housingDepth: 0.30, hasPitotProbe: true, hasRollCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Frame Pitot Rig',
            values: { colorway: 'clinical_white', accentColor: '#FF9E2C', housingDepth: 0.26, hasPitotProbe: true, hasRollCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['barometer_weather_station', 'gyroscope_imu_module', 'anemometer_wind_sensor', 'lidar_telemetry_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aero_slate', 'clinical_white', 'brass_expedition'], 'aero_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const housingDepth = clamp(options.housingDepth, 0.22, 0.36, 0.28);
    const hasPitotProbe = options.hasPitotProbe !== undefined ? Boolean(options.hasPitotProbe) : true;
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, housingDepth, hasPitotProbe, hasRollCage, nightMode, scale: S });

    const PALETTES = {
        aero_slate: {
            housing: '#4A5568',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            darkMetal: '#2D3440',
            rubber: '#232830',
            glow: '#00E5FF',
            needle: '#FF5A36'
        },
        clinical_white: {
            housing: '#E6EDF5',
            metal: '#9FB0C2',
            brass: '#2F6FD6',
            darkMetal: '#394352',
            rubber: '#2A313C',
            glow: '#00E5FF',
            needle: '#E53E3E'
        },
        brass_expedition: {
            housing: '#3B5249',
            metal: '#C79B4B',
            brass: '#E2B866',
            darkMetal: '#2B2F2C',
            rubber: '#2A241E',
            glow: '#FF9E2C',
            needle: '#F6E05E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aero_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: 0.14 * S,
        plinthD: 0.54 * S,
        stemH: 0.15 * S,
        bodyW: 0.62 * S,
        bodyH: 0.62 * S,
        bodyD: housingDepth * S,
        rBezel: 0.255 * S,
        rDial: 0.215 * S,
        rKnob: 0.048 * S,
        rCore: 0.068 * S,
        rProbe: 0.022 * S,
        rRail: 0.018 * S,
        rPlug: 0.052 * S,
        bodyY: (0.14 + 0.15 + 0.31) * S
    });

    const matHousing = makeMat('mat_alt_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.36,
        metalness: 0.14,
        hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_alt_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_alt_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_alt_dark_metal', 'secondary_trim', {
        color: pal.darkMetal,
        roughness: 0.48,
        metalness: 0.38,
        microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_alt_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_alt_glass', 'glass_clear', {
        color: '#9EDBF7',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.30,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matNeedle = makeMat('mat_alt_needle', 'cloth_accent', {
        color: pal.needle,
        roughness: 0.34,
        metalness: 0.08,
        dayEmissive: pal.needle,
        dayEmissiveIntensity: 0.12,
        nightEmissive: pal.needle,
        nightEmissiveIntensity: 0.85
    });
    const matGlow = makeMat('mat_alt_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aero_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alt_housing) matByName.mat_alt_housing.color.set(p.housing);
        if (matByName.mat_alt_metal) matByName.mat_alt_metal.color.set(p.metal);
        if (matByName.mat_alt_brass) matByName.mat_alt_brass.color.set(p.brass);
        if (matByName.mat_alt_dark_metal) matByName.mat_alt_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_alt_rubber) matByName.mat_alt_rubber.color.set(p.rubber);
        if (matByName.mat_alt_needle) {
            matByName.mat_alt_needle.color.set(p.needle);
            setDayEmissive(matByName.mat_alt_needle, p.needle, 0.12);
            setNightEmissive(matByName.mat_alt_needle, p.needle, 0.85);
        }
        if (matByName.mat_alt_glow) {
            matByName.mat_alt_glow.color.set(g);
            setDayEmissive(matByName.mat_alt_glow, g, 0.32);
            setNightEmissive(matByName.mat_alt_glow, g, 1.45);
        }
    });

    // 1. Isolation Plinth & Telemetry Plaque
    const plinth = markNamedPart(makeMesh('altimeter_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matRubber));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthPlate = makeMesh('altimeter_plinth_top_plate', makeRoundedBox(L.plinthW * 0.88, 0.022 * S, L.plinthD * 0.86, 0.008 * S, 2, roleProfile.smoothness), matDarkMetal);
    plinthPlate.position.set(0, L.plinthH + 0.005 * S, 0);
    animGroup.add(plinthPlate);

    const footGeo = makeRoundedBox(0.105 * S, 0.026 * S, 0.105 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`altimeter_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('altimeter_telemetry_bezel', makeRoundedBox(0.36 * S, 0.095 * S, 0.042 * S, 0.012 * S, 2, 2.6), matDarkMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_alt_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('ALT-9000 BARO', 28, 56, 300);
        ctx2d.fillStyle = '#E6F1FF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('1013.25 hPa  |  4,250 FT', 28, 108, 456);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 4 ? glowHex : '#28364A';
            ctx2d.fillRect(352 + i * 22, 28, 15, 32);
        }
    }, {
        width: 512,
        height: 144,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('altimeter_telemetry_screen', plaqueHousing, matPlaqueDecal, [0.31 * S, 0.072 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 2. Pedestal Column & Twin Yoke Stanchions
    const centerStem = makeMesh('altimeter_center_stem', makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.088 * S, 0.032 * S],
        [0.068 * S, 0.045 * S],
        [0.068 * S, L.stemH + 0.02 * S],
        [0.086 * S, L.stemH + 0.04 * S],
        [0, L.stemH + 0.04 * S]
    ], 16), matMetal);
    centerStem.position.set(0, L.plinthH - 0.008 * S, 0);
    animGroup.add(centerStem);

    for (const sx of [-1, 1]) {
        const stanchion = makeMesh(`altimeter_yoke_stanchion_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.064 * S, L.stemH + 0.14 * S, 0.085 * S, 0.016 * S, 2, roleProfile.smoothness), matDarkMetal);
        stanchion.position.set(sx * (L.bodyW * 0.48), L.plinthH + (L.stemH + 0.10 * S) * 0.5, 0);
        animGroup.add(stanchion);

        const clampCap = makeMesh(`altimeter_yoke_clamp_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, 0.11 * S, 0.11 * S, 0.012 * S, 2, roleProfile.smoothness), matBrass);
        clampCap.position.set(sx * (L.bodyW * 0.50 + 0.018 * S), L.bodyY - L.bodyH * 0.24, 0);
        animGroup.add(clampCap);
    }

    // 3. Primary Altimeter Instrument Housing
    const bodyOuter = markNamedPart(makeMesh('altimeter_housing_body', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.072 * S, 3, 2.6), matHousing));
    bodyOuter.position.set(0, L.bodyY, 0);
    animGroup.add(bodyOuter);

    const frontFlange = makeMesh('altimeter_front_flange', makeRoundedBox(L.bodyW * 0.90, L.bodyH * 0.90, 0.036 * S, 0.048 * S, 2, 2.55), matDarkMetal);
    frontFlange.position.set(0, L.bodyY, L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(frontFlange);

    // 4 Corner Hex Bolts on Front Flange
    const boltGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.026 * S, 0.018 * S],
        [0.018 * S, 0.024 * S],
        [0, 0.024 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`altimeter_corner_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(sx * (L.bodyW * 0.36), L.bodyY + sy * (L.bodyH * 0.36), L.bodyD * 0.5 + 0.006 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Stepped Circular Bezel Ring & Recessed Dial Face
    const bezelGeo = makeLatheProfile([
        [0, 0],
        [L.rBezel, 0],
        [L.rBezel, 0.032 * S],
        [L.rBezel * 0.92, 0.048 * S],
        [L.rDial, 0.048 * S],
        [L.rDial, 0.016 * S],
        [0, 0.016 * S]
    ], 32);
    const bezelMesh = markNamedPart(makeMesh('altimeter_dial_bezel', bezelGeo, matMetal));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, L.bodyY, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(bezelMesh);

    const dialDiscGeo = makeLatheProfile([
        [0, 0],
        [L.rDial * 0.99, 0],
        [L.rDial * 0.99, 0.018 * S],
        [0, 0.018 * S]
    ], 32);
    const dialDisc = markNamedPart(makeMesh('altimeter_dial_disc', dialDiscGeo, matDarkMetal));
    dialDisc.rotation.x = Math.PI * 0.5;
    dialDisc.position.set(0, L.bodyY, L.bodyD * 0.5 + 0.008 * S);
    animGroup.add(dialDisc);

    const matDialDecal = makeCanvasDecal('mat_alt_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        ctx2d.fillStyle = '#0F141D';
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = '#3A4659';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax - 6, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let i = 0; i < 50; i++) {
            const ang = (i / 50) * Math.PI * 2 - Math.PI * 0.5;
            const isMajor = i % 5 === 0;
            const rIn = isMajor ? rMax * 0.78 : rMax * 0.87;
            const rOut = rMax * 0.95;
            ctx2d.strokeStyle = isMajor ? '#F0F6FC' : '#7A889E';
            ctx2d.lineWidth = isMajor ? 7 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
            ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        for (let d = 0; d < 10; d++) {
            const ang = (d / 10) * Math.PI * 2 - Math.PI * 0.5;
            const rNum = rMax * 0.64;
            ctx2d.fillText(String(d), cx + Math.cos(ang) * rNum, cy + Math.sin(ang) * rNum, 48);
        }

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('ALT', cx, cy - 64, 120);
        ctx2d.fillStyle = '#9FB0C2';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('x1000 FT', cx, cy + 72, 140);

        // Kollsman Pressure Window
        ctx2d.fillStyle = '#070B10';
        ctx2d.fillRect(cx + 46, cy - 22, 108, 44);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(cx + 46, cy - 22, 108, 44);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('1013', cx + 100, cy + 2, 94);
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });

    const dialDiam = L.rDial * 2 * 0.90;
    mountSurfaceDecal('altimeter_dial_face', dialDisc, matDialDecal, [dialDiam, dialDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Articulated Rotary Altimeter Needles
    const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.bodyY, L.bodyD * 0.5 + 0.036 * S], {
        role: 'gauge_needle',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-180, 180] },
        idleMotion: { spinRpm: 3, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const needleLong = makeMesh('altimeter_needle_100ft', makeRoundedBox(0.016 * S, L.rDial * 0.86, 0.008 * S, 0.003 * S, 2, 2.3), matNeedle);
    needleLong.position.set(0, L.rDial * 0.30, 0.004 * S);
    const needleShort = makeMesh('altimeter_needle_1000ft', makeRoundedBox(0.024 * S, L.rDial * 0.52, 0.008 * S, 0.004 * S, 2, 2.3), matMetal);
    needleShort.position.set(L.rDial * 0.14, L.rDial * 0.12, -0.004 * S);
    needleShort.rotation.z = -0.82;
    const needleHub = makeMesh('altimeter_needle_hub', makeLatheProfile([
        [0, 0],
        [0.028 * S, 0],
        [0.024 * S, 0.016 * S],
        [0, 0.018 * S]
    ], 16), matBrass);
    needleHub.rotation.x = Math.PI * 0.5;
    needleHub.position.set(0, 0, -0.004 * S);
    needlePivot.add(needleLong, needleShort, needleHub);

    // Domed Optical Glass Lens
    const glassDomeGeo = makeLatheProfile([
        [0, 0.012 * S],
        [L.rDial * 0.97, 0.012 * S],
        [L.rDial * 0.94, 0.026 * S],
        [L.rDial * 0.70, 0.044 * S],
        [L.rDial * 0.35, 0.052 * S],
        [0, 0.055 * S]
    ], 28);
    const glassDome = markNamedPart(makeMesh('altimeter_glass_lens', glassDomeGeo, matGlass, false));
    glassDome.rotation.x = Math.PI * 0.5;
    glassDome.position.set(0, L.bodyY, L.bodyD * 0.5 + 0.030 * S);
    animGroup.add(glassDome);

    // Kollsman Calibration Knob (Bottom-Left Front)
    const knobPivot = markNamedPart(mountPivotAtLocal('knob_pivot', animGroup, [-L.bodyW * 0.36, L.bodyY - L.bodyH * 0.36, L.bodyD * 0.5 + 0.022 * S], {
        role: 'calibration_knob',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-180, 180] }
    }));
    const knobGeo = makeLatheProfile([
        [0, 0],
        [L.rKnob * 0.78, 0],
        [L.rKnob * 0.78, 0.016 * S],
        [L.rKnob, 0.020 * S],
        [L.rKnob, 0.052 * S],
        [L.rKnob * 0.84, 0.060 * S],
        [0, 0.060 * S]
    ], 18);
    const knobMesh = makeMesh('altimeter_kollsman_knob', knobGeo, matDarkMetal);
    knobMesh.rotation.x = Math.PI * 0.5;
    const knobPip = makeMesh('altimeter_knob_index_pip', makeRoundedBox(0.010 * S, 0.026 * S, 0.010 * S, 0.003 * S, 2, 2.2), matGlow, false);
    knobPip.position.set(0, L.rKnob * 0.45, 0.059 * S);
    knobPivot.add(knobMesh, knobPip);

    // 4. Top Barometric Transducer Crown & Glowing Energy Core
    const crownBase = makeMesh('altimeter_top_crown_collar', makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.115 * S, 0.036 * S],
        [0.095 * S, 0.054 * S],
        [0, 0.054 * S]
    ], 20), matBrass);
    crownBase.position.set(0, L.bodyY + L.bodyH * 0.5 - 0.012 * S, 0);
    animGroup.add(crownBase);

    const coreY = L.bodyY + L.bodyH * 0.5 + 0.092 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.75 }
    }));
    const coreCrystal = makeMesh('altimeter_baro_core_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matGlow, false);
    corePivot.add(coreCrystal);

    const coreCageRing = makeMesh('altimeter_core_guard_ring', new THREE.TorusGeometry(L.rCore * 1.38, 0.012 * S, 8, 20), matMetal);
    coreCageRing.rotation.x = Math.PI * 0.5;
    coreCageRing.position.set(0, coreY, 0);
    animGroup.add(coreCageRing);

    for (const sx of [-1, 1]) {
        const ventCap = makeMesh(`altimeter_top_static_vent_${sx > 0 ? 'l' : 'r'}`, makeLatheProfile([
            [0, 0],
            [0.034 * S, 0],
            [0.034 * S, 0.022 * S],
            [0.024 * S, 0.032 * S],
            [0, 0.032 * S]
        ], 12), matMetal);
        ventCap.position.set(sx * (L.bodyW * 0.30), L.bodyY + L.bodyH * 0.5 - 0.008 * S, -0.02 * S);
        animGroup.add(ventCap);

        const corePost = makeStrutBetween(
            `altimeter_core_post_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.rCore * 1.36), L.bodyY + L.bodyH * 0.5 + 0.018 * S, 0],
            [sx * (L.rCore * 1.36), coreY, 0],
            0.011 * S,
            matBrass,
            { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
        );
        if (corePost) corePost.castShadow = true;
    }

    // 5. Rear Avionics Heatsink Bay, MIL-Spec Plug & Spec Plate (Back 3/4 Polish)
    const rearRecess = makeMesh('altimeter_rear_bay', makeRecessedPanel(L.bodyW * 0.72, L.bodyH * 0.64, 0.044 * S, 0.036 * S, 0.028 * S, 0.008 * S), matDarkMetal);
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.bodyY, -L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(rearRecess);

    for (let i = 0; i < 4; i++) {
        const finY = L.bodyY + (0.14 - i * 0.055) * S;
        const fin = makeMesh(`altimeter_rear_heatsink_fin_${i + 1}`, makeRoundedBox(L.bodyW * 0.56, 0.016 * S, 0.024 * S, 0.004 * S, 2, 2.3), matMetal);
        fin.position.set(0, finY, -L.bodyD * 0.5 - 0.006 * S);
        animGroup.add(fin);
    }

    const milPlug = markNamedPart(makeMesh('altimeter_rear_mil_connector', makeLatheProfile([
        [0, 0],
        [L.rPlug, 0],
        [L.rPlug, 0.024 * S],
        [L.rPlug * 0.82, 0.032 * S],
        [L.rPlug * 0.82, 0.068 * S],
        [L.rPlug * 0.64, 0.074 * S],
        [0, 0.074 * S]
    ], 16), matBrass));
    milPlug.rotation.x = -Math.PI * 0.5;
    milPlug.position.set(-L.bodyW * 0.16, L.bodyY - L.bodyH * 0.18, -L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(milPlug);

    const rearPlate = makeMesh('altimeter_rear_spec_plate', makeRoundedBox(0.18 * S, 0.11 * S, 0.018 * S, 0.005 * S, 2, 2.4), matMetal);
    rearPlate.position.set(L.bodyW * 0.15, L.bodyY - L.bodyH * 0.18, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(rearPlate);

    const matRearDecal = makeCanvasDecal('mat_alt_rear_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E27';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F0F6FC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('STATIC PORT', w * 0.5, 58, 220);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('CAL 2026-A', w * 0.5, 110, 220);
    }, { width: 256, height: 160, transparent: false });
    mountSurfaceDecal('altimeter_rear_spec_label', rearPlate, matRearDecal, [0.155 * S, 0.090 * S], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 6. Structure Knob A: Side-Mounted Pitot-Static Barometric Probe (Asymmetric Focal Accent)
    if (hasPitotProbe) {
        const manifoldX = L.bodyW * 0.5 + 0.045 * S;
        const manifoldY = L.bodyY + 0.04 * S;
        const manifold = markNamedPart(makeMesh('altimeter_pitot_manifold', makeRoundedBox(0.095 * S, 0.16 * S, 0.12 * S, 0.018 * S, 2, roleProfile.smoothness), matDarkMetal));
        manifold.position.set(manifoldX, manifoldY, 0);
        animGroup.add(manifold);

        const probeCollar = makeMesh('altimeter_pitot_collar', makeLatheProfile([
            [0, 0],
            [0.042 * S, 0],
            [0.042 * S, 0.032 * S],
            [0.032 * S, 0.044 * S],
            [0, 0.044 * S]
        ], 14), matBrass);
        probeCollar.rotation.x = Math.PI * 0.5;
        probeCollar.position.set(manifoldX + 0.010 * S, manifoldY + 0.025 * S, 0.048 * S);
        animGroup.add(probeCollar);

        const pitotTube = markNamedPart(makeMesh('altimeter_pitot_probe', makeLatheProfile([
            [0, 0],
            [L.rProbe * 1.15, 0],
            [L.rProbe * 1.15, 0.06 * S],
            [L.rProbe * 0.92, 0.08 * S],
            [L.rProbe * 0.85, 0.24 * S],
            [L.rProbe * 0.56, 0.30 * S],
            [L.rProbe * 0.36, 0.32 * S],
            [0, 0.32 * S]
        ], 16), matMetal));
        pitotTube.rotation.x = Math.PI * 0.5;
        pitotTube.position.set(manifoldX + 0.010 * S, manifoldY + 0.025 * S, 0.072 * S);
        animGroup.add(pitotTube);

        const conduitPts = [
            [manifoldX + 0.005 * S, manifoldY - 0.065 * S, -0.01 * S],
            [manifoldX + 0.055 * S, manifoldY - 0.18 * S, -0.02 * S],
            [manifoldX + 0.035 * S, L.plinthH + 0.09 * S, -0.01 * S],
            [L.plinthW * 0.34, L.plinthH + 0.01 * S, 0]
        ];
        const conduit = makeMesh('altimeter_pressure_conduit', makeTaperedTube(conduitPts, 0.016 * S, 14, 8, { capEnds: true }), matBrass);
        animGroup.add(conduit);

        addSocket('port_static', animGroup, [manifoldX + 0.010 * S, manifoldY + 0.025 * S, 0.392 * S], [0, 0, 0], {
            accepts: ['pipe_port']
        });
    }

    // 7. Structure Knob B: Protective Tubular Roll Cage
    if (hasRollCage) {
        for (const sx of [-1, 1]) {
            const railX = sx * (L.bodyW * 0.5 + 0.058 * S);
            const railPts = [
                [sx * (L.plinthW * 0.41), L.plinthH - 0.005 * S, -0.08 * S],
                [railX, L.bodyY - L.bodyH * 0.34, -0.07 * S],
                [railX, L.bodyY + L.bodyH * 0.36, -0.05 * S],
                [sx * (L.bodyW * 0.34), L.bodyY + L.bodyH * 0.5 + 0.075 * S, -0.03 * S],
                [sx * (L.bodyW * 0.16), L.bodyY + L.bodyH * 0.5 + 0.075 * S, -0.03 * S]
            ];
            const rail = makeMesh(`altimeter_guard_rail_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(railPts, L.rRail, 18, 8, { capEnds: true }), matMetal);
            animGroup.add(rail);

            makeStrutBetween(
                `altimeter_rail_brace_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.bodyW * 0.46), L.bodyY + L.bodyH * 0.24, -0.05 * S],
                [railX, L.bodyY + L.bodyH * 0.24, -0.06 * S],
                0.012 * S,
                matDarkMetal,
                { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
            );
        }

        makeStrutBetween(
            'altimeter_cage_top_crossbar',
            [-L.bodyW * 0.20, L.bodyY + L.bodyH * 0.5 + 0.075 * S, -0.03 * S],
            [L.bodyW * 0.20, L.bodyY + L.bodyH * 0.5 + 0.075 * S, -0.03 * S],
            L.rRail,
            matMetal,
            { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 8. Standard Showcase Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, coreY + L.rCore + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_altimeter_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}