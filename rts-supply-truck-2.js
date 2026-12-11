// Asset: rts_supply_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'rts_supply_truck',
    name: 'RTS Supply Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'cargo_carrier'],
    sceneTags: ['vehicle', 'truck', 'rts', 'military', 'logistics', 'supply', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_convoy', options: ['olive_convoy', 'desert_sand', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.4, min: 4.0, max: 4.9, step: 0.15 },
        hasCargoCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Convoy', values: { colorway: 'olive_convoy', accentColor: '', chassisLength: 4.4, hasCargoCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Flatbed', values: { colorway: 'desert_sand', accentColor: '', chassisLength: 4.0, hasCargoCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Convoy Open', values: { colorway: 'olive_convoy', accentColor: '', chassisLength: 4.9, hasCargoCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Ops', values: { colorway: 'arctic_ops', accentColor: '#00E5FF', chassisLength: 4.45, hasCargoCanopy: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Supply Rig', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', chassisLength: 4.6, hasCargoCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_supply_depot', 'military_recon_jeep', 'tactical_fuel_tanker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_convoy', 'desert_sand', 'arctic_ops'], 'olive_convoy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.0, 4.9, 4.4);
    const hasCargoCanopy = options.hasCargoCanopy !== undefined ? Boolean(options.hasCargoCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasCargoCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_convoy: { body: '#4E5D46', tarp: '#7A7D62', trim: '#2A2F35', crate: '#8C6A43', rim: '#5E6856', caliper: '#D4A24C', light: '#FF9E2C', badge: '#E8D59E' },
        desert_sand: { body: '#C4A878', tarp: '#A88E63', trim: '#32302C', crate: '#7B5B3B', rim: '#8C7A5B', caliper: '#C93B4B', light: '#FF9E2C', badge: '#2A2F35' },
        arctic_ops: { body: '#D9E4EC', tarp: '#7B8FA1', trim: '#252D38', crate: '#607488', rim: '#9BA8B4', caliper: '#00B4D8', light: '#00E5FF', badge: '#1F2833' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_convoy;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = chassisLength * S;
    const rWheel = 0.40 * S;
    const frontAxleZ = len * 0.34;
    const rearAxleZ = -len * 0.37;
    const midAxleZ = rearAxleZ + 0.90 * S;
    const doorFrontZ = frontAxleZ - rWheel - 0.12 * S;
    const doorRearZ = doorFrontZ - 0.84 * S;
    const cabRearZ = doorRearZ - 0.14 * S;
    const bedFrontZ = cabRearZ - 0.08 * S;
    const bedRearZ = -len * 0.5 + 0.05 * S;

    const L = strictLayout({
        S,
        length: len,
        width: 2.02 * S,
        halfW: 1.01 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.06 * S,
        roofY: 1.78 * S,
        rWheel,
        tireW: 0.30 * S,
        trackHalfW: 0.89 * S,
        frontAxleZ,
        midAxleZ,
        rearAxleZ,
        doorFrontZ,
        doorRearZ,
        doorBotY: 0.46 * S,
        cabRearZ,
        bedFrontZ,
        bedRearZ,
        bedLen: bedFrontZ - bedRearZ,
        bedFloorY: 1.08 * S,
        bedWallH: 0.46 * S,
        bedHalfW: 0.98 * S,
        canopyTopY: 2.24 * S
    });

    const rl = roleProfile.roughnessLadder;
    const matBody = makeMat('mat_truck_body', 'primary_surface', { color: pal.body, roughness: Math.max(0.42, rl.armorOrPaint), metalness: 0.16, microKind: 'panel_lines' });
    const matTarp = makeMat('mat_truck_tarp', 'cloth_accent', { color: pal.tarp, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.12, microKind: 'metal' });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', { color: '#7D8792', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_truck_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matCrate = makeMat('mat_supply_crate', 'wood_natural', { color: pal.crate, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matDrum = makeMat('mat_fuel_drum', 'secondary_trim', { color: '#B8443A', roughness: 0.44, metalness: 0.22, microKind: 'metal' });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', { color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', { color: pal.rim, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', { color: '#68707A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.32, metalness: 0.20, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF4D2', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D2', emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: '#FFF4D2', dayEmissiveIntensity: 0.32, nightEmissive: '#FFF4D2', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalUnitMat = makeCanvasDecal('mat_decal_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.badge;
        ctx.fillStyle = pal.badge;
        ctx.lineWidth = 14;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 58);
        ctx.lineTo(w * 0.64, 152);
        ctx.lineTo(w * 0.36, 152);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUP-07', w * 0.5, h * 0.68, w - 90);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.04, transparent: true });

    const decalHazardMat = makeCanvasDecal('mat_decal_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252930';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A823';
        for (let x = -h; x < w + h; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 32, h);
            ctx.lineTo(x + 32 + h * 0.6, 0);
            ctx.lineTo(x + h * 0.6, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#252930';
        ctx.fillRect(w * 0.28, h * 0.16, w * 0.44, h * 0.68);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOGISTICS', w * 0.5, h * 0.52, w * 0.40);
    }, { width: 512, height: 128, roughness: 0.58, metalness: 0.06, transparent: false });

    const decalRoofMat = makeCanvasDecal('mat_decal_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.badge;
        ctx.fillStyle = pal.badge;
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillRect(w * 0.34, h * 0.44, w * 0.32, h * 0.12);
        ctx.fillRect(w * 0.44, h * 0.34, w * 0.12, h * 0.32);
    }, { width: 512, height: 512, roughness: 0.68, metalness: 0.04, transparent: true, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_convoy;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_tarp) matByName.mat_truck_tarp.color.set(p.tarp);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.trim);
        if (matByName.mat_supply_crate) matByName.mat_supply_crate.color.set(p.crate);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(lx);
            setDayEmissive(matByName.mat_truck_beacon, lx, 0.35);
            setNightEmissive(matByName.mat_truck_beacon, lx, 1.55);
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
        hoodSlopeDrop: 0.08 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: Math.max(0.75 * S, L.length * 0.5 - L.doorFrontZ),
        trunkLength: 0.10 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    // Front armored bumper, bullbar, winch & radiator grille
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.22 * S, 0.24 * S, 0.022 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.05 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.34 * S, 0.08 * S, 0.028 * S, 0.045 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.beltlineY - 0.30 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontBumper, frontGrille);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`grille_slat_${i + 1}`, makeRoundedBox(L.width * 0.46, 0.024 * S, 0.03 * S, 0.005 * S, 1, 2.4), matSteel);
        slat.position.set(0, L.beltlineY - (0.20 + i * 0.065) * S, L.length * 0.5 + 0.012 * S);
        chassisPivot.add(slat);
    }

    const winchGeo = makeLatheProfile([[0, -0.16 * S], [0.085 * S, -0.16 * S], [0.085 * S, -0.12 * S], [0.062 * S, -0.12 * S], [0.062 * S, 0.12 * S], [0.085 * S, 0.12 * S], [0.085 * S, 0.16 * S], [0, 0.16 * S]], 12);
    winchGeo.rotateZ(Math.PI * 0.5);
    const frontWinch = makeMesh('front_winch', winchGeo, matSteel);
    frontWinch.position.set(0, L.groundClearance + 0.22 * S, L.length * 0.5 + 0.12 * S);
    chassisPivot.add(frontWinch);
    winchGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bullPost = makeMesh(`bullbar_post_${tag}`, makeRoundedBox(0.055 * S, 0.36 * S, 0.065 * S, 0.012 * S, 1, 2.4), matTrim);
        bullPost.position.set(sgn * 0.44 * S, L.groundClearance + 0.36 * S, L.length * 0.5 + 0.12 * S);
        const towHook = makeMesh(`tow_hook_${tag}`, makeRoundedBox(0.06 * S, 0.09 * S, 0.09 * S, 0.015 * S, 1, 2.4), matBrass);
        towHook.position.set(sgn * 0.64 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.17 * S);
        chassisPivot.add(bullPost, towHook);
    }
    const bullBarTop = makeMesh('bullbar_crossbar', makeRoundedBox(0.94 * S, 0.055 * S, 0.055 * S, 0.014 * S, 1, 2.4), matTrim);
    bullBarTop.position.set(0, L.groundClearance + 0.52 * S, L.length * 0.5 + 0.12 * S);
    chassisPivot.add(bullBarTop);

    // Side running boards & underbody fuel tanks
    const tankGeo = makeLatheProfile([[0, -0.26 * S], [0.13 * S, -0.26 * S], [0.14 * S, -0.22 * S], [0.14 * S, 0.22 * S], [0.13 * S, 0.26 * S], [0, 0.26 * S]], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const step = makeMesh(`side_step_${tag}`, makeRoundedBox(0.18 * S, 0.055 * S, (L.doorFrontZ - L.doorRearZ) * 0.96, 0.012 * S, 1, 2.4), matTrim);
        step.position.set(sgn * (L.halfW + 0.03 * S), L.groundClearance + 0.10 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        const tank = makeMesh(`fuel_tank_${tag}`, tankGeo, matTrim);
        tank.position.set(sgn * (L.halfW - 0.18 * S), L.groundClearance + 0.18 * S, (L.cabRearZ + L.midAxleZ + L.rWheel) * 0.5);
        chassisPivot.add(step, tank);
    }
    tankGeo.dispose();

    // Cab Greenhouse, Articulated Doors, Mirrors & Interior
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.halfW * 0.94,
        roofHalfW: L.halfW * 0.84,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.06 * S,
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
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_unit_decal_${side}`, door.outerPanel, decalUnitMat, [0.46 * S, 0.23 * S], {
            face: side === 'l' ? '+x' : '-x',
            surfaceOffset: 0.005 * S,
            conformToSurface: 'auto',
            parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S,
        hudColor: lightHex
    }, { trim: matTrim });

    // Cab roof hatch, convoy beacon & visor brow (RTS top-down detail)
    const cabRoofCenterZ = (L.doorFrontZ - 0.22 * S + L.cabRearZ + 0.06 * S) * 0.5;
    const sunVisor = makeMesh('cab_sun_visor', makeRoundedBox(L.width * 0.82, 0.05 * S, 0.18 * S, 0.012 * S, 1, 2.4), matTrim);
    sunVisor.position.set(0, L.roofY - 0.02 * S, L.doorFrontZ - 0.16 * S);
    sunVisor.rotation.x = 0.22;
    const hatchRingGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.24 * S, 0.055 * S], [0.21 * S, 0.075 * S], [0, 0.075 * S]], 14);
    const roofHatch = makeMesh('cab_roof_hatch', hatchRingGeo, matBody);
    roofHatch.position.set(-0.24 * S, L.roofY - 0.01 * S, cabRoofCenterZ);
    hatchRingGeo.dispose();

    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.16 * S, 0.045 * S, 0.16 * S, 0.012 * S, 1, 2.4), matTrim);
    beaconBase.position.set(0.32 * S, L.roofY + 0.02 * S, cabRoofCenterZ + 0.10 * S);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.075 * S], [0.045 * S, 0.11 * S], [0, 0.115 * S]], 12);
    const beaconDome = makeMesh('roof_beacon_dome', beaconDomeGeo, matBeacon, false);
    beaconDome.position.set(0.32 * S, L.roofY + 0.04 * S, cabRoofCenterZ + 0.10 * S);
    beaconDomeGeo.dispose();
    chassisPivot.add(sunVisor, roofHatch, beaconBase, beaconDome);

    // Hero Asymmetry: Left vertical exhaust stack + Right radio whip antenna & side jerrycan rack
    const stackGeo = makeTaperedTube([
        [L.halfW - 0.08 * S, L.groundClearance + 0.38 * S, L.cabRearZ - 0.04 * S],
        [L.halfW + 0.04 * S, L.beltlineY, L.cabRearZ - 0.04 * S],
        [L.halfW + 0.04 * S, L.roofY + 0.34 * S, L.cabRearZ - 0.04 * S],
        [L.halfW + 0.12 * S, L.roofY + 0.42 * S, L.cabRearZ - 0.09 * S]
    ], [0.042 * S, 0.046 * S, 0.046 * S, 0.040 * S], 14, 10);
    const exhaustStack = makeMesh('exhaust_stack_l', stackGeo, matSteel);
    const heatShield = makeMesh('exhaust_heat_shield_l', makeRoundedBox(0.11 * S, 0.62 * S, 0.11 * S, 0.028 * S, 1, 2.4), matTrim);
    heatShield.position.set(L.halfW + 0.04 * S, L.beltlineY + 0.36 * S, L.cabRearZ - 0.04 * S);
    chassisPivot.add(exhaustStack, heatShield);
    stackGeo.dispose();

    const antennaBase = makeMesh('radio_antenna_base_r', makeRoundedBox(0.08 * S, 0.10 * S, 0.08 * S, 0.015 * S, 1, 2.4), matTrim);
    antennaBase.position.set(-L.halfW + 0.04 * S, L.roofY - 0.04 * S, L.cabRearZ + 0.06 * S);
    const antennaMast = makeMesh('radio_antenna_whip_r', makeTaperedTube([
        [-L.halfW + 0.04 * S, L.roofY, L.cabRearZ + 0.06 * S],
        [-L.halfW + 0.06 * S, L.roofY + 0.56 * S, L.cabRearZ + 0.02 * S],
        [-L.halfW + 0.08 * S, L.roofY + 1.02 * S, L.cabRearZ - 0.08 * S]
    ], [0.016 * S, 0.010 * S, 0.005 * S], 10, 6), matTrim);
    const antennaTip = makeMesh('radio_antenna_tip_r', makeRoundedBox(0.032 * S, 0.032 * S, 0.032 * S, 0.012 * S, 1, 2.4), matBeacon, false);
    antennaTip.position.set(-L.halfW + 0.08 * S, L.roofY + 1.02 * S, L.cabRearZ - 0.08 * S);
    chassisPivot.add(antennaBase, antennaMast, antennaTip);

    const jerryRack = makeMesh('jerrycan_rack_r', makeRoundedBox(0.16 * S, 0.28 * S, 0.44 * S, 0.014 * S, 1, 2.4), matTrim);
    jerryRack.position.set(-L.bedHalfW - 0.05 * S, L.bedFloorY + 0.16 * S, L.bedFrontZ - 0.34 * S);
    chassisPivot.add(jerryRack);
    for (let j = 0; j < 2; j++) {
        const can = makeMesh(`jerrycan_${j + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.34 * S, 0.18 * S, 0.022 * S, 2, 2.5)), matDrum);
        can.position.set(-L.bedHalfW - 0.06 * S, L.bedFloorY + 0.22 * S, L.bedFrontZ - (0.24 + j * 0.21) * S);
        chassisPivot.add(can);
    }

    // Rear Cargo Bed Floor, Sideboards, Headboard & Rear Bumper
    const bedCenterZ = (L.bedFrontZ + L.bedRearZ) * 0.5;
    const bedFloor = markNamedPart(makeMesh('cargo_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedHalfW * 2, 0.09 * S, L.bedLen, 0.016 * S, 2, 2.4)), matTrim));
    bedFloor.position.set(0, L.bedFloorY - 0.02 * S, bedCenterZ);
    const bedHeadboard = makeMesh('cargo_bed_headboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedHalfW * 2, L.bedWallH + 0.16 * S, 0.09 * S, 0.016 * S, 2, 2.4)), matBody);
    bedHeadboard.position.set(0, L.bedFloorY + (L.bedWallH + 0.16 * S) * 0.5 - 0.01 * S, L.bedFrontZ - 0.03 * S);
    chassisPivot.add(bedFloor, bedHeadboard);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = makeMesh(`cargo_bed_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.bedWallH, L.bedLen, 0.016 * S, 2, 2.4)), matBody);
        wall.position.set(sgn * (L.bedHalfW - 0.042 * S), L.bedFloorY + L.bedWallH * 0.5 - 0.01 * S, bedCenterZ);
        const topRail = makeMesh(`cargo_bed_rail_${tag}`, makeRoundedBox(0.105 * S, 0.055 * S, L.bedLen + 0.02 * S, 0.012 * S, 1, 2.4), matTrim);
        topRail.position.set(sgn * (L.bedHalfW - 0.042 * S), L.bedFloorY + L.bedWallH, bedCenterZ);
        chassisPivot.add(wall, topRail);
        for (let r = 0; r < 4; r++) {
            const zRib = L.bedRearZ + 0.18 * S + (L.bedLen - 0.36 * S) * (r / 3);
            const rib = makeMesh(`bed_rib_${tag}_${r + 1}`, makeRoundedBox(0.035 * S, L.bedWallH * 0.88, 0.065 * S, 0.008 * S, 1, 2.4), matTrim);
            rib.position.set(sgn * (L.bedHalfW + 0.005 * S), L.bedFloorY + L.bedWallH * 0.46, zRib);
            chassisPivot.add(rib);
        }
    }

    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.18 * S, 0.18 * S, 0.020 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.16 * S, -L.length * 0.5 - 0.02 * S);
    const rearPintle = makeMesh('rear_tow_pintle', makeRoundedBox(0.12 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.4), matSteel);
    rearPintle.position.set(0, L.groundClearance + 0.16 * S, -L.length * 0.5 - 0.14 * S);
    chassisPivot.add(rearBumper, rearPintle);

    // Articulated Rear Tailgate (drops down with openAmount)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY + 0.02 * S, L.bedRearZ + 0.02 * S], {
        role: 'cargo_tailgate', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 95] }, defaultOpenRatio: openAmount
    }));
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [openAmount * 1.48, 0, 0] });
    const tailgatePanel = makeMesh('cargo_tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedHalfW * 1.84, L.bedWallH * 0.94, 0.08 * S, 0.016 * S, 2, 2.4)), matBody);
    tailgatePanel.position.set(0, L.bedWallH * 0.47, 0);
    const tailgateHandle = makeMesh('tailgate_latch_bar', makeRoundedBox(0.46 * S, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.4), matSteel);
    tailgateHandle.position.set(0, L.bedWallH * 0.78, -0.045 * S);
    tailgateHost.add(tailgatePanel, tailgateHandle);
    mountSurfaceDecal('tailgate_hazard_decal', tailgatePanel, decalHazardMat, [L.bedHalfW * 1.48, 0.18 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        offsetUV: [0, -0.05 * S],
        conformToSurface: 'auto',
        parent: tailgateHost
    });

    // Supply Cargo Loadout (Crates, Fuel Drums & Tactical Comms Case)
    const crateSpecs = [
        { x: 0.38 * S, y: L.bedFloorY + 0.24 * S, z: L.bedFrontZ - 0.44 * S, w: 0.68 * S, h: 0.44 * S, d: 0.56 * S, ry: 0.03 },
        { x: -0.36 * S, y: L.bedFloorY + 0.24 * S, z: L.bedFrontZ - 0.48 * S, w: 0.64 * S, h: 0.44 * S, d: 0.58 * S, ry: -0.04 },
        { x: 0.34 * S, y: L.bedFloorY + 0.22 * S, z: L.bedRearZ + 0.48 * S, w: 0.62 * S, h: 0.40 * S, d: 0.54 * S, ry: -0.02 },
        { x: 0.04 * S, y: L.bedFloorY + 0.64 * S, z: L.bedFrontZ - 0.50 * S, w: 0.72 * S, h: 0.38 * S, d: 0.52 * S, ry: 0.05 }
    ];
    crateSpecs.forEach((c, idx) => {
        const crate = makeMesh(`supply_crate_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(c.w, c.h, c.d, 0.022 * S, 2, 2.4)), matCrate);
        crate.position.set(c.x, c.y, c.z);
        crate.rotation.y = c.ry;
        const strap = makeMesh(`supply_crate_strap_${idx + 1}`, makeRoundedBox(c.w + 0.02 * S, 0.055 * S, c.d + 0.02 * S, 0.01 * S, 1, 2.4), matTrim);
        strap.position.set(c.x, c.y, c.z);
        strap.rotation.y = c.ry;
        chassisPivot.add(crate, strap);
    });

    const drumGeo = makeLatheProfile([
        [0, 0], [0.21 * S, 0], [0.22 * S, 0.04 * S], [0.205 * S, 0.16 * S], [0.225 * S, 0.20 * S],
        [0.205 * S, 0.24 * S], [0.205 * S, 0.40 * S], [0.225 * S, 0.44 * S], [0.205 * S, 0.48 * S],
        [0.22 * S, 0.60 * S], [0.21 * S, 0.64 * S], [0, 0.64 * S]
    ], 14);
    for (let d = 0; d < 2; d++) {
        const drum = makeMesh(`fuel_drum_${d + 1}`, drumGeo, matDrum);
        drum.position.set((-0.44 + d * 0.06) * S, L.bedFloorY + 0.01 * S, L.bedRearZ + (0.36 + d * 0.46) * S);
        chassisPivot.add(drum);
    }
    drumGeo.dispose();

    const commsCase = makeMesh('tactical_comms_case', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.26 * S, 0.34 * S, 0.02 * S, 2, 2.5)), matTrim);
    commsCase.position.set(0.32 * S, L.bedFloorY + 0.54 * S, L.bedRearZ + 0.48 * S);
    const commsLed = makeMesh('comms_case_led', makeRoundedBox(0.07 * S, 0.026 * S, 0.02 * S, 0.006 * S, 1, 2.4), matBeacon, false);
    commsLed.position.set(0.32 * S, L.bedFloorY + 0.58 * S, L.bedRearZ + 0.30 * S);
    chassisPivot.add(commsCase, commsLed);

    // Structure Knob: Ribbed Canvas Cargo Canopy vs. Open-Bed Tactical Gantry
    if (hasCargoCanopy) {
        const archHalfW = L.bedHalfW - 0.04 * S;
        const archBaseY = L.bedFloorY + L.bedWallH - 0.02 * S;
        const archRise = L.canopyTopY - archBaseY;
        const bowProfile = [];
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * (i / 10);
            const px = Math.cos(ang) * archHalfW;
            const py = Math.sin(ang) * archRise;
            bowProfile.push([px, py]);
        }
        const tarpCrossSection = [];
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * (i / 10);
            tarpCrossSection.push([Math.cos(ang) * (archHalfW + 0.03 * S), Math.sin(ang) * (archRise + 0.035 * S)]);
        }
        tarpCrossSection.push([-(archHalfW - 0.04 * S), 0.0]);
        tarpCrossSection.push([(archHalfW - 0.04 * S), 0.0]);

        const canopyPts = [
            [0, archBaseY, L.bedRearZ + 0.04 * S],
            [0, archBaseY, bedCenterZ],
            [0, archBaseY, L.bedFrontZ - 0.04 * S]
        ];
        const tarpGeo = makeLoftSurface(canopyPts, [
            { t: 0, profile: tarpCrossSection, scaleX: 0.99, scaleY: 0.98 },
            { t: 0.5, profile: tarpCrossSection, scaleX: 1.0, scaleY: 1.0 },
            { t: 1, profile: tarpCrossSection, scaleX: 0.99, scaleY: 0.98 }
        ], { tubularSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
        const cargoTarp = markNamedPart(makeMesh('cargo_canopy_tarp', tarpGeo, matTarp));
        chassisPivot.add(cargoTarp);
        tarpGeo.dispose();

        for (let b = 0; b < 4; b++) {
            const zBow = L.bedRearZ + 0.08 * S + (L.bedLen - 0.16 * S) * (b / 3);
            const bowPts = bowProfile.map(([px, py]) => [px, archBaseY + py, zBow]);
            const bow = makeMesh(`canopy_bow_${b + 1}`, makeTaperedTube(bowPts, 0.026 * S, 12, 6), matSteel);
            chassisPivot.add(bow);
        }

        mountSurfaceDecal('canopy_top_id_decal', cargoTarp, decalRoofMat, [0.92 * S, 0.92 * S], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.006 * S,
            conformToSurface: 'auto',
            parent: chassisPivot
        });
    } else {
        const gantryY = L.roofY + 0.08 * S;
        const gantryZ = L.bedFrontZ - 0.12 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`gantry_post_${tag}`, [sgn * (L.bedHalfW - 0.06 * S), L.bedFloorY + L.bedWallH - 0.04 * S, gantryZ], [sgn * (L.bedHalfW - 0.12 * S), gantryY, gantryZ], 0.038 * S, matTrim, { parent: chassisPivot });
            makeStrutBetween(`gantry_brace_${tag}`, [sgn * (L.bedHalfW - 0.06 * S), L.bedFloorY + L.bedWallH - 0.02 * S, gantryZ - 0.42 * S], [sgn * (L.bedHalfW - 0.12 * S), gantryY - 0.04 * S, gantryZ], 0.028 * S, matTrim, { parent: chassisPivot });
            const workLamp = makeMesh(`gantry_work_light_${tag}`, makeRoundedBox(0.16 * S, 0.10 * S, 0.09 * S, 0.015 * S, 1, 2.4), matTrim);
            workLamp.position.set(sgn * 0.48 * S, gantryY + 0.07 * S, gantryZ - 0.03 * S);
            const workLens = makeMesh(`gantry_work_lens_${tag}`, makeRoundedBox(0.12 * S, 0.065 * S, 0.025 * S, 0.008 * S, 1, 2.4), matHeadlight, false);
            workLens.position.set(sgn * 0.48 * S, gantryY + 0.07 * S, gantryZ - 0.075 * S);
            chassisPivot.add(workLamp, workLens);
        }
        makeStrutBetween('gantry_top_bar', [-(L.bedHalfW - 0.10 * S), gantryY, gantryZ], [L.bedHalfW - 0.10 * S, gantryY, gantryZ], 0.040 * S, matTrim, { parent: chassisPivot });
    }

    // Headlights & Taillights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.28 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, hlY, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.10 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, hlY, L.length * 0.5 + 0.018 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.12 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.groundClearance + 0.16 * S, -L.length * 0.5 - 0.08 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.07 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.74 * S, L.groundClearance + 0.16 * S, -L.length * 0.5 - 0.112 * S);

        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(0.32 * S, 0.26 * S, 0.025 * S, 0.006 * S, 1, 2.4), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.02 * S, L.rearAxleZ - L.rWheel - 0.06 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens, mudflap);
    }

    // 6x6 Axles, Fender Flares & Articulated Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.040 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleList = [
        ['f', L.frontAxleZ, true],
        ['m', L.midAxleZ, false],
        ['r', L.rearAxleZ, false]
    ];
    for (const [axleTag, zPos, canSteer] of axleList) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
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

    // Sockets & Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.40 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.bedFloorY + 0.04 * S, L.bedFrontZ - 0.50 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.bedFloorY + 0.04 * S, L.bedRearZ + 0.52 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', chassisPivot, [-0.24 * S, L.roofY + 0.07 * S, cabRoofCenterZ], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_rts_supply_truck', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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