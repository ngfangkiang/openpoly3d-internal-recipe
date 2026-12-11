// Asset: sci_fi_freighter | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Scale: 1:1 meters

export const meta = {
    id: 'sci_fi_freighter',
    name: 'Sci-Fi Heavy Freighter',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_transport', 'openable_ramp', 'vtol_thrusters'],
    sceneTags: ['scifi', 'spaceship', 'freighter', 'cargo', 'spacecraft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_ochre', options: ['industrial_ochre', 'orbital_white', 'frontier_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.6 },
        cargoPods: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Hauler', values: { colorway: 'industrial_ochre', accentColor: '', hullLength: 6.4, cargoPods: 4, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Orbital Courier', values: { colorway: 'orbital_white', accentColor: '', hullLength: 5.6, cargoPods: 2, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Convoy Open', values: { colorway: 'industrial_ochre', accentColor: '', hullLength: 7.4, cargoPods: 6, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Orbital Dock', values: { colorway: 'frontier_slate', accentColor: '#00E5FF', hullLength: 6.4, cargoPods: 4, openAmount: 0.25, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Unloaded Frame', values: { colorway: 'orbital_white', accentColor: '#FF9E2C', hullLength: 6.8, cargoPods: 0, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_cargo_container', 'spaceport_landing_pad', 'fuel_tug_drone', 'eva_dock_engineer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildVehicleWheel, buildTelescopingPiston,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_ochre', 'orbital_white', 'frontier_slate'], 'industrial_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.6, 7.4, 6.4);
    const cargoPods = clampInt(options.cargoPods, 0, 6, 4);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, cargoPods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_ochre: { hull: '#D98C36', secondary: '#3B424D', cargo: '#C84B31', cargoAlt: '#4A6FA5', metal: '#A8B3BE', light: '#00E5FF', thruster: '#FF9E2C' },
        orbital_white: { hull: '#E8EEF4', secondary: '#303844', cargo: '#D4A24C', cargoAlt: '#2F6FD6', metal: '#B8C4D0', light: '#00E5FF', thruster: '#38B6FF' },
        frontier_slate: { hull: '#4A5564', secondary: '#252B33', cargo: '#C93B4B', cargoAlt: '#D4A24C', metal: '#9AA6B2', light: '#00E5FF', thruster: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_ochre;
    const lightHex = resolveHex(accentColor, pal.light);
    const thrusterHex = resolveHex(accentColor, pal.thruster);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const L = strictLayout({
        S,
        len,
        halfL,
        hullHalfW: 1.18 * S,
        bellyY: 0.66 * S,
        beltlineY: 1.48 * S,
        cockpitFrontZ: halfL - 0.52 * S,
        cockpitRearZ: halfL - 1.98 * S,
        cockpitW: 1.10 * S,
        tubDepth: 0.44 * S,
        cargoStartZ: halfL - 2.38 * S,
        cargoEndZ: -halfL + 1.05 * S,
        wingRootZ: -0.35 * S,
        wingSpan: 5.50 * S,
        wingHalfSpan: 2.75 * S,
        rWheel: 0.26 * S,
        tireW: 0.20 * S,
        frontGearZ: halfL - 1.15 * S,
        rearGearZ: -0.68 * S,
        rearGearX: 1.28 * S,
        rMainNozzle: 0.36 * S,
        rVtolNozzle: 0.24 * S
    });

    const matHull = makeMat('mat_freighter_hull', 'primary_surface', {
        color: pal.hull, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.36, metalness: 0.18,
        hdrClearcoat: 0.35, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_freighter_trim', 'secondary_trim', {
        color: pal.secondary, roughness: 0.72, metalness: 0.14, microKind: 'panel_lines'
    });
    const matDarkFrame = makeMat('mat_freighter_frame', 'secondary_trim', {
        color: '#232830', roughness: 0.78, metalness: 0.18, microKind: 'carbon_weave'
    });
    const matCargoA = makeMat('mat_cargo_pod_a', 'primary_surface', {
        color: pal.cargo, roughness: 0.44, metalness: 0.12, microKind: 'panel_lines'
    });
    const matCargoB = makeMat('mat_cargo_pod_b', 'cloth_accent', {
        color: pal.cargoAlt, roughness: 0.46, metalness: 0.12, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_freighter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_freighter_chrome', 'metal_hardware', {
        color: '#D6E0EA', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_freighter_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matTire = makeMat('mat_gear_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_gear_rim', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_gear_rotor', 'metal_hardware', {
        color: '#6B737E', roughness: 0.36, metalness: 0.50, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_gear_caliper', 'primary_surface', {
        color: '#D4A24C', roughness: 0.32, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_cockpit_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_freighter_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matThruster = makeMat('mat_freighter_thruster', 'emissive_core', {
        color: thrusterHex, roughness: 0.14, metalness: 0.05,
        emissive: thrusterHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: thrusterHex, dayEmissiveIntensity: 0.45, nightEmissive: thrusterHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_nav_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.16, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.3, nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_nav_green', 'emissive_core', {
        color: '#2EE59D', roughness: 0.16, metalness: 0.05,
        emissive: '#2EE59D', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#2EE59D', dayEmissiveIntensity: 0.3, nightEmissive: '#2EE59D', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('mat_freighter_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B33';
        ctx.fillRect(16, 20, w - 32, h - 40);
        ctx.fillStyle = '#FF9E2C';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(26 + i * 32, h - 20);
            ctx.lineTo(44 + i * 32, h - 20);
            ctx.lineTo(58 + i * 32, h - 54);
            ctx.lineTo(40 + i * 32, h - 54);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('HV-07 CARGO', 228, 76, 250);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('ORBITAL FREIGHT', 230, 114, 240);
    }, { width: 512, height: 160, roughness: 0.42 });

    const matDeckDecal = makeCanvasDecal('mat_deck_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('DOCK BAY 01', w * 0.5, 92, w - 60);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('CAUTION // THRUST', w * 0.5, 136, w - 60);
    }, { width: 512, height: 180, roughness: 0.5 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_ochre;
        const lx = rHex(applied.accentColor, p.light);
        const tx = rHex(applied.accentColor, p.thruster);
        if (matByName.mat_freighter_hull) matByName.mat_freighter_hull.color.set(p.hull);
        if (matByName.mat_freighter_trim) matByName.mat_freighter_trim.color.set(p.secondary);
        if (matByName.mat_cargo_pod_a) matByName.mat_cargo_pod_a.color.set(p.cargo);
        if (matByName.mat_cargo_pod_b) matByName.mat_cargo_pod_b.color.set(p.cargoAlt);
        if (matByName.mat_freighter_light) {
            matByName.mat_freighter_light.color.set(lx);
            setDayEmissive(matByName.mat_freighter_light, lx, 0.32);
            setNightEmissive(matByName.mat_freighter_light, lx, 1.55);
        }
        if (matByName.mat_freighter_thruster) {
            matByName.mat_freighter_thruster.color.set(tx);
            setDayEmissive(matByName.mat_freighter_thruster, tx, 0.45);
            setNightEmissive(matByName.mat_freighter_thruster, tx, 1.65);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const sTail = makeFuselageCockpitSection(L.hullHalfW * 0.88, L.beltlineY + 0.14 * S, L.beltlineY + 0.14 * S, L.bellyY + 0.08 * S, 0.48 * S, { closed: true, crownY: L.beltlineY + 0.36 * S });
    const sCargoRear = makeFuselageCockpitSection(L.hullHalfW * 1.0, L.beltlineY + 0.12 * S, L.beltlineY + 0.12 * S, L.bellyY, 0.52 * S, { closed: true, crownY: L.beltlineY + 0.34 * S });
    const sCargoFwd = makeFuselageCockpitSection(L.hullHalfW * 1.02, L.beltlineY + 0.08 * S, L.beltlineY + 0.08 * S, L.bellyY, 0.54 * S, { closed: true, crownY: L.beltlineY + 0.28 * S });
    const sBulkRear = makeFuselageCockpitSection(L.hullHalfW * 0.94, L.beltlineY, L.beltlineY, L.bellyY + 0.02 * S, L.cockpitW * 0.5, { closed: true, crownY: L.beltlineY + 0.16 * S });
    const sBayRear = makeFuselageCockpitSection(L.hullHalfW * 0.92, L.beltlineY, L.beltlineY - L.tubDepth, L.bellyY + 0.02 * S, L.cockpitW * 0.5, { chineY: L.bellyY + 0.36 * S });
    const sBayFwd = makeFuselageCockpitSection(L.hullHalfW * 0.78, L.beltlineY - 0.04 * S, L.beltlineY - L.tubDepth, L.bellyY + 0.08 * S, L.cockpitW * 0.46, { chineY: L.bellyY + 0.34 * S });
    const sBulkFwd = makeFuselageCockpitSection(L.hullHalfW * 0.74, L.beltlineY - 0.06 * S, L.beltlineY - 0.06 * S, L.bellyY + 0.10 * S, L.cockpitW * 0.44, { closed: true, crownY: L.beltlineY + 0.04 * S });
    const sNose = makeFuselageCockpitSection(L.hullHalfW * 0.46, L.beltlineY - 0.28 * S, L.beltlineY - 0.28 * S, L.bellyY + 0.24 * S, 0.26 * S, { closed: true, crownY: L.beltlineY - 0.22 * S });

    const zList = [
        -L.halfL + 0.24 * S,
        L.cargoEndZ,
        L.cargoStartZ,
        L.cockpitRearZ - 0.08 * S,
        L.cockpitRearZ + 0.04 * S,
        L.cockpitFrontZ - 0.04 * S,
        L.cockpitFrontZ + 0.08 * S,
        L.halfL
    ];
    const zMin = zList[0];
    const zSpan = zList[zList.length - 1] - zMin;
    const hullPath = zList.map(z => [0, 0, z]);
    const hullProfiles = [sTail, sCargoRear, sCargoFwd, sBulkRear, sBayRear, sBayFwd, sBulkFwd, sNose];
    const hullStations = hullProfiles.map((profile, idx) => ({ t: (zList[idx] - zMin) / zSpan, profile }));

    const hullGeo = makeLoftSurface(hullPath, hullStations, { tubularSeg: 28, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false });
    const hullMesh = markNamedPart(makeMesh('freighter_hull_body', hullGeo, matHull));
    fuselagePivot.add(hullMesh);
    hullGeo.dispose();

    const noseBumper = makeMesh('nose_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.hullHalfW * 0.88, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.4)), matTrim);
    noseBumper.position.set(0, L.bellyY + 0.42 * S, L.halfL - 0.02 * S);
    fuselagePivot.add(noseBumper);

    const cockpit = buildAircraftCockpit('freighter_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: lightHex
    }, { trim: matTrim, interior: matDarkFrame, seat: matCargoA, dark: matDarkFrame, accent: matBrass, glass: matGlass });

    const canopy = buildVehicleCanopy('freighter_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, maxOpenDeg: 52, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, body: matHull });

    buildTelescopingPiston(
        'canopy_actuator', fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.022 * S, 0.013 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    const spineGeo = makeLoftSurface(
        [[0, L.beltlineY + 0.30 * S, L.cargoEndZ - 0.35 * S], [0, L.beltlineY + 0.24 * S, L.cargoStartZ + 0.18 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.46 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.42 * S }
        ],
        { tubularSeg: 10, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const dorsalSpine = markNamedPart(makeMesh('dorsal_spine', spineGeo, matTrim));
    fuselagePivot.add(dorsalSpine);
    spineGeo.dispose();

    const deckPlate = makeMesh('dorsal_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.08 * S, (L.cargoStartZ - L.cargoEndZ) * 0.82, 0.018 * S, 2, 2.4)), matHull);
    deckPlate.position.set(0, L.beltlineY + 0.46 * S, (L.cargoStartZ + L.cargoEndZ) * 0.5);
    fuselagePivot.add(deckPlate);
    mountSurfaceDecal('decal_deck_stencil', deckPlate, matDeckDecal, [0.64 * S, 0.24 * S], { face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.18 * S] });

    const ribCount = 3;
    const cargoSpanZ = L.cargoStartZ - L.cargoEndZ;
    for (let i = 0; i < ribCount; i++) {
        const u = ribCount === 1 ? 0.5 : i / (ribCount - 1);
        const zRib = L.cargoEndZ + 0.26 * S + u * (cargoSpanZ - 0.52 * S);
        const rib = makeMesh(`hull_gantry_rib_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(L.hullHalfW * 2.16, 0.16 * S, 0.18 * S, 0.024 * S, 2, 2.5)), matDarkFrame);
        rib.position.set(0, L.beltlineY + 0.26 * S, zRib);
        fuselagePivot.add(rib);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flankPanel = makeMesh(`hull_flank_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.46 * S, cargoSpanZ * 0.86, 0.025 * S, 2, 2.4)), matHull);
        flankPanel.position.set(sgn * (L.hullHalfW + 0.02 * S), L.bellyY + 0.46 * S, (L.cargoStartZ + L.cargoEndZ) * 0.5);
        fuselagePivot.add(flankPanel);

        mountSurfaceDecal(`decal_hull_livery_${tag}`, flankPanel, matHullDecal, [1.45 * S, 0.36 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005
        });

        const intake = makeMesh(`side_intake_${tag}`, makeRecessedPanel(0.16 * S, 0.32 * S, 0.72 * S, 0.032 * S, 0.065 * S, 0.012 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkFrame);
        intake.position.set(sgn * (L.hullHalfW * 0.96), L.bellyY + 0.56 * S, L.cockpitRearZ - 0.18 * S);
        fuselagePivot.add(intake);

        const rail = makeMesh(`cargo_rail_${tag}`, makeRoundedBox(0.10 * S, 0.10 * S, cargoSpanZ * 0.94, 0.016 * S, 1, 2.6), matMetal);
        rail.position.set(sgn * (L.hullHalfW * 0.88), L.beltlineY + 0.36 * S, (L.cargoStartZ + L.cargoEndZ) * 0.5);
        fuselagePivot.add(rail);
    }

    const pairsCount = Math.floor(cargoPods / 2);
    const podLen = Math.min(0.92 * S, (cargoSpanZ - 0.32 * S) / Math.max(2, pairsCount) - 0.12 * S);
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.52 * S, podLen, 0.04 * S, 2, 2.4));
    const podCapGeo = makeRoundedBox(0.60 * S, 0.12 * S, podLen * 0.24, 0.016 * S, 1, 2.5);
    for (let i = 0; i < pairsCount; i++) {
        const u = pairsCount === 1 ? 0.5 : i / (pairsCount - 1);
        const zPod = L.cargoEndZ + podLen * 0.65 + u * Math.max(0.1 * S, cargoSpanZ - podLen * 1.3);
        const podMat = i % 2 === 0 ? matCargoA : matCargoB;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const xPod = sgn * (L.hullHalfW * 0.96);
            const yPod = L.beltlineY + 0.58 * S;
            const pod = makeMesh(`cargo_pod_${i}_${tag}`, podGeo, podMat);
            pod.position.set(xPod, yPod, zPod);
            const clampA = makeMesh(`cargo_clamp_f_${i}_${tag}`, podCapGeo, matDarkFrame);
            clampA.position.set(xPod, yPod - 0.22 * S, zPod + podLen * 0.32);
            const clampB = makeMesh(`cargo_clamp_r_${i}_${tag}`, podCapGeo, matDarkFrame);
            clampB.position.set(xPod, yPod - 0.22 * S, zPod - podLen * 0.32);
            fuselagePivot.add(pod, clampA, clampB);
        }
    }
    podGeo.dispose();
    podCapGeo.dispose();

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', fuselagePivot, [-0.46 * S, L.beltlineY + 0.50 * S, L.cargoStartZ - 0.28 * S], {
        role: 'rotary_sensor', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y' }
    }));
    const radarMast = makeMesh('radar_mast', makeRoundedBox(0.12 * S, 0.34 * S, 0.12 * S, 0.02 * S, 1, 2.4), matDarkFrame);
    radarMast.position.set(0, 0.15 * S, 0);
    const dishGeo = makeLatheProfile([[0, 0], [0.08 * S, 0.01 * S], [0.24 * S, 0.07 * S], [0.26 * S, 0.09 * S], [0.22 * S, 0.10 * S], [0.06 * S, 0.04 * S], [0, 0.03 * S]], 14);
    dishGeo.rotateX(Math.PI * 0.38);
    const radarDish = makeMesh('radar_dish', dishGeo, matMetal);
    radarDish.position.set(0, 0.34 * S, 0.06 * S);
    const feedHorn = makeMesh('radar_feed_horn', makeRoundedBox(0.05 * S, 0.05 * S, 0.14 * S, 0.01 * S, 1, 2.5), matBrass);
    feedHorn.position.set(0, 0.39 * S, 0.14 * S);
    radarPivot.add(radarMast, radarDish, feedHorn);
    dishGeo.dispose();

    const cryoGeo = makeLatheProfile([[0, 0], [0.16 * S, 0.04 * S], [0.18 * S, 0.18 * S], [0.18 * S, 0.86 * S], [0.16 * S, 0.98 * S], [0, 1.02 * S]], 12);
    cryoGeo.rotateX(Math.PI * 0.5);
    const cryoTank = makeMesh('port_cryo_tank', cryoGeo, matBrass);
    cryoTank.position.set(0.56 * S, L.beltlineY + 0.34 * S, L.cargoEndZ + 0.18 * S);
    const pipeGeo = makeTaperedTube(
        [[0.56 * S, L.beltlineY + 0.34 * S, L.cargoEndZ + 0.18 * S], [0.56 * S, L.beltlineY + 0.34 * S, L.cargoEndZ - 0.34 * S], [0.42 * S, L.beltlineY + 0.12 * S, L.cargoEndZ - 0.52 * S]],
        0.042 * S, 10, 8
    );
    const cryoPipe = makeMesh('port_cryo_conduit', pipeGeo, matChrome);
    fuselagePivot.add(cryoTank, cryoPipe);
    cryoGeo.dispose();
    pipeGeo.dispose();

    for (let a = 0; a < 2; a++) {
        const ant = makeMesh(`aft_comm_antenna_${a}`, makeRoundedBox(0.028 * S, (0.58 - a * 0.16) * S, 0.028 * S, 0.008 * S, 1, 2.6), matChrome);
        ant.position.set((0.46 + a * 0.14) * S, L.beltlineY + (0.64 - a * 0.08) * S, -L.halfL + 0.52 * S);
        fuselagePivot.add(ant);
    }

    const vtolNozzleGeo = makeLatheProfile([
        [0, 0], [L.rVtolNozzle * 0.88, 0.02 * S], [L.rVtolNozzle * 1.06, 0.18 * S],
        [L.rVtolNozzle * 0.84, 0.42 * S], [0, 0.42 * S]
    ], 14);
    vtolNozzleGeo.rotateX(-Math.PI * 0.5);

    const vtolCoreGeo = makeLatheProfile([[0, 0], [L.rVtolNozzle * 0.68, 0.02 * S], [L.rVtolNozzle * 0.62, 0.12 * S], [0, 0.12 * S]], 12);
    vtolCoreGeo.rotateX(-Math.PI * 0.5);

    const nacelleHosts = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = makeLoftSurface(
            [[sgn * (L.hullHalfW * 0.86), L.bellyY + 0.64 * S, L.wingRootZ], [sgn * (L.wingHalfSpan - 0.46 * S), L.bellyY + 0.72 * S, L.wingRootZ - 0.42 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.28 * S, chord: 1.56 * S },
                { t: 1, profile: 'airfoil', thickness: 0.18 * S, chord: 1.04 * S }
            ],
            { tubularSeg: 8, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        const wingMesh = markNamedPart(makeMesh(`cargo_wing_${side}`, wingGeo, matHull));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        const wingPylon = makeMesh(`wing_root_fairing_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 1.44 * S, 0.05 * S, 2, 2.4)), matTrim);
        wingPylon.position.set(sgn * (L.hullHalfW + 0.04 * S), L.bellyY + 0.64 * S, L.wingRootZ);
        fuselagePivot.add(wingPylon);

        const nacPivot = markNamedPart(mountPivotAtLocal(`nacelle_${side}_pivot`, fuselagePivot, [sgn * (L.wingHalfSpan - 0.32 * S), L.bellyY + 0.72 * S, L.wingRootZ - 0.44 * S], {
            role: 'vtol_nacelle', axes: ['x'], limitsDeg: { x: [-90, 15] }
        }));
        const nacHost = makeOffsetGroup(nacPivot, `nacelle_${side}_offset`, { rot: [-openAmount * 1.15, 0, 0] });
        nacelleHosts[side] = nacHost;

        const nacBody = makeMesh(`nacelle_housing_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.56 * S, 1.48 * S, 0.08 * S, 2, 2.3)), matHull);
        const nacIntake = makeMesh(`nacelle_intake_${side}`, makeRecessedPanel(0.44 * S, 0.40 * S, 0.14 * S, 0.04 * S, 0.08 * S, 0.014 * S, { upAxis: '+z' }), matDarkFrame);
        nacIntake.position.set(0, 0, 0.72 * S);
        const nacNozzle = makeMesh(`nacelle_nozzle_${side}`, vtolNozzleGeo, matDarkFrame);
        nacNozzle.position.set(0, 0, -0.70 * S);
        const nacCore = makeMesh(`nacelle_core_${side}`, vtolCoreGeo, matThruster, false);
        nacCore.position.set(0, 0, -1.04 * S);
        const nacFin = makeMesh(`nacelle_winglet_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.52 * S, 0.64 * S, 0.018 * S, 2, 2.5)), matTrim);
        nacFin.position.set(sgn * 0.31 * S, 0.24 * S, -0.18 * S);
        const navBulb = makeMesh(`nav_strobe_${side}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.16 * S, 0.02 * S, 1, 2.6), side === 'l' ? matNavRed : matNavGreen, false);
        navBulb.position.set(sgn * 0.33 * S, 0.44 * S, -0.02 * S);
        nacHost.add(nacBody, nacIntake, nacNozzle, nacCore, nacFin, navBulb);
    }
    vtolNozzleGeo.dispose();
    vtolCoreGeo.dispose();

    const aftBlock = makeMesh('aft_engine_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.hullHalfW * 1.88, 0.92 * S, 0.78 * S, 0.06 * S, 2, 2.4)), matTrim);
    aftBlock.position.set(0, L.bellyY + 0.56 * S, -L.halfL + 0.46 * S);
    fuselagePivot.add(aftBlock);

    const cargoBayRecess = makeMesh('rear_cargo_bay_alcove', makeRecessedPanel(1.06 * S, 0.78 * S, 0.24 * S, 0.08 * S, 0.18 * S, 0.018 * S, { upAxis: '-z' }), matDarkFrame);
    cargoBayRecess.position.set(0, L.bellyY + 0.48 * S, -L.halfL + 0.08 * S);
    fuselagePivot.add(cargoBayRecess);

    const rampPivot = markNamedPart(mountPivotAtLocal('cargo_ramp_pivot', fuselagePivot, [0, L.bellyY + 0.12 * S, -L.halfL + 0.04 * S], {
        role: 'cargo_ramp', axes: ['x'], limitsDeg: { x: [-82, 0] }, defaultOpenRatio: 0
    }));
    const rampHost = makeOffsetGroup(rampPivot, 'cargo_ramp_offset', { rot: [-openAmount * 1.12, 0, 0] });
    const rampDoor = markNamedPart(makeMesh('cargo_ramp_door', bakeConvexEdgeHighlight(makeRoundedBox(1.02 * S, 0.74 * S, 0.10 * S, 0.018 * S, 2, 2.5)), matHull));
    rampDoor.position.set(0, 0.37 * S, -0.02 * S);
    const rampTreadA = makeMesh('cargo_ramp_tread_a', makeRoundedBox(0.86 * S, 0.08 * S, 0.04 * S, 0.008 * S, 1, 2.5), matDarkFrame);
    rampTreadA.position.set(0, 0.24 * S, 0.04 * S);
    const rampTreadB = makeMesh('cargo_ramp_tread_b', makeRoundedBox(0.86 * S, 0.08 * S, 0.04 * S, 0.008 * S, 1, 2.5), matDarkFrame);
    rampTreadB.position.set(0, 0.52 * S, 0.04 * S);
    rampHost.add(rampDoor, rampTreadA, rampTreadB);

    buildTelescopingPiston(
        'ramp_piston_l', fuselagePivot,
        [0.54 * S, L.bellyY + 0.74 * S, -L.halfL + 0.18 * S],
        rampHost, [0.54 * S, 0.52 * S, 0.02 * S],
        [0.026 * S, 0.015 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.3 }
    );

    const mainNozzleGeo = makeLatheProfile([
        [0, 0], [L.rMainNozzle * 0.92, 0.02 * S], [L.rMainNozzle * 1.08, 0.22 * S],
        [L.rMainNozzle * 0.86, 0.52 * S], [0, 0.52 * S]
    ], 16);
    mainNozzleGeo.rotateX(-Math.PI * 0.5);
    const mainCoreGeo = makeLatheProfile([[0, 0], [L.rMainNozzle * 0.72, 0.02 * S], [L.rMainNozzle * 0.65, 0.14 * S], [0, 0.14 * S]], 14);
    mainCoreGeo.rotateX(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nx = sgn * 0.86 * S;
        const ny = L.bellyY + 0.66 * S;
        const nz = -L.halfL + 0.04 * S;
        const nozzle = markNamedPart(makeMesh(`main_engine_nozzle_${tag}`, mainNozzleGeo, matDarkFrame));
        nozzle.position.set(nx, ny, nz);
        const core = makeMesh(`main_engine_core_${tag}`, mainCoreGeo, matThruster, false);
        core.position.set(nx, ny, nz - 0.36 * S);
        fuselagePivot.add(nozzle, core);

        for (let f = 0; f < 2; f++) {
            const fin = makeMesh(`aft_radiator_fin_${tag}_${f}`, makeRoundedBox(0.06 * S, 0.42 * S, 0.58 * S, 0.012 * S, 1, 2.5), matMetal);
            fin.position.set(sgn * (0.64 + f * 0.24) * S, L.bellyY + 1.08 * S, -L.halfL + 0.48 * S);
            fuselagePivot.add(fin);
        }

        const floodBezel = makeMesh(`dock_light_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matDarkFrame);
        floodBezel.position.set(sgn * 0.62 * S, L.bellyY + 0.50 * S, L.halfL - 0.22 * S);
        const floodLens = makeMesh(`dock_light_lens_${tag}`, makeRoundedBox(0.19 * S, 0.08 * S, 0.028 * S, 0.010 * S, 1, 2.6), matLight, false);
        floodLens.position.set(sgn * 0.62 * S, L.bellyY + 0.50 * S, L.halfL - 0.18 * S);
        fuselagePivot.add(floodBezel, floodLens);
    }
    mainNozzleGeo.dispose();
    mainCoreGeo.dispose();

    const gearDefs = [
        { tag: 'front', x: 0, yMount: L.bellyY + 0.08 * S, z: L.frontGearZ, side: 'l' },
        { tag: 'l', x: L.rearGearX, yMount: L.bellyY + 0.14 * S, z: L.rearGearZ, side: 'l' },
        { tag: 'r', x: -L.rearGearX, yMount: L.bellyY + 0.14 * S, z: L.rearGearZ, side: 'r' }
    ];
    for (const g of gearDefs) {
        const gPivot = markNamedPart(mountPivotAtLocal(`gear_${g.tag}_pivot`, fuselagePivot, [g.x, g.yMount, g.z], {
            role: 'landing_gear', axes: ['x'], limitsDeg: { x: [0, 86] }
        }));
        const dropY = -(g.yMount - L.rWheel);
        makeStrutBetween(`gear_oleo_${g.tag}`, [0, 0.04 * S, 0], [0, dropY + L.rWheel * 0.62, 0], [0.055 * S, 0.042 * S], matChrome, { parent: gPivot });
        makeStrutBetween(`gear_brace_${g.tag}`, [0, -0.02 * S, -0.22 * S], [0, dropY + L.rWheel * 0.85, 0], 0.028 * S, matDarkFrame, { parent: gPivot });
        const yoke = makeMesh(`gear_yoke_${g.tag}`, makeRoundedBox(L.tireW + 0.14 * S, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTrim);
        yoke.position.set(0, dropY + L.rWheel * 0.62, 0);
        gPivot.add(yoke);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`gear_fork_${g.tag}_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.tireW * 0.5 + 0.04 * S), dropY + L.rWheel * 0.62, 0], [sgn * (L.tireW * 0.5 + 0.04 * S), dropY, 0], 0.024 * S, matTrim, { parent: gPivot });
        }
        makeStrutBetween(`gear_axle_${g.tag}`, [-(L.tireW * 0.5 + 0.04 * S), dropY, 0], [L.tireW * 0.5 + 0.04 * S, dropY, 0], 0.026 * S, matMetal, { parent: gPivot });
        const wPivot = mountPivotAtLocal(`wheel_${g.tag}_pivot`, gPivot, [0, dropY, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        buildVehicleWheel(`wheel_${g.tag}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: g.side, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
        });
    }

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', fuselagePivot, [0.86 * S, L.bellyY + 0.66 * S, -L.halfL - 0.36 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-0.86 * S, L.bellyY + 0.66 * S, -L.halfL - 0.36 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_3', nacelleHosts.l, [0, 0, -1.10 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_4', nacelleHosts.r, [0, 0, -1.10 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('cargo_slot_1', fuselagePivot, [0, L.bellyY + 0.24 * S, -L.halfL + 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(fuselagePivot, { name: 'col_freighter_hull', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({ name: 'col_wing_l', type: 'box', parentNode: fuselagePivot, center: [L.wingHalfSpan * 0.66, L.bellyY + 0.72 * S, L.wingRootZ - 0.24 * S], halfExtents: [0.95 * S, 0.24 * S, 0.76 * S], rot: [0, -0.18, 0], layer: 'vehicle' });
    addCollider({ name: 'col_wing_r', type: 'box', parentNode: fuselagePivot, center: [-L.wingHalfSpan * 0.66, L.bellyY + 0.72 * S, L.wingRootZ - 0.24 * S], halfExtents: [0.95 * S, 0.24 * S, 0.76 * S], rot: [0, 0.18, 0], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontGearZ - L.rearGearZ).toFixed(4))
        }
    });
}