// Asset: laboratory_spin_centrifuge | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Benchtop clinical spin centrifuge with recessed rotor well, spinning angled vial carousel,
// articulated viewing lid, front OLED telemetry console, and optional side sample rack.

export const meta = {
    id: 'laboratory_spin_centrifuge',
    name: 'Laboratory Spin Centrifuge',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'benchtop_instrument', 'rotary_centrifuge', 'openable_lid'],
    sceneTags: ['science', 'laboratory', 'centrifuge', 'clinical', 'medical', 'biotech', 'instrument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'cobalt_bio', 'graphite_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeCount: { type: 'select', group: 'structure', default: '8', options: ['6', '8', '12'] },
        hasSampleRack: { type: 'boolean', group: 'structure', default: true },
        lidOpen: { type: 'number', group: 'state', default: 0.32, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical White 8-Tube',
            values: { colorway: 'clinical_white', accentColor: '', tubeCount: '8', hasSampleRack: true, lidOpen: 0.32, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 6-Tube Closed',
            values: { colorway: 'cobalt_bio', accentColor: '', tubeCount: '6', hasSampleRack: false, lidOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'High-Capacity 12-Tube Pro',
            values: { colorway: 'graphite_pro', accentColor: '', tubeCount: '12', hasSampleRack: true, lidOpen: 0.55, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'cobalt_bio', accentColor: '#00E5FF', tubeCount: '8', hasSampleRack: false, lidOpen: 0.28, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Service Inspection',
            values: { colorway: 'graphite_pro', accentColor: '#FF9E2C', tubeCount: '12', hasSampleRack: false, lidOpen: 0.85, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['laboratory_optical_microscope', 'laboratory_pcr_thermocycler', 'laboratory_reagent_rack', 'laboratory_analytical_balance'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'cobalt_bio', 'graphite_pro'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeCountStr = pick(String(options.tubeCount ?? '8'), ['6', '8', '12'], '8');
    const tubeCount = Number(tubeCountStr);
    const hasSampleRack = options.hasSampleRack !== undefined ? Boolean(options.hasSampleRack) : true;
    const lidOpen = clamp(options.lidOpen, 0.0, 1.0, 0.32);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeCount: tubeCountStr, hasSampleRack, lidOpen, nightMode, scale: S });

    const PALETTES = {
        clinical_white: {
            enamel: '#EFF4F8',
            trim: '#2D3746',
            steel: '#C4D0DC',
            rotor: '#3A7CA5',
            rubber: '#262C34',
            cap: '#E05A47',
            glow: '#00E5FF'
        },
        cobalt_bio: {
            enamel: '#DCE8F5',
            trim: '#1E2D45',
            steel: '#B8C8D8',
            rotor: '#2F6FD6',
            rubber: '#1F2630',
            cap: '#3B8C5A',
            glow: '#00E5FF'
        },
        graphite_pro: {
            enamel: '#505A68',
            trim: '#232830',
            steel: '#C8D2DC',
            rotor: '#D4A24C',
            rubber: '#1D2128',
            cap: '#FF8A4C',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.90 * S,
        plinthH: 0.085 * S,
        plinthD: 0.96 * S,
        footH: 0.042 * S,
        rFoot: 0.068 * S,
        bodyW: 0.84 * S,
        bodyH: 0.44 * S,
        bodyD: 0.86 * S,
        bodyY: 0.115 * S,
        deckTopY: 0.555 * S,
        rotorZ: -0.04 * S,
        wellSize: 0.56 * S,
        wellDepth: 0.15 * S,
        rWellInner: 0.235 * S,
        rRotor: 0.185 * S,
        rotorH: 0.105 * S,
        rTube: 0.022 * S,
        tubeLen: 0.115 * S,
        lidW: 0.64 * S,
        lidD: 0.62 * S,
        lidH: 0.095 * S,
        lidHingeZ: -0.35 * S,
        rWindow: 0.175 * S,
        consoleW: 0.68 * S,
        consoleH: 0.22 * S,
        consoleD: 0.18 * S,
        consoleY: 0.255 * S,
        consoleZ: 0.455 * S,
        rDial: 0.038 * S,
        rackW: 0.18 * S,
        rackH: 0.11 * S,
        rackD: 0.34 * S
    });

    const matEnamel = makeMat('mat_centrifuge_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
    });
    const matTrim = makeMat('mat_centrifuge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.14, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_centrifuge_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_centrifuge_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_centrifuge_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCap = makeMat('mat_centrifuge_cap', 'cloth_accent', {
        color: pal.cap, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_centrifuge_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.08, metalness: 0.08,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_centrifuge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_centrifuge_enamel) matByName.mat_centrifuge_enamel.color.set(p.enamel);
        if (matByName.mat_centrifuge_trim) matByName.mat_centrifuge_trim.color.set(p.trim);
        if (matByName.mat_centrifuge_steel) matByName.mat_centrifuge_steel.color.set(p.steel);
        if (matByName.mat_centrifuge_rotor) matByName.mat_centrifuge_rotor.color.set(p.rotor);
        if (matByName.mat_centrifuge_rubber) matByName.mat_centrifuge_rubber.color.set(p.rubber);
        if (matByName.mat_centrifuge_cap) matByName.mat_centrifuge_cap.color.set(p.cap);
        if (matByName.mat_centrifuge_glow) {
            matByName.mat_centrifuge_glow.color.set(g);
            setDayEmissive(matByName.mat_centrifuge_glow, g, 0.40);
            setNightEmissive(matByName.mat_centrifuge_glow, g, 1.55);
        }
    });

    // ---- 1. Anti-Vibration Plinth & 4 Suction Feet ----
    const plinth = markNamedPart(makeMesh(
        'centrifuge_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
        matRubber
    ));
    plinth.position.set(0, L.footH + L.plinthH * 0.5 - 0.012 * S, 0);
    animGroup.add(plinth);

    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot * 0.96, L.footH * 0.30],
        [L.rFoot * 0.72, L.footH * 0.68],
        [L.rFoot * 0.80, L.footH],
        [0, L.footH]
    ], lodSeg(16, 10));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`centrifuge_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.plinthW * 0.39), 0, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // ---- 2. Main Enamel Housing & Recessed Top Rotor Chamber ----
    const chassis = markNamedPart(makeMesh(
        'centrifuge_chassis',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.062 * S, 3, 2.55, 0.94),
        matEnamel
    ));
    chassis.position.set(0, L.bodyY + L.bodyH * 0.5, -0.02 * S);
    animGroup.add(chassis);

    const sideBelt = makeMesh(
        'centrifuge_waist_band',
        makeRoundedBox(L.bodyW * 1.008, 0.044 * S, L.bodyD * 1.008, 0.014 * S, 2, 2.55),
        matTrim
    );
    sideBelt.position.set(0, L.bodyY + 0.042 * S, -0.02 * S);
    animGroup.add(sideBelt);

    const chamberWell = markNamedPart(makeMesh(
        'centrifuge_rotor_chamber',
        makeRecessedPanel(L.wellSize, L.wellDepth + 0.024 * S, L.wellSize, 0.048 * S, L.wellDepth, 0.012 * S, { upAxis: '+y' }),
        matSteel
    ));
    chamberWell.position.set(0, L.deckTopY - (L.wellDepth + 0.024 * S) * 0.5 + 0.010 * S, L.rotorZ);
    animGroup.add(chamberWell);

    const gasketRing = makeMesh(
        'centrifuge_lid_gasket',
        new THREE.TorusGeometry(L.rWellInner + 0.022 * S, 0.014 * S, lodSeg(10, 6), lodSeg(28, 16)),
        matRubber
    );
    gasketRing.rotation.x = Math.PI * 0.5;
    gasketRing.position.set(0, L.deckTopY + 0.012 * S, L.rotorZ);
    animGroup.add(gasketRing);

    const latchStrike = makeMesh(
        'centrifuge_front_strike_plate',
        makeRoundedBox(0.11 * S, 0.022 * S, 0.042 * S, 0.006 * S, 2, 2.5),
        matSteel
    );
    latchStrike.position.set(0, L.deckTopY + 0.008 * S, L.rotorZ + L.wellSize * 0.5 + 0.028 * S);
    animGroup.add(latchStrike);

    const statusBar = makeMesh(
        'centrifuge_deck_status_bar',
        makeRoundedBox(0.28 * S, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.4),
        matGlow,
        false
    );
    statusBar.position.set(0, L.deckTopY - 0.012 * S, L.bodyD * 0.5 - 0.024 * S);
    animGroup.add(statusBar);

    // ---- 3. Spinning Rotor Assembly (rotor_pivot + core_pivot) ----
    const chamberFloorY = L.deckTopY - L.wellDepth + 0.012 * S;
    const spindle = makeMesh(
        'centrifuge_drive_spindle',
        makeLatheProfile([
            [0, 0],
            [0.052 * S, 0],
            [0.044 * S, 0.020 * S],
            [0.028 * S, 0.024 * S],
            [0.028 * S, 0.068 * S],
            [0, 0.068 * S]
        ], lodSeg(16, 10)),
        matSteel
    );
    spindle.position.set(0, chamberFloorY - 0.008 * S, L.rotorZ);
    animGroup.add(spindle);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, chamberFloorY + 0.028 * S, L.rotorZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorBody = markNamedPart(makeMesh(
        'centrifuge_rotor_head',
        makeLatheProfile([
            [0, 0],
            [L.rRotor * 0.62, 0],
            [L.rRotor * 0.96, L.rotorH * 0.24],
            [L.rRotor, L.rotorH * 0.62],
            [L.rRotor * 0.86, L.rotorH * 0.92],
            [L.rRotor * 0.44, L.rotorH],
            [0, L.rotorH]
        ], lodSeg(24, 14)),
        matRotor
    ));
    rotorPivot.add(rotorBody);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, L.rotorH - 0.004 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const lockNut = makeMesh(
        'centrifuge_rotor_lock_nut',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.052 * S, 0],
            [0.056 * S, 0.018 * S],
            [0.042 * S, 0.036 * S],
            [0.034 * S, 0.044 * S],
            [0, 0.044 * S]
        ], lodSeg(12, 8))),
        matSteel
    );
    corePivot.add(lockNut);

    const rpmRing = makeMesh(
        'centrifuge_optical_rpm_ring',
        new THREE.TorusGeometry(0.056 * S, 0.007 * S, 6, lodSeg(20, 12)),
        matGlow,
        false
    );
    rpmRing.rotation.x = Math.PI * 0.5;
    rpmRing.position.y = 0.010 * S;
    corePivot.add(rpmRing);

    const sleeveGeo = makeLatheProfile([
        [0, 0],
        [L.rTube * 1.18, 0],
        [L.rTube * 1.24, L.tubeLen * 0.56],
        [L.rTube * 1.32, L.tubeLen * 0.62],
        [0, L.tubeLen * 0.62]
    ], lodSeg(12, 8));
    const vialGeo = makeLatheProfile([
        [0, 0],
        [L.rTube * 0.52, L.tubeLen * 0.08],
        [L.rTube * 0.92, L.tubeLen * 0.34],
        [L.rTube, L.tubeLen * 0.92],
        [L.rTube * 1.08, L.tubeLen],
        [0, L.tubeLen]
    ], lodSeg(12, 8));
    const reagentGeo = makeLatheProfile([
        [0, L.tubeLen * 0.10],
        [L.rTube * 0.46, L.tubeLen * 0.14],
        [L.rTube * 0.78, L.tubeLen * 0.36],
        [L.rTube * 0.80, L.tubeLen * 0.66],
        [0, L.tubeLen * 0.66]
    ], lodSeg(10, 6));
    const capGeo = makeLatheProfile([
        [0, 0],
        [L.rTube * 1.14, 0],
        [L.rTube * 1.16, 0.016 * S],
        [L.rTube * 0.96, 0.022 * S],
        [0, 0.022 * S]
    ], lodSeg(12, 8));

    const rBucketRing = L.rRotor * 0.68;
    const tiltRad = 0.54;
    for (let i = 0; i < tubeCount; i++) {
        const ang = (i / tubeCount) * Math.PI * 2;
        const slotGrp = new THREE.Group();
        slotGrp.name = `centrifuge_rotor_slot_${i + 1}`;
        slotGrp.rotation.y = ang;
        slotGrp.position.set(Math.sin(ang) * rBucketRing, L.rotorH * 0.42, Math.cos(ang) * rBucketRing);

        const bucketTilt = new THREE.Group();
        bucketTilt.rotation.x = tiltRad;
        slotGrp.add(bucketTilt);

        const sleeve = makeMesh(`centrifuge_bucket_${i + 1}`, sleeveGeo, matSteel);
        sleeve.position.y = -L.tubeLen * 0.22;
        const vial = makeMesh(`centrifuge_vial_${i + 1}`, vialGeo, matGlass, false);
        vial.position.y = -L.tubeLen * 0.12;
        const reagent = makeMesh(`centrifuge_reagent_${i + 1}`, reagentGeo, matGlow, false);
        reagent.position.y = -L.tubeLen * 0.12;
        const cap = makeMesh(`centrifuge_vial_cap_${i + 1}`, capGeo, matCap);
        cap.position.y = L.tubeLen * 0.87;

        bucketTilt.add(sleeve, reagent, vial, cap);
        rotorPivot.add(slotGrp);
    }
    sleeveGeo.dispose();

    // ---- 4. Articulated Hinged Lid (lid_pivot + lid_open_offset) ----
    const hingeBlock = makeMesh(
        'centrifuge_rear_hinge_block',
        makeRoundedBox(0.32 * S, 0.056 * S, 0.072 * S, 0.014 * S, 2, 2.5),
        matTrim
    );
    hingeBlock.position.set(0, L.deckTopY + 0.018 * S, L.lidHingeZ - 0.022 * S);
    animGroup.add(hingeBlock);

    const hingePinGeo = makeLatheProfile([
        [0, -0.14 * S],
        [0.014 * S, -0.14 * S],
        [0.014 * S, 0.14 * S],
        [0, 0.14 * S]
    ], lodSeg(10, 8));
    const hingePin = makeMesh('centrifuge_hinge_pin', hingePinGeo, matSteel);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(0, L.deckTopY + 0.032 * S, L.lidHingeZ);
    animGroup.add(hingePin);
    hingePinGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckTopY + 0.032 * S, L.lidHingeZ], {
        role: 'hinge_lid',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-82, 0] },
        defaultOpenRatio: lidOpen
    }));

    const openAngleRad = -lidOpen * 1.15;
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [openAngleRad, 0, 0], pos: [0, 0, 0] });

    const lidCenterZ = L.rotorZ - L.lidHingeZ;
    const lidOuterPts = [
        [-L.lidW * 0.5, -L.lidD * 0.5],
        [L.lidW * 0.5, -L.lidD * 0.5],
        [L.lidW * 0.5, L.lidD * 0.5],
        [-L.lidW * 0.5, L.lidD * 0.5]
    ];
    const windowHolePts = [];
    const holeSeg = lodSeg(24, 16);
    for (let i = 0; i < holeSeg; i++) {
        const a = (i / holeSeg) * Math.PI * 2;
        windowHolePts.push([Math.cos(a) * L.rWindow, Math.sin(a) * L.rWindow]);
    }
    const lidShellGeo = makeBeveledExtrude(lidOuterPts, L.lidH * 0.72, 0.018 * S, {
        axis: 'y',
        cornerRadius: 0.085 * S,
        cornerSegments: 4,
        bevelSegments: 2,
        holes: [windowHolePts]
    });
    const lidShell = markNamedPart(makeMesh('centrifuge_lid_shroud', lidShellGeo, matEnamel));
    lidShell.position.set(0, L.lidH * 0.36, lidCenterZ);
    lidOffset.add(lidShell);

    const windowBezel = makeMesh(
        'centrifuge_lid_window_bezel',
        new THREE.TorusGeometry(L.rWindow + 0.008 * S, 0.016 * S, lodSeg(10, 6), lodSeg(28, 16)),
        matSteel
    );
    windowBezel.rotation.x = Math.PI * 0.5;
    windowBezel.position.set(0, L.lidH * 0.74, lidCenterZ);
    lidOffset.add(windowBezel);

    const windowDome = markNamedPart(makeMesh(
        'centrifuge_lid_polycarbonate_lens',
        makeLatheProfile([
            [0, 0.030 * S],
            [L.rWindow * 0.45, 0.026 * S],
            [L.rWindow * 0.84, 0.014 * S],
            [L.rWindow * 1.02, 0],
            [L.rWindow * 0.96, -0.006 * S],
            [0, -0.006 * S]
        ], lodSeg(24, 14)),
        matGlass,
        false
    ));
    windowDome.position.set(0, L.lidH * 0.70, lidCenterZ);
    lidOffset.add(windowDome);

    for (const sx of [-1, 1]) {
        const knuckle = makeMesh(
            `centrifuge_lid_knuckle_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.052 * S, 0.044 * S, 0.068 * S, 0.010 * S, 2, 2.4),
            matSteel
        );
        knuckle.position.set(sx * 0.095 * S, 0.010 * S, 0.024 * S);
        lidOffset.add(knuckle);
    }

    const lidHandle = makeMesh(
        'centrifuge_lid_latch_handle',
        makeRoundedBox(0.18 * S, 0.028 * S, 0.052 * S, 0.009 * S, 2, 2.5),
        matSteel
    );
    lidHandle.position.set(0, 0.024 * S, lidCenterZ + L.lidD * 0.5 + 0.016 * S);
    lidOffset.add(lidHandle);

    // ---- 5. Front Sloped Telemetry Console & Tactile Controls ----
    const consoleHousing = markNamedPart(makeMesh(
        'centrifuge_control_console',
        makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.024 * S, 3, 2.55),
        matTrim
    ));
    consoleHousing.rotation.x = -0.46;
    consoleHousing.position.set(0, L.consoleY, L.consoleZ - 0.035 * S);
    animGroup.add(consoleHousing);

    const matOled = makeCanvasDecal('mat_centrifuge_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A1019';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);

        ctx2d.fillStyle = '#7AA2C9';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('SPEED (RPM)', 28, 42, 180);
        ctx2d.fillText('TEMP / TIMER', 300, 42, 184);

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('14500', 26, 108, 220);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('4.0C  04:30', 298, 96, 190);

        ctx2d.fillStyle = '#182638';
        ctx2d.fillRect(28, 138, w - 56, 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(32, 142, (w - 64) * 0.72, 16);

        ctx2d.fillStyle = '#A8C5E0';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText(`ROTOR F-${tubeCount}x2.0mL   RCF 21300xg   LOCKED`, 28, 194, w - 56);
    }, {
        width: 512, height: 224,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    mountSurfaceDecal('centrifuge_oled_screen', consoleHousing, matOled, [0.36 * S, 0.145 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [-0.105 * S, 0.008 * S], parent: animGroup
    });

    const dialGeo = makeLatheProfile([
        [0, 0],
        [L.rDial, 0],
        [L.rDial, 0.026 * S],
        [L.rDial * 0.86, 0.036 * S],
        [0, 0.036 * S]
    ], lodSeg(18, 12));
    const speedDial = markNamedPart(makeMesh('centrifuge_speed_dial', dialGeo, matSteel));
    speedDial.rotation.x = Math.PI * 0.5;
    speedDial.position.set(0.215 * S, 0.026 * S, L.consoleD * 0.5 - 0.004 * S);
    consoleHousing.add(speedDial);
    dialGeo.dispose();

    const btnGeo = makeRoundedBox(0.056 * S, 0.034 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const btnStart = makeMesh('centrifuge_btn_start', btnGeo, matGlow, false);
    btnStart.position.set(0.175 * S, -0.048 * S, L.consoleD * 0.5 + 0.002 * S);
    const btnStop = makeMesh('centrifuge_btn_stop', btnGeo, matCap);
    btnStop.position.set(0.252 * S, -0.048 * S, L.consoleD * 0.5 + 0.002 * S);
    consoleHousing.add(btnStart, btnStop);
    btnGeo.dispose();

    // ---- 6. Side Recessed Handle (-X) & Back-3/4 Service Panel (-Z) ----
    const sidePocket = makeMesh(
        'centrifuge_side_handle_pocket',
        makeRecessedPanel(0.055 * S, 0.11 * S, 0.24 * S, 0.020 * S, 0.036 * S, 0.006 * S, { upAxis: '-x' }),
        matTrim
    );
    sidePocket.position.set(-L.bodyW * 0.5 + 0.018 * S, L.bodyY + L.bodyH * 0.52, -0.02 * S);
    animGroup.add(sidePocket);

    makeStrutBetween(
        'centrifuge_side_carry_bar',
        [-L.bodyW * 0.5 - 0.002 * S, L.bodyY + L.bodyH * 0.52, -0.11 * S],
        [-L.bodyW * 0.5 - 0.002 * S, L.bodyY + L.bodyH * 0.52, 0.07 * S],
        0.012 * S,
        matSteel,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const rearVent = markNamedPart(makeMesh(
        'centrifuge_rear_cooling_bay',
        makeRecessedPanel(0.46 * S, 0.22 * S, 0.055 * S, 0.028 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' }),
        matTrim
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(-0.08 * S, L.bodyY + L.bodyH * 0.50, -0.02 * S - L.bodyD * 0.5 + 0.020 * S);
    animGroup.add(rearVent);

    const finGeo = makeRoundedBox(0.38 * S, 0.014 * S, 0.024 * S, 0.004 * S, 2, 2.4);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`centrifuge_rear_louver_${f + 1}`, finGeo, matSteel);
        fin.position.set(-0.08 * S, L.bodyY + L.bodyH * (0.37 + f * 0.085), -0.02 * S - L.bodyD * 0.5 + 0.006 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const powerInlet = makeMesh(
        'centrifuge_rear_power_inlet',
        makeRecessedPanel(0.11 * S, 0.14 * S, 0.044 * S, 0.016 * S, 0.024 * S, 0.006 * S, { upAxis: '+z' }),
        matRubber
    );
    powerInlet.rotation.y = Math.PI;
    powerInlet.position.set(0.24 * S, L.bodyY + L.bodyH * 0.42, -0.02 * S - L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(powerInlet);

    const rearPlate = makeMesh(
        'centrifuge_rear_spec_plate',
        makeRoundedBox(0.18 * S, 0.075 * S, 0.016 * S, 0.004 * S, 2, 2.4),
        matSteel
    );
    mountOnBounds(rearPlate, chassis, '-z', 0.006 * S, [0.22 * S, 0.12 * S, 0], animGroup);

    const matRearLabel = makeCanvasDecal('mat_centrifuge_rear_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B222C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#C4D0DC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('OPENPOLY LAB-14K', 22, 46, w - 44);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('230V~ 50/60Hz 450W', 22, 84, w - 44);
        ctx2d.fillStyle = '#9FB5CC';
        ctx2d.font = '18px monospace';
        ctx2d.fillText('MAX 21,300 x g  CE ISO', 22, 114, w - 44);
    }, { width: 320, height: 140 });
    mountSurfaceDecal('centrifuge_rear_spec_decal', rearPlate, matRearLabel, [0.155 * S, 0.058 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 7. Optional Asymmetric Side Sample Staging Rack (+X) ----
    if (hasSampleRack) {
        const rackX = L.bodyW * 0.5 + L.rackW * 0.5 + 0.016 * S;
        const rackY = L.bodyY + 0.14 * S;
        const rackBody = markNamedPart(makeMesh(
            'centrifuge_sample_rack',
            makeRoundedBox(L.rackW, L.rackH, L.rackD, 0.018 * S, 2, 2.5),
            matEnamel
        ));
        rackBody.position.set(rackX, rackY, 0.02 * S);
        animGroup.add(rackBody);

        for (const sz of [-0.10 * S, 0.10 * S]) {
            makeStrutBetween(
                `centrifuge_rack_bracket_${sz > 0 ? 'f' : 'b'}`,
                [L.bodyW * 0.5 - 0.018 * S, rackY, 0.02 * S + sz],
                [rackX - L.rackW * 0.42, rackY, 0.02 * S + sz],
                0.016 * S,
                matSteel,
                { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const rackRim = makeMesh(
            'centrifuge_rack_collar',
            makeRoundedBox(L.rackW * 0.90, 0.018 * S, L.rackD * 0.92, 0.006 * S, 2, 2.4),
            matTrim
        );
        rackRim.position.set(rackX, rackY + L.rackH * 0.5 + 0.006 * S, 0.02 * S);
        animGroup.add(rackRim);

        for (let k = 0; k < 4; k++) {
            const tz = 0.02 * S + (k - 1.5) * 0.072 * S;
            const tiltX = (rand() - 0.5) * 0.05;
            const tiltZ = (rand() - 0.5) * 0.05;
            const holder = new THREE.Group();
            holder.position.set(rackX, rackY + L.rackH * 0.20, tz);
            holder.rotation.set(tiltX, 0, tiltZ);
            const stVial = makeMesh(`centrifuge_rack_vial_${k + 1}`, vialGeo, matGlass, false);
            const stReagent = makeMesh(`centrifuge_rack_reagent_${k + 1}`, reagentGeo, matGlow, false);
            const stCap = makeMesh(`centrifuge_rack_cap_${k + 1}`, capGeo, matCap);
            stCap.position.y = L.tubeLen * 0.99;
            holder.add(stReagent, stVial, stCap);
            animGroup.add(holder);
        }
    }

    vialGeo.dispose();
    reagentGeo.dispose();
    capGeo.dispose();

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.deckTopY + 0.36 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('interior_socket', rotorPivot, [0, L.rotorH + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', lidOffset, [0, L.lidH + 0.03 * S, lidCenterZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, chassis, consoleHousing], { name: 'col_centrifuge_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidShell, { name: 'col_centrifuge_lid', type: 'box', parentNode: lidOffset, layer: 'prop' });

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