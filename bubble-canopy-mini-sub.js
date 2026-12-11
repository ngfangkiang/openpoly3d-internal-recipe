// Asset: bubble_canopy_mini_sub | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Submersible hero vehicle: panoramic acrylic bubble dome, openable conning hatch + hydraulic strut,
// twin ballast pontoons, vectored thrusters, shrouded rear prop, and articulated manipulator arm.

export const meta = {
    id: 'bubble_canopy_mini_sub',
    name: 'Bubble Canopy Mini Sub',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_hatch', 'articulated_arm'],
    sceneTags: ['vehicle', 'submarine', 'underwater', 'research', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'expedition_yellow', options: ['expedition_yellow', 'arctic_research', 'abyssal_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 3.4, min: 3.0, max: 3.9, step: 0.15 },
        hasManipulatorArm: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Expedition Yellow', values: { colorway: 'expedition_yellow', accentColor: '', hullLength: 3.4, hasManipulatorArm: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout', values: { colorway: 'arctic_research', accentColor: '', hullLength: 3.0, hasManipulatorArm: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Research Open', values: { colorway: 'expedition_yellow', accentColor: '', hullLength: 3.9, hasManipulatorArm: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Abyssal Night Dive', values: { colorway: 'abyssal_orange', accentColor: '#00E5FF', hullLength: 3.55, hasManipulatorArm: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Hatch Open', values: { colorway: 'arctic_research', accentColor: '#FF9E2C', hullLength: 3.25, hasManipulatorArm: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['deep_sea_dock_crane', 'underwater_research_pod', 'diver_vinyl_pilot', 'coral_reef_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['expedition_yellow', 'arctic_research', 'abyssal_orange'], 'expedition_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.0, 3.9, 3.4);
    const hasManipulatorArm = options.hasManipulatorArm !== undefined ? Boolean(options.hasManipulatorArm) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasManipulatorArm, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        expedition_yellow: { hull: '#F2B705', secondary: '#262C36', tank: '#E59A00', brass: '#D4A24C', light: '#FFF1B8', buoy: '#E84A27' },
        arctic_research: { hull: '#EEF5FB', secondary: '#243040', tank: '#2F6FD6', brass: '#B8C4D0', light: '#00E5FF', buoy: '#E85D2A' },
        abyssal_orange: { hull: '#E85D2A', secondary: '#1F242C', tank: '#3A414A', brass: '#D4A24C', light: '#00E5FF', buoy: '#F2B705' }
    };
    const pal = PALETTES[colorway] || PALETTES.expedition_yellow;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = hullLength * S;
    const rBubble = 0.72 * S;
    const hullCenterY = 1.04 * S;
    const bubbleZ = len * 0.21;
    const rearTipZ = -len * 0.50;
    const aftFrontZ = bubbleZ - 0.14 * S;
    const aftHullLen = aftFrontZ - rearTipZ;
    const hatchZ = bubbleZ - 0.06 * S;
    const hatchY = hullCenterY + rBubble + 0.13 * S;
    const rHatch = 0.34 * S;

    const L = strictLayout({
        S, len, rBubble, hullCenterY, bubbleZ, rearTipZ, aftFrontZ, aftHullLen,
        hatchZ, hatchY, rHatch,
        rHull: 0.74 * S,
        skidHalfX: 0.78 * S,
        skidY: 0.065 * S,
        skidLen: len * 0.62,
        skidZCenter: -0.04 * S,
        tankHalfX: 0.76 * S,
        tankY: 0.56 * S,
        rTank: 0.235 * S,
        tankLen: len * 0.54,
        tankZCenter: -0.08 * S,
        thrusterX: 0.96 * S,
        thrusterY: hullCenterY + 0.05 * S,
        thrusterZ: -len * 0.15,
        rProp: 0.24 * S,
        rThruster: 0.17 * S,
        hasManipulatorArm: hasManipulatorArm ? 1 : 0,
        openRad: openAmount * (72 * Math.PI / 180)
    });

    const matHull = makeMat('mat_sub_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.26, metalness: 0.14, hdrClearcoat: 0.72,
        weathering: roleProfile.weatheringPreset
    });
    const matTank = makeMat('mat_sub_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.30, metalness: 0.16, hdrClearcoat: 0.55
    });
    const matTrim = makeMat('mat_sub_trim', 'secondary_trim', {
        color: pal.secondary, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_sub_frame', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_sub_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_sub_chrome', 'metal_hardware', {
        color: '#CFD8E2', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBuoy = makeMat('mat_sub_buoy', 'cloth_accent', {
        color: pal.buoy, roughness: 0.44, metalness: 0.04
    });
    const matSeat = makeMat('mat_sub_seat', 'cloth_accent', {
        color: '#384250', roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_sub_glass', 'glass_clear', {
        color: '#9BE0FA', roughness: 0.08, metalness: 0.12, hdrClearcoat: 0.95,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_sub_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_sub_nav_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_sub_nav_green', 'emissive_core', {
        color: '#2EE87A', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE87A', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#2EE87A', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE87A', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const matLivery = makeCanvasDecal('mat_sub_livery', (ctx, w, h) => {
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, 24);
        ctx.fillRect(0, h - 24, w, 24);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 36, w - 36, h - 72);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DSV-07', w * 0.5, h * 0.44, w - 80);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('DEPTH 1000M · RESEARCH', w * 0.5, h * 0.72, w - 80);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08, transparent: false });

    const matSonarMfd = makeCanvasDecal('mat_sub_sonar_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#081822';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.34;
        const cy = h * 0.5;
        const rRad = h * 0.38;
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        for (const frac of [0.33, 0.66, 1.0]) {
            ctx.beginPath();
            ctx.arc(cx, cy, rRad * frac, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx - rRad, cy);
        ctx.lineTo(cx + rRad, cy);
        ctx.moveTo(cx, cy - rRad);
        ctx.lineTo(cx, cy + rRad);
        ctx.stroke();
        ctx.fillStyle = 'rgba(0, 229, 255, 0.24)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, rRad, -Math.PI * 0.42, -Math.PI * 0.12);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx + rRad * 0.42, cy - rRad * 0.32, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('DEP  342M', w * 0.64, h * 0.28, w * 0.32);
        ctx.fillText('O2   98%', w * 0.64, h * 0.48, w * 0.32);
        ctx.fillText('BAT  87%', w * 0.64, h * 0.68, w * 0.32);
        ctx.fillStyle = '#2EE87A';
        ctx.fillText('TRIM OK', w * 0.64, h * 0.86, w * 0.32);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.expedition_yellow;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_sub_hull) matByName.mat_sub_hull.color.set(p.hull);
        if (matByName.mat_sub_tank) matByName.mat_sub_tank.color.set(p.tank);
        if (matByName.mat_sub_trim) matByName.mat_sub_trim.color.set(p.secondary);
        if (matByName.mat_sub_brass) matByName.mat_sub_brass.color.set(p.brass);
        if (matByName.mat_sub_buoy) matByName.mat_sub_buoy.color.set(p.buoy);
        if (matByName.mat_sub_light) {
            matByName.mat_sub_light.color.set(lx);
            setDayEmissive(matByName.mat_sub_light, lx, 0.35);
            setNightEmissive(matByName.mat_sub_light, lx, 1.65);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-180, 180], z: [-18, 18] }
    }));

    // 1. Aft Teardrop Pressure Hull (+Y lathe rotated +PI/2 around X -> +Z)
    const aftPts = [
        [0, 0],
        [0.14 * S, 0.03 * S],
        [0.24 * S, L.aftHullLen * 0.14],
        [0.44 * S, L.aftHullLen * 0.34],
        [0.64 * S, L.aftHullLen * 0.58],
        [L.rHull, L.aftHullLen * 0.84],
        [L.rHull * 0.99, L.aftHullLen],
        [0, L.aftHullLen]
    ];
    const aftHullGeo = makeLatheProfile(aftPts, 22);
    aftHullGeo.rotateX(Math.PI * 0.5);
    const aftHull = markNamedPart(makeMesh('aft_pressure_hull', aftHullGeo, matHull));
    aftHull.position.set(0, L.hullCenterY, L.rearTipZ);
    fuselagePivot.add(aftHull);
    aftHullGeo.dispose();

    // Heavy bolted titanium pressure flange ring where bubble meets hull
    const flangeGeo = new THREE.TorusGeometry(L.rBubble * 0.99, 0.055 * S, 10, 26);
    const flangeRing = makeMesh('bubble_flange_ring', flangeGeo, matFrame);
    flangeRing.position.set(0, L.hullCenterY, L.aftFrontZ + 0.02 * S);
    fuselagePivot.add(flangeRing);
    flangeGeo.dispose();

    // Circumferential pressure bolts on flange
    const boltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.028 * S], [0.014 * S, 0.038 * S], [0, 0.038 * S]], 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const bolt = makeMesh(`flange_bolt_${i}`, boltGeo, matChrome, false);
        bolt.position.set(
            Math.cos(ang) * L.rBubble * 0.99,
            L.hullCenterY + Math.sin(ang) * L.rBubble * 0.99,
            L.aftFrontZ + 0.055 * S
        );
        fuselagePivot.add(bolt);
    }
    boltGeo.dispose();

    // Keel battery belly pod & lower hull fairing
    const keelPod = makeMesh('keel_battery_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.34 * S, L.len * 0.44, 0.07 * S, 2, 2.4)), matTrim);
    keelPod.position.set(0, 0.39 * S, -0.08 * S);
    fuselagePivot.add(keelPod);

    // 2. Panoramic Acrylic Bubble Canopy (sphere open at crown hatch collar)
    const domePts = [];
    const domeSegs = 16;
    const maxElev = 62 * Math.PI / 180;
    const minElev = -82 * Math.PI / 180;
    for (let i = 0; i <= domeSegs; i++) {
        const u = i / domeSegs;
        const el = minElev + u * (maxElev - minElev);
        domePts.push([Math.cos(el) * L.rBubble, Math.sin(el) * L.rBubble]);
    }
    const domeGeo = makeLatheProfile(domePts, 28);
    const bubbleCanopy = markNamedPart(makeMesh('bubble_canopy_glass', domeGeo, matGlass, false));
    bubbleCanopy.position.set(0, L.hullCenterY, L.bubbleZ);
    bubbleCanopy.renderOrder = 4;
    fuselagePivot.add(bubbleCanopy);
    domeGeo.dispose();

    // Lower forward chin cradle protecting the bottom of the bubble
    const chinCradle = makeMesh('bubble_chin_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.22 * S, 0.96 * S, 0.08 * S, 2, 2.4)), matHull);
    chinCradle.position.set(0, L.hullCenterY - L.rBubble * 0.86, L.bubbleZ - 0.06 * S);
    fuselagePivot.add(chinCradle);

    // 3. Detailed Pilot Cockpit Interior (visible through crystal-clear bubble)
    const floorY = L.hullCenterY - L.rBubble * 0.56;
    const cabinFloor = makeMesh('cabin_floor_deck', makeRoundedBox(0.86 * S, 0.08 * S, 0.92 * S, 0.03 * S, 2, 2.4), matTrim);
    cabinFloor.position.set(0, floorY, L.bubbleZ + 0.02 * S);
    fuselagePivot.add(cabinFloor);

    const rearBulkhead = makeMesh('cabin_rear_bulkhead', makeLatheProfile([[0, 0], [L.rBubble * 0.86, 0], [L.rBubble * 0.86, 0.08 * S], [0, 0.08 * S]], 18), matTrim);
    rearBulkhead.rotation.x = Math.PI * 0.5;
    rearBulkhead.position.set(0, L.hullCenterY, L.aftFrontZ + 0.01 * S);
    fuselagePivot.add(rearBulkhead);

    // Pilot bucket seat
    const seatBaseY = floorY + 0.14 * S;
    const seatZ = L.bubbleZ - 0.08 * S;
    const seatPedestal = makeMesh('pilot_seat_pedestal', makeRoundedBox(0.28 * S, 0.14 * S, 0.28 * S, 0.02 * S, 1, 2.4), matFrame);
    seatPedestal.position.set(0, floorY + 0.07 * S, seatZ);
    const seatPan = makeMesh('pilot_seat_pan', makeRoundedBox(0.46 * S, 0.09 * S, 0.44 * S, 0.03 * S, 2, 2.4), matSeat);
    seatPan.position.set(0, seatBaseY, seatZ + 0.04 * S);
    const seatBack = makeMesh('pilot_seat_back', makeRoundedBox(0.44 * S, 0.52 * S, 0.09 * S, 0.03 * S, 2, 2.4), matSeat);
    seatBack.position.set(0, seatBaseY + 0.27 * S, seatZ - 0.15 * S);
    seatBack.rotation.x = -0.14;
    const seatHeadrest = makeMesh('pilot_seat_headrest', makeRoundedBox(0.26 * S, 0.16 * S, 0.08 * S, 0.03 * S, 2, 2.4), matSeat);
    seatHeadrest.position.set(0, seatBaseY + 0.58 * S, seatZ - 0.19 * S);
    fuselagePivot.add(seatPedestal, seatPan, seatBack, seatHeadrest);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armrest = makeMesh(`seat_armrest_${tag}`, makeRoundedBox(0.08 * S, 0.06 * S, 0.36 * S, 0.02 * S, 1, 2.4), matFrame);
        armrest.position.set(sgn * 0.25 * S, seatBaseY + 0.16 * S, seatZ + 0.04 * S);
        fuselagePivot.add(armrest);
    }
    const joystick = makeMesh('pilot_joystick', makeTaperedTube([[0, 0, 0], [0, 0.14 * S, 0.03 * S]], [0.018 * S, 0.024 * S], 6, 8), matFrame);
    joystick.position.set(-0.25 * S, seatBaseY + 0.18 * S, seatZ + 0.18 * S);
    fuselagePivot.add(joystick);

    // Front instrument console + 512px Sonar MFD
    const consoleMesh = makeMesh('cockpit_console', makeRoundedBox(0.56 * S, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.4), matFrame);
    consoleMesh.position.set(0, floorY + 0.24 * S, L.bubbleZ + 0.42 * S);
    consoleMesh.rotation.x = -0.34;
    fuselagePivot.add(consoleMesh);
    mountSurfaceDecal('sonar_mfd_decal', consoleMesh, matSonarMfd, [0.44 * S, 0.18 * S], {
        face: '-z', surfaceOffset: 0.005 * S, conformToSurface: false
    });

    // 4. Dorsal Conning Collar + Articulated Hatch Pivot + Telescoping Actuator
    const collarPts = [
        [0, 0],
        [L.rHatch * 1.24, 0],
        [L.rHatch * 1.18, 0.12 * S],
        [L.rHatch * 1.06, 0.22 * S],
        [L.rHatch * 0.90, 0.22 * S],
        [L.rHatch * 0.90, 0.04 * S],
        [0, 0.04 * S]
    ];
    const collarGeo = makeLatheProfile(collarPts, 20);
    const conningCollar = markNamedPart(makeMesh('conning_hatch_collar', collarGeo, matHull));
    conningCollar.position.set(0, L.hatchY - 0.20 * S, L.hatchZ);
    fuselagePivot.add(conningCollar);
    collarGeo.dispose();

    const hatchHingeZ = L.hatchZ - L.rHatch * 1.04;
    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', fuselagePivot, [0, L.hatchY, hatchHingeZ], {
        role: 'hatch_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-L.openRad, 0, 0] });

    const lidPts = [
        [0, 0],
        [L.rHatch * 1.04, 0],
        [L.rHatch * 1.04, 0.055 * S],
        [L.rHatch * 0.86, 0.125 * S],
        [L.rHatch * 0.45, 0.165 * S],
        [0, 0.175 * S]
    ];
    const lidGeo = makeLatheProfile(lidPts, 20);
    const hatchLid = markNamedPart(makeMesh('conning_hatch_lid', lidGeo, matHull));
    hatchLid.position.set(0, 0, L.rHatch * 1.04);
    hatchOffset.add(hatchLid);
    lidGeo.dispose();

    const hatchWheelRing = makeMesh('hatch_lock_wheel', new THREE.TorusGeometry(0.11 * S, 0.016 * S, 6, 14), matBrass);
    hatchWheelRing.rotation.x = Math.PI * 0.5;
    hatchWheelRing.position.set(0, 0.20 * S, L.rHatch * 1.04);
    hatchOffset.add(hatchWheelRing);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        makeStrutBetween(`hatch_spoke_${i}`, [0, 0.18 * S, L.rHatch * 1.04], [Math.cos(a) * 0.11 * S, 0.20 * S, L.rHatch * 1.04 + Math.sin(a) * 0.11 * S], 0.011 * S, matBrass, { parent: hatchOffset, embed: 0.01 * S });
    }
    const hingeKnuckle = makeMesh('hatch_hinge_knuckle', makeRoundedBox(0.22 * S, 0.07 * S, 0.08 * S, 0.018 * S, 1, 2.4), matFrame);
    hingeKnuckle.position.set(0, 0.01 * S, 0);
    hatchOffset.add(hingeKnuckle);

    buildTelescopingPiston(
        'hatch_actuator',
        fuselagePivot, [L.rHatch * 0.92, L.hatchY - 0.16 * S, L.hatchZ + 0.06 * S],
        hatchOffset, [L.rHatch * 0.92, 0.02 * S, L.rHatch * 1.04 + 0.06 * S],
        [0.020 * S, 0.012 * S],
        { cylinder: matFrame, rod: matChrome },
        { maxStrokeRatio: 2.3 }
    );

    // 5. Twin Ballast Saddle Tanks, Livery Plates & Tubular Landing Skids
    const tankPts = [
        [0, 0],
        [L.rTank * 0.65, 0.06 * S],
        [L.rTank, 0.22 * S],
        [L.rTank, L.tankLen - 0.22 * S],
        [L.rTank * 0.65, L.tankLen - 0.06 * S],
        [0, L.tankLen]
    ];
    const tankGeo = makeLatheProfile(tankPts, 16);
    tankGeo.rotateX(Math.PI * 0.5);
    const bandGeo = new THREE.TorusGeometry(L.rTank + 0.012 * S, 0.022 * S, 6, 16);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.tankHalfX;
        const sx = sgn * L.skidHalfX;

        const tank = markNamedPart(makeMesh(`ballast_tank_${tag}`, tankGeo, matTank));
        tank.position.set(tx, L.tankY, L.tankZCenter - L.tankLen * 0.5);
        fuselagePivot.add(tank);

        for (const [bIdx, bz] of [-0.30, 0.0, 0.30].entries()) {
            const band = makeMesh(`tank_band_${tag}_${bIdx}`, bandGeo, matFrame);
            band.position.set(tx, L.tankY, L.tankZCenter + bz * L.tankLen);
            fuselagePivot.add(band);
        }

        // Flat chamfered livery badge mounted outboard on tank flank
        const badgePlate = makeMesh(`livery_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.24 * S, 0.52 * S, 0.01 * S, 1, 2.4)), matFrame);
        badgePlate.position.set(tx + sgn * (L.rTank + 0.008 * S), L.tankY + 0.01 * S, L.tankZCenter);
        fuselagePivot.add(badgePlate);
        mountSurfaceDecal(`livery_decal_${tag}`, badgePlate, matLivery, [0.46 * S, 0.21 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, conformToSurface: false
        });

        // Curved ski-tip tubular landing skid
        const skidPts = [
            [sx, L.skidY + 0.06 * S, L.skidZCenter - L.skidLen * 0.54],
            [sx, L.skidY, L.skidZCenter - L.skidLen * 0.42],
            [sx, L.skidY, L.skidZCenter + L.skidLen * 0.38],
            [sx, L.skidY + 0.14 * S, L.skidZCenter + L.skidLen * 0.56]
        ];
        const skid = markNamedPart(makeMesh(`landing_skid_${tag}`, makeTaperedTube(skidPts, [0.046 * S, 0.056 * S, 0.056 * S, 0.042 * S], 14, 10), matTrim));
        fuselagePivot.add(skid);

        // Heavy struts bridging skid -> ballast tank -> pressure hull
        for (const [sIdx, szFrac] of [-0.28, 0.24].entries()) {
            const sz = L.skidZCenter + szFrac * L.skidLen;
            makeStrutBetween(`skid_leg_${tag}_${sIdx}`, [sx, L.skidY, sz], [tx, L.tankY - L.rTank * 0.5, sz], 0.042 * S, matFrame, { parent: fuselagePivot, embed: 0.03 * S });
            makeStrutBetween(`tank_brace_${tag}_${sIdx}`, [tx - sgn * L.rTank * 0.5, L.tankY + 0.06 * S, sz], [sgn * 0.34 * S, L.hullCenterY - 0.36 * S, sz], 0.048 * S, matFrame, { parent: fuselagePivot, embed: 0.04 * S });
        }
    }
    tankGeo.dispose();
    bandGeo.dispose();

    // Crossbeams linking left & right skids
    makeStrutBetween('skid_crossbar_front', [-L.skidHalfX, L.skidY + 0.02 * S, L.skidZCenter + L.skidLen * 0.34], [L.skidHalfX, L.skidY + 0.02 * S, L.skidZCenter + L.skidLen * 0.34], 0.036 * S, matFrame, { parent: fuselagePivot, embed: 0.03 * S });
    makeStrutBetween('skid_crossbar_rear', [-L.skidHalfX, L.skidY + 0.02 * S, L.skidZCenter - L.skidLen * 0.36], [L.skidHalfX, L.skidY + 0.02 * S, L.skidZCenter - L.skidLen * 0.36], 0.036 * S, matFrame, { parent: fuselagePivot, embed: 0.03 * S });

    // 6. Dual Side-Mounted Vectored Thruster Pods
    const ductThrusterPts = [
        [L.rThruster + 0.032 * S, -0.14 * S],
        [L.rThruster + 0.042 * S, 0.0],
        [L.rThruster + 0.032 * S, 0.14 * S],
        [L.rThruster, 0.13 * S],
        [L.rThruster - 0.008 * S, 0.0],
        [L.rThruster, -0.13 * S],
        [L.rThruster + 0.032 * S, -0.14 * S]
    ];
    const thrusterDuctGeo = makeLatheProfile(ductThrusterPts, 16);
    thrusterDuctGeo.rotateX(Math.PI * 0.5);
    const miniBladePts = [[0, 0], [0.055 * S, 0.03 * S], [0.045 * S, L.rThruster * 0.88], [0.006 * S, L.rThruster * 0.92], [-0.012 * S, 0.03 * S]];
    const miniBladeGeo = makeBeveledExtrude(miniBladePts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `thruster_pylon_${tag}`,
            [sgn * 0.52 * S, L.thrusterY, L.thrusterZ],
            [sgn * (L.thrusterX - L.rThruster * 0.6), L.thrusterY, L.thrusterZ],
            0.055 * S, matFrame, { parent: fuselagePivot, embed: 0.04 * S }
        );
        const navLamp = makeMesh(`nav_strobe_${tag}`, makeRoundedBox(0.055 * S, 0.045 * S, 0.075 * S, 0.012 * S, 1, 2.4), sgn > 0 ? matNavRed : matNavGreen, false);
        navLamp.position.set(sgn * (L.thrusterX - L.rThruster - 0.04 * S), L.thrusterY + 0.068 * S, L.thrusterZ + 0.02 * S);
        fuselagePivot.add(navLamp);

        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${tag}_pivot`, fuselagePivot, [sgn * L.thrusterX, L.thrusterY, L.thrusterZ], {
            role: 'vectored_thruster', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-90, 90] }
        }));
        tPivot.add(makeMesh(`thruster_duct_${tag}`, thrusterDuctGeo, matHull));
        const tHub = makeMesh(`thruster_hub_${tag}`, makeLatheProfile([[0, -0.10 * S], [0.048 * S, -0.07 * S], [0.052 * S, 0.07 * S], [0, 0.11 * S]], 10), matFrame);
        tHub.rotation.x = Math.PI * 0.5;
        tPivot.add(tHub);
        for (let b = 0; b < 3; b++) {
            const blade = makeMesh(`thruster_blade_${tag}_${b}`, miniBladeGeo, matBrass);
            blade.rotation.z = (b / 3) * Math.PI * 2;
            blade.rotation.x = 0.28;
            tPivot.add(blade);
        }
        const glowRing = makeMesh(`thruster_glow_${tag}`, new THREE.TorusGeometry(L.rThruster * 0.82, 0.012 * S, 6, 14), matLight, false);
        glowRing.position.set(0, 0, -0.125 * S);
        tPivot.add(glowRing);
        addSocket(`thruster_fx_${idx + 1}`, tPivot, [0, 0, -0.15 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    thrusterDuctGeo.dispose();
    miniBladeGeo.dispose();

    // 7. Rear Shrouded Main Propeller, Dorsal Fin, Rudder & Dive Planes
    const mainDuctPts = [
        [L.rProp + 0.04 * S, -0.16 * S],
        [L.rProp + 0.052 * S, 0.0],
        [L.rProp + 0.04 * S, 0.16 * S],
        [L.rProp, 0.15 * S],
        [L.rProp - 0.01 * S, 0.0],
        [L.rProp, -0.15 * S],
        [L.rProp + 0.04 * S, -0.16 * S]
    ];
    const mainDuctGeo = makeLatheProfile(mainDuctPts, 20);
    mainDuctGeo.rotateX(Math.PI * 0.5);
    const mainShroud = markNamedPart(makeMesh('rear_prop_shroud', mainDuctGeo, matFrame));
    mainShroud.position.set(0, L.hullCenterY, L.rearTipZ - 0.08 * S);
    fuselagePivot.add(mainShroud);
    mainDuctGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        makeStrutBetween(
            `shroud_stator_${i}`,
            [Math.cos(a) * 0.10 * S, L.hullCenterY + Math.sin(a) * 0.10 * S, L.rearTipZ + 0.05 * S],
            [Math.cos(a) * L.rProp, L.hullCenterY + Math.sin(a) * L.rProp, L.rearTipZ - 0.06 * S],
            0.020 * S, matFrame, { parent: fuselagePivot, embed: 0.025 * S }
        );
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', fuselagePivot, [0, L.hullCenterY, L.rearTipZ - 0.09 * S], {
        role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 160, spinAxis: 'z' }
    }));
    const spinnerGeo = makeLatheProfile([[0, -0.12 * S], [0.065 * S, -0.05 * S], [0.072 * S, 0.08 * S], [0, 0.10 * S]], 12);
    spinnerGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('main_prop_spinner', spinnerGeo, matBrass));
    spinnerGeo.dispose();

    const propBladePts = [[0, 0], [0.08 * S, 0.04 * S], [0.068 * S, L.rProp * 0.88], [0.01 * S, L.rProp * 0.92], [-0.018 * S, 0.04 * S]];
    const propBladeGeo = makeBeveledExtrude(propBladePts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
    for (let b = 0; b < 4; b++) {
        const blade = makeMesh(`main_prop_blade_${b}`, propBladeGeo, matBrass);
        blade.rotation.z = (b / 4) * Math.PI * 2;
        blade.rotation.x = 0.32;
        rotorPivot.add(blade);
    }
    propBladeGeo.dispose();

    // Swept dorsal stabilizer fin + articulated rudder_pivot
    const finGeo = makeLoftSurface(
        [[0, L.hullCenterY + 0.24 * S, L.rearTipZ + 0.56 * S], [0, L.hullCenterY + 0.82 * S, L.rearTipZ + 0.30 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.09 * S, chord: 0.62 * S },
            { t: 1, profile: 'airfoil', thickness: 0.045 * S, chord: 0.32 * S }
        ],
        { normalHint: [1, 0, 0], binormalHint: [0, 0, 1], tubularSeg: 4, radialSeg: 10 }
    );
    fuselagePivot.add(markNamedPart(makeMesh('dorsal_stabilizer_fin', finGeo, matHull)));
    finGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.hullCenterY + 0.52 * S, L.rearTipZ + 0.18 * S], {
        role: 'rudder_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.44 * S, 0.22 * S, 0.012 * S, 1, 2.4)), matTank);
    rudderBlade.position.set(0, 0, -0.10 * S);
    rudderPivot.add(rudderBlade);

    // Horizontal rear dive planes
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const planeGeo = makeLoftSurface(
            [[sgn * 0.18 * S, L.hullCenterY, L.rearTipZ + 0.44 * S], [sgn * 0.78 * S, L.hullCenterY - 0.02 * S, L.rearTipZ + 0.26 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.42 * S },
                { t: 1, profile: 'airfoil', thickness: 0.032 * S, chord: 0.20 * S }
            ],
            { normalHint: [0, 1, 0], binormalHint: [0, 0, 1], tubularSeg: 4, radialSeg: 10 }
        );
        fuselagePivot.add(makeMesh(`dive_plane_${tag}`, planeGeo, matTank));
        planeGeo.dispose();
    }

    // 8. Overhead Brow Floodlight Bar & Hero Asymmetry (Transponder Mast + Buoy vs O2 Cylinders)
    const browPts = [
        [-0.56 * S, L.hullCenterY + 0.34 * S, L.bubbleZ + 0.34 * S],
        [-0.36 * S, L.hullCenterY + 0.62 * S, L.bubbleZ + 0.44 * S],
        [0, L.hullCenterY + 0.70 * S, L.bubbleZ + 0.48 * S],
        [0.36 * S, L.hullCenterY + 0.62 * S, L.bubbleZ + 0.44 * S],
        [0.56 * S, L.hullCenterY + 0.34 * S, L.bubbleZ + 0.34 * S]
    ];
    fuselagePivot.add(makeMesh('brow_light_guard', makeTaperedTube(browPts, 0.024 * S, 14, 8), matFrame));
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`brow_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.56 * S, L.hullCenterY + 0.34 * S, L.bubbleZ + 0.34 * S], [sgn * 0.68 * S, L.hullCenterY + 0.22 * S, L.aftFrontZ + 0.02 * S], 0.024 * S, matFrame, { parent: fuselagePivot, embed: 0.025 * S });
    }

    const lampHousingGeo = makeLatheProfile([[0, 0], [0.068 * S, 0.015 * S], [0.078 * S, 0.11 * S], [0.062 * S, 0.12 * S], [0, 0.12 * S]], 12);
    lampHousingGeo.rotateX(Math.PI * 0.5);
    const lampLensGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.018 * S], [0, 0.024 * S]], 12);
    lampLensGeo.rotateX(Math.PI * 0.5);
    for (const [idx, lx] of [-0.30, -0.11, 0.11, 0.30].entries()) {
        const ly = L.hullCenterY + (Math.abs(lx) > 0.2 ? 0.63 : 0.69) * S;
        const lz = L.bubbleZ + (Math.abs(lx) > 0.2 ? 0.44 : 0.47) * S;
        const housing = makeMesh(`floodlight_pod_${idx}`, lampHousingGeo, matFrame);
        housing.position.set(lx * S, ly, lz);
        const lens = makeMesh(`floodlight_lens_${idx}`, lampLensGeo, matLight, false);
        lens.position.set(lx * S, ly, lz + 0.112 * S);
        fuselagePivot.add(housing, lens);
    }
    lampHousingGeo.dispose();
    lampLensGeo.dispose();

    // Hero Asymmetry (Starboard -X: Acoustic Transponder Whip + Rescue Buoy Reel)
    const antennaPts = [
        [-0.36 * S, L.hullCenterY + 0.50 * S, L.aftFrontZ - 0.56 * S],
        [-0.38 * S, L.hullCenterY + 0.96 * S, L.aftFrontZ - 0.64 * S],
        [-0.40 * S, L.hullCenterY + 1.32 * S, L.aftFrontZ - 0.76 * S]
    ];
    fuselagePivot.add(makeMesh('transponder_whip_mast', makeTaperedTube(antennaPts, [0.028 * S, 0.016 * S, 0.008 * S], 10, 8), matFrame));
    const beaconTip = makeMesh('transponder_beacon_tip', makeLatheProfile([[0, 0], [0.028 * S, 0.02 * S], [0.028 * S, 0.055 * S], [0, 0.075 * S]], 10), matLight, false);
    beaconTip.position.set(-0.40 * S, L.hullCenterY + 1.31 * S, L.aftFrontZ - 0.76 * S);
    fuselagePivot.add(beaconTip);

    const buoyReel = makeMesh('rescue_buoy_capsule', makeLatheProfile([[0, 0], [0.10 * S, 0.04 * S], [0.11 * S, 0.22 * S], [0.10 * S, 0.30 * S], [0, 0.34 * S]], 12), matBuoy);
    buoyReel.rotation.x = Math.PI * 0.5;
    buoyReel.position.set(-0.44 * S, L.hullCenterY + 0.48 * S, L.aftFrontZ - 0.38 * S);
    fuselagePivot.add(buoyReel);

    // Hero Asymmetry (Port +X: Twin High-Pressure Trim Oxygen Cylinders)
    const o2Geo = makeLatheProfile([[0, 0], [0.085 * S, 0.02 * S], [0.092 * S, 0.08 * S], [0.092 * S, 0.48 * S], [0.04 * S, 0.54 * S], [0.028 * S, 0.59 * S], [0, 0.59 * S]], 12);
    o2Geo.rotateX(Math.PI * 0.5);
    for (const [idx, ox] of [0.34, 0.53].entries()) {
        const cyl = makeMesh(`o2_cylinder_${idx}`, o2Geo, matChrome);
        cyl.position.set(ox * S, L.hullCenterY + 0.44 * S, L.aftFrontZ - 0.72 * S);
        fuselagePivot.add(cyl);
    }
    o2Geo.dispose();

    // 9. Optional Articulated Front Manipulator Arm + Sample Collection Basket (Structure Knob)
    if (hasManipulatorArm) {
        const armMountPos = [0.46 * S, 0.44 * S, L.bubbleZ + 0.36 * S];
        const armBase = makeMesh('manipulator_mount', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.18 * S, 0.22 * S, 0.03 * S, 1, 2.4)), matFrame);
        armBase.position.set(armMountPos[0], armMountPos[1], armMountPos[2] - 0.06 * S);
        fuselagePivot.add(armBase);

        const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', fuselagePivot, armMountPos, {
            role: 'manipulator_boom', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-40, 35], y: [-45, 45] }
        }));
        const upperArmEnd = [0.08 * S, -0.10 * S, 0.54 * S];
        makeStrutBetween('manipulator_upper_arm', [0, 0, 0], upperArmEnd, [0.048 * S, 0.038 * S], matBrass, { parent: boomPivot, embed: 0.02 * S });

        const forearmPivot = markNamedPart(mountPivotAtLocal('forearm_pivot', boomPivot, upperArmEnd, {
            role: 'manipulator_forearm', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 45] }
        }));
        const wristPos = [-0.06 * S, 0.06 * S, 0.42 * S];
        makeStrutBetween('manipulator_forearm', [0, 0, 0], wristPos, [0.036 * S, 0.028 * S], matFrame, { parent: forearmPivot, embed: 0.02 * S });

        const wristHub = makeMesh('manipulator_wrist_hub', makeRoundedBox(0.11 * S, 0.09 * S, 0.10 * S, 0.02 * S, 1, 2.4), matBrass);
        wristHub.position.set(wristPos[0], wristPos[1], wristPos[2]);
        forearmPivot.add(wristHub);

        for (const sgn of [-1, 1]) {
            const jawPts = [
                [wristPos[0] + sgn * 0.04 * S, wristPos[1], wristPos[2] + 0.03 * S],
                [wristPos[0] + sgn * 0.09 * S, wristPos[1], wristPos[2] + 0.14 * S],
                [wristPos[0] + sgn * 0.025 * S, wristPos[1], wristPos[2] + 0.24 * S]
            ];
            forearmPivot.add(makeMesh(`manipulator_claw_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(jawPts, [0.020 * S, 0.016 * S, 0.010 * S], 8, 6), matChrome));
        }

        buildTelescopingPiston(
            'arm_elbow_piston',
            boomPivot, [0.02 * S, 0.07 * S, 0.14 * S],
            forearmPivot, [0.0, 0.05 * S, 0.14 * S],
            [0.020 * S, 0.012 * S],
            { cylinder: matFrame, rod: matChrome }
        );
        addSocket('claw_tip', forearmPivot, [wristPos[0], wristPos[1], wristPos[2] + 0.22 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

        // Starboard sample collection basket on front skid bar
        const basket = makeMesh('sample_collection_basket', makeRecessedPanel(0.46 * S, 0.20 * S, 0.34 * S, 0.035 * S, 0.14 * S, 0.010 * S, { upAxis: '+y' }), matFrame);
        basket.position.set(-0.34 * S, L.skidY + 0.13 * S, L.skidZCenter + L.skidLen * 0.42);
        fuselagePivot.add(basket);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, [0, seatBaseY + 0.08 * S, seatZ + 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(fuselagePivot, { name: 'col_sub_hull', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });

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
            envelopeLength: Number(L.len.toFixed(4)),
            cabinClearance: Number((L.rBubble * 1.65).toFixed(4))
        }
    });
}