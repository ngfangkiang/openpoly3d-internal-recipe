// Asset: nighthawk_transport_chopper | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Stealth tactical transport helicopter with articulated 4-blade main & tail rotors,
// sliding armored troop doors, recessed cabin interior, chin FLIR turret, and optional stub-wing pods.

export const meta = {
    id: 'nighthawk_transport_chopper',
    name: 'Nighthawk Transport Chopper',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flyable_aircraft', 'openable_doors', 'spinning_rotors'],
    sceneTags: ['helicopter', 'chopper', 'aircraft', 'military', 'transport', 'stealth', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nighthawk_stealth', options: ['nighthawk_stealth', 'desert_ops', 'arctic_ghost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fuselageLength: { type: 'number', group: 'proportion', default: 5.8, min: 5.2, max: 6.4, step: 0.2 },
        hasStubWings: { type: 'boolean', group: 'structure', default: true },
        doorOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nighthawk Stealth', values: { colorway: 'nighthawk_stealth', accentColor: '', fuselageLength: 5.8, hasStubWings: true, doorOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Recon', values: { colorway: 'arctic_ghost', accentColor: '', fuselageLength: 5.2, hasStubWings: false, doorOpen: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Desert Heavy Open', values: { colorway: 'desert_ops', accentColor: '', fuselageLength: 6.4, hasStubWings: true, doorOpen: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Insertion', values: { colorway: 'nighthawk_stealth', accentColor: '#00E5FF', fuselageLength: 5.6, hasStubWings: true, doorOpen: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slick Transport Open', values: { colorway: 'desert_ops', accentColor: '#FF9E2C', fuselageLength: 6.0, hasStubWings: false, doorOpen: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_armored_humvee', 'mobile_radar_command_truck', 'forward_helipad_beacon', 'tactical_commando_operator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nighthawk_stealth', 'desert_ops', 'arctic_ghost'], 'nighthawk_stealth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fuselageLength = clamp(options.fuselageLength, 5.2, 6.4, 5.8);
    const hasStubWings = options.hasStubWings !== undefined ? Boolean(options.hasStubWings) : true;
    const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fuselageLength, hasStubWings, doorOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nighthawk_stealth: { body: '#2C323B', armor: '#3B424E', trim: '#1C2027', metal: '#6E7886', accent: '#00E5FF', stripe: '#D4A24C', glass: '#4A7B9D' },
        desert_ops: { body: '#B59B76', armor: '#8F7A5B', trim: '#2E2B26', metal: '#6C6A64', accent: '#FF9E2C', stripe: '#3A352D', glass: '#6A94A8' },
        arctic_ghost: { body: '#D9E2EC', armor: '#8C9BA8', trim: '#2A323D', metal: '#7E8A98', accent: '#00E5FF', stripe: '#C93B4B', glass: '#74B3CE' }
    };
    const pal = PALETTES[colorway] || PALETTES.nighthawk_stealth;
    const accentHex = resolveHex(accentColor, pal.accent);

    const noseZVal = 2.24;
    const tailTipZVal = -(fuselageLength - noseZVal);
    const rRotorVal = Math.min(2.42, fuselageLength * 0.395);

    const L = strictLayout({
        S,
        fuselageLength: fuselageLength * S,
        noseZ: noseZVal * S,
        cockpitFrontZ: 1.38 * S,
        cockpitRearZ: 0.46 * S,
        cabinRearZ: -1.12 * S,
        tailStartZ: -0.96 * S,
        tailTipZ: tailTipZVal * S,
        bodyHalfW: 0.86 * S,
        bellyY: 0.44 * S,
        beltlineY: 1.04 * S,
        roofY: 1.88 * S,
        doghouseTopY: 2.28 * S,
        mastTopY: 2.66 * S,
        rotorZ: -0.08 * S,
        rRotor: rRotorVal * S,
        rHub: 0.20 * S,
        tailFinTopY: 2.52 * S,
        tailRotorY: 2.16 * S,
        tailRotorZ: (tailTipZVal + 0.08) * S,
        rTailRotor: 0.56 * S,
        rWheel: 0.24 * S,
        tireW: 0.16 * S,
        rTailWheel: 0.14 * S,
        tailTireW: 0.10 * S,
        mainGearZ: 0.68 * S,
        gearTrackHalfW: 1.12 * S,
        tailWheelZ: (tailTipZVal + 0.72) * S,
        doorZFront: 0.36 * S,
        doorZRear: -0.78 * S,
        doorSlideMax: 0.86 * S,
        wingSpanHalf: 1.72 * S,
        wingY: 1.54 * S,
        wingZ: -0.14 * S
    });

    const matBody = makeMat('mat_chopper_body', 'primary_surface', {
        color: pal.body, roughness: 0.62, metalness: 0.12,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_chopper_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.54, metalness: 0.18,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_chopper_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06,
        microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_chopper_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_chopper_chrome', 'metal_hardware', {
        color: '#D4DEE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBlade = makeMat('mat_chopper_blade', 'secondary_trim', {
        color: '#232830', roughness: 0.44, metalness: 0.14, microKind: 'carbon_weave'
    });
    const matBladeTip = makeMat('mat_chopper_blade_tip', 'cloth_accent', {
        color: pal.stripe, roughness: 0.42, metalness: 0.10
    });
    const matTire = makeMat('mat_chopper_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_chopper_rim', 'metal_hardware', {
        color: '#8A94A2', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matSeat = makeMat('mat_chopper_seat', 'cloth_accent', {
        color: '#3A3E46', roughness: 0.82, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_chopper_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matAccent = makeMat('mat_chopper_accent', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.06,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_chopper_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.32,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_chopper_nav_stbd', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.04,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.32,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('decal_nighthawk_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(28, h * 0.50);
        ctx.lineTo(86, h * 0.24);
        ctx.lineTo(116, h * 0.24);
        ctx.lineTo(66, h * 0.50);
        ctx.lineTo(116, h * 0.76);
        ctx.lineTo(86, h * 0.76);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF4FA';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('NH-07', 132, h * 0.42, 340);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('NIGHTHAWK OPS', 134, h * 0.74, 340);
    }, { width: 512, height: 160, roughness: 0.58, metalness: 0.08 });

    const matHudDecal = makeCanvasDecal('decal_cockpit_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#0B141D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.52, h * 0.30, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.52);
        ctx.lineTo(w * 0.40, h * 0.52);
        ctx.stroke();
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('ALT 0420', w * 0.52, h * 0.38, w * 0.42);
        ctx.fillText('RPM 100%', w * 0.52, h * 0.64, w * 0.42);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.52, h * 0.76, w * 0.34, 14);
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.22, metalness: 0.08,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.45,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nighthawk_stealth;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_chopper_body) matByName.mat_chopper_body.color.set(p.body);
        if (matByName.mat_chopper_armor) matByName.mat_chopper_armor.color.set(p.armor);
        if (matByName.mat_chopper_trim) matByName.mat_chopper_trim.color.set(p.trim);
        if (matByName.mat_chopper_blade_tip) matByName.mat_chopper_blade_tip.color.set(p.stripe);
        if (matByName.mat_chopper_glass) matByName.mat_chopper_glass.color.set(p.glass);
        if (matByName.mat_chopper_accent) {
            matByName.mat_chopper_accent.color.set(ax);
            setDayEmissive(matByName.mat_chopper_accent, ax, 0.28);
            setNightEmissive(matByName.mat_chopper_accent, ax, 1.55);
        }
    });

    // ---- 1. SINGLE-ROOT KINEMATIC HIERARCHY ----
    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-14, 14] }
    }));

    // ---- 2. FACETED STEALTH FUSELAGE HULL (LOFTED CHINE CROSS-SECTIONS) ----
    const makeStealthHullSection = (halfW, bellyY, chineY, topY, topHalfW, bellyHalfW) => [
        [0, topY],
        [topHalfW, topY - 0.03 * S],
        [halfW, chineY],
        [bellyHalfW, bellyY + 0.04 * S],
        [0, bellyY],
        [-bellyHalfW, bellyY + 0.04 * S],
        [-halfW, chineY],
        [-topHalfW, topY - 0.03 * S]
    ];

    const hullPts = [
        [0, 0, L.cabinRearZ - 0.18 * S],
        [0, 0, L.cabinRearZ + 0.20 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, L.cockpitFrontZ - 0.14 * S],
        [0, 0, L.cockpitFrontZ + 0.34 * S],
        [0, 0, L.noseZ]
    ];
    const hullStations = [
        { t: 0.00, profile: makeStealthHullSection(L.bodyHalfW * 0.62, L.bellyY + 0.30 * S, L.beltlineY + 0.14 * S, L.roofY - 0.08 * S, L.bodyHalfW * 0.42, L.bodyHalfW * 0.38) },
        { t: 0.14, profile: makeStealthHullSection(L.bodyHalfW, L.bellyY, L.beltlineY, L.roofY, L.bodyHalfW * 0.72, L.bodyHalfW * 0.68) },
        { t: 0.52, profile: makeStealthHullSection(L.bodyHalfW, L.bellyY, L.beltlineY, L.roofY, L.bodyHalfW * 0.74, L.bodyHalfW * 0.68) },
        { t: 0.74, profile: makeStealthHullSection(L.bodyHalfW * 0.88, L.bellyY + 0.03 * S, L.beltlineY + 0.04 * S, L.beltlineY + 0.14 * S, L.bodyHalfW * 0.64, L.bodyHalfW * 0.56) },
        { t: 0.89, profile: makeStealthHullSection(L.bodyHalfW * 0.62, L.bellyY + 0.12 * S, L.beltlineY - 0.04 * S, L.beltlineY + 0.05 * S, L.bodyHalfW * 0.40, L.bodyHalfW * 0.34) },
        { t: 1.00, profile: makeStealthHullSection(L.bodyHalfW * 0.24, L.bellyY + 0.28 * S, L.beltlineY - 0.18 * S, L.beltlineY - 0.10 * S, L.bodyHalfW * 0.14, L.bodyHalfW * 0.12) }
    ];
    const fuselageHullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPts, hullStations, {
        tubularSeg: lodSeg(20, 12), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }));
    const fuselageHull = markNamedPart(makeMesh('fuselage_main_hull', fuselageHullGeo, matBody));
    fuselagePivot.add(fuselageHull);
    fuselageHullGeo.dispose();

    // Lower armored belly skid keel & nose radar radome cap
    const bellySkid = makeMesh('belly_armor_keel', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyHalfW * 1.18, 0.10 * S, 2.32 * S, 0.024 * S, 2, 2.5)), matArmor);
    bellySkid.position.set(0, L.bellyY - 0.02 * S, -0.05 * S);
    const noseCap = makeMesh('nose_radome_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.26 * S, 0.28 * S, 0.04 * S, 2, 2.4)), matTrim);
    noseCap.position.set(0, L.bellyY + 0.36 * S, L.noseZ - 0.04 * S);
    fuselagePivot.add(bellySkid, noseCap);

    // ---- 3. STEALTH ARMORED COCKPIT GREENHOUSE & DUAL-PILOT INTERIOR ----
    const cockpitRoof = makeMesh('cockpit_brow_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyHalfW * 1.38, 0.10 * S, 0.74 * S, 0.024 * S, 2, 2.5)), matBody);
    cockpitRoof.position.set(0, L.roofY - 0.04 * S, L.cockpitRearZ + 0.34 * S);
    fuselagePivot.add(cockpitRoof);

    // Armored windshield mullions & side window frames
    const wsTopZ = L.cockpitRearZ + 0.68 * S;
    const wsBotZ = L.cockpitFrontZ + 0.18 * S;
    const wsTopY = L.roofY - 0.06 * S;
    const wsBotY = L.beltlineY + 0.06 * S;
    makeStrutBetween('cockpit_center_mullion', [0, wsBotY, wsBotZ], [0, wsTopY, wsTopZ], 0.032 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`cockpit_a_pillar_${tag}`, [sgn * L.bodyHalfW * 0.72, wsBotY, wsBotZ - 0.08 * S], [sgn * L.bodyHalfW * 0.66, wsTopY, wsTopZ - 0.04 * S], 0.036 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });
        makeStrutBetween(`cockpit_b_pillar_${tag}`, [sgn * L.bodyHalfW * 0.82, L.beltlineY + 0.02 * S, L.cockpitRearZ + 0.02 * S], [sgn * L.bodyHalfW * 0.68, wsTopY, L.cockpitRearZ + 0.04 * S], 0.042 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });
    }

    // Sloped faceted stealth windshield panes (L/R) + side cockpit glass
    const wsLen = Math.hypot(wsTopY - wsBotY, wsBotZ - wsTopZ);
    const wsPitch = Math.atan2(wsBotZ - wsTopZ, wsTopY - wsBotY);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pane = makeMesh(`cockpit_windshield_${tag}`, makeRoundedBox(L.bodyHalfW * 0.66, wsLen, 0.024 * S, 0.008 * S, 1, 2.8), matGlass, false);
        pane.position.set(sgn * L.bodyHalfW * 0.34, (wsBotY + wsTopY) * 0.5, (wsBotZ + wsTopZ) * 0.5);
        pane.rotation.set(-wsPitch, sgn * 0.14, 0);
        pane.userData.aoOccluder = false;
        const sideGlass = makeMesh(`cockpit_side_glass_${tag}`, makeRoundedBox(0.024 * S, 0.68 * S, 0.72 * S, 0.008 * S, 1, 2.8), matGlass, false);
        sideGlass.position.set(sgn * (L.bodyHalfW * 0.78), L.beltlineY + 0.42 * S, L.cockpitRearZ + 0.42 * S);
        sideGlass.rotation.set(0, sgn * 0.10, -sgn * 0.16);
        sideGlass.userData.aoOccluder = false;
        fuselagePivot.add(pane, sideGlass);
    }

    // Cockpit interior: glare shield, 512px MFD console, dual armored pilot seats, cyclic sticks
    const glareShield = makeMesh('cockpit_glare_shield', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyHalfW * 1.18, 0.24 * S, 0.46 * S, 0.022 * S, 2, 2.6)), matTrim);
    glareShield.position.set(0, L.beltlineY + 0.10 * S, L.cockpitFrontZ - 0.14 * S);
    fuselagePivot.add(glareShield);
    mountSurfaceDecal('cockpit_mfd_screen', glareShield, matHudDecal, [L.bodyHalfW * 0.96, 0.18 * S], { face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: fuselagePivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatBase = makeMesh(`pilot_seat_base_${tag}`, makeRoundedBox(0.40 * S, 0.10 * S, 0.42 * S, 0.02 * S, 1, 2.5), matSeat);
        seatBase.position.set(sgn * 0.32 * S, L.bellyY + 0.34 * S, L.cockpitRearZ + 0.30 * S);
        const seatBack = makeMesh(`pilot_seat_back_${tag}`, makeRoundedBox(0.38 * S, 0.56 * S, 0.10 * S, 0.02 * S, 1, 2.5), matSeat);
        seatBack.position.set(sgn * 0.32 * S, L.bellyY + 0.62 * S, L.cockpitRearZ + 0.14 * S);
        seatBack.rotation.x = -0.14;
        const cyclic = makeStrutBetween(`cyclic_stick_${tag}`, [sgn * 0.32 * S, L.bellyY + 0.34 * S, L.cockpitRearZ + 0.56 * S], [sgn * 0.32 * S, L.bellyY + 0.72 * S, L.cockpitRearZ + 0.46 * S], 0.018 * S, matTrim, { parent: fuselagePivot });
        fuselagePivot.add(seatBase, seatBack, cyclic);
    }

    // ---- 4. RECESSED TROOP BAY & ARTICULATED SLIDING ARMORED DOORS (PRISMATIC_SLIDE) ----
    const bayLen = L.doorZFront - L.doorZRear;
    const bayCenterZ = (L.doorZFront + L.doorZRear) * 0.5;
    const bayH = 0.92 * S;
    const bayCenterY = L.bellyY + 0.14 * S + bayH * 0.5;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bayRecess = makeMesh(`troop_bay_recess_${side}`, makeRecessedPanel(0.28 * S, bayH, bayLen, 0.048 * S, 0.22 * S, 0.012 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        bayRecess.position.set(sgn * (L.bodyHalfW - 0.10 * S), bayCenterY, bayCenterZ);
        fuselagePivot.add(bayRecess);

        // Interior troop bench seat + overhead grab bar inside bay
        const bench = makeMesh(`troop_bench_${side}`, makeRoundedBox(0.20 * S, 0.06 * S, bayLen * 0.82, 0.014 * S, 1, 2.6), matSeat);
        bench.position.set(sgn * (L.bodyHalfW - 0.20 * S), bayCenterY - 0.22 * S, bayCenterZ);
        fuselagePivot.add(bench);

        // External armored door slide rail (upper & lower)
        const railLen = bayLen + L.doorSlideMax + 0.16 * S;
        const railCenterZ = bayCenterZ - L.doorSlideMax * 0.48;
        const topRail = makeMesh(`door_rail_top_${side}`, makeRoundedBox(0.055 * S, 0.045 * S, railLen, 0.01 * S, 1, 2.6), matMetal);
        topRail.position.set(sgn * (L.bodyHalfW + 0.025 * S), bayCenterY + bayH * 0.5 + 0.03 * S, railCenterZ);
        const botRail = makeMesh(`door_rail_bot_${side}`, makeRoundedBox(0.055 * S, 0.045 * S, railLen, 0.01 * S, 1, 2.6), matMetal);
        botRail.position.set(sgn * (L.bodyHalfW + 0.025 * S), bayCenterY - bayH * 0.5 - 0.03 * S, railCenterZ);
        fuselagePivot.add(topRail, botRail);

        // Prismatic sliding door pivot (zeroed rest pose; doorOpen sunk into offset group)
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, fuselagePivot, [sgn * (L.bodyHalfW + 0.035 * S), bayCenterY, bayCenterZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.doorSlideMax, 0] }, defaultOpenRatio: doorOpen
        }));
        const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, { pos: [0, 0, -doorOpen * L.doorSlideMax] });

        const doorPanel = makeMesh(`door_panel_${side}`, bakeConvexEdgeHighlight(makeRecessedPanel(0.075 * S, bayH * 0.96, bayLen * 0.98, 0.11 * S, 0.038 * S, 0.012 * S, { upAxis: sgn > 0 ? '+x' : '-x' })), matArmor);
        const doorGlass = makeMesh(`door_window_${side}`, makeRoundedBox(0.02 * S, bayH * 0.44, bayLen * 0.62, 0.008 * S, 1, 2.8), matGlass, false);
        doorGlass.position.set(sgn * 0.012 * S, 0.12 * S, 0);
        doorGlass.userData.aoOccluder = false;
        const doorHandle = makeMesh(`door_handle_${side}`, makeRoundedBox(0.04 * S, 0.045 * S, 0.18 * S, 0.008 * S, 1, 2.6), matMetal);
        doorHandle.position.set(sgn * 0.048 * S, -0.14 * S, 0.28 * S);
        doorOffset.add(doorPanel, doorGlass, doorHandle);
    }

    // ---- 5. TWIN TURBINE ENGINE DOGHOUSE, INTAKES & IR-SUPPRESSED EXHAUSTS ----
    const doghouse = markNamedPart(makeMesh('turbine_doghouse', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.44 * S, 2.02 * S, 0.065 * S, 2, 2.4, 0.84)), matArmor));
    doghouse.position.set(0, L.roofY + 0.18 * S, -0.14 * S);
    fuselagePivot.add(doghouse);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pod = makeMesh(`turbine_nacelle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.36 * S, 1.56 * S, 0.055 * S, 2, 2.4)), matBody);
        pod.position.set(sgn * 0.56 * S, L.roofY + 0.12 * S, -0.18 * S);
        const intake = makeMesh(`turbine_intake_${tag}`, makeRecessedPanel(0.32 * S, 0.26 * S, 0.14 * S, 0.036 * S, 0.09 * S, 0.01 * S), matTrim);
        intake.position.set(sgn * 0.56 * S, L.roofY + 0.12 * S, 0.58 * S);
        const exhaustShroud = makeMesh(`turbine_exhaust_${tag}`, makeRecessedPanel(0.30 * S, 0.22 * S, 0.24 * S, 0.032 * S, 0.12 * S, 0.01 * S, { upAxis: '-z' }), matMetal);
        exhaustShroud.position.set(sgn * 0.56 * S, L.roofY + 0.12 * S, -0.96 * S);
        fuselagePivot.add(pod, intake, exhaustShroud);
    }

    // ---- 6. MAIN ROTOR MAST, SWASHPLATE & 4-BLADE STEALTH ROTOR ----
    const mastGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.18 * S, 0.14 * S], [0.11 * S, 0.18 * S],
        [0.10 * S, 0.44 * S], [0.16 * S, 0.46 * S], [0, 0.46 * S]
    ], lodSeg(14, 10));
    const rotorMast = makeMesh('main_rotor_mast', mastGeo, matMetal);
    rotorMast.position.set(0, L.doghouseTopY - 0.06 * S, L.rotorZ);
    fuselagePivot.add(rotorMast);
    mastGeo.dispose();

    const mainRotorPivot = markNamedPart(mountPivotAtLocal('main_rotor_pivot', fuselagePivot, [0, L.mastTopY, L.rotorZ], {
        role: 'rotor_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'y' }
    }));

    const hubCapGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rHub, -0.04 * S], [L.rHub * 0.96, 0.06 * S],
        [L.rHub * 0.55, 0.13 * S], [0, 0.15 * S]
    ], lodSeg(14, 10));
    mainRotorPivot.add(makeMesh('main_rotor_hub', hubCapGeo, matArmor));
    hubCapGeo.dispose();

    const bladeGeo = makeLoftSurface(
        [[0.18 * S, 0, 0], [L.rRotor * 0.45, 0, 0], [L.rRotor * 0.88, -0.015 * S, 0], [L.rRotor, -0.03 * S, -0.08 * S]],
        [
            { t: 0.00, profile: 'airfoil', thickness: 0.042 * S, chord: 0.22 * S },
            { t: 0.35, profile: 'airfoil', thickness: 0.038 * S, chord: 0.25 * S },
            { t: 0.85, profile: 'airfoil', thickness: 0.032 * S, chord: 0.24 * S },
            { t: 1.00, profile: 'airfoil', thickness: 0.022 * S, chord: 0.16 * S }
        ],
        { tubularSeg: lodSeg(12, 8), radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const bladeTipGeo = makeRoundedBox(0.24 * S, 0.026 * S, 0.19 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const arm = makeGroup(`main_blade_arm_${i + 1}`);
        arm.rotation.y = ang;
        const grip = makeMesh(`blade_grip_${i + 1}`, makeRoundedBox(0.26 * S, 0.065 * S, 0.12 * S, 0.014 * S, 1, 2.5), matMetal);
        grip.position.set(0.22 * S, 0, 0);
        const blade = makeMesh(`main_blade_${i + 1}`, bladeGeo, matBlade);
        const tipBand = makeMesh(`main_blade_tip_${i + 1}`, bladeTipGeo, matBladeTip);
        tipBand.position.set(L.rRotor * 0.84, -0.012 * S, 0);
        arm.add(grip, blade, tipBand);
        mainRotorPivot.add(arm);
    }
    bladeGeo.dispose();
    bladeTipGeo.dispose();

    // ---- 7. SWEPT STEALTH TAIL BOOM, CANTED FIN, STABILATOR & TAIL ROTOR ----
    const tailPts = [
        [0, 0, L.tailStartZ],
        [0, 0, (L.tailStartZ + L.tailTipZ) * 0.5],
        [0, 0, L.tailTipZ + 0.12 * S]
    ];
    const tailStations = [
        { t: 0.00, profile: makeStealthHullSection(0.46 * S, L.bellyY + 0.52 * S, L.beltlineY + 0.30 * S, L.roofY - 0.12 * S, 0.34 * S, 0.26 * S) },
        { t: 0.52, profile: makeStealthHullSection(0.28 * S, L.bellyY + 0.72 * S, L.beltlineY + 0.36 * S, L.roofY - 0.22 * S, 0.20 * S, 0.16 * S) },
        { t: 1.00, profile: makeStealthHullSection(0.16 * S, L.bellyY + 0.90 * S, L.beltlineY + 0.42 * S, L.roofY - 0.26 * S, 0.11 * S, 0.10 * S) }
    ];
    const tailBoomGeo = bakeConvexEdgeHighlight(makeLoftSurface(tailPts, tailStations, {
        tubularSeg: lodSeg(12, 8), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }));
    const tailBoom = markNamedPart(makeMesh('tail_boom', tailBoomGeo, matBody));
    fuselagePivot.add(tailBoom);
    tailBoomGeo.dispose();

    // Mount 512px tactical livery decals cleanly on tail boom flanks
    const boomMidZ = (L.tailStartZ + L.tailTipZ) * 0.46;
    const decalHost = makeMesh('tail_livery_plate', makeRoundedBox(0.56 * S, 0.34 * S, 1.12 * S, 0.02 * S, 1, 2.6), matBody);
    decalHost.position.set(0, L.beltlineY + 0.35 * S, boomMidZ);
    fuselagePivot.add(decalHost);
    mountSurfaceDecal('livery_port', decalHost, matLiveryDecal, [0.92 * S, 0.28 * S], { face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: fuselagePivot });
    mountSurfaceDecal('livery_stbd', decalHost, matLiveryDecal, [0.92 * S, 0.28 * S], { face: '-x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: fuselagePivot });

    // Swept vertical tail fin (lofted airfoil)
    const finGeo = makeLoftSurface(
        [[0, L.bellyY + 0.98 * S, L.tailTipZ + 0.26 * S], [0, L.tailFinTopY, L.tailTipZ - 0.22 * S]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.18 * S, chord: 0.72 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.44 * S }
        ],
        { tubularSeg: lodSeg(8, 6), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const tailFin = markNamedPart(makeMesh('vertical_tail_fin', finGeo, matArmor));
    fuselagePivot.add(tailFin);
    finGeo.dispose();

    // Twin horizontal tail stabilators
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stabGeo = makeLoftSurface(
            [[sgn * 0.10 * S, L.bellyY + 1.06 * S, L.tailTipZ + 0.18 * S], [sgn * 0.84 * S, L.bellyY + 1.02 * S, L.tailTipZ - 0.06 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.075 * S, chord: 0.42 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.048 * S, chord: 0.26 * S }
            ],
            { tubularSeg: 6, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        fuselagePivot.add(makeMesh(`tail_stabilator_${tag}`, stabGeo, matArmor));
        stabGeo.dispose();
    }

    // Tail rotor gearbox & 4-blade scissor tail rotor
    const tailGearbox = makeMesh('tail_rotor_gearbox', makeRoundedBox(0.24 * S, 0.22 * S, 0.26 * S, 0.03 * S, 1, 2.5), matMetal);
    tailGearbox.position.set(0.08 * S, L.tailRotorY, L.tailRotorZ);
    fuselagePivot.add(tailGearbox);

    const tailRotorPivot = markNamedPart(mountPivotAtLocal('tail_rotor_pivot', fuselagePivot, [0.22 * S, L.tailRotorY, L.tailRotorZ], {
        role: 'rotor_spin', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 420, spinAxis: 'x' }
    }));
    const tHub = makeMesh('tail_rotor_hub', makeRoundedBox(0.10 * S, 0.14 * S, 0.14 * S, 0.03 * S, 1, 2.5), matMetal);
    tailRotorPivot.add(tHub);
    const tBladeGeo = makeRoundedBox(0.018 * S, L.rTailRotor * 0.92, 0.095 * S, 0.005 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + (i % 2 === 0 ? 0.18 : -0.18);
        const arm = makeGroup(`tail_blade_arm_${i + 1}`);
        arm.rotation.x = ang;
        const tb = makeMesh(`tail_blade_${i + 1}`, tBladeGeo, matBlade);
        tb.position.set(0, L.rTailRotor * 0.48, 0);
        arm.add(tb);
        tailRotorPivot.add(arm);
    }
    tBladeGeo.dispose();

    // ---- 8. ARTICULATED CHIN FLIR SENSOR TURRET ----
    const sensorYawPivot = markNamedPart(mountPivotAtLocal('sensor_yaw_pivot', fuselagePivot, [0, L.bellyY + 0.02 * S, L.noseZ - 0.54 * S], {
        role: 'turret_yaw', axes: ['y'], limitsDeg: { y: [-140, 140] }
    }));
    const sensorYoke = makeMesh('flir_yoke', makeRoundedBox(0.28 * S, 0.14 * S, 0.24 * S, 0.02 * S, 1, 2.5), matTrim);
    sensorYoke.position.set(0, -0.04 * S, 0);
    sensorYawPivot.add(sensorYoke);

    const sensorPitchPivot = markNamedPart(mountPivotAtLocal('sensor_pitch_pivot', sensorYawPivot, [0, -0.14 * S, 0], {
        role: 'turret_pitch', axes: ['x'], limitsDeg: { x: [-45, 25] }
    }));
    const flirBall = makeMesh('flir_ball_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.26 * S, 0.065 * S, 2, 2.2)), matTrim);
    const flirLens = makeMesh('flir_optic_lens', makeRoundedBox(0.11 * S, 0.09 * S, 0.04 * S, 0.015 * S, 1, 2.6), matGlass, false);
    flirLens.position.set(-0.045 * S, 0, 0.125 * S);
    const flirLaser = makeMesh('flir_laser_eye', makeRoundedBox(0.055 * S, 0.055 * S, 0.04 * S, 0.012 * S, 1, 2.6), matAccent, false);
    flirLaser.position.set(0.055 * S, 0.01 * S, 0.125 * S);
    sensorPitchPivot.add(flirBall, flirLens, flirLaser);

    // ---- 9. OPTIONAL STEALTH STUB WINGS, ROCKET PODS & WINGTIP STROBES ----
    if (hasStubWings) {
        const podGeo = makeLatheProfile([
            [0, -0.52 * S], [0.14 * S, -0.50 * S], [0.16 * S, -0.34 * S],
            [0.16 * S, 0.36 * S], [0.13 * S, 0.50 * S], [0, 0.50 * S]
        ], lodSeg(12, 8));
        podGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wingGeo = makeLoftSurface(
                [[sgn * (L.bodyHalfW - 0.08 * S), L.wingY, L.wingZ], [sgn * L.wingSpanHalf, L.wingY - 0.14 * S, L.wingZ - 0.26 * S]],
                [
                    { t: 0.0, profile: 'airfoil', thickness: 0.14 * S, chord: 0.68 * S },
                    { t: 1.0, profile: 'airfoil', thickness: 0.08 * S, chord: 0.40 * S }
                ],
                { tubularSeg: 6, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
            );
            const wing = makeMesh(`stub_wing_${tag}`, wingGeo, matArmor);
            const pylon = makeMesh(`wing_pylon_${tag}`, makeRoundedBox(0.08 * S, 0.22 * S, 0.44 * S, 0.016 * S, 1, 2.6), matTrim);
            pylon.position.set(sgn * (L.wingSpanHalf * 0.78), L.wingY - 0.20 * S, L.wingZ - 0.14 * S);
            const pod = makeMesh(`rocket_pod_${tag}`, podGeo, matArmor);
            pod.position.set(sgn * (L.wingSpanHalf * 0.78), L.wingY - 0.36 * S, L.wingZ - 0.10 * S);
            const podFace = makeMesh(`rocket_pod_muzzle_${tag}`, makeRecessedPanel(0.22 * S, 0.22 * S, 0.08 * S, 0.03 * S, 0.05 * S, 0.008 * S), matTrim);
            podFace.position.set(sgn * (L.wingSpanHalf * 0.78), L.wingY - 0.36 * S, L.wingZ + 0.38 * S);
            const navTip = makeMesh(`wingtip_nav_${tag}`, makeRoundedBox(0.06 * S, 0.055 * S, 0.14 * S, 0.014 * S, 1, 2.6), sgn > 0 ? matNavPort : matNavStbd, false);
            navTip.position.set(sgn * (L.wingSpanHalf + 0.01 * S), L.wingY - 0.14 * S, L.wingZ - 0.24 * S);
            fuselagePivot.add(wing, pylon, pod, podFace, navTip);
            wingGeo.dispose();
        }
        podGeo.dispose();
    }

    // ---- 10. TACTICAL WHEELED LANDING GEAR (ZERO STRUT-TIRE CLIPPING) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sponsor = makeMesh(`gear_sponson_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, 0.56 * S, 0.032 * S, 2, 2.5)), matArmor);
        sponsor.position.set(sgn * (L.bodyHalfW - 0.04 * S), L.bellyY + 0.16 * S, L.mainGearZ);
        fuselagePivot.add(sponsor);

        const axleInX = sgn * (L.gearTrackHalfW - L.tireW * 0.64);
        makeStrutBetween(`gear_main_strut_${side}`, [sgn * (L.bodyHalfW - 0.02 * S), L.bellyY + 0.16 * S, L.mainGearZ], [axleInX, L.rWheel, L.mainGearZ], 0.044 * S, matMetal, { embed: 0.03 * S, parent: fuselagePivot });
        makeStrutBetween(`gear_oleo_piston_${side}`, [sgn * (L.bodyHalfW + 0.04 * S), L.bellyY + 0.44 * S, L.mainGearZ - 0.16 * S], [axleInX, L.rWheel + 0.06 * S, L.mainGearZ], 0.028 * S, matChrome, { embed: 0.025 * S, parent: fuselagePivot });
        makeStrutBetween(`gear_axle_stub_${side}`, [axleInX, L.rWheel, L.mainGearZ], [sgn * L.gearTrackHalfW, L.rWheel, L.mainGearZ], 0.034 * S, matMetal, { embed: 0.02 * S, parent: fuselagePivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, fuselagePivot, [sgn * L.gearTrackHalfW, L.rWheel, L.mainGearZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`main_wheel_${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matMetal, caliper: matTrim });
    }

    // Rear tailwheel assembly (forked yoke terminating above tire)
    const tailYokeY = L.rTailWheel + 0.16 * S;
    makeStrutBetween('tail_gear_strut', [0, L.bellyY + 0.88 * S, L.tailWheelZ + 0.24 * S], [0, tailYokeY, L.tailWheelZ], 0.032 * S, matMetal, { embed: 0.03 * S, parent: fuselagePivot });
    makeStrutBetween('tail_gear_fork_l', [0, tailYokeY, L.tailWheelZ], [L.tailTireW * 0.68, L.rTailWheel, L.tailWheelZ], 0.020 * S, matMetal, { embed: 0.02 * S, parent: fuselagePivot });
    makeStrutBetween('tail_gear_fork_r', [0, tailYokeY, L.tailWheelZ], [-L.tailTireW * 0.68, L.rTailWheel, L.tailWheelZ], 0.020 * S, matMetal, { embed: 0.02 * S, parent: fuselagePivot });
    const tailWheelPivot = markNamedPart(mountPivotAtLocal('wheel_tail_pivot', fuselagePivot, [0, L.rTailWheel, L.tailWheelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('tail_wheel', tailWheelPivot, { scale: S, wheelR: L.rTailWheel, tireW: L.tailTireW, side: 'l', spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matMetal, caliper: matTrim });

    // ---- 11. HERO ASYMMETRY, NAVIGATION LIGHTS & DORSAL ANTENNAS ----
    // Port (+X) rescue winch hoist boom above left troop door
    const winchHousing = makeMesh('port_rescue_winch', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matArmor);
    winchHousing.position.set(L.bodyHalfW + 0.06 * S, L.roofY - 0.04 * S, bayCenterZ + 0.14 * S);
    const winchHook = makeMesh('port_winch_hook', makeRoundedBox(0.06 * S, 0.10 * S, 0.06 * S, 0.015 * S, 1, 2.5), matMetal);
    winchHook.position.set(L.bodyHalfW + 0.12 * S, L.roofY - 0.17 * S, bayCenterZ + 0.14 * S);
    fuselagePivot.add(winchHousing, winchHook);

    // Starboard (-X) forward refueling / pitot sensor probe
    const probeGeo = makeTaperedTube(
        [[-L.bodyHalfW * 0.56, L.bellyY + 0.42 * S, L.cockpitFrontZ], [-L.bodyHalfW * 0.64, L.bellyY + 0.36 * S, L.noseZ + 0.46 * S]],
        [0.036 * S, 0.018 * S], 8, 8
    );
    fuselagePivot.add(makeMesh('stbd_refuel_probe', probeGeo, matMetal));
    probeGeo.dispose();

    // Dorsal SATCOM fin + anti-collision tail beacon + nose formation strips
    const satcomFin = makeMesh('dorsal_satcom_fin', makeRoundedBox(0.045 * S, 0.24 * S, 0.32 * S, 0.012 * S, 1, 2.6), matTrim);
    satcomFin.position.set(0.08 * S, L.roofY - 0.12 * S, L.tailStartZ - 0.54 * S);
    const tailBeacon = makeMesh('tail_top_beacon', makeRoundedBox(0.07 * S, 0.075 * S, 0.09 * S, 0.02 * S, 1, 2.6), matNavPort, false);
    tailBeacon.position.set(0, L.tailFinTopY + 0.02 * S, L.tailTipZ - 0.22 * S);
    const noseSearchlight = makeMesh('nose_searchlight', makeRoundedBox(0.24 * S, 0.08 * S, 0.04 * S, 0.014 * S, 1, 2.6), matAccent, false);
    noseSearchlight.position.set(0, L.bellyY + 0.24 * S, L.noseZ - 0.06 * S);
    fuselagePivot.add(satcomFin, tailBeacon, noseSearchlight);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const formStrip = makeMesh(`formation_strip_${tag}`, makeRoundedBox(0.022 * S, 0.042 * S, 0.38 * S, 0.006 * S, 1, 2.6), matAccent, false);
        formStrip.position.set(sgn * (L.bodyHalfW + 0.008 * S), L.roofY - 0.18 * S, L.cabinRearZ + 0.16 * S);
        fuselagePivot.add(formStrip);
    }

    // ---- 12. HARDWARE SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('driver_seat', fuselagePivot, [0.32 * S, L.bellyY + 0.42 * S, L.cockpitRearZ + 0.32 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', fuselagePivot, [0.54 * S, bayCenterY - 0.16 * S, bayCenterZ + 0.24 * S], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', fuselagePivot, [0.54 * S, bayCenterY - 0.16 * S, bayCenterZ - 0.24 * S], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_3', fuselagePivot, [-0.54 * S, bayCenterY - 0.16 * S, bayCenterZ + 0.24 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_4', fuselagePivot, [-0.54 * S, bayCenterY - 0.16 * S, bayCenterZ - 0.24 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('thruster_fx_1', fuselagePivot, [0.56 * S, L.roofY + 0.12 * S, -1.08 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-0.56 * S, L.roofY + 0.12 * S, -1.08 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('turret_muzzle', sensorPitchPivot, [0.055 * S, 0.01 * S, 0.15 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([fuselageHull, doghouse], { name: 'col_chopper_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addAutoCollider([tailBoom, tailFin], { name: 'col_chopper_tail', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_main_rotor_disc', type: 'box', parentNode: mainRotorPivot,
        center: [0, 0.02 * S, 0], halfExtents: [L.rRotor, 0.08 * S, L.rRotor], layer: 'vehicle'
    });
    if (hasStubWings) {
        addCollider({
            name: 'col_stub_wings', type: 'box', parentNode: fuselagePivot,
            center: [0, L.wingY - 0.18 * S, L.wingZ - 0.10 * S],
            halfExtents: [L.wingSpanHalf, 0.34 * S, 0.48 * S], layer: 'vehicle'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number((L.rRotor * 2).toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.mainGearZ - L.tailWheelZ).toFixed(4))
        }
    });
}