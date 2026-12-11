// Asset: rock_crawler_jeep | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized-hero 4x4 rock crawler jeep with lifted wheel wells, openable doors,
// 7-slot grille, stinger winch bumper, solid axles, tailgate spare tire, and overland rack.

export const meta = {
    id: 'rock_crawler_jeep',
    name: 'Rock Crawler Jeep',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'jeep', 'rock_crawler', 'offroad', '4x4', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'canyon_amber', options: ['canyon_amber', 'ranger_olive', 'cobalt_trail'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.86, min: 3.54, max: 4.18, step: 0.16 },
        hasExpeditionRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Canyon Crawler', values: { colorway: 'canyon_amber', accentColor: '', chassisLength: 3.86, hasExpeditionRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short-Wheelbase Buggy', values: { colorway: 'cobalt_trail', accentColor: '', chassisLength: 3.54, hasExpeditionRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Overland Rig Open', values: { colorway: 'ranger_olive', accentColor: '', chassisLength: 4.18, hasExpeditionRack: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Trail Rig', values: { colorway: 'cobalt_trail', accentColor: '#00E5FF', chassisLength: 3.86, hasExpeditionRack: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Trail Spec', values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', chassisLength: 4.02, hasExpeditionRack: false, openAmount: 0.45, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['offroad_recovery_trailer', 'canyon_boulder_trail', 'trail_camp_tent', 'utility_atv_quad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['canyon_amber', 'ranger_olive', 'cobalt_trail'], 'canyon_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.54, 4.18, 3.86);
    const hasExpeditionRack = options.hasExpeditionRack !== undefined ? Boolean(options.hasExpeditionRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasExpeditionRack, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        canyon_amber: { body: '#D97B29', trim: '#23272F', interior: '#3B3632', rim: '#48505C', accent: '#C93B4B', light: '#FFF3D1' },
        ranger_olive: { body: '#4C6643', trim: '#22262B', interior: '#3D352B', rim: '#3D424A', accent: '#D4A24C', light: '#FF9E2C' },
        cobalt_trail: { body: '#2F6FD6', trim: '#1F242D', interior: '#2E3440', rim: '#B8C4D0', accent: '#FF6B35', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.canyon_amber;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.90 * S,
        groundClearance: 0.34 * S,
        beltlineY: 1.02 * S,
        roofY: 1.72 * S,
        rWheel: 0.43 * S,
        tireW: 0.33 * S,
        frontAxleZ: chassisLength * 0.33 * S,
        rearAxleZ: -chassisLength * 0.32 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.56 * S,
        doorRearZ: -0.34 * S,
        doorBotY: 0.46 * S
    });

    const matBody = makeMat('mat_jeep_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.72
    });
    const matTrim = makeMat('mat_jeep_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.06, microKind: 'rubber'
    });
    const matInterior = makeMat('mat_jeep_interior', 'cloth_accent', {
        color: pal.interior, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTire = makeMat('mat_jeep_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jeep_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_jeep_rotor', 'metal_hardware', {
        color: '#737B87', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_jeep_caliper', 'primary_surface', {
        color: pal.accent, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_jeep_steel', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matAccent = makeMat('mat_jeep_accent', 'primary_surface', {
        color: pal.accent, roughness: 0.32, metalness: 0.16
    });
    const matGlass = makeMat('mat_jeep_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.15,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_jeep_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_jeep_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.26,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHoodDecal = makeCanvasDecal('decal_hood_trail', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = w * 0.025;
        ctx.strokeRect(w * 0.11, h * 0.10, w * 0.78, h * 0.80);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `900 ${Math.round(h * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CRAWLER', w * 0.5, h * 0.42, w * 0.72);
        ctx.fillStyle = pal.accent;
        ctx.font = `800 ${Math.round(h * 0.15)}px sans-serif`;
        ctx.fillText('4X4 RUBICON', w * 0.5, h * 0.68, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.55, metalness: 0.05 });

    const matBadgeDecal = makeCanvasDecal('decal_trail_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#20252E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `900 ${Math.round(h * 0.20)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('4X4', cx, cy - h * 0.08, w * 0.65);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `700 ${Math.round(h * 0.11)}px sans-serif`;
        ctx.fillText('TRAIL RATED', cx, cy + h * 0.16, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.canyon_amber;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_jeep_body) matByName.mat_jeep_body.color.set(p.body);
        if (matByName.mat_jeep_interior) matByName.mat_jeep_interior.color.set(p.interior);
        if (matByName.mat_jeep_rim) matByName.mat_jeep_rim.color.set(p.rim);
        if (matByName.mat_jeep_caliper) matByName.mat_jeep_caliper.color.set(p.accent);
        if (matByName.mat_jeep_accent) matByName.mat_jeep_accent.color.set(p.accent);
        if (matByName.mat_jeep_light) {
            matByName.mat_jeep_light.color.set(lx);
            setDayEmissive(matByName.mat_jeep_light, lx, 0.32);
            setNightEmissive(matByName.mat_jeep_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.035 * S,
        trunkSlopeDrop: 0.015 * S,
        hoodLength: L.length * 0.32,
        trunkLength: L.length * 0.16,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('jeep_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const hoodBulge = makeMesh('hood_power_bulge', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.055 * S, 0.94 * S, 0.018 * S, 2, 2.4)), matBody);
    hoodBulge.position.set(0, L.beltlineY + 0.012 * S, L.doorFrontZ + 0.56 * S);
    chassisPivot.add(hoodBulge);
    mountSurfaceDecal('hood_trail_decal', hoodBulge, matHoodDecal, [0.76 * S, 0.72 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const latch = makeMesh(`hood_latch_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.05 * S, 0.065 * S, 0.11 * S, 0.01 * S, 1, 2.4), matTrim);
        latch.position.set(sgn * (L.width * 0.495), L.beltlineY - 0.09 * S, L.length * 0.5 - 0.36 * S);
        chassisPivot.add(latch);
    }

    const grilleY = L.groundClearance + 0.38 * S;
    const grilleFrame = markNamedPart(makeMesh('jeep_front_grille', makeRecessedPanel(L.width * 0.54, 0.34 * S, 0.08 * S, 0.028 * S, 0.045 * S, 0.008 * S), matTrim));
    grilleFrame.position.set(0, grilleY, L.length * 0.5 - 0.008 * S);
    chassisPivot.add(grilleFrame);

    for (let i = -3; i <= 3; i++) {
        const slotBar = makeMesh(`grille_slat_${i + 3}`, makeRoundedBox(0.038 * S, 0.26 * S, 0.04 * S, 0.008 * S, 1, 2.5), matBody);
        slotBar.position.set(i * 0.125 * S, grilleY, L.length * 0.5 + 0.008 * S);
        chassisPivot.add(slotBar);
    }

    const hlBezelGeo = makeLatheProfile([
        [0, 0], [0.125 * S, 0], [0.13 * S, 0.055 * S], [0.105 * S, 0.065 * S], [0, 0.065 * S]
    ], 14);
    hlBezelGeo.rotateX(Math.PI * 0.5);
    const hlLensGeo = makeLatheProfile([
        [0, 0], [0.102 * S, 0], [0.098 * S, 0.032 * S], [0, 0.042 * S]
    ], 14);
    hlLensGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlX = sgn * 0.67 * S;
        const bezel = makeMesh(`headlight_bezel_${tag}`, hlBezelGeo, matTrim);
        bezel.position.set(hlX, grilleY + 0.03 * S, L.length * 0.5 - 0.025 * S);
        const lens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matLight, false);
        lens.position.set(hlX, grilleY + 0.03 * S, L.length * 0.5 + 0.015 * S);
        chassisPivot.add(bezel, lens);
    }
    hlBezelGeo.dispose();
    hlLensGeo.dispose();

    const frontBumperZ = L.length * 0.5 + 0.09 * S;
    const frontBumper = markNamedPart(makeMesh('front_steel_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.18 * S, 0.24 * S, 0.022 * S, 2, 2.5)), matTrim));
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, frontBumperZ);
    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.94 * S, 0.045 * S, 0.44 * S, 0.01 * S, 1, 2.5)), matSteel);
    skidPlate.position.set(0, L.groundClearance - 0.01 * S, L.length * 0.5 - 0.04 * S);
    skidPlate.rotation.x = -0.44;
    chassisPivot.add(frontBumper, skidPlate);

    const stingerGeo = makeTaperedTube([
        [-0.36 * S, L.groundClearance + 0.18 * S, frontBumperZ + 0.02 * S],
        [-0.24 * S, L.groundClearance + 0.54 * S, frontBumperZ + 0.18 * S],
        [0, L.groundClearance + 0.64 * S, frontBumperZ + 0.23 * S],
        [0.24 * S, L.groundClearance + 0.54 * S, frontBumperZ + 0.18 * S],
        [0.36 * S, L.groundClearance + 0.18 * S, frontBumperZ + 0.02 * S]
    ], 0.032 * S, 14, 8);
    chassisPivot.add(markNamedPart(makeMesh('front_stinger_bullbar', stingerGeo, matTrim)));
    stingerGeo.dispose();

    const winchDrumGeo = makeLatheProfile([
        [0, -0.14 * S], [0.095 * S, -0.14 * S], [0.095 * S, -0.11 * S],
        [0.072 * S, -0.10 * S], [0.072 * S, 0.10 * S],
        [0.095 * S, 0.11 * S], [0.095 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = markNamedPart(makeMesh('front_winch_drum', winchDrumGeo, matSteel));
    winchDrum.position.set(0, L.groundClearance + 0.24 * S, frontBumperZ + 0.02 * S);
    winchDrumGeo.dispose();
    const fairlead = makeMesh('winch_fairlead', makeRecessedPanel(0.28 * S, 0.09 * S, 0.05 * S, 0.02 * S, 0.025 * S, 0.006 * S), matSteel);
    fairlead.position.set(0, L.groundClearance + 0.13 * S, frontBumperZ + 0.11 * S);
    chassisPivot.add(winchDrum, fairlead);

    const shackleGeo = makeTaperedTube([
        [-0.038 * S, 0.02 * S, 0], [-0.042 * S, -0.055 * S, 0.025 * S],
        [0, -0.08 * S, 0.04 * S], [0.042 * S, -0.055 * S, 0.025 * S], [0.038 * S, 0.02 * S, 0]
    ], 0.015 * S, 10, 6);
    for (const sgn of [-1, 1]) {
        const shF = makeMesh(`front_shackle_${sgn > 0 ? 'l' : 'r'}`, shackleGeo, matAccent);
        shF.position.set(sgn * 0.44 * S, L.groundClearance + 0.12 * S, frontBumperZ + 0.12 * S);
        const shR = makeMesh(`rear_shackle_${sgn > 0 ? 'l' : 'r'}`, shackleGeo, matAccent);
        shR.rotation.y = Math.PI;
        shR.position.set(sgn * 0.46 * S, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.16 * S);
        chassisPivot.add(shF, shR);
    }
    shackleGeo.dispose();

    const rearBumperZ = -L.length * 0.5 - 0.06 * S;
    const rearBumper = markNamedPart(makeMesh('rear_steel_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.18 * S, 0.22 * S, 0.022 * S, 2, 2.5)), matTrim));
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, rearBumperZ);
    const hitch = makeMesh('rear_hitch_receiver', makeRecessedPanel(0.16 * S, 0.12 * S, 0.12 * S, 0.024 * S, 0.06 * S, 0.008 * S), matTrim);
    hitch.rotation.y = Math.PI;
    hitch.position.set(0, L.groundClearance + 0.04 * S, rearBumperZ - 0.08 * S);
    chassisPivot.add(rearBumper, hitch);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.046 * S, 0.16 * S], [0.036 * S, 0.16 * S], [0, 0.15 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustTip = makeMesh('rear_exhaust_tip', exhaustGeo, matSteel);
    exhaustTip.position.set(-0.56 * S, L.groundClearance + 0.03 * S, rearBumperZ - 0.06 * S);
    chassisPivot.add(exhaustTip);
    exhaustGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.24 * S, 0.08 * S, 0.022 * S, 0.034 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.beltlineY - 0.20 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.18 * S, 0.03 * S, 0.01 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, L.beltlineY - 0.20 * S, -L.length * 0.5 - 0.02 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    const spareMount = makeMesh('spare_tire_carrier', makeRoundedBox(0.28 * S, 0.28 * S, 0.22 * S, 0.02 * S, 1, 2.4), matTrim);
    spareMount.position.set(0, L.beltlineY - 0.12 * S, -L.length * 0.5 - 0.08 * S);
    chassisPivot.add(spareMount);
    const spareHolder = new THREE.Group();
    spareHolder.name = 'spare_wheel_mount';
    spareHolder.position.set(0, L.beltlineY - 0.06 * S, -L.length * 0.5 - 0.26 * S);
    spareHolder.rotation.y = Math.PI * 0.5;
    buildVehicleWheel('spare_wheel_rear', spareHolder, {
        scale: S, wheelR: L.rWheel * 0.94, tireW: L.tireW * 0.92, side: 'r'
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    chassisPivot.add(spareHolder);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slider = makeMesh(`rock_slider_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.085 * S, 1.38 * S, 0.018 * S, 2, 2.5)), matTrim);
        slider.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.04 * S, 0.05 * S);
        chassisPivot.add(slider);
        for (const zOff of [-0.42 * S, 0.42 * S]) {
            makeStrutBetween(`slider_mount_${tag}_${zOff > 0 ? 'f' : 'r'}`, [sgn * (L.width * 0.44), L.groundClearance + 0.06 * S, zOff], [sgn * (L.width * 0.5 + 0.03 * S), L.groundClearance + 0.04 * S, zOff], 0.026 * S, matTrim, { parent: chassisPivot });
        }
    }

    const gh = buildVehicleGreenhouse('jeep_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.44,
        roofHalfW: L.width * 0.41,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: -L.length * 0.44,
        rearTopZ: -L.length * 0.41,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matTrim, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matTrim, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_badge_${side}`, door.outerPanel, matBadgeDecal, [0.22 * S, 0.22 * S], {
            face: side === 'l' ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.005 * S,
            offsetUV: [0, 0.04 * S], parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim, interior: matInterior });

    const snorkelGeo = makeTaperedTube([
        [-L.width * 0.48, L.beltlineY - 0.14 * S, L.doorFrontZ + 0.36 * S],
        [-L.width * 0.525, L.beltlineY - 0.04 * S, L.doorFrontZ + 0.10 * S],
        [-L.width * 0.48, L.beltlineY + 0.18 * S, L.doorFrontZ - 0.06 * S],
        [-L.width * 0.445, L.roofY - 0.04 * S, L.doorFrontZ - 0.21 * S]
    ], 0.048 * S, 14, 8);
    chassisPivot.add(markNamedPart(makeMesh('intake_snorkel_r', snorkelGeo, matTrim)));
    snorkelGeo.dispose();
    const snorkelHead = makeMesh('snorkel_ram_head', makeRoundedBox(0.11 * S, 0.13 * S, 0.18 * S, 0.02 * S, 1, 2.4), matTrim);
    snorkelHead.position.set(-L.width * 0.445, L.roofY + 0.02 * S, L.doorFrontZ - 0.17 * S);
    chassisPivot.add(snorkelHead);

    const whipGeo = makeTaperedTube([
        [L.width * 0.47, L.beltlineY - 0.06 * S, -L.length * 0.45],
        [L.width * 0.51, L.roofY + 0.16 * S, -L.length * 0.48],
        [L.width * 0.54, L.roofY + 0.48 * S, -L.length * 0.52]
    ], [0.016 * S, 0.009 * S, 0.005 * S], 10, 6);
    chassisPivot.add(makeMesh('trail_whip_antenna_l', whipGeo, matTrim));
    whipGeo.dispose();
    const whipFlag = makeMesh('trail_whip_flag_l', makeRoundedBox(0.014 * S, 0.09 * S, 0.16 * S, 0.004 * S, 1, 2.4), matAccent);
    whipFlag.position.set(L.width * 0.54, L.roofY + 0.43 * S, -L.length * 0.59);
    chassisPivot.add(whipFlag);

    if (hasExpeditionRack) {
        const rackY = L.roofY + 0.09 * S;
        const rackW = L.width * 0.38;
        const rackFrontZ = L.doorFrontZ - 0.28 * S;
        const rackRearZ = -L.length * 0.39;
        const corners = [
            [-rackW, rackY, rackFrontZ], [rackW, rackY, rackFrontZ],
            [rackW, rackY, rackRearZ], [-rackW, rackY, rackRearZ]
        ];
        for (let i = 0; i < 4; i++) {
            const pA = corners[i];
            const pB = corners[(i + 1) % 4];
            makeStrutBetween(`rack_rail_${i}`, pA, pB, 0.022 * S, matTrim, { parent: chassisPivot });
            makeStrutBetween(`rack_post_${i}`, [pA[0], L.roofY - 0.02 * S, pA[2]], pA, 0.022 * S, matTrim, { parent: chassisPivot });
        }
        for (const zFrac of [0.25, 0.5, 0.75]) {
            const zBar = rackRearZ + (rackFrontZ - rackRearZ) * zFrac;
            makeStrutBetween(`rack_cross_${Math.round(zFrac * 100)}`, [-rackW, rackY - 0.015 * S, zBar], [rackW, rackY - 0.015 * S, zBar], 0.016 * S, matTrim, { parent: chassisPivot });
        }

        const lightBarHousing = markNamedPart(makeMesh('roof_led_lightbar', makeRoundedBox(1.18 * S, 0.085 * S, 0.11 * S, 0.016 * S, 2, 2.5), matTrim));
        lightBarHousing.position.set(0, rackY + 0.055 * S, rackFrontZ + 0.03 * S);
        const lightBarLens = makeMesh('roof_led_lens', makeRoundedBox(1.08 * S, 0.048 * S, 0.035 * S, 0.008 * S, 1, 2.6), matLight, false);
        lightBarLens.position.set(0, rackY + 0.055 * S, rackFrontZ + 0.082 * S);
        chassisPivot.add(lightBarHousing, lightBarLens);

        for (let b = 0; b < 2; b++) {
            const board = makeMesh(`traction_board_${b}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.034 * S, 1.06 * S, 0.012 * S, 1, 2.5)), matAccent);
            board.position.set(0.32 * S, rackY + (0.016 + b * 0.036) * S, (rackFrontZ + rackRearZ) * 0.5 - 0.06 * S);
            chassisPivot.add(board);
        }

        const cargoCase = markNamedPart(makeMesh('roof_cargo_case', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.18 * S, 0.96 * S, 0.024 * S, 2, 2.4)), matTrim));
        cargoCase.position.set(-0.28 * S, rackY + 0.08 * S, (rackFrontZ + rackRearZ) * 0.5 - 0.08 * S);
        chassisPivot.add(cargoCase);

        const jerrycan = makeMesh('overland_jerrycan', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.42 * S, 0.30 * S, 0.024 * S, 2, 2.4)), matAccent);
        jerrycan.position.set(rackW + 0.09 * S, L.roofY - 0.16 * S, rackRearZ + 0.24 * S);
        chassisPivot.add(jerrycan);
    }

    const diffGeo = makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.1, scaleY: 1.0, scaleZ: 1.15 });
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.065 * S, 0.046 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`solid_axle_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        const diff = makeMesh(`diff_pumpkin_${axleTag}`, diffGeo, matTrim);
        diff.position.set(axleTag === 'f' ? -0.14 * S : 0.10 * S, L.rWheel, zPos);
        chassisPivot.add(diff);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(`coilover_shock_${axleTag}${side}`, [sgn * 0.56 * S, L.rWheel + 0.04 * S, zPos], [sgn * 0.48 * S, L.groundClearance + 0.46 * S, zPos], 0.036 * S, matAccent, { parent: chassisPivot });
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel + 0.01 * S, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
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
    diffGeo.dispose();
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.36 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('top_stack', chassisPivot, [0, L.roofY + (hasExpeditionRack ? 0.16 : 0.04) * S, -0.35 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(chassisPivot, { name: 'col_jeep_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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