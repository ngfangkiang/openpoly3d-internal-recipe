// Asset: heavy_crawler_bulldozer | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Tracked Heavy Crawler Bulldozer
// Features: Dual Grouser Tracks, Articulated Semi-U Blade + Telescoping Pistons, ROPS Cab, Optional Rear Ripper

export const meta = {
    id: 'heavy_crawler_bulldozer',
    name: 'Heavy Crawler Bulldozer',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'articulated_blade', 'tracked_crawler'],
    sceneTags: ['construction', 'bulldozer', 'heavy_machinery', 'crawler', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'caterpillar_amber', options: ['caterpillar_amber', 'arctic_rescue', 'industrial_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeWidth: { type: 'number', group: 'proportion', default: 3.1, min: 2.7, max: 3.6, step: 0.15 },
        hasRearRipper: { type: 'boolean', group: 'structure', default: true },
        bladeLift: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Site Amber Hero', values: { colorway: 'caterpillar_amber', accentColor: '', bladeWidth: 3.1, hasRearRipper: true, bladeLift: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Utility', values: { colorway: 'industrial_olive', accentColor: '', bladeWidth: 2.7, hasRearRipper: false, bladeLift: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Quarry Blade Up', values: { colorway: 'caterpillar_amber', accentColor: '', bladeWidth: 3.6, hasRearRipper: true, bladeLift: 0.6, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Arctic Shift', values: { colorway: 'arctic_rescue', accentColor: '#FF9E2C', bladeWidth: 3.25, hasRearRipper: true, bladeLift: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Olive Dozer No Ripper', values: { colorway: 'industrial_olive', accentColor: '#00E5FF', bladeWidth: 3.4, hasRearRipper: false, bladeLift: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['hydraulic_crawler_excavator', 'articulated_dump_truck', 'tower_crane_rig', 'construction_site_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildTrackAssembly, buildVehicleGreenhouse, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCogPoints, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['caterpillar_amber', 'arctic_rescue', 'industrial_olive'], 'caterpillar_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeWidth = clamp(options.bladeWidth, 2.7, 3.6, 3.1);
    const hasRearRipper = options.hasRearRipper !== undefined ? Boolean(options.hasRearRipper) : true;
    const bladeLift = clamp(options.bladeLift, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeWidth, hasRearRipper, bladeLift, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        caterpillar_amber: { body: '#E5A324', trim: '#282D36', steel: '#8B95A1', light: '#FFF3D1', beacon: '#FF9E2C', stripe: '#1E2229' },
        arctic_rescue: { body: '#D94B38', trim: '#252B36', steel: '#A8B3C0', light: '#E6F9FF', beacon: '#00E5FF', stripe: '#F4F7FA' },
        industrial_olive: { body: '#5D6E48', trim: '#252924', steel: '#87918A', light: '#FFF2CC', beacon: '#FF9E2C', stripe: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.caterpillar_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const smooth = roleProfile.smoothness || 2.35;

    const L = strictLayout({
        S,
        bladeW: bladeWidth * S,
        hasRearRipper: hasRearRipper ? 1 : 0,
        rSprocket: 0.40 * S,
        rRoller: 0.14 * S,
        trackW: 0.54 * S,
        trackThick: 0.095 * S,
        trackCenterX: 0.94 * S,
        trackFrontZ: 1.24 * S,
        trackRearZ: -1.24 * S,
        trackY: 0.45 * S,
        bodyW: 1.24 * S,
        bodyBotY: 0.56 * S,
        hoodTopY: 1.66 * S,
        hoodFrontZ: 1.56 * S,
        cabFrontZ: 0.26 * S,
        cabRearZ: -1.10 * S,
        cabHalfW: 0.66 * S,
        roofHalfW: 0.58 * S,
        beltlineY: 1.56 * S,
        roofY: 2.48 * S,
        trunnionY: 0.54 * S,
        trunnionZ: -0.34 * S,
        bladeZLocal: 2.52 * S,
        ripperPivotY: 0.66 * S,
        ripperPivotZ: -1.56 * S
    });

    const matBody = makeMat('mat_dozer_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.55,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_dozer_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.12, microKind: 'panel_lines'
    });
    const matTrack = makeMat('mat_dozer_track', 'secondary_trim', {
        color: '#22262E', roughness: 0.88, metalness: 0.08, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTrackPad = makeMat('mat_dozer_pad', 'metal_hardware', {
        color: '#3A414A', roughness: 0.62, metalness: 0.44, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matWheelSteel = makeMat('mat_dozer_wheel_steel', 'metal_hardware', {
        color: '#5C6470', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_dozer_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_dozer_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_dozer_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSeat = makeMat('mat_dozer_seat', 'cloth_accent', {
        color: '#383330', roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_dozer_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_dozer_light', 'emissive_core', {
        color: pal.light, roughness: 0.12, metalness: 0.05,
        emissive: pal.light, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.light, dayEmissiveIntensity: 0.25, nightEmissive: pal.light, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_dozer_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.42, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_dozer_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });

    const decalSideLivery = makeCanvasDecal('decal_dozer_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = pal.body;
        ctx.fillRect(22, 26, w - 44, h - 52);
        ctx.fillStyle = '#1E2229';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(32 + i * 34, 26);
            ctx.lineTo(50 + i * 34, 26);
            ctx.lineTo(36 + i * 34, h - 26);
            ctx.lineTo(18 + i * 34, h - 26);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(240, 34, w - 270, h - 68);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('D9-HD', 368, h * 0.5, 210);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.08 });

    const decalRearHazard = makeCanvasDecal('decal_dozer_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E5A324';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#1E2229';
        for (let x = -h; x < w + h; x += 56) {
            ctx.beginPath();
            ctx.moveTo(x, 8);
            ctx.lineTo(x + 28, 8);
            ctx.lineTo(x - 16, h - 8);
            ctx.lineTo(x - 44, h - 8);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1E2229';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
    }, { width: 512, height: 128, roughness: 0.46, metalness: 0.06 });

    const decalDash = makeCanvasDecal('decal_dozer_dash', (ctx, w, h) => {
        ctx.fillStyle = '#1A1E26';
        ctx.fillRect(0, 0, w, h);
        const cxList = [110, 256, 402];
        const labels = ['HYD', 'RPM', 'TEMP'];
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.arc(cxList[i], 116, 60, 0, Math.PI * 2);
            ctx.fillStyle = '#0F131A';
            ctx.fill();
            ctx.lineWidth = 6;
            ctx.strokeStyle = '#7A8699';
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cxList[i], 116);
            ctx.lineTo(cxList[i] + 34, 88);
            ctx.strokeStyle = '#FF9E2C';
            ctx.lineWidth = 5;
            ctx.stroke();
            ctx.fillStyle = '#DCE6F2';
            ctx.font = 'bold 22px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(labels[i], cxList[i], 208, 100);
        }
    }, {
        width: 512, height: 240, transparent: false, roughness: 0.25, metalness: 0.1,
        dayEmissive: '#334455', dayEmissiveIntensity: 0.2, nightEmissive: '#44CCFF', nightEmissiveIntensity: 0.75
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.caterpillar_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_dozer_body) matByName.mat_dozer_body.color.set(p.body);
        if (matByName.mat_dozer_trim) matByName.mat_dozer_trim.color.set(p.trim);
        if (matByName.mat_dozer_steel) matByName.mat_dozer_steel.color.set(p.steel);
        if (matByName.mat_dozer_light) {
            matByName.mat_dozer_light.color.set(p.light);
            setDayEmissive(matByName.mat_dozer_light, p.light, 0.25);
            setNightEmissive(matByName.mat_dozer_light, p.light, 1.55);
        }
        if (matByName.mat_dozer_beacon) {
            matByName.mat_dozer_beacon.color.set(bx);
            setDayEmissive(matByName.mat_dozer_beacon, bx, 0.42);
            setNightEmissive(matByName.mat_dozer_beacon, bx, 1.65);
        }
    });

    // ---- 1. Single-Root Kinematic Tree: chassis_pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Lower armored chassis tub & rear counterweight
    const lowerTub = markNamedPart(makeMesh(
        'dozer_lower_tub',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, 0.44 * S, 2.94 * S, 0.045 * S, 2, smooth)),
        matTrim
    ));
    lowerTub.position.set(0, L.bodyBotY + 0.22 * S, 0.06 * S);
    chassisPivot.add(lowerTub);

    const rearCounterweight = markNamedPart(makeMesh(
        'rear_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.12, 0.72 * S, 0.46 * S, 0.04 * S, 2, smooth)),
        matBody
    ));
    rearCounterweight.position.set(0, L.bodyBotY + 0.50 * S, -1.36 * S);
    chassisPivot.add(rearCounterweight);
    mountSurfaceDecal('decal_rear_hazard', rearCounterweight, decalRearHazard, [0.96 * S, 0.24 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.08 * S]
    });

    // Main sloped engine hood (beveled side profile extruded across X)
    const hoodPts = [
        [0.24 * S, 0.96 * S],
        [1.56 * S, 0.96 * S],
        [1.58 * S, 1.52 * S],
        [1.38 * S, 1.64 * S],
        [0.24 * S, 1.72 * S]
    ];
    const engineHood = markNamedPart(makeMesh(
        'dozer_engine_hood',
        bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.bodyW * 0.96, 0.036 * S, { axis: 'x', bevelSegments: 2 })),
        matBody
    ));
    chassisPivot.add(engineHood);

    // Front radiator armored grille guard + recessed vertical louvers
    const noseGuard = makeMesh(
        'front_radiator_guard',
        makeRecessedPanel(L.bodyW * 0.84, 0.62 * S, 0.14 * S, 0.065 * S, 0.075 * S, 0.014 * S),
        matTrim
    );
    noseGuard.position.set(0, 1.24 * S, L.hoodFrontZ + 0.02 * S);
    chassisPivot.add(noseGuard);

    for (let i = -2; i <= 2; i++) {
        const bar = makeMesh(`radiator_bar_${i + 3}`, makeRoundedBox(0.032 * S, 0.48 * S, 0.038 * S, 0.006 * S, 1, 2.5), matSteel);
        bar.position.set(i * 0.155 * S, 1.24 * S, L.hoodFrontZ + 0.045 * S);
        chassisPivot.add(bar);
    }

    // Side engine cooling intake bays (using upAxis '+x'/'-x' so thickness stays thin along X)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(
            `hood_louver_${tag}`,
            makeRecessedPanel(0.07 * S, 0.34 * S, 0.78 * S, 0.032 * S, 0.035 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        louver.position.set(sgn * (L.bodyW * 0.48 + 0.012 * S), 1.32 * S, 0.94 * S);
        chassisPivot.add(louver);

        mountSurfaceDecal(`decal_hood_${tag}`, engineHood, decalSideLivery, [0.78 * S, 0.22 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, -0.22 * S]
        });
    }

    // Hero Asymmetry: Left Exhaust Stack (+X) + Right Cyclone Air Pre-Cleaner (-X)
    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.09 * S, 0.12 * S], [0.062 * S, 0.15 * S],
        [0.062 * S, 0.78 * S], [0.078 * S, 0.82 * S], [0.055 * S, 0.84 * S], [0, 0.84 * S]
    ], 12);
    const exhaustStack = markNamedPart(makeMesh('exhaust_stack', exhaustGeo, matTrim));
    exhaustStack.position.set(0.36 * S, 1.62 * S, 0.92 * S);
    chassisPivot.add(exhaustStack);
    exhaustGeo.dispose();

    const heatShieldGeo = makeLatheProfile([
        [0.088 * S, 0.14 * S], [0.092 * S, 0.16 * S], [0.092 * S, 0.58 * S], [0.088 * S, 0.60 * S]
    ], 12);
    const heatShield = makeMesh('exhaust_heat_shield', heatShieldGeo, matSteel);
    heatShield.position.set(0.36 * S, 1.62 * S, 0.92 * S);
    chassisPivot.add(heatShield);
    heatShieldGeo.dispose();

    const exhaustCap = makeMesh('exhaust_rain_cap', makeRoundedBox(0.14 * S, 0.022 * S, 0.14 * S, 0.006 * S, 1, 2.5), matSteel);
    exhaustCap.position.set(0.36 * S, 2.47 * S, 0.92 * S);
    exhaustCap.rotation.z = -0.24;
    chassisPivot.add(exhaustCap);

    const preCleanerGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.22 * S], [0.125 * S, 0.26 * S],
        [0.125 * S, 0.42 * S], [0.14 * S, 0.44 * S], [0.09 * S, 0.48 * S], [0, 0.48 * S]
    ], 12);
    const airCleaner = markNamedPart(makeMesh('air_precleaner', preCleanerGeo, matTrim));
    airCleaner.position.set(-0.34 * S, 1.64 * S, 0.72 * S);
    chassisPivot.add(airCleaner);
    preCleanerGeo.dispose();

    // Rear Side Fenders / Hydraulic & Fuel Saddle Tanks + Boarding Steps
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fender = makeMesh(
            `side_fender_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 1.54 * S, 0.024 * S, 2, smooth)),
            matBody
        );
        fender.position.set(sgn * (L.trackCenterX - 0.02 * S), 1.08 * S, -0.52 * S);
        chassisPivot.add(fender);

        const tank = makeMesh(
            `saddle_tank_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.36 * S, 0.92 * S, 0.032 * S, 2, smooth)),
            sgn > 0 ? matTrim : matBody
        );
        tank.position.set(sgn * (L.trackCenterX - 0.04 * S), 1.32 * S, -0.78 * S);
        chassisPivot.add(tank);

        const cap = makeMesh(`tank_cap_${tag}`, makeRoundedBox(0.09 * S, 0.05 * S, 0.09 * S, 0.012 * S, 1, 2.5), matBrass);
        cap.position.set(sgn * (L.trackCenterX - 0.04 * S), 1.52 * S, -0.96 * S);
        chassisPivot.add(cap);

        const step = makeMesh(`boarding_step_${tag}`, makeRoundedBox(0.18 * S, 0.045 * S, 0.36 * S, 0.008 * S, 1, 2.5), matSteel);
        step.position.set(sgn * (L.trackCenterX + 0.24 * S), 0.96 * S, -0.18 * S);
        chassisPivot.add(step);
    }

    // ---- 2. Operator ROPS/FOPS Cab + Interior + Worklights + Beacon ----
    const cabPlatform = makeMesh(
        'cab_floor_platform',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 2.08, 0.16 * S, 1.48 * S, 0.028 * S, 2, smooth)),
        matTrim
    );
    cabPlatform.position.set(0, L.beltlineY - 0.06 * S, -0.42 * S);
    chassisPivot.add(cabPlatform);

    const gh = buildVehicleGreenhouse('dozer_cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabHalfW, roofHalfW: L.roofHalfW,
        frontBotZ: L.cabFrontZ, frontTopZ: 0.10 * S,
        rearBotZ: L.cabRearZ, rearTopZ: -0.96 * S,
        roofThick: 0.11 * S, pillarRadius: 0.042 * S, openableFrontDoors: false
    }, { body: matBody, trim: matTrim, glass: matGlass });

    // Heavy external ROPS roll-cage uprights & roof sun visor
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rops_front_${tag}`, [sgn * (L.cabHalfW + 0.03 * S), L.beltlineY - 0.04 * S, L.cabFrontZ - 0.04 * S], [sgn * (L.roofHalfW + 0.03 * S), L.roofY + 0.04 * S, 0.08 * S], 0.038 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`rops_rear_${tag}`, [sgn * (L.cabHalfW + 0.03 * S), L.beltlineY - 0.04 * S, L.cabRearZ + 0.04 * S], [sgn * (L.roofHalfW + 0.03 * S), L.roofY + 0.04 * S, -0.96 * S], 0.044 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`rops_top_${tag}`, [sgn * (L.roofHalfW + 0.03 * S), L.roofY + 0.04 * S, 0.10 * S], [sgn * (L.roofHalfW + 0.03 * S), L.roofY + 0.04 * S, -0.98 * S], 0.038 * S, matTrim, { parent: chassisPivot });
    }
    const roofVisor = makeMesh('cab_roof_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.roofHalfW * 2.16, 0.07 * S, 0.34 * S, 0.018 * S, 2, smooth)), matBody);
    roofVisor.position.set(0, L.roofY + 0.04 * S, 0.18 * S);
    roofVisor.rotation.x = 0.14;
    chassisPivot.add(roofVisor);

    // Cab Interior: Operator Seat, Console + Gauges, Dual Control Joysticks
    const seatBase = makeMesh('operator_seat_cushion', makeRoundedBox(0.52 * S, 0.14 * S, 0.48 * S, 0.03 * S, 2, 2.4), matSeat);
    seatBase.position.set(0, L.beltlineY + 0.06 * S, -0.56 * S);
    const seatBack = makeMesh('operator_seat_back', makeRoundedBox(0.50 * S, 0.52 * S, 0.12 * S, 0.03 * S, 2, 2.4), matSeat);
    seatBack.position.set(0, L.beltlineY + 0.34 * S, -0.76 * S);
    seatBack.rotation.x = -0.14;
    const seatHeadrest = makeMesh('operator_seat_headrest', makeRoundedBox(0.28 * S, 0.18 * S, 0.10 * S, 0.025 * S, 2, 2.4), matSeat);
    seatHeadrest.position.set(0, L.beltlineY + 0.66 * S, -0.79 * S);
    const dashConsole = makeMesh('cab_dash_console', makeRoundedBox(0.92 * S, 0.32 * S, 0.30 * S, 0.03 * S, 2, 2.5), matTrim);
    dashConsole.position.set(0, L.beltlineY + 0.14 * S, 0.02 * S);
    chassisPivot.add(seatBase, seatBack, seatHeadrest, dashConsole);
    mountSurfaceDecal('decal_cab_dash', dashConsole, decalDash, [0.68 * S, 0.22 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stick = makeMesh(`control_lever_${tag}`, makeRoundedBox(0.035 * S, 0.26 * S, 0.035 * S, 0.01 * S, 1, 2.5), matSteel);
        stick.position.set(sgn * 0.32 * S, L.beltlineY + 0.24 * S, -0.34 * S);
        stick.rotation.x = 0.18;
        const knob = makeMesh(`lever_knob_${tag}`, makeRoundedBox(0.055 * S, 0.065 * S, 0.055 * S, 0.018 * S, 1, 2.5), matBody);
        knob.position.set(sgn * 0.32 * S, L.beltlineY + 0.37 * S, -0.31 * S);
        chassisPivot.add(stick, knob);
    }

    // Roof Strobe Beacon (animated rotary pivot) & Front/Rear Worklights
    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.015 * S, 1, 2.5), matTrim);
    beaconBase.position.set(0, L.roofY + 0.08 * S, -0.44 * S);
    chassisPivot.add(beaconBase);
    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_pivot', chassisPivot, [0, L.roofY + 0.11 * S, -0.44 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 48, spinAxis: 'y' }
    }));
    const beaconGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.068 * S, 0.13 * S], [0.048 * S, 0.165 * S], [0, 0.175 * S]
    ], 12);
    beaconPivot.add(makeMesh('roof_beacon_dome', beaconGeo, matBeacon, false));
    beaconGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fLamp = makeMesh(`hood_headlight_${tag}`, makeRoundedBox(0.18 * S, 0.12 * S, 0.10 * S, 0.016 * S, 1, 2.5), matTrim);
        fLamp.position.set(sgn * 0.44 * S, 1.56 * S, L.hoodFrontZ + 0.01 * S);
        const fLens = makeMesh(`hood_headlight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.08 * S, 0.025 * S, 0.008 * S, 1, 2.5), matLight, false);
        fLens.position.set(sgn * 0.44 * S, 1.56 * S, L.hoodFrontZ + 0.062 * S);

        const rRoofLamp = makeMesh(`roof_worklight_${tag}`, makeRoundedBox(0.16 * S, 0.10 * S, 0.09 * S, 0.014 * S, 1, 2.5), matTrim);
        rRoofLamp.position.set(sgn * 0.42 * S, L.roofY + 0.04 * S, 0.24 * S);
        const rRoofLens = makeMesh(`roof_worklight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.065 * S, 0.022 * S, 0.006 * S, 1, 2.5), matLight, false);
        rRoofLens.position.set(sgn * 0.42 * S, L.roofY + 0.04 * S, 0.288 * S);

        const tailHousing = makeMesh(`taillight_housing_${tag}`, makeRoundedBox(0.22 * S, 0.12 * S, 0.07 * S, 0.012 * S, 1, 2.5), matTrim);
        tailHousing.position.set(sgn * 0.50 * S, L.bodyBotY + 0.72 * S, -1.58 * S);
        const tailLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.17 * S, 0.075 * S, 0.024 * S, 0.006 * S, 1, 2.5), matTailLight, false);
        tailLens.position.set(sgn * 0.50 * S, L.bodyBotY + 0.72 * S, -1.615 * S);

        chassisPivot.add(fLamp, fLens, rRoofLamp, rRoofLens, tailHousing, tailLens);
    }

    // ---- 3. Dual Heavy Crawler Track Assemblies, Frames, Sprockets & Rollers ----
    makeStrutBetween('track_equalizer_front', [-L.trackCenterX, L.trackY + 0.06 * S, 0.68 * S], [L.trackCenterX, L.trackY + 0.06 * S, 0.68 * S], 0.085 * S, matTrim, { parent: chassisPivot, embed: 0.03 * S });
    makeStrutBetween('track_axle_rear', [-L.trackCenterX, L.trackY, L.trackRearZ], [L.trackCenterX, L.trackY, L.trackRearZ], 0.095 * S, matTrim, { parent: chassisPivot, embed: 0.03 * S });

    const sprocketPts = makeCogPoints(12, L.rSprocket * 0.96, L.rSprocket * 0.78, 0.48);
    const sprocketGeo = makeBeveledExtrude(sprocketPts, L.trackW * 0.68, 0.018 * S, { axis: 'x', bevelSegments: 1 });
    const idlerGeo = makeLatheProfile([
        [0, -L.trackW * 0.34], [L.rSprocket * 0.88, -L.trackW * 0.34], [L.rSprocket * 0.92, -L.trackW * 0.24],
        [L.rSprocket * 0.92, L.trackW * 0.24], [L.rSprocket * 0.88, L.trackW * 0.34], [0, L.trackW * 0.34]
    ], 16);
    idlerGeo.rotateZ(Math.PI * 0.5);
    const rollerGeo = makeLatheProfile([
        [0, -L.trackW * 0.36], [L.rRoller, -L.trackW * 0.36], [L.rRoller, L.trackW * 0.36], [0, L.trackW * 0.36]
    ], 12);
    rollerGeo.rotateZ(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackX = sgn * L.trackCenterX;

        const trackAsm = buildTrackAssembly(
            `crawler_track_${side}`, chassisPivot,
            L.trackFrontZ, L.trackRearZ, L.trackY, L.rSprocket,
            L.trackW, L.trackThick, 14, matTrack, matTrackPad
        );
        trackAsm.position.x = trackX;

        const trackBeam = makeMesh(
            `track_frame_beam_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trackW * 0.76, 0.30 * S, 2.24 * S, 0.03 * S, 2, smooth)),
            matBody
        );
        trackBeam.position.set(trackX, L.trackY + 0.02 * S, 0);
        chassisPivot.add(trackBeam);

        const rockGuard = makeMesh(
            `track_rock_guard_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.22 * S, 1.92 * S, 0.014 * S, 1, 2.5)),
            matTrim
        );
        rockGuard.position.set(trackX + sgn * (L.trackW * 0.42), L.trackY - 0.14 * S, 0);
        chassisPivot.add(rockGuard);

        // Front Idler Wheel Pivot
        const idlerPivot = markNamedPart(mountPivotAtLocal(`wheel_f${side}_pivot`, chassisPivot, [trackX, L.trackY, L.trackFrontZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        idlerPivot.add(makeMesh(`front_idler_${side}`, idlerGeo, matWheelSteel));
        const idlerHub = makeMesh(`front_idler_hub_${side}`, makeRoundedBox(L.trackW * 0.84, 0.18 * S, 0.18 * S, 0.025 * S, 1, 2.5), matTrim);
        idlerPivot.add(idlerHub);

        // Rear Drive Sprocket Pivot
        const sprocketPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [trackX, L.trackY, L.trackRearZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        sprocketPivot.add(makeMesh(`rear_sprocket_${side}`, sprocketGeo, matWheelSteel));
        const finalDrive = makeMesh(`final_drive_hub_${side}`, makeRoundedBox(L.trackW * 0.92, 0.28 * S, 0.28 * S, 0.04 * S, 2, 2.4), matBody);
        sprocketPivot.add(finalDrive);

        // 3 Lower Bogie Rollers + 1 Upper Carrier Roller
        for (const [idx, rz] of [-0.56 * S, 0, 0.56 * S].entries()) {
            const roller = makeMesh(`bogie_roller_${side}_${idx + 1}`, rollerGeo, matWheelSteel);
            roller.position.set(trackX, L.trackY - L.rSprocket + L.rRoller * 1.12, rz);
            chassisPivot.add(roller);
        }
        const carrierRoller = makeMesh(`carrier_roller_${side}`, rollerGeo, matWheelSteel);
        carrierRoller.position.set(trackX, L.trackY + L.rSprocket - L.rRoller * 0.92, 0);
        chassisPivot.add(carrierRoller);

        // Outer Trunnion Ball Boss for Push Arm
        const trunnionBoss = makeMesh(`pusharm_trunnion_${side}`, makeRoundedBox(0.14 * S, 0.20 * S, 0.24 * S, 0.03 * S, 2, 2.4), matTrim);
        trunnionBoss.position.set(trackX + sgn * (L.trackW * 0.50), L.trunnionY, L.trunnionZ);
        chassisPivot.add(trunnionBoss);
    }
    sprocketGeo.dispose();
    idlerGeo.dispose();
    rollerGeo.dispose();

    // ---- 4. Articulated Front Semi-U Dozer Blade + Push Arms + Coupled Lift Pistons ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.trunnionY, L.trunnionZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-26, 12] }
    }));
    const boomHost = makeOffsetGroup(boomPivot, 'boom_lift_offset', { rot: [-bladeLift * 0.34, 0, 0] });

    // Curved C-section Semi-U Moldboard (u -> +Z, v -> +Y via axis: 'x')
    const bladeProfile = [
        [0.14 * S, -0.44 * S],
        [0.01 * S, -0.22 * S],
        [-0.06 * S, 0.08 * S],
        [0.02 * S, 0.38 * S],
        [0.14 * S, 0.56 * S],
        [0.03 * S, 0.60 * S],
        [-0.14 * S, 0.38 * S],
        [-0.20 * S, 0.06 * S],
        [-0.12 * S, -0.26 * S],
        [0.02 * S, -0.46 * S]
    ];
    const bladeMain = markNamedPart(makeMesh(
        'dozer_blade_moldboard',
        bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProfile, L.bladeW, 0.022 * S, { axis: 'x', bevelSegments: 2 })),
        matBody
    ));
    bladeMain.position.set(0, -0.02 * S, L.bladeZLocal);
    boomHost.add(bladeMain);

    // Hardened Steel Cutting Edge + Spill Guard + Cheek End-Bits + Rear Reinforcing Ribs
    const cuttingEdge = makeMesh(
        'blade_cutting_edge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW + 0.04 * S, 0.11 * S, 0.14 * S, 0.012 * S, 1, 2.5)),
        matSteel
    );
    cuttingEdge.position.set(0, -0.44 * S, L.bladeZLocal + 0.11 * S);
    cuttingEdge.rotation.x = 0.28;
    boomHost.add(cuttingEdge);

    const spillGuard = makeMesh(
        'blade_spill_guard',
        makeRecessedPanel(L.bladeW * 0.72, 0.24 * S, 0.065 * S, 0.032 * S, 0.032 * S, 0.008 * S),
        matTrim
    );
    spillGuard.position.set(0, 0.66 * S, L.bladeZLocal + 0.06 * S);
    spillGuard.rotation.x = -0.22;
    boomHost.add(spillGuard);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const endBit = makeMesh(
            `blade_end_bit_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 1.02 * S, 0.42 * S, 0.016 * S, 2, 2.4)),
            matSteel
        );
        endBit.position.set(sgn * (L.bladeW * 0.50 + 0.01 * S), 0.04 * S, L.bladeZLocal + 0.08 * S);
        endBit.rotation.y = sgn * -0.18;
        boomHost.add(endBit);

        // Heavy Push Arm & Diagonal Brace Strut from Trunnion to Blade Back
        const trunnionX = sgn * (L.trackCenterX + L.trackW * 0.54);
        const bladeAttachX = sgn * (L.bladeW * 0.34);
        makeStrutBetween(`push_arm_${tag}`, [trunnionX, 0, 0], [bladeAttachX, -0.16 * S, L.bladeZLocal - 0.16 * S], [0.095 * S, 0.085 * S], matBody, { parent: boomHost, embed: 0.03 * S });
        makeStrutBetween(`push_brace_${tag}`, [trunnionX * 0.94, 0.06 * S, 0.96 * S], [bladeAttachX * 0.56, 0.18 * S, L.bladeZLocal - 0.16 * S], 0.052 * S, matTrim, { parent: boomHost, embed: 0.03 * S });

        const rib = makeMesh(`blade_back_rib_${tag}`, makeRoundedBox(0.12 * S, 0.84 * S, 0.18 * S, 0.018 * S, 1, 2.5), matTrim);
        rib.position.set(bladeAttachX, 0.06 * S, L.bladeZLocal - 0.22 * S);
        boomHost.add(rib);

        // Twin Telescoping Hydraulic Lift Pistons (chassisPivot nose -> boomHost blade top)
        const cylX = sgn * 0.46 * S;
        buildTelescopingPiston(
            `blade_lift_piston_${tag}`,
            chassisPivot, [cylX, 1.54 * S, L.hoodFrontZ + 0.02 * S],
            boomHost, [cylX, 0.36 * S, L.bladeZLocal - 0.18 * S],
            [0.068 * S, 0.042 * S],
            { cylinder: matBody, rod: matChrome },
            { maxStrokeRatio: 2.1 }
        );
    }

    // ---- 5. Optional Articulated Rear Multi-Shank Hydraulic Ripper ----
    let ripperHost = null;
    if (hasRearRipper) {
        const ripperPivot = markNamedPart(mountPivotAtLocal('ripper_pivot', chassisPivot, [0, L.ripperPivotY, L.ripperPivotZ], {
            role: 'ripper_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 32] }
        }));
        ripperHost = makeOffsetGroup(ripperPivot, 'ripper_offset', { rot: [bladeLift * 0.24, 0, 0] });

        const toolbar = makeMesh(
            'ripper_toolbar',
            bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.26 * S, 0.26 * S, 0.028 * S, 2, smooth)),
            matBody
        );
        toolbar.position.set(0, 0.06 * S, -0.44 * S);
        ripperHost.add(toolbar);

        const shankPts = [
            [0.08 * S, 0.18 * S],
            [-0.08 * S, 0.18 * S],
            [-0.14 * S, -0.22 * S],
            [-0.02 * S, -0.58 * S],
            [0.14 * S, -0.54 * S],
            [0.04 * S, -0.20 * S]
        ];
        const shankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shankPts, 0.075 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
        for (const [idx, sx] of [-0.52 * S, 0, 0.52 * S].entries()) {
            const shank = makeMesh(`ripper_shank_${idx + 1}`, shankGeo, matTrim);
            shank.position.set(sx, 0.02 * S, -0.46 * S);
            ripperHost.add(shank);

            const tooth = makeMesh(`ripper_tooth_${idx + 1}`, makeRoundedBox(0.088 * S, 0.16 * S, 0.18 * S, 0.016 * S, 1, 2.5), matSteel);
            tooth.position.set(sx, -0.52 * S, -0.40 * S);
            tooth.rotation.x = 0.42;
            ripperHost.add(tooth);
        }
        shankGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`ripper_arm_${tag}`, [sgn * 0.46 * S, 0, 0], [sgn * 0.48 * S, 0.06 * S, -0.44 * S], 0.062 * S, matTrim, { parent: ripperHost, embed: 0.03 * S });
            buildTelescopingPiston(
                `ripper_piston_${tag}`,
                chassisPivot, [sgn * 0.46 * S, 1.24 * S, -1.52 * S],
                ripperHost, [sgn * 0.48 * S, 0.20 * S, -0.44 * S],
                [0.056 * S, 0.035 * S],
                { cylinder: matBody, rod: matChrome },
                { maxStrokeRatio: 2.0 }
            );
        }
    } else {
        const towClevis = makeMesh('rear_tow_clevis', makeRoundedBox(0.28 * S, 0.16 * S, 0.22 * S, 0.024 * S, 1, 2.5), matSteel);
        towClevis.position.set(0, L.bodyBotY + 0.26 * S, -1.62 * S);
        chassisPivot.add(towClevis);
    }

    // ---- 6. Sockets & Analytical Physics Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.beltlineY + 0.12 * S, -0.54 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', boomHost, [0, -0.44 * S, L.bladeZLocal + 0.18 * S], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('exhaust_fx', chassisPivot, [0.36 * S, 2.50 * S, 0.92 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_dozer_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(bladeMain, { name: 'col_dozer_blade', type: 'box', parentNode: boomHost, layer: 'vehicle' });
    if (ripperHost) {
        addAutoCollider(ripperHost, { name: 'col_dozer_ripper', type: 'box', parentNode: ripperHost, layer: 'vehicle' });
    }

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
            wheelRadius: Number(L.rSprocket.toFixed(4)),
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}