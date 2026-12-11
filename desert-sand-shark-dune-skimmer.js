// Asset: desert_sand_shark_dune_skimmer | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'desert_sand_shark_dune_skimmer',
    name: 'Desert Sand-Shark Dune Skimmer',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_canopy', 'turret_mounted'],
    sceneTags: ['vehicle', 'desert', 'dune_skimmer', 'sand_shark', 'raider', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dune_ochre', options: ['dune_ochre', 'obsidian_raider', 'crimson_nomad'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.08, min: 3.76, max: 4.40, step: 0.16 },
        hasRearTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dune Ochre Shark', values: { colorway: 'dune_ochre', accentColor: '', chassisLength: 4.08, hasRearTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nomad Scout', values: { colorway: 'crimson_nomad', accentColor: '', chassisLength: 3.76, hasRearTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Raider Open', values: { colorway: 'dune_ochre', accentColor: '', chassisLength: 4.40, hasRearTurret: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Obsidian Night Stalker', values: { colorway: 'obsidian_raider', accentColor: '#00E5FF', chassisLength: 4.08, hasRearTurret: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Dune Racer', values: { colorway: 'crimson_nomad', accentColor: '#FF9E2C', chassisLength: 4.24, hasRearTurret: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_sand_outpost_tower', 'nomad_dune_buggy_trailer', 'arid_oasis_refuel_rig', 'vinyl_desert_scavenger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildAircraftCockpit, buildVehicleCanopy, buildTelescopingPiston,
        buildElevatedTurret, buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dune_ochre', 'obsidian_raider', 'crimson_nomad'], 'dune_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.76, 4.40, 4.08);
    const hasRearTurret = options.hasRearTurret !== undefined ? Boolean(options.hasRearTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRearTurret, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        dune_ochre: { body: '#D9A45B', stripe: '#9C3B2E', trim: '#2B2F36', armor: '#525864', brass: '#D4A24C', rim: '#B8C2CC', caliper: '#E65336', light: '#FF9E2C', glass: '#5FB8D9' },
        obsidian_raider: { body: '#2C323D', stripe: '#D4A24C', trim: '#191D24', armor: '#434B58', brass: '#C89B3C', rim: '#8C96A4', caliper: '#00E5FF', light: '#00E5FF', glass: '#4DA6C8' },
        crimson_nomad: { body: '#B83A3E', stripe: '#E8C68A', trim: '#252930', armor: '#4E5460', brass: '#D8A852', rim: '#C4CCD4', caliper: '#FFBE0B', light: '#FF9E2C', glass: '#74C7E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.dune_ochre;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.96 * S,
        groundClearance: 0.28 * S,
        beltlineY: 0.90 * S,
        floorY: 0.42 * S,
        rWheel: 0.44 * S,
        tireW: 0.34 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        rearAxleZ: -chassisLength * 0.30 * S,
        trackHalfW: 0.92 * S,
        cockpitFrontZ: 0.78 * S,
        cockpitRearZ: -0.46 * S,
        cockpitW: 1.16 * S,
        turretZ: -0.86 * S,
        finBaseZ: -chassisLength * 0.38 * S,
        hasRearTurret
    });

    const matBody = makeMat('mat_skimmer_body', 'primary_surface', {
        color: pal.body, roughness: 0.38, metalness: 0.14, hdrClearcoat: 0.35,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_skimmer_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.46, metalness: 0.10, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_skimmer_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matArmor = makeMat('mat_skimmer_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_skimmer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_skimmer_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_skimmer_tire', 'secondary_trim', {
        color: '#1E2126', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_skimmer_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_skimmer_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_skimmer_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matLeather = makeMat('mat_skimmer_leather', 'wood_natural', {
        color: '#5A3A22', roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_skimmer_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.56,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_skimmer_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_skimmer_taillight', 'emissive_core', {
        color: '#FF3328', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3328', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF3328', dayEmissiveIntensity: 0.26,
        nightEmissive: '#FF3328', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matNoseDecal = makeCanvasDecal('mat_shark_nose_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.16);
        ctx.lineTo(w * 0.92, h * 0.16);
        ctx.lineTo(w * 0.84, h * 0.42);
        ctx.lineTo(w * 0.16, h * 0.42);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        const teeth = 8;
        for (let i = 0; i < teeth; i++) {
            const tx = w * (0.14 + (i / teeth) * 0.72);
            const tw = (w * 0.72) / teeth;
            ctx.beginPath();
            ctx.moveTo(tx + 2, h * 0.42);
            ctx.lineTo(tx + tw * 0.5, h * 0.72);
            ctx.lineTo(tx + tw - 2, h * 0.42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SAND-SHARK 07', w * 0.5, h * 0.29, w * 0.74);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.08, alphaTest: 0.15 });

    const matDeckEmblem = makeCanvasDecal('mat_shark_deck_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252930';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.68);
        ctx.quadraticCurveTo(w * 0.48, h * 0.18, w * 0.72, h * 0.26);
        ctx.quadraticCurveTo(w * 0.60, h * 0.52, w * 0.66, h * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DUNE-07', w * 0.5, h * 0.80, w * 0.55);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12, clipCircle: true, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dune_ochre;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_skimmer_body) matByName.mat_skimmer_body.color.set(p.body);
        if (matByName.mat_skimmer_stripe) matByName.mat_skimmer_stripe.color.set(p.stripe);
        if (matByName.mat_skimmer_trim) matByName.mat_skimmer_trim.color.set(p.trim);
        if (matByName.mat_skimmer_armor) matByName.mat_skimmer_armor.color.set(p.armor);
        if (matByName.mat_skimmer_brass) matByName.mat_skimmer_brass.color.set(p.brass);
        if (matByName.mat_skimmer_rim) matByName.mat_skimmer_rim.color.set(p.rim);
        if (matByName.mat_skimmer_caliper) matByName.mat_skimmer_caliper.color.set(p.caliper);
        if (matByName.mat_skimmer_glass) matByName.mat_skimmer_glass.color.set(p.glass);
        if (matByName.mat_skimmer_light) {
            matByName.mat_skimmer_light.color.set(lx);
            setDayEmissive(matByName.mat_skimmer_light, lx, 0.32);
            setNightEmissive(matByName.mat_skimmer_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.16 * S,
        trunkSlopeDrop: 0.08 * S,
        hoodLength: 1.05 * S,
        trunkLength: 0.92 * S,
        cockpitCutout: { zRear: L.cockpitRearZ, zFront: L.cockpitFrontZ, floorY: L.floorY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.062 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.062 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('skimmer_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const noseProwGeo = makeBeveledExtrude([
        [-0.58 * S, -0.14 * S], [0.58 * S, -0.14 * S],
        [0.44 * S, 0.12 * S], [0, 0.18 * S], [-0.44 * S, 0.12 * S]
    ], 0.42 * S, 0.022 * S, { axis: 'z', bevelSegments: 2 });
    const noseProw = markNamedPart(makeMesh('shark_nose_prow', bakeConvexEdgeHighlight(noseProwGeo), matBody));
    noseProw.position.set(0, L.groundClearance + 0.30 * S, L.length * 0.5 + 0.06 * S);
    chassisPivot.add(noseProw);

    const noseDecalPlate = makeMesh('hood_livery_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.032 * S, 0.62 * S, 0.012 * S, 2, 2.5)), matBody);
    noseDecalPlate.position.set(0, L.beltlineY - 0.075 * S, L.cockpitFrontZ + 0.46 * S);
    noseDecalPlate.rotation.x = 0.14;
    chassisPivot.add(noseDecalPlate);
    mountSurfaceDecal('shark_nose_decal', noseDecalPlate, matNoseDecal, [0.84 * S, 0.44 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    const skidPlate = makeMesh('front_sand_plow', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.66, 0.075 * S, 0.36 * S, 0.016 * S, 2, 2.5)), matArmor);
    skidPlate.position.set(0, L.groundClearance + 0.08 * S, L.length * 0.5 + 0.16 * S);
    skidPlate.rotation.x = -0.34;
    chassisPivot.add(skidPlate);

    const bullBarGeo = makeTaperedTube([
        [-0.52 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.16 * S],
        [-0.46 * S, L.groundClearance + 0.42 * S, L.length * 0.5 + 0.28 * S],
        [0, L.groundClearance + 0.46 * S, L.length * 0.5 + 0.32 * S],
        [0.46 * S, L.groundClearance + 0.42 * S, L.length * 0.5 + 0.28 * S],
        [0.52 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.16 * S]
    ], 0.034 * S, 18, 8);
    chassisPivot.add(markNamedPart(makeMesh('front_bull_bar', bullBarGeo, matTrim)));
    bullBarGeo.dispose();

    const frontGrille = makeMesh('front_intake_grille', makeRecessedPanel(0.76 * S, 0.20 * S, 0.08 * S, 0.022 * S, 0.042 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.28 * S, L.length * 0.5 + 0.22 * S);
    chassisPivot.add(frontGrille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.26 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.14 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.58 * S, hlY, L.length * 0.5 - 0.02 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.08 * S, 0.026 * S, 0.010 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.58 * S, hlY, L.length * 0.5 + 0.012 * S);
        chassisPivot.add(hlBezel, hlLens);

        const gillIntake = makeMesh(`side_gill_intake_${tag}`, makeRecessedPanel(0.08 * S, 0.24 * S, 0.68 * S, 0.024 * S, 0.042 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        gillIntake.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.groundClearance + 0.34 * S, 0.14 * S);
        chassisPivot.add(gillIntake);

        for (let g = 0; g < 3; g++) {
            const slat = makeMesh(`gill_slat_${tag}_${g}`, makeRoundedBox(0.04 * S, 0.18 * S, 0.036 * S, 0.006 * S, 1, 2.4), matStripe);
            slat.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.groundClearance + 0.34 * S, -0.06 * S + g * 0.18 * S);
            slat.rotation.y = sgn * 0.28;
            chassisPivot.add(slat);
        }

        const podGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0.04 * S], [0.16 * S, 0.22 * S], [0.17 * S, 0.66 * S],
            [0.14 * S, 0.92 * S], [0.09 * S, 1.02 * S], [0, 1.02 * S]
        ], 12);
        podGeo.rotateX(Math.PI * 0.5);
        const pod = markNamedPart(makeMesh(`side_turbine_pod_${tag}`, podGeo, matArmor));
        pod.position.set(sgn * (L.width * 0.5 + 0.12 * S), L.beltlineY - 0.14 * S, -0.96 * S);
        chassisPivot.add(pod);
        podGeo.dispose();

        const podStrut = makeStrutBetween(`pod_mount_${tag}`, [sgn * (L.width * 0.44), L.beltlineY - 0.18 * S, -0.46 * S], [sgn * (L.width * 0.5 + 0.12 * S), L.beltlineY - 0.14 * S, -0.46 * S], 0.045 * S, matTrim, { parent: chassisPivot });
        void podStrut;

        const podGlow = makeMesh(`side_turbine_glow_${tag}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.03 * S, 0.02 * S, 1, 2.4), matLight, false);
        podGlow.position.set(sgn * (L.width * 0.5 + 0.12 * S), L.beltlineY - 0.14 * S, -0.98 * S);
        chassisPivot.add(podGlow);
    }

    const cockpit = buildAircraftCockpit('skimmer_cockpit', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW,
        tubDepth: L.beltlineY - L.floorY,
        seatZ: 0.04 * S,
        hudColor: lightHex
    }, { trim: matTrim, interior: matLeather, dark: matArmor, accent: matBrass, glass: matGlass });

    const canopy = buildVehicleCanopy('skimmer_canopy', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW,
        driverSeatY: cockpit.driverSeatPos[1],
        seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount,
        hasRollArch: true,
        style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matArmor, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator',
        chassisPivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost,
        canopy.pistonAnchorLocal,
        [0.020 * S, 0.012 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const engineDeck = makeMesh('rear_engine_deck', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.14 * S, 1.12 * S, 0.024 * S, 2, 2.5)), matArmor);
    engineDeck.position.set(0, L.beltlineY - 0.02 * S, -L.length * 0.30);
    chassisPivot.add(engineDeck);

    const deckBadgeHost = makeMesh('deck_emblem_plate', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.024 * S], [0.20 * S, 0.032 * S], [0, 0.032 * S]], 16), matBrass);
    deckBadgeHost.position.set(0, L.beltlineY + 0.045 * S, L.hasRearTurret ? -L.length * 0.36 : -L.length * 0.24);
    chassisPivot.add(deckBadgeHost);
    mountSurfaceDecal('shark_deck_emblem', deckBadgeHost, matDeckEmblem, [0.36 * S, 0.36 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: chassisPivot
    });

    const finTopY = L.beltlineY + 0.62 * S;
    const dorsalFinGeo = makeLoftSurface([
        [0, L.beltlineY - 0.04 * S, L.finBaseZ + 0.12 * S],
        [0, L.beltlineY + 0.30 * S, L.finBaseZ - 0.08 * S],
        [0, finTopY, L.finBaseZ - 0.30 * S]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.12 * S, chord: 0.72 * S },
        { t: 0.55, profile: 'airfoil', thickness: 0.08 * S, chord: 0.50 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.035 * S, chord: 0.22 * S }
    ], { normalHint: [1, 0, 0], binormalHint: [0, 0, 1], tubularSeg: 10, radialSeg: 14 });
    const dorsalFin = markNamedPart(makeMesh('shark_dorsal_fin', bakeConvexEdgeHighlight(dorsalFinGeo), matStripe));
    chassisPivot.add(dorsalFin);
    dorsalFinGeo.dispose();

    const finCollar = makeMesh('dorsal_fin_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.09 * S, 0.78 * S, 0.02 * S, 2, 2.4)), matTrim);
    finCollar.position.set(0, L.beltlineY + 0.03 * S, L.finBaseZ + 0.10 * S);
    chassisPivot.add(finCollar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingletGeo = makeLoftSurface([
            [sgn * 0.56 * S, L.beltlineY - 0.04 * S, -L.length * 0.41],
            [sgn * 0.88 * S, L.beltlineY + 0.22 * S, -L.length * 0.47]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.07 * S, chord: 0.44 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.032 * S, chord: 0.20 * S }
        ], { normalHint: [0, 1, 0], binormalHint: [0, 0, 1], tubularSeg: 6, radialSeg: 10 });
        chassisPivot.add(makeMesh(`tail_winglet_${tag}`, bakeConvexEdgeHighlight(wingletGeo), matBody));
        wingletGeo.dispose();
    }

    const rearDiffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.16 * S, 0.20 * S, 0.018 * S, 2, 2.5)), matTrim);
    rearDiffuser.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 + 0.02 * S);
    const rearRadiator = makeMesh('rear_radiator_grille', makeRecessedPanel(0.84 * S, 0.22 * S, 0.08 * S, 0.024 * S, 0.040 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
    rearRadiator.position.set(0, L.groundClearance + 0.34 * S, -L.length * 0.5 + 0.01 * S);
    chassisPivot.add(rearDiffuser, rearRadiator);

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.16 * S, 0.06 * S], [0.17 * S, 0.18 * S],
        [0.14 * S, 0.30 * S], [0.10 * S, 0.30 * S], [0.09 * S, 0.12 * S], [0, 0.12 * S]
    ], 14);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    const coreGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.04 * S], [0, 0.04 * S]], 12);
    coreGeo.rotateX(-Math.PI * 0.5);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nx = sgn * 0.44 * S;
        const ny = L.groundClearance + 0.36 * S;
        const nz = -L.length * 0.5 - 0.02 * S;
        const nozzle = markNamedPart(makeMesh(`rear_thruster_nozzle_${tag}`, nozzleGeo, matArmor));
        nozzle.position.set(nx, ny, nz);
        const core = makeMesh(`rear_thruster_core_${tag}`, coreGeo, matLight, false);
        core.position.set(nx, ny, nz - 0.16 * S);
        chassisPivot.add(nozzle, core);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.11 * S, 0.07 * S, 0.018 * S, 0.030 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.68 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.065 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.68 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.018 * S);
        chassisPivot.add(tlBezel, tlLens);

        addSocket(`thruster_fx_${idx + 1}`, chassisPivot, [nx, ny, nz - 0.28 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    nozzleGeo.dispose();
    coreGeo.dispose();

    const radioBase = makeMesh('comms_antenna_base', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.05 * S, 0.08 * S], [0.032 * S, 0.12 * S], [0, 0.12 * S]], 10), matBrass);
    radioBase.position.set(-0.74 * S, L.beltlineY - 0.02 * S, -L.length * 0.34);
    const whipGeo = makeTaperedTube([
        [-0.74 * S, L.beltlineY + 0.08 * S, -L.length * 0.34],
        [-0.78 * S, L.beltlineY + 0.58 * S, -L.length * 0.39],
        [-0.82 * S, L.beltlineY + 1.02 * S, -L.length * 0.48]
    ], [0.014 * S, 0.009 * S, 0.005 * S], 10, 6);
    const whip = markNamedPart(makeMesh('desert_radio_whip', whipGeo, matChrome));
    chassisPivot.add(radioBase, whip);
    whipGeo.dispose();

    const jerryCan = markNamedPart(makeMesh('side_jerrycan', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.24 * S, 0.022 * S, 2, 2.4)), matStripe));
    jerryCan.position.set(L.width * 0.5 + 0.06 * S, L.beltlineY - 0.24 * S, -0.34 * S);
    const strap = makeMesh('jerrycan_strap', makeRoundedBox(0.16 * S, 0.045 * S, 0.26 * S, 0.008 * S, 1, 2.4), matLeather);
    strap.position.set(L.width * 0.5 + 0.06 * S, L.beltlineY - 0.24 * S, -0.34 * S);
    const sandBoard = makeMesh('recovery_sand_board', bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.22 * S, 0.78 * S, 0.012 * S, 2, 2.5)), matBrass);
    sandBoard.position.set(L.width * 0.5 + 0.02 * S, L.groundClearance + 0.16 * S, -0.02 * S);
    chassisPivot.add(jerryCan, strap, sandBoard);

    if (L.hasRearTurret) {
        const turret = buildElevatedTurret(chassisPivot, {
            scale: S,
            baseY: L.beltlineY + 0.04 * S,
            turretZ: L.turretZ,
            driverSeatTopY: cockpit.driverSeatPos[1] + 0.42 * S,
            seatHeadrestTopY: cockpit.seatHeadrestTopY,
            cockpitRoofY: L.beltlineY + canopy.canopyH,
            driverSeatZ: cockpit.driverSeatPos[2],
            barrelOffsetZ: 0.14 * S,
            recoilStroke: 0.16 * S
        }, { frame: matTrim, trim: matArmor, armor: matBody });

        const recW = Math.min(0.28 * S, turret.cradleInnerHalfW * 1.82);
        const receiver = markNamedPart(makeMesh('harpoon_cannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(recW, 0.18 * S, 0.54 * S, 0.020 * S, 2, 2.4)), matArmor));
        receiver.position.set(0, 0.02 * S, 0.06 * S);
        const topRail = makeMesh('cannon_optic_rail', makeRoundedBox(recW * 0.45, 0.036 * S, 0.34 * S, 0.006 * S, 1, 2.4), matTrim);
        topRail.position.set(0, 0.125 * S, 0.04 * S);
        const sightLens = makeMesh('cannon_optic_glow', makeRoundedBox(0.045 * S, 0.036 * S, 0.04 * S, 0.006 * S, 1, 2.4), matLight, false);
        sightLens.position.set(0, 0.145 * S, 0.18 * S);
        turret.barrelPitch.add(receiver, topRail, sightLens);

        const drumGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.105 * S, 0.02 * S], [0.105 * S, 0.11 * S], [0.095 * S, 0.13 * S], [0, 0.13 * S]], 12);
        for (const sgn of [-1, 1]) {
            const drum = makeMesh(`cannon_ammo_drum_${sgn > 0 ? 'l' : 'r'}`, drumGeo, matBrass);
            drum.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            drum.position.set(sgn * (recW * 0.48), 0.01 * S, -0.04 * S);
            turret.barrelPitch.add(drum);
        }
        drumGeo.dispose();

        const barrelGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.052 * S, 0.18 * S], [0.038 * S, 0.22 * S],
            [0.036 * S, 0.72 * S], [0.056 * S, 0.74 * S], [0.056 * S, 0.86 * S], [0.030 * S, 0.86 * S], [0, 0.84 * S]
        ], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelOffset = makeOffsetGroup(turret.recoilPivot, 'barrel_recoil_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
        const barrel = markNamedPart(makeMesh('harpoon_cannon_barrel', barrelGeo, matChrome));
        barrel.position.set(0, 0.02 * S, 0.18 * S);
        barrelOffset.add(barrel);
        barrelGeo.dispose();

        addSocket('turret_muzzle', turret.recoilPivot, [0, 0.02 * S, 1.06 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.068 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW + 0.12 * S, L.rWheel, zPos], [L.trackHalfW - 0.12 * S, L.rWheel, zPos], 0.048 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`dune_fender_${axleTag}${side}`, flareGeo, matArmor);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel + 0.02 * S, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(`upper_wishbone_${axleTag}${side}`, [sgn * (L.width * 0.42), L.rWheel + 0.14 * S, zPos], [sgn * (L.trackHalfW - 0.06 * S), L.rWheel + 0.04 * S, zPos], 0.026 * S, matArmor, { parent: chassisPivot });
            makeStrutBetween(`coilover_shock_${axleTag}${side}`, [sgn * (L.width * 0.44), L.beltlineY - 0.12 * S, zPos - 0.05 * S], [sgn * (L.trackHalfW - 0.12 * S), L.rWheel + 0.04 * S, zPos], 0.032 * S, matBrass, { parent: chassisPivot });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_skimmer_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_dorsal_fin', type: 'box', parentNode: chassisPivot,
        center: [0, L.beltlineY + 0.30 * S, L.finBaseZ - 0.06 * S],
        halfExtents: [0.07 * S, 0.32 * S, 0.36 * S],
        rot: [-0.28, 0, 0], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}