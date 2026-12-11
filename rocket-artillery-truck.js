// Asset: rocket_artillery_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical 4x4/6x6/8x8 MLRS Rocket Artillery Truck with articulated cab doors, 360-deg slew & elevated 12-tube launcher pod, and coupled hydraulic lift pistons.

export const meta = {
    id: 'rocket_artillery_truck',
    name: 'Rocket Artillery Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'elevatable_launcher', 'turret_aim'],
    sceneTags: ['vehicle', 'truck', 'military', 'artillery', 'rocket_launcher', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_camo', 'urban_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        axleCount: { type: 'select', group: 'structure', default: '6x6', options: ['4x4', '6x6', '8x8'] },
        hasStabilizerJacks: { type: 'boolean', group: 'structure', default: true },
        launchElevation: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: '6x6 Olive MLRS', values: { colorway: 'olive_drab', accentColor: '', axleCount: '6x6', hasStabilizerJacks: true, launchElevation: 0.35, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: '4x4 Desert Recon', values: { colorway: 'desert_sand', accentColor: '', axleCount: '4x4', hasStabilizerJacks: false, launchElevation: 0.0, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: '8x8 Heavy Salvo', values: { colorway: 'olive_drab', accentColor: '', axleCount: '8x8', hasStabilizerJacks: true, launchElevation: 0.85, openAmount: 0.7, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Fire Mission', values: { colorway: 'urban_slate', accentColor: '#FF9E2C', axleCount: '6x6', hasStabilizerJacks: true, launchElevation: 0.65, openAmount: 0.0, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: '8x8 Arctic Mobile', values: { colorway: 'arctic_camo', accentColor: '#00E5FF', axleCount: '8x8', hasStabilizerJacks: false, launchElevation: 0.2, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_recon_apc', 'mobile_radar_command_truck', 'tactical_ammo_supply_truck', 'field_artillery_command_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildElevatedTurret, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_camo', 'urban_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const axleCount = pick(options.axleCount, ['4x4', '6x6', '8x8'], '6x6');
    const hasStabilizerJacks = options.hasStabilizerJacks !== undefined ? Boolean(options.hasStabilizerJacks) : true;
    const launchElevation = clamp(options.launchElevation, 0.0, 1.0, 0.35);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, axleCount, hasStabilizerJacks, launchElevation, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { body: '#566444', alt: '#445036', trim: '#282D28', rim: '#4E5840', caliper: '#D4A24C', warhead: '#8C7A4B', light: '#FF9E2C', stripe: '#E8B84B' },
        desert_sand: { body: '#C7AE82', alt: '#A89066', trim: '#38332C', rim: '#9C8660', caliper: '#C95B3B', warhead: '#6E5E44', light: '#FF9E2C', stripe: '#3A342B' },
        arctic_camo: { body: '#D4DDE6', alt: '#8E9EAD', trim: '#2A313A', rim: '#6F7D8C', caliper: '#2F6FD6', warhead: '#5B6875', light: '#00E5FF', stripe: '#2A313A' },
        urban_slate: { body: '#4A5462', alt: '#37404C', trim: '#20252C', rim: '#5E6876', caliper: '#FF9E2C', warhead: '#555E6A', light: '#00E5FF', stripe: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);

    const baseLen = axleCount === '8x8' ? 6.30 : (axleCount === '4x4' ? 4.90 : 5.60);
    const halfL = baseLen * 0.5 * S;
    const cabFrontZ = halfL - 0.14 * S;
    const doorFrontZ = cabFrontZ - 0.24 * S;
    const doorRearZ = doorFrontZ - 0.98 * S;
    const cabRearZ = doorRearZ - 0.30 * S;

    const L = strictLayout({
        S,
        length: baseLen * S,
        halfL,
        width: 2.16 * S,
        groundClearance: 0.36 * S,
        bedDeckY: 1.12 * S,
        doorBotY: 0.98 * S,
        beltlineY: 1.56 * S,
        roofY: 2.22 * S,
        rWheel: 0.45 * S,
        tireW: 0.34 * S,
        trackHalfW: 0.94 * S,
        cabFrontZ,
        doorFrontZ,
        doorRearZ,
        cabRearZ,
        seatZ: (doorFrontZ + doorRearZ) * 0.5 - 0.08 * S,
        turretZ: -halfL + 1.38 * S,
        podL: (axleCount === '4x4' ? 2.15 : 2.48) * S,
        podH: 0.72 * S,
        elevRad: launchElevation * 0.74
    });

    const axleDefs = axleCount === '8x8'
        ? [
            { tag: 'f', z: L.halfL - 0.92 * S, steer: true },
            { tag: 'f2', z: L.halfL - 2.04 * S, steer: true },
            { tag: 'm', z: -L.halfL + 1.98 * S, steer: false },
            { tag: 'r', z: -L.halfL + 0.88 * S, steer: false }
        ]
        : (axleCount === '4x4'
            ? [
                { tag: 'f', z: L.halfL - 0.92 * S, steer: true },
                { tag: 'r', z: -L.halfL + 0.96 * S, steer: false }
            ]
            : [
                { tag: 'f', z: L.halfL - 0.92 * S, steer: true },
                { tag: 'm', z: -L.halfL + 1.96 * S, steer: false },
                { tag: 'r', z: -L.halfL + 0.88 * S, steer: false }
            ]);

    const matBody = makeMat('mat_truck_body', 'primary_surface', { color: pal.body, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle' });
    const matAlt = makeMat('mat_truck_alt', 'primary_surface', { color: pal.alt, roughness: 0.62, metalness: 0.12, microKind: 'panel_lines', weathering: 'subtle' });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.08, microKind: 'metal' });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', { color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', { color: pal.rim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', { color: '#68707A', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.32, metalness: 0.20, aoAxis: 'radial_x' });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', { color: '#8E99A4', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matWarhead = makeMat('mat_rocket_warhead', 'cloth_accent', { color: pal.warhead, roughness: 0.44, metalness: 0.28 });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', { color: '#7BBCD6', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_truck_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalPodStencil = makeCanvasDecal('decal_pod_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(18, 22, w - 36, 12);
        ctx.fillRect(18, h - 34, w - 36, 12);
        ctx.font = '900 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MLRS-12', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 192, roughness: 0.58, metalness: 0.06 });

    const decalRoofId = makeCanvasDecal('decal_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(64, h * 0.72);
        ctx.lineTo(w * 0.5, h * 0.22);
        ctx.lineTo(w - 64, h * 0.72);
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.font = '900 66px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A-04', w * 0.5, h * 0.76, w - 120);
    }, { width: 512, height: 256, roughness: 0.60, metalness: 0.04 });

    const decalBlastWarn = makeCanvasDecal('decal_blast_warn', (ctx, w, h) => {
        ctx.fillStyle = '#E8B84B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 22, 0);
            ctx.lineTo(i - 18, h);
            ctx.lineTo(i - 40, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(68, 30, w - 136, h - 60);
        ctx.fillStyle = '#E8B84B';
        ctx.font = '900 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DANGER BACKBLAST', w * 0.5, h * 0.52, w - 160);
    }, { width: 512, height: 160, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_alt) matByName.mat_truck_alt.color.set(p.alt);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.trim);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_rocket_warhead) matByName.mat_rocket_warhead.color.set(p.warhead);
        if (matByName.mat_truck_light) {
            matByName.mat_truck_light.color.set(lx);
            setDayEmissive(matByName.mat_truck_light, lx, 0.28);
            setNightEmissive(matByName.mat_truck_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.bedDeckY,
        hoodSlopeDrop: 0.04 * S,
        trunkSlopeDrop: 0.02 * S,
        hoodLength: 0.36 * S,
        trunkLength: 0.28 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axleDefs.map(a => ({ z: a.z, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }))
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matAlt)));
    chassisGeo.dispose();

    const cabWaistH = L.beltlineY - L.bedDeckY + 0.04 * S;
    const cabWaistMidY = L.bedDeckY + cabWaistH * 0.5 - 0.02 * S;
    const cabFrontBlock = makeMesh('cab_front_armor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, cabWaistH, L.cabFrontZ - L.doorFrontZ + 0.08 * S, 0.03 * S, 2, 2.5)), matBody);
    cabFrontBlock.position.set(0, cabWaistMidY, (L.cabFrontZ + L.doorFrontZ) * 0.5);
    const cabRearBlock = makeMesh('cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, cabWaistH, L.doorRearZ - L.cabRearZ + 0.04 * S, 0.028 * S, 2, 2.5)), matBody);
    cabRearBlock.position.set(0, cabWaistMidY, (L.doorRearZ + L.cabRearZ) * 0.5);
    const cabFloorDeck = makeMesh('cab_floor_deck', makeRoundedBox(L.width * 0.82, 0.08 * S, L.cabFrontZ - L.cabRearZ - 0.08 * S, 0.015 * S, 1, 2.5), matTrim);
    cabFloorDeck.position.set(0, L.bedDeckY - 0.06 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);
    chassisPivot.add(cabFrontBlock, cabRearBlock, cabFloorDeck);

    const frontBumper = makeMesh('front_armor_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.24 * S, 0.26 * S, 0.024 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.20 * S, L.halfL + 0.04 * S);
    const bullBar = makeMesh('front_brush_guard', makeRecessedPanel(L.width * 0.62, 0.36 * S, 0.09 * S, 0.038 * S, 0.048 * S, 0.01 * S), matTrim);
    bullBar.position.set(0, L.bedDeckY + 0.04 * S, L.halfL - 0.02 * S);
    const frontGrille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.56, 0.30 * S, 0.08 * S, 0.026 * S, 0.042 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.bedDeckY + 0.04 * S, L.cabFrontZ + 0.02 * S);
    const rearBumper = makeMesh('rear_blast_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.20 * S, 0.022 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.22 * S, -L.halfL - 0.02 * S);
    chassisPivot.add(frontBumper, bullBar, frontGrille, rearBumper);

    mountSurfaceDecal('decal_rear_blast_warn', rearBumper, decalBlastWarn, [L.width * 0.76, 0.16 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const towHook = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.10 * S, 0.14 * S, 0.018 * S, 1, 2.4), matSteel);
        towHook.position.set(sgn * 0.58 * S, L.groundClearance + 0.18 * S, L.halfL + 0.16 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.74 * S, L.bedDeckY - 0.04 * S, L.halfL - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.095 * S, 0.026 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.74 * S, L.bedDeckY - 0.04 * S, L.halfL + 0.018 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.12 * S, 0.07 * S, 0.018 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.76 * S, L.bedDeckY - 0.18 * S, -L.halfL + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.19 * S, 0.068 * S, 0.024 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.76 * S, L.bedDeckY - 0.18 * S, -L.halfL - 0.016 * S);
        chassisPivot.add(towHook, hlBezel, hlLens, tlBezel, tlLens);
    }

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.41,
        frontBotZ: L.cabFrontZ - 0.02 * S,
        frontTopZ: L.doorFrontZ - 0.10 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.08 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    mountSurfaceDecal('decal_cab_roof_id', gh.roofMesh, decalRoofId, [0.74 * S, 0.38 * S], { face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.12 * S] });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.bedDeckY - 0.24 * S, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: L.seatZ, hudColor: lightHex
    }, { trim: matTrim });

    const roofBlastShield = makeMesh('cab_blast_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.10 * S, 0.38 * S, 0.02 * S, 2, 2.5)), matAlt);
    roofBlastShield.position.set(0, L.roofY + 0.04 * S, L.cabRearZ + 0.22 * S);
    const roofHatchRing = makeMesh('cab_roof_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.07 * S, 0.54 * S, 0.02 * S, 2, 2.5)), matAlt);
    roofHatchRing.position.set(0.28 * S, L.roofY + 0.03 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.22 * S, 0.05 * S, 0.22 * S, 0.015 * S, 1, 2.5), matTrim);
    beaconBase.position.set(-0.36 * S, L.roofY + 0.03 * S, L.doorFrontZ - 0.24 * S);
    const beaconDome = makeMesh('roof_beacon_lens', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.072 * S, 0.075 * S], [0.042 * S, 0.115 * S], [0, 0.12 * S]], 10), matLight, false);
    beaconDome.position.set(-0.36 * S, L.roofY + 0.05 * S, L.doorFrontZ - 0.24 * S);
    const antennaBase = makeMesh('radio_antenna_base', makeRoundedBox(0.10 * S, 0.12 * S, 0.10 * S, 0.014 * S, 1, 2.4), matTrim);
    antennaBase.position.set(-L.width * 0.36, L.roofY + 0.05 * S, L.cabRearZ + 0.14 * S);
    const antennaWhip = makeMesh('radio_antenna_whip', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.010 * S, 0.65 * S], [0.005 * S, 1.05 * S], [0, 1.06 * S]], 6), matSteel);
    antennaWhip.position.set(-L.width * 0.36, L.roofY + 0.10 * S, L.cabRearZ + 0.14 * S);
    chassisPivot.add(roofBlastShield, roofHatchRing, beaconBase, beaconDome, antennaBase, antennaWhip);

    const bedLen = L.cabRearZ - (-L.halfL) - 0.12 * S;
    const bedCenterZ = (-L.halfL + L.cabRearZ) * 0.5 - 0.04 * S;
    const rearFlatbed = makeMesh('rear_artillery_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.12 * S, bedLen, 0.02 * S, 2, 2.5)), matTrim);
    rearFlatbed.position.set(0, L.bedDeckY + 0.05 * S, bedCenterZ);
    const cabBackGuard = makeMesh('cab_back_blast_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.96 * S, 0.10 * S, 0.02 * S, 2, 2.5)), matAlt);
    cabBackGuard.position.set(0, L.bedDeckY + 0.54 * S, L.cabRearZ - 0.08 * S);
    chassisPivot.add(rearFlatbed, cabBackGuard);

    const fuelTank = makeMesh('side_fuel_tank_l', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.42 * S, 0.92 * S, 0.05 * S, 2, 2.5)), matAlt);
    fuelTank.position.set(L.width * 0.46, L.groundClearance + 0.36 * S, L.cabRearZ - 0.42 * S);
    const toolLocker = makeMesh('side_equip_locker_r', makeRecessedPanel(0.28 * S, 0.42 * S, 0.88 * S, 0.03 * S, 0.035 * S, 0.01 * S, { upAxis: '-x' }), matAlt);
    toolLocker.position.set(-L.width * 0.46, L.groundClearance + 0.36 * S, L.cabRearZ - 0.42 * S);
    const exhaustStack = makeMesh('vertical_exhaust_stack', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 1.32 * S], [0.058 * S, 1.44 * S], [0, 1.44 * S]], 10), matSteel);
    exhaustStack.position.set(-L.width * 0.46, L.bedDeckY - 0.06 * S, L.cabRearZ - 0.08 * S);
    const exhaustGuard = makeMesh('exhaust_heat_shield', makeRoundedBox(0.18 * S, 0.86 * S, 0.18 * S, 0.02 * S, 1, 2.4), matTrim);
    exhaustGuard.position.set(-L.width * 0.46, L.bedDeckY + 0.46 * S, L.cabRearZ - 0.08 * S);
    chassisPivot.add(fuelTank, toolLocker, exhaustStack, exhaustGuard);

    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.bedDeckY + 0.10 * S,
        turretZ: L.turretZ,
        cockpitRoofY: L.roofY,
        driverSeatZ: L.seatZ,
        trunnionHeight: 0.46 * S,
        cradleHalfW: 0.64 * S,
        barrelOffsetZ: 0.08 * S,
        recoilStroke: 0.12 * S
    }, { frame: matTrim, trim: matSteel, armor: matAlt });

    const elevOffset = makeOffsetGroup(turret.recoilPivot, 'launcher_elev_offset', { rot: [-L.elevRad, 0, 0] });

    const podW = turret.cradleInnerHalfW * 1.84;
    const podHousing = markNamedPart(makeMesh('rocket_pod_housing', bakeConvexEdgeHighlight(makeRoundedBox(podW, L.podH, L.podL, 0.035 * S, 2, 2.5)), matBody));
    podHousing.position.set(0, 0.10 * S, 0.08 * S);
    elevOffset.add(podHousing);

    mountSurfaceDecal('decal_pod_stencil_l', podHousing, decalPodStencil, [L.podL * 0.62, L.podH * 0.48], { face: '+x', surfaceOffset: 0.0045 });
    mountSurfaceDecal('decal_pod_stencil_r', podHousing, decalPodStencil, [L.podL * 0.62, L.podH * 0.48], { face: '-x', surfaceOffset: 0.0045 });

    const podFrontZ = 0.08 * S + L.podL * 0.5;
    const podRearZ = 0.08 * S - L.podL * 0.5;
    const frontBay = makeMesh('pod_front_recess', makeRecessedPanel(podW * 0.90, L.podH * 0.84, 0.08 * S, 0.032 * S, 0.048 * S, 0.01 * S), matTrim);
    frontBay.position.set(0, 0.10 * S, podFrontZ - 0.01 * S);
    const rearBay = makeMesh('pod_rear_blast_bay', makeRecessedPanel(podW * 0.90, L.podH * 0.84, 0.08 * S, 0.032 * S, 0.048 * S, 0.01 * S), matTrim);
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, 0.10 * S, podRearZ + 0.01 * S);
    elevOffset.add(frontBay, rearBay);

    for (const zFrac of [-0.34, 0.0, 0.34]) {
        const rib = makeMesh(`pod_armor_rib_${Math.round((zFrac + 0.5) * 10)}`, bakeConvexEdgeHighlight(makeRoundedBox(podW + 0.05 * S, L.podH + 0.05 * S, 0.10 * S, 0.016 * S, 1, 2.5)), matAlt);
        rib.position.set(0, 0.10 * S, 0.08 * S + zFrac * L.podL);
        elevOffset.add(rib);
    }

    const rTube = 0.082 * S;
    const tubeGeo = makeLatheProfile([[0, 0], [rTube * 0.82, 0], [rTube * 0.82, 0.06 * S], [rTube, 0.06 * S], [rTube, 0.14 * S], [rTube * 0.84, 0.14 * S], [0, 0.12 * S]], 8);
    tubeGeo.rotateX(Math.PI * 0.5);
    const noseGeo = makeLatheProfile([[0, 0], [rTube * 0.72, 0], [rTube * 0.64, 0.07 * S], [rTube * 0.30, 0.14 * S], [0, 0.17 * S]], 8);
    noseGeo.rotateX(Math.PI * 0.5);
    const nozzleGeo = makeLatheProfile([[0, 0], [rTube * 0.72, 0], [rTube * 0.88, 0.10 * S], [rTube * 0.76, 0.10 * S], [0, 0.06 * S]], 8);
    nozzleGeo.rotateX(-Math.PI * 0.5);

    const colOffsets = [-0.33 * S, -0.11 * S, 0.11 * S, 0.33 * S];
    const rowOffsets = [-0.18 * S, 0.0, 0.18 * S];
    for (let ri = 0; ri < rowOffsets.length; ri++) {
        for (let ci = 0; ci < colOffsets.length; ci++) {
            const idx = ri * 4 + ci + 1;
            const tx = colOffsets[ci];
            const ty = 0.10 * S + rowOffsets[ri];
            const tube = makeMesh(`rocket_tube_${idx}`, tubeGeo, matSteel);
            tube.position.set(tx, ty, podFrontZ - 0.02 * S);
            const warhead = makeMesh(`rocket_warhead_${idx}`, noseGeo, matWarhead);
            warhead.position.set(tx, ty, podFrontZ + 0.02 * S);
            const nozzle = makeMesh(`rocket_nozzle_${idx}`, nozzleGeo, matTrim);
            nozzle.position.set(tx, ty, podRearZ + 0.02 * S);
            elevOffset.add(tube, warhead, nozzle);
        }
    }
    tubeGeo.dispose();
    noseGeo.dispose();
    nozzleGeo.dispose();

    const opticPod = makeMesh('pod_targeting_sensor', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, 0.34 * S, 0.024 * S, 2, 2.5)), matAlt);
    opticPod.position.set(podW * 0.5 + 0.09 * S, 0.24 * S, podFrontZ - 0.42 * S);
    const opticLens = makeMesh('pod_targeting_lens', makeRoundedBox(0.11 * S, 0.11 * S, 0.04 * S, 0.012 * S, 1, 2.6), matLight, false);
    opticLens.position.set(podW * 0.5 + 0.09 * S, 0.24 * S, podFrontZ - 0.25 * S);
    const reloadRail = makeMesh('pod_reload_winch_rail', makeRoundedBox(0.12 * S, 0.12 * S, L.podL * 0.72, 0.018 * S, 1, 2.5), matSteel);
    reloadRail.position.set(-podW * 0.5 - 0.05 * S, 0.24 * S, 0.08 * S);
    elevOffset.add(opticPod, opticLens, reloadRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `launcher_lift_piston_${tag}`,
            turret.turretYaw, [sgn * 0.44 * S, 0.12 * S, 0.54 * S],
            elevOffset, [sgn * 0.44 * S, -L.podH * 0.5 + 0.10 * S, 0.68 * S],
            [0.052 * S, 0.032 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.5 }
        );
    }

    if (hasStabilizerJacks) {
        const deployDrop = launchElevation > 0.25 ? 0.26 * S : 0.04 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const outHousing = makeMesh(`stabilizer_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.38 * S, 0.22 * S, 0.02 * S, 1, 2.5)), matAlt);
            outHousing.position.set(sgn * (L.width * 0.5 + 0.08 * S), L.groundClearance + 0.36 * S, -L.halfL + 0.24 * S);
            const outRam = makeMesh(`stabilizer_ram_${tag}`, makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.42 * S], [0, 0.42 * S]], 8), matChrome);
            outRam.position.set(sgn * (L.width * 0.5 + 0.08 * S), L.groundClearance + 0.06 * S - deployDrop, -L.halfL + 0.24 * S);
            const outPad = makeMesh(`stabilizer_pad_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.07 * S, 0.32 * S, 0.015 * S, 1, 2.5)), matTrim);
            outPad.position.set(sgn * (L.width * 0.5 + 0.08 * S), Math.max(0.05 * S, L.groundClearance + 0.04 * S - deployDrop), -L.halfL + 0.24 * S);
            chassisPivot.add(outHousing, outRam, outPad);
        }
        const radarMast = makeMesh('tactical_radar_mast', makeRoundedBox(0.10 * S, 0.56 * S, 0.10 * S, 0.015 * S, 1, 2.5), matTrim);
        radarMast.position.set(L.width * 0.34, L.bedDeckY + 1.18 * S, L.cabRearZ - 0.08 * S);
        const radarDish = makeMesh('tactical_radar_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.26 * S, 0.08 * S, 0.02 * S, 2, 2.5)), matAlt);
        radarDish.position.set(L.width * 0.34, L.bedDeckY + 1.52 * S, L.cabRearZ - 0.08 * S);
        chassisPivot.add(radarMast, radarDish);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 12, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const axle of axleDefs) {
        makeStrutBetween(`axle_shaft_${axle.tag}`, [-L.trackHalfW, L.rWheel, axle.z], [L.trackHalfW, L.rWheel, axle.z], 0.056 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axle.tag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, axle.z);
            chassisPivot.add(flare);

            const host = axle.steer
                ? mountPivotAtLocal(`steer_${axle.tag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, axle.z], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axle.tag}${side}_pivot`, host, axle.steer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, axle.z], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axle.tag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.bedDeckY + 0.14 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', elevOffset, [0, 0.10 * S, podFrontZ + 0.16 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', chassisPivot, [0.28 * S, L.roofY + 0.08 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(podHousing, { name: 'col_rocket_pod', type: 'box', parentNode: elevOffset, layer: 'vehicle' });

    const wheelbase = axleDefs[0].z - axleDefs[axleDefs.length - 1].z;
    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number(wheelbase.toFixed(4)) }
    });
}