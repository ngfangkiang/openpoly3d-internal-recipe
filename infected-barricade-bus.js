// Asset: infected_barricade_bus | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Fortified post-apocalyptic quarantine bus with armored window slats, ram plow,
// creeping infected bio-tendrils, roof barricade parapet, and optional siege turret.

export const meta = {
    id: 'infected_barricade_bus',
    name: 'Infected Barricade Bus',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'fortified_cover', 'roof_turret'],
    sceneTags: ['vehicle', 'bus', 'barricade', 'infected', 'post_apocalyptic', 'quarantine', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'quarantine_amber', options: ['quarantine_amber', 'biohazard_olive', 'metro_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.8, min: 5.2, max: 6.6, step: 0.2 },
        barricadeTier: { type: 'select', group: 'structure', default: 'fortified', options: ['standard', 'fortified', 'siege'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fortified Quarantine Bus', values: { colorway: 'quarantine_amber', accentColor: '', chassisLength: 5.8, barricadeTier: 'fortified', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Metro Runner', values: { colorway: 'metro_rust', accentColor: '', chassisLength: 5.2, barricadeTier: 'standard', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Siege Juggernaut', values: { colorway: 'biohazard_olive', accentColor: '', chassisLength: 6.6, barricadeTier: 'siege', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Outbreak Siege', values: { colorway: 'quarantine_amber', accentColor: '#76FF03', chassisLength: 5.8, barricadeTier: 'siege', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Olive Recon Open', values: { colorway: 'biohazard_olive', accentColor: '#FF9E2C', chassisLength: 6.2, barricadeTier: 'standard', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['quarantine_road_checkpoint', 'hazmat_survivor_medic', 'barricade_watchtower', 'infected_riot_van'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildElevatedTurret,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['quarantine_amber', 'biohazard_olive', 'metro_rust'], 'quarantine_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.2, 6.6, 5.8);
    const barricadeTier = pick(options.barricadeTier, ['standard', 'fortified', 'siege'], 'fortified');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, barricadeTier, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        quarantine_amber: { body: '#D99B26', armor: '#4A525D', trim: '#23272F', rim: '#8E98A4', tissue: '#4E3B4A', spore: '#76FF03', beacon: '#FF9E2C', stripe: '#1E2228' },
        biohazard_olive: { body: '#58664B', armor: '#3D444E', trim: '#1F2329', rim: '#7E8894', tissue: '#5A3A44', spore: '#B2FF59', beacon: '#FF7043', stripe: '#D4A24C' },
        metro_rust: { body: '#4A667E', armor: '#5E4B42', trim: '#252930', rim: '#9AA3AD', tissue: '#533B52', spore: '#00E5FF', beacon: '#FF9E2C', stripe: '#C94B3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.quarantine_amber;
    const sporeHex = resolveHex(accentColor, pal.spore);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const hasFortified = barricadeTier === 'fortified' || barricadeTier === 'siege';
    const isSiege = barricadeTier === 'siege';

    const rWheelVal = 0.46 * S;
    const frontAxleZVal = chassisLength * 0.34 * S;
    const rearAxleZVal = -chassisLength * 0.29 * S;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.18 * S;
    const doorRearZVal = doorFrontZVal - 0.88 * S;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 2.24 * S,
        groundClearance: 0.34 * S,
        beltlineY: 1.18 * S,
        roofY: 2.30 * S,
        rWheel: rWheelVal,
        tireW: 0.32 * S,
        frontAxleZ: frontAxleZVal,
        rearAxleZ: rearAxleZVal,
        trackHalfW: 0.98 * S,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        doorBotY: 0.48 * S,
        hoodLen: chassisLength * 0.5 * S - doorFrontZVal,
        cabinRearBotZ: -chassisLength * 0.47 * S,
        cabinRearTopZ: -chassisLength * 0.44 * S,
        roofRackY: 2.36 * S,
        hasFortified,
        isSiege
    });

    const matBody = makeMat('mat_bus_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.12, weathering: 'worn', microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_bus_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: 'worn', microKind: 'metal'
    });
    const matTrim = makeMat('mat_bus_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matTire = makeMat('mat_bus_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bus_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bus_rotor', 'metal_hardware', {
        color: '#69717C', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_bus_caliper', 'primary_surface', {
        color: '#B83A3A', roughness: 0.30, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_bus_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSandbag = makeMat('mat_bus_sandbag', 'wood_natural', {
        color: '#8C7A5B', roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFuel = makeMat('mat_bus_fuel', 'cloth_accent', {
        color: '#A93832', roughness: 0.42, metalness: 0.18, weathering: 'worn'
    });
    const matGlass = makeMat('mat_bus_glass', 'glass_clear', {
        color: '#7CB0BE', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matTissue = makeMat('mat_infected_tissue', 'organic_skin', {
        color: pal.tissue, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matSpore = makeMat('mat_infected_spore', 'emissive_core', {
        color: sporeHex, roughness: 0.20, metalness: 0.05,
        emissive: sporeHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: sporeHex, dayEmissiveIntensity: 0.35, nightEmissive: sporeHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHeadlight = makeMat('mat_bus_headlight', 'emissive_core', {
        color: '#FFE6A8', roughness: 0.12, metalness: 0.05,
        emissive: '#FFE6A8', emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: '#FFE6A8', dayEmissiveIntensity: 0.30, nightEmissive: '#FFE6A8', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_bus_taillight', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_bus_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.60 : 0.38,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.38, nightEmissive: beaconHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const decalSideLivery = makeCanvasDecal('decal_bus_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(0, h * 0.18, w, h * 0.64);
        ctx.fillStyle = '#E0A422';
        for (let i = -2; i < 14; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 44, h * 0.82);
            ctx.lineTo(i * 44 + 22, h * 0.82);
            ctx.lineTo(i * 44 + 42, h * 0.66);
            ctx.lineTo(i * 44 + 20, h * 0.66);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2ECE1';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('QUARANTINE UNIT-09', w * 0.5, h * 0.43, w * 0.88);
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.04 });

    const decalRearBio = makeCanvasDecal('decal_bus_biohazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D99B26';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#1B1E24';
        ctx.lineWidth = 18;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        const cx = w * 0.5;
        const cy = h * 0.44;
        ctx.strokeStyle = '#1B1E24';
        ctx.lineWidth = 18;
        for (let i = 0; i < 3; i++) {
            const a = -Math.PI * 0.5 + i * (Math.PI * 2 / 3);
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * 58, cy + Math.sin(a) * 58, 52, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = '#D99B26';
        ctx.beginPath();
        ctx.arc(cx, cy, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1B1E24';
        ctx.lineWidth = 12;
        ctx.stroke();
        ctx.fillStyle = '#1B1E24';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('INFECTED ZONE', cx, h * 0.82, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.55, metalness: 0.04 });

    const decalRoofId = makeCanvasDecal('decal_bus_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2ECE1';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#F2ECE1';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Q-09', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.quarantine_amber;
        const sx = rHex(applied.accentColor, p.spore);
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bus_body) matByName.mat_bus_body.color.set(p.body);
        if (matByName.mat_bus_armor) matByName.mat_bus_armor.color.set(p.armor);
        if (matByName.mat_bus_trim) matByName.mat_bus_trim.color.set(p.trim);
        if (matByName.mat_bus_rim) matByName.mat_bus_rim.color.set(p.rim);
        if (matByName.mat_infected_tissue) matByName.mat_infected_tissue.color.set(p.tissue);
        if (matByName.mat_infected_spore) {
            matByName.mat_infected_spore.color.set(sx);
            setDayEmissive(matByName.mat_infected_spore, sx, 0.35);
            setNightEmissive(matByName.mat_infected_spore, sx, 1.55);
        }
        if (matByName.mat_bus_beacon) {
            matByName.mat_bus_beacon.color.set(bx);
            setDayEmissive(matByName.mat_bus_beacon, bx, 0.38);
            setNightEmissive(matByName.mat_bus_beacon, bx, 1.60);
        }
    });

    // ---- Single-Root Kinematic Hierarchy ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // ---- Primary Lower Chassis (Arch-Cutout) ----
    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.10 * S,
        trunkSlopeDrop: 0.03 * S,
        hoodLength: Math.max(0.65 * S, L.hoodLen * 0.72),
        trunkLength: 0.32 * S,
        bevel: 0.045 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('bus_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    // ---- Greenhouse, Openable Doors, Mirrors & Interior ----
    const gh = buildVehicleGreenhouse('bus_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.465,
        roofHalfW: L.width * 0.425,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: L.cabinRearBotZ,
        rearTopZ: L.cabinRearTopZ,
        roofThick: 0.09 * S,
        pillarRadius: 0.044 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: sporeHex,
        partitionCage: true, roofY: L.roofY, partitionZ: gh.bBotZ,
        cabinHalfW: gh.cabinHalfW, roofHalfW: gh.roofHalfW, partitionBars: 6
    }, { trim: matTrim, hardware: matArmor });

    // Passenger bench seats inside rear bay
    const seatBenchGeo = makeRoundedBox(0.62 * S, 0.42 * S, 0.46 * S, 0.04 * S, 2, 2.4);
    const seatBackGeo = makeRoundedBox(0.60 * S, 0.52 * S, 0.12 * S, 0.03 * S, 2, 2.4);
    const benchZList = [L.doorRearZ - 0.65 * S, L.doorRearZ - 1.55 * S, L.doorRearZ - 2.45 * S];
    let seatIdx = 1;
    for (const bz of benchZList) {
        if (bz < L.cabinRearBotZ + 0.48 * S) continue;
        for (const sgn of [1, -1]) {
            const seatBase = makeMesh(`passenger_bench_${seatIdx}`, seatBenchGeo, matTrim);
            seatBase.position.set(sgn * 0.58 * S, L.groundClearance + 0.24 * S, bz);
            const seatBack = makeMesh(`passenger_back_${seatIdx}`, seatBackGeo, matTrim);
            seatBack.position.set(sgn * 0.58 * S, L.groundClearance + 0.64 * S, bz - 0.18 * S);
            chassisPivot.add(seatBase, seatBack);
            addSocket(`passenger_seat_${seatIdx}`, chassisPivot, [sgn * 0.58 * S, L.groundClearance + 0.46 * S, bz + 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
            seatIdx++;
        }
    }
    seatBenchGeo.dispose();
    seatBackGeo.dispose();

    // ---- Front Armored Nose, Radiator Grille, Headlights & Ram Bumper/Plow ----
    const noseZ = L.length * 0.5;
    const radGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.58, 0.48 * S, 0.10 * S, 0.035 * S, 0.055 * S, 0.012 * S), matArmor);
    radGrille.position.set(0, L.groundClearance + 0.42 * S, noseZ - 0.01 * S);
    chassisPivot.add(radGrille);

    const slatBarGeo = makeRoundedBox(L.width * 0.52, 0.038 * S, 0.042 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`grille_slat_${i}`, slatBarGeo, matTrim);
        slat.position.set(0, L.groundClearance + (0.28 + i * 0.095) * S, noseZ + 0.03 * S);
        chassisPivot.add(slat);
    }
    slatBarGeo.dispose();

    const hoodIntake = makeMesh('hood_armored_intake', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.12 * S, 0.62 * S, 0.025 * S, 2, 2.4, 0.88)), matArmor);
    hoodIntake.position.set(0, L.beltlineY - 0.03 * S, L.frontAxleZ - 0.14 * S);
    chassisPivot.add(hoodIntake);

    // Armored headlights with protective steel cages
    const hlRingGeo = makeLatheProfile([[0.09 * S, 0], [0.125 * S, 0], [0.125 * S, 0.08 * S], [0.095 * S, 0.08 * S]], 12);
    hlRingGeo.rotateX(Math.PI * 0.5);
    const hlLensGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.088 * S, 0.03 * S], [0, 0.042 * S]], 12);
    hlLensGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * (L.width * 0.37);
        const hy = L.groundClearance + 0.50 * S;
        const housing = makeMesh(`headlight_housing_${tag}`, hlRingGeo, matArmor);
        housing.position.set(hx, hy, noseZ - 0.02 * S);
        const lens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matHeadlight, false);
        lens.position.set(hx, hy, noseZ + 0.035 * S);
        chassisPivot.add(housing, lens);
    }
    hlRingGeo.dispose();
    hlLensGeo.dispose();

    // Heavy front steel bumper (all tiers)
    const frontBumper = makeMesh('front_steel_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.06, 0.24 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matArmor);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, noseZ + 0.08 * S);
    chassisPivot.add(frontBumper);

    // V-Wedge Zombie Ram Plow (fortified & siege tiers)
    if (L.hasFortified) {
        const plowPts = [
            [0, -0.34 * S], [0.46 * S, -0.34 * S], [0.58 * S, -0.10 * S],
            [0.34 * S, 0.34 * S], [0.04 * S, 0.34 * S], [0, 0.12 * S]
        ];
        const plowWingGeo = makeBeveledExtrude(plowPts, L.width * 0.56, 0.022 * S, { axis: 'x', bevelSegments: 2 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = makeMesh(`ram_plow_wing_${tag}`, plowWingGeo, matArmor);
            wing.position.set(sgn * (L.width * 0.26), L.groundClearance + 0.18 * S, noseZ + 0.26 * S);
            wing.rotation.y = sgn * -0.34;
            chassisPivot.add(wing);
            makeStrutBetween(`plow_brace_${tag}`, [sgn * 0.52 * S, L.groundClearance + 0.20 * S, noseZ - 0.08 * S], [sgn * 0.62 * S, L.groundClearance + 0.22 * S, noseZ + 0.32 * S], 0.042 * S, matTrim, { parent: chassisPivot });
        }
        plowWingGeo.dispose();

        const plowSpine = makeMesh('ram_plow_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.72 * S, 0.44 * S, 0.02 * S, 2, 2.4)), matArmor);
        plowSpine.position.set(0, L.groundClearance + 0.20 * S, noseZ + 0.44 * S);
        plowSpine.rotation.x = -0.22;
        chassisPivot.add(plowSpine);

        if (L.isSiege) {
            const spikeGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.018 * S, 0.24 * S], [0, 0.28 * S]], 6);
            spikeGeo.rotateX(Math.PI * 0.5);
            for (let i = -3; i <= 3; i++) {
                const sx = i * 0.30 * S;
                const sz = noseZ + (0.64 - Math.abs(i) * 0.085) * S;
                const spike = makeMesh(`plow_spike_${i + 3}`, spikeGeo, matChrome);
                spike.position.set(sx, L.groundClearance + 0.02 * S, sz);
                chassisPivot.add(spike);
            }
            spikeGeo.dispose();
        }
    }

    // ---- Armored Side Window Slats, Side Armor Skirts & Livery Decals ----
    const sideWinFrontZ = L.doorRearZ - 0.10 * S;
    const sideWinRearZ = L.cabinRearBotZ + 0.16 * S;
    const sideWinLen = Math.max(0.8 * S, sideWinFrontZ - sideWinRearZ);
    const sideWinMidZ = (sideWinFrontZ + sideWinRearZ) * 0.5;
    const slatGeo = makeRoundedBox(0.036 * S, 0.068 * S, sideWinLen, 0.008 * S, 1, 2.4);
    const postGeo = makeRoundedBox(0.044 * S, 0.94 * S, 0.055 * S, 0.008 * S, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slatX = sgn * (L.width * 0.478);
        for (let r = 0; r < 3; r++) {
            const slat = makeMesh(`window_bar_${tag}_${r}`, slatGeo, matArmor);
            slat.position.set(slatX, L.beltlineY + (0.24 + r * 0.28) * S, sideWinMidZ);
            chassisPivot.add(slat);
        }
        for (let p = 0; p < 3; p++) {
            const pz = sideWinRearZ + (p + 0.5) * (sideWinLen / 3);
            const post = makeMesh(`window_brace_${tag}_${p}`, postGeo, matTrim);
            post.position.set(sgn * (L.width * 0.468), L.beltlineY + 0.50 * S, pz);
            chassisPivot.add(post);
        }

        // Reinforced lower side armor skirt (between front door & rear wheel well)
        const skirtFrontZ = L.doorRearZ - 0.08 * S;
        const skirtRearZ = L.rearAxleZ + L.rWheel + 0.14 * S;
        const skirtLen = Math.max(0.55 * S, skirtFrontZ - skirtRearZ);
        const skirtMidZ = (skirtFrontZ + skirtRearZ) * 0.5;
        const skirtPlate = makeMesh(`side_armor_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.62 * S, skirtLen, 0.014 * S, 2, 2.5)), L.hasFortified ? matArmor : matBody);
        skirtPlate.position.set(sgn * (L.width * 0.5 + 0.018 * S), L.groundClearance + 0.44 * S, skirtMidZ);
        chassisPivot.add(skirtPlate);

        mountSurfaceDecal(`decal_livery_${tag}`, skirtPlate, decalSideLivery, [skirtLen * 0.88, 0.28 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, conformToSurface: 'auto'
        });
    }
    slatGeo.dispose();
    postGeo.dispose();

    // Windshield armored visor brow + 3 protective bars
    const visorBrow = makeMesh('windshield_armor_brow', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.14 * S, 0.26 * S, 0.018 * S, 2, 2.4)), matArmor);
    visorBrow.position.set(0, L.roofY - 0.06 * S, L.doorFrontZ - 0.14 * S);
    visorBrow.rotation.x = 0.28;
    chassisPivot.add(visorBrow);

    // ---- Rear Bulkhead, Armored Emergency Door, Taillights & Exhaust Stacks ----
    const rearZ = -L.length * 0.5;
    const rearBumper = makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.20 * S, 0.24 * S, 0.022 * S, 2, 2.5)), matArmor);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, rearZ - 0.06 * S);
    chassisPivot.add(rearBumper);

    const rearDoorPanel = makeMesh('rear_emergency_hatch', makeRecessedPanel(0.96 * S, 1.38 * S, 0.09 * S, 0.06 * S, 0.04 * S, 0.012 * S), matArmor);
    rearDoorPanel.rotation.y = Math.PI;
    rearDoorPanel.position.set(0, L.groundClearance + 1.06 * S, rearZ + 0.01 * S);
    chassisPivot.add(rearDoorPanel);

    mountSurfaceDecal('decal_rear_biohazard', rearDoorPanel, decalRearBio, [0.76 * S, 0.76 * S], {
        face: '+z', surfaceOffset: 0.006, conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.07 * S, 0.022 * S, 0.03 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * (L.width * 0.36), L.groundClearance + 0.62 * S, rearZ + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.09 * S, 0.028 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * (L.width * 0.36), L.groundClearance + 0.62 * S, rearZ - 0.02 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    // Twin vertical rear exhaust stacks
    const stackGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 1.55 * S], [0.064 * S, 1.62 * S], [0.042 * S, 1.62 * S], [0, 1.54 * S]], 10);
    for (const sgn of [-1, 1]) {
        const stack = makeMesh(`exhaust_stack_${sgn > 0 ? 'l' : 'r'}`, stackGeo, matChrome);
        stack.position.set(sgn * (L.width * 0.44), L.groundClearance + 0.72 * S, rearZ - 0.04 * S);
        chassisPivot.add(stack);
    }
    stackGeo.dispose();

    // ---- Asymmetric Hero Accents (Left Side Ladder & Fuel Can, Right Side Spare Tire & Antenna) ----
    const ladderX = L.width * 0.5 + 0.04 * S;
    const ladderZ1 = L.cabinRearBotZ + 0.48 * S;
    const ladderZ2 = L.cabinRearBotZ + 0.14 * S;
    makeStrutBetween('roof_ladder_rail_f', [ladderX, L.groundClearance + 0.26 * S, ladderZ1], [ladderX - 0.06 * S, L.roofY + 0.10 * S, ladderZ1], 0.022 * S, matArmor, { parent: chassisPivot });
    makeStrutBetween('roof_ladder_rail_r', [ladderX, L.groundClearance + 0.26 * S, ladderZ2], [ladderX - 0.06 * S, L.roofY + 0.10 * S, ladderZ2], 0.022 * S, matArmor, { parent: chassisPivot });
    for (let i = 0; i < 6; i++) {
        const t = i / 5;
        const ry = L.groundClearance + (0.40 + t * (L.roofY - L.groundClearance - 0.44)) * S;
        const rx = ladderX - t * 0.05 * S;
        makeStrutBetween(`roof_ladder_rung_${i}`, [rx, ry, ladderZ1], [rx, ry, ladderZ2], 0.016 * S, matChrome, { parent: chassisPivot });
    }

    // Left-rear strapped red fuel jerrycan
    const fuelCan = makeMesh('side_fuel_jerrycan', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.44 * S, 0.34 * S, 0.025 * S, 2, 2.4)), matFuel);
    fuelCan.position.set(L.width * 0.5 + 0.08 * S, L.groundClearance + 0.52 * S, L.rearAxleZ - 0.68 * S);
    chassisPivot.add(fuelCan);

    // Right-rear mounted spare wheel + whip antenna
    const spareHolder = makeMesh('spare_wheel_bracket', makeRoundedBox(0.14 * S, 0.28 * S, 0.28 * S, 0.02 * S, 2, 2.4), matArmor);
    spareHolder.position.set(-(L.width * 0.5 + 0.04 * S), L.groundClearance + 0.72 * S, L.rearAxleZ - 0.66 * S);
    chassisPivot.add(spareHolder);
    const spareMount = makeOffsetGroup(chassisPivot, 'spare_wheel_offset', { pos: [-(L.width * 0.5 + 0.16 * S), L.groundClearance + 0.72 * S, L.rearAxleZ - 0.66 * S] });
    buildVehicleWheel('spare_wheel_r', spareMount, { scale: S * 0.78, wheelR: L.rWheel * 0.78, tireW: L.tireW * 0.78, side: 'r' }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    makeStrutBetween('comms_whip_antenna', [-(L.width * 0.38), L.roofY - 0.02 * S, L.cabinRearTopZ + 0.18 * S], [-(L.width * 0.41), L.roofY + 1.18 * S, L.cabinRearTopZ - 0.12 * S], [0.018 * S, 0.006 * S], matChrome, { parent: chassisPivot });

    // ---- Roof Barricade Deck, Beacon, Sandbags & Optional Siege Turret ----
    const rackLen = (L.doorFrontZ - 0.32 * S) - (L.cabinRearTopZ + 0.18 * S);
    const rackMidZ = ((L.doorFrontZ - 0.32 * S) + (L.cabinRearTopZ + 0.18 * S)) * 0.5;
    const roofDeck = makeMesh('roof_catwalk_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.76, 0.06 * S, rackLen, 0.014 * S, 2, 2.5)), matArmor);
    roofDeck.position.set(0, L.roofY + 0.045 * S, rackMidZ);
    chassisPivot.add(roofDeck);

    mountSurfaceDecal('decal_roof_unit_id', roofDeck, decalRoofId, [0.88 * S, 0.44 * S], {
        face: '+y', surfaceOffset: 0.005, offsetUV: [0, 0.95 * S], conformToSurface: 'auto'
    });

    // Roof warning beacon (front-center of roof deck)
    const beaconBase = makeMesh('roof_beacon_base', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.12 * S, 0.07 * S], [0, 0.07 * S]], 12), matTrim);
    beaconBase.position.set(0, L.roofY + 0.07 * S, L.doorFrontZ - 0.52 * S);
    const beaconDome = makeMesh('roof_beacon_dome', makeLatheProfile([[0, 0], [0.105 * S, 0], [0.095 * S, 0.12 * S], [0.055 * S, 0.17 * S], [0, 0.18 * S]], 12), matBeacon, false);
    beaconDome.position.set(0, L.roofY + 0.13 * S, L.doorFrontZ - 0.52 * S);
    chassisPivot.add(beaconBase, beaconDome);

    if (L.hasFortified) {
        // Armored roof side parapet shields
        const parapetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.34 * S, rackLen * 0.88, 0.012 * S, 2, 2.4));
        for (const sgn of [-1, 1]) {
            const shield = makeMesh(`roof_parapet_${sgn > 0 ? 'l' : 'r'}`, parapetGeo, matArmor);
            shield.position.set(sgn * (L.width * 0.38), L.roofY + 0.22 * S, rackMidZ);
            chassisPivot.add(shield);
        }
        parapetGeo.dispose();

        // Stacked roof sandbags near front parapet
        const bagGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.6, scaleY: 0.55, scaleZ: 0.9, seed: 41 });
        for (let i = -1; i <= 1; i++) {
            const bag = makeMesh(`roof_sandbag_${i + 1}`, bagGeo, matSandbag);
            bag.position.set(i * 0.44 * S, L.roofY + 0.14 * S, L.doorFrontZ - 0.92 * S + (rand() - 0.5) * 0.04 * S);
            bag.rotation.y = (rand() - 0.5) * 0.25;
            chassisPivot.add(bag);
        }
        bagGeo.dispose();

        // Asymmetric roof spotlight on left front corner
        const spotHousing = makeMesh('roof_searchlight_housing', makeRoundedBox(0.24 * S, 0.20 * S, 0.22 * S, 0.03 * S, 2, 2.4), matArmor);
        spotHousing.position.set(L.width * 0.28, L.roofY + 0.22 * S, L.doorFrontZ - 0.52 * S);
        spotHousing.rotation.y = 0.18;
        const spotLens = makeMesh('roof_searchlight_lens', makeRoundedBox(0.18 * S, 0.14 * S, 0.03 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        spotLens.position.set(L.width * 0.28 + 0.02 * S, L.roofY + 0.22 * S, L.doorFrontZ - 0.41 * S);
        spotLens.rotation.y = 0.18;
        chassisPivot.add(spotHousing, spotLens);
    }

    // Siege Tier: Elevated Roof Autocannon Turret
    if (L.isSiege) {
        const turret = buildElevatedTurret(chassisPivot, {
            scale: S,
            baseY: L.roofY + 0.06 * S,
            turretZ: rackMidZ - 0.18 * S,
            cockpitRoofY: L.roofY,
            driverSeatTopY: L.roofY - 0.20 * S,
            driverSeatZ: L.doorFrontZ - 0.44 * S,
            barrelOffsetZ: 0.18 * S,
            recoilStroke: 0.14 * S
        }, { frame: matTrim, trim: matChrome, armor: matArmor });

        const receiverW = Math.min(0.32 * S, turret.cradleInnerHalfW * 1.82);
        const receiver = makeMesh('turret_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.24 * S, 0.64 * S, 0.022 * S, 2, 2.4)), matArmor);
        receiver.position.set(0, 0.02 * S, 0.08 * S);
        turret.barrelPitch.add(receiver);

        // Closed watertight side ammo drum on +X
        const drumGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.15 * S, 0.04 * S], [0.15 * S, 0.18 * S], [0.14 * S, 0.22 * S], [0, 0.22 * S]], 12);
        drumGeo.rotateZ(-Math.PI * 0.5);
        const ammoDrum = makeMesh('turret_ammo_drum', drumGeo, matFuel);
        ammoDrum.position.set(receiverW * 0.5 - 0.01 * S, 0.0 * S, 0.02 * S);
        turret.barrelPitch.add(ammoDrum);
        drumGeo.dispose();

        // Twin recoiling barrels
        const barrelGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.88 * S], [0.044 * S, 0.94 * S], [0.024 * S, 0.94 * S], [0, 0.88 * S]], 10);
        barrelGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const barrel = makeMesh(`turret_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelGeo, matChrome);
            barrel.position.set(sgn * 0.068 * S, 0.02 * S, 0.18 * S);
            turret.recoilPivot.add(barrel);
        }
        barrelGeo.dispose();

        addSocket('turret_muzzle', turret.recoilPivot, [0, 0.02 * S, 1.12 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    }

    // ---- Infected Organic Tendrils & Bioluminescent Spore Pustules ----
    const tendrilPaths = [
        // Front-left fender creeping onto hood & plow
        [
            [L.width * 0.44, L.groundClearance + 0.18 * S, noseZ - 0.05 * S],
            [L.width * 0.51, L.groundClearance + 0.55 * S, noseZ - 0.36 * S],
            [L.width * 0.46, L.beltlineY - 0.02 * S, L.frontAxleZ - 0.12 * S],
            [L.width * 0.22, L.beltlineY + 0.02 * S, L.doorFrontZ + 0.14 * S]
        ],
        // Right side lower skirt crawling up window bars
        [
            [-(L.width * 0.50), L.groundClearance + 0.22 * S, L.rearAxleZ + 0.62 * S],
            [-(L.width * 0.52), L.beltlineY - 0.18 * S, L.rearAxleZ + 0.88 * S],
            [-(L.width * 0.49), L.beltlineY + 0.38 * S, L.rearAxleZ + 1.05 * S],
            [-(L.width * 0.46), L.roofY - 0.14 * S, L.rearAxleZ + 1.24 * S]
        ],
        // Rear-left corner climbing toward roof deck
        [
            [L.width * 0.44, L.groundClearance + 0.46 * S, rearZ - 0.02 * S],
            [L.width * 0.48, L.beltlineY + 0.12 * S, rearZ + 0.06 * S],
            [L.width * 0.42, L.roofY - 0.12 * S, rearZ + 0.32 * S]
        ]
    ];
    for (let i = 0; i < tendrilPaths.length; i++) {
        const vineGeo = makeTaperedTube(tendrilPaths[i], [0.068 * S, 0.052 * S, 0.036 * S, 0.018 * S], 14, 7);
        chassisPivot.add(makeMesh(`infected_tendril_${i}`, vineGeo, matTissue));
        vineGeo.dispose();
    }

    const sporeClusters = [
        { pos: [L.width * 0.48, L.beltlineY - 0.10 * S, L.frontAxleZ - 0.18 * S], r: 0.11 * S },
        { pos: [L.width * 0.36, L.beltlineY - 0.04 * S, noseZ - 0.28 * S], r: 0.085 * S },
        { pos: [-(L.width * 0.51), L.beltlineY + 0.18 * S, L.rearAxleZ + 0.96 * S], r: 0.105 * S },
        { pos: [-(L.width * 0.49), L.groundClearance + 0.52 * S, L.rearAxleZ + 0.72 * S], r: 0.09 * S },
        { pos: [L.width * 0.42, L.roofY - 0.10 * S, rearZ + 0.28 * S], r: 0.095 * S }
    ];
    if (L.isSiege) {
        sporeClusters.push({ pos: [0.18 * S, L.groundClearance + 0.40 * S, noseZ + 0.34 * S], r: 0.085 * S });
    }
    const baseNodeGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, seed: 73 });
    const corePustuleGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 91 });
    for (let i = 0; i < sporeClusters.length; i++) {
        const sc = sporeClusters[i];
        const crust = makeMesh(`infected_crust_${i}`, baseNodeGeo, matTissue);
        crust.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
        crust.scale.set(sc.r * 1.15, sc.r * 0.85, sc.r * 1.15);
        const core = makeMesh(`infected_spore_core_${i}`, corePustuleGeo, matSpore, false);
        core.position.set(
            sc.pos[0] + Math.sign(sc.pos[0] || 1) * sc.r * 0.55,
            sc.pos[1] + sc.r * 0.22,
            sc.pos[2] + (i === 0 ? sc.r * 0.2 : 0)
        );
        core.scale.set(sc.r * 0.52, sc.r * 0.46, sc.r * 0.52);
        chassisPivot.add(crust, core);
    }
    baseNodeGeo.dispose();
    corePustuleGeo.dispose();

    // ---- Heavy Axles, Fender Flares & Articulated Wheels ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.048 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const hubSpikeGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.015 * S, 0.14 * S], [0, 0.16 * S]], 6);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.062 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matArmor);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

            if (L.isSiege) {
                const hubSpike = makeMesh(`wheel_hub_spike_${axleTag}${side}`, hubSpikeGeo, matChrome);
                hubSpike.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                hubSpike.position.set(sgn * (L.tireW * 0.46), 0, 0);
                wPivot.add(hubSpike);
            }
        }
    }
    flareGeo.dispose();
    hubSpikeGeo.dispose();

    // ---- Sockets & Colliders ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.44 * S, L.groundClearance + 0.42 * S, L.doorFrontZ - 0.44 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + 0.08 * S, rackMidZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_bus_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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