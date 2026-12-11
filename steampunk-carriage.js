// Asset: steampunk_carriage | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero-Stylized Brass Coach

export const meta = {
    id: 'steampunk_carriage',
    name: 'Steampunk Brass Carriage',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'steampunk', 'carriage', 'brass', 'victorian', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'obsidian_copper', 'royal_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.96, min: 3.64, max: 4.28, step: 0.16 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mahogany Brass',
            values: { colorway: 'mahogany_brass', accentColor: '', chassisLength: 3.96, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Coupe',
            values: { colorway: 'obsidian_copper', accentColor: '', chassisLength: 3.64, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Coach Open',
            values: { colorway: 'mahogany_brass', accentColor: '', chassisLength: 4.28, hasRoofRack: true, openAmount: 0.75, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Gaslamp',
            values: { colorway: 'royal_emerald', accentColor: '#FF9E2C', chassisLength: 3.96, hasRoofRack: false, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Aether Express',
            values: { colorway: 'obsidian_copper', accentColor: '#00E5FF', chassisLength: 4.12, hasRoofRack: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['steampunk_clockwork_locomotive', 'steampunk_brass_airship', 'steampunk_engineer_pilot', 'victorian_cobblestone_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCogPoints, makeTaperedTube, makeVaultedChestBox, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'obsidian_copper', 'royal_emerald'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.64, 4.28, 3.96);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: { body: '#6E3228', trim: '#2A2F38', brass: '#D4A24C', copper: '#B86B43', leather: '#5A3A22', light: '#FF9E2C' },
        obsidian_copper: { body: '#282C36', trim: '#1E222A', brass: '#C99646', copper: '#C46D42', leather: '#4B2F1E', light: '#00E5FF' },
        royal_emerald: { body: '#1E4D3B', trim: '#222830', brass: '#DCAD52', copper: '#B36840', leather: '#5E3D24', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const lanternHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.92 * S,
        groundClearance: 0.26 * S,
        beltlineY: 0.94 * S,
        roofY: 1.66 * S,
        rWheel: 0.42 * S,
        tireW: 0.28 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.52 * S,
        doorRearZ: -0.42 * S,
        cabinRearBotZ: -1.28 * S,
        cabinRearTopZ: -0.96 * S,
        cabinFrontTopZ: 0.18 * S,
        rBoiler: 0.24 * S,
        rStack: 0.085 * S,
        rFlywheel: 0.22 * S,
        rSpareCog: 0.24 * S,
        hasRoofRack
    });

    const matBody = makeMat('mat_carriage_body', 'wood_natural', {
        color: pal.body, roughness: 0.44, metalness: 0.08, hdrClearcoat: 0.68, microKind: 'wood'
    });
    const matTrim = makeMat('mat_carriage_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.28, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_carriage_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCopper = makeMat('mat_carriage_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_carriage_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_carriage_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_carriage_rim', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_carriage_rotor', 'metal_hardware', {
        color: '#5E6672', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_carriage_caliper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_carriage_glass', 'glass_clear', {
        color: '#9ED8F0', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLantern = makeMat('mat_carriage_lantern', 'emissive_core', {
        color: lanternHex, roughness: 0.12, metalness: 0.05,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_carriage_taillight', 'emissive_core', {
        color: '#FF3B4A', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4A', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3B4A', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B4A', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matFurnace = makeMat('mat_carriage_furnace', 'emissive_core', {
        color: '#FF6B24', roughness: 0.18, metalness: 0.04,
        emissive: '#FF6B24', emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: '#FF6B24', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF6B24', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });

    const matGaugeDecal = makeCanvasDecal('mat_carriage_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#F6ECD4';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6B4820';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.strokeStyle = '#2A221A';
        ctx.lineWidth = w * 0.018;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.55, cy - r * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#2A221A';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3E2B18';
        ctx.font = `bold ${Math.round(w * 0.11)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.48, r * 1.1);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

    const matCrestDecal = makeCanvasDecal('mat_carriage_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A211B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#B86B43';
        ctx.lineWidth = 5;
        ctx.strokeRect(34, 34, w - 68, h - 68);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 54px serif';
        ctx.textAlign = 'center';
        ctx.fillText('AETHER COACH', w * 0.5, h * 0.46, w * 0.82);
        ctx.fillStyle = '#E8D2A0';
        ctx.font = 'bold 34px serif';
        ctx.fillText('NO. 1889 • ROYAL STEAM', w * 0.5, h * 0.74, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_carriage_body) matByName.mat_carriage_body.color.set(p.body);
        if (matByName.mat_carriage_trim) matByName.mat_carriage_trim.color.set(p.trim);
        if (matByName.mat_carriage_brass) matByName.mat_carriage_brass.color.set(p.brass);
        if (matByName.mat_carriage_copper) matByName.mat_carriage_copper.color.set(p.copper);
        if (matByName.mat_carriage_leather) matByName.mat_carriage_leather.color.set(p.leather);
        if (matByName.mat_carriage_rim) matByName.mat_carriage_rim.color.set(p.brass);
        if (matByName.mat_carriage_caliper) matByName.mat_carriage_caliper.color.set(p.copper);
        if (matByName.mat_carriage_lantern) {
            matByName.mat_carriage_lantern.color.set(lx);
            setDayEmissive(matByName.mat_carriage_lantern, lx, 0.35);
            setNightEmissive(matByName.mat_carriage_lantern, lx, 1.55);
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
        hoodSlopeDrop: 0.06 * S,
        trunkSlopeDrop: 0.04 * S,
        hoodLength: L.length * 0.34,
        trunkLength: L.length * 0.20,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('carriage_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh(
        'front_brass_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.09 * S, 0.18 * S, 0.02 * S, 2, 2.5)),
        matBrass
    );
    frontBumper.position.set(0, L.groundClearance + 0.05 * S, L.length * 0.5 + 0.02 * S);

    const fireboxGrille = makeMesh(
        'front_firebox_grille',
        makeRecessedPanel(L.width * 0.50, 0.30 * S, 0.09 * S, 0.032 * S, 0.05 * S, 0.008 * S),
        matBrass
    );
    fireboxGrille.position.set(0, L.groundClearance + 0.32 * S, L.length * 0.5 - 0.008 * S);

    const emberCore = makeMesh(
        'firebox_ember_core',
        makeRoundedBox(L.width * 0.40, 0.20 * S, 0.03 * S, 0.008 * S, 1, 2.6),
        matFurnace,
        false
    );
    emberCore.position.set(0, L.groundClearance + 0.32 * S, L.length * 0.5 - 0.012 * S);

    const rearBumper = makeMesh(
        'rear_iron_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.10 * S, 0.16 * S, 0.018 * S, 2, 2.5)),
        matTrim
    );
    rearBumper.position.set(0, L.groundClearance + 0.06 * S, -L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontBumper, fireboxGrille, emberCore, rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stepBoard = makeMesh(
            `running_board_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.055 * S, 0.96 * S, 0.012 * S, 2, 2.5)),
            matBrass
        );
        stepBoard.position.set(sgn * (L.width * 0.5 + 0.055 * S), L.groundClearance + 0.03 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(stepBoard);
    }

    const gh = buildVehicleGreenhouse('carriage_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.45,
        roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.cabinFrontTopZ,
        rearBotZ: L.cabinRearBotZ,
        rearTopZ: L.cabinRearTopZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matBrass, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matBrass, interior: matLeather, glass: matGlass, accent: matCopper });
        buildVehicleSideMirror(side, door, { body: matBrass, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        hudColor: lanternHex
    }, { trim: matLeather, interior: matLeather, body: matBody, hardware: matBrass });

    // Forward Copper Steam Boiler Assembly
    const boilerLen = 0.88 * S;
    const boilerGeo = makeLatheProfile([
        [0, 0],
        [L.rBoiler * 0.65, 0.02 * S],
        [L.rBoiler * 0.96, 0.08 * S],
        [L.rBoiler, 0.14 * S],
        [L.rBoiler, boilerLen - 0.10 * S],
        [L.rBoiler * 0.92, boilerLen - 0.03 * S],
        [0, boilerLen]
    ], 16);
    boilerGeo.rotateX(Math.PI * 0.5);
    const boilerZStart = L.doorFrontZ + 0.24 * S;
    const boilerY = L.beltlineY + 0.10 * S;
    const boilerMesh = markNamedPart(makeMesh('front_steam_boiler', boilerGeo, matCopper));
    boilerMesh.position.set(0, boilerY, boilerZStart);
    chassisPivot.add(boilerMesh);
    boilerGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, 0],
        [L.rBoiler + 0.022 * S, 0],
        [L.rBoiler + 0.022 * S, 0.065 * S],
        [0, 0.065 * S]
    ], 16);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [idx, zOff] of [0.18 * S, 0.62 * S].entries()) {
        const band = makeMesh(`boiler_brass_band_${idx + 1}`, bandGeo, matBrass);
        band.position.set(0, boilerY, boilerZStart + zOff);
        chassisPivot.add(band);
    }
    bandGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0],
        [0.13 * S, 0],
        [0.13 * S, 0.10 * S],
        [0.10 * S, 0.17 * S],
        [0.04 * S, 0.21 * S],
        [0, 0.22 * S]
    ], 14);
    const steamDome = markNamedPart(makeMesh('boiler_steam_dome', domeGeo, matBrass));
    steamDome.position.set(0, boilerY + L.rBoiler - 0.03 * S, boilerZStart + 0.38 * S);
    chassisPivot.add(steamDome);
    domeGeo.dispose();

    // Hero Asymmetry 1: Right-Offset Brass Smokestack Chimney + Copper Manifold
    const stackX = -0.34 * S;
    const stackZ = boilerZStart + 0.68 * S;
    const stackBaseY = L.beltlineY - 0.04 * S;
    const stackH = 0.86 * S;
    const stackGeo = makeLatheProfile([
        [0, 0],
        [L.rStack * 1.25, 0],
        [L.rStack * 1.15, 0.14 * S],
        [L.rStack, 0.22 * S],
        [L.rStack * 0.96, stackH - 0.18 * S],
        [L.rStack * 1.55, stackH - 0.06 * S],
        [L.rStack * 1.48, stackH],
        [0, stackH]
    ], 14);
    const smokestack = markNamedPart(makeMesh('brass_smokestack', stackGeo, matTrim));
    smokestack.position.set(stackX, stackBaseY, stackZ);
    chassisPivot.add(smokestack);
    stackGeo.dispose();

    const stackCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rStack * 1.62, 0],
        [L.rStack * 1.62, 0.06 * S],
        [0, 0.06 * S]
    ], 14);
    const stackCollar = makeMesh('smokestack_brass_crown', stackCollarGeo, matBrass);
    stackCollar.position.set(stackX, stackBaseY + stackH - 0.08 * S, stackZ);
    chassisPivot.add(stackCollar);
    stackCollarGeo.dispose();

    const manifoldGeo = makeTaperedTube([
        [0, boilerY + 0.12 * S, boilerZStart + 0.42 * S],
        [-0.22 * S, boilerY + 0.20 * S, boilerZStart + 0.56 * S],
        [stackX, boilerY + 0.16 * S, stackZ]
    ], [0.036 * S, 0.034 * S, 0.038 * S], 12, 8);
    chassisPivot.add(makeMesh('copper_steam_manifold', manifoldGeo, matCopper));
    manifoldGeo.dispose();

    // Hero Asymmetry 2: Left-Offset Pressure Tank + Circular Pressure Gauge
    const tankX = 0.44 * S;
    const tankZ = boilerZStart + 0.34 * S;
    const tankLen = 0.56 * S;
    const tankGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0.03 * S],
        [0.115 * S, 0.08 * S],
        [0.115 * S, tankLen - 0.08 * S],
        [0.105 * S, tankLen - 0.03 * S],
        [0, tankLen]
    ], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    const pressureTank = markNamedPart(makeMesh('left_pressure_tank', tankGeo, matBrass));
    pressureTank.position.set(tankX, L.beltlineY + 0.06 * S, tankZ - tankLen * 0.35);
    chassisPivot.add(pressureTank);
    tankGeo.dispose();

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0],
        [0.092 * S, 0],
        [0.092 * S, 0.042 * S],
        [0, 0.042 * S]
    ], 16);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeHost = makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matBrass);
    gaugeHost.position.set(tankX, L.beltlineY + 0.06 * S, tankZ + tankLen * 0.64);
    chassisPivot.add(gaugeHost);
    gaugeBezelGeo.dispose();
    mountSurfaceDecal('pressure_gauge_face', gaugeHost, matGaugeDecal, [0.155 * S, 0.155 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    const tankPipeGeo = makeTaperedTube([
        [tankX, L.beltlineY + 0.06 * S, tankZ],
        [0.24 * S, boilerY + 0.06 * S, boilerZStart + 0.24 * S],
        [0.04 * S, boilerY + 0.04 * S, boilerZStart + 0.24 * S]
    ], 0.026 * S, 10, 8);
    chassisPivot.add(makeMesh('left_pressure_pipe', tankPipeGeo, matCopper));
    tankPipeGeo.dispose();

    // Articulated Side Clockwork Flywheel (Right Flank)
    const fwX = -(L.width * 0.5 + 0.055 * S);
    const fwY = L.groundClearance + 0.38 * S;
    const fwZ = L.doorFrontZ + 0.36 * S;
    makeStrutBetween('flywheel_drive_axle', [-(L.width * 0.5 - 0.06 * S), fwY, fwZ], [fwX - 0.015 * S, fwY, fwZ], 0.036 * S, matTrim, { parent: chassisPivot });
    const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', chassisPivot, [fwX, fwY, fwZ], {
        role: 'clockwork_flywheel',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x' }
    }));
    const cogGeo = makeBeveledExtrude(makeCogPoints(12, L.rFlywheel, L.rFlywheel * 0.78, 0.48), 0.042 * S, 0.008 * S, { axis: 'x' });
    const cogMesh = makeMesh('side_clockwork_flywheel', bakeConvexEdgeHighlight(cogGeo), matBrass);
    flywheelPivot.add(cogMesh);
    cogGeo.dispose();

    // Front & Rear Victorian Coach Gaslamps
    const capGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.072 * S, 0.05 * S],
        [0.024 * S, 0.11 * S],
        [0, 0.13 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lampX = sgn * (L.width * 0.48 + 0.08 * S);
        const lampY = L.beltlineY + 0.12 * S;
        const lampZ = L.doorFrontZ + 0.10 * S;
        makeStrutBetween(`front_lamp_bracket_${tag}`, [sgn * (L.width * 0.44), lampY - 0.08 * S, lampZ], [lampX, lampY - 0.04 * S, lampZ], 0.022 * S, matTrim, { parent: chassisPivot });
        const fHousing = makeMesh(`front_lantern_frame_${tag}`, makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.016 * S, 2, 2.5), matBrass);
        fHousing.position.set(lampX, lampY, lampZ);
        const fCore = makeMesh(`front_lantern_glow_${tag}`, makeRoundedBox(0.105 * S, 0.13 * S, 0.155 * S, 0.012 * S, 1, 2.6), matLantern, false);
        fCore.position.set(lampX, lampY, lampZ);
        const fCap = makeMesh(`front_lantern_cap_${tag}`, capGeo, matBrass);
        fCap.position.set(lampX, lampY + 0.085 * S, lampZ);
        chassisPivot.add(fHousing, fCore, fCap);

        const rLampX = sgn * 0.66 * S;
        const rLampY = L.beltlineY - 0.10 * S;
        const rLampZ = -L.length * 0.5 - 0.02 * S;
        const rHousing = makeMesh(`rear_lantern_frame_${tag}`, makeRecessedPanel(0.20 * S, 0.16 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.006 * S), matBrass);
        rHousing.rotation.y = Math.PI;
        rHousing.position.set(rLampX, rLampY, rLampZ + 0.02 * S);
        const rGlow = makeMesh(`rear_lantern_glow_${tag}`, makeRoundedBox(0.13 * S, 0.095 * S, 0.03 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        rGlow.position.set(rLampX, rLampY, rLampZ - 0.015 * S);
        chassisPivot.add(rHousing, rGlow);
    }
    capGeo.dispose();

    // Rear Boot Trunk, Twin Copper Exhausts, Spare Brass Cog & Crest Plaque (Back-3/4 Polish)
    const trunkGeo = makeVaultedChestBox(0.96 * S, 0.90 * S, 0.42 * S, 0.38 * S, 0.34 * S, 0.08 * S);
    const rearTrunk = markNamedPart(makeMesh('rear_leather_trunk', trunkGeo, matLeather));
    rearTrunk.position.set(0, L.groundClearance + 0.44 * S, -L.length * 0.5 + 0.14 * S);
    chassisPivot.add(rearTrunk);
    trunkGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`trunk_brass_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.44 * S, 0.40 * S, 0.008 * S, 1, 2.4), matBrass);
        strap.position.set(sgn * 0.28 * S, L.groundClearance + 0.45 * S, -L.length * 0.5 + 0.14 * S);
        chassisPivot.add(strap);
    }

    const spareCogGeo = makeBeveledExtrude(makeCogPoints(10, L.rSpareCog, L.rSpareCog * 0.76, 0.46), 0.048 * S, 0.008 * S, { axis: 'z' });
    const spareCog = makeMesh('rear_spare_gear', bakeConvexEdgeHighlight(spareCogGeo), matBrass);
    spareCog.position.set(0, L.groundClearance + 0.44 * S, -L.length * 0.5 - 0.065 * S);
    chassisPivot.add(spareCog);
    spareCogGeo.dispose();

    const plaqueHost = makeMesh('rear_crest_plaque', makeRoundedBox(0.56 * S, 0.24 * S, 0.036 * S, 0.008 * S, 1, 2.5), matBrass);
    plaqueHost.position.set(0, L.beltlineY + 0.16 * S, L.cabinRearBotZ + 0.06 * S);
    chassisPivot.add(plaqueHost);
    mountSurfaceDecal('rear_crest_decal', plaqueHost, matCrestDecal, [0.50 * S, 0.20 * S], {
        face: '-z', surfaceOffset: 0.0045 * S
    });

    const exhaustGeo = makeLatheProfile([
        [0, 0],
        [0.042 * S, 0],
        [0.052 * S, 0.04 * S],
        [0.052 * S, 0.20 * S],
        [0.038 * S, 0.20 * S],
        [0, 0.18 * S]
    ], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`rear_steam_exhaust_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matCopper);
        pipe.position.set(sgn * 0.48 * S, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.08 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    // Toggleable Brass Roof Luggage Gallery & Steamer Trunk (Top-Down Polish)
    if (L.hasRoofRack) {
        const rackW = L.width * 0.72;
        const rackD = 0.96 * S;
        const rackZ = (L.cabinFrontTopZ + L.cabinRearTopZ) * 0.5;
        const rackBaseY = L.roofY + 0.02 * S;
        const railH = 0.14 * S;

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`roof_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.036 * S, railH, 0.036 * S, 0.008 * S, 1, 2.5), matBrass);
                post.position.set(sx * rackW * 0.5, rackBaseY + railH * 0.5, rackZ + sz * rackD * 0.5);
                chassisPivot.add(post);
            }
            const sideRail = makeMesh(`roof_rail_side_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.028 * S, rackD - 0.03 * S, 0.006 * S, 1, 2.5), matBrass);
            sideRail.position.set(sx * rackW * 0.5, rackBaseY + railH - 0.018 * S, rackZ);
            chassisPivot.add(sideRail);
        }
        for (const sz of [-1, 1]) {
            const crossRail = makeMesh(`roof_rail_cross_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(rackW - 0.03 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.5), matBrass);
            crossRail.position.set(0, rackBaseY + railH - 0.018 * S, rackZ + sz * rackD * 0.5);
            chassisPivot.add(crossRail);
        }

        const roofTrunk = markNamedPart(makeMesh(
            'roof_steamer_trunk',
            bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.24 * S, 0.50 * S, 0.024 * S, 2, 2.4)),
            matLeather
        ));
        roofTrunk.position.set(-0.08 * S, rackBaseY + 0.12 * S, rackZ - 0.10 * S);
        chassisPivot.add(roofTrunk);

        for (const ox of [-0.26 * S, 0.10 * S]) {
            const rStrap = makeMesh(`roof_trunk_strap_${ox < 0 ? 'r' : 'l'}`, makeRoundedBox(0.05 * S, 0.255 * S, 0.52 * S, 0.006 * S, 1, 2.4), matBrass);
            rStrap.position.set(ox, rackBaseY + 0.125 * S, rackZ - 0.10 * S);
            chassisPivot.add(rStrap);
        }

        const mastGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.026 * S, 0.12 * S], [0.018 * S, 0.30 * S],
            [0.052 * S, 0.34 * S], [0.020 * S, 0.39 * S], [0, 0.42 * S]
        ], 10);
        const compassMast = makeMesh('roof_aether_mast', mastGeo, matBrass);
        compassMast.position.set(0.36 * S, rackBaseY, rackZ + 0.26 * S);
        chassisPivot.add(compassMast);
        mastGeo.dispose();
    }

    // Axles, Fender Flares, Leaf Springs & 4 Steerable/Rolling Brass-Spoked Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.040 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matBrass);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(
                `leaf_spring_${axleTag}${side}`,
                [sgn * (L.width * 0.38), L.groundClearance + 0.04 * S, zPos - 0.26 * S],
                [sgn * (L.width * 0.38), L.rWheel - 0.02 * S, zPos],
                0.024 * S,
                matBrass,
                { parent: chassisPivot }
            );

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.38 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('exhaust_fx', chassisPivot, [stackX, stackBaseY + stackH + 0.02 * S, stackZ], [-Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
    });
    addAutoCollider(chassisPivot, { name: 'col_carriage_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}