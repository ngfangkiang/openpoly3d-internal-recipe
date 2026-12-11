// Asset: airport_private_jet | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Fuselage Hierarchy
export const meta = {
    id: 'airport_private_jet',
    name: 'Airport Private Jet',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flyable_aircraft', 'openable_doors'],
    sceneTags: ['aircraft', 'private_jet', 'business_jet', 'airport', 'aviation', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'executive_pearl', options: ['executive_pearl', 'midnight_obsidian', 'royal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 7.4, min: 6.4, max: 8.6, step: 0.2 },
        hasWinglets: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Executive Pearl', values: { colorway: 'executive_pearl', accentColor: '', wingSpan: 7.4, hasWinglets: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Light Jet', values: { colorway: 'royal_cobalt', accentColor: '', wingSpan: 6.4, hasWinglets: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Long-Range Boarding', values: { colorway: 'executive_pearl', accentColor: '#D4A24C', wingSpan: 8.6, hasWinglets: true, openAmount: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Charter', values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', wingSpan: 7.6, hasWinglets: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Charter Open', values: { colorway: 'royal_cobalt', accentColor: '#FF9E2C', wingSpan: 7.0, hasWinglets: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_baggage_tug', 'airport_control_tower', 'airport_boarding_stairs', 'airport_fuel_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        buildVehicleWheel, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['executive_pearl', 'midnight_obsidian', 'royal_cobalt'], 'executive_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 6.4, 8.6, 7.4);
    const hasWinglets = options.hasWinglets !== undefined ? Boolean(options.hasWinglets) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, hasWinglets, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        executive_pearl: { body: '#F1F5FA', belly: '#2B3340', stripe: '#C99B3B', trim: '#232933', chrome: '#DCE4EC', interior: '#C7A982', light: '#FFF3D6', cabinGlow: '#FFB84D' },
        midnight_obsidian: { body: '#272D37', belly: '#181C23', stripe: '#00C8E6', trim: '#1B2028', chrome: '#B8C4D0', interior: '#454D5A', light: '#00E5FF', cabinGlow: '#7AD7FF' },
        royal_cobalt: { body: '#EDF2F8', belly: '#1E3A6E', stripe: '#D4A24C', trim: '#1E2530', chrome: '#D5DEE8', interior: '#B89B74', light: '#FFE4A3', cabinGlow: '#FFA93A' }
    };
    const pal = PALETTES[colorway] || PALETTES.executive_pearl;
    const accentHex = resolveHex(accentColor, pal.stripe);
    const landingLightHex = resolveHex(accentColor, pal.light);
    const cabinGlowHex = pal.cabinGlow;

    const L = strictLayout({
        S,
        fuseLen: 7.8 * S,
        zNose: 4.05 * S,
        zTail: -3.75 * S,
        rFuseX: 0.68 * S,
        rFuseY: 0.72 * S,
        fuseCenterY: 1.48 * S,
        halfSpan: wingSpan * 0.5 * S,
        wingRootZ: 0.25 * S,
        wingRootY: 1.02 * S,
        wingSweepZ: 1.38 * S,
        wingDihedralY: 0.16 * S,
        wingRootChord: 1.88 * S,
        wingTipChord: 0.56 * S,
        finBaseZ: -2.28 * S,
        finHeight: 1.72 * S,
        finSweepZ: 1.12 * S,
        finRootChord: 1.62 * S,
        finTipChord: 0.78 * S,
        hStabHalfSpan: 1.32 * S,
        hStabSweepZ: 0.42 * S,
        engZ: -1.82 * S,
        engX: 1.06 * S,
        engY: 1.62 * S,
        rNacelle: 0.36 * S,
        nacelleLen: 1.56 * S,
        zFrontGear: 2.68 * S,
        zMainGear: -0.36 * S,
        xMainGear: 1.24 * S,
        rNoseWheel: 0.21 * S,
        rMainWheel: 0.29 * S,
        noseTireW: 0.13 * S,
        mainTireW: 0.22 * S,
        doorZ: 1.84 * S,
        doorW: 0.76 * S,
        doorH: 1.04 * S,
        hasWinglets
    });

    const matBody = makeMat('mat_jet_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.20,
        metalness: 0.14, hdrClearcoat: 0.85, microKind: 'panel_lines'
    });
    const matBelly = makeMat('mat_jet_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.30, metalness: 0.22, hdrClearcoat: 0.65
    });
    const matAccent = makeMat('mat_jet_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.24, metalness: 0.34, hdrClearcoat: 0.72
    });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.10, microKind: 'carbon_weave'
    });
    const matChrome = makeMat('mat_jet_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTitanium = makeMat('mat_jet_titanium', 'metal_hardware', {
        color: '#6C7480', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matInterior = makeMat('mat_jet_interior', 'organic_skin', {
        color: pal.interior, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_jet_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jet_rim', 'metal_hardware', {
        color: '#C7D1DC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_jet_rotor', 'metal_hardware', {
        color: '#5C6470', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_jet_caliper', 'primary_surface', {
        color: accentHex, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_jet_glass', 'glass_clear', {
        color: '#6BB8E0', roughness: 0.08, metalness: 0.22, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matCabinWindow = makeMat('mat_jet_cabin_window', 'emissive_core', {
        color: nightMode ? cabinGlowHex : '#223447', roughness: 0.10, metalness: 0.28,
        emissive: cabinGlowHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: '#1D334A', dayEmissiveIntensity: 0.08,
        nightEmissive: cabinGlowHex, nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matLandingLight = makeMat('mat_jet_landing_light', 'emissive_core', {
        color: landingLightHex, roughness: 0.12, metalness: 0.05,
        emissive: landingLightHex, emissiveIntensity: nightMode ? 1.8 : 0.35,
        dayEmissive: landingLightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: landingLightHex, nightEmissiveIntensity: 1.8, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_jet_nav_red', 'emissive_core', {
        color: '#FF2D3E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2D3E', emissiveIntensity: nightMode ? 1.7 : 0.3,
        dayEmissive: '#FF2D3E', dayEmissiveIntensity: 0.3,
        nightEmissive: '#FF2D3E', nightEmissiveIntensity: 1.7, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_jet_nav_green', 'emissive_core', {
        color: '#22E57A', roughness: 0.14, metalness: 0.05,
        emissive: '#22E57A', emissiveIntensity: nightMode ? 1.7 : 0.3,
        dayEmissive: '#22E57A', dayEmissiveIntensity: 0.3,
        nightEmissive: '#22E57A', nightEmissiveIntensity: 1.7, nightUseAccent: false
    });
    const matEngineGlow = makeMat('mat_jet_engine_glow', 'emissive_core', {
        color: '#FF7A29', roughness: 0.22, metalness: 0.10,
        emissive: '#FF7A29', emissiveIntensity: nightMode ? 1.4 : 0.12,
        dayEmissive: '#FF7A29', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FF7A29', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const matTailDecal = makeCanvasDecal('mat_jet_tail_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.72);
        ctx.lineTo(w * 0.92, h * 0.26);
        ctx.lineTo(w * 0.92, h * 0.42);
        ctx.lineTo(w * 0.08, h * 0.84);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.belly;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.86);
        ctx.lineTo(w * 0.92, h * 0.46);
        ctx.lineTo(w * 0.92, h * 0.56);
        ctx.lineTo(w * 0.12, h * 0.94);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = colorway === 'midnight_obsidian' ? '#EEF5FB' : '#1E2530';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N880', w * 0.50, h * 0.28, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.26, metalness: 0.12, transparent: true });

    const matStripeDecal = makeCanvasDecal('mat_jet_stripe_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, h * 0.28, w, h * 0.22);
        ctx.fillStyle = pal.belly;
        ctx.fillRect(0, h * 0.56, w, h * 0.14);
        ctx.fillStyle = colorway === 'midnight_obsidian' ? '#DCE4EC' : '#1E2530';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP-3D EXEC', w * 0.94, h * 0.18, w * 0.48);
    }, { width: 512, height: 128, roughness: 0.24, metalness: 0.14, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.executive_pearl;
        const ax = rHex(applied.accentColor, p.stripe);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_jet_body) matByName.mat_jet_body.color.set(p.body);
        if (matByName.mat_jet_belly) matByName.mat_jet_belly.color.set(p.belly);
        if (matByName.mat_jet_accent) matByName.mat_jet_accent.color.set(ax);
        if (matByName.mat_jet_caliper) matByName.mat_jet_caliper.color.set(ax);
        if (matByName.mat_jet_chrome) matByName.mat_jet_chrome.color.set(p.chrome);
        if (matByName.mat_jet_interior) matByName.mat_jet_interior.color.set(p.interior);
        if (matByName.mat_jet_landing_light) {
            matByName.mat_jet_landing_light.color.set(lx);
            setDayEmissive(matByName.mat_jet_landing_light, lx, 0.35);
            setNightEmissive(matByName.mat_jet_landing_light, lx, 1.8);
        }
        if (matByName.mat_jet_cabin_window) {
            matByName.mat_jet_cabin_window.color.set(applied.nightMode ? p.cabinGlow : '#223447');
            setNightEmissive(matByName.mat_jet_cabin_window, p.cabinGlow, 1.35);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-18, 22], y: [-35, 35], z: [-35, 35] }
    }));

    // 1. Primary Fuselage Loft (+Z nose, -Z tailcone)
    const fusePath = [
        [0, L.fuseCenterY + 0.16 * S, L.zTail],
        [0, L.fuseCenterY + 0.10 * S, -2.55 * S],
        [0, L.fuseCenterY, -1.25 * S],
        [0, L.fuseCenterY, 1.65 * S],
        [0, L.fuseCenterY - 0.08 * S, 2.75 * S],
        [0, L.fuseCenterY - 0.22 * S, 3.55 * S],
        [0, L.fuseCenterY - 0.28 * S, L.zNose]
    ];
    const fuseStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.14 * S, scaleY: 0.16 * S },
        { t: 0.16, profile: 'circle', scaleX: 0.44 * S, scaleY: 0.48 * S },
        { t: 0.34, profile: 'circle', scaleX: L.rFuseX, scaleY: L.rFuseY },
        { t: 0.72, profile: 'circle', scaleX: L.rFuseX, scaleY: L.rFuseY },
        { t: 0.85, profile: 'circle', scaleX: 0.54 * S, scaleY: 0.56 * S },
        { t: 0.94, profile: 'circle', scaleX: 0.26 * S, scaleY: 0.24 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.05 * S, scaleY: 0.05 * S }
    ];
    const fuseGeo = makeLoftSurface(fusePath, fuseStations, {
        tubularSeg: 36, radialSeg: 20, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('fuselage_hull', fuseGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuseGeo.dispose();

    // Belly Wing-Box Fairing & Underbelly Keel
    const bellyFairingGeo = makeLoftSurface(
        [[0, L.fuseCenterY - L.rFuseY + 0.08 * S, -1.35 * S], [0, L.fuseCenterY - L.rFuseY + 0.04 * S, 0.15 * S], [0, L.fuseCenterY - L.rFuseY + 0.08 * S, 1.42 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.44 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.74 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.42 * S }
        ],
        { tubularSeg: 14, radialSeg: 12, closed: true, normalHint: [0, -1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(markNamedPart(makeMesh('belly_wing_fairing', bellyFairingGeo, matBelly)));
    bellyFairingGeo.dispose();

    // Dorsal SATCOM Radome Hump (Hero Asymmetric/Top-Down Detail)
    const radomeGeo = makeLoftSurface(
        [[0, L.fuseCenterY + L.rFuseY - 0.04 * S, -1.05 * S], [0, L.fuseCenterY + L.rFuseY - 0.03 * S, -0.32 * S], [0, L.fuseCenterY + L.rFuseY - 0.04 * S, 0.36 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.06 * S, scaleY: 0.16 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.15 * S, scaleY: 0.26 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.05 * S, scaleY: 0.14 * S }
        ],
        { tubularSeg: 12, radialSeg: 10, closed: true, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(markNamedPart(makeMesh('dorsal_satcom_radome', radomeGeo, matBody)));
    radomeGeo.dispose();

    // Tailcone APU Exhaust Nozzle
    const apuGeo = makeLatheProfile([[0, 0], [0.095 * S, 0.01 * S], [0.11 * S, 0.18 * S], [0.075 * S, 0.20 * S], [0, 0.16 * S]], 12);
    apuGeo.rotateX(-Math.PI * 0.5);
    const apuMesh = makeMesh('tail_apu_exhaust', apuGeo, matTitanium);
    apuMesh.position.set(0, L.fuseCenterY + 0.16 * S, L.zTail - 0.04 * S);
    fuselagePivot.add(apuMesh);
    apuGeo.dispose();

    // 2. Cockpit Windshield Assembly & Interior Glare Shield
    const cockpitCrown = makeMesh('cockpit_visor_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.34 * S, 0.96 * S, 0.12 * S, 2, 2.4)), matTrim);
    cockpitCrown.position.set(0, L.fuseCenterY + 0.14 * S, 2.74 * S);
    cockpitCrown.rotation.x = 0.26;
    fuselagePivot.add(cockpitCrown);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frontPane = makeMesh(`cockpit_windshield_${tag}`, makeRoundedBox(0.36 * S, 0.26 * S, 0.04 * S, 0.016 * S, 2, 2.6), matGlass, false);
        frontPane.position.set(sgn * 0.20 * S, L.fuseCenterY + 0.14 * S, 3.16 * S);
        frontPane.rotation.set(-0.52, sgn * 0.36, sgn * 0.12);

        const sidePane = makeMesh(`cockpit_side_window_${tag}`, makeRoundedBox(0.04 * S, 0.24 * S, 0.44 * S, 0.014 * S, 2, 2.6), matGlass, false);
        sidePane.position.set(sgn * 0.47 * S, L.fuseCenterY + 0.15 * S, 2.74 * S);
        sidePane.rotation.set(0.08, sgn * 0.24, -sgn * 0.20);

        const wiper = makeMesh(`cockpit_wiper_${tag}`, makeRoundedBox(0.18 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5), matTrim);
        wiper.position.set(sgn * 0.18 * S, L.fuseCenterY + 0.04 * S, 3.24 * S);
        wiper.rotation.set(-0.48, sgn * 0.36, sgn * 0.16);
        fuselagePivot.add(frontPane, sidePane, wiper);
    }

    const centerPost = makeMesh('cockpit_center_post', makeRoundedBox(0.048 * S, 0.30 * S, 0.06 * S, 0.012 * S, 1, 2.5), matTrim);
    centerPost.position.set(0, L.fuseCenterY + 0.15 * S, 3.20 * S);
    centerPost.rotation.x = -0.56;
    fuselagePivot.add(centerPost);

    // 3. Recessed Luxury Oval Cabin Windows (5 per side) + Starboard Emergency Exit Frame
    const winBezelGeo = makeRoundedBox(0.045 * S, 0.24 * S, 0.31 * S, 0.08 * S, 2, 2.2);
    const winPaneGeo = makeRoundedBox(0.025 * S, 0.19 * S, 0.26 * S, 0.065 * S, 2, 2.2);
    const cabinWinZs = [1.02 * S, 0.42 * S, -0.18 * S, -0.78 * S, -1.38 * S];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, wz] of cabinWinZs.entries()) {
            const bezel = makeMesh(`cabin_win_bezel_${tag}_${idx + 1}`, winBezelGeo, matChrome);
            bezel.position.set(sgn * (L.rFuseX - 0.012 * S), L.fuseCenterY + 0.10 * S, wz);
            const pane = makeMesh(`cabin_win_glass_${tag}_${idx + 1}`, winPaneGeo, matCabinWindow, false);
            pane.position.set(sgn * (L.rFuseX + 0.006 * S), L.fuseCenterY + 0.10 * S, wz);
            fuselagePivot.add(bezel, pane);
        }
    }
    winBezelGeo.dispose();
    winPaneGeo.dispose();

    const emergFrame = makeMesh('starboard_exit_frame', makeRecessedPanel(0.04 * S, 0.62 * S, 0.46 * S, 0.028 * S, 0.016 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    emergFrame.position.set(-(L.rFuseX - 0.01 * S), L.fuseCenterY + 0.06 * S, 0.12 * S);
    fuselagePivot.add(emergFrame);

    // 4. Port-Side (+X) Articulated Airstair Boarding Door & Recessed Vestibule
    const vestibule = makeMesh('cabin_door_vestibule', makeRecessedPanel(0.18 * S, L.doorH, L.doorW, 0.045 * S, 0.14 * S, 0.012 * S, { upAxis: '+x' }), matInterior);
    vestibule.position.set(L.rFuseX - 0.08 * S, L.fuseCenterY - 0.02 * S, L.doorZ);
    fuselagePivot.add(vestibule);

    const doorSillY = L.fuseCenterY - 0.02 * S - L.doorH * 0.5;
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', fuselagePivot, [L.rFuseX - 0.01 * S, doorSillY, L.doorZ], {
        role: 'boarding_airstair', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-92, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOpenRad = -openAmount * (Math.PI * 0.46);
    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, 0, doorOpenRad] });

    const doorPanel = markNamedPart(makeMesh('airstair_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.doorH - 0.04 * S, L.doorW - 0.04 * S, 0.02 * S, 2, 2.4)), matBody));
    doorPanel.position.set(0.02 * S, (L.doorH - 0.04 * S) * 0.5, 0);
    const doorLiner = makeMesh('airstair_inner_liner', makeRoundedBox(0.024 * S, L.doorH - 0.10 * S, L.doorW - 0.10 * S, 0.012 * S, 1, 2.4), matInterior);
    doorLiner.position.set(-0.018 * S, (L.doorH - 0.04 * S) * 0.5, 0);
    const doorHandle = makeMesh('airstair_outer_handle', makeRoundedBox(0.028 * S, 0.06 * S, 0.16 * S, 0.01 * S, 1, 2.5), matChrome);
    doorHandle.position.set(0.055 * S, L.doorH * 0.52, 0.18 * S);
    doorLOffset.add(doorPanel, doorLiner, doorHandle);

    const stepGeo = makeRoundedBox(0.11 * S, 0.028 * S, L.doorW - 0.18 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const step = makeMesh(`airstair_step_${i + 1}`, stepGeo, matTrim);
        step.position.set(-0.065 * S, (0.18 + i * 0.22) * S, 0);
        doorLOffset.add(step);
    }
    stepGeo.dispose();

    for (const sgnZ of [-1, 1]) {
        const railTag = sgnZ > 0 ? 'fwd' : 'aft';
        makeStrutBetween(`airstair_rail_${railTag}`, [-0.14 * S, 0.08 * S, sgnZ * (L.doorW * 0.38)], [-0.14 * S, L.doorH - 0.12 * S, sgnZ * (L.doorW * 0.38)], 0.014 * S, matChrome, { parent: doorLOffset });
        makeStrutBetween(`airstair_post_top_${railTag}`, [-0.02 * S, L.doorH - 0.14 * S, sgnZ * (L.doorW * 0.38)], [-0.14 * S, L.doorH - 0.12 * S, sgnZ * (L.doorW * 0.38)], 0.012 * S, matChrome, { parent: doorLOffset });
    }

    // 5. Swept Main Wings, Blended Winglets & Articulated Ailerons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPath = [
            [sgn * (L.rFuseX * 0.65), L.wingRootY, L.wingRootZ],
            [sgn * (L.halfSpan * 0.48), L.wingRootY + L.wingDihedralY * 0.45, L.wingRootZ - L.wingSweepZ * 0.45],
            [sgn * L.halfSpan, L.wingRootY + L.wingDihedralY, L.wingRootZ - L.wingSweepZ]
        ];
        const wingStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.24 * S, chord: L.wingRootChord },
            { t: 0.48, profile: 'airfoil', thickness: 0.15 * S, chord: L.wingRootChord * 0.62 },
            { t: 1.0, profile: 'airfoil', thickness: 0.075 * S, chord: L.wingTipChord }
        ];
        const wingGeo = makeLoftSurface(wingPath, wingStations, {
            tubularSeg: 18, radialSeg: 14, closed: true, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
        });
        fuselagePivot.add(markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody)));
        wingGeo.dispose();

        // Wing Root Leading-Edge Landing Light
        const rootLight = makeMesh(`wing_root_light_${side}`, makeRoundedBox(0.22 * S, 0.075 * S, 0.06 * S, 0.02 * S, 1, 2.5), matLandingLight, false);
        rootLight.position.set(sgn * (L.rFuseX + 0.24 * S), L.wingRootY + 0.01 * S, L.wingRootZ + L.wingRootChord * 0.44);
        rootLight.rotation.y = -sgn * 0.32;
        fuselagePivot.add(rootLight);

        // Flap Track Fairings (3 per wing, visible in back-3/4 and underside)
        for (let f = 0; f < 3; f++) {
            const frac = 0.26 + f * 0.22;
            const fx = sgn * (L.rFuseX * 0.65 + (L.halfSpan - L.rFuseX * 0.65) * frac);
            const fy = L.wingRootY + L.wingDihedralY * frac - 0.08 * S;
            const fz = L.wingRootZ - L.wingSweepZ * frac - (L.wingRootChord * (1 - frac * 0.55)) * 0.38;
            const fairing = makeMesh(`flap_fairing_${side}_${f + 1}`, makeRoundedBox(0.07 * S, 0.075 * S, 0.38 * S, 0.024 * S, 1, 2.4), matBelly);
            fairing.position.set(fx, fy, fz);
            fuselagePivot.add(fairing);
        }

        // Articulated Aileron
        const ailX = sgn * (L.halfSpan * 0.72);
        const ailY = L.wingRootY + L.wingDihedralY * 0.72;
        const ailZ = L.wingRootZ - L.wingSweepZ * 0.72 - 0.34 * S;
        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [ailX, ailY, ailZ], {
            role: 'control_surface_aileron', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const ailOffset = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [0, -sgn * 0.28, sgn * 0.04] });
        const ailMesh = makeMesh(`aileron_blade_${side}`, makeRoundedBox(L.halfSpan * 0.32, 0.048 * S, 0.22 * S, 0.012 * S, 1, 2.5), matAccent);
        ailMesh.position.set(0, 0, -0.09 * S);
        ailOffset.add(ailMesh);

        // Wingtip Nav Light + Optional Blended Winglet
        const tipX = sgn * L.halfSpan;
        const tipY = L.wingRootY + L.wingDihedralY;
        const tipZ = L.wingRootZ - L.wingSweepZ;
        const navPod = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.065 * S, 0.055 * S, 0.14 * S, 0.02 * S, 1, 2.6), side === 'l' ? matNavRed : matNavGreen, false);
        navPod.position.set(tipX + sgn * 0.01 * S, tipY + 0.01 * S, tipZ + 0.12 * S);
        fuselagePivot.add(navPod);

        if (L.hasWinglets) {
            const wingletPath = [
                [tipX - sgn * 0.02 * S, tipY - 0.01 * S, tipZ],
                [tipX + sgn * 0.12 * S, tipY + 0.34 * S, tipZ - 0.18 * S],
                [tipX + sgn * 0.22 * S, tipY + 0.72 * S, tipZ - 0.42 * S]
            ];
            const wingletStations = [
                { t: 0.0, profile: 'airfoil', thickness: 0.068 * S, chord: L.wingTipChord * 0.96 },
                { t: 0.5, profile: 'airfoil', thickness: 0.052 * S, chord: L.wingTipChord * 0.72 },
                { t: 1.0, profile: 'airfoil', thickness: 0.036 * S, chord: L.wingTipChord * 0.44 }
            ];
            const wingletGeo = makeLoftSurface(wingletPath, wingletStations, {
                tubularSeg: 10, radialSeg: 10, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
            });
            fuselagePivot.add(markNamedPart(makeMesh(`blended_winglet_${side}`, wingletGeo, matAccent)));
            wingletGeo.dispose();
        }
    }

    // 6. T-Tail Empennage (Swept Vertical Fin, Swept Rudder, High Horizontal Stabilizer & Elevators)
    const finBaseY = L.fuseCenterY + 0.42 * S;
    const finTopY = finBaseY + L.finHeight;
    const finPath = [
        [0, finBaseY, L.finBaseZ],
        [0, finBaseY + L.finHeight * 0.52, L.finBaseZ - L.finSweepZ * 0.52],
        [0, finTopY, L.finBaseZ - L.finSweepZ]
    ];
    const finStations = [
        { t: 0.0, profile: 'airfoil', thickness: 0.18 * S, chord: L.finRootChord },
        { t: 0.5, profile: 'airfoil', thickness: 0.14 * S, chord: (L.finRootChord + L.finTipChord) * 0.5 },
        { t: 1.0, profile: 'airfoil', thickness: 0.11 * S, chord: L.finTipChord }
    ];
    const finGeo = makeLoftSurface(finPath, finStations, {
        tubularSeg: 14, radialSeg: 12, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
    });
    const finMesh = markNamedPart(makeMesh('vertical_tail_fin', finGeo, matBody));
    fuselagePivot.add(finMesh);
    finGeo.dispose();

    // Tail Livery Decals (sized <= 0.55 * local fin chord to stay strictly inside swept silhouette)
    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`tail_livery_${face === '+x' ? 'l' : 'r'}`, finMesh, matTailDecal, [0.64 * S, 0.64 * S], {
            face, surfaceOffset: 0.005 * S, offsetUV: [0.06 * S, 0.04 * S], conformToSurface: 'auto', parent: fuselagePivot
        });
        mountSurfaceDecal(`fuselage_stripe_${face === '+x' ? 'l' : 'r'}`, fuselageMesh, matStripeDecal, [3.10 * S, 0.28 * S], {
            face, surfaceOffset: 0.005 * S, offsetUV: [0.10 * S, -0.14 * S], conformToSurface: 'auto', parent: fuselagePivot
        });
    }

    // Swept Rudder aligned to Fin Trailing Edge
    const finTrailingSweepRad = Math.atan2(L.finSweepZ - (L.finRootChord - L.finTipChord) * 0.45, L.finHeight);
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, finBaseY + L.finHeight * 0.48, L.finBaseZ - L.finSweepZ * 0.48 - 0.48 * S], {
        role: 'control_surface_rudder', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-finTrailingSweepRad, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', makeRoundedBox(0.08 * S, L.finHeight * 0.78, 0.26 * S, 0.018 * S, 1, 2.5), matAccent);
    rudderBlade.position.set(0, 0, -0.10 * S);
    rudderOffset.add(rudderBlade);

    // T-Tail Fairing Bullet & High Horizontal Stabilizers
    const bulletGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.14 * S], [0.12 * S, 0.72 * S], [0.07 * S, 0.96 * S], [0, 1.04 * S]], 12);
    bulletGeo.rotateX(Math.PI * 0.5);
    const bulletMesh = makeMesh('tail_bullet_fairing', bulletGeo, matBelly);
    bulletMesh.position.set(0, finTopY + 0.02 * S, L.finBaseZ - L.finSweepZ - 0.52 * S);
    fuselagePivot.add(bulletMesh);
    bulletGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hStabPath = [
            [0, finTopY + 0.02 * S, L.finBaseZ - L.finSweepZ + 0.04 * S],
            [sgn * L.hStabHalfSpan, finTopY - 0.04 * S, L.finBaseZ - L.finSweepZ - L.hStabSweepZ]
        ];
        const hStabStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.72 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.06 * S, chord: 0.36 * S }
        ];
        const hStabGeo = makeLoftSurface(hStabPath, hStabStations, {
            tubularSeg: 10, radialSeg: 10, closed: true, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
        });
        fuselagePivot.add(markNamedPart(makeMesh(`horiz_stab_${side}`, hStabGeo, matBody)));
        hStabGeo.dispose();

        const elevPivot = markNamedPart(mountPivotAtLocal(`elevator_${side}_pivot`, fuselagePivot, [sgn * L.hStabHalfSpan * 0.54, finTopY - 0.01 * S, L.finBaseZ - L.finSweepZ - L.hStabSweepZ * 0.54 - 0.24 * S], {
            role: 'control_surface_elevator', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const elevOffset = makeOffsetGroup(elevPivot, `elevator_${side}_offset`, { rot: [0, -sgn * 0.28, 0] });
        const elevBlade = makeMesh(`elevator_blade_${side}`, makeRoundedBox(L.hStabHalfSpan * 0.72, 0.042 * S, 0.16 * S, 0.01 * S, 1, 2.5), matAccent);
        elevBlade.position.set(0, 0, -0.06 * S);
        elevOffset.add(elevBlade);
    }

    // 7. Twin Rear-Mounted Turbofan Engines with Spinning Fans
    const nacelleProfile = [
        [L.rNacelle * 0.80, 0.0],
        [L.rNacelle * 0.94, 0.06 * S],
        [L.rNacelle * 1.04, 0.34 * S],
        [L.rNacelle * 1.00, L.nacelleLen * 0.68],
        [L.rNacelle * 0.84, L.nacelleLen * 0.96],
        [L.rNacelle * 0.74, L.nacelleLen],
        [L.rNacelle * 0.64, L.nacelleLen * 0.88],
        [L.rNacelle * 0.74, 0.14 * S],
        [L.rNacelle * 0.80, 0.0]
    ];
    const nacelleGeo = makeLatheProfile(nacelleProfile, 20);
    nacelleGeo.rotateX(-Math.PI * 0.5);

    const lipGeo = makeLatheProfile([
        [L.rNacelle * 0.78, 0.0],
        [L.rNacelle * 0.95, 0.03 * S],
        [L.rNacelle * 0.98, 0.12 * S],
        [L.rNacelle * 0.82, 0.12 * S],
        [L.rNacelle * 0.78, 0.0]
    ], 20);
    lipGeo.rotateX(-Math.PI * 0.5);

    const coneGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.04 * S], [0.06 * S, 0.26 * S], [0, 0.30 * S]], 12);
    coneGeo.rotateX(-Math.PI * 0.5);

    const spinnerGeo = makeLatheProfile([[0, 0], [0.095 * S, 0.02 * S], [0.08 * S, 0.12 * S], [0, 0.18 * S]], 12);
    spinnerGeo.rotateX(Math.PI * 0.5);

    const fanBladeGeo = makeRoundedBox(0.055 * S, L.rNacelle * 0.68, 0.018 * S, 0.006 * S, 1, 2.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ex = sgn * L.engX;
        const pylon = makeMesh(`engine_pylon_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.12 * S, 0.92 * S, 0.024 * S, 2, 2.4)), matBelly);
        pylon.position.set(sgn * (L.rFuseX * 0.78), L.engY - 0.04 * S, L.engZ - 0.08 * S);
        pylon.rotation.z = sgn * 0.16;

        const nacelle = markNamedPart(makeMesh(`engine_nacelle_${side}`, nacelleGeo, matBody));
        nacelle.position.set(ex, L.engY, L.engZ + L.nacelleLen * 0.5);

        const intakeLip = makeMesh(`engine_intake_lip_${side}`, lipGeo, matChrome);
        intakeLip.position.set(ex, L.engY, L.engZ + L.nacelleLen * 0.5 + 0.02 * S);

        const exhaustCone = makeMesh(`engine_exhaust_cone_${side}`, coneGeo, matTitanium);
        exhaustCone.position.set(ex, L.engY, L.engZ - L.nacelleLen * 0.44);

        const glowCore = makeMesh(`engine_core_glow_${side}`, makeRoundedBox(L.rNacelle * 0.82, L.rNacelle * 0.82, 0.04 * S, 0.12 * S, 2, 2.2), matEngineGlow, false);
        glowCore.position.set(ex, L.engY, L.engZ - L.nacelleLen * 0.34);

        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${side}_pivot`, fuselagePivot, [ex, L.engY, L.engZ + L.nacelleLen * 0.34], {
            role: 'turbine_fan', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 380, spinAxis: 'z' }
        }));
        const spinner = makeMesh(`fan_spinner_${side}`, spinnerGeo, matChrome);
        spinner.position.set(0, 0, -0.02 * S);
        fanPivot.add(spinner);
        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2;
            const blade = makeMesh(`fan_blade_${side}_${b + 1}`, fanBladeGeo, matTitanium);
            blade.position.set(Math.cos(ang) * L.rNacelle * 0.36, Math.sin(ang) * L.rNacelle * 0.36, 0);
            blade.rotation.set(0, 0.32, ang - Math.PI * 0.5);
            fanPivot.add(blade);
        }
        fuselagePivot.add(pylon, nacelle, intakeLip, exhaustCone, glowCore);
    }
    nacelleGeo.dispose();
    lipGeo.dispose();
    coneGeo.dispose();
    spinnerGeo.dispose();
    fanBladeGeo.dispose();

    // 8. Tricycle Landing Gear (Nose Dual-Wheel + Main Wing-Root Gear, Zero Tire Clipping)
    const noseBayY = L.fuseCenterY - L.rFuseY + 0.14 * S;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, noseBayY, L.zFrontGear], {
        role: 'landing_gear_retract', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 92] }
    }));
    const noseDropY = L.rNoseWheel - noseBayY;
    makeStrutBetween('nose_oleo_strut', [0, 0.04 * S, 0], [0, noseDropY + 0.09 * S, 0], [0.052 * S, 0.040 * S], matChrome, { parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, 0.02 * S, -0.26 * S], [0, noseDropY * 0.52, 0], 0.026 * S, matTrim, { parent: gearFrontPivot });
    makeStrutBetween('nose_fork_yoke', [0, noseDropY + 0.10 * S, 0], [0, noseDropY, 0], 0.036 * S, matTrim, { parent: gearFrontPivot });
    makeStrutBetween('nose_axle_bar', [-0.14 * S, noseDropY, 0], [0.14 * S, noseDropY, 0], 0.028 * S, matChrome, { parent: gearFrontPivot });

    const noseLamp = makeMesh('nose_taxi_light', makeRoundedBox(0.085 * S, 0.065 * S, 0.045 * S, 0.018 * S, 1, 2.5), matLandingLight, false);
    noseLamp.position.set(0, noseDropY * 0.56, 0.065 * S);
    gearFrontPivot.add(noseLamp);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, noseDropY, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nwHolder = makeOffsetGroup(wheelFrontPivot, `nose_wheel_holder_${side}`, { pos: [sgn * 0.11 * S, 0, 0] });
        buildVehicleWheel(`wheel_nose_${side}`, nwHolder, {
            scale: S, wheelR: L.rNoseWheel, tireW: L.noseTireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        const bayDoor = makeMesh(`nose_gear_door_${side}`, makeRoundedBox(0.025 * S, 0.24 * S, 0.56 * S, 0.008 * S, 1, 2.5), matBelly);
        bayDoor.position.set(sgn * 0.20 * S, noseBayY - 0.10 * S, L.zFrontGear - 0.04 * S);
        bayDoor.rotation.z = sgn * 0.14;
        fuselagePivot.add(bayDoor);
    }

    const mainBayY = L.wingRootY - 0.04 * S;
    const mainDropY = L.rMainWheel - mainBayY;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.xMainGear, mainBayY, L.zMainGear], {
            role: 'landing_gear_retract', order: 'XYZ', axes: ['z'], limitsDeg: side === 'l' ? { z: [-86, 0] } : { z: [0, 86] }
        }));
        makeStrutBetween(`main_oleo_strut_${side}`, [0, 0.05 * S, 0], [0, mainDropY + 0.04 * S, 0], [0.062 * S, 0.046 * S], matChrome, { parent: gearPivot });
        makeStrutBetween(`main_side_brace_${side}`, [-sgn * 0.34 * S, 0.02 * S, 0.06 * S], [0, mainDropY * 0.54, 0], 0.028 * S, matTrim, { parent: gearPivot });
        makeStrutBetween(`main_axle_stub_${side}`, [0, mainDropY, 0], [sgn * 0.16 * S, mainDropY, 0], 0.036 * S, matChrome, { parent: gearPivot });

        const gearDoor = makeMesh(`main_gear_door_${side}`, makeRoundedBox(0.028 * S, 0.44 * S, 0.52 * S, 0.008 * S, 1, 2.5), matBelly);
        gearDoor.position.set(sgn * 0.09 * S, mainDropY * 0.42, 0);
        gearPivot.add(gearDoor);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [sgn * 0.14 * S, mainDropY, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_main_${side}`, wPivot, {
            scale: S, wheelR: L.rMainWheel, tireW: L.mainTireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }

    // 9. Tertiary Aviation Details (Beacons, VHF Blade Antennas, Pitot Probes)
    const beaconGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.01 * S], [0.048 * S, 0.05 * S], [0, 0.075 * S]], 10);
    const dorsalBeacon = makeMesh('dorsal_anti_collision_beacon', beaconGeo, matNavRed, false);
    dorsalBeacon.position.set(0, L.fuseCenterY + L.rFuseY - 0.01 * S, 0.72 * S);
    const ventralBeacon = makeMesh('ventral_anti_collision_beacon', beaconGeo, matNavRed, false);
    ventralBeacon.position.set(0, L.fuseCenterY - L.rFuseY - 0.14 * S, -0.18 * S);
    ventralBeacon.rotation.x = Math.PI;
    fuselagePivot.add(dorsalBeacon, ventralBeacon);
    beaconGeo.dispose();

    const vhfGeo = makeTaperedTube([[0, 0, 0], [0, -0.22 * S, -0.14 * S]], [0.024 * S, 0.014 * S], 6, 8, { profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1] });
    const vhfFwd = makeMesh('vhf_antenna_fwd', vhfGeo, matTrim);
    vhfFwd.position.set(0.08 * S, L.fuseCenterY - L.rFuseY + 0.02 * S, 1.88 * S);
    const vhfAft = makeMesh('vhf_antenna_aft', vhfGeo, matTrim);
    vhfAft.position.set(-0.08 * S, L.fuseCenterY - L.rFuseY + 0.04 * S, -1.72 * S);
    fuselagePivot.add(vhfFwd, vhfAft);
    vhfGeo.dispose();

    for (const sgn of [-1, 1]) {
        const pitot = makeMesh(`pitot_probe_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.018 * S, 0.16 * S, 0.006 * S, 1, 2.5), matChrome);
        pitot.position.set(sgn * 0.44 * S, L.fuseCenterY - 0.12 * S, 3.04 * S);
        fuselagePivot.add(pitot);
    }

    // 10. Sockets & Analytical Colliders (OBB Wings + Fuselage + Tail Fin)
    addSocket('driver_seat', fuselagePivot, [0.22 * S, L.fuseCenterY - 0.16 * S, 2.58 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', fuselagePivot, [0.28 * S, L.fuseCenterY - 0.16 * S, 0.72 * S], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', fuselagePivot, [-0.28 * S, L.fuseCenterY - 0.16 * S, -0.48 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('thruster_fx_1', fuselagePivot, [L.engX, L.engY, L.engZ - L.nacelleLen * 0.52], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-L.engX, L.engY, L.engZ - L.nacelleLen * 0.52], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_jet_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, L.fuseCenterY, 0.15 * S], halfExtents: [L.rFuseX * 1.05, L.rFuseY * 1.05, L.fuseLen * 0.49], layer: 'vehicle'
    });
    const wingSweepAngle = Math.atan2(L.wingSweepZ, L.halfSpan - L.rFuseX * 0.65);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_jet_wing_${side}`, type: 'box', parentNode: fuselagePivot,
            center: [sgn * (L.halfSpan * 0.55), L.wingRootY + L.wingDihedralY * 0.5, L.wingRootZ - L.wingSweepZ * 0.5],
            rot: [0, -sgn * wingSweepAngle, sgn * 0.04],
            halfExtents: [L.halfSpan * 0.46, 0.14 * S, 0.62 * S], layer: 'vehicle'
        });
    }
    addCollider({
        name: 'col_jet_tail_fin', type: 'box', parentNode: fuselagePivot,
        center: [0, finBaseY + L.finHeight * 0.5, L.finBaseZ - L.finSweepZ * 0.5],
        halfExtents: [0.16 * S, L.finHeight * 0.5, 0.85 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number((L.halfSpan * 2).toFixed(4)),
            wheelRadius: Number(L.rMainWheel.toFixed(4)),
            wheelbase: Number((L.zFrontGear - L.zMainGear).toFixed(4))
        }
    });
}