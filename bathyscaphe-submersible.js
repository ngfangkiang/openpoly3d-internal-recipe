// Asset: bathyscaphe_submersible | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Deep-sea research bathyscaphe submersible with acrylic viewport dome, openable conning hatch,
// vectored Kort-nozzle thrusters, stern propeller/rudder, and articulated robotic manipulator arm.

export const meta = {
    id: 'bathyscaphe_submersible',
    name: 'Deep-Sea Bathyscaphe Submersible',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_hatch', 'articulated_manipulator'],
    sceneTags: ['vehicle', 'submersible', 'bathyscaphe', 'submarine', 'underwater', 'research', 'nautical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_yellow', options: ['abyssal_yellow', 'oceanic_white', 'bathyal_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 3.85, min: 3.40, max: 4.30, step: 0.15 },
        hasManipulatorArm: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Research', values: { colorway: 'abyssal_yellow', accentColor: '', hullLength: 3.85, hasManipulatorArm: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout', values: { colorway: 'oceanic_white', accentColor: '', hullLength: 3.40, hasManipulatorArm: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Survey Open', values: { colorway: 'abyssal_yellow', accentColor: '', hullLength: 4.30, hasManipulatorArm: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Trench', values: { colorway: 'bathyal_crimson', accentColor: '#00E5FF', hullLength: 4.00, hasManipulatorArm: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Oceanic Recon Open', values: { colorway: 'oceanic_white', accentColor: '#FF9E2C', hullLength: 3.70, hasManipulatorArm: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['research_diving_bell', 'harbor_launch_crane', 'abyssal_sonar_buoy', 'deep_sea_diver_suit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRecessedPanel, makeBeveledExtrude, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_yellow', 'oceanic_white', 'bathyal_crimson'], 'abyssal_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.40, 4.30, 3.85);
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
        abyssal_yellow: { hull: '#F2B824', secondary: '#26303D', steel: '#9AA7B4', brass: '#D4A24C', stripe: '#D94B2B', light: '#00E5FF', specimen: '#2DF2B8' },
        oceanic_white: { hull: '#EDF4FA', secondary: '#1E3A5F', steel: '#A8B5C2', brass: '#C89B45', stripe: '#E86A2C', light: '#38D9FF', specimen: '#FF9E2C' },
        bathyal_crimson: { hull: '#C63844', secondary: '#202630', steel: '#8B96A4', brass: '#D8AA52', stripe: '#F4C44E', light: '#00E5FF', specimen: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_yellow;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        hullHalfW: 0.86 * S,
        hullCenterY: 1.08 * S,
        rCabin: 0.72 * S,
        cabinZ: hullLength * 0.20 * S,
        skidH: 0.14 * S,
        skidW: 0.18 * S,
        skidX: 0.78 * S,
        skidLen: hullLength * 0.68 * S,
        rTank: 0.24 * S,
        tankX: 0.78 * S,
        tankY: 0.50 * S,
        tankLen: hullLength * 0.48 * S,
        towerBaseY: 1.66 * S,
        towerTopY: 2.22 * S,
        towerZ: hullLength * 0.08 * S,
        rHatch: 0.34 * S,
        thrusterX: 1.18 * S,
        thrusterY: 1.10 * S,
        thrusterZ: -hullLength * 0.06 * S,
        rNozzle: 0.24 * S,
        sternZ: -hullLength * 0.44 * S,
        rSternNozzle: 0.34 * S,
        hasManipulatorArm
    });

    const matHull = makeMat('mat_sub_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.78,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_sub_trim', 'secondary_trim', {
        color: pal.secondary, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_sub_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_sub_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_sub_iron', 'metal_hardware', {
        color: '#343B44', roughness: 0.46, metalness: 0.48, hdrMetalness: 0.80, microKind: 'knurled_grip'
    });
    const matInterior = makeMat('mat_sub_interior', 'secondary_trim', {
        color: '#2A313C', roughness: 0.76, metalness: 0.08, microKind: 'leather'
    });
    const matSeat = makeMat('mat_sub_seat', 'cloth_accent', {
        color: '#465264', roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_sub_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_sub_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_sub_beacon', 'emissive_core', {
        color: '#FF4B3E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF4B3E', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FF4B3E', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF4B3E', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_sub_cabin_glow', 'emissive_core', {
        color: '#FFAE42', roughness: 0.18, metalness: 0.04,
        emissive: '#FFAE42', emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: '#FFAE42', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFAE42', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });
    const matSpecimen = makeMat('mat_sub_specimen', 'emissive_core', {
        color: pal.specimen, roughness: 0.14, metalness: 0.10,
        emissive: pal.specimen, emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: pal.specimen, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.specimen, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalLivery = makeCanvasDecal('decal_sub_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.secondary;
        ctx.fillRect(16, 26, w - 32, h - 52);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, 26, w - 32, 24);
        ctx.fillRect(16, h - 50, w - 32, 16);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = pal.hull;
            ctx.beginPath();
            ctx.moveTo(28 + i * 32, 26);
            ctx.lineTo(44 + i * 32, 26);
            ctx.lineTo(32 + i * 32, 50);
            ctx.lineTo(16 + i * 32, 50);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('DSV-07', 38, h * 0.48, 250);
        ctx.fillStyle = pal.hull;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('ABYSSAL SURVEY', 38, h * 0.72, 260);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'right';
        ctx.fillText('6000M', w - 36, h * 0.56, 150);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08 });

    const decalEmblem = makeCanvasDecal('decal_sub_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2838';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', cx, cy - 10, 120);
        ctx.fillStyle = pal.hull;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('DEEP', cx, cy + 36, 120);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.12 });

    const decalSonar = makeCanvasDecal('decal_sub_sonar', (ctx, w, h) => {
        ctx.fillStyle = '#071B26';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.32;
        const cy = h * 0.5;
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        for (const rr of [36, 72, 108]) {
            ctx.beginPath();
            ctx.arc(cx, cy, rr, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + 82, cy - 64);
        ctx.stroke();
        ctx.fillStyle = '#2DF2B8';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('DEPTH 4820M', w * 0.58, h * 0.30, 190);
        ctx.fillStyle = '#FFAE42';
        ctx.fillText('O2  98.4%', w * 0.58, h * 0.54, 190);
        ctx.fillStyle = '#00E5FF';
        ctx.fillText('HULL  OK', w * 0.58, h * 0.78, 190);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.42,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_yellow;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_sub_hull) matByName.mat_sub_hull.color.set(p.hull);
        if (matByName.mat_sub_trim) matByName.mat_sub_trim.color.set(p.secondary);
        if (matByName.mat_sub_steel) matByName.mat_sub_steel.color.set(p.steel);
        if (matByName.mat_sub_brass) matByName.mat_sub_brass.color.set(p.brass);
        if (matByName.mat_sub_light) {
            matByName.mat_sub_light.color.set(lx);
            setDayEmissive(matByName.mat_sub_light, lx, 0.35);
            setNightEmissive(matByName.mat_sub_light, lx, 1.65);
        }
        if (matByName.mat_sub_specimen) {
            matByName.mat_sub_specimen.color.set(p.specimen);
            setDayEmissive(matByName.mat_sub_specimen, p.specimen, 0.45);
            setNightEmissive(matByName.mat_sub_specimen, p.specimen, 1.35);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-12, 12], y: [-15, 15], z: [-10, 10] }
    }));

    // 1. Primary Hydrodynamic Syntactic-Foam Hull (Lofted -Z -> +Z)
    const hullPath = [
        [0, L.hullCenterY, -L.halfL + 0.14 * S],
        [0, L.hullCenterY + 0.02 * S, -L.halfL * 0.56],
        [0, L.hullCenterY + 0.06 * S, -L.halfL * 0.06],
        [0, L.hullCenterY + 0.05 * S, L.cabinZ - 0.14 * S],
        [0, L.hullCenterY, L.cabinZ + 0.18 * S]
    ];
    const hullStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.22 * S, scaleY: 0.22 * S },
        { t: 0.26, profile: 'circle', scaleX: 0.64 * S, scaleY: 0.56 * S },
        { t: 0.56, profile: 'circle', scaleX: L.hullHalfW, scaleY: 0.70 * S },
        { t: 0.84, profile: 'circle', scaleX: 0.82 * S, scaleY: 0.68 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.66 * S, scaleY: 0.62 * S }
    ];
    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 20, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    fuselagePivot.add(markNamedPart(makeMesh('sub_main_hull', hullGeo, matHull)));
    hullGeo.dispose();

    // Sculpted side buoyancy cheeks (host surfaces for 512px livery decals)
    const fairingW = 0.22 * S;
    const fairingH = 0.44 * S;
    const fairingL = L.length * 0.42;
    const fairingGeo = bakeConvexEdgeHighlight(makeRoundedBox(fairingW, fairingH, fairingL, 0.045 * S, 2, 2.5));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheek = makeMesh(`side_fairing_${side}`, fairingGeo, matHull);
        cheek.position.set(sgn * (L.hullHalfW - 0.03 * S), L.hullCenterY + 0.04 * S, -0.08 * S);
        fuselagePivot.add(cheek);
        mountSurfaceDecal(`livery_decal_${side}`, cheek, decalLivery, [fairingL * 0.66, fairingH * 0.66], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    fairingGeo.dispose();

    // Dorsal spine ridge + ventral keel
    const spine = makeMesh('dorsal_spine_ridge', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.20 * S, L.length * 0.46, 0.05 * S, 2, 2.4, 0.82)), matTrim);
    spine.position.set(0, L.hullCenterY + 0.66 * S, -0.26 * S);
    const keel = makeMesh('ventral_keel_block', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, L.length * 0.56, 0.04 * S, 2, 2.4)), matTrim);
    keel.position.set(0, L.hullCenterY - 0.56 * S, -0.04 * S);
    fuselagePivot.add(spine, keel);

    // 2. Forward Pressure Sphere, Recessed Interior Cockpit & Acrylic Viewport Dome
    const cabinShellGeo = new THREE.SphereGeometry(L.rCabin, 22, 16, 0, Math.PI * 2, 0, Math.PI);
    const cabinBack = makeMesh('pressure_cabin_rear', cabinShellGeo, matSteel);
    cabinBack.position.set(0, L.hullCenterY, L.cabinZ);
    cabinBack.scale.set(1.0, 0.96, 0.78);
    fuselagePivot.add(cabinBack);
    cabinShellGeo.dispose();

    const cabinWallGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rCabin * 0.78, -0.02 * S], [L.rCabin * 0.84, 0.08 * S],
        [L.rCabin * 0.84, 0.34 * S], [L.rCabin * 0.76, 0.34 * S], [L.rCabin * 0.76, 0.06 * S], [0, 0.06 * S]
    ], 22);
    cabinWallGeo.rotateX(Math.PI * 0.5);
    const cabinBay = makeMesh('cockpit_recess_bay', cabinWallGeo, matInterior);
    cabinBay.position.set(0, L.hullCenterY - 0.02 * S, L.cabinZ + 0.12 * S);
    cabinBay.userData.aoOccluder = false;
    fuselagePivot.add(cabinBay);
    cabinWallGeo.dispose();

    // Thick bolted viewport titanium/brass flange ring
    const flangeGeo = new THREE.TorusGeometry(L.rCabin * 0.78, 0.068 * S, 10, 24);
    const viewportFlange = makeMesh('viewport_flange_ring', flangeGeo, matBrass);
    viewportFlange.position.set(0, L.hullCenterY - 0.02 * S, L.cabinZ + 0.44 * S);
    fuselagePivot.add(viewportFlange);
    flangeGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.045 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const bolt = makeMesh(`viewport_bolt_${i}`, boltGeo, matSteel, false);
        bolt.position.set(
            Math.cos(a) * L.rCabin * 0.78,
            L.hullCenterY - 0.02 * S + Math.sin(a) * L.rCabin * 0.78,
            L.cabinZ + 0.49 * S
        );
        fuselagePivot.add(bolt);
    }
    boltGeo.dispose();

    // Pilot seat, dual sticks, 512px sonar console & cabin ambient strip inside viewport
    const seatBase = makeMesh('pilot_seat_base', makeRoundedBox(0.42 * S, 0.10 * S, 0.40 * S, 0.025 * S, 2, 2.4), matSeat, false);
    seatBase.position.set(0, L.hullCenterY - 0.34 * S, L.cabinZ + 0.24 * S);
    const seatBack = makeMesh('pilot_seat_back', makeRoundedBox(0.38 * S, 0.48 * S, 0.10 * S, 0.028 * S, 2, 2.4), matSeat, false);
    seatBack.position.set(0, L.hullCenterY - 0.06 * S, L.cabinZ + 0.09 * S);
    seatBack.rotation.x = -0.16;
    const dashConsole = makeMesh('cockpit_sonar_console', makeRoundedBox(0.56 * S, 0.22 * S, 0.16 * S, 0.025 * S, 2, 2.4), matDarkIron, false);
    dashConsole.position.set(0, L.hullCenterY - 0.26 * S, L.cabinZ + 0.56 * S);
    dashConsole.rotation.x = -0.45;
    const cabinStrip = makeMesh('cabin_ceiling_light', makeRoundedBox(0.34 * S, 0.04 * S, 0.08 * S, 0.012 * S, 1, 2.5), matCabinGlow, false);
    cabinStrip.position.set(0, L.hullCenterY + 0.40 * S, L.cabinZ + 0.34 * S);
    fuselagePivot.add(seatBase, seatBack, dashConsole, cabinStrip);
    mountSurfaceDecal('cockpit_sonar_screen', dashConsole, decalSonar, [0.46 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.004, conformToSurface: false
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stick = makeMesh(`pilot_joystick_${side}`, makeTaperedTube([[0, 0, 0], [0, 0.12 * S, 0.03 * S]], [0.016 * S, 0.022 * S], 6, 8), matBrass, false);
        stick.position.set(sgn * 0.22 * S, L.hullCenterY - 0.28 * S, L.cabinZ + 0.38 * S);
        fuselagePivot.add(stick);
    }

    // Hemispherical acrylic pressure dome
    const domeGeo = new THREE.SphereGeometry(L.rCabin * 0.76, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.52);
    domeGeo.rotateX(Math.PI * 0.5);
    const acrylicDome = markNamedPart(makeMesh('acrylic_viewport_dome', domeGeo, matGlass, false));
    acrylicDome.position.set(0, L.hullCenterY - 0.02 * S, L.cabinZ + 0.44 * S);
    acrylicDome.renderOrder = 3;
    fuselagePivot.add(acrylicDome);
    domeGeo.dispose();

    // 3. Twin Landing Skids, Ballast Pontoons & Cross-Braces
    const skidPts = [
        [0, L.skidH * 0.5, -L.skidLen * 0.52],
        [0, L.skidH * 0.5, L.skidLen * 0.36],
        [0, L.skidH * 1.45, L.skidLen * 0.54]
    ];
    const skidGeo = makeTaperedTube(skidPts, [0.072 * S, 0.072 * S, 0.056 * S], 14, 10, { profile: 'rect', squareness: 0.65, aspect: 0.85 });
    const tankGeo = makeLatheProfile([
        [0, -L.tankLen * 0.5], [L.rTank * 0.72, -L.tankLen * 0.46], [L.rTank, -L.tankLen * 0.36],
        [L.rTank, L.tankLen * 0.36], [L.rTank * 0.72, L.tankLen * 0.46], [0, L.tankLen * 0.5]
    ], 16);
    tankGeo.rotateX(Math.PI * 0.5);
    const bandGeo = new THREE.TorusGeometry(L.rTank + 0.012 * S, 0.022 * S, 6, 16);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const skid = markNamedPart(makeMesh(`landing_skid_${side}`, skidGeo, matDarkIron));
        skid.position.set(sgn * L.skidX, 0, 0.04 * S);
        fuselagePivot.add(skid);

        const tank = markNamedPart(makeMesh(`ballast_tank_${side}`, tankGeo, matSteel));
        tank.position.set(sgn * L.tankX, L.tankY, -0.06 * S);
        fuselagePivot.add(tank);

        for (const [idx, zOff] of [-L.tankLen * 0.28, 0, L.tankLen * 0.28].entries()) {
            const band = makeMesh(`tank_strap_${side}_${idx}`, bandGeo, matTrim);
            band.position.set(sgn * L.tankX, L.tankY, -0.06 * S + zOff);
            fuselagePivot.add(band);
            makeStrutBetween(`skid_strut_${side}_${idx}`, [sgn * L.skidX, L.skidH * 0.55, -0.06 * S + zOff], [sgn * L.tankX, L.tankY - L.rTank * 0.65, -0.06 * S + zOff], 0.036 * S, matDarkIron, { embed: 0.02 * S, parent: fuselagePivot });
        }
        makeStrutBetween(`tank_hull_brace_f_${side}`, [sgn * (L.tankX - 0.04 * S), L.tankY + L.rTank * 0.65, 0.38 * S], [sgn * 0.42 * S, L.hullCenterY - 0.36 * S, 0.38 * S], 0.046 * S, matDarkIron, { embed: 0.025 * S, parent: fuselagePivot });
        makeStrutBetween(`tank_hull_brace_r_${side}`, [sgn * (L.tankX - 0.04 * S), L.tankY + L.rTank * 0.65, -0.52 * S], [sgn * 0.42 * S, L.hullCenterY - 0.36 * S, -0.52 * S], 0.046 * S, matDarkIron, { embed: 0.025 * S, parent: fuselagePivot });
    }
    skidGeo.dispose();
    tankGeo.dispose();
    bandGeo.dispose();

    makeStrutBetween('skid_crossbar_front', [-L.skidX, L.skidH * 0.65, 0.56 * S], [L.skidX, L.skidH * 0.65, 0.56 * S], 0.036 * S, matDarkIron, { embed: 0.02 * S, parent: fuselagePivot });
    makeStrutBetween('skid_crossbar_rear', [-L.skidX, L.skidH * 0.65, -0.66 * S], [L.skidX, L.skidH * 0.65, -0.66 * S], 0.036 * S, matDarkIron, { embed: 0.02 * S, parent: fuselagePivot });

    // 4. Conning Tower Sail, Recessed Airlock Well & Articulated Top Hatch
    const towerH = L.towerTopY - L.towerBaseY;
    const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, towerH, 1.06 * S, 0.14 * S, 3, 2.4, 0.86));
    const conningTower = markNamedPart(makeMesh('conning_tower', towerGeo, matHull));
    conningTower.position.set(0, L.towerBaseY + towerH * 0.5, L.towerZ);
    fuselagePivot.add(conningTower);
    towerGeo.dispose();

    mountSurfaceDecal('tower_emblem_l', conningTower, decalEmblem, [0.34 * S, 0.34 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto'
    });
    mountSurfaceDecal('tower_emblem_r', conningTower, decalEmblem, [0.34 * S, 0.34 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    // Recessed airlock well at top of conning tower (hollow collar, passes BLIND_SEALED_DOOR)
    const coamingGeo = makeLatheProfile([
        [0, 0], [L.rHatch * 0.78, 0], [L.rHatch * 0.78, 0.03 * S], [L.rHatch * 0.80, 0.03 * S],
        [L.rHatch * 0.80, 0.18 * S], [L.rHatch * 1.04, 0.18 * S], [L.rHatch * 1.04, 0], [0, 0]
    ], 18);
    const hatchCoaming = makeMesh('hatch_coaming_well', coamingGeo, matSteel);
    hatchCoaming.position.set(0, L.towerTopY - 0.04 * S, L.towerZ);
    fuselagePivot.add(hatchCoaming);
    coamingGeo.dispose();

    // Articulated Top Hatch (hinged at aft rim, opens upward around -X)
    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', fuselagePivot, [0, L.towerTopY + 0.14 * S, L.towerZ - L.rHatch], {
        role: 'door_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.45, 0, 0] });
    const lidGeo = makeLatheProfile([
        [0, 0], [L.rHatch * 1.02, 0], [L.rHatch * 1.02, 0.055 * S],
        [L.rHatch * 0.76, 0.12 * S], [0, 0.13 * S]
    ], 18);
    const hatchLid = makeMesh('conning_hatch_lid', lidGeo, matBrass);
    hatchLid.position.set(0, 0, L.rHatch);
    hatchOffset.add(hatchLid);
    lidGeo.dispose();

    const wheelRimGeo = new THREE.TorusGeometry(0.15 * S, 0.020 * S, 6, 16);
    wheelRimGeo.rotateX(Math.PI * 0.5);
    const hatchWheel = makeMesh('hatch_lock_wheel', wheelRimGeo, matSteel);
    hatchWheel.position.set(0, 0.165 * S, L.rHatch);
    hatchOffset.add(hatchWheel);
    wheelRimGeo.dispose();
    makeStrutBetween('hatch_wheel_stem', [0, 0.11 * S, L.rHatch], [0, 0.165 * S, L.rHatch], 0.022 * S, matSteel, { parent: hatchOffset });
    makeStrutBetween('hatch_spoke_x', [-0.14 * S, 0.165 * S, L.rHatch], [0.14 * S, 0.165 * S, L.rHatch], 0.014 * S, matSteel, { parent: hatchOffset });
    makeStrutBetween('hatch_spoke_z', [0, 0.165 * S, L.rHatch - 0.14 * S], [0, 0.165 * S, L.rHatch + 0.14 * S], 0.014 * S, matSteel, { parent: hatchOffset });

    // Grab rails on conning tower sides
    const railPts = [[0, 0, -0.26 * S], [0.06 * S, 0, -0.22 * S], [0.06 * S, 0, 0.22 * S], [0, 0, 0.26 * S]];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const railGeo = makeTaperedTube(railPts.map(([x, y, z]) => [sgn * x, y, z]), 0.016 * S, 10, 8);
        const rail = makeMesh(`tower_grab_rail_${side}`, railGeo, matSteel);
        rail.position.set(sgn * 0.40 * S, L.towerTopY - 0.14 * S, L.towerZ);
        fuselagePivot.add(rail);
        railGeo.dispose();
    }

    // 5. Asymmetric Port Sonar / Periscope Mast (Hero Asymmetry)
    const sonarPivot = markNamedPart(mountPivotAtLocal('sonar_pivot', fuselagePivot, [0.28 * S, L.towerTopY - 0.02 * S, L.towerZ - 0.28 * S], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    makeStrutBetween('sonar_mast_tube', [0, -0.06 * S, 0], [0, 0.52 * S, 0], [0.042 * S, 0.032 * S], matSteel, { parent: sonarPivot });
    const sonarHead = makeMesh('sonar_sensor_head', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.24 * S, 0.03 * S, 2, 2.4)), matTrim);
    sonarHead.position.set(0, 0.56 * S, 0.04 * S);
    const sonarLens = makeMesh('sonar_optic_lens', makeRoundedBox(0.08 * S, 0.07 * S, 0.03 * S, 0.012 * S, 1, 2.6), matLight, false);
    sonarLens.position.set(0, 0.56 * S, 0.16 * S);
    const navStrobe = makeMesh('mast_nav_beacon', new THREE.SphereGeometry(0.045 * S, 10, 8), matBeacon, false);
    navStrobe.position.set(0, 0.67 * S, -0.02 * S);
    sonarPivot.add(sonarHead, sonarLens, navStrobe);

    // 6. Bow Floodlight Gantry & Deep-Sea Halogen Pods
    const gantryPts = [
        [-0.64 * S, L.hullCenterY + 0.16 * S, L.cabinZ + 0.26 * S],
        [-0.56 * S, L.hullCenterY + 0.64 * S, L.cabinZ + 0.52 * S],
        [0, L.hullCenterY + 0.72 * S, L.cabinZ + 0.62 * S],
        [0.56 * S, L.hullCenterY + 0.64 * S, L.cabinZ + 0.52 * S],
        [0.64 * S, L.hullCenterY + 0.16 * S, L.cabinZ + 0.26 * S]
    ];
    const gantryGeo = makeTaperedTube(gantryPts, 0.028 * S, 16, 8);
    fuselagePivot.add(markNamedPart(makeMesh('bow_light_gantry', gantryGeo, matDarkIron)));
    gantryGeo.dispose();

    const lampBodyGeo = makeLatheProfile([
        [0, -0.10 * S], [0.068 * S, -0.09 * S], [0.098 * S, 0.06 * S], [0.088 * S, 0.08 * S], [0, 0.08 * S]
    ], 12);
    lampBodyGeo.rotateX(Math.PI * 0.5);
    const lampLensGeo = new THREE.CylinderGeometry(0.078 * S, 0.078 * S, 0.022 * S, 12);
    lampLensGeo.rotateX(Math.PI * 0.5);

    for (const [idx, [lx, ly, lz]] of [
        [0.34 * S, L.hullCenterY + 0.69 * S, L.cabinZ + 0.60 * S],
        [-0.34 * S, L.hullCenterY + 0.69 * S, L.cabinZ + 0.60 * S],
        [L.skidX, L.tankY + 0.04 * S, L.tankLen * 0.44],
        [-L.skidX, L.tankY + 0.04 * S, L.tankLen * 0.44]
    ].entries()) {
        const pod = makeMesh(`floodlight_pod_${idx}`, lampBodyGeo, matDarkIron);
        pod.position.set(lx, ly, lz);
        pod.rotation.x = idx < 2 ? 0.18 : 0.06;
        const lens = makeMesh(`floodlight_lens_${idx}`, lampLensGeo, matLight, false);
        lens.position.set(0, 0, 0.082 * S);
        pod.add(lens);
        fuselagePivot.add(pod);
    }
    lampBodyGeo.dispose();
    lampLensGeo.dispose();

    // 7. Twin Vectored Kort-Nozzle Side Thrusters + Spinning Propellers
    const ductGeo = makeLatheProfile([
        [L.rNozzle * 0.88, -0.15 * S], [L.rNozzle * 1.04, -0.13 * S], [L.rNozzle * 1.08, 0.0],
        [L.rNozzle * 1.02, 0.14 * S], [L.rNozzle * 0.88, 0.15 * S], [L.rNozzle * 0.84, 0.0], [L.rNozzle * 0.88, -0.15 * S]
    ], 18);
    ductGeo.rotateX(Math.PI * 0.5);
    const bladeGeo = makeBeveledExtrude([[0, 0], [0.02 * S, 0.04 * S], [0.07 * S, 0.17 * S], [-0.04 * S, 0.18 * S], [-0.02 * S, 0.04 * S]], 0.018 * S, 0.004 * S, { axis: 'z' });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`thruster_pylon_${side}`, [sgn * (L.hullHalfW - 0.12 * S), L.thrusterY, L.thrusterZ], [sgn * (L.thrusterX - L.rNozzle * 0.82), L.thrusterY, L.thrusterZ], [0.056 * S, 0.046 * S], matDarkIron, { embed: 0.02 * S, parent: fuselagePivot });

        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${side}_pivot`, fuselagePivot, [sgn * L.thrusterX, L.thrusterY, L.thrusterZ], {
            role: 'thruster_vector', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 45] }
        }));
        tPivot.add(makeMesh(`thruster_duct_${side}`, ductGeo, matTrim));
        const hub = makeMesh(`thruster_hub_${side}`, makeLatheProfile([[0, -0.10 * S], [0.055 * S, -0.08 * S], [0.055 * S, 0.08 * S], [0, 0.12 * S]], 10).rotateX(Math.PI * 0.5), matSteel);
        tPivot.add(hub);
        makeStrutBetween(`thruster_stator_v_${side}`, [0, -L.rNozzle * 0.86, 0.06 * S], [0, L.rNozzle * 0.86, 0.06 * S], 0.014 * S, matDarkIron, { parent: tPivot });

        const rPivot = markNamedPart(mountPivotAtLocal(`rotor_${side}_pivot`, tPivot, [0, 0, -0.02 * S], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        for (let b = 0; b < 4; b++) {
            const bGrp = makeGroup(`side_blade_grp_${side}_${b}`);
            bGrp.rotation.z = (b / 4) * Math.PI * 2;
            const bMesh = makeMesh(`side_blade_${side}_${b}`, bladeGeo, matBrass);
            bMesh.rotation.y = 0.42;
            bGrp.add(bMesh);
            rPivot.add(bGrp);
        }
        addSocket(`thruster_fx_${side === 'l' ? 2 : 3}`, rPivot, [0, 0, -0.18 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    ductGeo.dispose();
    bladeGeo.dispose();

    // 8. Stern Cruciform Fins, Main Shroud, 5-Blade Propeller & Articulated Rudder
    const sternDuctGeo = makeLatheProfile([
        [L.rSternNozzle * 0.86, -0.18 * S], [L.rSternNozzle * 1.04, -0.16 * S], [L.rSternNozzle * 1.08, 0.0],
        [L.rSternNozzle * 1.02, 0.16 * S], [L.rSternNozzle * 0.86, 0.18 * S], [L.rSternNozzle * 0.82, 0.0], [L.rSternNozzle * 0.86, -0.18 * S]
    ], 20);
    sternDuctGeo.rotateX(Math.PI * 0.5);
    const sternShroud = markNamedPart(makeMesh('stern_kort_shroud', sternDuctGeo, matTrim));
    sternShroud.position.set(0, L.hullCenterY, L.sternZ);
    fuselagePivot.add(sternShroud);
    sternDuctGeo.dispose();

    const vFinGeo = makeBeveledExtrude([[0, 0], [0.46 * S, 0], [0.28 * S, 0.52 * S], [0.02 * S, 0.46 * S]], 0.055 * S, 0.012 * S, { axis: 'x' });
    const dorsalFin = makeMesh('stern_dorsal_fin', vFinGeo, matHull);
    dorsalFin.position.set(0, L.hullCenterY + 0.24 * S, L.sternZ - 0.12 * S);
    const ventralSkeg = makeMesh('stern_ventral_skeg', vFinGeo, matTrim);
    ventralSkeg.position.set(0, L.hullCenterY - 0.24 * S, L.sternZ - 0.12 * S);
    ventralSkeg.rotation.z = Math.PI;
    fuselagePivot.add(dorsalFin, ventralSkeg);
    vFinGeo.dispose();

    const divePlaneGeo = makeBeveledExtrude([[0, 0], [0.38 * S, 0], [0.22 * S, 0.44 * S], [0.02 * S, 0.40 * S]], 0.048 * S, 0.010 * S, { axis: 'x' });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const plane = makeMesh(`stern_dive_plane_${side}`, divePlaneGeo, matHull);
        plane.position.set(sgn * 0.28 * S, L.hullCenterY, L.sternZ - 0.08 * S);
        plane.rotation.z = -sgn * Math.PI * 0.5;
        fuselagePivot.add(plane);
    }
    divePlaneGeo.dispose();

    const rotorSternPivot = markNamedPart(mountPivotAtLocal('rotor_stern_pivot', fuselagePivot, [0, L.hullCenterY, L.sternZ - 0.02 * S], {
        role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 140, spinAxis: 'z' }
    }));
    const sternHub = makeMesh('stern_prop_hub', makeLatheProfile([[0, -0.14 * S], [0.08 * S, -0.10 * S], [0.08 * S, 0.12 * S], [0, 0.18 * S]], 12).rotateX(Math.PI * 0.5), matBrass);
    rotorSternPivot.add(sternHub);
    const sternBladeGeo = makeBeveledExtrude([[0, 0], [0.03 * S, 0.05 * S], [0.095 * S, 0.25 * S], [-0.05 * S, 0.26 * S], [-0.03 * S, 0.05 * S]], 0.022 * S, 0.005 * S, { axis: 'z' });
    for (let b = 0; b < 5; b++) {
        const bGrp = makeGroup(`stern_blade_grp_${b}`);
        bGrp.rotation.z = (b / 5) * Math.PI * 2;
        const bMesh = makeMesh(`stern_blade_${b}`, sternBladeGeo, matBrass);
        bMesh.rotation.y = 0.46;
        bGrp.add(bMesh);
        rotorSternPivot.add(bGrp);
    }
    sternBladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.hullCenterY, L.sternZ - 0.18 * S], {
        role: 'rudder_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderGeo = makeBeveledExtrude([[-0.22 * S, -0.32 * S], [0, -0.32 * S], [0, 0.32 * S], [-0.16 * S, 0.28 * S]], 0.038 * S, 0.008 * S, { axis: 'x' });
    rudderPivot.add(makeMesh('stern_rudder_blade', rudderGeo, matBrass));
    rudderGeo.dispose();

    // 9. Port Sample Basket + Glowing Abyssal Specimen Core (Hero Asymmetry)
    const basket = makeMesh('sample_basket_tray', makeRecessedPanel(0.46 * S, 0.20 * S, 0.36 * S, 0.035 * S, 0.14 * S, 0.012 * S, { upAxis: '+y' }), matSteel);
    basket.position.set(0.42 * S, 0.32 * S, L.cabinZ + 0.56 * S);
    fuselagePivot.add(basket);
    makeStrutBetween('basket_mount_l', [L.skidX - 0.04 * S, L.skidH * 0.85, L.cabinZ + 0.42 * S], [0.46 * S, 0.26 * S, L.cabinZ + 0.48 * S], 0.028 * S, matDarkIron, { embed: 0.015 * S, parent: fuselagePivot });
    makeStrutBetween('basket_mount_r', [0.20 * S, L.hullCenterY - 0.52 * S, L.cabinZ + 0.36 * S], [0.34 * S, 0.28 * S, L.cabinZ + 0.46 * S], 0.028 * S, matDarkIron, { embed: 0.015 * S, parent: fuselagePivot });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', fuselagePivot, [0.42 * S, 0.36 * S, L.cabinZ + 0.56 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.9 }
    }));
    const crystalGeo = new THREE.OctahedronGeometry(0.10 * S, 0);
    crystalGeo.scale(0.85, 1.35, 0.85);
    corePivot.add(makeMesh('abyssal_specimen_core', crystalGeo, matSpecimen, false));
    crystalGeo.dispose();

    // 10. Articulated Starboard 2-Link Manipulator Arm + Telescoping Hydraulic Piston (Structure Knob)
    let clawSocketParent = fuselagePivot;
    let clawSocketPos = [-0.46 * S, 0.42 * S, L.cabinZ + 0.92 * S];

    if (hasManipulatorArm) {
        const armMount = makeMesh('arm_shoulder_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.03 * S, 2, 2.4)), matDarkIron);
        armMount.position.set(-0.50 * S, 0.46 * S, L.cabinZ + 0.40 * S);
        fuselagePivot.add(armMount);
        makeStrutBetween('arm_mount_brace', [-0.46 * S, L.hullCenterY - 0.42 * S, L.cabinZ + 0.24 * S], [-0.50 * S, 0.48 * S, L.cabinZ + 0.40 * S], 0.044 * S, matDarkIron, { embed: 0.02 * S, parent: fuselagePivot });

        const armBasePivot = markNamedPart(mountPivotAtLocal('arm_base_pivot', fuselagePivot, [-0.50 * S, 0.46 * S, L.cabinZ + 0.48 * S], {
            role: 'arm_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-45, 45] }
        }));
        const armBaseOffset = makeOffsetGroup(armBasePivot, 'arm_base_offset', { rot: [0, openAmount * 0.28, 0] });
        armBaseOffset.add(makeMesh('arm_turret_yoke', makeRoundedBox(0.16 * S, 0.16 * S, 0.18 * S, 0.025 * S, 2, 2.4), matSteel));

        const armUpperPivot = markNamedPart(mountPivotAtLocal('arm_upper_pivot', armBaseOffset, [0, 0.02 * S, 0.08 * S], {
            role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 45] }
        }));
        const armUpperOffset = makeOffsetGroup(armUpperPivot, 'arm_upper_offset', { rot: [-0.22 - openAmount * 0.32, 0, 0] });
        const upperLen = 0.56 * S;
        const upperBoom = makeMesh('arm_upper_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.11 * S, upperLen, 0.022 * S, 2, 2.4)), matHull);
        upperBoom.position.set(0, 0, upperLen * 0.5);
        const elbowKnuckle = makeMesh('arm_elbow_knuckle', new THREE.CylinderGeometry(0.068 * S, 0.068 * S, 0.14 * S, 10).rotateZ(Math.PI * 0.5), matBrass);
        elbowKnuckle.position.set(0, 0, upperLen);
        armUpperOffset.add(upperBoom, elbowKnuckle);

        buildTelescopingPiston(
            'arm_hydraulic', armBaseOffset, [0, -0.10 * S, 0.02 * S],
            armUpperOffset, [0, -0.06 * S, upperLen * 0.62],
            [0.028 * S, 0.017 * S], { cylinder: matDarkIron, rod: matSteel }, { maxStrokeRatio: 1.8 }
        );

        const armForearmPivot = markNamedPart(mountPivotAtLocal('arm_forearm_pivot', armUpperOffset, [0, 0, upperLen], {
            role: 'forearm_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 55] }
        }));
        const forearmOffset = makeOffsetGroup(armForearmPivot, 'arm_forearm_offset', { rot: [0.36 + openAmount * 0.24, 0, 0] });
        const foreLen = 0.44 * S;
        const foreBoom = makeMesh('arm_forearm_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.088 * S, foreLen, 0.018 * S, 2, 2.4)), matSteel);
        foreBoom.position.set(0, 0, foreLen * 0.5);
        const wristCuff = makeMesh('arm_wrist_cuff', new THREE.CylinderGeometry(0.056 * S, 0.056 * S, 0.09 * S, 10).rotateX(Math.PI * 0.5), matDarkIron);
        wristCuff.position.set(0, 0, foreLen);
        forearmOffset.add(foreBoom, wristCuff);

        const jawPts = [[0, 0, 0], [0.06 * S, 0, 0.08 * S], [0.025 * S, 0, 0.18 * S]];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const jawGeo = makeTaperedTube(jawPts.map(([x, y, z]) => [sgn * x, y, z]), [0.024 * S, 0.020 * S, 0.012 * S], 8, 8);
            const jaw = makeMesh(`claw_pincer_${side}`, jawGeo, matBrass);
            jaw.position.set(0, 0, foreLen + 0.03 * S);
            forearmOffset.add(jaw);
            jawGeo.dispose();
        }

        clawSocketParent = forearmOffset;
        clawSocketPos = [0, 0, foreLen + 0.18 * S];
    }

    // 11. Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, [0, L.hullCenterY - 0.28 * S, L.cabinZ + 0.26 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', clawSocketParent, clawSocketPos, [0, 0, 0], { accepts: ['pickup', 'tool'] });
    addSocket('thruster_fx_1', rotorSternPivot, [0, 0, -0.22 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(fuselagePivot, { name: 'col_sub_hull', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_conning_tower', type: 'box', parentNode: fuselagePivot,
        center: [0, L.towerBaseY + towerH * 0.5, L.towerZ],
        halfExtents: [0.46 * S, towerH * 0.55, 0.58 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            envelopeLength: Number(L.length.toFixed(4)),
            cabinClearance: Number((L.rCabin * 1.52).toFixed(4))
        }
    });
}