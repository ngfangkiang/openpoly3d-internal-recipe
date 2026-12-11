// Asset: harbor_cargo_ship | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Maritime Vessel
// Articulated propeller, rudder, radar scanner, optional deck cargo crane + tiered container stacks.

export const meta = {
    id: 'harbor_cargo_ship',
    name: 'Harbor Cargo Ship',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_vessel', 'rotatable_crane'],
    sceneTags: ['ship', 'cargo', 'harbor', 'port', 'maritime', 'vessel', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'maritime_red', options: ['maritime_red', 'nordic_navy', 'industrial_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 7.2, min: 6.2, max: 8.4, step: 0.4 },
        containerTiers: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasDeckCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harbor Freighter',
            values: { colorway: 'maritime_red', accentColor: '', hullLength: 7.2, containerTiers: 2, hasDeckCrane: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Coastal Feeder',
            values: { colorway: 'nordic_navy', accentColor: '', hullLength: 6.2, containerTiers: 1, hasDeckCrane: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Container Ship',
            values: { colorway: 'industrial_ochre', accentColor: '', hullLength: 8.4, containerTiers: 3, hasDeckCrane: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Harbor Run',
            values: { colorway: 'nordic_navy', accentColor: '#00E5FF', hullLength: 7.2, containerTiers: 2, hasDeckCrane: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Empty Bay Crane Ship',
            values: { colorway: 'maritime_red', accentColor: '#FF9E2C', hullLength: 7.6, containerTiers: 0, hasDeckCrane: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['harbor_gantry_crane', 'harbor_tugboat', 'shipping_container_stack', 'harbor_lighthouse_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeStrutBetween, buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['maritime_red', 'nordic_navy', 'industrial_ochre'], 'maritime_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 6.2, 8.4, 7.2);
    const containerTiers = clampInt(options.containerTiers, 0, 3, 2);
    const hasDeckCrane = options.hasDeckCrane !== undefined ? Boolean(options.hasDeckCrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, containerTiers, hasDeckCrane, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        maritime_red: { hull: '#26384C', lower: '#A83232', stripe: '#EEF5FB', bridge: '#F2F5F8', funnel: '#C93B4B', crane: '#D4A24C', beacon: '#FF9E2C' },
        nordic_navy: { hull: '#1E2D3D', lower: '#7E2B36', stripe: '#D4A24C', bridge: '#EBF2F7', funnel: '#2F6FD6', crane: '#E07A38', beacon: '#00E5FF' },
        industrial_ochre: { hull: '#3A414A', lower: '#9C3B2B', stripe: '#E2C285', bridge: '#F5EFE6', funnel: '#D48A2C', crane: '#C93B4B', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.maritime_red;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const halfL = hullLength * 0.5 * S;
    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL,
        beam: 2.36 * S,
        halfB: 1.18 * S,
        waterlineY: 0.44 * S,
        deckY: 1.02 * S,
        forecastleY: 1.28 * S,
        bridgeZ: -halfL * 0.55,
        cargoRearZ: -halfL * 0.24,
        cargoFrontZ: halfL * 0.44,
        craneZ: halfL * 0.54,
        craneX: 0.52 * S,
        rProp: 0.22 * S,
        containerTiers,
        hasDeckCrane
    });

    const matHullUpper = makeMat('mat_ship_hull_upper', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.14, hdrClearcoat: 0.32, microKind: 'panel_lines'
    });
    const matHullLower = makeMat('mat_ship_hull_lower', 'secondary_trim', {
        color: pal.lower, roughness: 0.52, metalness: 0.08
    });
    const matStripe = makeMat('mat_ship_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.36, metalness: 0.08
    });
    const matBridge = makeMat('mat_ship_bridge', 'primary_surface', {
        color: pal.bridge, roughness: 0.38, metalness: 0.06, microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_ship_deck', 'stone_mineral', {
        color: '#525964', roughness: 0.84, metalness: 0.04
    });
    const matDarkIron = makeMat('mat_ship_iron', 'metal_hardware', {
        color: '#343B44', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matSteel = makeMat('mat_ship_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_ship_bronze', 'metal_hardware', {
        color: '#C9963B', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matFunnel = makeMat('mat_ship_funnel', 'cloth_accent', {
        color: pal.funnel, roughness: 0.40, metalness: 0.12
    });
    const matCrane = makeMat('mat_ship_crane', 'cloth_accent', {
        color: pal.crane, roughness: 0.38, metalness: 0.18
    });
    const matLifeboat = makeMat('mat_ship_lifeboat', 'cloth_accent', {
        color: '#E85D2C', roughness: 0.34, metalness: 0.06
    });
    const matRubber = makeMat('mat_ship_rubber', 'secondary_trim', {
        color: '#20242A', roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_ship_glass', 'glass_clear', {
        color: '#7CC6E8', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matNavRed = makeMat('mat_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.6
    });
    const matNavGreen = makeMat('mat_nav_green', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.25, nightEmissive: '#00E676', nightEmissiveIntensity: 1.6
    });
    const matBeacon = makeMat('mat_ship_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.7 : 0.32,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.32, nightEmissive: beaconHex, nightEmissiveIntensity: 1.7, nightUseAccent: true
    });
    const matCabinGlow = makeMat('mat_cabin_glow', 'emissive_core', {
        color: '#FFCC80', roughness: 0.18, metalness: 0.04,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.08,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.08, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25
    });

    const containerColors = ['#C94A38', '#2C7A7B', '#D49A3A', '#3B6EA5'];
    const containerMats = containerColors.map((hex, i) => makeMat(`mat_container_${i}`, 'cloth_accent', {
        color: hex, roughness: 0.56, metalness: 0.18, microKind: 'panel_lines'
    }));

    const decalHullSide = makeCanvasDecal('decal_ship_hull_name', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('MV HARBOR STAR', 24, h * 0.38, w - 48);
        ctx.fillStyle = '#E2C285';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('IMO 940281  ·  PORT OP-3D', 26, h * 0.72, w - 52);
    }, { width: 512, height: 160, roughness: 0.45, transparent: true });

    const decalFunnel = makeCanvasDecal('decal_ship_funnel_emblem', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            bgColor: pal.funnel, primaryColor: '#EEF5FB', accentColor: '#D4A24C', transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.42, transparent: true });

    const decalRoofId = makeCanvasDecal('decal_ship_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H-04', w * 0.5, h * 0.52, w - 64);
    }, { width: 256, height: 160, roughness: 0.55, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.maritime_red;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_ship_hull_upper) matByName.mat_ship_hull_upper.color.set(p.hull);
        if (matByName.mat_ship_hull_lower) matByName.mat_ship_hull_lower.color.set(p.lower);
        if (matByName.mat_ship_stripe) matByName.mat_ship_stripe.color.set(p.stripe);
        if (matByName.mat_ship_bridge) matByName.mat_ship_bridge.color.set(p.bridge);
        if (matByName.mat_ship_funnel) matByName.mat_ship_funnel.color.set(p.funnel);
        if (matByName.mat_ship_crane) matByName.mat_ship_crane.color.set(p.crane);
        if (matByName.mat_ship_beacon) {
            matByName.mat_ship_beacon.color.set(bx);
            setDayEmissive(matByName.mat_ship_beacon, bx, 0.32);
            setNightEmissive(matByName.mat_ship_beacon, bx, 1.7);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-7, 7] }
    }));

    const makeHullSection = (halfW, botY, topY, flare = 1.0) => {
        const h = topY - botY;
        const keelHalf = Math.max(0.02 * S, halfW * 0.28);
        return [
            [keelHalf, botY],
            [halfW * 0.72, botY + h * 0.16],
            [halfW * 0.96, botY + h * 0.56],
            [halfW * flare, topY],
            [-halfW * flare, topY],
            [-halfW * 0.96, botY + h * 0.56],
            [-halfW * 0.72, botY + h * 0.16],
            [-keelHalf, botY]
        ];
    };

    const hullPath = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.72],
        [0, 0, -L.halfL * 0.34],
        [0, 0, L.halfL * 0.36],
        [0, 0, L.halfL * 0.74],
        [0, 0, L.halfL]
    ];
    const widthRatios = [0.70, 0.94, 1.0, 1.0, 0.62, 0.05];
    const lowerStations = widthRatios.map((r, i) => ({
        t: i / (widthRatios.length - 1),
        profile: makeHullSection(L.halfB * r * 0.98, 0.0, L.waterlineY, 1.0)
    }));
    const upperStations = widthRatios.map((r, i) => ({
        t: i / (widthRatios.length - 1),
        profile: makeHullSection(L.halfB * r + 0.016 * S, L.waterlineY - 0.014 * S, L.deckY, i >= 4 ? 1.08 : 1.02)
    }));

    const hullLower = markNamedPart(makeMesh('hull_lower', makeLoftSurface(hullPath, lowerStations, {
        tubularSeg: 18, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), matHullLower));
    const hullUpper = markNamedPart(makeMesh('hull_upper', makeLoftSurface(hullPath, upperStations, {
        tubularSeg: 18, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), matHullUpper));
    chassisPivot.add(hullLower, hullUpper);

    const stripeStations = widthRatios.map((r, i) => ({
        t: i / (widthRatios.length - 1),
        profile: makeHullSection(L.halfB * r + 0.032 * S, L.waterlineY - 0.028 * S, L.waterlineY + 0.048 * S, 1.01)
    }));
    const waterlineStripe = makeMesh('hull_waterline_stripe', makeLoftSurface(hullPath, stripeStations, {
        tubularSeg: 16, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }), matStripe);
    chassisPivot.add(waterlineStripe);

    const bulbGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0.06 * S], [0.18 * S, 0.22 * S], [0.15 * S, 0.42 * S], [0.06 * S, 0.56 * S], [0, 0.60 * S]
    ], 12);
    bulbGeo.rotateX(Math.PI * 0.5);
    const bulbousBow = makeMesh('hull_bulbous_bow', bulbGeo, matHullLower);
    bulbousBow.position.set(0, 0.22 * S, L.halfL - 0.22 * S);
    chassisPivot.add(bulbousBow);

    const mainDeckPlate = makeMesh('main_deck_plate', bakeConvexEdgeHighlight(
        makeRoundedBox(L.beam * 0.90, 0.05 * S, L.length * 0.76, 0.014 * S, 2, roleProfile.smoothness)
    ), matDeck);
    mainDeckPlate.position.set(0, L.deckY + 0.015 * S, -L.halfL * 0.14);
    chassisPivot.add(mainDeckPlate);

    const bulwarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.22 * S, L.length * 0.72, 0.016 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const bulwark = makeMesh(`bulwark_${sgn > 0 ? 'l' : 'r'}`, bulwarkGeo, matHullUpper);
        bulwark.position.set(sgn * (L.halfB - 0.05 * S), L.deckY + 0.10 * S, -L.halfL * 0.14);
        chassisPivot.add(bulwark);
    }
    bulwarkGeo.dispose();

    const forecastlePts = [
        [-L.halfB * 0.74, -0.45 * S], [L.halfB * 0.74, -0.45 * S],
        [L.halfB * 0.48, 0.32 * S], [0.08 * S, 0.78 * S],
        [-0.08 * S, 0.78 * S], [-L.halfB * 0.48, 0.32 * S]
    ];
    const forecastleGeo = makeBeveledExtrude(forecastlePts, L.forecastleY - L.deckY + 0.04 * S, 0.02 * S, { axis: 'y', cornerRadius: 0.06 * S });
    const forecastle = markNamedPart(makeMesh('forecastle_deck', forecastleGeo, matHullUpper));
    forecastle.position.set(0, (L.deckY + L.forecastleY) * 0.5 - 0.01 * S, L.halfL * 0.76);
    chassisPivot.add(forecastle);

    const breakwater = makeMesh('bow_breakwater', bakeConvexEdgeHighlight(
        makeRoundedBox(L.beam * 0.56, 0.24 * S, 0.10 * S, 0.018 * S, 2, 2.4)
    ), matStripe);
    breakwater.position.set(0, L.forecastleY + 0.10 * S, L.halfL * 0.64);
    chassisPivot.add(breakwater);

    const fenderGeo = makeRoundedBox(0.07 * S, 0.11 * S, 0.48 * S, 0.024 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        for (const zFrac of [-0.45, 0.0, 0.42]) {
            const fender = makeMesh(`hull_fender_${sgn > 0 ? 'l' : 'r'}_${zFrac}`, fenderGeo, matRubber);
            fender.position.set(sgn * (L.halfB + 0.03 * S), L.deckY - 0.18 * S, L.halfL * zFrac);
            chassisPivot.add(fender);
        }
    }
    fenderGeo.dispose();

    const skegPts = [[0, 0], [0.85 * S, 0], [0.72 * S, 0.34 * S], [0.06 * S, 0.34 * S]];
    const skeg = makeMesh('stern_keel_skeg', makeBeveledExtrude(skegPts, 0.14 * S, 0.015 * S, { axis: 'x' }), matHullLower);
    skeg.position.set(0, 0.02 * S, -L.halfL + 0.22 * S);
    chassisPivot.add(skeg);

    makeStrutBetween('propeller_shaft', [0, 0.24 * S, -L.halfL + 0.42 * S], [0, 0.24 * S, -L.halfL - 0.06 * S], 0.042 * S, matSteel, { parent: chassisPivot });

    const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', chassisPivot, [0, 0.24 * S, -L.halfL - 0.05 * S], {
        role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'z' }
    }));
    const propHubGeo = makeLatheProfile([[0, -0.07 * S], [0.068 * S, -0.05 * S], [0.068 * S, 0.04 * S], [0.032 * S, 0.08 * S], [0, 0.09 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    propPivot.add(makeMesh('propeller_hub', propHubGeo, matBronze));
    const bladePts = [[0, 0.03 * S], [0.055 * S, 0.10 * S], [0.048 * S, L.rProp], [-0.028 * S, L.rProp * 0.94], [-0.042 * S, 0.10 * S]];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S });
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const bGroup = makeOffsetGroup(propPivot, `prop_blade_wrap_${i}`, { rot: [0, 0, ang] });
        const blade = makeMesh(`propeller_blade_${i}`, bladeGeo, matBronze);
        blade.rotation.y = 0.42;
        bGroup.add(blade);
    }
    bladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, 0.25 * S, -L.halfL - 0.22 * S], {
        role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderPts = [[0, -0.22 * S], [0.24 * S, -0.20 * S], [0.22 * S, 0.24 * S], [-0.04 * S, 0.24 * S]];
    const rudderBlade = makeMesh('rudder_blade', makeBeveledExtrude(rudderPts, 0.048 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.015 * S }), matHullLower);
    rudderBlade.rotation.y = Math.PI;
    rudderBlade.position.set(0, 0, 0.04 * S);
    rudderPivot.add(rudderBlade);
    makeStrutBetween('rudder_stock', [0, 0.20 * S, 0], [0, 0.48 * S, 0.04 * S], 0.032 * S, matSteel, { parent: rudderPivot, embed: 0.03 * S });

    const tier1H = 0.56 * S;
    const tier1 = markNamedPart(makeMesh('superstructure_tier1', bakeConvexEdgeHighlight(
        makeRoundedBox(L.beam * 0.78, tier1H, 1.24 * S, 0.04 * S, 2, roleProfile.smoothness)
    ), matBridge));
    tier1.position.set(0, L.deckY + tier1H * 0.5 - 0.01 * S, L.bridgeZ);
    const tier1Top = L.deckY + tier1H - 0.01 * S;

    const tier2H = 0.48 * S;
    const tier2 = markNamedPart(makeMesh('superstructure_tier2', bakeConvexEdgeHighlight(
        makeRoundedBox(L.beam * 0.68, tier2H, 0.98 * S, 0.038 * S, 2, roleProfile.smoothness)
    ), matBridge));
    tier2.position.set(0, tier1Top + tier2H * 0.5 - 0.01 * S, L.bridgeZ - 0.04 * S);
    const tier2Top = tier1Top + tier2H - 0.01 * S;
    chassisPivot.add(tier1, tier2);

    const portholeGeo = makeRoundedBox(0.14 * S, 0.11 * S, 0.028 * S, 0.012 * S, 1, 2.5);
    for (const xOff of [-0.46 * S, 0, 0.46 * S]) {
        const ph1 = makeMesh(`cabin_window_t1_${xOff.toFixed(2)}`, portholeGeo, matCabinGlow, false);
        ph1.position.set(xOff, L.deckY + tier1H * 0.56, L.bridgeZ + 0.625 * S);
        const ph2 = makeMesh(`cabin_window_t2_${xOff.toFixed(2)}`, portholeGeo, matCabinGlow, false);
        ph2.position.set(xOff * 0.85, tier1Top + tier2H * 0.54, L.bridgeZ + 0.455 * S);
        chassisPivot.add(ph1, ph2);
    }
    portholeGeo.dispose();

    const bridgeFloor = makeMesh('bridge_floor_deck', bakeConvexEdgeHighlight(
        makeRoundedBox(L.beam * 0.72, 0.09 * S, 0.86 * S, 0.02 * S, 2, 2.5)
    ), matStripe);
    bridgeFloor.position.set(0, tier2Top + 0.035 * S, L.bridgeZ + 0.02 * S);
    const bridgeWings = makeMesh('bridge_wings_deck', bakeConvexEdgeHighlight(
        makeRoundedBox(L.beam * 1.06, 0.08 * S, 0.40 * S, 0.02 * S, 2, 2.5)
    ), matBridge);
    bridgeWings.position.set(0, tier2Top + 0.035 * S, L.bridgeZ + 0.16 * S);
    chassisPivot.add(bridgeFloor, bridgeWings);

    const whFloorY = tier2Top + 0.08 * S;
    const whH = 0.54 * S;
    const whHalfW = L.beam * 0.32;
    const whFrontZ = L.bridgeZ + 0.38 * S;
    const whRearZ = L.bridgeZ - 0.34 * S;

    const whRearWall = makeMesh('wheelhouse_rear_wall', bakeConvexEdgeHighlight(
        makeRoundedBox(whHalfW * 2.0, whH, 0.10 * S, 0.018 * S, 2, 2.4)
    ), matBridge);
    whRearWall.position.set(0, whFloorY + whH * 0.5 - 0.01 * S, whRearZ);
    chassisPivot.add(whRearWall);

    const pillarGeo = makeRoundedBox(0.068 * S, whH + 0.02 * S, 0.068 * S, 0.012 * S, 1, 2.4);
    const pillarCoords = [
        [-whHalfW, whFrontZ], [whHalfW, whFrontZ],
        [-whHalfW * 0.36, whFrontZ], [whHalfW * 0.36, whFrontZ],
        [-whHalfW, whRearZ + 0.04 * S], [whHalfW, whRearZ + 0.04 * S]
    ];
    pillarCoords.forEach(([px, pz], idx) => {
        const pil = makeMesh(`wheelhouse_pillar_${idx}`, pillarGeo, matBridge);
        pil.position.set(px, whFloorY + whH * 0.5 - 0.01 * S, pz);
        chassisPivot.add(pil);
    });
    pillarGeo.dispose();

    const frontGlass = makeMesh('wheelhouse_glass_front', makeRoundedBox(whHalfW * 1.94, whH * 0.84, 0.022 * S, 0.005 * S, 1, 2.2), matGlass, false);
    frontGlass.position.set(0, whFloorY + whH * 0.52, whFrontZ - 0.01 * S);
    frontGlass.userData.aoOccluder = false;
    chassisPivot.add(frontGlass);

    for (const sgn of [-1, 1]) {
        const sideGlass = makeMesh(`wheelhouse_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, whH * 0.84, (whFrontZ - whRearZ) * 0.86, 0.005 * S, 1, 2.2), matGlass, false);
        sideGlass.position.set(sgn * (whHalfW - 0.008 * S), whFloorY + whH * 0.52, (whFrontZ + whRearZ) * 0.5);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);
    }

    const helmConsole = makeMesh('wheelhouse_helm_console', makeRoundedBox(whHalfW * 1.35, 0.24 * S, 0.20 * S, 0.02 * S, 2, 2.4), matDarkIron);
    helmConsole.position.set(0, whFloorY + 0.11 * S, whFrontZ - 0.16 * S);
    const helmWheel = makeMesh('wheelhouse_helm_wheel', new THREE.TorusGeometry(0.08 * S, 0.014 * S, 6, 12), matCrane);
    helmWheel.position.set(0, whFloorY + 0.26 * S, whFrontZ - 0.24 * S);
    helmWheel.rotation.x = 0.28;
    const captainChair = makeMesh('wheelhouse_captain_chair', makeRoundedBox(0.18 * S, 0.28 * S, 0.18 * S, 0.025 * S, 2, 2.4), matDarkIron);
    captainChair.position.set(0, whFloorY + 0.13 * S, L.bridgeZ - 0.04 * S);
    chassisPivot.add(helmConsole, helmWheel, captainChair);

    const bridgeRoof = markNamedPart(makeMesh('bridge_roof_visor', bakeConvexEdgeHighlight(
        makeRoundedBox(L.beam * 0.74, 0.10 * S, 0.96 * S, 0.024 * S, 2, 2.5)
    ), matBridge));
    bridgeRoof.position.set(0, whFloorY + whH + 0.03 * S, L.bridgeZ + 0.06 * S);
    const roofTopY = whFloorY + whH + 0.08 * S;
    chassisPivot.add(bridgeRoof);

    for (const [sgn, tag, navMat] of [[1, 'port', matNavRed], [-1, 'stbd', matNavGreen]]) {
        const housing = makeMesh(`nav_housing_${tag}`, makeRoundedBox(0.10 * S, 0.11 * S, 0.12 * S, 0.016 * S, 1, 2.4), matDarkIron);
        housing.position.set(sgn * (L.halfB + 0.04 * S), tier2Top + 0.14 * S, L.bridgeZ + 0.26 * S);
        const lamp = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.065 * S, 0.065 * S, 0.045 * S, 0.012 * S, 1, 2.5), navMat, false);
        lamp.position.set(sgn * (L.halfB + 0.04 * S), tier2Top + 0.14 * S, L.bridgeZ + 0.32 * S);
        chassisPivot.add(housing, lamp);
    }

    for (const sgn of [-1, 1]) {
        const flood = makeMesh(`bridge_floodlight_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, 0.065 * S, 0.05 * S, 0.01 * S, 1, 2.4), matBeacon, false);
        flood.position.set(sgn * 0.34 * S, roofTopY + 0.03 * S, L.bridgeZ + 0.50 * S);
        chassisPivot.add(flood);
    }

    const funnelBody = markNamedPart(makeMesh('ship_funnel_body', bakeConvexEdgeHighlight(
        makeRoundedBox(0.46 * S, 0.86 * S, 0.58 * S, 0.06 * S, 2, 2.4, 0.84)
    ), matFunnel));
    funnelBody.position.set(0, tier2Top + 0.40 * S, L.bridgeZ - 0.62 * S);
    const funnelCap = makeMesh('ship_funnel_cap', bakeConvexEdgeHighlight(
        makeRoundedBox(0.42 * S, 0.12 * S, 0.52 * S, 0.03 * S, 2, 2.4)
    ), matDarkIron);
    funnelCap.position.set(0, tier2Top + 0.84 * S, L.bridgeZ - 0.62 * S);
    chassisPivot.add(funnelBody, funnelCap);

    const pipeGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.22 * S], [0.045 * S, 0.22 * S], [0, 0.16 * S]], 10);
    for (const sgn of [-1, 1]) {
        const stackPipe = makeMesh(`funnel_exhaust_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matDarkIron);
        stackPipe.position.set(sgn * 0.10 * S, tier2Top + 0.86 * S, L.bridgeZ - 0.64 * S);
        chassisPivot.add(stackPipe);
    }
    pipeGeo.dispose();

    const mastTopY = roofTopY + 0.96 * S;
    makeStrutBetween('radar_mast_post', [0, roofTopY - 0.02 * S, L.bridgeZ + 0.02 * S], [0, mastTopY, L.bridgeZ - 0.04 * S], [0.048 * S, 0.032 * S], matSteel, { parent: chassisPivot, embed: 0.025 * S });
    makeStrutBetween('radar_mast_brace_l', [0.34 * S, roofTopY - 0.01 * S, L.bridgeZ - 0.14 * S], [0, roofTopY + 0.56 * S, L.bridgeZ - 0.02 * S], 0.022 * S, matSteel, { parent: chassisPivot, embed: 0.025 * S });
    makeStrutBetween('radar_mast_brace_r', [-0.34 * S, roofTopY - 0.01 * S, L.bridgeZ - 0.14 * S], [0, roofTopY + 0.56 * S, L.bridgeZ - 0.02 * S], 0.022 * S, matSteel, { parent: chassisPivot, embed: 0.025 * S });
    makeStrutBetween('radar_yardarm', [-0.46 * S, roofTopY + 0.58 * S, L.bridgeZ - 0.02 * S], [0.46 * S, roofTopY + 0.58 * S, L.bridgeZ - 0.02 * S], 0.02 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });

    const mastBeacon = makeMesh('masthead_beacon', makeRoundedBox(0.08 * S, 0.09 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBeacon, false);
    mastBeacon.position.set(0, mastTopY + 0.04 * S, L.bridgeZ - 0.04 * S);
    chassisPivot.add(mastBeacon);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, roofTopY + 0.72 * S, L.bridgeZ + 0.04 * S], {
        role: 'radar_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    }));
    const radarPed = makeMesh('radar_pedestal', makeRoundedBox(0.11 * S, 0.10 * S, 0.11 * S, 0.02 * S, 1, 2.4), matBridge);
    const radarBar = makeMesh('radar_scanner_bar', makeRoundedBox(0.54 * S, 0.065 * S, 0.09 * S, 0.018 * S, 2, 2.4), matStripe);
    radarBar.position.set(0, 0.065 * S, 0);
    radarPivot.add(radarPed, radarBar);

    const radomeGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.06 * S, 0.06 * S], [0.15 * S, 0.14 * S], [0.15 * S, 0.26 * S], [0.08 * S, 0.34 * S], [0, 0.36 * S]], 12);
    const radome = makeMesh('bridge_sat_radome', radomeGeo, matStripe);
    radome.position.set(-0.46 * S, roofTopY - 0.01 * S, L.bridgeZ - 0.12 * S);
    chassisPivot.add(radome);
    makeStrutBetween('bridge_whip_antenna', [0.52 * S, roofTopY - 0.01 * S, L.bridgeZ - 0.16 * S], [0.64 * S, roofTopY + 0.76 * S, L.bridgeZ - 0.28 * S], [0.018 * S, 0.008 * S], matDarkIron, { parent: chassisPivot, embed: 0.02 * S });

    const lifeboatX = -L.halfB + 0.14 * S;
    const lifeboatY = L.deckY + 0.56 * S;
    const lifeboatZ = L.bridgeZ - 0.06 * S;
    const lifeboat = markNamedPart(makeMesh('rescue_lifeboat', bakeConvexEdgeHighlight(
        makeRoundedBox(0.28 * S, 0.24 * S, 0.68 * S, 0.08 * S, 2, 2.6)
    ), matLifeboat));
    lifeboat.position.set(lifeboatX, lifeboatY, lifeboatZ);
    chassisPivot.add(lifeboat);
    for (const zOff of [-0.22 * S, 0.22 * S]) {
        makeStrutBetween(`lifeboat_davit_${zOff > 0 ? 'f' : 'r'}`, [lifeboatX + 0.18 * S, L.deckY + 0.02 * S, lifeboatZ + zOff], [lifeboatX - 0.02 * S, lifeboatY + 0.04 * S, lifeboatZ + zOff], 0.028 * S, matSteel, { parent: chassisPivot, embed: 0.03 * S });
    }

    const cargoLen = L.cargoFrontZ - L.cargoRearZ;
    const cargoCenterZ = (L.cargoFrontZ + L.cargoRearZ) * 0.5;
    const hatchW = L.beam * 0.76;
    const hatchCoaming = markNamedPart(makeMesh('cargo_hatch_coaming', makeRecessedPanel(
        hatchW, 0.18 * S, cargoLen, 0.09 * S, 0.10 * S, 0.014 * S, { upAxis: '+y' }
    ), matDarkIron));
    hatchCoaming.position.set(0, L.deckY + 0.09 * S, cargoCenterZ);
    chassisPivot.add(hatchCoaming);

    const hatchTopY = L.deckY + 0.16 * S;
    const hatchRibGeo = makeRoundedBox(hatchW * 0.88, 0.036 * S, 0.08 * S, 0.008 * S, 1, 2.4);
    for (let r = 0; r < 5; r++) {
        const rz = L.cargoRearZ + 0.24 * S + (r / 4) * (cargoLen - 0.48 * S);
        const rib = makeMesh(`hatch_cover_rib_${r}`, hatchRibGeo, matDeck);
        rib.position.set(0, hatchTopY - 0.02 * S, rz);
        chassisPivot.add(rib);
    }
    hatchRibGeo.dispose();

    const bayLen = (cargoLen - 0.26 * S) * 0.5;
    const contW = 0.66 * S;
    const contH = 0.44 * S;
    const colOffsets = [-0.39 * S, 0.39 * S];
    const bayCenters = [L.cargoRearZ + 0.10 * S + bayLen * 0.5, L.cargoFrontZ - 0.10 * S - bayLen * 0.5];

    if (containerTiers > 0) {
        const contBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(contW, contH, bayLen - 0.06 * S, 0.018 * S, 2, 2.4));
        const contTrimGeo = makeRoundedBox(contW + 0.018 * S, 0.048 * S, bayLen - 0.04 * S, 0.008 * S, 1, 2.4);
        for (let tier = 0; tier < containerTiers; tier++) {
            for (let b = 0; b < 2; b++) {
                for (let c = 0; c < 2; c++) {
                    if (tier === containerTiers - 1 && containerTiers >= 2 && b === 1 && c === 1) continue;
                    const matC = containerMats[(tier * 3 + b * 2 + c) % containerMats.length];
                    const cy = hatchTopY + contH * 0.5 + tier * (contH + 0.014 * S);
                    const box = makeMesh(`cargo_container_t${tier}_b${b}_c${c}`, contBodyGeo, matC);
                    box.position.set(colOffsets[c], cy, bayCenters[b]);
                    chassisPivot.add(box);
                    if (tier === 0 || tier === containerTiers - 1) {
                        const cap = makeMesh(`cargo_container_frame_t${tier}_b${b}_c${c}`, contTrimGeo, matDarkIron);
                        cap.position.set(colOffsets[c], cy + contH * 0.46, bayCenters[b]);
                        chassisPivot.add(cap);
                    }
                }
            }
        }
        contBodyGeo.dispose();
        contTrimGeo.dispose();
    }

    let craneBoomHost = null;
    if (hasDeckCrane) {
        const pedH = 0.58 * S;
        const cranePedGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.22 * S, 0.08 * S], [0.18 * S, pedH], [0, pedH]], 12);
        const cranePed = markNamedPart(makeMesh('deck_crane_pedestal', cranePedGeo, matDarkIron));
        cranePed.position.set(L.craneX, L.deckY - 0.01 * S, L.craneZ);
        chassisPivot.add(cranePed);

        const craneSlewPivot = markNamedPart(mountPivotAtLocal('crane_slew_pivot', chassisPivot, [L.craneX, L.deckY + pedH - 0.02 * S, L.craneZ], {
            role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));
        const craneHouse = makeMesh('deck_crane_house', bakeConvexEdgeHighlight(
            makeRoundedBox(0.42 * S, 0.44 * S, 0.52 * S, 0.036 * S, 2, 2.4)
        ), matCrane);
        craneHouse.position.set(0, 0.22 * S, 0.04 * S);
        const craneCabGlass = makeMesh('deck_crane_cab_glass', makeRoundedBox(0.16 * S, 0.20 * S, 0.22 * S, 0.012 * S, 1, 2.4), matGlass, false);
        craneCabGlass.position.set(0.18 * S, 0.26 * S, -0.08 * S);
        craneCabGlass.userData.aoOccluder = false;
        craneSlewPivot.add(craneHouse, craneCabGlass);

        const craneBoomPivot = markNamedPart(mountPivotAtLocal('crane_boom_pivot', craneSlewPivot, [0, 0.36 * S, -0.16 * S], {
            role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 30] }
        }));
        craneBoomHost = makeOffsetGroup(craneBoomPivot, 'crane_boom_offset', { rot: [0.46, 0, 0] });
        const boomLen = 1.95 * S;
        const boomMesh = markNamedPart(makeMesh('deck_crane_boom', bakeConvexEdgeHighlight(
            makeRoundedBox(0.18 * S, 0.20 * S, boomLen, 0.024 * S, 2, 2.4)
        ), matCrane));
        boomMesh.position.set(0, 0, -boomLen * 0.5 + 0.08 * S);
        const boomTip = makeMesh('deck_crane_sheave_head', makeRoundedBox(0.22 * S, 0.24 * S, 0.22 * S, 0.026 * S, 2, 2.4), matDarkIron);
        boomTip.position.set(0, 0, -boomLen + 0.06 * S);
        const hookBlock = makeMesh('deck_crane_hook_block', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.022 * S, 2, 2.4), matSteel);
        hookBlock.position.set(0, -0.44 * S, -boomLen + 0.06 * S);
        craneBoomHost.add(boomMesh, boomTip, hookBlock);
        makeStrutBetween('deck_crane_cable', [0, -0.06 * S, -boomLen + 0.06 * S], [0, -0.40 * S, -boomLen + 0.06 * S], 0.014 * S, matDarkIron, { parent: craneBoomHost, embed: 0.02 * S });

        buildTelescopingPiston(
            'crane_luff_piston',
            craneSlewPivot, [0, 0.14 * S, -0.20 * S],
            craneBoomHost, [0, -0.09 * S, -0.78 * S],
            [0.044 * S, 0.026 * S],
            { cylinder: matDarkIron, rod: matSteel },
            { maxStrokeRatio: 1.8 }
        );

        addSocket('claw_tip', craneBoomHost, [0, -0.54 * S, -boomLen + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    const windlassDrumGeo = makeLatheProfile([[0, -0.22 * S], [0.11 * S, -0.22 * S], [0.11 * S, -0.18 * S], [0.085 * S, -0.16 * S], [0.085 * S, 0.16 * S], [0.11 * S, 0.18 * S], [0.11 * S, 0.22 * S], [0, 0.22 * S]], 12);
    windlassDrumGeo.rotateZ(Math.PI * 0.5);
    const windlass = makeMesh('bow_anchor_windlass', windlassDrumGeo, matDarkIron);
    windlass.position.set(0, L.forecastleY + 0.14 * S, L.halfL * 0.80);
    chassisPivot.add(windlass);

    const bollardGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.045 * S, 0.03 * S], [0.038 * S, 0.13 * S], [0.054 * S, 0.15 * S], [0.054 * S, 0.17 * S], [0, 0.17 * S]], 10);
    for (const [bx, by, bz, tag] of [
        [0.44 * S, L.forecastleY, L.halfL * 0.78, 'fl'], [-0.44 * S, L.forecastleY, L.halfL * 0.78, 'fr'],
        [L.halfB * 0.68, L.deckY, -L.halfL * 0.86, 'rl'], [-L.halfB * 0.68, L.deckY, -L.halfL * 0.86, 'rr']
    ]) {
        const bol = makeMesh(`mooring_bollard_${tag}`, bollardGeo, matDarkIron);
        bol.position.set(bx, by - 0.01 * S, bz);
        chassisPivot.add(bol);
    }
    bollardGeo.dispose();

    const anchorPts = [[0, 0.14 * S], [0.03 * S, 0.14 * S], [0.03 * S, -0.06 * S], [0.11 * S, -0.03 * S], [0.09 * S, -0.12 * S], [0, -0.16 * S], [-0.09 * S, -0.12 * S], [-0.11 * S, -0.03 * S], [-0.03 * S, -0.06 * S], [-0.03 * S, 0.14 * S]];
    const anchorGeo = makeBeveledExtrude(anchorPts, 0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S });
    for (const sgn of [-1, 1]) {
        const anchor = makeMesh(`bow_anchor_${sgn > 0 ? 'l' : 'r'}`, anchorGeo, matDarkIron);
        anchor.position.set(sgn * (L.halfB * 0.56 + 0.02 * S), L.deckY - 0.12 * S, L.halfL * 0.78);
        anchor.rotation.y = sgn * 0.42;
        chassisPivot.add(anchor);
    }
    anchorGeo.dispose();

    const lifebuoyGeo = new THREE.TorusGeometry(0.11 * S, 0.032 * S, 6, 12);
    for (const sgn of [-1, 1]) {
        const buoy = makeMesh(`bridge_lifebuoy_${sgn > 0 ? 'l' : 'r'}`, lifebuoyGeo, matLifeboat);
        buoy.position.set(sgn * (L.beam * 0.39 + 0.02 * S), L.deckY + tier1H * 0.62, L.bridgeZ + 0.12 * S);
        buoy.rotation.y = Math.PI * 0.5;
        chassisPivot.add(buoy);
    }
    lifebuoyGeo.dispose();

    const sternCapstan = makeMesh('stern_capstan', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.08 * S, 0.08 * S], [0.095 * S, 0.18 * S], [0, 0.19 * S]], 10), matDarkIron);
    sternCapstan.position.set(0, L.deckY - 0.01 * S, -L.halfL * 0.88);
    chassisPivot.add(sternCapstan);

    for (const sgn of [-1, 1]) {
        mountSurfaceDecal(`decal_hull_${sgn > 0 ? 'l' : 'r'}`, hullUpper, decalHullSide, [1.55 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, offsetUV: [0.32 * S, 0.06 * S], conformToSurface: 'auto', parent: chassisPivot
        });
        mountSurfaceDecal(`decal_funnel_${sgn > 0 ? 'l' : 'r'}`, funnelBody, decalFunnel, [0.34 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
        });
    }
    mountSurfaceDecal('decal_bridge_roof_id', bridgeRoof, decalRoofId, [0.56 * S, 0.34 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, -0.06 * S], parent: chassisPivot
    });

    addSocket('driver_seat', chassisPivot, [0, whFloorY + 0.14 * S, L.bridgeZ - 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    let slotIdx = 1;
    for (const bz of bayCenters) {
        for (const cx of colOffsets) {
            addSocket(`cargo_slot_${slotIdx++}`, chassisPivot, [cx, hatchTopY, bz], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
        }
    }

    addAutoCollider([hullLower, hullUpper], { name: 'col_ship_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([tier1, tier2, bridgeRoof], { name: 'col_ship_bridge', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            envelopeLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.beam.toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4))
        }
    });
}