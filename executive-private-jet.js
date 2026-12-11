// Asset: executive_private_jet | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero-Stylized Twin-Engine T-Tail Business Jet
export const meta = {
    id: 'executive_private_jet',
    name: 'Executive Private Jet',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_airstair', 'retractable_gear'],
    sceneTags: ['aircraft', 'private_jet', 'business_jet', 'airport', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pearl_gold', options: ['pearl_gold', 'midnight_sapphire', 'crimson_executive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 7.4, min: 6.4, max: 8.6, step: 0.2 },
        hasWinglets: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pearl Gold Flagship', values: { colorway: 'pearl_gold', accentColor: '', wingSpan: 7.4, hasWinglets: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Charter Jet', values: { colorway: 'crimson_executive', accentColor: '', wingSpan: 6.4, hasWinglets: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Ultra-Long VIP Boarding', values: { colorway: 'pearl_gold', accentColor: '#D4A24C', wingSpan: 8.6, hasWinglets: true, openAmount: 0.9, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Tarmac Departure', values: { colorway: 'midnight_sapphire', accentColor: '#00E5FF', wingSpan: 7.6, hasWinglets: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Raked-Tip Open', values: { colorway: 'crimson_executive', accentColor: '#FF9E2C', wingSpan: 7.0, hasWinglets: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_boarding_stair_truck', 'airport_fuel_tanker', 'airport_control_tower', 'vip_tarmac_sedan'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, buildVehicleWheel, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pearl_gold', 'midnight_sapphire', 'crimson_executive'], 'pearl_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanVal = clamp(options.wingSpan, 6.4, 8.6, 7.4);
    const hasWinglets = options.hasWinglets !== undefined ? Boolean(options.hasWinglets) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanVal, hasWinglets, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pearl_gold: { body: '#F2F5F9', accent: '#C99B3B', trim: '#282E38', cabin: '#E8D8C3', glow: '#FFBE6B', tailCode: 'N-880G' },
        midnight_sapphire: { body: '#1F2C44', accent: '#3E8EDE', trim: '#161B24', cabin: '#D6DEE8', glow: '#00E5FF', tailCode: 'N-901S' },
        crimson_executive: { body: '#EEF2F6', accent: '#B8323E', trim: '#252932', cabin: '#E6D6C8', glow: '#FF9E2C', tailCode: 'N-770X' }
    };
    const pal = PALETTES[colorway] || PALETTES.pearl_gold;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fuselageLen: 7.80 * S,
        fuseRx: 0.68 * S,
        fuseRy: 0.72 * S,
        fuseCy: 1.38 * S,
        noseTipZ: 3.82 * S,
        tailTipZ: -3.98 * S,
        wingSpan: wingSpanVal * S,
        halfSpan: wingSpanVal * 0.5 * S,
        wingRootY: 0.96 * S,
        wingRootZ: 0.28 * S,
        wingTipY: 1.24 * S,
        wingTipZ: -1.48 * S,
        wingRootChord: 1.72 * S,
        wingTipChord: 0.54 * S,
        wingRootThick: 0.21 * S,
        wingTipThick: 0.085 * S,
        rWheelMain: 0.24 * S,
        tireWMain: 0.14 * S,
        rWheelNose: 0.19 * S,
        tireWNose: 0.11 * S,
        noseGearZ: 2.52 * S,
        mainGearZ: -0.34 * S,
        mainGearX: 1.12 * S,
        engX: 1.12 * S,
        engY: 1.62 * S,
        engZ: -1.96 * S,
        rNacelle: 0.31 * S,
        engLen: 1.56 * S,
        tailBaseY: 1.88 * S,
        tailTopY: 3.58 * S,
        tailRootZ: -2.55 * S,
        tailTopZ: -3.68 * S,
        hStabHalfSpan: 1.46 * S,
        doorZ: 1.56 * S,
        doorW: 0.64 * S,
        doorH: 0.96 * S,
        doorBotY: 0.86 * S
    });

    const matBody = makeMat('mat_jet_body', 'primary_surface', {
        color: pal.body, roughness: 0.20, metalness: 0.14, hdrClearcoat: 0.84, hdrClearcoatRoughness: 0.12, microKind: 'panel_lines'
    });
    const matAccent = makeMat('mat_jet_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.28, metalness: 0.42, hdrMetalness: 0.78, hdrClearcoat: 0.55
    });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matChrome = makeMat('mat_jet_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSteel = makeMat('mat_jet_steel', 'metal_hardware', {
        color: '#7A8492', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTire = makeMat('mat_jet_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jet_rim', 'metal_hardware', {
        color: '#C6D0DA', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_jet_caliper', 'metal_hardware', {
        color: '#4E5663', roughness: 0.36, metalness: 0.48, aoAxis: 'radial_x'
    });
    const matCabin = makeMat('mat_jet_cabin', 'cloth_accent', {
        color: pal.cabin, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_jet_glass', 'glass_clear', {
        color: '#76B8DC', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matLandingLight = makeMat('mat_jet_landing_light', 'emissive_core', {
        color: '#FFF6DE', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6DE', emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: '#FFF6DE', dayEmissiveIntensity: 0.30, nightEmissive: '#FFF6DE', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matNavPort = makeMat('mat_jet_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_jet_nav_stbd', 'emissive_core', {
        color: '#22E56B', roughness: 0.12, metalness: 0.05,
        emissive: '#22E56B', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#22E56B', dayEmissiveIntensity: 0.28, nightEmissive: '#22E56B', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_jet_cabin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const tailDecalMat = makeCanvasDecal('decal_jet_tail', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.10, h * 0.72);
        ctx.lineTo(w * 0.88, h * 0.22);
        ctx.lineTo(w * 0.92, h * 0.36);
        ctx.lineTo(w * 0.14, h * 0.84);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.86);
        ctx.lineTo(w * 0.92, h * 0.40);
        ctx.lineTo(w * 0.94, h * 0.48);
        ctx.lineTo(w * 0.18, h * 0.92);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = colorway === 'midnight_sapphire' ? '#F2F5F9' : '#1E242E';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.tailCode, w * 0.50, h * 0.22, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.18, transparent: true });

    const cheatlineDecalMat = makeCanvasDecal('decal_jet_cheatline', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, h * 0.32, w, h * 0.24);
        ctx.fillStyle = '#282E38';
        ctx.fillRect(0, h * 0.62, w, h * 0.10);
    }, { width: 512, height: 128, roughness: 0.26, metalness: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pearl_gold;
        const ax = rHex(applied.accentColor, p.accent);
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jet_body) matByName.mat_jet_body.color.set(p.body);
        if (matByName.mat_jet_accent) matByName.mat_jet_accent.color.set(ax);
        if (matByName.mat_jet_trim) matByName.mat_jet_trim.color.set(p.trim);
        if (matByName.mat_jet_cabin) matByName.mat_jet_cabin.color.set(p.cabin);
        if (matByName.mat_jet_cabin_glow) {
            matByName.mat_jet_cabin_glow.color.set(gx);
            setDayEmissive(matByName.mat_jet_cabin_glow, gx, 0.18);
            setNightEmissive(matByName.mat_jet_cabin_glow, gx, 1.25);
        }
    });

    // 1. Single-Root Kinematic Hierarchy
    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 2. Sculpted Executive Fuselage Loft (10 stations along +Z)
    const fusePath = [
        [0, L.fuseCy + 0.10 * S, L.tailTipZ],
        [0, L.fuseCy + 0.06 * S, -3.10 * S],
        [0, L.fuseCy + 0.02 * S, -2.05 * S],
        [0, L.fuseCy, -1.10 * S],
        [0, L.fuseCy, 1.45 * S],
        [0, L.fuseCy - 0.01 * S, 2.15 * S],
        [0, L.fuseCy - 0.10 * S, 2.82 * S],
        [0, L.fuseCy - 0.17 * S, 3.42 * S],
        [0, L.fuseCy - 0.21 * S, L.noseTipZ]
    ];
    const fuseStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.07 * S, scaleY: 0.07 * S },
        { t: 0.11, profile: 'circle', scaleX: 0.30 * S, scaleY: 0.34 * S },
        { t: 0.25, profile: 'circle', scaleX: 0.56 * S, scaleY: 0.60 * S },
        { t: 0.37, profile: 'circle', scaleX: L.fuseRx, scaleY: L.fuseRy },
        { t: 0.69, profile: 'circle', scaleX: L.fuseRx, scaleY: L.fuseRy },
        { t: 0.78, profile: 'circle', scaleX: 0.64 * S, scaleY: 0.66 * S },
        { t: 0.87, profile: 'circle', scaleX: 0.48 * S, scaleY: 0.44 * S },
        { t: 0.95, profile: 'circle', scaleX: 0.26 * S, scaleY: 0.24 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.05 * S, scaleY: 0.05 * S }
    ];
    const fuseGeo = makeLoftSurface(fusePath, fuseStations, {
        tubularSeg: 34, radialSeg: 22, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('fuselage_body', fuseGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuseGeo.dispose();

    // Nose radome contrast cap & APU tailcone exhaust
    const radomeGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0.02 * S], [0.20 * S, 0.18 * S], [0.11 * S, 0.34 * S], [0, 0.40 * S]
    ], 16);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radomeCap = makeMesh('nose_radome_cap', radomeGeo, matBody);
    radomeCap.position.set(0, L.fuseCy - 0.19 * S, 3.44 * S);
    radomeGeo.dispose();

    const apuGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.088 * S, 0.04 * S], [0.095 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    apuGeo.rotateX(-Math.PI * 0.5);
    const apuNozzle = makeMesh('apu_exhaust_nozzle', apuGeo, matSteel);
    apuNozzle.position.set(0, L.fuseCy + 0.10 * S, L.tailTipZ + 0.06 * S);
    apuGeo.dispose();

    // Aerodynamic wing-to-body belly fairing
    const bellyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fuseRx * 2.12, 0.46 * S, 2.48 * S, 0.18 * S, 3, 2.4));
    const bellyFairing = makeMesh('wing_belly_fairing', bellyGeo, matBody);
    bellyFairing.position.set(0, L.wingRootY - 0.04 * S, -0.05 * S);
    bellyGeo.dispose();
    fuselagePivot.add(radomeCap, apuNozzle, bellyFairing);

    // 3. Wraparound Flight-Deck Windshield, Glare Shield & Dual Wipers
    const cockpitGroup = makeOffsetGroup(fuselagePivot, 'flight_deck_assembly', { pos: [0, L.fuseCy + 0.24 * S, 2.38 * S] });
    const browFrame = makeMesh('cockpit_brow_frame', bakeConvexEdgeHighlight(makeRoundedBox(1.02 * S, 0.34 * S, 0.78 * S, 0.11 * S, 2, 2.5)), matTrim);
    browFrame.position.set(0, -0.02 * S, 0.02 * S);
    browFrame.rotation.x = 0.26;
    const wsMain = makeMesh('windshield_glass_main', makeRoundedBox(0.96 * S, 0.26 * S, 0.74 * S, 0.09 * S, 2, 2.4), matGlass, false);
    wsMain.position.set(0, 0.01 * S, 0.08 * S);
    wsMain.rotation.x = 0.28;
    const centerPost = makeMesh('windshield_center_mullion', makeRoundedBox(0.042 * S, 0.30 * S, 0.06 * S, 0.01 * S, 1, 2.5), matTrim);
    centerPost.position.set(0, 0.02 * S, 0.44 * S);
    centerPost.rotation.x = 0.34;
    const glareDash = makeMesh('cockpit_glare_shield', makeRoundedBox(0.84 * S, 0.07 * S, 0.36 * S, 0.02 * S, 1, 2.4), matTrim);
    glareDash.position.set(0, -0.09 * S, 0.16 * S);
    cockpitGroup.add(browFrame, wsMain, centerPost, glareDash);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePost = makeMesh(`windshield_side_mullion_${tag}`, makeRoundedBox(0.036 * S, 0.28 * S, 0.06 * S, 0.008 * S, 1, 2.5), matTrim);
        sidePost.position.set(sgn * 0.34 * S, 0.02 * S, 0.28 * S);
        sidePost.rotation.set(0.28, sgn * 0.45, 0);
        const wiper = makeMesh(`windshield_wiper_${tag}`, makeRoundedBox(0.18 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5), matTrim);
        wiper.position.set(sgn * 0.16 * S, -0.07 * S, 0.46 * S);
        wiper.rotation.set(0.24, sgn * -0.18, sgn * 0.12);
        const pilotSeat = makeMesh(`cockpit_seat_headrest_${tag}`, makeRoundedBox(0.18 * S, 0.22 * S, 0.10 * S, 0.03 * S, 1, 2.4), matCabin);
        pilotSeat.position.set(sgn * 0.22 * S, -0.03 * S, -0.14 * S);
        const pitot = makeMesh(`nose_pitot_tube_${tag}`, makeRoundedBox(0.018 * S, 0.022 * S, 0.16 * S, 0.005 * S, 1, 2.4), matChrome);
        pitot.position.set(sgn * 0.44 * S, L.fuseCy - 0.14 * S, 2.94 * S);
        cockpitGroup.add(sidePost, wiper, pilotSeat);
        fuselagePivot.add(pitot);
    }

    // 4. Panoramic Oval VIP Cabin Windows (6 starboard, 5 port aft of airstair)
    const winBezelGeo = makeRoundedBox(0.045 * S, 0.23 * S, 0.30 * S, 0.075 * S, 2, 2.4);
    const winPaneGeo = makeRoundedBox(0.024 * S, 0.17 * S, 0.24 * S, 0.055 * S, 2, 2.4);
    const winBackGeo = makeRoundedBox(0.016 * S, 0.15 * S, 0.22 * S, 0.045 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const zList = sgn > 0 ? [0.76, 0.26, -0.24, -0.74, -1.24] : [1.26, 0.76, 0.26, -0.24, -0.74, -1.24];
        for (const [idx, zRaw] of zList.entries()) {
            const zPos = zRaw * S;
            const xOuter = sgn * (L.fuseRx - 0.012 * S);
            const yWin = L.fuseCy + 0.12 * S;
            const bezel = makeMesh(`cabin_window_bezel_${tag}_${idx + 1}`, winBezelGeo, matTrim);
            bezel.position.set(xOuter, yWin, zPos);
            const backGlow = makeMesh(`cabin_window_glow_${tag}_${idx + 1}`, winBackGeo, matCabinGlow, false);
            backGlow.position.set(xOuter + sgn * 0.006 * S, yWin, zPos);
            const pane = makeMesh(`cabin_window_glass_${tag}_${idx + 1}`, winPaneGeo, matGlass, false);
            pane.position.set(xOuter + sgn * 0.018 * S, yWin, zPos);
            fuselagePivot.add(bezel, backGlow, pane);
        }
    }
    winBezelGeo.dispose();
    winPaneGeo.dispose();
    winBackGeo.dispose();

    // Livery cheatline decals along both cabin flanks
    mountSurfaceDecal('livery_cheatline_l', fuselageMesh, cheatlineDecalMat, [3.10 * S, 0.20 * S], {
        face: '+x', offsetUV: [-0.25 * S, -0.06 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('livery_cheatline_r', fuselageMesh, cheatlineDecalMat, [3.40 * S, 0.20 * S], {
        face: '-x', offsetUV: [0.15 * S, -0.06 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: fuselagePivot
    });

    // 5. Asymmetric Port-Side (+X) VIP Airstair Door, Recessed Vestibule & Hydraulic Actuator
    const vestibuleFrame = makeMesh('airstair_vestibule_recess', makeRecessedPanel(0.24 * S, L.doorH, L.doorW, 0.045 * S, 0.18 * S, 0.012 * S, { upAxis: '+x' }), matTrim);
    vestibuleFrame.position.set(L.fuseRx - 0.08 * S, L.doorBotY + L.doorH * 0.5, L.doorZ);
    const vestibuleInterior = makeMesh('airstair_vestibule_floor', makeRoundedBox(0.18 * S, 0.05 * S, L.doorW - 0.10 * S, 0.01 * S, 1, 2.4), matCabin);
    vestibuleInterior.position.set(L.fuseRx - 0.14 * S, L.doorBotY + 0.03 * S, L.doorZ);
    const vestibuleLamp = makeMesh('airstair_vestibule_lamp', makeRoundedBox(0.04 * S, 0.03 * S, 0.32 * S, 0.008 * S, 1, 2.4), matCabinGlow, false);
    vestibuleLamp.position.set(L.fuseRx - 0.10 * S, L.doorBotY + L.doorH - 0.06 * S, L.doorZ);
    fuselagePivot.add(vestibuleFrame, vestibuleInterior, vestibuleLamp);

    const doorPivot = markNamedPart(mountPivotAtLocal('airstair_door_pivot', fuselagePivot, [L.fuseRx - 0.01 * S, L.doorBotY, L.doorZ], {
        role: 'airstair_door', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-122, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOpenRad = -openAmount * (116 * Math.PI / 180);
    const doorHost = makeOffsetGroup(doorPivot, 'airstair_door_offset', { rot: [0, 0, doorOpenRad] });

    const doorPanel = makeMesh('airstair_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.doorH, L.doorW, 0.02 * S, 2, 2.4)), matBody);
    doorPanel.position.set(0.018 * S, L.doorH * 0.5, 0);
    const doorTrim = makeMesh('airstair_door_inner_liner', makeRoundedBox(0.028 * S, L.doorH - 0.08 * S, L.doorW - 0.08 * S, 0.012 * S, 1, 2.4), matCabin);
    doorTrim.position.set(-0.020 * S, L.doorH * 0.5, 0);
    doorHost.add(doorPanel, doorTrim);

    const stepGeo = makeRoundedBox(0.11 * S, 0.026 * S, L.doorW - 0.14 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const stepMesh = makeMesh(`airstair_step_${i + 1}`, stepGeo, matTrim);
        stepMesh.position.set(-0.065 * S, (0.16 + i * 0.21) * S, 0);
        doorHost.add(stepMesh);
    }
    stepGeo.dispose();

    makeStrutBetween('airstair_handrail_f', [-0.14 * S, 0.14 * S, L.doorW * 0.38], [-0.14 * S, L.doorH - 0.08 * S, L.doorW * 0.38], 0.012 * S, matChrome, { parent: doorHost });
    makeStrutBetween('airstair_handrail_r', [-0.14 * S, 0.14 * S, -L.doorW * 0.38], [-0.14 * S, L.doorH - 0.08 * S, -L.doorW * 0.38], 0.012 * S, matChrome, { parent: doorHost });

    buildTelescopingPiston(
        'airstair_actuator',
        fuselagePivot, [L.fuseRx - 0.14 * S, L.doorBotY + 0.14 * S, L.doorZ - L.doorW * 0.42],
        doorHost, [-0.02 * S, 0.34 * S, -L.doorW * 0.42],
        [0.016 * S, 0.010 * S],
        { cylinder: matSteel, rod: matChrome },
        { maxStrokeRatio: 2.3 }
    );

    // Starboard (-X) asymmetric service access hatch & dorsal SATCOM radome + VHF antennas
    const servicePanel = makeMesh('starboard_service_hatch', makeRecessedPanel(0.04 * S, 0.34 * S, 0.44 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '-x' }), matTrim);
    servicePanel.position.set(-(L.fuseRx - 0.004 * S), L.fuseCy - 0.22 * S, -1.32 * S);
    const satcomGeo = makeLoftSurface(
        [[0.08 * S, L.fuseCy + L.fuseRy - 0.02 * S, -0.78 * S], [0.08 * S, L.fuseCy + L.fuseRy + 0.01 * S, -0.22 * S], [0.08 * S, L.fuseCy + L.fuseRy - 0.02 * S, 0.34 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.06 * S, scaleY: 0.10 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.22 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.05 * S, scaleY: 0.08 * S }
        ],
        { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const satcomDome = makeMesh('dorsal_satcom_radome', satcomGeo, matBody);
    satcomGeo.dispose();

    const vhfGeo = makeLoftSurface(
        [[0, 0, 0], [0, 0.20 * S, -0.08 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.018 * S, chord: 0.16 * S },
            { t: 1, profile: 'airfoil', thickness: 0.010 * S, chord: 0.08 * S }
        ],
        { tubularSeg: 4, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const vhfTop = makeMesh('vhf_blade_antenna_top', vhfGeo, matAccent);
    vhfTop.position.set(0, L.fuseCy + L.fuseRy - 0.02 * S, 1.08 * S);
    const vhfBelly = makeMesh('vhf_blade_antenna_belly', vhfGeo, matTrim);
    vhfBelly.rotation.z = Math.PI;
    vhfBelly.position.set(0, L.fuseCy - L.fuseRy + 0.04 * S, -1.78 * S);
    vhfGeo.dispose();

    const bellyBeacon = makeMesh('ventral_anticollision_beacon', makeRoundedBox(0.055 * S, 0.045 * S, 0.095 * S, 0.018 * S, 1, 2.4), matNavPort, false);
    bellyBeacon.position.set(0, L.fuseCy - L.fuseRy - 0.005 * S, 0.72 * S);
    fuselagePivot.add(servicePanel, satcomDome, vhfTop, vhfBelly, bellyBeacon);

    // 6. Swept Low Wings, Flap Track Fairings, Ailerons & Optional Blended Winglets
    const wingSweepRad = Math.atan2(L.wingRootZ - L.wingTipZ, L.halfSpan - 0.48 * S);
    const wingDihedralRad = Math.atan2(L.wingTipY - L.wingRootY, L.halfSpan - 0.48 * S);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPts = [
            [sgn * 0.46 * S, L.wingRootY, L.wingRootZ],
            [sgn * (L.halfSpan * 0.48), (L.wingRootY + L.wingTipY) * 0.49, (L.wingRootZ + L.wingTipZ) * 0.46],
            [sgn * L.halfSpan, L.wingTipY, L.wingTipZ]
        ];
        const wingStations = [
            { t: 0.00, profile: 'airfoil', thickness: L.wingRootThick, chord: L.wingRootChord },
            { t: 0.48, profile: 'airfoil', thickness: (L.wingRootThick + L.wingTipThick) * 0.48, chord: (L.wingRootChord + L.wingTipChord) * 0.50 },
            { t: 1.00, profile: 'airfoil', thickness: L.wingTipThick, chord: L.wingTipChord }
        ];
        const wGeo = makeLoftSurface(wingPts, wingStations, {
            tubularSeg: 14, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side, smoothCapNormals: true
        });
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wGeo, matBody));
        fuselagePivot.add(wingMesh);
        wGeo.dispose();

        // Leading-edge anti-ice chrome strip near root + landing light pod
        const landLight = makeMesh(`wing_root_landing_light_${side}`, makeRoundedBox(0.14 * S, 0.08 * S, 0.06 * S, 0.018 * S, 1, 2.4), matLandingLight, false);
        landLight.position.set(sgn * 0.88 * S, L.wingRootY + 0.02 * S, L.wingRootZ + L.wingRootChord * 0.44);
        landLight.rotation.y = sgn * -0.35;
        fuselagePivot.add(landLight);

        // 3 Underwing aerodynamic flap track canoe fairings per wing
        for (const [fIdx, uFrac] of [0.28, 0.50, 0.72].entries()) {
            const fx = sgn * (0.50 * S + uFrac * (L.halfSpan - 0.50 * S));
            const fy = L.wingRootY + uFrac * (L.wingTipY - L.wingRootY) - 0.095 * S;
            const fz = L.wingRootZ + uFrac * (L.wingTipZ - L.wingRootZ) - (L.wingRootChord * (1 - uFrac) + L.wingTipChord * uFrac) * 0.34;
            const canoe = makeMesh(`flap_fairing_${side}_${fIdx + 1}`, makeRoundedBox(0.075 * S, 0.085 * S, 0.44 * S, 0.032 * S, 2, 2.4), matTrim);
            canoe.position.set(fx, fy, fz);
            fuselagePivot.add(canoe);
        }

        // Articulated Aileron Pivot along outboard trailing edge
        const ailU = 0.78;
        const ailX = sgn * (0.48 * S + ailU * (L.halfSpan - 0.48 * S));
        const ailY = L.wingRootY + ailU * (L.wingTipY - L.wingRootY);
        const ailChordLocal = L.wingRootChord * (1 - ailU) + L.wingTipChord * ailU;
        const ailZ = L.wingRootZ + ailU * (L.wingTipZ - L.wingRootZ) - ailChordLocal * 0.48;
        const aileronPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [ailX, ailY, ailZ], {
            role: 'control_aileron', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 22] }
        }));
        const ailOffset = makeOffsetGroup(aileronPivot, `aileron_${side}_offset`, { rot: [0, sgn * wingSweepRad, sgn * wingDihedralRad] });
        const ailMesh = makeMesh(`aileron_blade_${side}`, makeRoundedBox(0.92 * S, 0.045 * S, 0.18 * S, 0.012 * S, 1, 2.5), matAccent);
        ailMesh.position.set(0, 0, -0.07 * S);
        ailOffset.add(ailMesh);

        // Optional Upturned Blended Winglets (structure knob) + Wingtip Navigation Lights
        const navMat = side === 'l' ? matNavPort : matNavStbd;
        if (hasWinglets) {
            const wlPts = [
                [sgn * (L.halfSpan - 0.03 * S), L.wingTipY - 0.01 * S, L.wingTipZ],
                [sgn * (L.halfSpan + 0.14 * S), L.wingTipY + 0.24 * S, L.wingTipZ - 0.16 * S],
                [sgn * (L.halfSpan + 0.26 * S), L.wingTipY + 0.62 * S, L.wingTipZ - 0.44 * S]
            ];
            const wlStations = [
                { t: 0.0, profile: 'airfoil', thickness: L.wingTipThick * 0.92, chord: L.wingTipChord * 0.94 },
                { t: 0.45, profile: 'airfoil', thickness: 0.058 * S, chord: 0.36 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.032 * S, chord: 0.20 * S }
            ];
            const wlGeo = makeLoftSurface(wlPts, wlStations, {
                tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], mirrorSide: side, smoothCapNormals: true
            });
            fuselagePivot.add(markNamedPart(makeMesh(`blended_winglet_${side}`, wlGeo, matAccent)));
            wlGeo.dispose();

            const tipLight = makeMesh(`wingtip_nav_light_${side}`, makeRoundedBox(0.045 * S, 0.065 * S, 0.12 * S, 0.016 * S, 1, 2.4), navMat, false);
            tipLight.position.set(sgn * (L.halfSpan + 0.14 * S), L.wingTipY + 0.22 * S, L.wingTipZ + 0.04 * S);
            fuselagePivot.add(tipLight);
        } else {
            const tipCap = makeMesh(`raked_wingtip_cap_${side}`, makeRoundedBox(0.14 * S, L.wingTipThick * 0.85, L.wingTipChord * 0.82, 0.025 * S, 2, 2.4), matAccent);
            tipCap.position.set(sgn * (L.halfSpan + 0.04 * S), L.wingTipY + 0.01 * S, L.wingTipZ - 0.04 * S);
            const tipLight = makeMesh(`wingtip_nav_light_${side}`, makeRoundedBox(0.045 * S, 0.055 * S, 0.11 * S, 0.014 * S, 1, 2.4), navMat, false);
            tipLight.position.set(sgn * (L.halfSpan + 0.09 * S), L.wingTipY + 0.01 * S, L.wingTipZ + 0.12 * S);
            fuselagePivot.add(tipCap, tipLight);
        }
    }

    // 7. Twin Rear-Mounted Turbofan Engines with Spinning Fan Pivots
    const nacelleProfile = [
        [0, -0.78 * S],
        [0.14 * S, -0.78 * S],
        [0.24 * S, -0.62 * S],
        [L.rNacelle, -0.18 * S],
        [L.rNacelle * 1.02, 0.36 * S],
        [L.rNacelle * 0.90, 0.72 * S],
        [L.rNacelle * 0.74, 0.76 * S],
        [L.rNacelle * 0.68, 0.56 * S],
        [0, 0.52 * S]
    ];
    const nacelleGeo = makeLatheProfile(nacelleProfile, 22);
    nacelleGeo.rotateX(Math.PI * 0.5);

    const intakeRingGeo = new THREE.TorusGeometry(L.rNacelle * 0.81, 0.044 * S, 10, 22);
    const exhaustConeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.04 * S], [0.12 * S, 0.24 * S], [0, 0.36 * S]
    ], 14);
    exhaustConeGeo.rotateX(-Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(0.052 * S, L.rNacelle * 0.68, 0.016 * S, 0.005 * S, 1, 2.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        // Swept engine pylon bridging fuselage to nacelle
        const pylonGeo = makeLoftSurface(
            [[sgn * 0.44 * S, L.engY - 0.06 * S, L.engZ + 0.05 * S], [sgn * (L.engX - 0.10 * S), L.engY, L.engZ]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.96 * S },
                { t: 1, profile: 'airfoil', thickness: 0.09 * S, chord: 0.84 * S }
            ],
            { tubularSeg: 6, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        fuselagePivot.add(makeMesh(`engine_pylon_${side}`, pylonGeo, matTrim));
        pylonGeo.dispose();

        const nacelleMesh = markNamedPart(makeMesh(`turbofan_nacelle_${side}`, nacelleGeo, matBody));
        nacelleMesh.position.set(sgn * L.engX, L.engY, L.engZ);
        const intakeLip = makeMesh(`engine_intake_lip_${side}`, intakeRingGeo, matChrome);
        intakeLip.position.set(sgn * L.engX, L.engY, L.engZ + 0.72 * S);
        const accentBand = makeMesh(`engine_accent_band_${side}`, new THREE.TorusGeometry(L.rNacelle * 1.005, 0.022 * S, 8, 22), matAccent);
        accentBand.position.set(sgn * L.engX, L.engY, L.engZ + 0.34 * S);
        const exhaustCone = makeMesh(`engine_exhaust_cone_${side}`, exhaustConeGeo, matSteel);
        exhaustCone.position.set(sgn * L.engX, L.engY, L.engZ - 0.74 * S);
        const exhaustGlow = makeMesh(`engine_exhaust_core_${side}`, makeRoundedBox(0.16 * S, 0.16 * S, 0.05 * S, 0.04 * S, 1, 2.4), matCabinGlow, false);
        exhaustGlow.position.set(sgn * L.engX, L.engY, L.engZ - 0.78 * S);
        fuselagePivot.add(nacelleMesh, intakeLip, accentBand, exhaustCone, exhaustGlow);

        // Spinning Turbofan Pivot centered at local [0, 0, 0]
        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${side}_pivot`, fuselagePivot, [sgn * L.engX, L.engY, L.engZ + 0.56 * S], {
            role: 'turbofan_rotor', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        const spinnerGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.052 * S, 0.08 * S], [0, 0.14 * S]], 12);
        spinnerGeo.rotateX(Math.PI * 0.5);
        fanPivot.add(makeMesh(`fan_spinner_${side}`, spinnerGeo, matChrome));
        spinnerGeo.dispose();

        for (let b = 0; b < 8; b++) {
            const ang = (b / 8) * Math.PI * 2;
            const blade = makeMesh(`fan_blade_${side}_${b + 1}`, bladeGeo, matSteel);
            blade.position.set(Math.cos(ang) * L.rNacelle * 0.38, Math.sin(ang) * L.rNacelle * 0.38, 0);
            blade.rotation.set(0.32, 0, ang - Math.PI * 0.5);
            fanPivot.add(blade);
        }
    }
    nacelleGeo.dispose();
    intakeRingGeo.dispose();
    exhaustConeGeo.dispose();
    bladeGeo.dispose();

    // 8. Swept T-Tail Vertical Stabilizer, Rudder, Bullet Fairing & Horizontal Stabilizers
    const dorsalFilletGeo = makeLoftSurface(
        [[0, L.fuseCy + 0.56 * S, -1.20 * S], [0, L.tailBaseY + 0.16 * S, L.tailRootZ + 0.42 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.05 * S, scaleY: 0.08 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.16 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const vTailGeo = makeLoftSurface(
        [[0, L.tailBaseY - 0.12 * S, L.tailRootZ], [0, L.tailTopY, L.tailTopZ]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.18 * S, chord: 1.56 * S },
            { t: 1, profile: 'airfoil', thickness: 0.11 * S, chord: 0.92 * S }
        ],
        { tubularSeg: 10, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    const vTailMesh = markNamedPart(makeMesh('vertical_stabilizer', vTailGeo, matBody));
    fuselagePivot.add(makeMesh('dorsal_fin_fillet', dorsalFilletGeo, matBody), vTailMesh);
    dorsalFilletGeo.dispose();
    vTailGeo.dispose();

    // Tail registration & livery decals sized cleanly inside the vertical fin chord
    mountSurfaceDecal('tail_livery_l', vTailMesh, tailDecalMat, [0.58 * S, 0.58 * S], {
        face: '+x', offsetUV: [-0.08 * S, 0.08 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('tail_livery_r', vTailMesh, tailDecalMat, [0.58 * S, 0.58 * S], {
        face: '-x', offsetUV: [0.08 * S, 0.08 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: fuselagePivot
    });

    // Swept Rudder aligned to vertical stabilizer trailing-edge angle
    const finTeBotZ = L.tailRootZ - 1.56 * S * 0.48;
    const finTeTopZ = L.tailTopZ - 0.92 * S * 0.48;
    const finTeMidY = (L.tailBaseY + L.tailTopY) * 0.5;
    const finTeMidZ = (finTeBotZ + finTeTopZ) * 0.5;
    const rudderSweepRad = Math.atan2(finTeBotZ - finTeTopZ, L.tailTopY - L.tailBaseY);
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, finTeMidY, finTeMidZ], {
        role: 'control_rudder', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-26, 26] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_sweep_offset', { rot: [-rudderSweepRad, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', makeRoundedBox(0.068 * S, 1.48 * S, 0.24 * S, 0.018 * S, 2, 2.5), matAccent);
    rudderBlade.position.set(0, 0, -0.09 * S);
    rudderOffset.add(rudderBlade);

    // T-Tail Bullet Fairing + Top Red Beacon + Swept Horizontal Stabilizers & Elevators
    const bulletGeo = makeLatheProfile([
        [0, -0.58 * S], [0.11 * S, -0.44 * S], [0.14 * S, 0.12 * S], [0.09 * S, 0.46 * S], [0, 0.58 * S]
    ], 14);
    bulletGeo.rotateX(Math.PI * 0.5);
    const bulletFairing = makeMesh('t_tail_bullet_fairing', bulletGeo, matBody);
    bulletFairing.position.set(0, L.tailTopY + 0.03 * S, L.tailTopZ + 0.04 * S);
    bulletGeo.dispose();

    const tailBeacon = makeMesh('tail_top_beacon', makeRoundedBox(0.055 * S, 0.055 * S, 0.085 * S, 0.02 * S, 1, 2.4), matNavPort, false);
    tailBeacon.position.set(0, L.tailTopY + 0.17 * S, L.tailTopZ + 0.06 * S);
    fuselagePivot.add(bulletFairing, tailBeacon);

    const hStabSweepRad = Math.atan2(0.56 * S, L.hStabHalfSpan);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hStabGeo = makeLoftSurface(
            [[sgn * 0.06 * S, L.tailTopY + 0.02 * S, L.tailTopZ + 0.04 * S], [sgn * L.hStabHalfSpan, L.tailTopY - 0.04 * S, L.tailTopZ - 0.52 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.84 * S },
                { t: 1, profile: 'airfoil', thickness: 0.05 * S, chord: 0.38 * S }
            ],
            { tubularSeg: 8, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side, smoothCapNormals: true }
        );
        fuselagePivot.add(markNamedPart(makeMesh(`horizontal_stabilizer_${side}`, hStabGeo, matBody)));
        hStabGeo.dispose();

        const elevPivot = markNamedPart(mountPivotAtLocal(`elevator_${side}_pivot`, fuselagePivot, [sgn * L.hStabHalfSpan * 0.54, L.tailTopY - 0.01 * S, L.tailTopZ - 0.56 * S], {
            role: 'control_elevator', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 20] }
        }));
        const elevOffset = makeOffsetGroup(elevPivot, `elevator_${side}_offset`, { rot: [0, sgn * hStabSweepRad, 0] });
        const elevBlade = makeMesh(`elevator_blade_${side}`, makeRoundedBox(0.84 * S, 0.038 * S, 0.16 * S, 0.010 * S, 1, 2.5), matAccent);
        elevBlade.position.set(0, 0, -0.06 * S);
        elevOffset.add(elevBlade);
    }

    // 9. Tricycle Landing Gear (Fork/Axle Terminations — Zero Tire Slicing!)
    // Nose Gear
    const noseGearAttachY = L.fuseCy - 0.50 * S;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, noseGearAttachY, L.noseGearZ], {
        role: 'landing_gear_retract', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-92, 0] }
    }));
    const noseBayDoor = makeMesh('nose_gear_bay_door', makeRoundedBox(0.30 * S, 0.03 * S, 0.54 * S, 0.008 * S, 1, 2.4), matTrim);
    noseBayDoor.position.set(0, 0.02 * S, -0.10 * S);
    const noseAxleLocalY = -(noseGearAttachY - L.rWheelNose);
    const noseForkTopY = noseAxleLocalY + L.rWheelNose + 0.06 * S;
    makeStrutBetween('nose_oleo_upper', [0, 0.04 * S, 0], [0, noseForkTopY + 0.14 * S, 0], 0.042 * S, matSteel, { parent: gearFrontPivot });
    makeStrutBetween('nose_oleo_piston', [0, noseForkTopY + 0.16 * S, 0], [0, noseForkTopY, 0], 0.030 * S, matChrome, { parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, 0.02 * S, -0.26 * S], [0, noseForkTopY + 0.14 * S, 0], 0.022 * S, matSteel, { parent: gearFrontPivot });
    // Twin-prong yoke fork straddling the nose tire cleanly
    const noseForkHalfW = L.tireWNose * 0.5 + 0.042 * S;
    const noseForkBridge = makeMesh('nose_fork_bridge', makeRoundedBox(noseForkHalfW * 2.1, 0.048 * S, 0.064 * S, 0.012 * S, 1, 2.4), matSteel);
    noseForkBridge.position.set(0, noseForkTopY, 0);
    gearFrontPivot.add(noseBayDoor, noseForkBridge);
    makeStrutBetween('nose_fork_l', [noseForkHalfW, noseForkTopY, 0], [noseForkHalfW, noseAxleLocalY, 0], 0.022 * S, matSteel, { parent: gearFrontPivot });
    makeStrutBetween('nose_fork_r', [-noseForkHalfW, noseForkTopY, 0], [-noseForkHalfW, noseAxleLocalY, 0], 0.022 * S, matSteel, { parent: gearFrontPivot });
    makeStrutBetween('nose_axle_pin', [-noseForkHalfW, noseAxleLocalY, 0], [noseForkHalfW, noseAxleLocalY, 0], 0.020 * S, matChrome, { parent: gearFrontPivot });
    const taxiLight = makeMesh('nose_gear_taxi_light', makeRoundedBox(0.08 * S, 0.06 * S, 0.045 * S, 0.014 * S, 1, 2.4), matLandingLight, false);
    taxiLight.position.set(0, noseForkTopY + 0.16 * S, 0.055 * S);
    gearFrontPivot.add(taxiLight);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, noseAxleLocalY, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rWheelNose, tireW: L.tireWNose, side: 'l', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matSteel, caliper: matCaliper
    });

    // Main Landing Gear (Left & Right — horizontal axle stub keeps strut clear of tire)
    const mainAttachY = L.wingRootY - 0.02 * S;
    const mainAxleLocalY = -(mainAttachY - L.rWheelMain);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, mainAttachY, L.mainGearZ], {
            role: 'landing_gear_retract', order: 'XYZ', axes: ['z'], limitsDeg: { z: side === 'l' ? [0, 92] : [-92, 0] }
        }));
        const strutOffX = -sgn * (L.tireWMain * 0.5 + 0.065 * S);
        makeStrutBetween(`main_oleo_upper_${side}`, [strutOffX, 0.04 * S, 0], [strutOffX, mainAxleLocalY * 0.56, 0], 0.048 * S, matSteel, { parent: gearPivot });
        makeStrutBetween(`main_oleo_piston_${side}`, [strutOffX, mainAxleLocalY * 0.52, 0], [strutOffX, mainAxleLocalY, 0], 0.034 * S, matChrome, { parent: gearPivot });
        makeStrutBetween(`main_side_brace_${side}`, [-sgn * 0.36 * S, 0.02 * S, 0.08 * S], [strutOffX, mainAxleLocalY * 0.55, 0], 0.026 * S, matSteel, { parent: gearPivot });
        makeStrutBetween(`main_axle_stub_${side}`, [strutOffX, mainAxleLocalY, 0], [sgn * 0.04 * S, mainAxleLocalY, 0], 0.032 * S, matChrome, { parent: gearPivot });

        const gearDoor = makeMesh(`main_gear_door_${side}`, makeRoundedBox(0.032 * S, 0.42 * S, 0.28 * S, 0.008 * S, 1, 2.4), matBody);
        gearDoor.position.set(strutOffX - sgn * 0.055 * S, mainAxleLocalY * 0.36, 0);
        gearPivot.add(gearDoor);

        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [0, mainAxleLocalY, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wheelPivot, { scale: S, wheelR: L.rWheelMain, tireW: L.tireWMain, side, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matSteel, caliper: matCaliper
        });
    }

    // 10. Sockets & Analytical OBB Colliders
    addSocket('driver_seat', fuselagePivot, [0.22 * S, L.fuseCy + 0.02 * S, 2.24 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', fuselagePivot, [L.engX, L.engY, L.engZ - 0.88 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-L.engX, L.engY, L.engZ - 0.88 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(fuselageMesh, { name: 'col_jet_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_jet_wing_l', type: 'box', parentNode: fuselagePivot,
        center: [L.halfSpan * 0.54, (L.wingRootY + L.wingTipY) * 0.5, (L.wingRootZ + L.wingTipZ) * 0.5],
        rot: [0, wingSweepRad, wingDihedralRad],
        halfExtents: [L.halfSpan * 0.48, 0.14 * S, 0.58 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_jet_wing_r', type: 'box', parentNode: fuselagePivot,
        center: [-L.halfSpan * 0.54, (L.wingRootY + L.wingTipY) * 0.5, (L.wingRootZ + L.wingTipZ) * 0.5],
        rot: [0, -wingSweepRad, -wingDihedralRad],
        halfExtents: [L.halfSpan * 0.48, 0.14 * S, 0.58 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_jet_t_tail', type: 'box', parentNode: fuselagePivot,
        center: [0, (L.tailBaseY + L.tailTopY) * 0.52, (L.tailRootZ + L.tailTopZ) * 0.5],
        halfExtents: [L.hStabHalfSpan * 0.96, 0.94 * S, 0.92 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheelMain.toFixed(4)),
            wheelbase: Number((L.noseGearZ - L.mainGearZ).toFixed(4))
        }
    });
}