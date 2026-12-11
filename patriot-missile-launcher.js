// Asset: patriot_missile_launcher | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: 6x6 tactical heavy SAM carrier truck with openable armored cab, APU shelter, asymmetric comms mast, hydraulic outriggers, and elevated 4-canister Patriot launcher turret.

export const meta = {
    id: 'patriot_missile_launcher',
    name: 'Patriot Missile Launcher',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'rotating_turret', 'elevating_launcher'],
    sceneTags: ['military', 'vehicle', 'missile_launcher', 'sam_battery', 'tactical_truck', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_tan', options: ['desert_tan', 'olive_drab', 'arctic_camo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.9, max: 5.9, step: 0.25 },
        hasOutriggers: { type: 'boolean', group: 'structure', default: true },
        launchElevation: { type: 'number', group: 'state', default: 0.55, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Desert Battery', values: { colorway: 'desert_tan', accentColor: '', chassisLength: 5.4, hasOutriggers: true, launchElevation: 0.55, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Convoy', values: { colorway: 'olive_drab', accentColor: '', chassisLength: 4.9, hasOutriggers: false, launchElevation: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Full Battle Elevation', values: { colorway: 'desert_tan', accentColor: '', chassisLength: 5.9, hasOutriggers: true, launchElevation: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Air Defense', values: { colorway: 'olive_drab', accentColor: '#FF9E2C', chassisLength: 5.4, hasOutriggers: true, launchElevation: 0.75, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Arctic Rapid Deploy', values: { colorway: 'arctic_camo', accentColor: '#00E5FF', chassisLength: 5.65, hasOutriggers: false, launchElevation: 0.35, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_radar_trailer', 'military_command_truck', 'armored_ammo_carrier', 'sam_missile_interceptor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildElevatedTurret, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_tan', 'olive_drab', 'arctic_camo'], 'desert_tan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.9, 5.9, 5.4);
    const hasOutriggers = options.hasOutriggers !== undefined ? Boolean(options.hasOutriggers) : true;
    const launchElevation = clamp(options.launchElevation, 0.0, 1.0, 0.55);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasOutriggers, launchElevation, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        desert_tan: { body: '#C8B08A', canister: '#B99F78', trim: '#2C323B', metal: '#6E7884', hazard: '#D4A24C', light: '#FF9E2C' },
        olive_drab: { body: '#526047', canister: '#46533C', trim: '#24292E', metal: '#5F6973', hazard: '#D4A24C', light: '#FF9E2C' },
        arctic_camo: { body: '#DCE4EC', canister: '#C4D0DC', trim: '#36414F', metal: '#7E8A98', hazard: '#E07A2F', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_tan;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = chassisLength * S;
    const halfLen = len * 0.5;
    const L = strictLayout({
        S,
        length: len,
        halfLen,
        width: 2.24 * S,
        groundClearance: 0.36 * S,
        deckY: 1.18 * S,
        rWheel: 0.48 * S,
        tireW: 0.34 * S,
        trackHalfW: 0.94 * S,
        frontAxleZ: len * 0.33,
        midAxleZ: -len * 0.12,
        rearAxleZ: -len * 0.36,
        cabW: 2.12 * S,
        cabFrontZ: halfLen - 0.10 * S,
        cabRearZ: halfLen - 1.66 * S,
        doorFrontZ: halfLen - 0.34 * S,
        doorRearZ: halfLen - 1.46 * S,
        doorBotY: 1.04 * S,
        cabBeltlineY: 1.60 * S,
        cabRoofY: 2.34 * S,
        apuFrontZ: halfLen - 1.76 * S,
        apuRearZ: halfLen - 2.44 * S,
        apuTopY: 1.74 * S,
        turretZ: -len * 0.24,
        canisterW: 0.54 * S,
        canisterH: 0.48 * S,
        canisterLen: 2.56 * S,
        canisterOffsetX: 0.31 * S,
        canisterRowLowY: 0.10 * S,
        canisterRowHighY: 0.62 * S,
        canisterCenterZ: 0.42 * S,
        elevRad: -launchElevation * (Math.PI * 38 / 180)
    });

    const matBody = makeMat('mat_patriot_body', 'primary_surface', {
        color: pal.body, roughness: 0.72, metalness: 0.06, microKind: 'panel_lines'
    });
    const matCanister = makeMat('mat_patriot_canister', 'primary_surface', {
        color: pal.canister, roughness: 0.66, metalness: 0.10, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_patriot_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_patriot_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_patriot_rim', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_patriot_rotor', 'metal_hardware', {
        color: '#5A626D', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matMetal = makeMat('mat_patriot_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_patriot_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matHazard = makeMat('mat_patriot_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.42, metalness: 0.18
    });
    const matGlass = makeMat('mat_patriot_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_patriot_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_patriot_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSideStencil = makeCanvasDecal('decal_patriot_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(28, 32, 38, 0.88)';
        ctx.fillRect(16, 22, w - 32, h - 44);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 30, w - 48, h - 60);
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(34 + i * 32, h - 38);
            ctx.lineTo(50 + i * 32, h - 38);
            ctx.lineTo(66 + i * 32, h - 62);
            ctx.lineTo(50 + i * 32, h - 62);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('MIM-104 PATRIOT', 42, 92, w - 84);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('M903 LAUNCHING STATION // NO STEP', 42, 138, w - 84);
        ctx.fillStyle = '#E63946';
        ctx.fillRect(w - 156, h - 64, 120, 26);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 18px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('DANGER BLAST', w - 96, h - 45, 112);
    }, { width: 512, height: 224, roughness: 0.62, metalness: 0.08 });

    const decalBlastCap = makeCanvasDecal('decal_patriot_blastcap', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.strokeStyle = '#525B66';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(32, 32);
        ctx.lineTo(w - 32, h - 32);
        ctx.moveTo(w - 32, 32);
        ctx.lineTo(32, h - 32);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ARM', w * 0.5, h * 0.5 + 9, 60);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.12 });

    const decalFireControl = makeCanvasDecal('decal_fire_control', (ctx, w, h) => {
        ctx.fillStyle = '#0F1820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.52, 56, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.52, 28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.52);
        ctx.lineTo(w * 0.34 + 44, h * 0.52 - 32);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('FCS READY', w * 0.62, 54, w * 0.34);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('4x PAC-3', w * 0.62, 92, w * 0.34);
        ctx.fillText('LOCK: AUTO', w * 0.62, 130, w * 0.34);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.22, metalness: 0.1,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_tan;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_patriot_body) matByName.mat_patriot_body.color.set(p.body);
        if (matByName.mat_patriot_canister) matByName.mat_patriot_canister.color.set(p.canister);
        if (matByName.mat_patriot_trim) matByName.mat_patriot_trim.color.set(p.trim);
        if (matByName.mat_patriot_rim) matByName.mat_patriot_rim.color.set(p.metal);
        if (matByName.mat_patriot_metal) matByName.mat_patriot_metal.color.set(p.metal);
        if (matByName.mat_patriot_hazard) matByName.mat_patriot_hazard.color.set(p.hazard);
        if (matByName.mat_patriot_light) {
            matByName.mat_patriot_light.color.set(lx);
            setDayEmissive(matByName.mat_patriot_light, lx, 0.28);
            setNightEmissive(matByName.mat_patriot_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.deckY,
        hoodSlopeDrop: 0.04 * S,
        trunkSlopeDrop: 0.02 * S,
        hoodLength: 0.42 * S,
        trunkLength: 0.36 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('carrier_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const deckPlate = makeMesh('carrier_flatbed_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.08 * S, L.length - 1.72 * S, 0.018 * S, 2, 2.5)), matTrim);
    deckPlate.position.set(0, L.deckY + 0.03 * S, -0.82 * S);
    const frontBumper = makeMesh('front_heavy_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.28 * S, 0.26 * S, 0.022 * S, 2, 2.6)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.16 * S, L.halfLen + 0.06 * S);
    const frontGrille = makeMesh('front_armored_grille', makeRecessedPanel(L.cabW * 0.62, 0.34 * S, 0.10 * S, 0.03 * S, 0.05 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.deckY + 0.14 * S, L.cabFrontZ + 0.03 * S);
    const rearBumper = makeMesh('rear_tactical_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.24 * S, 0.20 * S, 0.02 * S, 2, 2.6)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.14 * S, -L.halfLen - 0.04 * S);
    chassisPivot.add(deckPlate, frontBumper, frontGrille, rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const towHook = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.12 * S, 0.14 * S, 0.018 * S, 2, 2.4), matMetal);
        towHook.position.set(sgn * 0.56 * S, L.groundClearance + 0.14 * S, L.halfLen + 0.18 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.035 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, L.deckY - 0.14 * S, L.halfLen - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.09 * S, 0.028 * S, 0.01 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.78 * S, L.deckY - 0.14 * S, L.halfLen + 0.02 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.032 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.76 * S, L.groundClearance + 0.20 * S, -L.halfLen - 0.11 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.76 * S, L.groundClearance + 0.20 * S, -L.halfLen - 0.14 * S);
        chassisPivot.add(towHook, hlBezel, hlLens, tlBezel, tlLens);
    }

    const cabFloor = makeMesh('cab_floor_pan', makeRoundedBox(L.cabW * 0.94, 0.12 * S, L.cabFrontZ - L.cabRearZ, 0.016 * S, 2, 2.5), matTrim);
    cabFloor.position.set(0, L.doorBotY + 0.02 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);
    const cabFrontWall = makeMesh('cab_front_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabBeltlineY - L.doorBotY + 0.04 * S, L.cabFrontZ - L.doorFrontZ + 0.04 * S, 0.024 * S, 2, 2.5)), matBody);
    cabFrontWall.position.set(0, (L.cabBeltlineY + L.doorBotY) * 0.5, (L.cabFrontZ + L.doorFrontZ) * 0.5);
    const cabRearWall = makeMesh('cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabBeltlineY - L.doorBotY + 0.04 * S, L.doorRearZ - L.cabRearZ + 0.04 * S, 0.024 * S, 2, 2.5)), matBody);
    cabRearWall.position.set(0, (L.cabBeltlineY + L.doorBotY) * 0.5, (L.doorRearZ + L.cabRearZ) * 0.5);
    chassisPivot.add(cabFloor, cabFrontWall, cabRearWall);

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.cabBeltlineY,
        roofY: L.cabRoofY,
        cabinHalfW: L.cabW * 0.49,
        roofHalfW: L.cabW * 0.44,
        frontBotZ: L.cabFrontZ - 0.06 * S,
        frontTopZ: L.cabFrontZ - 0.28 * S,
        rearBotZ: L.cabRearZ + 0.04 * S,
        rearTopZ: L.cabRearZ + 0.12 * S,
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
            beltlineY: L.cabBeltlineY,
            bodyHalfW: L.cabW * 0.5,
            openAmount: 0.0
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.cabW,
        groundClearance: L.doorBotY - 0.02 * S,
        beltlineY: L.cabBeltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S,
        hudColor: lightHex
    }, { trim: matTrim });

    const roofHatch = makeMesh('cab_roof_hatch', makeRoundedBox(0.68 * S, 0.09 * S, 0.58 * S, 0.02 * S, 2, 2.5), matTrim);
    roofHatch.position.set(-0.24 * S, L.cabRoofY + 0.04 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);
    const roofBeacon = makeMesh('cab_roof_beacon', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.07 * S, 0.08 * S], [0.045 * S, 0.13 * S], [0, 0.14 * S]], lodSeg(12, 8)), matLight, false);
    roofBeacon.position.set(0.56 * S, L.cabRoofY + 0.01 * S, L.cabFrontZ - 0.42 * S);
    chassisPivot.add(roofHatch, roofBeacon);

    const apuH = L.apuTopY - L.deckY;
    const apuLen = L.apuFrontZ - L.apuRearZ;
    const apuCenterZ = (L.apuFrontZ + L.apuRearZ) * 0.5;
    const apuBox = markNamedPart(makeMesh('apu_generator_shelter', bakeConvexEdgeHighlight(makeRoundedBox(1.88 * S, apuH, apuLen, 0.028 * S, 2, 2.5)), matBody));
    apuBox.position.set(0, L.deckY + apuH * 0.5 + 0.04 * S, apuCenterZ);
    chassisPivot.add(apuBox);

    const apuVentL = makeMesh('apu_radiator_vent_l', makeRecessedPanel(0.08 * S, apuH * 0.62, apuLen * 0.68, 0.022 * S, 0.036 * S, 0.008 * S, { upAxis: '+x' }), matTrim);
    apuVentL.position.set(0.92 * S, L.deckY + apuH * 0.54, apuCenterZ);
    const apuVentR = makeMesh('apu_radiator_vent_r', makeRecessedPanel(0.08 * S, apuH * 0.62, apuLen * 0.68, 0.022 * S, 0.036 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    apuVentR.position.set(-0.92 * S, L.deckY + apuH * 0.54, apuCenterZ);
    chassisPivot.add(apuVentL, apuVentR);

    mountSurfaceDecal('fcs_console_screen', apuBox, decalFireControl, [0.34 * S, 0.25 * S], {
        face: '-x', surfaceOffset: 0.005 * S, offsetUV: [0, 0.04 * S], parent: chassisPivot
    });

    const apuExhaustGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.72 * S], [0.068 * S, 0.80 * S], [0.048 * S, 0.84 * S], [0, 0.84 * S]], lodSeg(10, 8));
    const apuExhaust = makeMesh('apu_exhaust_stack', apuExhaustGeo, matMetal);
    apuExhaust.position.set(-0.74 * S, L.apuTopY - 0.04 * S, apuCenterZ + 0.16 * S);
    chassisPivot.add(apuExhaust);
    apuExhaustGeo.dispose();

    const mastGroup = markNamedPart(makeGroup('comms_datalink_mast'));
    mastGroup.position.set(0.84 * S, L.apuTopY - 0.02 * S, L.apuFrontZ - 0.12 * S);
    const mastPoleGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.052 * S, 0.55 * S], [0.036 * S, 0.58 * S], [0.034 * S, 1.18 * S], [0, 1.20 * S]], lodSeg(10, 8));
    const mastPole = makeMesh('comms_mast_pole', mastPoleGeo, matMetal);
    const mastDishGeo = makeLatheProfile([[0, 0], [0.18 * S, 0.03 * S], [0.24 * S, 0.10 * S], [0.22 * S, 0.12 * S], [0, 0.04 * S]], lodSeg(14, 10));
    mastDishGeo.rotateX(Math.PI * 0.42);
    const mastDish = makeMesh('comms_datalink_dish', mastDishGeo, matBody);
    mastDish.position.set(0.02 * S, 0.96 * S, 0.08 * S);
    const mastTip = makeMesh('comms_mast_beacon', makeRoundedBox(0.06 * S, 0.09 * S, 0.06 * S, 0.015 * S, 1, 2.5), matLight, false);
    mastTip.position.set(0, 1.23 * S, 0);
    mastGroup.add(mastPole, mastDish, mastTip);
    chassisPivot.add(mastGroup);
    mastPoleGeo.dispose();
    mastDishGeo.dispose();

    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.deckY + 0.05 * S,
        turretZ: L.turretZ,
        driverSeatTopY: L.cabBeltlineY + 0.10 * S,
        seatHeadrestTopY: L.cabRoofY - 0.22 * S,
        cockpitRoofY: L.cabRoofY,
        driverSeatZ: (L.doorFrontZ + L.doorRearZ) * 0.5,
        barrelOffsetZ: 0.0,
        trunnionHeight: 0.52 * S,
        cradleHalfW: 0.78 * S,
        maxDepressDeg: 2,
        recoilStroke: 0.08 * S
    }, { frame: matTrim, trim: matMetal, armor: matBody });

    const slewRingTrim = makeMesh('turret_slew_gear_ring', makeLatheProfile([[0, 0], [0.76 * S, 0], [0.78 * S, 0.08 * S], [0.72 * S, 0.14 * S], [0, 0.14 * S]], lodSeg(18, 12)), matMetal);
    slewRingTrim.position.set(0, -0.02 * S, 0);
    turret.turretYaw.add(slewRingTrim);

    const launcherElevOffset = markNamedPart(makeOffsetGroup(turret.recoilPivot, 'launcher_elev_offset', { rot: [L.elevRad, 0, 0] }));

    const cradleSpine = makeMesh('launcher_cradle_frame', bakeConvexEdgeHighlight(makeRoundedBox(1.26 * S, 0.16 * S, 1.96 * S, 0.024 * S, 2, 2.5)), matTrim);
    cradleSpine.position.set(0, -0.18 * S, L.canisterCenterZ - 0.04 * S);
    launcherElevOffset.add(cradleSpine);

    for (const bandZ of [-0.48 * S, 0.42 * S, 1.24 * S]) {
        const band = makeMesh(`canister_clamp_band_${Math.round((bandZ + 1) * 100)}`, bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 1.06 * S, 0.11 * S, 0.02 * S, 2, 2.6)), matTrim);
        band.position.set(0, (L.canisterRowLowY + L.canisterRowHighY) * 0.5, bandZ);
        launcherElevOffset.add(band);
    }

    const exhaustConeGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.21 * S, 0.12 * S], [0.18 * S, 0.16 * S], [0, 0.16 * S]], lodSeg(12, 8));
    exhaustConeGeo.rotateX(-Math.PI * 0.5);

    const canisterCoords = [
        ['tl', L.canisterOffsetX, L.canisterRowHighY],
        ['tr', -L.canisterOffsetX, L.canisterRowHighY],
        ['bl', L.canisterOffsetX, L.canisterRowLowY],
        ['br', -L.canisterOffsetX, L.canisterRowLowY]
    ];
    let outerCanisterL = null;
    let outerCanisterR = null;
    for (const [cellTag, cx, cy] of canisterCoords) {
        const body = markNamedPart(makeMesh(`missile_canister_${cellTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.canisterW, L.canisterH, L.canisterLen, 0.03 * S, 2, 2.6)), matCanister));
        body.position.set(cx, cy, L.canisterCenterZ);
        launcherElevOffset.add(body);
        if (cellTag === 'tl') outerCanisterL = body;
        if (cellTag === 'tr') outerCanisterR = body;

        const frontFrame = makeMesh(`canister_front_bezel_${cellTag}`, makeRecessedPanel(L.canisterW * 0.92, L.canisterH * 0.90, 0.09 * S, 0.036 * S, 0.042 * S, 0.01 * S), matTrim);
        frontFrame.position.set(cx, cy, L.canisterCenterZ + L.canisterLen * 0.5 + 0.01 * S);
        launcherElevOffset.add(frontFrame);

        mountSurfaceDecal(`canister_blastcap_${cellTag}`, body, decalBlastCap, [L.canisterW * 0.72, L.canisterH * 0.72], {
            face: '+z', surfaceOffset: 0.056 * S, parent: launcherElevOffset
        });

        const rearNozzle = makeMesh(`canister_blast_nozzle_${cellTag}`, exhaustConeGeo, matMetal);
        rearNozzle.position.set(cx, cy, L.canisterCenterZ - L.canisterLen * 0.5 + 0.02 * S);
        launcherElevOffset.add(rearNozzle);
    }
    exhaustConeGeo.dispose();

    if (outerCanisterL) {
        mountSurfaceDecal('stencil_canister_l', outerCanisterL, decalSideStencil, [1.18 * S, 0.34 * S], {
            face: '+x', surfaceOffset: 0.005 * S, offsetUV: [0.06 * S, 0], parent: launcherElevOffset
        });
    }
    if (outerCanisterR) {
        mountSurfaceDecal('stencil_canister_r', outerCanisterR, decalSideStencil, [1.18 * S, 0.34 * S], {
            face: '-x', surfaceOffset: 0.005 * S, offsetUV: [-0.06 * S, 0], parent: launcherElevOffset
        });
    }

    const umbilicalBox = makeMesh('launcher_umbilical_box', makeRoundedBox(0.24 * S, 0.22 * S, 0.42 * S, 0.02 * S, 2, 2.5), matMetal);
    umbilicalBox.position.set(0.66 * S, L.canisterRowLowY, L.canisterCenterZ - 0.62 * S);
    launcherElevOffset.add(umbilicalBox);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `launcher_elev_piston_${tag}`,
            turret.turretYaw, [sgn * 0.66 * S, 0.14 * S, 0.56 * S],
            launcherElevOffset, [sgn * 0.66 * S, -0.18 * S, 0.96 * S],
            [0.052 * S, 0.032 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.5 }
        );
    }

    if (hasOutriggers) {
        const jackGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.42 * S], [0.044 * S, 0.44 * S], [0.044 * S, 0.68 * S], [0, 0.68 * S]], lodSeg(10, 8));
        const outriggerSpecs = [
            ['fl', 1, L.apuRearZ - 0.10 * S],
            ['fr', -1, L.apuRearZ - 0.10 * S],
            ['rl', 1, -L.halfLen + 0.16 * S],
            ['rr', -1, -L.halfLen + 0.16 * S]
        ];
        for (const [oTag, sgn, oz] of outriggerSpecs) {
            const beam = makeMesh(`outrigger_beam_${oTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.16 * S, 0.20 * S, 0.018 * S, 2, 2.5)), matBody);
            beam.position.set(sgn * (L.width * 0.5 + 0.18 * S), L.groundClearance + 0.24 * S, oz);
            const jack = makeMesh(`outrigger_jack_${oTag}`, jackGeo, matChrome);
            jack.position.set(sgn * (L.width * 0.5 + 0.38 * S), 0.06 * S, oz);
            const pad = makeMesh(`outrigger_footpad_${oTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.07 * S, 0.38 * S, 0.014 * S, 2, 2.5)), matHazard);
            pad.position.set(sgn * (L.width * 0.5 + 0.38 * S), 0.035 * S, oz);
            chassisPivot.add(beam, jack, pad);
            makeStrutBetween(`outrigger_brace_${oTag}`, [sgn * (L.width * 0.44), L.deckY - 0.06 * S, oz], [sgn * (L.width * 0.5 + 0.34 * S), L.groundClearance + 0.26 * S, oz], 0.036 * S, matTrim, { parent: chassisPivot });
        }
        jackGeo.dispose();
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.042 * S, 6, lodSeg(14, 10), Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axles = [
        ['f', L.frontAxleZ, true],
        ['m', L.midAxleZ, false],
        ['r', L.rearAxleZ, false]
    ];
    for (const [axleTag, zPos, canSteer] of axles) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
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
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matHazard });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.doorBotY + 0.34 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', launcherElevOffset, [0, (L.canisterRowLowY + L.canisterRowHighY) * 0.5, L.canisterCenterZ + L.canisterLen * 0.5 + 0.08 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });

    addAutoCollider(chassisPivot, { name: 'col_patriot_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(launcherElevOffset, { name: 'col_patriot_canisters', type: 'box', parentNode: launcherElevOffset, layer: 'vehicle' });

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