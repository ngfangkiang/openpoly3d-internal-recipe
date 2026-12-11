// Asset: school_bus | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Classic Type-C conventional-nose school bus with articulated doors, stop-sign swing arm, and passenger bay.
export const meta = {
    id: 'school_bus',
    name: 'Classic School Bus',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'bus', 'school_bus', 'transit', 'civic', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'school_yellow', options: ['school_yellow', 'campus_shuttle', 'retro_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        busLength: { type: 'number', group: 'proportion', default: 6.2, min: 5.2, max: 7.4, step: 0.2 },
        hasRoofUnits: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Yellow Bus', values: { colorway: 'school_yellow', accentColor: '', busLength: 6.2, hasRoofUnits: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Feeder Bus', values: { colorway: 'school_yellow', accentColor: '', busLength: 5.2, hasRoofUnits: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Long Route Boarding', values: { colorway: 'school_yellow', accentColor: '', busLength: 7.4, hasRoofUnits: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Campus Shuttle', values: { colorway: 'campus_shuttle', accentColor: '#FF9E2C', busLength: 6.4, hasRoofUnits: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Retro Cream Open', values: { colorway: 'retro_cream', accentColor: '#00E5FF', busLength: 5.8, hasRoofUnits: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bus_stop_shelter', 'school_crossing_sign', 'city_asphalt_road', 'school_backpack_kid'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['school_yellow', 'campus_shuttle', 'retro_cream'], 'school_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const busLength = clamp(options.busLength, 5.2, 7.4, 6.2);
    const hasRoofUnits = options.hasRoofUnits !== undefined ? Boolean(options.hasRoofUnits) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, busLength, hasRoofUnits, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        school_yellow: { body: '#F4B41A', roof: '#EEF5FB', trim: '#22262E', seat: '#6E4726', rim: '#E6A817', caliper: '#C93B4B', light: '#FFF0C2', amber: '#FF9E2C' },
        campus_shuttle: { body: '#2F6FD6', roof: '#EEF5FB', trim: '#1F242D', seat: '#3B4252', rim: '#C2CDD8', caliper: '#00E5FF', light: '#E6F7FF', amber: '#FF9E2C' },
        retro_cream: { body: '#E8D8B0', roof: '#FFF6E5', trim: '#3A322C', seat: '#7A462B', rim: '#D4A24C', caliper: '#C93B4B', light: '#FFE7B3', amber: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.school_yellow;
    const lightHex = resolveHex(accentColor, pal.light);
    const amberHex = resolveHex(accentColor, pal.amber);

    const halfL = busLength * 0.5 * S;
    const rWheel = 0.48 * S;
    const frontAxleZ = halfL - 0.82 * S;
    const rearAxleZ = -halfL + 1.32 * S;
    const doorFrontZ = frontAxleZ - rWheel - 0.14 * S;
    const doorRearZ = doorFrontZ - 0.88 * S;
    const hoodLen = halfL - doorFrontZ;
    const rearGlassBotZ = -halfL + 0.08 * S;

    const L = strictLayout({
        S,
        length: busLength * S,
        halfL,
        width: 2.24 * S,
        halfW: 1.12 * S,
        groundClearance: 0.34 * S,
        beltlineY: 1.32 * S,
        roofY: 2.46 * S,
        rWheel,
        tireW: 0.32 * S,
        frontAxleZ,
        rearAxleZ,
        trackHalfW: 0.95 * S,
        doorFrontZ,
        doorRearZ,
        doorBotY: 0.50 * S,
        hoodLen,
        rearGlassBotZ,
        hasRoofUnits
    });

    const matBody = makeMat('mat_bus_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.78 });
    const matRoofCap = makeMat('mat_bus_roof', 'primary_surface', { color: pal.roof, roughness: 0.34, metalness: 0.06 });
    const matTrim = makeMat('mat_bus_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.08, microKind: 'panel_lines' });
    const matInterior = makeMat('mat_bus_interior', 'cloth_accent', { color: pal.seat, roughness: 0.68, metalness: 0.02, microKind: 'leather' });
    const matTire = makeMat('mat_bus_tire', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_bus_rim', 'metal_hardware', { color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_bus_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_bus_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_bus_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matGlass = makeMat('mat_bus_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_bus_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAmberLight = makeMat('mat_bus_amber', 'emissive_core', {
        color: amberHex, roughness: 0.14, metalness: 0.05,
        emissive: amberHex, emissiveIntensity: nightMode ? 1.50 : 0.34,
        dayEmissive: amberHex, dayEmissiveIntensity: 0.34, nightEmissive: amberHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matRedLight = makeMat('mat_bus_redlight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.32, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const matHeaderDecal = makeCanvasDecal('mat_bus_header_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F4B41A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1B1F26';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#15181E';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SCHOOL BUS', w * 0.5, h * 0.52, w - 44);
    }, { width: 512, height: 128, roughness: 0.42, transparent: false });

    const matSideDecal = makeCanvasDecal('mat_bus_side_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1A1E26';
        ctx.fillRect(14, 16, w - 28, 10);
        ctx.fillRect(14, h - 26, w - 28, 10);
        ctx.font = 'bold 62px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DISTRICT 42 · SCHOOL BUS', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.46, transparent: true });

    const matStopDecal = makeCanvasDecal('mat_bus_stop_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        const drawOct = (r, fill, stroke, lw) => {
            ctx.beginPath();
            for (let i = 0; i < 8; i++) {
                const a = (i * Math.PI) / 4 + Math.PI / 8;
                const px = cx + Math.cos(a) * r;
                const py = cy + Math.sin(a) * r;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            if (fill) { ctx.fillStyle = fill; ctx.fill(); }
            if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
        };
        drawOct(rOuter, '#C92A38', '#FFFFFF', 14);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STOP', cx, cy + 4, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.35, transparent: true });

    const matPlateDecal = makeCanvasDecal('mat_bus_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2F6FD6';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#1D2533';
        ctx.font = 'bold 72px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BUS-042', w * 0.5, h * 0.55, w - 36);
    }, { width: 256, height: 128, roughness: 0.38, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.school_yellow;
        const lx = rHex(applied.accentColor, p.light);
        const ax = rHex(applied.accentColor, p.amber);
        if (matByName.mat_bus_body) matByName.mat_bus_body.color.set(p.body);
        if (matByName.mat_bus_roof) matByName.mat_bus_roof.color.set(p.roof);
        if (matByName.mat_bus_trim) matByName.mat_bus_trim.color.set(p.trim);
        if (matByName.mat_bus_interior) matByName.mat_bus_interior.color.set(p.seat);
        if (matByName.mat_bus_rim) matByName.mat_bus_rim.color.set(p.rim);
        if (matByName.mat_bus_caliper) matByName.mat_bus_caliper.color.set(p.caliper);
        if (matByName.mat_bus_headlight) {
            matByName.mat_bus_headlight.color.set(lx);
            setDayEmissive(matByName.mat_bus_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_bus_headlight, lx, 1.55);
        }
        if (matByName.mat_bus_amber) {
            matByName.mat_bus_amber.color.set(ax);
            setDayEmissive(matByName.mat_bus_amber, ax, 0.34);
            setNightEmissive(matByName.mat_bus_amber, ax, 1.50);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S,
        hoodLength: L.hoodLen,
        trunkSlopeDrop: 0.0,
        trunkLength: 0.0,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('bus_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    // Front heavy steel bumper, grille, headlights, turn pods, and crossover mirrors
    const frontBumper = markNamedPart(makeMesh(
        'front_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.24 * S, 0.22 * S, 0.024 * S, 2, 2.5)),
        matTrim
    ));
    frontBumper.position.set(0, L.groundClearance + 0.13 * S, L.halfL + 0.05 * S);
    chassisPivot.add(frontBumper);

    const grille = markNamedPart(makeMesh(
        'front_radiator_grille',
        makeRecessedPanel(L.width * 0.50, 0.56 * S, 0.08 * S, 0.036 * S, 0.048 * S, 0.010 * S),
        matTrim
    ));
    grille.position.set(0, L.groundClearance + 0.58 * S, L.halfL - 0.01 * S);
    chassisPivot.add(grille);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(
            `grille_slat_${i + 1}`,
            makeRoundedBox(L.width * 0.42, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.4),
            matChrome
        );
        slat.position.set(0, L.groundClearance + (0.40 + i * 0.12) * S, L.halfL + 0.018 * S);
        chassisPivot.add(slat);
    }

    const rHeadlight = 0.105 * S;
    const hlRingGeo = makeLatheProfile([
        [0, 0], [rHeadlight * 1.18, 0], [rHeadlight * 1.18, 0.05 * S], [rHeadlight * 0.96, 0.06 * S], [0, 0.06 * S]
    ], 14);
    hlRingGeo.rotateX(Math.PI * 0.5);
    const hlLensGeo = makeLatheProfile([
        [0, 0], [rHeadlight * 0.90, 0], [rHeadlight * 0.90, 0.03 * S], [rHeadlight * 0.65, 0.05 * S], [0, 0.054 * S]
    ], 14);
    hlLensGeo.rotateX(Math.PI * 0.5);

    const mirrorCupGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0.015 * S], [0.10 * S, 0.045 * S], [0.082 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    mirrorCupGeo.rotateX(-Math.PI * 0.55);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlX = sgn * (L.halfW - 0.30 * S);
        const hlY = L.groundClearance + 0.56 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, hlRingGeo, matChrome);
        hlBezel.position.set(hlX, hlY, L.halfL - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matHeadlight, false);
        hlLens.position.set(hlX, hlY, L.halfL + 0.025 * S);

        const turnPod = makeMesh(
            `front_turn_pod_${tag}`,
            makeRoundedBox(0.16 * S, 0.085 * S, 0.06 * S, 0.014 * S, 1, 2.4),
            matAmberLight,
            false
        );
        turnPod.position.set(sgn * (L.halfW - 0.24 * S), L.groundClearance + 0.78 * S, L.halfL - 0.06 * S);

        const towHook = makeMesh(
            `front_tow_hook_${tag}`,
            makeRoundedBox(0.065 * S, 0.09 * S, 0.12 * S, 0.014 * S, 1, 2.4),
            matChrome
        );
        towHook.position.set(sgn * 0.54 * S, L.groundClearance + 0.08 * S, L.halfL + 0.14 * S);

        const stalkPts = [
            [sgn * (L.halfW - 0.10 * S), L.beltlineY - 0.24 * S, L.halfL - 0.24 * S],
            [sgn * (L.halfW + 0.12 * S), L.beltlineY - 0.06 * S, L.halfL + 0.04 * S],
            [sgn * (L.halfW + 0.10 * S), L.beltlineY + 0.14 * S, L.halfL + 0.14 * S]
        ];
        const stalkGeo = makeTaperedTube(stalkPts, 0.016 * S, 10, 6);
        const stalk = makeMesh(`crossover_mirror_stalk_${tag}`, stalkGeo, matChrome);
        stalkGeo.dispose();
        const cup = makeMesh(`crossover_mirror_head_${tag}`, mirrorCupGeo, matTrim);
        cup.position.set(sgn * (L.halfW + 0.10 * S), L.beltlineY + 0.14 * S, L.halfL + 0.14 * S);

        chassisPivot.add(hlBezel, hlLens, turnPod, towHook, stalk, cup);
    }
    hlRingGeo.dispose();
    hlLensGeo.dispose();
    mirrorCupGeo.dispose();

    // Greenhouse, articulated front doors, side mirrors, and driver cockpit interior
    const gh = buildVehicleGreenhouse('bus_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.halfW * 0.96,
        roofHalfW: L.halfW * 0.88,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.16 * S,
        rearBotZ: L.rearGlassBotZ,
        rearTopZ: L.rearGlassBotZ + 0.10 * S,
        roofThick: 0.13 * S,
        pillarRadius: 0.052 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.halfW,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatOffsetX: 0.54 * S,
        seatZ: L.doorRearZ + 0.34 * S,
        hudColor: lightHex
    }, { trim: matTrim, interior: matInterior, body: matBody, hardware: matChrome });

    // Side window mullions and passenger bench rows
    const baySpanZ = (L.doorRearZ - 0.14 * S) - (L.rearGlassBotZ + 0.18 * S);
    const windowPanes = clampInt(Math.round(baySpanZ / (0.76 * S)), 4, 7);
    const mullionMidY = (L.beltlineY + L.roofY - 0.08 * S) * 0.5;
    const mullionH = (L.roofY - L.beltlineY - 0.06 * S) / Math.cos(gh.tumbleRad);
    const mullionMidX = (gh.cabinHalfW + gh.roofHalfW) * 0.5;

    for (let i = 1; i < windowPanes; i++) {
        const zPos = (L.doorRearZ - 0.14 * S) - (baySpanZ * i) / windowPanes;
        for (const sgn of [-1, 1]) {
            const mullion = makeMesh(
                `window_mullion_${sgn > 0 ? 'l' : 'r'}_${i}`,
                makeRoundedBox(0.055 * S, mullionH, 0.075 * S, 0.010 * S, 1, 2.2),
                matTrim
            );
            mullion.position.set(sgn * mullionMidX, mullionMidY, zPos);
            mullion.rotation.z = sgn * gh.tumbleRad;
            chassisPivot.add(mullion);
        }
    }

    const seatRows = clampInt(Math.floor(baySpanZ / (0.82 * S)), 3, 5);
    const seatBenchGeo = makeRoundedBox(0.74 * S, 0.14 * S, 0.44 * S, 0.028 * S, 2, 2.4);
    const seatBackGeo = makeRoundedBox(0.74 * S, 0.62 * S, 0.12 * S, 0.028 * S, 2, 2.4);
    let seatIdx = 1;
    for (let r = 0; r < seatRows; r++) {
        const zSeat = (L.doorRearZ - 0.48 * S) - r * ((baySpanZ - 0.56 * S) / Math.max(1, seatRows - 1));
        for (const sgn of [-1, 1]) {
            const sx = sgn * (L.halfW - 0.50 * S);
            const cushion = makeMesh(`passenger_bench_${seatIdx}`, seatBenchGeo, matInterior);
            cushion.position.set(sx, L.groundClearance + 0.46 * S, zSeat);
            const backrest = makeMesh(`passenger_back_${seatIdx}`, seatBackGeo, matInterior);
            backrest.position.set(sx, L.groundClearance + 0.78 * S, zSeat - 0.18 * S);
            backrest.rotation.x = -0.10;
            chassisPivot.add(cushion, backrest);
            addSocket(`passenger_seat_${seatIdx}`, chassisPivot, [sx, L.groundClearance + 0.54 * S, zSeat], [0, 0, 0], {
                accepts: ['character_rider']
            });
            seatIdx++;
        }
    }
    seatBenchGeo.dispose();
    seatBackGeo.dispose();

    // Black horizontal side rub-rails, livery panels, and right-side fuel hatch
    const railLen = (L.doorRearZ - 0.06 * S) - (-L.halfL + 0.10 * S);
    const railCenterZ = ((L.doorRearZ - 0.06 * S) + (-L.halfL + 0.10 * S)) * 0.5;
    const railYs = [L.groundClearance + 0.18 * S, L.groundClearance + 0.58 * S, L.beltlineY - 0.06 * S];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, ry] of railYs.entries()) {
            const rail = makeMesh(
                `side_rub_rail_${tag}_${idx + 1}`,
                makeRoundedBox(0.036 * S, 0.062 * S, railLen, 0.010 * S, 1, 2.4),
                matTrim
            );
            rail.position.set(sgn * (L.halfW + 0.012 * S), ry, railCenterZ);
            chassisPivot.add(rail);
        }

        const liveryBoard = makeMesh(
            `side_livery_plate_${tag}`,
            makeRoundedBox(0.022 * S, 0.28 * S, Math.min(2.2 * S, railLen * 0.68), 0.006 * S, 1, 2.2),
            matBody
        );
        liveryBoard.position.set(sgn * (L.halfW + 0.008 * S), L.beltlineY - 0.28 * S, railCenterZ);
        chassisPivot.add(liveryBoard);
        mountSurfaceDecal(`decal_side_livery_${tag}`, liveryBoard, matSideDecal, [Math.min(2.05 * S, railLen * 0.62), 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, conformToSurface: 'auto'
        });

        // Upper amber/red clearance marker lights
        for (const [mIdx, mz, mMat] of [[1, L.doorFrontZ - 0.10 * S, matAmberLight], [2, railCenterZ, matAmberLight], [3, -L.halfL + 0.22 * S, matRedLight]]) {
            const marker = makeMesh(
                `side_marker_${tag}_${mIdx}`,
                makeRoundedBox(0.036 * S, 0.052 * S, 0.11 * S, 0.010 * S, 1, 2.4),
                mMat,
                false
            );
            marker.position.set(sgn * (gh.roofHalfW + 0.02 * S), L.roofY - 0.04 * S, mz);
            chassisPivot.add(marker);
        }
    }

    // Asymmetric right-side recessed fuel filler hatch
    const fuelHatch = makeMesh(
        'side_fuel_hatch_r',
        makeRecessedPanel(0.05 * S, 0.22 * S, 0.26 * S, 0.024 * S, 0.025 * S, 0.006 * S, { upAxis: '-x' }),
        matTrim
    );
    fuelHatch.position.set(-L.halfW - 0.008 * S, L.groundClearance + 0.36 * S, L.doorRearZ - 0.56 * S);
    chassisPivot.add(fuelHatch);

    // Asymmetric left-side articulated octagonal STOP sign swing arm
    const stopArmPivot = markNamedPart(mountPivotAtLocal('stop_arm_pivot', chassisPivot, [
        L.halfW + 0.018 * S, L.beltlineY + 0.04 * S, L.doorRearZ - 0.14 * S
    ], {
        role: 'stop_sign_arm', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-90, 0] }
    }));
    const stopArmOffset = makeOffsetGroup(stopArmPivot, 'stop_arm_offset', { rot: [0, -openAmount * Math.PI * 0.48, 0] });
    const stopBracket = makeMesh('stop_arm_bracket', makeRoundedBox(0.055 * S, 0.14 * S, 0.10 * S, 0.010 * S, 1, 2.2), matTrim);
    stopBracket.position.set(0.015 * S, 0, -0.02 * S);
    const octPts = [];
    const rStop = 0.21 * S;
    for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        octPts.push([Math.cos(a) * rStop, Math.sin(a) * rStop]);
    }
    const stopSignGeo = makeBeveledExtrude(octPts, 0.026 * S, 0.006 * S, { axis: 'x' });
    const stopSignMesh = markNamedPart(makeMesh('stop_sign_plate', stopSignGeo, matRedLight));
    stopSignMesh.position.set(0.036 * S, 0, -rStop - 0.03 * S);
    stopSignGeo.dispose();
    stopArmOffset.add(stopBracket, stopSignMesh);
    mountSurfaceDecal('decal_stop_sign_out', stopSignMesh, matStopDecal, [rStop * 1.88, rStop * 1.88], {
        face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: stopArmOffset
    });
    mountSurfaceDecal('decal_stop_sign_in', stopSignMesh, matStopDecal, [rStop * 1.88, rStop * 1.88], {
        face: '-x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: stopArmOffset
    });

    // Front and rear roof header brows with SCHOOL BUS decals and 4-lamp warning flasher arrays
    const rFlasher = 0.068 * S;
    const flasherGeo = makeLatheProfile([
        [0, 0], [rFlasher, 0], [rFlasher, 0.035 * S], [rFlasher * 0.72, 0.052 * S], [0, 0.055 * S]
    ], 12);
    flasherGeo.rotateX(Math.PI * 0.5);

    const buildHeaderBrow = (tag, zPos, dirZ) => {
        const brow = makeMesh(
            `roof_header_brow_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(gh.roofHalfW * 1.94, 0.24 * S, 0.16 * S, 0.024 * S, 2, 2.4)),
            matBody
        );
        brow.position.set(0, L.roofY - 0.04 * S, zPos);
        chassisPivot.add(brow);
        mountSurfaceDecal(`decal_header_${tag}`, brow, matHeaderDecal, [0.92 * S, 0.19 * S], {
            face: dirZ > 0 ? '+z' : '-z', surfaceOffset: 0.005, conformToSurface: 'auto'
        });

        const flashXs = [-0.76 * S, -0.58 * S, 0.58 * S, 0.76 * S];
        for (const [i, fx] of flashXs.entries()) {
            const isOuter = i === 0 || i === 3;
            const lamp = makeMesh(
                `roof_flasher_${tag}_${i + 1}`,
                flasherGeo,
                isOuter ? matRedLight : matAmberLight,
                false
            );
            lamp.position.set(fx, L.roofY - 0.04 * S, zPos + dirZ * 0.075 * S);
            if (dirZ < 0) lamp.rotation.y = Math.PI;
            chassisPivot.add(lamp);
        }
    };
    buildHeaderBrow('front', L.doorFrontZ - 0.14 * S, 1);
    buildHeaderBrow('rear', L.rearGlassBotZ + 0.08 * S, -1);
    flasherGeo.dispose();

    // Rear facade: heavy bumper, emergency exit door recess, taillights, license plate, exhaust
    const rearBumper = markNamedPart(makeMesh(
        'rear_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.20 * S, 0.022 * S, 2, 2.5)),
        matTrim
    ));
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.halfL - 0.04 * S);
    chassisPivot.add(rearBumper);

    const emergDoor = markNamedPart(makeMesh(
        'rear_emergency_door',
        makeRecessedPanel(0.86 * S, 1.54 * S, 0.07 * S, 0.045 * S, 0.036 * S, 0.010 * S, { upAxis: '-z' }),
        matBody
    ));
    emergDoor.position.set(0, L.groundClearance + 1.14 * S, -L.halfL + 0.01 * S);
    const emergHandle = makeMesh('rear_door_handle', makeRoundedBox(0.05 * S, 0.18 * S, 0.06 * S, 0.010 * S, 1, 2.2), matChrome);
    emergHandle.position.set(0.32 * S, L.groundClearance + 0.96 * S, -L.halfL - 0.035 * S);

    const plateRecess = makeMesh(
        'rear_license_plate',
        makeRecessedPanel(0.34 * S, 0.17 * S, 0.04 * S, 0.016 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
        matTrim
    );
    plateRecess.position.set(-0.68 * S, L.groundClearance + 0.44 * S, -L.halfL + 0.005 * S);
    chassisPivot.add(emergDoor, emergHandle, plateRecess);
    mountSurfaceDecal('decal_rear_plate', plateRecess, matPlateDecal, [0.28 * S, 0.13 * S], {
        face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBox = makeMesh(`rear_taillight_housing_${tag}`, makeRoundedBox(0.22 * S, 0.42 * S, 0.06 * S, 0.016 * S, 1, 2.4), matTrim);
        tlBox.position.set(sgn * (L.halfW - 0.24 * S), L.beltlineY - 0.36 * S, -L.halfL - 0.005 * S);
        const tlRed = makeMesh(`rear_taillight_red_${tag}`, makeRoundedBox(0.15 * S, 0.16 * S, 0.03 * S, 0.010 * S, 1, 2.4), matRedLight, false);
        tlRed.position.set(sgn * (L.halfW - 0.24 * S), L.beltlineY - 0.26 * S, -L.halfL - 0.032 * S);
        const tlAmb = makeMesh(`rear_taillight_amber_${tag}`, makeRoundedBox(0.15 * S, 0.14 * S, 0.03 * S, 0.010 * S, 1, 2.4), matAmberLight, false);
        tlAmb.position.set(sgn * (L.halfW - 0.24 * S), L.beltlineY - 0.45 * S, -L.halfL - 0.032 * S);
        chassisPivot.add(tlBox, tlRed, tlAmb);
    }

    const rExhaust = 0.048 * S;
    const exhaustGeo = makeLatheProfile([
        [0, 0], [rExhaust, 0], [rExhaust, 0.24 * S], [rExhaust * 0.78, 0.24 * S], [0, 0.20 * S]
    ], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('rear_exhaust_pipe', exhaustGeo, matChrome);
    exhaustPipe.position.set(0.64 * S, L.groundClearance + 0.04 * S, -L.halfL - 0.16 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    // Heat-reflective white roof crown cap + toggleable roof AC, hatches, strobe & guard rails
    const roofSpanZ = (L.doorFrontZ - 0.30 * S) - (L.rearGlassBotZ + 0.24 * S);
    const roofCenterZ = ((L.doorFrontZ - 0.30 * S) + (L.rearGlassBotZ + 0.24 * S)) * 0.5;
    const roofCap = makeMesh(
        'roof_white_crown',
        makeRoundedBox(gh.roofHalfW * 1.72, 0.045 * S, roofSpanZ, 0.018 * S, 2, 2.4),
        matRoofCap
    );
    roofCap.position.set(0, L.roofY + 0.068 * S, roofCenterZ);
    chassisPivot.add(roofCap);

    if (L.hasRoofUnits) {
        const acPod = markNamedPart(makeMesh(
            'roof_ac_unit',
            bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.22 * S, 1.38 * S, 0.045 * S, 2, 2.4)),
            matRoofCap
        ));
        acPod.position.set(0, L.roofY + 0.18 * S, roofCenterZ - 0.12 * S);
        const acVent = makeMesh('roof_ac_vent', makeRecessedPanel(0.88 * S, 0.05 * S, 0.96 * S, 0.04 * S, 0.03 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        acVent.position.set(0, L.roofY + 0.275 * S, roofCenterZ - 0.12 * S);
        chassisPivot.add(acPod, acVent);

        for (const [hIdx, hz] of [[1, roofCenterZ + roofSpanZ * 0.34], [2, roofCenterZ - roofSpanZ * 0.34]]) {
            const hatch = makeMesh(`roof_escape_hatch_${hIdx}`, makeRoundedBox(0.66 * S, 0.075 * S, 0.66 * S, 0.022 * S, 2, 2.4), matRoofCap);
            hatch.position.set(0, L.roofY + 0.115 * S, hz);
            const hatchTrim = makeMesh(`roof_hatch_trim_${hIdx}`, makeRoundedBox(0.56 * S, 0.03 * S, 0.56 * S, 0.012 * S, 1, 2.2), matTrim);
            hatchTrim.position.set(0, L.roofY + 0.145 * S, hz);
            chassisPivot.add(hatch, hatchTrim);
        }

        const strobeGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.062 * S, 0.09 * S], [0.04 * S, 0.12 * S], [0, 0.125 * S]], 12);
        const strobe = makeMesh('roof_safety_strobe', strobeGeo, matHeadlight, false);
        strobe.position.set(0, L.roofY + 0.088 * S, L.rearGlassBotZ + 0.36 * S);
        chassisPivot.add(strobe);
        strobeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const guardRail = makeMesh(`roof_side_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, 0.055 * S, roofSpanZ * 0.86, 0.012 * S, 1, 2.2), matTrim);
            guardRail.position.set(sgn * (gh.roofHalfW * 0.82), L.roofY + 0.105 * S, roofCenterZ);
            chassisPivot.add(guardRail);
        }
    }

    // Undercarriage storage box, axles, fender flares, mudflaps, and steerable/rolling wheels
    const batteryBox = makeMesh('underbody_battery_box', makeRoundedBox(L.width * 0.72, 0.24 * S, 1.05 * S, 0.022 * S, 1, 2.2), matTrim);
    batteryBox.position.set(0, L.groundClearance + 0.02 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);
    chassisPivot.add(batteryBox);

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.060 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.055 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            if (!canSteer) {
                const mudflap = makeMesh(`rear_mudflap_${side}`, makeRoundedBox(L.tireW * 0.96, 0.34 * S, 0.026 * S, 0.006 * S, 1, 2.2), matTrim);
                mudflap.position.set(sgn * L.trackHalfW, L.groundClearance - 0.04 * S, zPos - L.rWheel - 0.08 * S);
                chassisPivot.add(mudflap);
            }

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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.54 * S, L.groundClearance + 0.42 * S, L.doorRearZ + 0.34 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + (L.hasRoofUnits ? 0.30 : 0.10) * S, roofCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(chassisPivot, { name: 'col_bus_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}