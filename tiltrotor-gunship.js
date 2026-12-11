// Asset: tiltrotor_gunship | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle (fuselage_pivot single-root)
// Features: Open-bay cockpit + telescoping canopy, twin tilting proprotor nacelles, chin gatling turret, tricycle gear, rear ramp, ordnance pods

export const meta = {
    id: 'tiltrotor_gunship',
    name: 'Tiltrotor Gunship',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flyable_aircraft', 'openable_canopy', 'articulated_turret'],
    sceneTags: ['aircraft', 'tiltrotor', 'gunship', 'military', 'vtol', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'arctic_ghost', 'desert_viper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.6, step: 0.2 },
        hasOrdnancePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical VTOL', values: { colorway: 'tactical_olive', accentColor: '', wingSpan: 4.8, hasOrdnancePods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Recon', values: { colorway: 'desert_viper', accentColor: '', wingSpan: 4.2, hasOrdnancePods: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Assault Open', values: { colorway: 'tactical_olive', accentColor: '', wingSpan: 5.6, hasOrdnancePods: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Ghost', values: { colorway: 'arctic_ghost', accentColor: '#00E5FF', wingSpan: 4.6, hasOrdnancePods: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Escort Open', values: { colorway: 'desert_viper', accentColor: '#FF9E2C', wingSpan: 5.2, hasOrdnancePods: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_apc_carrier', 'mobile_radar_truck', 'tactical_drop_pod', 'helipad_command_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'arctic_ghost', 'desert_viper'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 4.2, 5.6, 4.8);
    const hasOrdnancePods = options.hasOrdnancePods !== undefined ? Boolean(options.hasOrdnancePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, hasOrdnancePods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { hull: '#4A5746', hullDark: '#303830', trim: '#272C33', metal: '#8F9AA6', accent: '#D4A24C', glow: '#FF9E2C', decalBg: '#3D483A' },
        arctic_ghost: { hull: '#CBD5DF', hullDark: '#697888', trim: '#242A32', metal: '#A8B4C0', accent: '#3B6FA8', glow: '#00E5FF', decalBg: '#526170' },
        desert_viper: { hull: '#B99B72', hullDark: '#7C6447', trim: '#2E2A26', metal: '#989086', accent: '#C94A38', glow: '#FF9E2C', decalBg: '#8A704F' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wingHalfSpanVal = wingSpan * 0.5;
    const L = strictLayout({
        S,
        fuselageLen: 4.92 * S,
        fuselageHalfW: 0.72 * S,
        bellyY: 0.70 * S,
        beltlineY: 1.50 * S,
        dorsalTopY: 1.88 * S,
        cockpitFrontZ: 1.96 * S,
        cockpitRearZ: 0.64 * S,
        cockpitW: 0.92 * S,
        wingSpanTotal: wingSpan * S,
        wingHalfSpan: wingHalfSpanVal * S,
        wingY: 1.72 * S,
        wingZ: -0.04 * S,
        wingRootChord: 1.08 * S,
        wingTipChord: 0.80 * S,
        nacelleLen: 1.36 * S,
        rNacelle: 0.28 * S,
        rRotor: Math.min(1.20, wingHalfSpanVal - 0.88) * S,
        rWheel: 0.23 * S,
        rNoseWheel: 0.18 * S,
        tireW: 0.16 * S,
        noseGearZ: 1.62 * S,
        mainGearZ: -0.44 * S,
        mainGearX: 0.84 * S,
        tailZ: -2.26 * S,
        tailSpanHalf: 1.08 * S,
        rampHingeZ: -1.76 * S,
        hasOrdnancePods
    });

    const matHull = makeMat('mat_gunship_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.46, metalness: 0.14,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matHullDark = makeMat('mat_gunship_hull_dark', 'secondary_trim', {
        color: pal.hullDark, roughness: 0.56, metalness: 0.12, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_gunship_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_gunship_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_gunship_chrome', 'metal_hardware', {
        color: '#D4DCE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matAccent = makeMat('mat_gunship_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.44, metalness: 0.18
    });
    const matTire = makeMat('mat_gunship_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_gunship_rim', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.24, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_gunship_rotor', 'metal_hardware', {
        color: '#606874', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_gunship_caliper', 'primary_surface', {
        color: pal.accent, roughness: 0.30, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_gunship_glass', 'glass_clear', {
        color: '#7EC4E8', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_gunship_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_gunship_nav_port', 'emissive_core', {
        color: '#FF3344', roughness: 0.16, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_gunship_nav_stbd', 'emissive_core', {
        color: '#22E57A', roughness: 0.16, metalness: 0.05,
        emissive: '#22E57A', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#22E57A', dayEmissiveIntensity: 0.22,
        nightEmissive: '#22E57A', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSponsonMat = makeCanvasDecal('decal_gunship_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(18, 42, w - 36, h - 84);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 48, w - 48, h - 96);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(38, 66, 68, h - 132);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('V-88', 124, h * 0.44, w - 160);
        ctx.font = 'bold 34px monospace';
        ctx.fillStyle = pal.accent;
        ctx.fillText('VTOL GUNSHIP // 04', 124, h * 0.72, w - 160);
    }, { width: 512, height: 256, roughness: 0.50, metalness: 0.08 });

    const decalTailMat = makeCanvasDecal('decal_gunship_tail', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.72);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.86, h * 0.72);
        ctx.stroke();
        ctx.fillStyle = pal.accent;
        ctx.fillRect(w * 0.16, h * 0.78, w * 0.68, h * 0.12);
    }, { width: 256, height: 256, roughness: 0.50, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gunship_hull) matByName.mat_gunship_hull.color.set(p.hull);
        if (matByName.mat_gunship_hull_dark) matByName.mat_gunship_hull_dark.color.set(p.hullDark);
        if (matByName.mat_gunship_accent) matByName.mat_gunship_accent.color.set(p.accent);
        if (matByName.mat_gunship_caliper) matByName.mat_gunship_caliper.color.set(p.accent);
        if (matByName.mat_gunship_glow) {
            matByName.mat_gunship_glow.color.set(gx);
            setDayEmissive(matByName.mat_gunship_glow, gx, 0.28);
            setNightEmissive(matByName.mat_gunship_glow, gx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const cockFloorY = L.beltlineY - 0.54 * S;
    const cockHalfW = L.cockpitW * 0.5;
    const sTailTip = makeFuselageCockpitSection(0.22 * S, 1.54 * S, 1.54 * S, 1.18 * S, 0.08 * S, { closed: true, crownY: 1.62 * S, chineY: 1.36 * S });
    const sTailMid = makeFuselageCockpitSection(0.46 * S, 1.64 * S, 1.64 * S, 0.94 * S, 0.16 * S, { closed: true, crownY: 1.74 * S, chineY: 1.24 * S });
    const sCabinRear = makeFuselageCockpitSection(L.fuselageHalfW * 0.94, 1.72 * S, 1.72 * S, L.bellyY + 0.04 * S, 0.28 * S, { closed: true, crownY: L.dorsalTopY, chineY: 1.12 * S });
    const sCabinMid = makeFuselageCockpitSection(L.fuselageHalfW, 1.74 * S, 1.74 * S, L.bellyY, 0.34 * S, { closed: true, crownY: L.dorsalTopY + 0.02 * S, chineY: 1.12 * S });
    const sBulkRear = makeFuselageCockpitSection(L.fuselageHalfW * 0.96, L.beltlineY, L.beltlineY, L.bellyY, cockHalfW, { closed: true, crownY: L.beltlineY + 0.06 * S, chineY: 1.08 * S });
    const sCockRear = makeFuselageCockpitSection(L.fuselageHalfW * 0.94, L.beltlineY, cockFloorY, L.bellyY, cockHalfW, { chineY: 1.08 * S, sillWidth: 0.09 * S });
    const sCockFront = makeFuselageCockpitSection(L.fuselageHalfW * 0.78, L.beltlineY - 0.06 * S, cockFloorY, L.bellyY + 0.04 * S, cockHalfW * 0.86, { chineY: 1.04 * S, sillWidth: 0.08 * S });
    const sBulkFront = makeFuselageCockpitSection(L.fuselageHalfW * 0.72, L.beltlineY - 0.08 * S, L.beltlineY - 0.08 * S, L.bellyY + 0.06 * S, cockHalfW * 0.78, { closed: true, crownY: L.beltlineY - 0.04 * S, chineY: 1.02 * S });
    const sNoseTip = makeFuselageCockpitSection(0.24 * S, 1.18 * S, 1.18 * S, 0.88 * S, 0.10 * S, { closed: true, crownY: 1.24 * S, chineY: 1.02 * S });

    const fusePts = [
        [0, 0, -2.46 * S], [0, 0, -1.78 * S], [0, 0, -1.06 * S], [0, 0, -0.05 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S], [0, 0, L.cockpitRearZ],
        [0, 0, L.cockpitFrontZ], [0, 0, L.cockpitFrontZ + 0.08 * S], [0, 0, 2.46 * S]
    ];
    const fuseT = fusePts.map((p) => (p[2] + 2.46 * S) / (4.92 * S));
    const fuseStations = [
        { t: fuseT[0], profile: sTailTip }, { t: fuseT[1], profile: sTailMid },
        { t: fuseT[2], profile: sCabinRear }, { t: fuseT[3], profile: sCabinMid },
        { t: fuseT[4], profile: sBulkRear }, { t: fuseT[5], profile: sCockRear },
        { t: fuseT[6], profile: sCockFront }, { t: fuseT[7], profile: sBulkFront },
        { t: fuseT[8], profile: sNoseTip }
    ];
    const fuselageMesh = markNamedPart(makeMesh('gunship_fuselage', bakeConvexEdgeHighlight(makeLoftSurface(fusePts, fuseStations, {
        tubularSeg: 28, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false
    })), matHull));
    fuselagePivot.add(fuselageMesh);

    const dorsalGeo = makeLoftSurface(
        [[0, L.dorsalTopY - 0.02 * S, -1.32 * S], [0, L.dorsalTopY + 0.02 * S, -0.04 * S], [0, L.beltlineY + 0.08 * S, L.cockpitRearZ - 0.06 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.30 * S },
            { t: 0.58, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.46 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.34 * S }
        ],
        { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(markNamedPart(makeMesh('dorsal_engine_spine', dorsalGeo, matHullDark)));
    dorsalGeo.dispose();

    const wingboxFairing = makeMesh('wingbox_fairing', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.34 * S, 1.24 * S, 0.08 * S, 2, 2.5)), matHullDark);
    wingboxFairing.position.set(0, L.wingY + 0.06 * S, L.wingZ);
    fuselagePivot.add(wingboxFairing);

    const noseRadome = makeMesh('nose_radome', makeLatheProfile([
        [0, 0], [0.22 * S, 0.02 * S], [0.20 * S, 0.16 * S], [0.11 * S, 0.28 * S], [0, 0.32 * S]
    ], 14), matTrim);
    noseRadome.rotation.x = Math.PI * 0.5;
    noseRadome.position.set(0, 1.04 * S, 2.38 * S);
    fuselagePivot.add(noseRadome);

    const landingLight = makeMesh('nose_landing_light', makeRoundedBox(0.18 * S, 0.07 * S, 0.06 * S, 0.015 * S, 1, 2.4), matGlow, false);
    landingLight.position.set(0, 0.88 * S, 2.34 * S);
    fuselagePivot.add(landingLight);

    const cockpit = buildAircraftCockpit('gunship_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW, tubDepth: 0.54 * S, hudColor: glowHex
    }, { trim: matTrim, seat: matHullDark, accent: matAccent, glass: matGlass });

    const canopy = buildVehicleCanopy('gunship_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW,
        driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, maxOpenDeg: 52, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matHullDark, body: matHull });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot, [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`side_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 1.88 * S, 0.06 * S, 2, 2.4)), matHullDark);
        sponson.position.set(sgn * (L.fuselageHalfW + 0.08 * S), L.bellyY + 0.22 * S, -0.26 * S);
        fuselagePivot.add(sponson);

        const intake = makeMesh(`side_intake_${tag}`, makeRecessedPanel(0.10 * S, 0.22 * S, 0.54 * S, 0.025 * S, 0.045 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(sgn * (L.fuselageHalfW + 0.22 * S), L.bellyY + 0.24 * S, 0.22 * S);
        fuselagePivot.add(intake);

        mountSurfaceDecal(`livery_sponson_${tag}`, sponson, decalSponsonMat, [0.84 * S, 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.02 * S], conformToSurface: 'auto'
        });

        const winPanel = makeMesh(`cabin_window_${tag}`, makeRecessedPanel(0.08 * S, 0.22 * S, 0.44 * S, 0.022 * S, 0.032 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        winPanel.position.set(sgn * (L.fuselageHalfW - 0.01 * S), L.bellyY + 0.62 * S, -0.34 * S);
        const winGlass = makeMesh(`cabin_window_glass_${tag}`, makeRoundedBox(0.03 * S, 0.16 * S, 0.38 * S, 0.006 * S, 1, 2.4), matGlass, false);
        winGlass.position.set(sgn * (L.fuselageHalfW + 0.015 * S), L.bellyY + 0.62 * S, -0.34 * S);
        fuselagePivot.add(winPanel, winGlass);
    }

    const wingGeoL = makeLoftSurface(
        [[0.40 * S, L.wingY, L.wingZ], [L.wingHalfSpan - 0.12 * S, L.wingY + 0.04 * S, L.wingZ - 0.14 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.20 * S, chord: L.wingRootChord },
            { t: 1, profile: 'airfoil', thickness: 0.15 * S, chord: L.wingTipChord }
        ],
        { tubularSeg: 10, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const wingGeoR = makeLoftSurface(
        [[-0.40 * S, L.wingY, L.wingZ], [-(L.wingHalfSpan - 0.12 * S), L.wingY + 0.04 * S, L.wingZ - 0.14 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.20 * S, chord: L.wingRootChord },
            { t: 1, profile: 'airfoil', thickness: 0.15 * S, chord: L.wingTipChord }
        ],
        { tubularSeg: 10, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorBinormal: true }
    );
    fuselagePivot.add(markNamedPart(makeMesh('main_wing_l', wingGeoL, matHull)), markNamedPart(makeMesh('main_wing_r', wingGeoR, matHull)));
    wingGeoL.dispose();
    wingGeoR.dispose();

    const nacelleGeo = makeLatheProfile([
        [0, -L.nacelleLen * 0.48],
        [L.rNacelle * 0.62, -L.nacelleLen * 0.46],
        [L.rNacelle * 0.92, -L.nacelleLen * 0.22],
        [L.rNacelle, L.nacelleLen * 0.08],
        [L.rNacelle * 0.94, L.nacelleLen * 0.36],
        [L.rNacelle * 0.64, L.nacelleLen * 0.48],
        [0, L.nacelleLen * 0.50]
    ], 16);
    const spinnerGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.01 * S], [0.15 * S, 0.12 * S], [0.08 * S, 0.24 * S], [0, 0.28 * S]
    ], 14);
    const exhaustCoreGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0.02 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    const bladeGeo = makeLoftSurface(
        [[0.08 * S, 0, 0], [L.rRotor, 0, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.15 * S, twistDeg: 18 },
            { t: 1, profile: 'airfoil', thickness: 0.018 * S, chord: 0.11 * S, twistDeg: 6 }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );

    const nacelles = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nacX = sgn * L.wingHalfSpan;
        const nacY = L.wingY + 0.04 * S;
        const nacZ = L.wingZ - 0.14 * S;

        makeStrutBetween(`wing_trunnion_${tag}`, [nacX - sgn * 0.24 * S, nacY, nacZ], [nacX, nacY, nacZ], 0.11 * S, matMetal, { embed: 0.03 * S, parent: fuselagePivot });

        const nacPivot = markNamedPart(mountPivotAtLocal(`nacelle_${tag}_pivot`, fuselagePivot, [nacX, nacY, nacZ], {
            role: 'nacelle_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 90] }
        }));
        nacelles[tag] = nacPivot;

        const podMesh = makeMesh(`nacelle_pod_${tag}`, nacelleGeo, matHull);
        const cowling = makeMesh(`nacelle_cowling_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.rNacelle * 1.65, L.nacelleLen * 0.42, L.rNacelle * 1.45, 0.05 * S, 2, 2.4)), matHullDark);
        cowling.position.set(0, -0.08 * S, 0.10 * S);
        const exRing = makeMesh(`nacelle_exhaust_${tag}`, exhaustCoreGeo, matTrim);
        exRing.position.set(0, -L.nacelleLen * 0.56, 0);
        const exGlow = makeMesh(`nacelle_exhaust_glow_${tag}`, makeRoundedBox(0.16 * S, 0.04 * S, 0.16 * S, 0.01 * S, 1, 2.4), matGlow, false);
        exGlow.position.set(0, -L.nacelleLen * 0.55, 0);
        const navLamp = makeMesh(`nav_strobe_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.10 * S, 0.018 * S, 1, 2.4), sgn > 0 ? matNavPort : matNavStbd, false);
        navLamp.position.set(sgn * (L.rNacelle + 0.02 * S), 0.12 * S, 0.12 * S);
        nacPivot.add(podMesh, cowling, exRing, exGlow, navLamp);

        const rotorPivot = markNamedPart(mountPivotAtLocal(`rotor_${tag}_pivot`, nacPivot, [0, L.nacelleLen * 0.52, 0], {
            role: 'rotor_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'y' }
        }));
        rotorPivot.add(makeMesh(`rotor_spinner_${tag}`, spinnerGeo, matTrim));
        for (let b = 0; b < 3; b++) {
            const bladeHolder = makeOffsetGroup(rotorPivot, `blade_arm_${tag}_${b}`, { rot: [0, (b * Math.PI * 2) / 3, 0] });
            const bladeMesh = makeMesh(`rotor_blade_${tag}_${b}`, bladeGeo, matTrim);
            const tipStripe = makeMesh(`rotor_tip_${tag}_${b}`, makeRoundedBox(0.14 * S, 0.022 * S, 0.115 * S, 0.005 * S, 1, 2.4), matAccent, false);
            tipStripe.position.set(L.rRotor - 0.10 * S, 0, 0);
            bladeHolder.add(bladeMesh, tipStripe);
        }
    }
    nacelleGeo.dispose();
    spinnerGeo.dispose();
    exhaustCoreGeo.dispose();
    bladeGeo.dispose();

    const hStabGeo = makeLoftSurface(
        [[-L.tailSpanHalf, L.beltlineY + 0.08 * S, L.tailZ], [L.tailSpanHalf, L.beltlineY + 0.08 * S, L.tailZ]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.09 * S, chord: 0.52 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.11 * S, chord: 0.58 * S },
            { t: 1, profile: 'airfoil', thickness: 0.09 * S, chord: 0.52 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    fuselagePivot.add(markNamedPart(makeMesh('tail_h_stabilizer', hStabGeo, matHullDark)));
    hStabGeo.dispose();

    const vFinGeo = makeLoftSurface(
        [[0, -0.18 * S, 0], [0, 0.86 * S, -0.24 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.08 * S, chord: 0.62 * S },
            { t: 1, profile: 'airfoil', thickness: 0.05 * S, chord: 0.36 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const finSweepRad = Math.atan2(0.24, 1.04);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const finX = sgn * L.tailSpanHalf;
        const finY = L.beltlineY + 0.08 * S;
        const finMesh = makeMesh(`tail_vfin_${tag}`, vFinGeo, matHull);
        finMesh.position.set(finX, finY, L.tailZ);
        fuselagePivot.add(finMesh);

        mountSurfaceDecal(`tail_marking_${tag}`, finMesh, decalTailMat, [0.24 * S, 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.14 * S], conformToSurface: 'auto'
        });

        const rudderPivot = markNamedPart(mountPivotAtLocal(`rudder_${tag}_pivot`, fuselagePivot, [finX, finY + 0.32 * S, L.tailZ - 0.34 * S], {
            role: 'control_surface', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
        }));
        const rudderOff = makeOffsetGroup(rudderPivot, `rudder_${tag}_offset`, { rot: [-finSweepRad, 0, 0] });
        const rudderBlade = makeMesh(`rudder_blade_${tag}`, makeRoundedBox(0.045 * S, 0.72 * S, 0.14 * S, 0.012 * S, 1, 2.4), matAccent);
        rudderBlade.position.set(0, 0, -0.06 * S);
        rudderOff.add(rudderBlade);
    }
    vFinGeo.dispose();

    const cargoBay = makeMesh('rear_cargo_bay', makeRecessedPanel(0.84 * S, 0.56 * S, 0.28 * S, 0.05 * S, 0.20 * S, 0.012 * S, { upAxis: '-z' }), matTrim);
    cargoBay.position.set(0, L.bellyY + 0.34 * S, L.rampHingeZ - 0.02 * S);
    fuselagePivot.add(cargoBay);

    const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', fuselagePivot, [0, L.bellyY + 0.08 * S, L.rampHingeZ], {
        role: 'door_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 48] }, defaultOpenRatio: openAmount
    }));
    const rampOff = makeOffsetGroup(rampPivot, 'ramp_offset', { rot: [openAmount * 0.72, 0, 0] });
    const rampSlab = makeMesh('rear_cargo_ramp', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.08 * S, 0.66 * S, 0.016 * S, 2, 2.4)), matHullDark);
    rampSlab.position.set(0, 0.20 * S, -0.30 * S);
    rampSlab.rotation.x = 0.58;
    rampOff.add(rampSlab);

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', fuselagePivot, [0, L.bellyY + 0.04 * S, 2.02 * S], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-110, 110] }
    }));
    const turretBase = makeMesh('chin_turret_ring', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.20 * S, -0.10 * S], [0, -0.10 * S]], 12), matTrim);
    const turretYoke = makeMesh('chin_turret_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.26 * S, 0.025 * S, 2, 2.4)), matHullDark);
    turretYoke.position.set(0, -0.14 * S, 0);
    turretPivot.add(turretBase, turretYoke);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, -0.18 * S, 0.04 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 35] }
    }));
    const gunHousing = makeMesh('gatling_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.34 * S, 0.022 * S, 2, 2.4)), matTrim);
    gunHousing.position.set(0, 0, 0.12 * S);
    barrelPitchPivot.add(gunHousing);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.24 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.07 * S, 0] }
    }));
    const barrelGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.52 * S], [0, 0.52 * S]], 8);
    barrelGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
        const brl = makeMesh(`gatling_barrel_${i}`, barrelGeo, matMetal);
        brl.position.set(Math.cos(ang) * 0.032 * S, Math.sin(ang) * 0.032 * S, 0);
        recoilPivot.add(brl);
    }
    const muzzleClamp = makeMesh('gatling_clamp', makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.06 * S], [0, 0.06 * S]], 10), matAccent);
    muzzleClamp.rotation.x = Math.PI * 0.5;
    muzzleClamp.position.set(0, 0, 0.36 * S);
    recoilPivot.add(muzzleClamp);
    barrelGeo.dispose();

    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, L.bellyY + 0.06 * S, L.noseGearZ], {
        role: 'landing_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 86] }
    }));
    const noseDropY = -(L.bellyY + 0.06 * S - L.rNoseWheel);
    makeStrutBetween('nose_oleo_strut', [0, 0.02 * S, 0], [0, noseDropY + 0.10 * S, 0], [0.042 * S, 0.032 * S], matChrome, { embed: 0.02 * S, parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, -0.02 * S, -0.22 * S], [0, noseDropY + 0.14 * S, 0], 0.022 * S, matTrim, { embed: 0.02 * S, parent: gearFrontPivot });
    makeStrutBetween('nose_yoke_arm', [0, noseDropY + 0.10 * S, 0], [0.09 * S, noseDropY, 0], 0.024 * S, matMetal, { embed: 0.02 * S, parent: gearFrontPivot });
    makeStrutBetween('nose_axle_stub', [0.09 * S, noseDropY, 0], [-0.02 * S, noseDropY, 0], 0.024 * S, matMetal, { embed: 0.02 * S, parent: gearFrontPivot });
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, noseDropY, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rNoseWheel, tireW: L.tireW * 0.85, side: 'l' }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    const mainDropY = -(L.bellyY + 0.10 * S - L.rWheel);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, L.bellyY + 0.10 * S, L.mainGearZ], {
            role: 'landing_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-86, 0] }
        }));
        makeStrutBetween(`main_oleo_${side}`, [0, 0.02 * S, 0], [0, mainDropY + 0.06 * S, 0], [0.048 * S, 0.036 * S], matChrome, { embed: 0.02 * S, parent: gearPivot });
        makeStrutBetween(`main_brace_${side}`, [-sgn * 0.16 * S, 0, 0.24 * S], [0, mainDropY + 0.14 * S, 0], 0.026 * S, matTrim, { embed: 0.02 * S, parent: gearPivot });
        makeStrutBetween(`main_axle_${side}`, [0, mainDropY, 0], [sgn * 0.12 * S, mainDropY, 0], 0.028 * S, matMetal, { embed: 0.02 * S, parent: gearPivot });
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [sgn * 0.11 * S, mainDropY, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, {
            tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
        });
    }

    if (L.hasOrdnancePods) {
        const podGeo = makeLatheProfile([
            [0, -0.34 * S], [0.13 * S, -0.32 * S], [0.14 * S, 0.30 * S], [0.12 * S, 0.34 * S], [0, 0.34 * S]
        ], 12);
        podGeo.rotateX(Math.PI * 0.5);
        const missileGeo = makeLatheProfile([
            [0, -0.38 * S], [0.044 * S, -0.36 * S], [0.044 * S, 0.28 * S], [0.024 * S, 0.38 * S], [0, 0.42 * S]
        ], 10);
        missileGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const stub = makeMesh(`ordnance_stub_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.09 * S, 0.44 * S, 0.02 * S, 2, 2.4)), matHullDark);
            stub.position.set(sgn * (L.fuselageHalfW + 0.34 * S), L.bellyY + 0.42 * S, 0.18 * S);
            stub.rotation.z = -sgn * 0.10;
            fuselagePivot.add(stub);

            makeStrutBetween(`pod_pylon_${tag}`, [sgn * (L.fuselageHalfW + 0.38 * S), L.bellyY + 0.40 * S, 0.18 * S], [sgn * (L.fuselageHalfW + 0.38 * S), L.bellyY + 0.22 * S, 0.18 * S], 0.036 * S, matTrim, { embed: 0.02 * S, parent: fuselagePivot });
            const rocketPod = makeMesh(`rocket_pod_${tag}`, podGeo, matHull);
            rocketPod.position.set(sgn * (L.fuselageHalfW + 0.38 * S), L.bellyY + 0.20 * S, 0.20 * S);
            const podCap = makeMesh(`rocket_pod_cap_${tag}`, makeRoundedBox(0.18 * S, 0.18 * S, 0.04 * S, 0.02 * S, 1, 2.4), matAccent);
            podCap.position.set(sgn * (L.fuselageHalfW + 0.38 * S), L.bellyY + 0.20 * S, 0.53 * S);
            fuselagePivot.add(rocketPod, podCap);

            const mRail = makeMesh(`missile_rail_${tag}`, makeRoundedBox(0.06 * S, 0.07 * S, 0.54 * S, 0.012 * S, 1, 2.4), matTrim);
            mRail.position.set(sgn * (L.fuselageHalfW + 0.68 * S), L.bellyY + 0.36 * S, 0.18 * S);
            const missile = makeMesh(`agm_missile_${tag}`, missileGeo, matHullDark);
            missile.position.set(sgn * (L.fuselageHalfW + 0.68 * S), L.bellyY + 0.26 * S, 0.22 * S);
            fuselagePivot.add(mRail, missile);
        }
        podGeo.dispose();
        missileGeo.dispose();
    }

    makeStrutBetween('refuel_probe_boom', [-L.fuselageHalfW * 0.68, L.beltlineY - 0.18 * S, 1.54 * S], [-L.fuselageHalfW * 0.82, L.beltlineY - 0.24 * S, 2.66 * S], [0.028 * S, 0.020 * S], matMetal, { embed: 0.03 * S, parent: fuselagePivot });
    const probeTip = makeMesh('refuel_probe_tip', makeLatheProfile([[0, 0], [0.034 * S, 0.02 * S], [0.024 * S, 0.10 * S], [0, 0.12 * S]], 10), matChrome);
    probeTip.rotation.x = Math.PI * 0.5;
    probeTip.position.set(-L.fuselageHalfW * 0.82, L.beltlineY - 0.24 * S, 2.64 * S);
    fuselagePivot.add(probeTip);

    const satcomDome = makeMesh('dorsal_satcom_dome', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.20 * S, 0.08 * S], [0.12 * S, 0.13 * S], [0, 0.14 * S]], 14), matHullDark);
    satcomDome.position.set(0.24 * S, L.dorsalTopY + 0.16 * S, -0.78 * S);
    makeStrutBetween('comms_whip_mast', [0.26 * S, L.dorsalTopY + 0.08 * S, -1.26 * S], [0.28 * S, L.dorsalTopY + 0.62 * S, -1.42 * S], [0.016 * S, 0.008 * S], matTrim, { embed: 0.03 * S, parent: fuselagePivot });
    fuselagePivot.add(satcomDome);

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.54 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', nacelles.l, [0, -L.nacelleLen * 0.56, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', nacelles.r, [0, -L.nacelleLen * 0.56, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(fuselageMesh, { name: 'col_gunship_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_gunship_wing', type: 'box', parentNode: fuselagePivot,
        center: [0, L.wingY + 0.02 * S, L.wingZ - 0.08 * S],
        halfExtents: [L.wingHalfSpan, 0.14 * S, L.wingRootChord * 0.52], layer: 'vehicle'
    });
    addCollider({
        name: 'col_nacelle_l', type: 'capsule', parentNode: nacelles.l,
        center: [0, 0, 0], radius: L.rNacelle, height: L.nacelleLen, axis: 'y', layer: 'vehicle'
    });
    addCollider({
        name: 'col_nacelle_r', type: 'capsule', parentNode: nacelles.r,
        center: [0, 0, 0], radius: L.rNacelle, height: L.nacelleLen, axis: 'y', layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.wingSpanTotal.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}