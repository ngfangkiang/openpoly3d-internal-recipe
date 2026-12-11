// Asset: amphibious_six_wheel_atv | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center (bottom-only)
// 6x6 Amphibious All-Terrain Vehicle with 3-Axle Wheel-Well Hull, Hydro-Jets, Open LHD Cabin & Modular ROPS Cage

export const meta = {
    id: 'amphibious_six_wheel_atv',
    name: 'Amphibious Six-Wheel ATV',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'amphibious_watercraft', 'openable_tailgate'],
    sceneTags: ['vehicle', 'atv', 'amphibious', '6x6', 'offroad', 'rescue', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'tactical_olive', 'arctic_expedition'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.60, min: 3.30, max: 3.96, step: 0.16 },
        roofRig: { type: 'select', group: 'structure', default: 'expedition_rack', options: ['expedition_rack', 'roll_cage', 'open_hull'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rescue 6x6 Expedition',
            values: { colorway: 'rescue_orange', accentColor: '', chassisLength: 3.60, roofRig: 'expedition_rack', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Hull',
            values: { colorway: 'tactical_olive', accentColor: '', chassisLength: 3.30, roofRig: 'open_hull', openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Arctic Explorer',
            values: { colorway: 'arctic_expedition', accentColor: '', chassisLength: 3.96, roofRig: 'expedition_rack', openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Search & Rescue',
            values: { colorway: 'rescue_orange', accentColor: '#00E5FF', chassisLength: 3.76, roofRig: 'roll_cage', openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tactical Patrol Open',
            values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', chassisLength: 3.60, roofRig: 'roll_cage', openAmount: 0.6, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['amphibious_boat_ramp_dock', 'expedition_fuel_cache', 'rescue_hovercraft_carrier', 'offroad_recovery_trailer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'tactical_olive', 'arctic_expedition'], 'rescue_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.30, 3.96, 3.60);
    const roofRig = pick(options.roofRig, ['expedition_rack', 'roll_cage', 'open_hull'], 'expedition_rack');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, roofRig, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        rescue_orange: { body: '#D9532F', trim: '#282E36', accent: '#F2B705', rim: '#B8C4D0', caliper: '#E63946', jerry: '#C93B4B', light: '#FFE7A8', beacon: '#FF9E2C' },
        tactical_olive: { body: '#4A5D46', trim: '#23272D', accent: '#C8A96A', rim: '#58606B', caliper: '#D4A24C', jerry: '#3B4A38', light: '#D8F3FF', beacon: '#FF9E2C' },
        arctic_expedition: { body: '#E8EFF5', trim: '#2A313B', accent: '#E04F33', rim: '#9BA8B6', caliper: '#E04F33', jerry: '#D9532F', light: '#00E5FF', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;
    const lightHex = resolveHex(accentColor, pal.light);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const len = chassisLength * S;
    const halfL = len * 0.5;
    const L = strictLayout({
        S,
        length: len,
        halfL,
        width: 1.88 * S,
        halfW: 0.94 * S,
        groundClearance: 0.26 * S,
        beltlineY: 0.94 * S,
        roofY: 1.68 * S,
        rWheel: 0.38 * S,
        tireW: 0.32 * S,
        frontAxleZ: len * 0.325,
        midAxleZ: 0.0,
        rearAxleZ: -len * 0.325,
        trackHalfW: 0.86 * S,
        cockpitFrontZ: len * 0.20,
        cockpitRearZ: -len * 0.14,
        bedFrontZ: -len * 0.18,
        bedRearZ: -halfL + 0.14 * S,
        hasCage: roofRig !== 'open_hull',
        hasRack: roofRig === 'expedition_rack',
        rNozzle: 0.135 * S,
        rTube: 0.028 * S
    });

    const matBody = makeMat('mat_atv_body', 'primary_surface', {
        color: pal.body,
        roughness: clamp(roleProfile.roughnessLadder?.armorOrPaint, 0.24, 0.42, 0.34),
        metalness: 0.12,
        hdrClearcoat: 0.45,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_atv_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.05,
        microKind: 'rubber'
    });
    const matFrame = makeMat('mat_atv_frame', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.38,
        metalness: 0.54,
        hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_atv_chrome', 'metal_hardware', {
        color: '#C6D0DA',
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_atv_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matAccent = makeMat('mat_atv_accent', 'cloth_accent', {
        color: pal.accent,
        roughness: 0.46,
        metalness: 0.08
    });
    const matJerry = makeMat('mat_atv_jerry', 'primary_surface', {
        color: pal.jerry,
        roughness: 0.42,
        metalness: 0.10
    });
    const matTire = makeMat('mat_atv_tire', 'secondary_trim', {
        color: '#1E2229',
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_atv_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_atv_rotor', 'metal_hardware', {
        color: '#6E7682',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_atv_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.30,
        metalness: 0.18,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_atv_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.50,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLight = makeMat('mat_atv_light', 'emissive_core', {
        color: lightHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_atv_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.5 : 0.32,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });
    const matTailLight = makeMat('mat_atv_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });

    const decalHood = makeCanvasDecal('decal_atv_hood', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(24, 24, w - 48, h - 48);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.strokeRect(32, 32, w - 64, h - 64);
        ctx.fillStyle = pal.accent;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(46 + i * 72, 42);
            ctx.lineTo(76 + i * 72, 42);
            ctx.lineTo(56 + i * 72, 72);
            ctx.lineTo(26 + i * 72, 72);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AMPHIB 6x6', w * 0.5, h * 0.56, w - 96);
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('HYDRO-DRIVE // UNIT 06', w * 0.5, h * 0.78, w - 108);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });

    const decalSide = makeCanvasDecal('decal_atv_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 28, 35, 0.88)';
        ctx.fillRect(14, 20, w - 28, h - 40);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(14, 20, 26, h - 40);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATV-06 AMPHIB', 58, h * 0.42, w - 84);
        ctx.fillStyle = '#C4CDD6';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MAX DRAFT 0.65M  |  ALL-TERRAIN', 58, h * 0.72, w - 84);
    }, { width: 512, height: 160, roughness: 0.44, metalness: 0.06 });

    const decalTail = makeCanvasDecal('decal_atv_tail', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#20252D';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#F2B705';
        for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(28 + i * 58, 26);
            ctx.lineTo(54 + i * 58, 26);
            ctx.lineTo(38 + i * 58, 62);
            ctx.lineTo(12 + i * 58, 62);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HYDRO-JET EXHAUST', w * 0.5, h * 0.64, w - 64);
    }, { width: 512, height: 160, roughness: 0.45, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        const lx = rHex(applied.accentColor, p.light);
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_atv_body) matByName.mat_atv_body.color.set(p.body);
        if (matByName.mat_atv_trim) matByName.mat_atv_trim.color.set(p.trim);
        if (matByName.mat_atv_accent) matByName.mat_atv_accent.color.set(p.accent);
        if (matByName.mat_atv_rim) matByName.mat_atv_rim.color.set(p.rim);
        if (matByName.mat_atv_caliper) matByName.mat_atv_caliper.color.set(p.caliper);
        if (matByName.mat_atv_jerry) matByName.mat_atv_jerry.color.set(p.jerry);
        if (matByName.mat_atv_light) {
            matByName.mat_atv_light.color.set(lx);
            setDayEmissive(matByName.mat_atv_light, lx, 0.28);
            setNightEmissive(matByName.mat_atv_light, lx, 1.55);
        }
        if (matByName.mat_atv_beacon) {
            matByName.mat_atv_beacon.color.set(bx);
            setDayEmissive(matByName.mat_atv_beacon, bx, 0.32);
            setNightEmissive(matByName.mat_atv_beacon, bx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const hullGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.12 * S,
        hoodLength: 0.88 * S,
        trunkSlopeDrop: 0.04 * S,
        trunkLength: 0.52 * S,
        cockpitCutout: { zRear: L.cockpitRearZ, zFront: L.cockpitFrontZ, floorY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const hullMesh = markNamedPart(makeMesh('atv_amphibious_hull', hullGeo, matBody));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const bowSkidGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.halfW * 0.78, -0.14 * S],
        [L.halfW * 0.78, -0.14 * S],
        [L.halfW * 0.68, 0.24 * S],
        [-L.halfW * 0.68, 0.24 * S]
    ], 0.05 * S, 0.012 * S, { cornerRadius: 0.04 * S }));
    const bowSkid = makeMesh('bow_wave_skid_plate', bowSkidGeo, matFrame);
    bowSkid.rotation.x = -0.68;
    bowSkid.position.set(0, L.groundClearance + 0.10 * S, L.halfL - 0.06 * S);
    chassisPivot.add(bowSkid);
    bowSkidGeo.dispose();

    const keelGeo = makeRoundedBox(0.32 * S, 0.075 * S, L.length * 0.78, 0.02 * S, 2, 2.4);
    const keelBar = makeMesh('hull_keel_skid', keelGeo, matTrim);
    keelBar.position.set(0, L.groundClearance + 0.01 * S, 0);
    chassisPivot.add(keelBar);
    keelGeo.dispose();

    const rubRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.095 * S, L.length * 0.94, 0.022 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`hull_rub_rail_${tag}`, rubRailGeo, matTrim);
        rail.position.set(sgn * (L.halfW + 0.018 * S), L.beltlineY - 0.06 * S, 0);
        chassisPivot.add(rail);
    }
    rubRailGeo.dispose();

    const hoodPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.62, 0.045 * S, 0.54 * S, 0.014 * S, 2, 2.5));
    const hoodPad = makeMesh('bow_hood_panel', hoodPadGeo, matBody);
    hoodPad.rotation.x = 0.13;
    hoodPad.position.set(0, L.beltlineY - 0.035 * S, L.halfL - 0.44 * S);
    chassisPivot.add(hoodPad);
    hoodPadGeo.dispose();
    mountSurfaceDecal('decal_hood_badge', hoodPad, decalHood, [0.76 * S, 0.38 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    const sidePlateGeo = makeRoundedBox(0.024 * S, 0.19 * S, 0.64 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`hull_livery_plate_${tag}`, sidePlateGeo, matBody);
        plate.position.set(sgn * (L.halfW + 0.004 * S), L.beltlineY - 0.22 * S, 0.02 * S);
        chassisPivot.add(plate);
        mountSurfaceDecal(`decal_side_${tag}`, plate, decalSide, [0.58 * S, 0.16 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: chassisPivot
        });
    }
    sidePlateGeo.dispose();

    const grille = makeMesh('front_intake_grille', makeRecessedPanel(L.width * 0.52, 0.22 * S, 0.08 * S, 0.024 * S, 0.042 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.beltlineY - 0.28 * S, L.halfL - 0.01 * S);
    chassisPivot.add(grille);

    const winchDrumGeo = makeLatheProfile([
        [0, -0.11 * S], [0.068 * S, -0.11 * S], [0.068 * S, -0.085 * S],
        [0.048 * S, -0.085 * S], [0.048 * S, 0.085 * S],
        [0.068 * S, 0.085 * S], [0.068 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch_drum', winchDrumGeo, matChrome);
    winchDrum.position.set(0, L.groundClearance + 0.28 * S, L.halfL + 0.07 * S);
    const winchBase = makeMesh('front_winch_mount', makeRoundedBox(0.36 * S, 0.08 * S, 0.16 * S, 0.015 * S, 2, 2.4), matFrame);
    winchBase.position.set(0, L.groundClearance + 0.21 * S, L.halfL + 0.03 * S);
    const towHook = makeMesh('winch_tow_hook', makeRoundedBox(0.06 * S, 0.09 * S, 0.06 * S, 0.015 * S, 1, 2.4), matAccent);
    towHook.position.set(0, L.groundClearance + 0.28 * S, L.halfL + 0.14 * S);
    chassisPivot.add(winchDrum, winchBase, towHook);
    winchDrumGeo.dispose();

    const bullZ = L.halfL + 0.12 * S;
    const bullBotY = L.groundClearance + 0.22 * S;
    const bullTopY = L.beltlineY - 0.12 * S;
    makeStrutBetween('bullbar_lower', [-0.62 * S, bullBotY, bullZ], [0.62 * S, bullBotY, bullZ], 0.026 * S, matFrame, { parent: chassisPivot });
    makeStrutBetween('bullbar_upper', [-0.52 * S, bullTopY, bullZ - 0.04 * S], [0.52 * S, bullTopY, bullZ - 0.04 * S], 0.024 * S, matFrame, { parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_post_${tag}`, [sgn * 0.42 * S, bullBotY, bullZ], [sgn * 0.40 * S, bullTopY, bullZ - 0.04 * S], 0.024 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`bullbar_wing_${tag}`, [sgn * 0.62 * S, bullBotY, bullZ], [sgn * 0.78 * S, bullBotY + 0.16 * S, L.halfL - 0.04 * S], 0.022 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`bullbar_tie_${tag}`, [sgn * 0.40 * S, bullTopY, bullZ - 0.04 * S], [sgn * 0.40 * S, bullTopY - 0.04 * S, L.halfL - 0.06 * S], 0.022 * S, matFrame, { parent: chassisPivot });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width * 0.88,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.cockpitFrontZ,
        seatOffsetX: 0.34 * S,
        seatZ: L.cockpitRearZ + 0.24 * S,
        hudColor: lightHex
    }, { trim: matTrim, hardware: matFrame });

    const bulkhead = makeMesh('cockpit_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.52 * S, 0.10 * S, 0.018 * S, 2, 2.5)), matBody);
    bulkhead.position.set(0, L.groundClearance + 0.42 * S, L.cockpitRearZ - 0.04 * S);
    chassisPivot.add(bulkhead);

    const wsFrameY = L.beltlineY + 0.24 * S;
    const wsFrameZ = L.cockpitFrontZ - 0.08 * S;
    const wsGlass = makeMesh('windshield_glass', makeRoundedBox(L.width * 0.72, 0.38 * S, 0.022 * S, 0.008 * S, 1, 2.5), matGlass, false);
    wsGlass.rotation.x = -0.34;
    wsGlass.position.set(0, wsFrameY, wsFrameZ);
    const wsBotFrame = makeMesh('windshield_sill', makeRoundedBox(L.width * 0.78, 0.055 * S, 0.065 * S, 0.014 * S, 2, 2.5), matTrim);
    wsBotFrame.position.set(0, L.beltlineY + 0.04 * S, L.cockpitFrontZ);
    const wsTopFrame = makeMesh('windshield_header', makeRoundedBox(L.width * 0.76, 0.045 * S, 0.05 * S, 0.012 * S, 2, 2.5), matTrim);
    wsTopFrame.position.set(0, L.beltlineY + 0.43 * S, L.cockpitFrontZ - 0.15 * S);
    chassisPivot.add(wsGlass, wsBotFrame, wsTopFrame);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`windshield_pillar_${tag}`, [sgn * L.width * 0.37, L.beltlineY + 0.02 * S, L.cockpitFrontZ], [sgn * L.width * 0.36, L.beltlineY + 0.43 * S, L.cockpitFrontZ - 0.15 * S], 0.024 * S, matTrim, { parent: chassisPivot });
    }

    const bedLen = Math.max(0.68 * S, L.bedFrontZ - L.bedRearZ);
    const bedCenterZ = (L.bedFrontZ + L.bedRearZ) * 0.5;
    const cargoBed = makeMesh('rear_cargo_bed_tub', makeRecessedPanel(L.width * 0.80, 0.24 * S, bedLen, 0.075 * S, 0.18 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    cargoBed.position.set(0, L.beltlineY - 0.08 * S, bedCenterZ);
    chassisPivot.add(cargoBed);

    const bedRailGeo = makeRoundedBox(0.036 * S, 0.036 * S, bedLen * 0.90, 0.01 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`bed_tie_rail_${tag}`, bedRailGeo, matFrame);
        rail.position.set(sgn * L.width * 0.42, L.beltlineY + 0.065 * S, bedCenterZ);
        chassisPivot.add(rail);
        for (const zOff of [-bedLen * 0.36, bedLen * 0.36]) {
            makeStrutBetween(`bed_rail_post_${tag}_${zOff > 0 ? 'f' : 'r'}`, [sgn * L.width * 0.42, L.beltlineY - 0.02 * S, bedCenterZ + zOff], [sgn * L.width * 0.42, L.beltlineY + 0.065 * S, bedCenterZ + zOff], 0.016 * S, matFrame, { parent: chassisPivot });
        }
    }
    bedRailGeo.dispose();

    const tailgateH = 0.28 * S;
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.beltlineY - tailgateH + 0.04 * S, -L.halfL + 0.04 * S], {
        role: 'cargo_tailgate', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-92, 0] }
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * 1.42, 0, 0] });
    const tailgateMesh = makeMesh('rear_tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, tailgateH, 0.065 * S, 0.014 * S, 2, 2.5)), matBody);
    tailgateMesh.position.set(0, tailgateH * 0.5, 0);
    const tailgateLatch = makeMesh('tailgate_handle', makeRoundedBox(0.24 * S, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.4), matFrame);
    tailgateLatch.position.set(0, tailgateH - 0.06 * S, -0.032 * S);
    tailgateOffset.add(tailgateMesh, tailgateLatch);
    mountSurfaceDecal('decal_tailgate_warn', tailgateMesh, decalTail, [0.76 * S, 0.18 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: tailgateOffset
    });

    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzle * 0.82, 0],
        [L.rNozzle, 0.04 * S],
        [L.rNozzle * 0.94, 0.24 * S],
        [L.rNozzle * 0.78, 0.26 * S],
        [L.rNozzle * 0.72, 0.06 * S],
        [0, 0.06 * S]
    ], 14);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    const hubGeo = makeLatheProfile([[0, -0.05 * S], [0.032 * S, -0.05 * S], [0.032 * S, 0.04 * S], [0.014 * S, 0.075 * S], [0, 0.075 * S]], 10);
    hubGeo.rotateX(-Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(0.028 * S, L.rNozzle * 0.62, 0.014 * S, 0.004 * S, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jetX = sgn * 0.36 * S;
        const jetY = L.groundClearance + 0.14 * S;
        const jetZ = -L.halfL + 0.04 * S;
        const nozzle = makeMesh(`hydrojet_shroud_${tag}`, nozzleGeo, matFrame);
        nozzle.position.set(jetX, jetY, jetZ);
        chassisPivot.add(nozzle);

        const propPivot = markNamedPart(mountPivotAtLocal(`prop_${tag}_pivot`, chassisPivot, [jetX, jetY, jetZ - 0.12 * S], {
            role: 'rotor_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const hub = makeMesh(`hydrojet_hub_${tag}`, hubGeo, matBrass);
        propPivot.add(hub);
        for (let b = 0; b < 4; b++) {
            const ang = b * Math.PI * 0.5;
            const blade = makeMesh(`hydrojet_blade_${tag}_${b + 1}`, bladeGeo, matBrass);
            blade.position.set(Math.cos(ang) * L.rNozzle * 0.34, Math.sin(ang) * L.rNozzle * 0.34, 0);
            blade.rotation.set(0.32, 0, ang - Math.PI * 0.5);
            propPivot.add(blade);
        }

        const rudder = makeMesh(`hydrojet_rudder_${tag}`, makeRoundedBox(0.024 * S, 0.18 * S, 0.14 * S, 0.006 * S, 1, 2.4), matAccent);
        rudder.position.set(jetX, jetY, jetZ - 0.28 * S);
        chassisPivot.add(rudder);
    }
    nozzleGeo.dispose();
    hubGeo.dispose();
    bladeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.032 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.62 * S, hlY, L.halfL - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.62 * S, hlY, L.halfL + 0.016 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.12 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.72 * S, L.beltlineY - 0.18 * S, -L.halfL + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.07 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.beltlineY - 0.18 * S, -L.halfL - 0.014 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    if (L.hasCage) {
        const cageW = L.width * 0.39;
        const cageFrontZ = L.cockpitFrontZ - 0.14 * S;
        const cageMidZ = L.cockpitRearZ - 0.04 * S;
        const cageRearZ = L.bedRearZ + 0.12 * S;
        const topY = L.roofY;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rops_a_pillar_${tag}`, [sgn * cageW, L.beltlineY - 0.02 * S, L.cockpitFrontZ + 0.04 * S], [sgn * (cageW - 0.05 * S), topY, cageFrontZ], L.rTube, matFrame, { parent: chassisPivot });
            makeStrutBetween(`rops_b_pillar_${tag}`, [sgn * cageW, L.beltlineY - 0.02 * S, cageMidZ], [sgn * (cageW - 0.05 * S), topY, cageMidZ], L.rTube, matFrame, { parent: chassisPivot });
            makeStrutBetween(`rops_c_pillar_${tag}`, [sgn * cageW, L.beltlineY - 0.02 * S, cageRearZ], [sgn * (cageW - 0.05 * S), topY, cageRearZ + 0.12 * S], L.rTube, matFrame, { parent: chassisPivot });
            makeStrutBetween(`rops_side_rail_${tag}`, [sgn * (cageW - 0.05 * S), topY, cageFrontZ], [sgn * (cageW - 0.05 * S), topY, cageRearZ + 0.12 * S], L.rTube, matFrame, { parent: chassisPivot });
        }
        makeStrutBetween('rops_front_header', [-(cageW - 0.05 * S), topY, cageFrontZ], [cageW - 0.05 * S, topY, cageFrontZ], L.rTube, matFrame, { parent: chassisPivot });
        makeStrutBetween('rops_mid_header', [-(cageW - 0.05 * S), topY, cageMidZ], [cageW - 0.05 * S, topY, cageMidZ], L.rTube, matFrame, { parent: chassisPivot });
        makeStrutBetween('rops_rear_header', [-(cageW - 0.05 * S), topY, cageRearZ + 0.12 * S], [cageW - 0.05 * S, topY, cageRearZ + 0.12 * S], L.rTube, matFrame, { parent: chassisPivot });

        const lightBarHousing = makeMesh('roof_lightbar_housing', makeRoundedBox(0.86 * S, 0.085 * S, 0.12 * S, 0.018 * S, 2, 2.5), matTrim);
        lightBarHousing.position.set(0, topY + 0.065 * S, cageFrontZ + 0.02 * S);
        const lightBarLens = makeMesh('roof_lightbar_lens', makeRoundedBox(0.76 * S, 0.048 * S, 0.028 * S, 0.008 * S, 1, 2.6), matLight, false);
        lightBarLens.position.set(0, topY + 0.065 * S, cageFrontZ + 0.075 * S);
        chassisPivot.add(lightBarHousing, lightBarLens);

        if (L.hasRack) {
            const rackLen = Math.max(0.84 * S, cageMidZ - cageRearZ + 0.48 * S);
            const rackZ = (cageFrontZ + cageRearZ) * 0.5 - 0.08 * S;
            const rackTray = makeMesh('roof_expedition_basket', makeRecessedPanel(L.width * 0.72, 0.11 * S, rackLen, 0.048 * S, 0.08 * S, 0.012 * S, { upAxis: '+y' }), matFrame);
            rackTray.position.set(0, topY + 0.075 * S, rackZ);
            const dryBox = makeMesh('roof_dry_case', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.18 * S, 0.42 * S, 0.022 * S, 2, 2.5)), matAccent);
            dryBox.position.set(0.22 * S, topY + 0.13 * S, rackZ - 0.12 * S);
            const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.042 * S, 0.78 * S, 0.01 * S, 1, 2.4));
            const tractionBoard = makeMesh('roof_traction_board', boardGeo, matBody);
            tractionBoard.position.set(-0.34 * S, topY + 0.095 * S, rackZ + 0.04 * S);
            chassisPivot.add(rackTray, dryBox, tractionBoard);
            boardGeo.dispose();
        }
    } else {
        const hoopW = L.width * 0.37;
        const hoopZ = L.cockpitRearZ - 0.04 * S;
        const hoopY = L.beltlineY + 0.46 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`sport_hoop_post_${tag}`, [sgn * hoopW, L.beltlineY - 0.02 * S, hoopZ], [sgn * (hoopW - 0.06 * S), hoopY, hoopZ - 0.08 * S], 0.026 * S, matFrame, { parent: chassisPivot });
            makeStrutBetween(`sport_hoop_brace_${tag}`, [sgn * (hoopW - 0.06 * S), hoopY - 0.04 * S, hoopZ - 0.08 * S], [sgn * hoopW, L.beltlineY - 0.02 * S, hoopZ - 0.38 * S], 0.022 * S, matFrame, { parent: chassisPivot });
        }
        makeStrutBetween('sport_hoop_bar', [-(hoopW - 0.06 * S), hoopY, hoopZ - 0.08 * S], [hoopW - 0.06 * S, hoopY, hoopZ - 0.08 * S], 0.026 * S, matFrame, { parent: chassisPivot });
    }

    const snorkelTopY = L.hasCage ? L.roofY - 0.08 * S : L.beltlineY + 0.48 * S;
    const snorkelPts = [
        [L.halfW - 0.06 * S, L.beltlineY - 0.12 * S, L.cockpitFrontZ + 0.24 * S],
        [L.halfW + 0.04 * S, L.beltlineY - 0.04 * S, L.cockpitFrontZ + 0.16 * S],
        [L.halfW + 0.02 * S, L.beltlineY + 0.22 * S, L.cockpitFrontZ + 0.02 * S],
        [L.halfW - 0.08 * S, snorkelTopY, L.cockpitFrontZ - 0.10 * S]
    ];
    const snorkelPipe = makeMesh('left_snorkel_pipe', makeTaperedTube(snorkelPts, [0.044 * S, 0.042 * S, 0.040 * S, 0.038 * S], 14, 10), matTrim);
    const snorkelCap = makeMesh('left_snorkel_head', makeRoundedBox(0.13 * S, 0.11 * S, 0.16 * S, 0.02 * S, 2, 2.4), matTrim);
    snorkelCap.position.set(L.halfW - 0.08 * S, snorkelTopY + 0.05 * S, L.cockpitFrontZ - 0.06 * S);
    chassisPivot.add(snorkelPipe, snorkelCap);

    const jerryCan = makeMesh('right_side_jerry_can', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.34 * S, 0.26 * S, 0.024 * S, 2, 2.5)), matJerry);
    jerryCan.position.set(-L.halfW - 0.05 * S, L.beltlineY + 0.04 * S, bedCenterZ);
    const jerryStrap = makeMesh('right_jerry_cradle', makeRoundedBox(0.19 * S, 0.06 * S, 0.29 * S, 0.01 * S, 1, 2.4), matFrame);
    jerryStrap.position.set(-L.halfW - 0.04 * S, L.beltlineY + 0.02 * S, bedCenterZ);
    chassisPivot.add(jerryCan, jerryStrap);

    const antBasePos = [-L.halfW + 0.10 * S, L.beltlineY + 0.02 * S, -L.halfL + 0.18 * S];
    const antPts = [
        antBasePos,
        [antBasePos[0] - 0.02 * S, antBasePos[1] + 0.42 * S, antBasePos[2] - 0.04 * S],
        [antBasePos[0] - 0.05 * S, antBasePos[1] + 0.92 * S, antBasePos[2] - 0.14 * S]
    ];
    const commsWhip = makeMesh('right_comms_antenna', makeTaperedTube(antPts, [0.014 * S, 0.009 * S, 0.005 * S], 10, 6), matFrame);
    const antBeacon = makeMesh('antenna_tip_beacon', makeRoundedBox(0.036 * S, 0.042 * S, 0.036 * S, 0.014 * S, 1, 2.5), matBeacon, false);
    antBeacon.position.set(antPts[2][0], antPts[2][1] + 0.015 * S, antPts[2][2]);
    chassisPivot.add(commsWhip, antBeacon);

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleDefs = [
        ['f', L.frontAxleZ, true],
        ['m', L.midAxleZ, false],
        ['r', L.rearAxleZ, false]
    ];
    for (const [axleTag, zPos, canSteer] of axleDefs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matFrame, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.016 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(`susp_arm_${axleTag}${side}`, [sgn * 0.44 * S, L.rWheel + 0.08 * S, zPos], [sgn * L.trackHalfW, L.rWheel, zPos], 0.026 * S, matFrame, { parent: chassisPivot });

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

    const driverPos = interior?.driverSeatPos || [0.34 * S, L.groundClearance + 0.36 * S, L.cockpitRearZ + 0.24 * S];
    addSocket('driver_seat', chassisPivot, driverPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [-driverPos[0], driverPos[1], driverPos[2]], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.beltlineY - 0.10 * S, bedCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('thruster_fx_1', chassisPivot, [0.36 * S, L.groundClearance + 0.14 * S, -L.halfL - 0.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.36 * S, L.groundClearance + 0.14 * S, -L.halfL - 0.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_atv_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (L.hasCage) {
        addCollider({
            name: 'col_atv_rops_cage',
            type: 'box',
            parentNode: chassisPivot,
            center: [0, (L.beltlineY + L.roofY) * 0.5, (L.cockpitFrontZ + L.bedRearZ) * 0.5],
            halfExtents: [L.width * 0.42, (L.roofY - L.beltlineY) * 0.52, (L.cockpitFrontZ - L.bedRearZ) * 0.5],
            layer: 'vehicle'
        });
    }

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