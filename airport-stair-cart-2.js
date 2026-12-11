// Asset: airport_stair_cart | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Articulated Elevating Airstair GSE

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
    placement: { surface: 'floor', clearanceRadius: 2.7, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'elevating_stairs', 'boarding_platform'],
    sceneTags: ['airport', 'gse', 'stairs', 'vehicle', 'tarmac', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tarmac_gold', options: ['tarmac_gold', 'aero_white', 'cargo_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.56, min: 4.2, max: 5.0, step: 0.2 },
        hasWeatherCanopy: { type: 'boolean', group: 'structure', default: true },
        stairElevation: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tarmac Boarding Cart', values: { colorway: 'tarmac_gold', accentColor: '', chassisLength: 4.56, hasWeatherCanopy: true, stairElevation: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Regional Stairs', values: { colorway: 'aero_white', accentColor: '', chassisLength: 4.2, hasWeatherCanopy: false, stairElevation: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Wide-Body High Reach', values: { colorway: 'tarmac_gold', accentColor: '', chassisLength: 5.0, hasWeatherCanopy: true, stairElevation: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Apron Ops', values: { colorway: 'cargo_slate', accentColor: '#FF9E2C', chassisLength: 4.56, hasWeatherCanopy: true, stairElevation: 0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Express Cart', values: { colorway: 'aero_white', accentColor: '#00E5FF', chassisLength: 4.76, hasWeatherCanopy: false, stairElevation: 0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_baggage_tractor', 'airport_fuel_bowser', 'airport_belt_loader', 'airport_pushback_tug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tarmac_gold', 'aero_white', 'cargo_slate'], 'tarmac_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.2, 5.0, 4.56);
    const hasWeatherCanopy = options.hasWeatherCanopy !== undefined ? Boolean(options.hasWeatherCanopy) : true;
    const stairElevation = clamp(options.stairElevation, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasWeatherCanopy, stairElevation, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tarmac_gold: { body: '#EEF5FB', stripe: '#E8A825', trim: '#2A303B', rim: '#C4CFD9', caliper: '#E63946', light: '#FFF3D1', beacon: '#FF9E2C', livery: '#1E4E8C' },
        aero_white: { body: '#F4F7FA', stripe: '#2F6FD6', trim: '#262C36', rim: '#B8C4D0', caliper: '#2F6FD6', light: '#00E5FF', beacon: '#FF9E2C', livery: '#2F6FD6' },
        cargo_slate: { body: '#485260', stripe: '#E8A825', trim: '#1F242D', rim: '#9AA6B4', caliper: '#FF9E2C', light: '#FF9E2C', beacon: '#FF9E2C', livery: '#E8A825' }
    };
    const pal = PALETTES[colorway] || PALETTES.tarmac_gold;
    const lightHex = resolveHex(accentColor, pal.light);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const len = chassisLength * S;
    const stairRun = len * 0.56;
    const stairRise = 1.98 * S;
    const L = strictLayout({
        S,
        length: len,
        width: 2.02 * S,
        groundClearance: 0.24 * S,
        deckY: 0.84 * S,
        rWheel: 0.36 * S,
        tireW: 0.26 * S,
        frontAxleZ: len * 0.31,
        rearAxleZ: -len * 0.31,
        trackHalfW: 0.86 * S,
        hingeY: 0.92 * S,
        hingeZ: -len * 0.38,
        stairRun,
        stairRise,
        stairAngle: Math.atan2(stairRise, stairRun),
        flightLen: Math.hypot(stairRun, stairRise),
        stairInnerW: 1.18 * S,
        stringerX: 0.65 * S,
        platLen: 1.16 * S,
        platW: 1.48 * S,
        railH: 0.94 * S,
        rRail: 0.024 * S,
        rPost: 0.018 * S,
        stepCount: 9,
        boomPitchRad: -(stairElevation - 0.35) * 0.22
    });

    const matBody = makeMat('mat_stair_body', 'primary_surface', { color: pal.body, roughness: 0.28, metalness: 0.16, hdrClearcoat: 0.72 });
    const matStripe = makeMat('mat_stair_stripe', 'primary_surface', { color: pal.stripe, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.55 });
    const matTrim = makeMat('mat_stair_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'panel_lines' });
    const matRubber = makeMat('mat_stair_rubber', 'secondary_trim', { color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matTire = makeMat('mat_stair_tire', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_stair_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_stair_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_stair_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x' });
    const matAluminum = makeMat('mat_stair_aluminum', 'metal_hardware', { color: '#B8C4D0', roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, microKind: 'knurled_grip' });
    const matChrome = makeMat('mat_stair_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matSafetyRed = makeMat('mat_stair_safety_red', 'cloth_accent', { color: '#D63848', roughness: 0.42, metalness: 0.08 });
    const matSeat = makeMat('mat_stair_seat', 'cloth_accent', { color: '#313742', roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matGlass = makeMat('mat_stair_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_stair_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_stair_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_stair_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalLivery = makeCanvasDecal('decal_stair_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.livery;
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.fillStyle = '#F5B700';
        ctx.fillRect(10, h - 24, w - 20, 12);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('GSE-04  AIRSTAIR', 34, h * 0.46, w - 130);
        ctx.fillStyle = '#F5B700';
        ctx.beginPath();
        ctx.moveTo(w - 86, h * 0.46);
        ctx.lineTo(w - 42, h * 0.28);
        ctx.lineTo(w - 50, h * 0.46);
        ctx.lineTo(w - 42, h * 0.64);
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 128, roughness: 0.35, metalness: 0.06, transparent: true });

    const decalHazard = makeCanvasDecal('decal_stair_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#F5B700';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        for (let i = -h; i < w + h; i += 48) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 24, 0);
            ctx.lineTo(i - h * 0.55 + 24, h);
            ctx.lineTo(i - h * 0.55, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(w * 0.30, h * 0.18, w * 0.40, h * 0.64);
        ctx.fillStyle = '#1E2229';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAX 15 KM/H', w * 0.5, h * 0.52, w * 0.36);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.04, transparent: false });

    const decalControl = makeCanvasDecal('decal_stair_ctrl', (ctx, w, h) => {
        ctx.fillStyle = '#242A34';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A8699';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#0D131A';
        ctx.fillRect(22, 24, w - 44, 74);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ELEV 3.1M OK', w * 0.5, 62, w - 60);
        for (let i = 0; i < 3; i++) {
            const cx = 56 + i * 72;
            ctx.fillStyle = i === 0 ? '#3B8C5A' : (i === 1 ? '#F5B700' : '#E63946');
            ctx.beginPath();
            ctx.arc(cx, 152, 22, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#DCE4EC';
            ctx.lineWidth = 3;
            ctx.stroke();
        }
        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('HYD LIFT  STAB  STOP', w * 0.5, 212, w - 36);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tarmac_gold;
        const lx = rHex(applied.accentColor, p.light);
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_stair_body) matByName.mat_stair_body.color.set(p.body);
        if (matByName.mat_stair_stripe) matByName.mat_stair_stripe.color.set(p.stripe);
        if (matByName.mat_stair_rim) matByName.mat_stair_rim.color.set(p.rim);
        if (matByName.mat_stair_caliper) matByName.mat_stair_caliper.color.set(p.caliper);
        if (matByName.mat_stair_light) {
            matByName.mat_stair_light.color.set(lx);
            setDayEmissive(matByName.mat_stair_light, lx, 0.28);
            setNightEmissive(matByName.mat_stair_light, lx, 1.45);
        }
        if (matByName.mat_stair_beacon) {
            matByName.mat_stair_beacon.color.set(bx);
            setDayEmissive(matByName.mat_stair_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_stair_beacon, bx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.deckY,
        hoodSlopeDrop: 0.04 * S, trunkSlopeDrop: 0.02 * S, hoodLength: 0.55 * S, trunkLength: 0.45 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('stair_chassis_body', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const deckPlate = makeMesh('chassis_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.048 * S, L.length * 0.94, 0.012 * S, 2, 2.5)), matAluminum);
    deckPlate.position.set(0, L.deckY + 0.02 * S, 0);
    const frontBumper = makeMesh('front_dock_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.16 * S, 0.18 * S, 0.026 * S, 2, 2.4)), matRubber);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.04 * S);
    const rearBumper = makeMesh('rear_dock_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.16 * S, 0.16 * S, 0.024 * S, 2, 2.4)), matRubber);
    rearBumper.position.set(0, L.groundClearance + 0.14 * S, -L.length * 0.5 - 0.03 * S);
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.52, 0.24 * S, 0.07 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.38 * S, L.length * 0.5 - 0.01 * S);
    const rearHazardPlate = makeMesh('rear_hazard_plate', makeRoundedBox(L.width * 0.72, 0.20 * S, 0.04 * S, 0.008 * S, 1, 2.6), matTrim);
    rearHazardPlate.position.set(0, L.groundClearance + 0.34 * S, -L.length * 0.5 - 0.006 * S);
    chassisPivot.add(deckPlate, frontBumper, rearBumper, frontGrille, rearHazardPlate);
    mountSurfaceDecal('decal_rear_hazard', rearHazardPlate, decalHazard, [L.width * 0.68, 0.16 * S], { face: '-z', surfaceOffset: 0.005 });

    // Rear lower fixed boarding apron steps bridging tarmac to stair hinge
    for (let i = 0; i < 2; i++) {
        const apronStep = makeMesh(`rear_entry_step_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.stairInnerW + 0.06 * S, 0.06 * S, 0.28 * S, 0.01 * S, 2, 2.5)), matAluminum);
        apronStep.position.set(0, 0.34 * S + i * 0.28 * S, -L.length * 0.5 - 0.18 * S + i * 0.22 * S);
        const apronLip = makeMesh(`rear_entry_lip_${i + 1}`, makeRoundedBox(L.stairInnerW + 0.04 * S, 0.018 * S, 0.04 * S, 0.005 * S, 1, 2.6), matStripe);
        apronLip.position.set(0, 0.376 * S + i * 0.28 * S, -L.length * 0.5 - 0.30 * S + i * 0.22 * S);
        chassisPivot.add(apronStep, apronLip);
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bracket = makeMesh(`rear_apron_cheek_${tag}`, makeRoundedBox(0.055 * S, 0.54 * S, 0.56 * S, 0.012 * S, 2, 2.5), matStripe);
        bracket.position.set(sgn * (L.stairInnerW * 0.5 + 0.055 * S), 0.56 * S, -L.length * 0.5 - 0.04 * S);
        chassisPivot.add(bracket);
    }

    // Front headlights, rear taillights & side marker strips
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.032 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.68 * S, L.deckY - 0.22 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.08 * S, 0.026 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.68 * S, L.deckY - 0.22 * S, L.length * 0.5 + 0.018 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.12 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.deckY - 0.20 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.068 * S, 0.022 * S, 0.007 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, L.deckY - 0.20 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    // 4 Corner Hydraulic Stabilizer Outrigger Jacks
    const padGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S], [0.06 * S, 0.06 * S], [0, 0.06 * S]], 10);
    const outriggerZ = [L.length * 0.42, -L.length * 0.42];
    for (const [zi, oz] of outriggerZ.entries()) {
        for (const sgn of [-1, 1]) {
            const tag = `${zi === 0 ? 'f' : 'r'}${sgn > 0 ? 'l' : 'r'}`;
            const ox = sgn * (L.width * 0.5 + 0.03 * S);
            const housing = makeMesh(`outrigger_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.48 * S, 0.14 * S, 0.018 * S, 2, 2.4)), matStripe);
            housing.position.set(ox, L.groundClearance + 0.28 * S, oz);
            const ram = makeMesh(`outrigger_ram_${tag}`, makeRoundedBox(0.065 * S, 0.22 * S, 0.065 * S, 0.012 * S, 1, 2.4), matChrome);
            ram.position.set(ox, 0.14 * S, oz);
            const pad = makeMesh(`outrigger_pad_${tag}`, padGeo, matRubber);
            pad.position.set(ox, 0.02 * S, oz);
            chassisPivot.add(housing, ram, pad);
        }
    }
    padGeo.dispose();

    // Open-Air GSE Operator Station (Front-Left Deck under Upper Boarding Platform)
    const opX = 0.44 * S;
    const opZ = L.length * 0.30;
    const seatPedestal = makeMesh('operator_seat_pedestal', makeRoundedBox(0.24 * S, 0.24 * S, 0.24 * S, 0.02 * S, 2, 2.4), matTrim);
    seatPedestal.position.set(opX, L.deckY + 0.15 * S, opZ);
    const seatCushion = makeMesh('operator_seat_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.11 * S, 0.44 * S, 0.035 * S, 2, 2.3)), matSeat);
    seatCushion.position.set(opX, L.deckY + 0.30 * S, opZ);
    const seatBack = makeMesh('operator_seat_back', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.54 * S, 0.11 * S, 0.035 * S, 2, 2.3)), matSeat);
    seatBack.position.set(opX, L.deckY + 0.60 * S, opZ - 0.19 * S);
    seatBack.rotation.x = -0.12;
    const dashConsole = makeMesh('operator_dash_console', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.58 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matTrim);
    dashConsole.position.set(opX, L.deckY + 0.32 * S, opZ + 0.60 * S);
    const steerCol = makeStrutBetween('operator_steer_col', [opX, L.deckY + 0.42 * S, opZ + 0.56 * S], [opX, L.deckY + 0.72 * S, opZ + 0.36 * S], 0.032 * S, matTrim, { parent: chassisPivot });
    const steerWheelGeo = new THREE.TorusGeometry(0.17 * S, 0.024 * S, 8, 16);
    const steerWheel = makeMesh('operator_steer_wheel', steerWheelGeo, matRubber);
    steerWheel.position.set(opX, L.deckY + 0.73 * S, opZ + 0.35 * S);
    steerWheel.rotation.x = -0.58;
    steerWheelGeo.dispose();
    chassisPivot.add(seatPedestal, seatCushion, seatBack, dashConsole, steerWheel);
    void steerCol;

    // Asymmetric Right-Side Hydraulic Power-Pack & Battery Cabinet (Hero Asymmetry)
    const powerPack = makeMesh('gse_power_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.64 * S, 0.96 * S, 0.032 * S, 2, 2.4)), matStripe);
    powerPack.position.set(-0.46 * S, L.deckY + 0.35 * S, opZ + 0.24 * S);
    const powerVent = makeMesh('gse_power_vent', makeRecessedPanel(0.06 * S, 0.38 * S, 0.66 * S, 0.02 * S, 0.028 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    powerVent.position.set(-0.84 * S, L.deckY + 0.36 * S, opZ + 0.24 * S);
    const ctrlBox = makeMesh('gse_side_ctrl_box', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.42 * S, 0.44 * S, 0.018 * S, 2, 2.4)), matTrim);
    ctrlBox.position.set(L.width * 0.5 - 0.02 * S, L.deckY + 0.24 * S, 0.08 * S);
    chassisPivot.add(powerPack, powerVent, ctrlBox);
    mountSurfaceDecal('decal_ctrl_ui', ctrlBox, decalControl, [0.36 * S, 0.34 * S], { face: '+x', surfaceOffset: 0.005 });

    // Right-Side Safety Equipment: Fire Extinguisher + Traffic Cone + Wheel Chocks
    const extGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.36 * S], [0.032 * S, 0.42 * S], [0.032 * S, 0.47 * S], [0, 0.47 * S]], 10);
    const fireExt = makeMesh('gse_fire_extinguisher', extGeo, matSafetyRed);
    fireExt.position.set(-L.width * 0.5 + 0.14 * S, L.deckY + 0.04 * S, -0.32 * S);
    extGeo.dispose();
    const coneGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.035 * S], [0.10 * S, 0.04 * S], [0.032 * S, 0.42 * S], [0, 0.42 * S]], 10);
    const safetyCone = makeMesh('gse_safety_cone', coneGeo, matSafetyRed);
    safetyCone.position.set(-L.width * 0.5 + 0.18 * S, L.deckY + 0.04 * S, -0.02 * S);
    coneGeo.dispose();
    const chockRack = makeMesh('gse_chock_rack', makeRoundedBox(0.24 * S, 0.12 * S, 0.38 * S, 0.014 * S, 1, 2.5), matTrim);
    chockRack.position.set(-L.width * 0.5 + 0.16 * S, L.deckY + 0.08 * S, 0.34 * S);
    chassisPivot.add(fireExt, safetyCone, chockRack);

    // 4 GSE Wheels (Front Steerable, Rear Fixed) + Axle Shafts + Fender Flares
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.034 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.042 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matRubber);
            flare.position.set(sgn * (L.width * 0.5 + 0.01 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Articulated Elevating Stair Boom (boom_pivot -> stair_boom_offset)
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.hingeY, L.hingeZ], {
        role: 'stair_elevation', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-16, 10] }
    }));
    const boomHost = makeOffsetGroup(boomPivot, 'stair_boom_offset', { rot: [L.boomPitchRad, 0, 0] });

    // Rear hinge trunnion brackets bridging chassis deck to boom pivot
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trunnion = makeMesh(`hinge_trunnion_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.26 * S, 0.018 * S, 2, 2.4)), matTrim);
        trunnion.position.set(sgn * L.stringerX, L.deckY + 0.10 * S, L.hingeZ);
        chassisPivot.add(trunnion);
    }

    // Twin inclined side stringer beams + recessed branding panels + 512px airline livery decals
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = markNamedPart(makeMesh(`stair_stringer_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, L.flightLen + 0.16 * S, 0.02 * S, 2, 2.4)), matBody));
        stringer.position.set(sgn * L.stringerX, L.stairRise * 0.5 - 0.04 * S, L.stairRun * 0.5);
        stringer.rotation.x = -L.stairAngle;
        boomHost.add(stringer);

        const sidePanel = makeMesh(`stair_branding_panel_${tag}`, makeRoundedBox(0.03 * S, 0.24 * S, L.flightLen * 0.62, 0.008 * S, 1, 2.6), matBody);
        sidePanel.position.set(sgn * (L.stringerX + 0.056 * S), L.stairRise * 0.5 - 0.04 * S, L.stairRun * 0.5);
        sidePanel.rotation.x = -L.stairAngle;
        boomHost.add(sidePanel);
        mountSurfaceDecal(`decal_livery_${tag}`, sidePanel, decalLivery, [L.flightLen * 0.56, 0.20 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 });
    }

    // Under-stringer structural crossbeam for telescoping hydraulic lift pistons
    const pistonU = 0.56;
    const pistonY = L.stairRise * pistonU - 0.16 * S;
    const pistonZ = L.stairRun * pistonU;
    const liftCrossbeam = makeMesh('stair_lift_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.stringerX * 2.02, 0.12 * S, 0.18 * S, 0.016 * S, 2, 2.4)), matTrim);
    liftCrossbeam.position.set(0, pistonY, pistonZ);
    boomHost.add(liftCrossbeam);

    // Non-slip aluminum stair treads + yellow safety nosing strips
    for (let i = 0; i < L.stepCount; i++) {
        const u = (i + 0.5) / L.stepCount;
        const sy = u * L.stairRise;
        const sz = u * L.stairRun;
        const tread = makeMesh(`stair_tread_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.stairInnerW, 0.054 * S, 0.28 * S, 0.01 * S, 2, 2.5)), matAluminum);
        tread.position.set(0, sy, sz);
        const nosing = makeMesh(`stair_nosing_${i + 1}`, makeRoundedBox(L.stairInnerW - 0.02 * S, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.6), matStripe);
        nosing.position.set(0, sy + 0.032 * S, sz - 0.12 * S);
        boomHost.add(tread, nosing);
    }

    // Top Horizontal Boarding Platform + Soft Rubber Aircraft-Fuselage Docking Bumper
    const platCenterZ = L.stairRun + L.platLen * 0.5;
    const platDeck = markNamedPart(makeMesh('boarding_platform_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.platW, 0.14 * S, L.platLen, 0.022 * S, 2, 2.4)), matBody));
    platDeck.position.set(0, L.stairRise - 0.02 * S, platCenterZ);
    const platMat = makeMesh('boarding_platform_tread', makeRoundedBox(L.platW - 0.10 * S, 0.024 * S, L.platLen - 0.10 * S, 0.008 * S, 1, 2.5), matAluminum);
    platMat.position.set(0, L.stairRise + 0.058 * S, platCenterZ);
    const dockBumper = makeMesh('aircraft_dock_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.platW + 0.06 * S, 0.16 * S, 0.12 * S, 0.038 * S, 2, 2.2)), matRubber);
    dockBumper.position.set(0, L.stairRise, L.stairRun + L.platLen + 0.04 * S);
    const platLedStrip = makeMesh('platform_led_strip', makeRoundedBox(L.platW * 0.72, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.6), matLight, false);
    platLedStrip.position.set(0, L.stairRise - 0.09 * S, L.stairRun + L.platLen - 0.04 * S);
    boomHost.add(platDeck, platMat, dockBumper, platLedStrip);

    // Twin Tubular Safety Handrails, Vertical Stanchions, Translucent Wind Guards & Amber Beacons
    const beaconGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.03 * S], [0.046 * S, 0.04 * S], [0.042 * S, 0.11 * S], [0.024 * S, 0.135 * S], [0, 0.14 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.stringerX;
        const railPts = [
            [rx, 0.14 * S + L.railH, -0.04 * S],
            [rx, L.stairRise + L.railH, L.stairRun],
            [rx, L.stairRise + L.railH, L.stairRun + L.platLen - 0.04 * S]
        ];
        const railGeo = makeTaperedTube(railPts, L.rRail, 16, 8);
        boomHost.add(makeMesh(`stair_handrail_${tag}`, railGeo, matChrome));
        railGeo.dispose();

        const midRailPts = [
            [rx, 0.14 * S + L.railH * 0.52, -0.04 * S],
            [rx, L.stairRise + L.railH * 0.52, L.stairRun],
            [rx, L.stairRise + L.railH * 0.52, L.stairRun + L.platLen - 0.04 * S]
        ];
        const midRailGeo = makeTaperedTube(midRailPts, L.rRail * 0.72, 14, 6);
        boomHost.add(makeMesh(`stair_midrail_${tag}`, midRailGeo, matAluminum));
        midRailGeo.dispose();

        // Stanchions along flight + platform
        for (const u of [0.04, 0.36, 0.68, 1.0]) {
            const baseY = u * L.stairRise + 0.04 * S;
            const baseZ = u * L.stairRun;
            makeStrutBetween(`stanchion_${tag}_${Math.round(u * 100)}`, [rx, baseY, baseZ], [rx, baseY + L.railH - 0.04 * S, baseZ], L.rPost, matTrim, { parent: boomHost, embed: 0.015 * S });
        }
        makeStrutBetween(`plat_post_${tag}`, [rx, L.stairRise + 0.02 * S, L.stairRun + L.platLen - 0.06 * S], [rx, L.stairRise + L.railH, L.stairRun + L.platLen - 0.06 * S], L.rPost * 1.15, matTrim, { parent: boomHost, embed: 0.015 * S });

        // Translucent glazed wind-guard side panel along flight
        const guardPanel = makeMesh(`wind_guard_${tag}`, makeRoundedBox(0.018 * S, L.railH * 0.62, L.flightLen * 0.90, 0.005 * S, 1, 2.5), matGlass, false);
        guardPanel.position.set(rx, L.stairRise * 0.5 + L.railH * 0.46, L.stairRun * 0.5);
        guardPanel.rotation.x = -L.stairAngle;
        boomHost.add(guardPanel);

        // Step-edge LED strip along inner stringer
        const stepLed = makeMesh(`step_led_strip_${tag}`, makeRoundedBox(0.022 * S, 0.026 * S, L.flightLen * 0.88, 0.006 * S, 1, 2.6), matLight, false);
        stepLed.position.set(sgn * (L.stairInnerW * 0.5 - 0.012 * S), L.stairRise * 0.5 + 0.14 * S, L.stairRun * 0.5);
        stepLed.rotation.x = -L.stairAngle;
        boomHost.add(stepLed);

        // Amber safety beacon on top boarding platform front stanchions
        const beacon = makeMesh(`platform_beacon_${tag}`, beaconGeo, matBeacon, false);
        beacon.position.set(rx, L.stairRise + L.railH + 0.01 * S, L.stairRun + L.platLen - 0.06 * S);
        boomHost.add(beacon);
    }
    beaconGeo.dispose();

    // Optional Passenger Weather Canopy (Structure Knob)
    if (hasWeatherCanopy) {
        const canopyH = 2.08 * S;
        const ribStations = [
            { y: 0.18 * S, z: 0.14 * S },
            { y: L.stairRise * 0.52, z: L.stairRun * 0.52 },
            { y: L.stairRise, z: L.stairRun },
            { y: L.stairRise, z: L.stairRun + L.platLen - 0.08 * S }
        ];
        for (const [ri, st] of ribStations.entries()) {
            const archPts = [
                [-L.stringerX, st.y + L.railH - 0.04 * S, st.z],
                [-L.stringerX, st.y + canopyH * 0.88, st.z],
                [-L.stringerX * 0.48, st.y + canopyH * 1.04, st.z],
                [0, st.y + canopyH * 1.09, st.z],
                [L.stringerX * 0.48, st.y + canopyH * 1.04, st.z],
                [L.stringerX, st.y + canopyH * 0.88, st.z],
                [L.stringerX, st.y + L.railH - 0.04 * S, st.z]
            ];
            const ribGeo = makeTaperedTube(archPts, 0.026 * S, 18, 6);
            boomHost.add(makeMesh(`canopy_rib_${ri + 1}`, ribGeo, matAluminum));
            ribGeo.dispose();
        }
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const purlinPts = ribStations.map((st) => [sgn * L.stringerX * 0.88, st.y + canopyH * 0.94, st.z]);
            const purlinGeo = makeTaperedTube(purlinPts, 0.022 * S, 16, 6);
            boomHost.add(makeMesh(`canopy_purlin_${tag}`, purlinGeo, matTrim));
            purlinGeo.dispose();
        }
        const flightRoof = makeMesh('canopy_flight_roof', makeRoundedBox(L.platW * 0.96, 0.036 * S, L.flightLen * 0.94, 0.012 * S, 2, 2.4), matGlass, false);
        flightRoof.position.set(0, L.stairRise * 0.52 + canopyH * 1.04, L.stairRun * 0.52);
        flightRoof.rotation.x = -L.stairAngle;
        const platRoof = makeMesh('canopy_platform_roof', makeRoundedBox(L.platW * 0.98, 0.042 * S, L.platLen + 0.06 * S, 0.014 * S, 2, 2.4), matGlass, false);
        platRoof.position.set(0, L.stairRise + canopyH * 1.06, platCenterZ);
        const browTrim = makeMesh('canopy_front_brow', bakeConvexEdgeHighlight(makeRoundedBox(L.platW * 0.98, 0.09 * S, 0.06 * S, 0.016 * S, 2, 2.4)), matStripe);
        browTrim.position.set(0, L.stairRise + canopyH * 1.05, L.stairRun + L.platLen + 0.02 * S);
        boomHost.add(flightRoof, platRoof, browTrim);
    }

    // Twin Coupled Telescoping Hydraulic Lift Pistons (look_at_pair across boom_pivot)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `lift_piston_${tag}`,
            chassisPivot, [sgn * 0.54 * S, L.deckY + 0.04 * S, 0.24 * S],
            boomHost, [sgn * 0.54 * S, pistonY, pistonZ],
            [0.044 * S, 0.026 * S],
            { cylinder: matStripe, rod: matChrome },
            { embed: 0.015 * S, maxStrokeRatio: 1.9 }
        );
    }

    addSocket('driver_seat', chassisPivot, [opX, L.deckY + 0.36 * S, opZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', boomHost, [0, L.stairRise + 0.08 * S, platCenterZ], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider([chassisMesh, frontBumper, rearBumper], { name: 'col_stair_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_stair_flight', type: 'box', parentNode: boomHost,
        center: [0, L.stairRise * 0.5 + 0.35 * S, L.stairRun * 0.5],
        rot: [-L.stairAngle, 0, 0],
        halfExtents: [L.stringerX + 0.08 * S, 0.62 * S, L.flightLen * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_boarding_platform', type: 'box', parentNode: boomHost,
        center: [0, L.stairRise + 0.45 * S, platCenterZ],
        halfExtents: [L.platW * 0.52, 0.55 * S, L.platLen * 0.54],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}