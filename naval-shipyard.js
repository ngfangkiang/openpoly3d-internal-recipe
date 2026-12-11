// Asset: naval_shipyard | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Monumental Naval Shipyard Drydock with Goliath Gantry Crane, Control Tower, Assembly Shed & Keel Hull
export const meta = {
    id: 'naval_shipyard',
    name: 'Naval Shipyard Drydock',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 14.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'maritime_drydock'],
    sceneTags: ['shipyard', 'naval', 'drydock', 'gantry', 'crane', 'port', 'harbor', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_slate', options: ['naval_slate', 'industrial_ochre', 'arctic_maritime'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        craneRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasHullInDock: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Naval Fleet Drydock', values: { colorway: 'naval_slate', accentColor: '', craneRatio: 1.0, hasHullInDock: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Empty Maintenance Basin', values: { colorway: 'industrial_ochre', accentColor: '', craneRatio: 0.9, hasHullInDock: false, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Super-Gantry Dockyard', values: { colorway: 'naval_slate', accentColor: '', craneRatio: 1.15, hasHullInDock: true, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Shift Shipyard', values: { colorway: 'arctic_maritime', accentColor: '#00E5FF', craneRatio: 1.05, hasHullInDock: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ochre Flooded Basin', values: { colorway: 'industrial_ochre', accentColor: '#FF9E2C', craneRatio: 1.0, hasHullInDock: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_tugboat', 'naval_frigate_destroyer', 'port_container_crane', 'coastal_lighthouse_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLoftSurface,
        makeLatheProfile, makeStrutBetween, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_slate', 'industrial_ochre', 'arctic_maritime'], 'naval_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const craneRatio = clamp(options.craneRatio, 0.9, 1.15, 1.0);
    const hasHullInDock = options.hasHullInDock !== undefined ? Boolean(options.hasHullInDock) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, craneRatio, hasHullInDock, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_slate: {
            concrete: '#8A9199', concreteDark: '#505760', gantry: '#2F6FD6',
            hull: '#5A6775', hullLower: '#9E3A38', hazard: '#E5A93B',
            metal: '#B8C4D0', darkIron: '#333A42', glass: '#8FD3F4', glow: '#FF9E2C'
        },
        industrial_ochre: {
            concrete: '#969084', concreteDark: '#56524B', gantry: '#D97B29',
            hull: '#4A5560', hullLower: '#8C3230', hazard: '#F2C14E',
            metal: '#B6C0C8', darkIron: '#363A40', glass: '#92CCE8', glow: '#FFBE42'
        },
        arctic_maritime: {
            concrete: '#9CA6B0', concreteDark: '#48525E', gantry: '#C93B4B',
            hull: '#435366', hullLower: '#7D2C32', hazard: '#E8B84B',
            metal: '#C4D0DC', darkIron: '#2C3440', glass: '#8CE0FA', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craneRatio,
        hasHullInDock,
        hasFloodlights,
        baseW: 25.4 * S,
        baseD: 27.2 * S,
        baseH: 0.72 * S,
        quayW: 6.1 * S,
        quayD: 25.6 * S,
        quayH: 3.35 * S,
        quayCenterX: 9.05 * S,
        basinClearW: 12.0 * S,
        basinFloorY: 1.12 * S,
        gantryZ: 2.2 * S,
        gantryLegX: 9.05 * S,
        gantryTopY: (22.4 * craneRatio) * S,
        girderSpanW: 26.2 * S,
        girderH: 2.35 * S,
        girderD: 2.65 * S,
        machHouseH: 2.15 * S,
        towerX: 9.35 * S,
        towerZ: -5.8 * S,
        towerW: 4.8 * S,
        towerD: 5.4 * S,
        towerH: 13.2 * S,
        shedX: -9.35 * S,
        shedZ: -4.2 * S,
        shedW: 4.9 * S,
        shedD: 9.6 * S,
        shedH: 5.4 * S
    });

    const matConcrete = makeMat('mat_sy_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matConcreteDark = makeMat('mat_sy_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.84, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matGantry = makeMat('mat_sy_gantry', 'primary_surface', {
        color: pal.gantry, roughness: 0.44, metalness: 0.24, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_sy_hull', 'secondary_trim', {
        color: pal.hull, roughness: 0.48, metalness: 0.22, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matHullLower = makeMat('mat_sy_hull_lower', 'secondary_trim', {
        color: pal.hullLower, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
    });
    const matHazard = makeMat('mat_sy_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.42, metalness: 0.12
    });
    const matMetal = makeMat('mat_sy_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_sy_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_sy_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_sy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeaconRed = makeMat('mat_sy_beacon_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.12, metalness: 0.08,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sy_concrete) matByName.mat_sy_concrete.color.set(p.concrete);
        if (matByName.mat_sy_concrete_dark) matByName.mat_sy_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_sy_gantry) matByName.mat_sy_gantry.color.set(p.gantry);
        if (matByName.mat_sy_hull) matByName.mat_sy_hull.color.set(p.hull);
        if (matByName.mat_sy_hull_lower) matByName.mat_sy_hull_lower.color.set(p.hullLower);
        if (matByName.mat_sy_hazard) matByName.mat_sy_hazard.color.set(p.hazard);
        if (matByName.mat_sy_metal) matByName.mat_sy_metal.color.set(p.metal);
        if (matByName.mat_sy_dark_iron) matByName.mat_sy_dark_iron.color.set(p.darkIron);
        if (matByName.mat_sy_glass) matByName.mat_sy_glass.color.set(p.glass);
        if (matByName.mat_sy_glow) {
            matByName.mat_sy_glow.color.set(g);
            setDayEmissive(matByName.mat_sy_glow, g, 0.32);
            setNightEmissive(matByName.mat_sy_glow, g, 1.65);
        }
        if (matByName.mat_sy_beacon_red) {
            setDayEmissive(matByName.mat_sy_beacon_red, '#FF3B4E', 0.45);
            setNightEmissive(matByName.mat_sy_beacon_red, '#FF3B4E', 1.85);
        }
    });

    // --- 1. Concrete Foundation, Drydock Basin & Caisson Floodgate ---
    const quayGroup = markNamedPart(new THREE.Group());
    quayGroup.name = 'shipyard_quay_complex';
    animGroup.add(quayGroup);

    const foundation = markNamedPart(makeMesh(
        'drydock_foundation_slab',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.14 * S, 2, 2.4),
        matConcreteDark
    ));
    foundation.position.set(0, L.baseH * 0.5, 0);
    quayGroup.add(foundation);

    const basinFloor = markNamedPart(makeMesh(
        'drydock_basin_floor',
        makeRoundedBox(L.basinClearW + 0.12 * S, 0.44 * S, L.quayD - 3.6 * S, 0.08 * S, 1, 2.4),
        matConcreteDark
    ));
    basinFloor.position.set(0, L.basinFloorY - 0.22 * S, 0.2 * S);
    quayGroup.add(basinFloor);

    const quayWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.quayW, L.quayH - L.baseH + 0.04 * S, L.quayD, 0.14 * S, 2, 2.45));
    const leftQuay = markNamedPart(makeMesh('drydock_quay_left', quayWallGeo, matConcrete));
    leftQuay.position.set(L.quayCenterX, L.baseH + (L.quayH - L.baseH) * 0.5 - 0.02 * S, 0);
    const rightQuay = markNamedPart(makeMesh('drydock_quay_right', quayWallGeo, matConcrete));
    rightQuay.position.set(-L.quayCenterX, L.baseH + (L.quayH - L.baseH) * 0.5 - 0.02 * S, 0);
    quayGroup.add(leftQuay, rightQuay);
    quayWallGeo.dispose();

    const rearWall = markNamedPart(makeMesh(
        'drydock_rear_headwall',
        makeRoundedBox(L.basinClearW - 0.06 * S, L.quayH - L.baseH - 0.04 * S, 3.2 * S, 0.12 * S, 2, 2.4),
        matConcrete
    ));
    rearWall.position.set(0, L.baseH + (L.quayH - L.baseH - 0.04 * S) * 0.5 - 0.02 * S, -L.quayD * 0.5 + 1.68 * S);
    quayGroup.add(rearWall);

    const floodgate = markNamedPart(makeMesh(
        'drydock_caisson_floodgate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.basinClearW - 0.08 * S, L.quayH - L.basinFloorY - 0.14 * S, 1.55 * S, 0.10 * S, 2, 2.4)),
        matDarkIron
    ));
    floodgate.position.set(0, L.basinFloorY + (L.quayH - L.basinFloorY - 0.14 * S) * 0.5 - 0.02 * S, L.quayD * 0.5 - 1.15 * S);
    quayGroup.add(floodgate);

    const gateRibGeo = makeRoundedBox(0.32 * S, L.quayH - L.basinFloorY - 0.34 * S, 1.72 * S, 0.05 * S, 1, 2.4);
    for (const gx of [-4.2, -1.4, 1.4, 4.2]) {
        const rib = makeMesh(`caisson_rib_${gx > 0 ? 'p' : 'n'}_${Math.abs(Math.round(gx * 10))}`, gateRibGeo, matHazard);
        rib.position.set(gx * S, floodgate.position.y, floodgate.position.z);
        quayGroup.add(rib);
    }
    gateRibGeo.dispose();

    // Quay Crane Rails, Safety Curbs & Mooring Bollards
    const railGeo = makeRoundedBox(0.46 * S, 0.24 * S, L.quayD - 1.2 * S, 0.04 * S, 1, 2.4);
    const curbGeo = makeRoundedBox(0.36 * S, 0.22 * S, L.quayD - 1.0 * S, 0.04 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const railOuter = makeMesh(`crane_rail_outer_${tag}`, railGeo, matMetal);
        railOuter.position.set(sx * (L.quayCenterX + 1.45 * S), L.quayH + 0.10 * S, 0);
        const railInner = makeMesh(`crane_rail_inner_${tag}`, railGeo, matMetal);
        railInner.position.set(sx * (L.quayCenterX - 1.95 * S), L.quayH + 0.10 * S, 0);
        const curb = makeMesh(`quay_hazard_curb_${tag}`, curbGeo, matHazard);
        curb.position.set(sx * (L.quayCenterX - L.quayW * 0.5 + 0.24 * S), L.quayH + 0.09 * S, 0);
        quayGroup.add(railOuter, railInner, curb);
    }
    railGeo.dispose();
    curbGeo.dispose();

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.14 * S], [0.22 * S, 0.18 * S],
        [0.20 * S, 0.58 * S], [0.30 * S, 0.66 * S], [0.28 * S, 0.78 * S], [0, 0.78 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const hostQuay = sx > 0 ? leftQuay : rightQuay;
        const tag = sx > 0 ? 'l' : 'r';
        for (const [bi, zRatio] of [[-0.82], [-0.08], [0.74]].entries()) {
            const bol = makeMesh(`quay_bollard_${tag}_${bi + 1}`, bollardGeo, matDarkIron);
            placeOnPlinth(bol, hostQuay, { xRatio: sx > 0 ? -0.78 : 0.78, zRatio, margin: 0.28 * S, embed: 0.03 * S });
            quayGroup.add(bol);
        }
    }
    bollardGeo.dispose();

    // --- 2. Monumental Goliath Gantry Crane (24-30m Hero Skyline) ---
    const gantryGroup = markNamedPart(new THREE.Group());
    gantryGroup.name = 'goliath_gantry_crane';
    animGroup.add(gantryGroup);

    const bogieGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.75 * S, 1.15 * S, 6.2 * S, 0.14 * S, 2, 2.45));
    const tieGeo = makeRoundedBox(0.95 * S, 0.90 * S, 4.1 * S, 0.08 * S, 1, 2.4);
    const legTopY = L.gantryTopY - L.girderH * 0.45;
    const legBotY = L.quayH + 1.12 * S;
    const legSpanZ = 2.65 * S;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.gantryLegX;
        const bogie = markNamedPart(makeMesh(`gantry_bogie_${tag}`, bogieGeo, matDarkIron));
        bogie.position.set(lx, L.quayH + 0.62 * S, L.gantryZ);
        gantryGroup.add(bogie);

        const pBotF = [lx, legBotY, L.gantryZ + legSpanZ];
        const pBotB = [lx, legBotY, L.gantryZ - legSpanZ];
        const pTopF = [lx - sx * 0.45 * S, legTopY, L.gantryZ + 0.95 * S];
        const pTopB = [lx - sx * 0.45 * S, legTopY, L.gantryZ - 0.95 * S];

        makeStrutBetween(`gantry_leg_front_${tag}`, pBotF, pTopF, [0.58 * S, 0.46 * S], matGantry, { embed: 0.25 * S, radialSeg: 8, parent: gantryGroup });
        makeStrutBetween(`gantry_leg_rear_${tag}`, pBotB, pTopB, [0.58 * S, 0.46 * S], matGantry, { embed: 0.25 * S, radialSeg: 8, parent: gantryGroup });

        const midY = (legBotY + legTopY) * 0.50;
        const midX = lx - sx * 0.22 * S;
        const tie = makeMesh(`gantry_leg_tie_${tag}`, tieGeo, matGantry);
        tie.position.set(midX, midY, L.gantryZ);
        gantryGroup.add(tie);

        // Diagonal X-bracing between front & rear legs
        makeStrutBetween(`gantry_brace_lo_a_${tag}`, [lx, legBotY + 0.8 * S, L.gantryZ + legSpanZ * 0.88], [midX, midY, L.gantryZ - 1.65 * S], [0.18 * S, 0.18 * S], matMetal, { embed: 0.18 * S, radialSeg: 6, parent: gantryGroup });
        makeStrutBetween(`gantry_brace_lo_b_${tag}`, [lx, legBotY + 0.8 * S, L.gantryZ - legSpanZ * 0.88], [midX, midY, L.gantryZ + 1.65 * S], [0.18 * S, 0.18 * S], matMetal, { embed: 0.18 * S, radialSeg: 6, parent: gantryGroup });
        makeStrutBetween(`gantry_brace_hi_a_${tag}`, [midX, midY, L.gantryZ + 1.65 * S], [lx - sx * 0.42 * S, legTopY - 0.8 * S, L.gantryZ - 0.98 * S], [0.16 * S, 0.16 * S], matMetal, { embed: 0.18 * S, radialSeg: 6, parent: gantryGroup });
        makeStrutBetween(`gantry_brace_hi_b_${tag}`, [midX, midY, L.gantryZ - 1.65 * S], [lx - sx * 0.42 * S, legTopY - 0.8 * S, L.gantryZ + 0.98 * S], [0.16 * S, 0.16 * S], matMetal, { embed: 0.18 * S, radialSeg: 6, parent: gantryGroup });
    }
    bogieGeo.dispose();
    tieGeo.dispose();

    const mainGirder = markNamedPart(makeMesh(
        'gantry_main_box_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(L.girderSpanW, L.girderH, L.girderD, 0.14 * S, 2, 2.45)),
        matGantry
    ));
    mainGirder.position.set(0, L.gantryTopY, L.gantryZ);
    gantryGroup.add(mainGirder);

    const endCapGeo = makeRoundedBox(0.55 * S, L.girderH + 0.24 * S, L.girderD + 0.24 * S, 0.08 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`gantry_girder_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matHazard);
        cap.position.set(sx * (L.girderSpanW * 0.5 - 0.18 * S), L.gantryTopY, L.gantryZ);
        gantryGroup.add(cap);
    }
    endCapGeo.dispose();

    // 512px Shipyard Nameplate Decal on Main Girder (+Z Hero Facade)
    const matGirderSign = makeCanvasDecal('mat_sy_girder_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 16; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 42, 0);
            ctx2d.lineTo(i * 42 + 20, 0);
            ctx2d.lineTo(i * 42 + 6, 18);
            ctx2d.lineTo(i * 42 - 14, 18);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i * 42, h - 18);
            ctx2d.lineTo(i * 42 + 20, h - 18);
            ctx2d.lineTo(i * 42 + 6, h);
            ctx2d.lineTo(i * 42 - 14, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NAVAL SHIPYARD · DOCK 04', w * 0.5, h * 0.52, w - 36);
    }, { width: 512, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('gantry_shipyard_sign', mainGirder, matGirderSign, [11.6 * S, 1.55 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.028 * S, parent: gantryGroup
    });

    // Top Machinery House, Catwalk & Aviation Obstruction Beacons
    const machHouse = markNamedPart(makeMesh(
        'gantry_machinery_house',
        bakeConvexEdgeHighlight(makeRoundedBox(5.6 * S, L.machHouseH, 2.35 * S, 0.12 * S, 2, 2.4)),
        matMetal
    ));
    machHouse.position.set(1.4 * S, L.gantryTopY + L.girderH * 0.5 + L.machHouseH * 0.5 - 0.04 * S, L.gantryZ);
    gantryGroup.add(machHouse);

    const catwalk = makeMesh(
        'gantry_top_catwalk',
        makeRoundedBox(L.girderSpanW - 1.4 * S, 0.18 * S, 1.15 * S, 0.04 * S, 1, 2.4),
        matDarkIron
    );
    catwalk.position.set(0, L.gantryTopY + L.girderH * 0.5 + 0.08 * S, L.gantryZ - 0.55 * S);
    gantryGroup.add(catwalk);

    const mastGeo = new THREE.CylinderGeometry(0.09 * S, 0.12 * S, 1.45 * S, 8);
    const beaconGeo = new THREE.SphereGeometry(0.28 * S, 10, 8);
    for (const [bi, bx, by] of [
        [1, 3.6 * S, L.gantryTopY + L.girderH * 0.5 + L.machHouseH],
        [2, -L.girderSpanW * 0.44, L.gantryTopY + L.girderH * 0.5]
    ]) {
        const mast = makeMesh(`gantry_beacon_mast_${bi}`, mastGeo, matDarkIron);
        mast.position.set(bx, by + 0.68 * S, L.gantryZ);
        const beacon = makeMesh(`gantry_aviation_beacon_${bi}`, beaconGeo, matBeaconRed, false);
        beacon.position.set(bx, by + 1.46 * S, L.gantryZ);
        gantryGroup.add(mast, beacon);
    }
    mastGeo.dispose();
    beaconGeo.dispose();

    // Overhead Hoist Trolley, Cables & Suspended Spreader Hook
    const trolleyX = -1.2 * S;
    const trolley = markNamedPart(makeMesh(
        'gantry_hoist_trolley',
        makeRoundedBox(3.4 * S, 0.92 * S, 2.95 * S, 0.10 * S, 2, 2.4),
        matHazard
    ));
    trolley.position.set(trolleyX, L.gantryTopY - L.girderH * 0.5 - 0.36 * S, L.gantryZ);
    gantryGroup.add(trolley);

    const hookY = L.gantryTopY - 7.8 * S;
    makeStrutBetween('hoist_cable_l', [trolleyX + 1.05 * S, trolley.position.y - 0.35 * S, L.gantryZ], [trolleyX + 1.05 * S, hookY + 0.42 * S, L.gantryZ], [0.07 * S, 0.07 * S], matDarkIron, { embed: 0.12 * S, radialSeg: 6, parent: gantryGroup });
    makeStrutBetween('hoist_cable_r', [trolleyX - 1.05 * S, trolley.position.y - 0.35 * S, L.gantryZ], [trolleyX - 1.05 * S, hookY + 0.42 * S, L.gantryZ], [0.07 * S, 0.07 * S], matDarkIron, { embed: 0.12 * S, radialSeg: 6, parent: gantryGroup });

    const spreader = markNamedPart(makeMesh(
        'gantry_spreader_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(3.2 * S, 0.62 * S, 0.95 * S, 0.08 * S, 1, 2.4)),
        matHazard
    ));
    spreader.position.set(trolleyX, hookY, L.gantryZ);
    gantryGroup.add(spreader);

    const hookBlock = makeMesh(
        'gantry_hook_block',
        makeRoundedBox(0.75 * S, 0.85 * S, 0.55 * S, 0.08 * S, 1, 2.4),
        matDarkIron
    );
    hookBlock.position.set(trolleyX, hookY - 0.62 * S, L.gantryZ);
    gantryGroup.add(hookBlock);

    // --- 3. Left Quay Asymmetric Harbor Control Tower ---
    const towerGroup = markNamedPart(new THREE.Group());
    towerGroup.name = 'harbor_control_tower';
    animGroup.add(towerGroup);

    const towerBaseY = L.quayH;
    const towerBase = markNamedPart(makeMesh(
        'control_tower_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, 4.2 * S, L.towerD, 0.14 * S, 2, 2.45)),
        matConcrete
    ));
    towerBase.position.set(L.towerX, towerBaseY + 2.08 * S, L.towerZ);
    towerGroup.add(towerBase);

    const towerEntry = markNamedPart(makeMesh(
        'control_tower_vestibule',
        makeRecessedPanel(1.95 * S, 2.35 * S, 0.55 * S, 0.24 * S, 0.36 * S, 0.05 * S),
        matDarkIron
    ));
    towerEntry.position.set(L.towerX, towerBaseY + 1.22 * S, L.towerZ + L.towerD * 0.5 + 0.08 * S);
    towerGroup.add(towerEntry);

    const towerShaft = markNamedPart(makeMesh(
        'control_tower_shaft',
        makeRoundedBox(L.towerW * 0.78, 5.4 * S, L.towerD * 0.78, 0.12 * S, 2, 2.45, 0.92),
        matConcreteDark
    ));
    towerShaft.position.set(L.towerX, towerBaseY + 4.18 * S + 2.68 * S, L.towerZ);
    towerGroup.add(towerShaft);

    const deckY = towerBaseY + 9.55 * S;
    const obsBase = markNamedPart(makeMesh(
        'control_tower_obs_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 1.12, 1.15 * S, L.towerD * 1.12, 0.12 * S, 2, 2.4, 1.12)),
        matGantry
    ));
    obsBase.position.set(L.towerX, deckY + 0.54 * S, L.towerZ);
    towerGroup.add(obsBase);

    const obsCore = makeMesh(
        'control_tower_obs_core',
        makeRoundedBox(L.towerW * 0.76, 1.65 * S, L.towerD * 0.76, 0.08 * S, 1, 2.4),
        matGlow,
        false
    );
    obsCore.position.set(L.towerX, deckY + 1.92 * S, L.towerZ);
    const obsGlass = markNamedPart(makeMesh(
        'control_tower_obs_glass',
        makeRoundedBox(L.towerW * 1.06, 1.72 * S, L.towerD * 1.06, 0.10 * S, 2, 2.4, 1.08),
        matGlass,
        false
    ));
    obsGlass.position.set(L.towerX, deckY + 1.94 * S, L.towerZ);
    const obsRoof = markNamedPart(makeMesh(
        'control_tower_obs_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 1.24, 0.62 * S, L.towerD * 1.24, 0.10 * S, 2, 2.4)),
        matMetal
    ));
    obsRoof.position.set(L.towerX, deckY + 3.05 * S, L.towerZ);
    towerGroup.add(obsCore, obsGlass, obsRoof);

    const radarMast = makeMesh('tower_radar_mast', new THREE.CylinderGeometry(0.18 * S, 0.28 * S, 3.2 * S, 8), matDarkIron);
    radarMast.position.set(L.towerX, deckY + 4.92 * S, L.towerZ);
    const radarBar = makeMesh('tower_radar_scanner', makeRoundedBox(2.65 * S, 0.34 * S, 0.42 * S, 0.06 * S, 1, 2.4), matMetal);
    radarBar.position.set(L.towerX, deckY + 6.45 * S, L.towerZ);
    radarBar.rotation.y = 0.42;
    const towerBeacon = makeMesh('tower_roof_beacon', new THREE.SphereGeometry(0.22 * S, 8, 6), matBeaconRed, false);
    towerBeacon.position.set(L.towerX, deckY + 6.82 * S, L.towerZ);
    towerGroup.add(radarMast, radarBar, towerBeacon);

    // --- 4. Right Quay Prefab Assembly Shed & Rear Pump House (Back-3/4 Polish) ---
    const shedGroup = markNamedPart(new THREE.Group());
    shedGroup.name = 'prefab_assembly_shed';
    animGroup.add(shedGroup);

    const shedBody = markNamedPart(makeMesh(
        'assembly_shed_hall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shedW, L.shedH, L.shedD, 0.14 * S, 2, 2.45)),
        matHull
    ));
    shedBody.position.set(L.shedX, L.quayH + L.shedH * 0.5 - 0.04 * S, L.shedZ);
    shedGroup.add(shedBody);

    const shedRoof = markNamedPart(makeMesh(
        'assembly_shed_roof',
        makeRoundedBox(L.shedW + 0.42 * S, 0.68 * S, L.shedD + 0.42 * S, 0.12 * S, 2, 2.4, 0.88),
        matMetal
    ));
    shedRoof.position.set(L.shedX, L.quayH + L.shedH + 0.24 * S, L.shedZ);
    shedGroup.add(shedRoof);

    const shedBayDoor = markNamedPart(makeMesh(
        'assembly_shed_bay_door',
        makeRecessedPanel(3.2 * S, 3.6 * S, 0.52 * S, 0.26 * S, 0.34 * S, 0.05 * S),
        matDarkIron
    ));
    shedBayDoor.position.set(L.shedX, L.quayH + 1.84 * S, L.shedZ + L.shedD * 0.5 + 0.06 * S);
    shedGroup.add(shedBayDoor);

    const ventGeo = new THREE.CylinderGeometry(0.42 * S, 0.48 * S, 1.65 * S, 10);
    for (const vz of [-2.4, 2.2]) {
        const vent = makeMesh(`assembly_shed_vent_${vz > 0 ? 'f' : 'b'}`, ventGeo, matDarkIron);
        vent.position.set(L.shedX - 0.85 * S, L.quayH + L.shedH + 1.25 * S, L.shedZ + vz * S);
        shedGroup.add(vent);
    }
    ventGeo.dispose();

    // Rear Pump House & Transformers on Rear Headwall
    const pumpHouse = markNamedPart(makeMesh(
        'drydock_pump_house',
        bakeConvexEdgeHighlight(makeRoundedBox(5.4 * S, 2.85 * S, 2.45 * S, 0.10 * S, 2, 2.4)),
        matConcreteDark
    ));
    pumpHouse.position.set(0, L.quayH + 1.38 * S, -L.quayD * 0.5 + 1.65 * S);
    shedGroup.add(pumpHouse);

    const txGeo = makeRoundedBox(1.45 * S, 1.75 * S, 1.35 * S, 0.08 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const tx = makeMesh(`drydock_transformer_${sx > 0 ? 'l' : 'r'}`, txGeo, matMetal);
        tx.position.set(sx * 4.1 * S, L.quayH + 0.84 * S, -L.quayD * 0.5 + 1.65 * S);
        shedGroup.add(tx);
    }
    txGeo.dispose();

    // --- 5. Optional Naval Cruiser Hull Under Construction in Drydock ---
    if (L.hasHullInDock) {
        const hullGroup = markNamedPart(new THREE.Group());
        hullGroup.name = 'drydock_vessel_hull';
        animGroup.add(hullGroup);

        const keelBlockGeo = makeRoundedBox(2.2 * S, 0.82 * S, 0.85 * S, 0.06 * S, 1, 2.4);
        for (const kz of [-6.8, -3.4, 0, 3.4, 6.8]) {
            const kb = makeMesh(`drydock_keel_block_${kz >= 0 ? 'p' : 'n'}_${Math.abs(Math.round(kz * 10))}`, keelBlockGeo, matConcrete);
            kb.position.set(0, L.basinFloorY + 0.39 * S, kz * S);
            hullGroup.add(kb);
        }
        keelBlockGeo.dispose();

        const hullStations = [
            { t: 0.0, profile: [[0, -1.2], [1.4, -0.9], [1.95, 1.35], [0, 1.35], [-1.95, 1.35], [-1.4, -0.9]], scale: 0.92 * S },
            { t: 0.25, profile: [[0, -1.45], [2.1, -1.1], [2.65, 1.55], [0, 1.55], [-2.65, 1.55], [-2.1, -1.1]], scale: 1.0 * S },
            { t: 0.65, profile: [[0, -1.45], [2.05, -1.1], [2.6, 1.65], [0, 1.65], [-2.6, 1.65], [-2.05, -1.1]], scale: 1.0 * S },
            { t: 0.88, profile: [[0, -1.35], [1.1, -0.8], [1.55, 2.05], [0, 2.05], [-1.55, 2.05], [-1.1, -0.8]], scale: 0.95 * S },
            { t: 1.0, profile: [[0, -0.95], [0.22, -0.2], [0.30, 2.25], [0, 2.25], [-0.30, 2.25], [-0.22, -0.2]], scale: 0.72 * S }
        ];
        const hullPath = [[0, 0, -8.6 * S], [0, 0, -3.5 * S], [0, 0, 3.5 * S], [0, 0, 7.6 * S], [0, 0, 9.6 * S]];
        const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPath, hullStations, {
            tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
        }));
        const vesselHull = markNamedPart(makeMesh('naval_cruiser_hull', hullGeo, matHull));
        vesselHull.position.set(0, L.basinFloorY + 2.15 * S, 0);
        hullGroup.add(vesselHull);
        hullGeo.dispose();

        const bootStripe = makeMesh(
            'naval_cruiser_waterline',
            makeRoundedBox(4.35 * S, 1.05 * S, 15.2 * S, 0.14 * S, 1, 2.4, 0.92),
            matHullLower
        );
        bootStripe.position.set(0, L.basinFloorY + 1.38 * S, -0.6 * S);
        hullGroup.add(bootStripe);

        const bridgeLower = markNamedPart(makeMesh(
            'naval_cruiser_superstructure',
            bakeConvexEdgeHighlight(makeRoundedBox(3.4 * S, 2.35 * S, 6.2 * S, 0.12 * S, 2, 2.45, 0.88)),
            matHull
        ));
        bridgeLower.position.set(0, L.basinFloorY + 4.82 * S, -1.8 * S);
        const bridgeUpper = makeMesh(
            'naval_cruiser_bridge',
            makeRoundedBox(2.45 * S, 1.55 * S, 3.1 * S, 0.10 * S, 1, 2.4, 0.90),
            matMetal
        );
        bridgeUpper.position.set(0, L.basinFloorY + 6.68 * S, -1.1 * S);
        const bridgeWin = makeMesh(
            'naval_cruiser_bridge_glass',
            makeRoundedBox(2.54 * S, 0.52 * S, 2.1 * S, 0.04 * S, 1, 2.4),
            matGlass,
            false
        );
        bridgeWin.position.set(0, L.basinFloorY + 6.82 * S, -0.52 * S);
        const cruiserMast = makeMesh(
            'naval_cruiser_mast',
            new THREE.CylinderGeometry(0.14 * S, 0.24 * S, 3.8 * S, 8),
            matDarkIron
        );
        cruiserMast.position.set(0, L.basinFloorY + 9.25 * S, -1.6 * S);
        hullGroup.add(bridgeLower, bridgeUpper, bridgeWin, cruiserMast);

        // Drydock Hull Scaffolding Access Bridges
        const scaffGeo = makeRoundedBox(2.15 * S, 0.22 * S, 1.35 * S, 0.04 * S, 1, 2.4);
        for (const sx of [-1, 1]) {
            const gangway = makeMesh(`drydock_gangway_${sx > 0 ? 'l' : 'r'}`, scaffGeo, matHazard);
            gangway.position.set(sx * 4.85 * S, L.quayH + 0.16 * S, 2.4 * S);
            hullGroup.add(gangway);
        }
        scaffGeo.dispose();
    }

    // --- 6. Optional Quay Floodlight Masts (Night Illumination) ---
    if (L.hasFloodlights) {
        const poleGeo = new THREE.CylinderGeometry(0.14 * S, 0.22 * S, 7.6 * S, 8);
        const headGeo = makeRoundedBox(1.35 * S, 0.62 * S, 0.55 * S, 0.06 * S, 1, 2.4);
        const lensGeo = makeRoundedBox(1.15 * S, 0.42 * S, 0.14 * S, 0.03 * S, 1, 2.4);
        const floodSpecs = [
            [1, leftQuay, -0.68, 0.86, -0.65],
            [2, rightQuay, 0.68, 0.86, 0.65],
            [3, leftQuay, -0.68, -0.84, -2.45],
            [4, rightQuay, 0.68, -0.84, 2.45]
        ];
        for (const [fi, hostQuay, xr, zr, yaw] of floodSpecs) {
            const pole = makeMesh(`shipyard_flood_mast_${fi}`, poleGeo, matDarkIron);
            placeOnPlinth(pole, hostQuay, { xRatio: xr, zRatio: zr, margin: 0.35 * S, embed: 0.08 * S });
            animGroup.add(pole);
            const head = makeMesh(`shipyard_flood_head_${fi}`, headGeo, matDarkIron);
            head.position.set(pole.position.x, pole.position.y + 3.85 * S, pole.position.z);
            head.rotation.y = yaw;
            const lens = makeMesh(`shipyard_flood_lens_${fi}`, lensGeo, matGlow, false);
            lens.position.set(head.position.x, head.position.y, head.position.z);
            lens.rotation.y = yaw;
            lens.translateZ(0.28 * S);
            animGroup.add(head, lens);
        }
        poleGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    // --- 7. Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.quayH, L.quayD * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [1.4 * S, L.gantryTopY + L.girderH * 0.5 + L.machHouseH + 0.35 * S, L.gantryZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('wall_mount', animGroup, [L.towerX, L.quayH + 2.8 * S, L.towerZ + L.towerD * 0.5 + 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(quayGroup, { name: 'col_shipyard_quay', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(gantryGroup, { name: 'col_shipyard_gantry', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerGroup, { name: 'col_shipyard_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shedGroup, { name: 'col_shipyard_shed', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}