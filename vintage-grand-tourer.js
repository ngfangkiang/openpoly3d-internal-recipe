// Asset: vintage_grand_tourer | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// 16A_wheeled_aircraft | wheeled_vehicle | Stylized Hero Classic Vintage Car

export const meta = {
    id: 'vintage_grand_tourer',
    name: 'Vintage Grand Tourer',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'vintage', 'classic_car', 'tourer', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'british_racing_green', options: ['british_racing_green', 'ivory_champagne', 'burgundy_tourer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.08, min: 3.76, max: 4.40, step: 0.16 },
        hasLuggageRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'British Grand Tourer', values: { colorway: 'british_racing_green', accentColor: '', chassisLength: 4.08, hasLuggageRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Roadster', values: { colorway: 'burgundy_tourer', accentColor: '', chassisLength: 3.76, hasLuggageRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Salon Open', values: { colorway: 'ivory_champagne', accentColor: '', chassisLength: 4.40, hasLuggageRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Boulevard', values: { colorway: 'british_racing_green', accentColor: '#FFD07B', chassisLength: 4.08, hasLuggageRack: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Riviera Open Tourer', values: { colorway: 'burgundy_tourer', accentColor: '#FF9E2C', chassisLength: 4.24, hasLuggageRack: true, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vintage_gas_pump', 'cobblestone_boulevard_road', 'vintage_street_lamp', 'classic_roadster_garage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['british_racing_green', 'ivory_champagne', 'burgundy_tourer'], 'british_racing_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.76, 4.40, 4.08);
    const hasLuggageRack = options.hasLuggageRack !== undefined ? Boolean(options.hasLuggageRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasLuggageRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        british_racing_green: { body: '#1E4D36', roof: '#F2E8D5', leather: '#6B3E26', rim: '#D6DFE8', brass: '#D4A24C', lamp: '#FFE19C', number: '27' },
        ivory_champagne: { body: '#EDE0C8', roof: '#3A322C', leather: '#7C482B', rim: '#D8C292', brass: '#D9A74A', lamp: '#FFDF91', number: '08' },
        burgundy_tourer: { body: '#6E1E2B', roof: '#F5EBD8', leather: '#4D2B1B', rim: '#D6DFE8', brass: '#D4A24C', lamp: '#FFD68A', number: '54' }
    };
    const pal = PALETTES[colorway] || PALETTES.british_racing_green;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.90 * S,
        groundClearance: 0.24 * S,
        beltlineY: 0.90 * S,
        roofY: 1.62 * S,
        rWheel: 0.40 * S,
        tireW: 0.26 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.84 * S,
        doorFrontZ: 0.54 * S,
        doorRearZ: -0.34 * S,
        hoodLength: Math.max(1.22, chassisLength * 0.34) * S,
        trunkLength: Math.max(0.84, chassisLength * 0.23) * S,
        rHeadlight: 0.125 * S,
        rFog: 0.082 * S,
        rTail: 0.068 * S,
        hasLuggageRack: hasLuggageRack ? 1 : 0
    });

    const matBody = makeMat('mat_vintage_body', 'primary_surface', {
        color: pal.body, roughness: 0.22, metalness: 0.16, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.10
    });
    const matRoof = makeMat('mat_vintage_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.36, metalness: 0.06, microKind: 'leather', hdrClearcoat: 0.25
    });
    const matTrim = makeMat('mat_vintage_trim', 'secondary_trim', {
        color: '#23272E', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_vintage_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matWood = makeMat('mat_vintage_wood', 'wood_natural', {
        color: '#6E4121', roughness: 0.54, metalness: 0.04, microKind: 'wood', hdrClearcoat: 0.45
    });
    const matChrome = makeMat('mat_vintage_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_vintage_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTire = makeMat('mat_vintage_tire', 'secondary_trim', {
        color: '#1E2126', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWhitewall = makeMat('mat_vintage_whitewall', 'secondary_trim', {
        color: '#F3ECE0', roughness: 0.62, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_vintage_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_vintage_rotor', 'metal_hardware', {
        color: '#6B727D', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_vintage_caliper', 'metal_hardware', {
        color: '#464C54', roughness: 0.42, metalness: 0.48, aoAxis: 'radial_x'
    });
    const matWheelChrome = makeMat('mat_vintage_wheel_chrome', 'metal_hardware', {
        color: '#E2E9F0', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_vintage_glass', 'glass_clear', {
        color: '#9AD4EA', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_vintage_headlight', 'emissive_core', {
        color: lampHex, roughness: 0.12, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.28, nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_vintage_taillight', 'emissive_core', {
        color: '#E82234', roughness: 0.14, metalness: 0.05,
        emissive: '#E82234', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#E82234', dayEmissiveIntensity: 0.24, nightEmissive: '#E82234', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalPlateMat = makeCanvasDecal('mat_vintage_plate', (ctx, w, h) => {
        ctx.fillStyle = '#191C22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D8C7A0';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5ECD8';
        ctx.font = 'bold 84px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GT 1958', w * 0.5, h * 0.54, w * 0.86);
    }, { width: 512, height: 192, roughness: 0.38, metalness: 0.15, transparent: false });

    const decalRoundelMat = makeCanvasDecal('mat_vintage_roundel', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#F6EFE0';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1E242C';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = '#1E242C';
        ctx.font = 'bold 190px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.number, cx, cy + 8, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.05, clipCircle: true });

    const decalBadgeMat = makeCanvasDecal('mat_vintage_badge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#B82934';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E0B85A';
        ctx.lineWidth = 18;
        ctx.stroke();
        ctx.fillStyle = '#F7F1E3';
        ctx.font = 'bold 110px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GT', cx, cy + 6, w * 0.66);
    }, { width: 256, height: 256, roughness: 0.25, metalness: 0.25, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.british_racing_green;
        const lx = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_vintage_body) matByName.mat_vintage_body.color.set(p.body);
        if (matByName.mat_vintage_roof) matByName.mat_vintage_roof.color.set(p.roof);
        if (matByName.mat_vintage_leather) matByName.mat_vintage_leather.color.set(p.leather);
        if (matByName.mat_vintage_rim) matByName.mat_vintage_rim.color.set(p.rim);
        if (matByName.mat_vintage_brass) matByName.mat_vintage_brass.color.set(p.brass);
        if (matByName.mat_vintage_headlight) {
            matByName.mat_vintage_headlight.color.set(lx);
            setDayEmissive(matByName.mat_vintage_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_vintage_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.04 * S,
        trunkSlopeDrop: 0.06 * S,
        hoodLength: L.hoodLength,
        trunkLength: L.trunkLength,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('vintage_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const hoodZ = L.doorFrontZ + (L.length * 0.5 - L.doorFrontZ) * 0.50;
    const hoodLen = Math.max(0.82 * S, L.length * 0.5 - L.doorFrontZ - 0.16 * S);
    const hoodDome = makeMesh('hood_power_dome', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.11 * S, hoodLen, 0.042 * S, 2, 2.4, { taper: 0.88 })), matBody);
    hoodDome.position.set(0, L.beltlineY + 0.015 * S, hoodZ);
    const hoodSpine = makeMesh('hood_chrome_spine', makeRoundedBox(0.048 * S, 0.024 * S, hoodLen * 0.94, 0.010 * S, 2, 2.6), matChrome);
    hoodSpine.position.set(0, L.beltlineY + 0.072 * S, hoodZ);
    chassisPivot.add(hoodDome, hoodSpine);

    mountSurfaceDecal('hood_rally_roundel', hoodDome, decalRoundelMat, [0.56 * S, 0.56 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0.16 * S, 0.04 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    const mascotBaseGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.018 * S], [0.016 * S, 0.042 * S], [0.022 * S, 0.058 * S], [0, 0.068 * S]], 10);
    const mascotBase = makeMesh('hood_mascot_base', mascotBaseGeo, matChrome);
    mascotBase.position.set(0, L.beltlineY + 0.055 * S, L.length * 0.5 - 0.16 * S);
    const wingPts = [[0, 0], [0.015 * S, 0.045 * S], [0.085 * S, 0.072 * S], [0.095 * S, 0.048 * S], [0.040 * S, 0.012 * S]];
    const mascotWingGeo = makeBeveledExtrude(wingPts, 0.012 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });
    const mascotWing = makeMesh('hood_mascot_wing', mascotWingGeo, matChrome);
    mascotWing.rotation.y = Math.PI;
    mascotWing.position.set(0, L.beltlineY + 0.092 * S, L.length * 0.5 - 0.14 * S);
    chassisPivot.add(mascotBase, mascotWing);
    mascotBaseGeo.dispose();
    mascotWingGeo.dispose();

    const grilleW = 0.62 * S;
    const grilleH = 0.44 * S;
    const grilleY = L.groundClearance + 0.36 * S;
    const grilleZ = L.length * 0.5 - 0.006 * S;
    const grilleFrame = markNamedPart(makeMesh('radiator_grille_frame', makeRecessedPanel(grilleW, grilleH, 0.09 * S, 0.042 * S, 0.048 * S, 0.012 * S), matChrome));
    grilleFrame.position.set(0, grilleY, grilleZ);
    const grilleBacking = makeMesh('radiator_grille_core', makeRoundedBox(grilleW - 0.08 * S, grilleH - 0.08 * S, 0.02 * S, 0.005 * S, 1, 2.2), matTrim);
    grilleBacking.position.set(0, grilleY, grilleZ + 0.006 * S);
    chassisPivot.add(grilleFrame, grilleBacking);

    const slatGeo = makeRoundedBox(0.018 * S, grilleH - 0.075 * S, 0.024 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < 7; i++) {
        const xSlat = (-0.21 + i * 0.07) * S;
        const slat = makeMesh(`grille_slat_${i + 1}`, slatGeo, matChrome);
        slat.position.set(xSlat, grilleY, grilleZ + 0.024 * S);
        chassisPivot.add(slat);
    }
    slatGeo.dispose();

    const badgeGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.016 * S], [0.046 * S, 0.022 * S], [0, 0.022 * S]], 14);
    badgeGeo.rotateX(Math.PI * 0.5);
    const badgePlinth = makeMesh('radiator_badge_plinth', badgeGeo, matBrass);
    badgePlinth.position.set(0, grilleY + grilleH * 0.48, grilleZ + 0.036 * S);
    chassisPivot.add(badgePlinth);
    badgeGeo.dispose();
    mountSurfaceDecal('radiator_badge_decal', badgePlinth, decalBadgeMat, [0.082 * S, 0.082 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: chassisPivot
    });

    const fBumperZ = L.length * 0.5 + 0.10 * S;
    const fBumperY = L.groundClearance + 0.12 * S;
    const fBumperGeo = makeTaperedTube([
        [-L.width * 0.49, fBumperY, fBumperZ - 0.14 * S],
        [-L.width * 0.36, fBumperY, fBumperZ],
        [0, fBumperY, fBumperZ + 0.03 * S],
        [L.width * 0.36, fBumperY, fBumperZ],
        [L.width * 0.49, fBumperY, fBumperZ - 0.14 * S]
    ], 0.044 * S, 18, 10, { profile: 'd_trim', aspect: 1.4, normalHint: [0, 0, 1] });
    chassisPivot.add(markNamedPart(makeMesh('front_chrome_bumper', fBumperGeo, matChrome)));
    fBumperGeo.dispose();

    const overriderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.19 * S, 0.085 * S, 0.018 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fOver = makeMesh(`front_overrider_${tag}`, overriderGeo, matChrome);
        fOver.position.set(sgn * 0.44 * S, fBumperY + 0.02 * S, fBumperZ + 0.02 * S);
        chassisPivot.add(fOver);
        makeStrutBetween(`front_bumper_mount_${tag}`, [sgn * 0.44 * S, fBumperY, L.length * 0.5 - 0.04 * S], [sgn * 0.44 * S, fBumperY, fBumperZ], 0.024 * S, matTrim, { parent: chassisPivot });
    }

    const frontPlate = makeMesh('front_license_plate', makeRoundedBox(0.36 * S, 0.13 * S, 0.022 * S, 0.006 * S, 1, 2.4), matTrim);
    frontPlate.position.set(0, fBumperY - 0.04 * S, fBumperZ + 0.042 * S);
    chassisPivot.add(frontPlate);
    mountSurfaceDecal('front_plate_decal', frontPlate, decalPlateMat, [0.33 * S, 0.115 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: chassisPivot
    });

    const hlBucketGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 0.45, 0.018 * S], [L.rHeadlight * 0.96, 0.095 * S],
        [L.rHeadlight, 0.19 * S], [L.rHeadlight * 0.86, 0.21 * S], [0, 0.21 * S]
    ], 14);
    hlBucketGeo.rotateX(Math.PI * 0.5);
    const hlLensGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 0.84, 0], [L.rHeadlight * 0.82, 0.022 * S],
        [L.rHeadlight * 0.52, 0.042 * S], [0, 0.050 * S]
    ], 14);
    hlLensGeo.rotateX(Math.PI * 0.5);

    const fogBucketGeo = makeLatheProfile([
        [0, 0], [L.rFog * 0.50, 0.015 * S], [L.rFog, 0.075 * S],
        [L.rFog * 0.90, 0.115 * S], [0, 0.115 * S]
    ], 12);
    fogBucketGeo.rotateX(Math.PI * 0.5);
    const fogLensGeo = makeLatheProfile([
        [0, 0], [L.rFog * 0.84, 0], [L.rFog * 0.60, 0.026 * S], [0, 0.032 * S]
    ], 12);
    fogLensGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlX = sgn * 0.66 * S;
        const hlY = L.beltlineY - 0.14 * S;
        const hlZ = L.length * 0.5 - 0.12 * S;
        const bucket = markNamedPart(makeMesh(`headlight_bucket_${tag}`, hlBucketGeo, matChrome));
        bucket.position.set(hlX, hlY, hlZ);
        const lens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matHeadlight, false);
        lens.position.set(hlX, hlY, hlZ + 0.185 * S);
        chassisPivot.add(bucket, lens);
        makeStrutBetween(`headlight_stalk_${tag}`, [hlX * 0.92, hlY - 0.10 * S, hlZ + 0.05 * S], [hlX, hlY - 0.02 * S, hlZ + 0.08 * S], 0.026 * S, matChrome, { parent: chassisPivot });

        const fogX = sgn * 0.31 * S;
        const fogY = fBumperY + 0.105 * S;
        const fogZ = fBumperZ - 0.04 * S;
        const fogBucket = makeMesh(`fog_lamp_bucket_${tag}`, fogBucketGeo, matChrome);
        fogBucket.position.set(fogX, fogY, fogZ);
        const fogLens = makeMesh(`fog_lamp_lens_${tag}`, fogLensGeo, matHeadlight, false);
        fogLens.position.set(fogX, fogY, fogZ + 0.098 * S);
        chassisPivot.add(fogBucket, fogLens);
        makeStrutBetween(`fog_lamp_stalk_${tag}`, [fogX, fBumperY, fBumperZ + 0.01 * S], [fogX, fogY - 0.02 * S, fogZ + 0.04 * S], 0.016 * S, matChrome, { parent: chassisPivot });
    }
    hlBucketGeo.dispose();
    hlLensGeo.dispose();
    fogBucketGeo.dispose();
    fogLensGeo.dispose();

    const boardLen = Math.max(0.86 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15);
    const boardZ = (L.frontAxleZ + L.rearAxleZ) * 0.5;
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.052 * S, boardLen, 0.014 * S, 2, 2.4));
    const boardTrimGeo = makeRoundedBox(0.022 * S, 0.032 * S, boardLen * 0.96, 0.008 * S, 1, 2.5);
    const spearGeo = makeRoundedBox(0.024 * S, 0.028 * S, L.length * 0.42, 0.008 * S, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const board = makeMesh(`running_board_${tag}`, boardGeo, matTrim);
        board.position.set(sgn * (L.width * 0.5 + 0.045 * S), L.groundClearance + 0.032 * S, boardZ);
        const bTrim = makeMesh(`running_board_trim_${tag}`, boardTrimGeo, matChrome);
        bTrim.position.set(sgn * (L.width * 0.5 + 0.132 * S), L.groundClearance + 0.032 * S, boardZ);
        const spear = makeMesh(`side_chrome_spear_${tag}`, spearGeo, matChrome);
        spear.position.set(sgn * (L.width * 0.5 + 0.006 * S), L.beltlineY - 0.08 * S, L.doorFrontZ + 0.46 * S);

        const louverGeo = makeRecessedPanel(0.032 * S, 0.16 * S, 0.44 * S, 0.018 * S, 0.018 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const louver = makeMesh(`hood_side_louver_${tag}`, louverGeo, matChrome);
        louver.position.set(sgn * (L.width * 0.5 + 0.004 * S), L.beltlineY - 0.22 * S, L.doorFrontZ + 0.42 * S);
        chassisPivot.add(board, bTrim, spear, louver);
        louverGeo.dispose();
    }
    boardGeo.dispose();
    boardTrimGeo.dispose();
    spearGeo.dispose();

    const gh = buildVehicleGreenhouse('vintage_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.44,
        roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 0.24 * S,
        rearBotZ: -1.12 * S,
        rearTopZ: -0.78 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matRoof, trim: matChrome, glass: matGlass });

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
        }, { body: matBody, trim: matChrome, interior: matLeather, glass: matGlass, accent: matBrass });
        buildVehicleSideMirror(side, door, { body: matChrome, trim: matChrome, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        hudColor: lampHex
    }, { trim: matWood, interior: matLeather, body: matBody, hardware: matChrome });

    // Hero Asymmetry 1: Brass bulb horn mounted on driver-side (+X) cowl
    const hornGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.01 * S], [0.016 * S, 0.08 * S],
        [0.028 * S, 0.18 * S], [0.064 * S, 0.27 * S], [0.056 * S, 0.28 * S], [0, 0.26 * S]
    ], 12);
    hornGeo.rotateX(Math.PI * 0.5);
    const hornTrumpet = makeMesh('cowl_brass_horn', hornGeo, matBrass);
    hornTrumpet.position.set(L.width * 0.47, L.beltlineY + 0.04 * S, L.doorFrontZ + 0.12 * S);
    const hornBulbGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.02 * S], [0.044 * S, 0.06 * S], [0.024 * S, 0.10 * S], [0, 0.105 * S]], 10);
    hornBulbGeo.rotateX(-Math.PI * 0.5);
    const hornBulb = makeMesh('cowl_horn_bulb', hornBulbGeo, matTrim);
    hornBulb.position.set(L.width * 0.47, L.beltlineY + 0.04 * S, L.doorFrontZ + 0.13 * S);
    chassisPivot.add(hornTrumpet, hornBulb);
    makeStrutBetween('cowl_horn_bracket', [L.width * 0.42, L.beltlineY - 0.02 * S, L.doorFrontZ + 0.18 * S], [L.width * 0.47, L.beltlineY + 0.03 * S, L.doorFrontZ + 0.20 * S], 0.014 * S, matBrass, { parent: chassisPivot });
    hornGeo.dispose();
    hornBulbGeo.dispose();

    // Hero Asymmetry 2: Vintage telescopic chrome whip antenna on rear-right (-X) fender
    const antBaseX = -L.width * 0.44;
    const antBaseZ = -L.length * 0.5 + 0.34 * S;
    const antBaseGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.024 * S, 0.032 * S], [0.012 * S, 0.045 * S], [0, 0.045 * S]], 10);
    const antBase = makeMesh('rear_antenna_base', antBaseGeo, matChrome);
    antBase.position.set(antBaseX, L.beltlineY - 0.065 * S, antBaseZ);
    chassisPivot.add(antBase);
    makeStrutBetween('rear_antenna_mast', [antBaseX, L.beltlineY - 0.04 * S, antBaseZ], [antBaseX - 0.04 * S, L.roofY + 0.18 * S, antBaseZ - 0.10 * S], [0.008 * S, 0.004 * S], matChrome, { parent: chassisPivot });
    antBaseGeo.dispose();

    const rBumperZ = -L.length * 0.5 - 0.09 * S;
    const rBumperY = L.groundClearance + 0.14 * S;
    const rBumperGeo = makeTaperedTube([
        [-L.width * 0.48, rBumperY, rBumperZ + 0.13 * S],
        [-L.width * 0.35, rBumperY, rBumperZ],
        [0, rBumperY, rBumperZ - 0.025 * S],
        [L.width * 0.35, rBumperY, rBumperZ],
        [L.width * 0.48, rBumperY, rBumperZ + 0.13 * S]
    ], 0.042 * S, 18, 10, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, -1] });
    chassisPivot.add(markNamedPart(makeMesh('rear_chrome_bumper', rBumperGeo, matChrome)));
    rBumperGeo.dispose();

    const tlHousingGeo = makeLatheProfile([
        [0, 0], [L.rTail * 0.55, 0.014 * S], [L.rTail, 0.065 * S],
        [L.rTail * 0.88, 0.11 * S], [0, 0.11 * S]
    ], 12);
    tlHousingGeo.rotateX(-Math.PI * 0.5);
    const tlLensGeo = makeLatheProfile([
        [0, 0], [L.rTail * 0.82, 0], [L.rTail * 0.56, 0.028 * S], [0, 0.036 * S]
    ], 12);
    tlLensGeo.rotateX(-Math.PI * 0.5);

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.040 * S, 0.02 * S],
        [0.040 * S, 0.18 * S], [0.028 * S, 0.18 * S], [0, 0.15 * S]
    ], 10);
    exhaustGeo.rotateX(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rOver = makeMesh(`rear_overrider_${tag}`, overriderGeo, matChrome);
        rOver.position.set(sgn * 0.44 * S, rBumperY + 0.018 * S, rBumperZ - 0.018 * S);
        chassisPivot.add(rOver);
        makeStrutBetween(`rear_bumper_mount_${tag}`, [sgn * 0.44 * S, rBumperY, -L.length * 0.5 + 0.04 * S], [sgn * 0.44 * S, rBumperY, rBumperZ], 0.022 * S, matTrim, { parent: chassisPivot });

        const tlX = sgn * 0.68 * S;
        const tlY = L.beltlineY - 0.24 * S;
        const tlZ = -L.length * 0.5 + 0.04 * S;
        const tlHousing = makeMesh(`taillight_housing_${tag}`, tlHousingGeo, matChrome);
        tlHousing.position.set(tlX, tlY, tlZ);
        const tlLens = makeMesh(`taillight_lens_${tag}`, tlLensGeo, matTailLight, false);
        tlLens.position.set(tlX, tlY, tlZ - 0.096 * S);
        const pipe = makeMesh(`exhaust_pipe_${tag}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.46 * S, L.groundClearance + 0.04 * S, -L.length * 0.5 + 0.06 * S);
        chassisPivot.add(tlHousing, tlLens, pipe);
    }
    overriderGeo.dispose();
    tlHousingGeo.dispose();
    tlLensGeo.dispose();
    exhaustGeo.dispose();

    const rearPlate = makeMesh('rear_license_plate', makeRoundedBox(0.36 * S, 0.13 * S, 0.022 * S, 0.006 * S, 1, 2.4), matTrim);
    rearPlate.position.set(0, L.groundClearance + 0.32 * S, -L.length * 0.5 - 0.006 * S);
    chassisPivot.add(rearPlate);
    mountSurfaceDecal('rear_plate_decal', rearPlate, decalPlateMat, [0.33 * S, 0.115 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: chassisPivot
    });

    let luggageGroup = null;
    if (hasLuggageRack) {
        luggageGroup = makeGroup('rear_luggage_assembly');
        const deckY = L.beltlineY - 0.06 * S;
        const rackZ = -L.length * 0.5 + 0.42 * S;
        const rackW = 0.86 * S;
        const rackD = 0.46 * S;
        const rackY = deckY + 0.08 * S;

        const rackFrame = makeMesh('luggage_rack_frame', makeRoundedBox(rackW, 0.028 * S, rackD, 0.010 * S, 2, 2.4), matChrome);
        rackFrame.position.set(0, rackY, rackZ);
        luggageGroup.add(rackFrame);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const lx = sx * (rackW * 0.42);
                const lz = rackZ + sz * (rackD * 0.38);
                makeStrutBetween(`rack_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [lx, deckY - 0.03 * S, lz], [lx, rackY, lz], 0.016 * S, matChrome, { parent: luggageGroup });
            }
        }

        const caseW = 0.72 * S;
        const caseH = 0.28 * S;
        const caseD = 0.38 * S;
        const suitcase = markNamedPart(makeMesh('vintage_leather_suitcase', bakeConvexEdgeHighlight(makeRoundedBox(caseW, caseH, caseD, 0.032 * S, 2, 2.3)), matLeather));
        suitcase.position.set(0, rackY + caseH * 0.5 + 0.008 * S, rackZ);
        luggageGroup.add(suitcase);

        const strapGeo = makeRoundedBox(0.052 * S, caseH + 0.022 * S, caseD + 0.022 * S, 0.010 * S, 2, 2.4);
        const claspGeo = makeRoundedBox(0.064 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strap = makeMesh(`suitcase_strap_${tag}`, strapGeo, matTrim);
            strap.position.set(sgn * 0.21 * S, rackY + caseH * 0.5 + 0.008 * S, rackZ);
            const clasp = makeMesh(`suitcase_clasp_${tag}`, claspGeo, matBrass);
            clasp.position.set(sgn * 0.21 * S, rackY + caseH * 0.5 + 0.008 * S, rackZ - caseD * 0.5 - 0.010 * S);
            luggageGroup.add(strap, clasp);
        }
        strapGeo.dispose();
        claspGeo.dispose();

        const handleGeo = makeTaperedTube([
            [-0.08 * S, rackY + caseH + 0.004 * S, rackZ],
            [-0.06 * S, rackY + caseH + 0.055 * S, rackZ],
            [0.06 * S, rackY + caseH + 0.055 * S, rackZ],
            [0.08 * S, rackY + caseH + 0.004 * S, rackZ]
        ], 0.014 * S, 10, 8);
        luggageGroup.add(makeMesh('suitcase_handle', handleGeo, matBrass));
        handleGeo.dispose();

        chassisPivot.add(luggageGroup);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.060 * S, 0.046 * S, 8, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    const whitewallGeo = new THREE.TorusGeometry(L.rWheel * 0.72, 0.042 * S, 8, 20);
    whitewallGeo.rotateY(Math.PI * 0.5);
    whitewallGeo.scale(0.28, 1, 1);

    const spinnerGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.072 * S, 0.022 * S], [0.032 * S, 0.048 * S], [0, 0.058 * S]
    ], 12);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.042 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matBody);
            flare.position.set(sgn * (L.width * 0.5 + 0.016 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 8
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

            const ww = makeMesh(`whitewall_ring_${axleTag}${side}`, whitewallGeo, matWhitewall, false);
            ww.position.set(sgn * (L.tireW * 0.49), 0, 0);
            const spinner = makeMesh(`hub_spinner_${axleTag}${side}`, spinnerGeo, matWheelChrome);
            spinner.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            spinner.position.set(sgn * (L.tireW * 0.46), 0, 0);
            wPivot.add(ww, spinner);
        }
    }
    flareGeo.dispose();
    whitewallGeo.dispose();
    spinnerGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_vintage_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (luggageGroup) {
        addAutoCollider(luggageGroup, { name: 'col_vintage_luggage', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    }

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