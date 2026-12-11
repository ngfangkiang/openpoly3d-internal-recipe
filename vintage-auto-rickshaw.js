// Asset: vintage_auto_rickshaw | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 3-wheel heritage auto-rickshaw (tuk-tuk) with steerable front fork, folding canopy, and optional rear luggage rack.
// Rig: wheeled_vehicle (chassis_pivot -> steer_front_pivot -> wheel_front_pivot, wheel_rl/rr_pivot, canopy_pivot).

export const meta = {
    id: 'vintage_auto_rickshaw',
    name: 'Vintage Auto Rickshaw',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'passenger_transport', 'foldable_canopy'],
    sceneTags: ['vehicle', 'rickshaw', 'tuktuk', 'heritage', 'stylized_hero'],
    region: ['southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_emerald', options: ['royal_emerald', 'heritage_crimson', 'marigold_taxi'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cabinLength: { type: 'number', group: 'proportion', default: 2.85, min: 2.60, max: 3.15, step: 0.15 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Emerald', values: { colorway: 'royal_emerald', accentColor: '', cabinLength: 2.85, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Marigold', values: { colorway: 'marigold_taxi', accentColor: '', cabinLength: 2.60, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Touring Open', values: { colorway: 'heritage_crimson', accentColor: '', cabinLength: 3.15, hasRoofRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Lantern Express', values: { colorway: 'royal_emerald', accentColor: '#FF9E2C', cabinLength: 2.85, hasRoofRack: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Crimson', values: { colorway: 'heritage_crimson', accentColor: '#00E5FF', cabinLength: 3.00, hasRoofRack: false, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['southeast_asian_shophouse', 'street_food_cart', 'heritage_street_lamp', 'asphalt_city_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_emerald', 'heritage_crimson', 'marigold_taxi'], 'royal_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cabinLength = clamp(options.cabinLength, 2.60, 3.15, 2.85);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cabinLength, hasRoofRack, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_emerald: { body: '#1F6F54', lower: '#174A3B', canopy: '#FFF3DC', seat: '#7A3E24', brass: '#D4A24C', light: '#FF9E2C' },
        heritage_crimson: { body: '#B8333E', lower: '#7B1E28', canopy: '#F7EBD5', seat: '#5A321F', brass: '#DEB054', light: '#FFB347' },
        marigold_taxi: { body: '#E09A24', lower: '#1F5C4A', canopy: '#262C34', seat: '#4C2E1E', brass: '#D4A24C', light: '#FFE066' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_emerald;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        totalLength: cabinLength * S,
        halfL: cabinLength * 0.5 * S,
        width: 1.46 * S,
        halfW: 0.73 * S,
        rWheel: 0.31 * S,
        tireW: 0.16 * S,
        groundClearance: 0.24 * S,
        floorY: 0.33 * S,
        beltlineY: 0.90 * S,
        roofY: 1.76 * S,
        tubLength: (cabinLength * 0.72) * S,
        tubCenterZ: -cabinLength * 0.14 * S,
        rearAxleZ: -cabinLength * 0.30 * S,
        frontAxleZ: cabinLength * 0.36 * S,
        trackHalfW: 0.68 * S,
        steerPivotY: 0.88 * S,
        cowlZ: cabinLength * 0.24 * S,
        driverSeatZ: cabinLength * 0.04 * S,
        driverSeatTopY: 0.72 * S,
        passSeatZ: -cabinLength * 0.24 * S,
        passSeatTopY: 0.74 * S,
        canopyHingeY: 1.04 * S,
        canopyHingeZ: -cabinLength * 0.44 * S,
        canopySpanZ: cabinLength * 0.60 * S,
        rHeadlight: 0.115 * S,
        rLantern: 0.068 * S,
        rMirror: 0.062 * S
    });

    const matBody = makeMat('mat_rick_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.78 });
    const matLower = makeMat('mat_rick_lower', 'secondary_trim', { color: pal.lower, roughness: 0.34, metalness: 0.10, hdrClearcoat: 0.50 });
    const matCanopy = makeMat('mat_rick_canopy', 'cloth_accent', { color: pal.canopy, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_rick_leather', 'cloth_accent', { color: pal.seat, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_rick_wood', 'wood_natural', { color: '#8F5E34', roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_rick_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_rick_chrome', 'metal_hardware', { color: '#CFD8E2', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94 });
    const matDarkIron = makeMat('mat_rick_iron', 'metal_hardware', { color: '#2F353E', roughness: 0.48, metalness: 0.42, hdrMetalness: 0.72 });
    const matTire = makeMat('mat_rick_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_rick_rim', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_rick_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_rick_caliper', 'primary_surface', { color: '#C93B4B', roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_rick_glass', 'glass_clear', { color: '#9BD7F5', roughness: 0.09, metalness: 0.12, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_rick_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_rick_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matLanternGlow = makeMat('mat_rick_lantern', 'emissive_core', {
        color: '#FFB44A', roughness: 0.18, metalness: 0.04,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matFrontBadge = makeCanvasDecal('mat_rick_front_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RD-88', w * 0.5, h * 0.42, w - 80);
        ctx.fillStyle = '#FFF3DC';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('HERITAGE EXPRESS', w * 0.5, h * 0.76, w - 80);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.20 });

    const matDashMeter = makeCanvasDecal('mat_rick_dash_meter', (ctx, w, h) => {
        ctx.fillStyle = '#191D24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.50, h * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.50, h * 0.30, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.50);
        ctx.lineTo(w * 0.38, h * 0.28);
        ctx.stroke();
        ctx.fillStyle = '#0F2A22';
        ctx.fillRect(w * 0.58, h * 0.24, w * 0.34, h * 0.52);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.58, h * 0.24, w * 0.34, h * 0.52);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04.50', w * 0.75, h * 0.50, w * 0.30);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.12, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.65
    });

    const matSideLivery = makeCanvasDecal('mat_rick_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.lineWidth = 5;
        ctx.strokeRect(38, 38, w - 76, h - 76);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, h * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E242B';
        ctx.font = 'bold 46px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('88', w * 0.5, h * 0.52, w * 0.35);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_emerald;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_rick_body) matByName.mat_rick_body.color.set(p.body);
        if (matByName.mat_rick_lower) matByName.mat_rick_lower.color.set(p.lower);
        if (matByName.mat_rick_canopy) matByName.mat_rick_canopy.color.set(p.canopy);
        if (matByName.mat_rick_leather) matByName.mat_rick_leather.color.set(p.seat);
        if (matByName.mat_rick_brass) matByName.mat_rick_brass.color.set(p.brass);
        if (matByName.mat_rick_headlight) {
            matByName.mat_rick_headlight.color.set(lx);
            setDayEmissive(matByName.mat_rick_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_rick_headlight, lx, 1.65);
        }
        if (matByName.mat_rick_lantern) {
            setDayEmissive(matByName.mat_rick_lantern, lx, 0.22);
            setNightEmissive(matByName.mat_rick_lantern, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    const rearAxleLocalZ = L.rearAxleZ - L.tubCenterZ;
    const tubGeo = makeWheelWellChassis({
        length: L.tubLength,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.04 * S,
        trunkSlopeDrop: 0.06 * S,
        hoodLength: 0.22 * S,
        trunkLength: 0.28 * S,
        doorCutout: { zRear: -0.06 * S, zFront: 0.56 * S, botY: L.floorY + 0.04 * S },
        cockpitCutout: { zRear: -L.tubLength * 0.34, zFront: L.tubLength * 0.42, floorY: L.floorY },
        axles: [{ z: rearAxleLocalZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }]
    });
    const tubMesh = markNamedPart(makeMesh('rickshaw_lower_tub', tubGeo, matBody));
    tubMesh.position.set(0, 0, L.tubCenterZ);
    chassisPivot.add(tubMesh);
    tubGeo.dispose();

    const lowerSkirt = makeMesh('lower_waist_band', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.10 * S, L.tubLength * 0.34, 0.014 * S, 2, 2.4)), matLower);
    lowerSkirt.position.set(0, L.groundClearance + 0.06 * S, L.tubCenterZ + 0.24 * S);
    chassisPivot.add(lowerSkirt);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`floor_slat_${i + 1}`, makeRoundedBox(L.width * 0.78, 0.022 * S, 0.14 * S, 0.005 * S, 1, 2.2), matWood);
        slat.position.set(0, L.floorY + 0.012 * S, L.tubCenterZ - 0.14 * S + i * 0.18 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const step = makeMesh(`side_entry_step_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.036 * S, 0.52 * S, 0.008 * S, 2, 2.4)), matWood);
        step.position.set(sgn * (L.halfW + 0.05 * S), L.groundClearance + 0.03 * S, L.tubCenterZ + 0.24 * S);
        const stepTrim = makeMesh(`side_step_trim_${tag}`, makeRoundedBox(0.025 * S, 0.044 * S, 0.54 * S, 0.005 * S, 1, 2.2), matBrass);
        stepTrim.position.set(sgn * (L.halfW + 0.125 * S), L.groundClearance + 0.03 * S, L.tubCenterZ + 0.24 * S);
        chassisPivot.add(step, stepTrim);

        const quarterPanel = makeMesh(`rear_quarter_panel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.34 * S, 0.68 * S, 0.014 * S, 2, 2.4)), matBody);
        quarterPanel.position.set(sgn * (L.halfW - 0.01 * S), L.beltlineY - 0.14 * S, L.rearAxleZ - 0.02 * S);
        chassisPivot.add(quarterPanel);
        mountSurfaceDecal(`side_livery_${tag}`, quarterPanel, matSideLivery, [0.54 * S, 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, conformToSurface: 'auto'
        });

        const brassRail = makeMesh(`side_belt_rail_${tag}`, makeRoundedBox(0.032 * S, 0.032 * S, 0.72 * S, 0.008 * S, 1, 2.4), matBrass);
        brassRail.position.set(sgn * (L.halfW + 0.012 * S), L.beltlineY + 0.02 * S, L.rearAxleZ - 0.02 * S);
        chassisPivot.add(brassRail);
    }

    const frontNeckBase = makeMesh('front_chassis_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.78 * S, 0.024 * S, 2, 2.4)), matDarkIron);
    frontNeckBase.position.set(0, L.groundClearance + 0.12 * S, L.cowlZ - 0.10 * S);
    chassisPivot.add(frontNeckBase);

    const cowlStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.52 * S, scaleY: 0.34 * S },
        { t: 0.55, profile: 'd_trim', scaleX: 0.44 * S, scaleY: 0.30 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.26 * S, scaleY: 0.18 * S }
    ];
    const cowlGeo = makeLoftSurface(
        [[0, L.groundClearance + 0.24 * S, L.cowlZ - 0.04 * S], [0, L.beltlineY - 0.06 * S, L.cowlZ + 0.16 * S], [0, L.beltlineY + 0.14 * S, L.cowlZ + 0.04 * S]],
        cowlStations,
        { tubularSeg: 14, radialSeg: 14, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] }
    );
    const frontCowl = markNamedPart(makeMesh('front_nose_cowl', cowlGeo, matBody));
    chassisPivot.add(frontCowl);
    cowlGeo.dispose();

    const nosePanel = makeMesh('front_nose_apron', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.52 * S, 0.18 * S, 0.032 * S, 2, 2.5)), matBody);
    nosePanel.position.set(0, L.groundClearance + 0.48 * S, L.cowlZ + 0.22 * S);
    chassisPivot.add(nosePanel);
    mountSurfaceDecal('front_badge_decal', nosePanel, matFrontBadge, [0.36 * S, 0.18 * S], {
        face: '+z', surfaceOffset: 0.005, offsetUV: [0, -0.06 * S], conformToSurface: 'auto'
    });

    const noseCrest = makeMesh('front_nose_crest', makeRoundedBox(0.055 * S, 0.44 * S, 0.04 * S, 0.012 * S, 2, 2.5), matBrass);
    noseCrest.position.set(0, L.groundClearance + 0.50 * S, L.cowlZ + 0.31 * S);
    chassisPivot.add(noseCrest);

    const hlBucketGeo = makeLatheProfile([[0, 0], [L.rHeadlight * 0.72, 0.01 * S], [L.rHeadlight, 0.07 * S], [L.rHeadlight, 0.14 * S], [0, 0.14 * S]], 14);
    hlBucketGeo.rotateX(Math.PI * 0.5);
    const hlHousing = markNamedPart(makeMesh('headlight_housing', hlBucketGeo, matChrome));
    hlHousing.position.set(0, L.beltlineY - 0.04 * S, L.cowlZ + 0.24 * S);
    const hlLensGeo = makeLatheProfile([[0, 0], [L.rHeadlight * 0.88, 0.005 * S], [L.rHeadlight * 0.78, 0.032 * S], [0, 0.042 * S]], 14);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('headlight_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(0, L.beltlineY - 0.04 * S, L.cowlZ + 0.37 * S);
    chassisPivot.add(hlHousing, hlLens);
    hlBucketGeo.dispose();
    hlLensGeo.dispose();

    const sigGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.012 * S], [0.042 * S, 0.055 * S], [0, 0.072 * S]], 10);
    sigGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sig = makeMesh(`front_signal_${tag}`, sigGeo, matLanternGlow, false);
        sig.position.set(sgn * 0.26 * S, L.beltlineY - 0.09 * S, L.cowlZ + 0.28 * S);
        chassisPivot.add(sig);
    }
    sigGeo.dispose();

    const frontGuard = makeMesh('front_bumper_bar', makeTaperedTube(
        [[-0.44 * S, L.groundClearance + 0.22 * S, L.cowlZ + 0.16 * S], [-0.34 * S, L.groundClearance + 0.22 * S, L.frontAxleZ + L.rWheel + 0.08 * S], [0.34 * S, L.groundClearance + 0.22 * S, L.frontAxleZ + L.rWheel + 0.08 * S], [0.44 * S, L.groundClearance + 0.22 * S, L.cowlZ + 0.16 * S]],
        0.022 * S, 18, 8
    ), matChrome);
    chassisPivot.add(frontGuard);

    const wsBotY = L.beltlineY + 0.08 * S;
    const wsTopY = L.roofY - 0.06 * S;
    const wsBotZ = L.cowlZ + 0.16 * S;
    const wsTopZ = L.cowlZ - 0.04 * S;
    const wsHalfW = 0.54 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`windshield_pillar_${tag}`, [sgn * wsHalfW, wsBotY - 0.04 * S, wsBotZ], [sgn * (wsHalfW - 0.04 * S), wsTopY + 0.02 * S, wsTopZ], 0.024 * S, matBrass, { parent: chassisPivot });
        const mirrorStalk = makeStrutBetween(`mirror_stalk_${tag}`, [sgn * wsHalfW, wsBotY + 0.28 * S, wsBotZ - 0.04 * S], [sgn * (wsHalfW + 0.14 * S), wsBotY + 0.34 * S, wsBotZ - 0.02 * S], 0.011 * S, matChrome, { parent: chassisPivot });
        const mirrorCap = makeMesh(`side_mirror_cap_${tag}`, makeRoundedBox(L.rMirror * 1.9, L.rMirror * 1.9, 0.036 * S, 0.016 * S, 2, 2.5), matBrass);
        mirrorCap.position.set(sgn * (wsHalfW + 0.15 * S), wsBotY + 0.35 * S, wsBotZ - 0.02 * S);
        chassisPivot.add(mirrorStalk, mirrorCap);
    }
    const wsHeader = makeMesh('windshield_header', makeRoundedBox((wsHalfW - 0.02 * S) * 2, 0.065 * S, 0.085 * S, 0.018 * S, 2, 2.4), matBody);
    wsHeader.position.set(0, wsTopY, wsTopZ);
    const wsGlass = makeMesh('windshield_glass', makeRoundedBox((wsHalfW - 0.04 * S) * 2, (wsTopY - wsBotY) * 0.96, 0.016 * S, 0.004 * S, 1, 2.0), matGlass, false);
    wsGlass.position.set(0, (wsBotY + wsTopY) * 0.5, (wsBotZ + wsTopZ) * 0.5);
    wsGlass.rotation.x = -Math.atan2(wsBotZ - wsTopZ, wsTopY - wsBotY);
    const wiperArm = makeMesh('wiper_arm', makeRoundedBox(0.014 * S, 0.28 * S, 0.014 * S, 0.004 * S, 1, 2.0), matDarkIron);
    wiperArm.position.set(0.14 * S, wsTopY - 0.16 * S, wsTopZ + 0.045 * S);
    wiperArm.rotation.set(-0.24, 0, 0.36);
    const cabinDome = makeMesh('cabin_dome_light', makeRoundedBox(0.18 * S, 0.035 * S, 0.08 * S, 0.012 * S, 1, 2.4), matLanternGlow, false);
    cabinDome.position.set(0, wsTopY - 0.045 * S, wsTopZ - 0.05 * S);
    chassisPivot.add(wsHeader, wsGlass, wiperArm, cabinDome);

    const dashConsole = makeMesh('dash_console', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.22 * S, 0.26 * S, 0.022 * S, 2, 2.4)), matDarkIron);
    dashConsole.position.set(0, L.beltlineY - 0.06 * S, L.cowlZ - 0.06 * S);
    chassisPivot.add(dashConsole);
    mountSurfaceDecal('dash_meter_decal', dashConsole, matDashMeter, [0.46 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    const driverBase = makeMesh('driver_seat_base', makeRoundedBox(0.46 * S, 0.28 * S, 0.42 * S, 0.02 * S, 2, 2.3), matLower);
    driverBase.position.set(0, L.floorY + 0.14 * S, L.driverSeatZ);
    const driverCushion = makeMesh('driver_seat_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.12 * S, 0.44 * S, 0.035 * S, 2, 2.5)), matLeather);
    driverCushion.position.set(0, L.floorY + 0.31 * S, L.driverSeatZ);
    const driverBack = makeMesh('driver_seat_backrest', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.36 * S, 0.11 * S, 0.032 * S, 2, 2.5)), matLeather);
    driverBack.position.set(0, L.floorY + 0.50 * S, L.driverSeatZ - 0.18 * S);
    driverBack.rotation.x = -0.14;
    const grabRail = makeMesh('passenger_grab_rail', makeTaperedTube(
        [[-0.36 * S, L.floorY + 0.56 * S, L.driverSeatZ - 0.25 * S], [0, L.floorY + 0.62 * S, L.driverSeatZ - 0.28 * S], [0.36 * S, L.floorY + 0.56 * S, L.driverSeatZ - 0.25 * S]],
        0.016 * S, 12, 8
    ), matBrass);
    chassisPivot.add(driverBase, driverCushion, driverBack, grabRail);

    const passBase = makeMesh('passenger_bench_base', makeRoundedBox(L.width * 0.80, 0.30 * S, 0.52 * S, 0.02 * S, 2, 2.3), matLower);
    passBase.position.set(0, L.floorY + 0.15 * S, L.passSeatZ);
    const passCushion = makeMesh('passenger_bench_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.13 * S, 0.54 * S, 0.038 * S, 2, 2.5)), matLeather);
    passCushion.position.set(0, L.floorY + 0.34 * S, L.passSeatZ);
    const passBack = makeMesh('passenger_bench_backrest', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.44 * S, 0.13 * S, 0.038 * S, 2, 2.5)), matLeather);
    passBack.position.set(0, L.floorY + 0.58 * S, L.passSeatZ - 0.22 * S);
    passBack.rotation.x = -0.16;
    chassisPivot.add(passBase, passCushion, passBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armRest = makeMesh(`passenger_armrest_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.10 * S, 0.48 * S, 0.026 * S, 2, 2.4)), matLeather);
        armRest.position.set(sgn * (L.width * 0.39), L.floorY + 0.52 * S, L.passSeatZ + 0.02 * S);
        chassisPivot.add(armRest);
    }

    const rearZ = L.tubCenterZ - L.tubLength * 0.5;
    const engineLouver = makeMesh('rear_engine_louver', makeRecessedPanel(0.76 * S, 0.30 * S, 0.07 * S, 0.024 * S, 0.035 * S, 0.008 * S), matDarkIron);
    engineLouver.rotation.y = Math.PI;
    engineLouver.position.set(0, L.groundClearance + 0.32 * S, rearZ + 0.01 * S);
    const rearBumper = makeMesh('rear_bumper_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.075 * S, 0.11 * S, 0.018 * S, 2, 2.5)), matChrome);
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, rearZ - 0.05 * S);
    chassisPivot.add(engineLouver, rearBumper);

    const tlBezelGeo = makeLatheProfile([[0, 0], [0.052 * S, 0.008 * S], [0.052 * S, 0.042 * S], [0, 0.042 * S]], 12);
    tlBezelGeo.rotateX(Math.PI * 0.5);
    const tlLensGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.004 * S], [0.036 * S, 0.022 * S], [0, 0.026 * S]], 12);
    tlLensGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, tlBezelGeo, matBrass);
        tlBezel.position.set(sgn * 0.52 * S, L.beltlineY - 0.24 * S, rearZ - 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, tlLensGeo, matTaillight, false);
        tlLens.rotation.y = Math.PI;
        tlLens.position.set(sgn * 0.52 * S, L.beltlineY - 0.24 * S, rearZ - 0.035 * S);
        chassisPivot.add(tlBezel, tlLens);
    }
    tlBezelGeo.dispose();
    tlLensGeo.dispose();

    const mufflerGeo = makeLatheProfile([[0, 0], [0.045 * S, 0.02 * S], [0.055 * S, 0.06 * S], [0.055 * S, 0.34 * S], [0.032 * S, 0.38 * S], [0.028 * S, 0.46 * S], [0, 0.46 * S]], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const exhaustMuffler = makeMesh('exhaust_muffler_r', mufflerGeo, matChrome);
    exhaustMuffler.position.set(-0.44 * S, L.groundClearance + 0.04 * S, rearZ + 0.32 * S);
    chassisPivot.add(exhaustMuffler);
    mufflerGeo.dispose();

    const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_pivot', chassisPivot, [0, L.canopyHingeY, L.canopyHingeZ], {
        role: 'canopy_fold', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
    }));
    const canopyOffset = makeOffsetGroup(canopyPivot, 'canopy_offset', { rot: [-openAmount * 0.85, 0, 0] });

    const cRoofH = L.roofY - L.canopyHingeY;
    const canopyShellGeo = makeLoftSurface(
        [
            [0, cRoofH * 0.72, -0.02 * S],
            [0, cRoofH + 0.05 * S, L.canopySpanZ * 0.38],
            [0, cRoofH + 0.02 * S, L.canopySpanZ * 0.78],
            [0, cRoofH - 0.03 * S, L.canopySpanZ]
        ],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.16 * S, scaleY: L.halfW * 0.94 },
            { t: 0.4, profile: 'd_trim', scaleX: 0.18 * S, scaleY: L.halfW * 0.98 },
            { t: 0.8, profile: 'd_trim', scaleX: 0.16 * S, scaleY: L.halfW * 0.92 },
            { t: 1.0, profile: 'd_trim', scaleX: 0.11 * S, scaleY: wsHalfW * 1.04 }
        ],
        { tubularSeg: 14, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const canopyShell = markNamedPart(makeMesh('canopy_canvas_roof', canopyShellGeo, matCanopy));
    canopyOffset.add(canopyShell);
    canopyShellGeo.dispose();

    const canopyBackWall = makeMesh('canopy_back_drape', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, cRoofH * 0.86, 0.065 * S, 0.018 * S, 2, 2.4)), matCanopy);
    canopyBackWall.position.set(0, cRoofH * 0.42, 0.02 * S);
    const rearWinFrame = makeMesh('canopy_rear_window_frame', makeRecessedPanel(0.46 * S, 0.24 * S, 0.05 * S, 0.028 * S, 0.024 * S, 0.008 * S), matBrass);
    rearWinFrame.rotation.y = Math.PI;
    rearWinFrame.position.set(0, cRoofH * 0.46, 0.005 * S);
    const rearWinGlass = makeMesh('canopy_rear_window_glass', makeRoundedBox(0.38 * S, 0.17 * S, 0.016 * S, 0.004 * S, 1, 2.0), matGlass, false);
    rearWinGlass.position.set(0, cRoofH * 0.46, -0.005 * S);
    canopyOffset.add(canopyBackWall, rearWinFrame, rearWinGlass);

    for (const [idx, zFrac] of [[0, 0.12], [1, 0.52], [2, 0.92]]) {
        const zBow = L.canopySpanZ * zFrac;
        const wBow = zFrac > 0.8 ? wsHalfW * 1.02 : L.halfW * 0.94;
        const yTop = cRoofH + (zFrac === 0.52 ? 0.05 * S : 0.01 * S);
        const bow = makeMesh(`canopy_brass_bow_${idx + 1}`, makeTaperedTube(
            [[-wBow, 0.06 * S, zBow * 0.25], [-wBow, yTop * 0.86, zBow], [0, yTop + 0.04 * S, zBow], [wBow, yTop * 0.86, zBow], [wBow, 0.06 * S, zBow * 0.25]],
            0.015 * S, 16, 8
        ), matBrass);
        canopyOffset.add(bow);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const valance = makeMesh(`canopy_valance_${tag}`, makeRoundedBox(0.032 * S, 0.085 * S, L.canopySpanZ * 0.96, 0.008 * S, 1, 2.2), matBrass);
        valance.position.set(sgn * (L.halfW * 0.93), cRoofH - 0.04 * S, L.canopySpanZ * 0.48);
        canopyOffset.add(valance);
        makeStrutBetween(`canopy_hinge_arm_${tag}`, [sgn * (L.halfW * 0.88), 0, 0.02 * S], [sgn * (L.halfW * 0.90), cRoofH * 0.72, L.canopySpanZ * 0.44], 0.016 * S, matBrass, { parent: canopyOffset });
    }

    if (hasRoofRack) {
        const rackY = L.beltlineY + 0.04 * S;
        const rackZ = rearZ - 0.12 * S;
        const rackFrame = makeMesh('rear_luggage_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.04 * S, 0.34 * S, 0.012 * S, 2, 2.4)), matBrass);
        rackFrame.position.set(0, rackY, rackZ);
        chassisPivot.add(rackFrame);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`rack_support_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.36 * S, L.groundClearance + 0.14 * S, rearZ - 0.02 * S], [sgn * 0.36 * S, rackY, rackZ - 0.08 * S], 0.016 * S, matBrass, { parent: chassisPivot });
        }
        const suitcase = markNamedPart(makeMesh('vintage_suitcase', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.24 * S, 0.028 * S, 2, 2.5)), matLeather));
        suitcase.position.set(0.04 * S, rackY + 0.15 * S, rackZ);
        suitcase.rotation.y = 0.06;
        chassisPivot.add(suitcase);
        for (const sgn of [-1, 1]) {
            const strap = makeMesh(`suitcase_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.042 * S, 0.295 * S, 0.255 * S, 0.008 * S, 1, 2.2), matBrass);
            strap.position.set(0.04 * S + sgn * 0.16 * S, rackY + 0.15 * S, rackZ);
            strap.rotation.y = 0.06;
            chassisPivot.add(strap);
        }

        const lArm = makeStrutBetween('side_lantern_arm_l', [wsHalfW, wsTopY - 0.26 * S, wsTopZ + 0.04 * S], [wsHalfW + 0.16 * S, wsTopY - 0.24 * S, wsTopZ + 0.08 * S], 0.012 * S, matBrass, { parent: chassisPivot });
        const lCapGeo = makeLatheProfile([[0, 0], [L.rLantern * 0.95, 0.02 * S], [L.rLantern * 0.45, 0.07 * S], [0, 0.09 * S]], 10);
        const lCap = makeMesh('side_lantern_cap_l', lCapGeo, matBrass);
        lCap.position.set(wsHalfW + 0.16 * S, wsTopY - 0.34 * S, wsTopZ + 0.08 * S);
        const lGlassGeo = makeLatheProfile([[0, 0], [L.rLantern * 0.62, 0.01 * S], [L.rLantern * 0.72, 0.06 * S], [L.rLantern * 0.62, 0.11 * S], [0, 0.12 * S]], 10);
        const lGlass = makeMesh('side_lantern_glow_l', lGlassGeo, matLanternGlow, false);
        lGlass.position.set(wsHalfW + 0.16 * S, wsTopY - 0.45 * S, wsTopZ + 0.08 * S);
        chassisPivot.add(lArm, lCap, lGlass);
        lCapGeo.dispose();
        lGlassGeo.dispose();
    }

    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.steerPivotY, L.frontAxleZ - 0.10 * S], {
        role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-34, 34] }
    }));

    const forkCrown = makeMesh('front_fork_crown', makeRoundedBox(0.28 * S, 0.065 * S, 0.10 * S, 0.014 * S, 2, 2.4), matDarkIron);
    forkCrown.position.set(0, -0.10 * S, 0.02 * S);
    const stemTube = makeStrutBetween('handlebar_stem', [0, -0.10 * S, 0], [0, 0.10 * S, -0.04 * S], 0.026 * S, matChrome, { parent: steerFrontPivot });
    const handleBar = makeMesh('handlebar_bar', makeTaperedTube(
        [[-0.34 * S, 0.11 * S, -0.10 * S], [-0.16 * S, 0.13 * S, -0.04 * S], [0.16 * S, 0.13 * S, -0.04 * S], [0.34 * S, 0.11 * S, -0.10 * S]],
        0.017 * S, 16, 8
    ), matChrome);
    steerFrontPivot.add(forkCrown, stemTube, handleBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`front_fork_leg_${tag}`, [sgn * 0.11 * S, -0.10 * S, 0.02 * S], [sgn * 0.11 * S, L.rWheel - L.steerPivotY, 0.10 * S], 0.022 * S, matChrome, { parent: steerFrontPivot });
        const grip = makeMesh(`handlebar_grip_${tag}`, makeRoundedBox(0.11 * S, 0.042 * S, 0.042 * S, 0.014 * S, 1, 2.4), matLeather);
        grip.position.set(sgn * 0.30 * S, 0.11 * S, -0.09 * S);
        grip.rotation.y = sgn * -0.26;
        steerFrontPivot.add(grip);
    }

    const hornGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.01 * S], [0.014 * S, 0.05 * S], [0.042 * S, 0.11 * S], [0, 0.11 * S]], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    const brassHorn = makeMesh('brass_bulb_horn_r', hornGeo, matBrass);
    brassHorn.position.set(-0.22 * S, 0.15 * S, -0.04 * S);
    steerFrontPivot.add(brassHorn);
    hornGeo.dispose();

    const frontMudguardGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 8, 16, Math.PI * 0.82);
    frontMudguardGeo.rotateY(Math.PI * 0.5);
    frontMudguardGeo.rotateX(-Math.PI * 0.09);
    const frontMudguard = makeMesh('front_mudguard', frontMudguardGeo, matBody);
    frontMudguard.position.set(0, L.rWheel - L.steerPivotY, 0.10 * S);
    steerFrontPivot.add(frontMudguard);
    frontMudguardGeo.dispose();

    makeStrutBetween('front_wheel_axle', [-0.12 * S, L.rWheel - L.steerPivotY, 0.10 * S], [0.12 * S, L.rWheel - L.steerPivotY, 0.10 * S], 0.022 * S, matDarkIron, { parent: steerFrontPivot });

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerFrontPivot, [0, L.rWheel - L.steerPivotY, 0.10 * S], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S, wheelR: L.rWheel, tireW: L.tireW * 0.92, side: 'l', spokeCount: 6
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    makeStrutBetween('rear_axle_shaft', [-L.trackHalfW, L.rWheel, L.rearAxleZ], [L.trackHalfW, L.rWheel, L.rearAxleZ], 0.036 * S, matDarkIron, { parent: chassisPivot });
    const diffHousing = makeMesh('rear_diff_housing', makeRoundedBox(0.22 * S, 0.18 * S, 0.20 * S, 0.045 * S, 2, 2.5), matDarkIron);
    diffHousing.position.set(0, L.rWheel, L.rearAxleZ);
    chassisPivot.add(diffHousing);

    const rearFlareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.034 * S, 6, 14, Math.PI);
    rearFlareGeo.rotateY(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flare = makeMesh(`rear_fender_flare_${side}`, rearFlareGeo, matBrass);
        flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, L.rearAxleZ);
        chassisPivot.add(flare);
        makeStrutBetween(`rear_shock_${side}`, [sgn * (L.trackHalfW - 0.14 * S), L.rWheel, L.rearAxleZ], [sgn * (L.trackHalfW - 0.18 * S), L.floorY + 0.06 * S, L.rearAxleZ], 0.022 * S, matBrass, { parent: chassisPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, L.rearAxleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_r${side}`, wPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }
    rearFlareGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.driverSeatTopY, L.driverSeatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.28 * S, L.passSeatTopY, L.passSeatZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-0.28 * S, L.passSeatTopY, L.passSeatZ], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(chassisPivot, { name: 'col_rickshaw_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}