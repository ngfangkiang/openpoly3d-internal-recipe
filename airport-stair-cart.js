// Asset: airport_stair_cart | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Self-propelled airport passenger boarding stair cart with hydraulic lift, leveling platform & optional weather canopy.

export const meta = {
    id: 'airport_stair_cart',
    name: 'Airport Stair Cart',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'elevating_stairs', 'boarding_platform'],
    sceneTags: ['airport', 'gse', 'stairs', 'vehicle', 'ground_support', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aero_yellow', options: ['aero_yellow', 'skyline_white', 'tarmac_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.0, min: 4.6, max: 5.4, step: 0.2 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aero GSE Standard',
            values: { colorway: 'aero_yellow', accentColor: '', chassisLength: 5.0, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open-Air',
            values: { colorway: 'skyline_white', accentColor: '', chassisLength: 4.6, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Wide-Body Elevated',
            values: { colorway: 'aero_yellow', accentColor: '', chassisLength: 5.4, hasCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Tarmac Ops',
            values: { colorway: 'tarmac_orange', accentColor: '#00E5FF', chassisLength: 5.2, hasCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Skyline Open Deck',
            values: { colorway: 'skyline_white', accentColor: '#FF9E2C', chassisLength: 5.0, hasCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_baggage_tractor', 'airport_fuel_tanker', 'airport_pushback_tug', 'airport_boarding_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aero_yellow', 'skyline_white', 'tarmac_orange'], 'aero_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.6, 5.4, 5.0);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasCanopy, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aero_yellow: { body: '#F2B705', stripe: '#252A34', rim: '#C2CDD8', caliper: '#D9383A', light: '#FFF4D2', beacon: '#FF9E2C' },
        skyline_white: { body: '#EEF5FB', stripe: '#2F6FD6', rim: '#B8C4D0', caliper: '#2F6FD6', light: '#D8F3FF', beacon: '#FF9E2C' },
        tarmac_orange: { body: '#E86A24', stripe: '#1E232B', rim: '#B0BAC6', caliper: '#FFBE0B', light: '#00E5FF', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.aero_yellow;
    const lightHex = resolveHex(accentColor, pal.light);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const len = chassisLength * S;
    const stairRunZ = len * 0.65;
    const stairRiseY = 1.76 * S;
    const stairLen = Math.hypot(stairRunZ, stairRiseY);
    const stairAngle = Math.atan2(stairRiseY, stairRunZ);

    const L = strictLayout({
        S,
        length: len,
        width: 2.08 * S,
        halfW: 1.04 * S,
        groundClearance: 0.24 * S,
        beltlineY: 0.78 * S,
        rWheel: 0.34 * S,
        tireW: 0.26 * S,
        trackHalfW: 0.88 * S,
        frontAxleZ: len * 0.33,
        rearAxleZ: -len * 0.33,
        stairCenterX: -0.12 * S,
        stairInnerW: 1.06 * S,
        stringerThick: 0.08 * S,
        stairPivotZ: -len * 0.40,
        stairRunZ,
        stairRiseY,
        stairLen,
        stairAngle,
        elevRad: openAmount * 0.21,
        stepCount: 11,
        platW: 1.72 * S,
        platHalfW: 0.86 * S,
        platD: 1.24 * S,
        platThick: 0.14 * S,
        opX: 0.64 * S,
        opZ: len * 0.29,
        hasCanopy,
        openAmount
    });

    const matBody = makeMat('mat_gse_body', 'primary_surface', { color: pal.body, roughness: 0.26, metalness: 0.14, hdrClearcoat: 0.72 });
    const matTrim = makeMat('mat_gse_trim', 'secondary_trim', { color: '#272D37', roughness: 0.74, metalness: 0.08, microKind: 'panel_lines' });
    const matStripe = makeMat('mat_gse_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.42, metalness: 0.10 });
    const matTread = makeMat('mat_gse_tread', 'metal_hardware', { color: '#8C97A4', roughness: 0.38, metalness: 0.54, hdrMetalness: 0.86, microKind: 'knurled_grip' });
    const matChrome = makeMat('mat_gse_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matRubber = makeMat('mat_gse_rubber', 'secondary_trim', { color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matSafety = makeMat('mat_gse_safety', 'secondary_trim', { color: '#FFCC00', roughness: 0.46, metalness: 0.04 });
    const matRed = makeMat('mat_gse_red', 'primary_surface', { color: '#C93B4B', roughness: 0.32, metalness: 0.14 });
    const matTire = makeMat('mat_gse_tire', 'secondary_trim', { color: '#1C2027', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_gse_rim', 'metal_hardware', { color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_gse_rotor', 'metal_hardware', { color: '#6A7380', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_gse_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_gse_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_gse_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25, nightEmissive: lightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_gse_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_gse_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSide = makeCanvasDecal('decal_gse_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.fillStyle = '#FFCC00';
        for (let x = -h; x < w + h; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, h - 14);
            ctx.lineTo(x + 24, h - 14);
            ctx.lineTo(x + 48, h - 56);
            ctx.lineTo(x + 24, h - 56);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('AERO-GSE 07', 28, h * 0.36, w - 56);
        ctx.fillStyle = '#9BB0C4';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('MAX LOAD 4500 KG · RAMP OPS', 28, h * 0.62, w - 56);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.06 });

    const decalHazard = makeCanvasDecal('decal_gse_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#1D2128';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFCC00';
        for (let x = -h; x < w + h; x += 56) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 28, h);
            ctx.lineTo(x + 28 + h * 0.7, 0);
            ctx.lineTo(x + h * 0.7, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1D2128';
        ctx.fillRect(w * 0.34, h * 0.16, w * 0.32, h * 0.68);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 40px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ST-07', w * 0.5, h * 0.52, w * 0.28);
    }, { width: 512, height: 128, transparent: false, roughness: 0.5, metalness: 0.04 });

    const decalHud = makeCanvasDecal('decal_gse_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0B131E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('ELEV: 2.6M', 28, 62, w - 56);
        ctx.fillStyle = '#56E39F';
        ctx.fillText('HYD : 2400 PSI', 28, 114, w - 56);
        ctx.fillStyle = '#FFCC00';
        ctx.fillText('STAB: LOCKED', 28, 166, w - 56);
        ctx.fillStyle = '#1A2D42';
        ctx.fillRect(28, 200, w - 56, 30);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(28, 200, (w - 56) * 0.78, 30);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.9 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.9
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aero_yellow;
        const lx = rHex(applied.accentColor, p.light);
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_gse_body) matByName.mat_gse_body.color.set(p.body);
        if (matByName.mat_gse_stripe) matByName.mat_gse_stripe.color.set(p.stripe);
        if (matByName.mat_gse_rim) matByName.mat_gse_rim.color.set(p.rim);
        if (matByName.mat_gse_caliper) matByName.mat_gse_caliper.color.set(p.caliper);
        if (matByName.mat_gse_light) {
            matByName.mat_gse_light.color.set(lx);
            setDayEmissive(matByName.mat_gse_light, lx, 0.25);
            setNightEmissive(matByName.mat_gse_light, lx, 1.5);
        }
        if (matByName.mat_gse_beacon) {
            matByName.mat_gse_beacon.color.set(bx);
            setDayEmissive(matByName.mat_gse_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_gse_beacon, bx, 1.75);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0, trunkSlopeDrop: 0,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.05 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.05 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('gse_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const deckPlate = makeMesh('chassis_tread_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.10 * S, 0.04 * S, L.length - 0.14 * S, 0.012 * S, 1, 2.4)), matTread);
    deckPlate.position.set(0, L.beltlineY + 0.018 * S, 0);
    chassisPivot.add(deckPlate);

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.04 * S, 0.20 * S, 0.22 * S, 0.025 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.04 * S);
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.44, 0.24 * S, 0.07 * S, 0.024 * S, 0.04 * S, 0.008 * S), matTrim);
    frontGrille.position.set(-0.20 * S, L.groundClearance + 0.36 * S, L.length * 0.5 + 0.01 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.04 * S, 0.18 * S, 0.18 * S, 0.022 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.11 * S, -L.length * 0.5 - 0.02 * S);
    chassisPivot.add(frontBumper, frontGrille, rearBumper);

    mountSurfaceDecal('front_hazard_decal', frontBumper, decalHazard, [L.width * 0.84, 0.14 * S], { face: '+z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.13 * S, 0.06 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.36 * S, L.length * 0.5 + 0.005 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.075 * S, 0.022 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.36 * S, L.length * 0.5 + 0.024 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.12 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.34 * S, -L.length * 0.5 - 0.005 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.068 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.34 * S, -L.length * 0.5 - 0.024 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const towHitch = makeMesh('rear_tow_hitch', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.12 * S, 0.22 * S, 0.016 * S, 1, 2.4)), matTrim);
    towHitch.position.set(0.56 * S, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.14 * S);
    chassisPivot.add(towHitch);

    for (let i = 0; i < 2; i++) {
        const entryStep = makeMesh(`rear_entry_step_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(L.stairInnerW - 0.04 * S, 0.045 * S, 0.24 * S, 0.010 * S, 1, 2.4)), matTread);
        entryStep.position.set(L.stairCenterX, L.groundClearance + 0.14 * S + i * 0.22 * S, -L.length * 0.5 - 0.18 * S + i * 0.16 * S);
        chassisPivot.add(entryStep);
    }

    const stabDrop = L.openAmount * 0.18 * S;
    for (const [sTag, sx, sz] of [
        ['fl', L.halfW - 0.06 * S, L.length * 0.44],
        ['fr', -L.halfW + 0.06 * S, L.length * 0.44],
        ['rl', L.halfW - 0.06 * S, -L.length * 0.44],
        ['rr', -L.halfW + 0.06 * S, -L.length * 0.44]
    ]) {
        const housing = makeMesh(`stabilizer_housing_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.44 * S, 0.16 * S, 0.018 * S, 1, 2.4)), matSafety);
        housing.position.set(sx, L.groundClearance + 0.26 * S, sz);
        const rod = makeMesh(`stabilizer_rod_${sTag}`, makeRoundedBox(0.08 * S, 0.26 * S + stabDrop, 0.08 * S, 0.012 * S, 1, 2.4), matChrome);
        rod.position.set(sx, L.groundClearance + 0.02 * S - stabDrop * 0.5, sz);
        const pad = makeMesh(`stabilizer_pad_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.05 * S, 0.24 * S, 0.012 * S, 1, 2.4)), matRubber);
        pad.position.set(sx, Math.max(0.025 * S, L.groundClearance - 0.08 * S - stabDrop), sz);
        chassisPivot.add(housing, rod, pad);
    }

    const powerPack = makeMesh('side_power_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.46 * S, 1.38 * S, 0.024 * S, 2, 2.5)), matBody);
    powerPack.position.set(-L.halfW + 0.20 * S, L.beltlineY + 0.23 * S, 0.55 * S);
    const powerLouver = makeMesh('power_pack_louver', makeRecessedPanel(0.06 * S, 0.30 * S, 1.04 * S, 0.022 * S, 0.03 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    powerLouver.position.set(-L.halfW + 0.03 * S, L.beltlineY + 0.23 * S, 0.55 * S);
    chassisPivot.add(powerPack, powerLouver);

    const extGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.34 * S], [0.035 * S, 0.40 * S], [0, 0.40 * S]], 10);
    const extTank = makeMesh('fire_extinguisher', extGeo, matRed);
    extTank.position.set(L.halfW - 0.16 * S, L.beltlineY + 0.04 * S, -0.78 * S);
    const extValve = makeMesh('fire_extinguisher_valve', makeRoundedBox(0.06 * S, 0.07 * S, 0.09 * S, 0.01 * S, 1, 2.4), matTrim);
    extValve.position.set(L.halfW - 0.16 * S, L.beltlineY + 0.45 * S, -0.78 * S);
    chassisPivot.add(extTank, extValve);
    extGeo.dispose();

    const chockRack = makeMesh('wheel_chock_rack', makeRoundedBox(0.18 * S, 0.12 * S, 0.50 * S, 0.014 * S, 1, 2.4), matTrim);
    chockRack.position.set(L.halfW - 0.14 * S, L.beltlineY + 0.08 * S, -0.15 * S);
    chassisPivot.add(chockRack);
    for (let i = 0; i < 2; i++) {
        const chock = makeMesh(`stowed_chock_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.18 * S, 0.014 * S, 1, 2.3, 0.65)), matSafety);
        chock.position.set(L.halfW - 0.14 * S, L.beltlineY + 0.18 * S, -0.26 * S + i * 0.22 * S);
        chassisPivot.add(chock);
    }

    const opConsole = makeMesh('operator_console', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.66 * S, 0.44 * S, 0.028 * S, 2, 2.5)), matTrim);
    opConsole.position.set(L.opX, L.beltlineY + 0.34 * S, L.opZ + 0.56 * S);
    const opScreenHost = makeMesh('operator_hud_bezel', makeRoundedBox(0.46 * S, 0.24 * S, 0.06 * S, 0.012 * S, 1, 2.4), matTrim);
    opScreenHost.position.set(L.opX, L.beltlineY + 0.54 * S, L.opZ + 0.36 * S);
    opScreenHost.rotation.x = -0.35;
    mountSurfaceDecal('operator_hud_screen', opScreenHost, decalHud, [0.40 * S, 0.19 * S], { face: '-z', surfaceOffset: 0.0045 });

    const seatPedestal = makeMesh('operator_seat_pedestal', makeRoundedBox(0.28 * S, 0.26 * S, 0.28 * S, 0.018 * S, 1, 2.4), matTrim);
    seatPedestal.position.set(L.opX, L.beltlineY + 0.14 * S, L.opZ - 0.08 * S);
    const seatCushion = makeMesh('operator_seat_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.10 * S, 0.44 * S, 0.024 * S, 2, 2.6)), matRubber);
    seatCushion.position.set(L.opX, L.beltlineY + 0.30 * S, L.opZ - 0.06 * S);
    const seatBack = makeMesh('operator_seat_back', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.50 * S, 0.10 * S, 0.024 * S, 2, 2.6)), matRubber);
    seatBack.position.set(L.opX, L.beltlineY + 0.56 * S, L.opZ - 0.26 * S);
    seatBack.rotation.x = -0.14;
    const seatHeadrest = makeMesh('operator_seat_headrest', makeRoundedBox(0.26 * S, 0.16 * S, 0.08 * S, 0.022 * S, 2, 2.6), matRubber);
    seatHeadrest.position.set(L.opX, L.beltlineY + 0.88 * S, L.opZ - 0.30 * S);
    chassisPivot.add(opConsole, opScreenHost, seatPedestal, seatCushion, seatBack, seatHeadrest);

    makeStrutBetween('steering_column', [L.opX, L.beltlineY + 0.34 * S, L.opZ + 0.48 * S], [L.opX, L.beltlineY + 0.68 * S, L.opZ + 0.26 * S], 0.026 * S, matTrim, { parent: chassisPivot });
    const steerRimGeo = new THREE.TorusGeometry(0.16 * S, 0.018 * S, 8, 18);
    const steerWheel = makeMesh('operator_steering_wheel', steerRimGeo, matRubber);
    steerWheel.position.set(L.opX, L.beltlineY + 0.69 * S, L.opZ + 0.25 * S);
    steerWheel.rotation.x = 0.85;
    chassisPivot.add(steerWheel);
    steerRimGeo.dispose();

    const leverColors = [matRed, matSafety, matChrome];
    for (let i = 0; i < 3; i++) {
        const lx = L.opX - 0.22 * S + i * 0.065 * S;
        makeStrutBetween(`hyd_lever_shaft_${i}`, [lx, L.beltlineY + 0.64 * S, L.opZ + 0.44 * S], [lx, L.beltlineY + 0.80 * S, L.opZ + 0.40 * S], 0.009 * S, matChrome, { parent: chassisPivot });
        const knob = makeMesh(`hyd_lever_knob_${i}`, makeRoundedBox(0.032 * S, 0.036 * S, 0.032 * S, 0.012 * S, 1, 2.6), leverColors[i]);
        knob.position.set(lx, L.beltlineY + 0.81 * S, L.opZ + 0.40 * S);
        chassisPivot.add(knob);
    }

    const wsFrame = makeMesh('operator_windscreen_frame', makeRecessedPanel(0.66 * S, 0.48 * S, 0.05 * S, 0.032 * S, 0.02 * S, 0.008 * S), matTrim);
    wsFrame.position.set(L.opX, L.beltlineY + 0.90 * S, L.opZ + 0.72 * S);
    wsFrame.rotation.x = -0.18;
    const wsGlass = makeMesh('operator_windscreen_glass', makeRoundedBox(0.58 * S, 0.40 * S, 0.016 * S, 0.006 * S, 1, 2.4), matGlass, false);
    wsGlass.position.set(L.opX, L.beltlineY + 0.90 * S, L.opZ + 0.72 * S);
    wsGlass.rotation.x = -0.18;
    chassisPivot.add(wsFrame, wsGlass);

    const stairPivot = markNamedPart(mountPivotAtLocal('stair_boom_pivot', chassisPivot, [L.stairCenterX, L.beltlineY + 0.04 * S, L.stairPivotZ], {
        role: 'stair_elevation', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-16, 4] }
    }));
    const stairHost = makeOffsetGroup(stairPivot, 'stair_boom_offset', { rot: [-L.elevRad, 0, 0] });

    const strOffset = (L.stairInnerW + L.stringerThick) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = makeMesh(`stair_stringer_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.stringerThick, 0.42 * S, L.stairLen + 0.14 * S, 0.018 * S, 2, 2.5)), matBody);
        stringer.position.set(sgn * strOffset, L.stairRiseY * 0.5, L.stairRunZ * 0.5);
        stringer.rotation.x = -L.stairAngle;
        stairHost.add(stringer);

        const skirtBand = makeMesh(`stair_skirt_trim_${tag}`, makeRoundedBox(0.024 * S, 0.10 * S, L.stairLen * 0.92, 0.006 * S, 1, 2.4), matStripe);
        skirtBand.position.set(sgn * (strOffset + L.stringerThick * 0.48), L.stairRiseY * 0.5 - 0.13 * S, L.stairRunZ * 0.5);
        skirtBand.rotation.x = -L.stairAngle;
        stairHost.add(skirtBand);

        mountSurfaceDecal(`stair_livery_${tag}`, stringer, decalSide, [L.stairLen * 0.58, 0.30 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045
        });

        const railPts = [
            [sgn * strOffset, 0.94 * S, 0.08 * S],
            [sgn * strOffset, L.stairRiseY * 0.5 + 0.94 * S, L.stairRunZ * 0.5],
            [sgn * strOffset, L.stairRiseY + 0.94 * S, L.stairRunZ - 0.04 * S]
        ];
        const handrail = makeMesh(`stair_handrail_${tag}`, makeTaperedTube(railPts, 0.024 * S, 10, 8), matChrome);
        stairHost.add(handrail);

        for (let p = 0; p < 4; p++) {
            const frac = 0.08 + p * 0.28;
            const py = L.stairRiseY * frac;
            const pz = L.stairRunZ * frac;
            makeStrutBetween(`stair_post_${tag}_${p}`, [sgn * strOffset, py + 0.10 * S, pz], [sgn * strOffset, py + 0.94 * S, pz], 0.018 * S, matTrim, { parent: stairHost });
        }

        const ledStrip = makeMesh(`stair_led_strip_${tag}`, makeRoundedBox(0.018 * S, 0.024 * S, L.stairLen * 0.88, 0.005 * S, 1, 2.4), matLight, false);
        ledStrip.position.set(sgn * (strOffset - L.stringerThick * 0.52), L.stairRiseY * 0.5 + 0.16 * S, L.stairRunZ * 0.5);
        ledStrip.rotation.x = -L.stairAngle;
        stairHost.add(ledStrip);
    }

    for (let i = 0; i < L.stepCount; i++) {
        const u = (i + 0.5) / L.stepCount;
        const sy = u * L.stairRiseY;
        const sz = u * L.stairRunZ;
        const tread = makeMesh(`stair_tread_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(L.stairInnerW - 0.01 * S, 0.042 * S, 0.25 * S, 0.008 * S, 1, 2.4)), matTread);
        tread.position.set(0, sy, sz);
        const nosing = makeMesh(`stair_nosing_${i}`, makeRoundedBox(L.stairInnerW - 0.02 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.4), matSafety);
        nosing.position.set(0, sy + 0.022 * S, sz - 0.11 * S);
        stairHost.add(tread, nosing);
    }

    for (const frac of [0.30, 0.62]) {
        const crossBeam = makeMesh(`stair_crossbeam_${Math.round(frac * 100)}`, makeRoundedBox(L.stairInnerW + 0.04 * S, 0.12 * S, 0.14 * S, 0.014 * S, 1, 2.4), matTrim);
        crossBeam.position.set(0, L.stairRiseY * frac - 0.16 * S, L.stairRunZ * frac);
        stairHost.add(crossBeam);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = L.stairCenterX + sgn * strOffset;
        const mountPed = makeMesh(`lift_pedestal_${tag}`, makeRoundedBox(0.14 * S, 0.18 * S, 0.22 * S, 0.016 * S, 1, 2.4), matTrim);
        mountPed.position.set(px, L.beltlineY + 0.08 * S, L.stairPivotZ + L.stairRunZ * 0.56);
        chassisPivot.add(mountPed);

        buildTelescopingPiston(
            `stair_lift_piston_${tag}`,
            chassisPivot, [px, L.beltlineY + 0.14 * S, L.stairPivotZ + L.stairRunZ * 0.56],
            stairHost, [sgn * strOffset, L.stairRiseY * 0.58 - 0.14 * S, L.stairRunZ * 0.58],
            [0.044 * S, 0.025 * S],
            { cylinder: matBody, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    const platformPivot = markNamedPart(mountPivotAtLocal('platform_pivot', stairHost, [-L.stairCenterX, L.stairRiseY, L.stairRunZ], {
        role: 'platform_level', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-4, 16] }
    }));
    const platformHost = makeOffsetGroup(platformPivot, 'platform_offset', { rot: [L.elevRad, 0, 0] });

    const platDeck = markNamedPart(makeMesh('upper_platform_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.platW, L.platThick, L.platD, 0.020 * S, 2, 2.5)), matBody));
    platDeck.position.set(0, -L.platThick * 0.5, L.platD * 0.48);
    const platTread = makeMesh('upper_platform_tread', makeRoundedBox(L.platW - 0.12 * S, 0.026 * S, L.platD - 0.14 * S, 0.008 * S, 1, 2.4), matTread);
    platTread.position.set(0, 0.012 * S, L.platD * 0.48);
    const dockBumper = makeMesh('aircraft_dock_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.platW + 0.04 * S, 0.16 * S, 0.12 * S, 0.042 * S, 2, 2.6)), matRubber);
    dockBumper.position.set(0, -0.02 * S, L.platD + 0.03 * S);
    platformHost.add(platDeck, platTread, dockBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * (L.platHalfW - 0.04 * S);
        for (const gz of [0.06 * S, L.platD * 0.52, L.platD - 0.06 * S]) {
            makeStrutBetween(`plat_post_${tag}_${Math.round(gz * 100)}`, [gx, 0.0, gz], [gx, 0.96 * S, gz], 0.020 * S, matTrim, { parent: platformHost });
        }
        makeStrutBetween(`plat_top_rail_${tag}`, [gx, 0.96 * S, 0.04 * S], [gx, 0.96 * S, L.platD - 0.04 * S], 0.024 * S, matChrome, { parent: platformHost });
        makeStrutBetween(`plat_mid_rail_${tag}`, [gx, 0.52 * S, 0.04 * S], [gx, 0.52 * S, L.platD - 0.04 * S], 0.018 * S, matChrome, { parent: platformHost });

        const kickPlate = makeMesh(`plat_kickplate_${tag}`, makeRoundedBox(0.03 * S, 0.20 * S, L.platD - 0.08 * S, 0.006 * S, 1, 2.4), matSafety);
        kickPlate.position.set(gx, 0.11 * S, L.platD * 0.48);
        platformHost.add(kickPlate);

        const gatePivot = mountPivotAtLocal(`gate_${tag}_pivot`, platformHost, [gx, 0.52 * S, L.platD - 0.06 * S], {
            role: 'safety_gate', axes: ['y'], limitsDeg: { y: sgn > 0 ? [-90, 15] : [-15, 90] }
        });
        const gateHost = makeOffsetGroup(gatePivot, `gate_${tag}_offset`, { rot: [0, sgn * (-0.35 - L.openAmount * 0.55), 0] });
        const gateBar = makeMesh(`plat_gate_panel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.032 * S, 0.010 * S, 1, 2.4)), matSafety);
        gateBar.position.set(-sgn * 0.24 * S, 0.06 * S, 0);
        gateHost.add(gateBar);
    }

    const beaconMast = makeMesh('aviation_beacon_mast', makeRoundedBox(0.05 * S, 0.36 * S, 0.05 * S, 0.010 * S, 1, 2.4), matTrim);
    beaconMast.position.set(L.platHalfW - 0.04 * S, 1.12 * S, 0.08 * S);
    const beaconBase = makeMesh('aviation_beacon_base', makeRoundedBox(0.12 * S, 0.06 * S, 0.12 * S, 0.016 * S, 1, 2.4), matTrim);
    beaconBase.position.set(L.platHalfW - 0.04 * S, 1.32 * S, 0.08 * S);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.052 * S, 0.08 * S], [0.036 * S, 0.12 * S], [0, 0.135 * S]], 12);
    const beaconDome = makeMesh('aviation_beacon_dome', beaconDomeGeo, matBeacon, false);
    beaconDome.position.set(L.platHalfW - 0.04 * S, 1.35 * S, 0.08 * S);
    platformHost.add(beaconMast, beaconBase, beaconDome);
    beaconDomeGeo.dispose();

    if (L.hasCanopy) {
        const canopyTopY = 2.08 * S;
        for (const [idx, cz] of [0.08 * S, L.platD * 0.52, L.platD - 0.08 * S].entries()) {
            const archPts = [
                [-L.platHalfW + 0.04 * S, 0.94 * S, cz],
                [-L.platHalfW + 0.06 * S, canopyTopY - 0.14 * S, cz],
                [0, canopyTopY, cz],
                [L.platHalfW - 0.06 * S, canopyTopY - 0.14 * S, cz],
                [L.platHalfW - 0.04 * S, 0.94 * S, cz]
            ];
            const rib = makeMesh(`canopy_arch_rib_${idx}`, makeTaperedTube(archPts, 0.026 * S, 14, 8), matTrim);
            platformHost.add(rib);
        }
        const canopyRoof = makeMesh('canopy_roof_glazing', makeRoundedBox(L.platW - 0.08 * S, 0.032 * S, L.platD - 0.06 * S, 0.012 * S, 2, 2.4), matGlass, false);
        canopyRoof.position.set(0, canopyTopY + 0.02 * S, L.platD * 0.48);
        const canopyLed = makeMesh('canopy_overhead_led', makeRoundedBox(0.92 * S, 0.028 * S, 0.09 * S, 0.008 * S, 1, 2.4), matLight, false);
        canopyLed.position.set(0, canopyTopY - 0.02 * S, L.platD * 0.48);
        platformHost.add(canopyRoof, canopyLed);

        for (const sgn of [-1, 1]) {
            const sideGlass = makeMesh(`canopy_side_panel_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.96 * S, L.platD - 0.16 * S, 0.008 * S, 1, 2.4), matGlass, false);
            sideGlass.position.set(sgn * (L.platHalfW - 0.04 * S), 1.44 * S, L.platD * 0.48);
            platformHost.add(sideGlass);
        }
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.034 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, [L.opX, L.beltlineY + 0.36 * S, L.opZ - 0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('top_stack', platformHost, [0, 0.03 * S, L.platD * 0.48], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_gse_chassis', type: 'box', parentNode: chassisPivot,
        center: [0, (L.groundClearance + L.beltlineY) * 0.5, 0],
        halfExtents: [L.halfW, (L.beltlineY - L.groundClearance) * 0.5 + 0.08 * S, L.length * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_stair_flight', type: 'box', parentNode: stairHost,
        center: [0, L.stairRiseY * 0.5 + 0.38 * S, L.stairRunZ * 0.5],
        rot: [-L.stairAngle, 0, 0],
        halfExtents: [L.stairInnerW * 0.5 + L.stringerThick, 0.52 * S, L.stairLen * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_boarding_platform', type: 'box', parentNode: platformHost,
        center: [0, L.hasCanopy ? 0.96 * S : 0.44 * S, L.platD * 0.48],
        halfExtents: [L.platHalfW, L.hasCanopy ? 1.12 * S : 0.56 * S, L.platD * 0.54],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}