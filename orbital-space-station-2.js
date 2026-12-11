// Asset: orbital_space_station | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Monumental 16D orbital space station landmark with habitat centrifuge ring, docking arm, comms dish & solar arrays.

export const meta = {
    id: 'orbital_space_station',
    name: 'Orbital Space Station',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'docking_hub'],
    sceneTags: ['space', 'station', 'orbital', 'scifi', 'landmark', 'tower', 'docking'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ceramic_white', options: ['ceramic_white', 'titanium_navy', 'amber_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.05 },
        hasSolarArrays: { type: 'boolean', group: 'structure', default: true },
        hasDockingPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Ceramic Hub',
            values: { colorway: 'ceramic_white', accentColor: '', spireRatio: 1.0, hasSolarArrays: true, hasDockingPods: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Outpost',
            values: { colorway: 'amber_outpost', accentColor: '', spireRatio: 0.9, hasSolarArrays: false, hasDockingPods: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Deep-Space Citadel',
            values: { colorway: 'ceramic_white', accentColor: '#FF9E2C', spireRatio: 1.15, hasSolarArrays: true, hasDockingPods: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Orbital Beacon',
            values: { colorway: 'titanium_navy', accentColor: '#00E5FF', spireRatio: 1.05, hasSolarArrays: true, hasDockingPods: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Solar Science Array',
            values: { colorway: 'titanium_navy', accentColor: '#FF3B6B', spireRatio: 0.95, hasSolarArrays: true, hasDockingPods: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_shuttle_craft', 'lunar_rover_mk4', 'deep_space_comm_relay', 'modular_airlock_corridor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ceramic_white', 'titanium_navy', 'amber_outpost'], 'ceramic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.16, 1.0);
    const hasSolarArrays = options.hasSolarArrays !== undefined ? Boolean(options.hasSolarArrays) : true;
    const hasDockingPods = options.hasDockingPods !== undefined ? Boolean(options.hasDockingPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasSolarArrays, hasDockingPods, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ceramic_white: { hull: '#EAEFF5', frame: '#3A414A', metal: '#B8C4D0', pad: '#525964', solar: '#1E3A5F', glass: '#8FD3F4', glow: '#00E5FF' },
        titanium_navy: { hull: '#4A5B73', frame: '#242B35', metal: '#C4CDD8', pad: '#363E4D', solar: '#172E4D', glass: '#7CC6FE', glow: '#00E5FF' },
        amber_outpost: { hull: '#DFD6C5', frame: '#453C35', metal: '#D4A24C', pad: '#5A534C', solar: '#22384F', glass: '#9AD4E8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ceramic_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 10.2 * S,
        plinthH: 1.35 * S,
        tier2W: 7.4 * S,
        tier2H: 2.35 * S,
        rSpineLow: 2.45 * S,
        rSpineMid: 1.95 * S,
        rSpineTop: 1.55 * S,
        spineH: 15.8 * S * spireRatio,
        ringY: 13.8 * S * spireRatio,
        rRing: 7.8 * S,
        ringTubeW: 1.75 * S,
        ringTubeH: 1.55 * S,
        deckH: 2.6 * S,
        rDeck: 3.4 * S,
        domeH: 1.85 * S,
        spireH: 5.4 * S * spireRatio,
        solarSpan: 6.4 * S
    });

    const matHull = makeMat('mat_st_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.46, metalness: 0.08, microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_st_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.72, metalness: 0.12, microTexture: true, microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_st_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matPad = makeMat('mat_st_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.88, metalness: 0.04
    });
    const matSolar = makeMat('mat_st_solar', 'secondary_trim', {
        color: pal.solar, roughness: 0.20, metalness: 0.46, hdrMetalness: 0.78, microTexture: true, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_st_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_st_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ceramic_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_st_hull) matByName.mat_st_hull.color.set(p.hull);
        if (matByName.mat_st_frame) matByName.mat_st_frame.color.set(p.frame);
        if (matByName.mat_st_metal) matByName.mat_st_metal.color.set(p.metal);
        if (matByName.mat_st_pad) matByName.mat_st_pad.color.set(p.pad);
        if (matByName.mat_st_solar) matByName.mat_st_solar.color.set(p.solar);
        if (matByName.mat_st_glow) {
            matByName.mat_st_glow.color.set(g);
            setDayEmissive(matByName.mat_st_glow, g, 0.35);
            setNightEmissive(matByName.mat_st_glow, g, 1.75);
        }
    });

    const baseGroup = makeGroup('station_base_group');
    const spineGroup = makeGroup('station_spine_group');
    const ringGroup = makeGroup('station_ring_group');
    animGroup.add(baseGroup, spineGroup, ringGroup);

    // 1. Grounded Orbital Tether Plinth & Recessed Airlock Entry (+Z)
    const stepGeo = makeRoundedBox(L.plinthW + 1.3 * S, 0.42 * S, L.plinthW + 1.3 * S, 0.10 * S, 2, 2.5);
    const baseStep = makeMesh('station_plinth_step', stepGeo, matPad);
    baseStep.position.set(0, 0.21 * S, 0);
    baseGroup.add(baseStep);
    stepGeo.dispose();

    const plinth = markNamedPart(makeMesh('station_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, 2.5), matFrame));
    plinth.position.set(0, L.plinthH * 0.5 + 0.36 * S, 0);
    baseGroup.add(plinth);
    const plinthTopY = 0.36 * S + L.plinthH;

    const tier2 = markNamedPart(makeMesh('station_plinth_tier2', makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.14 * S, 2, 2.5, 0.90), matHull));
    tier2.position.set(0, plinthTopY + L.tier2H * 0.5 - 0.03 * S, 0);
    baseGroup.add(tier2);
    const tier2TopY = plinthTopY + L.tier2H - 0.03 * S;

    const tier2Cornice = makeMesh('station_tier2_cornice', makeRoundedBox(L.tier2W + 0.38 * S, 0.32 * S, L.tier2W + 0.38 * S, 0.08 * S, 1, 2.5), matMetal);
    tier2Cornice.position.set(0, tier2TopY - 0.10 * S, 0);
    baseGroup.add(tier2Cornice);

    const entryPortal = markNamedPart(makeMesh('station_entry_portal', makeRecessedPanel(2.6 * S, 1.95 * S, 0.72 * S, 0.30 * S, 0.44 * S, 0.05 * S), matFrame));
    entryPortal.position.set(0, plinthTopY + 0.96 * S, L.tier2W * 0.5 + 0.08 * S);
    baseGroup.add(entryPortal);

    const entryHood = makeMesh('station_entry_hood', makeRoundedBox(2.9 * S, 0.28 * S, 0.92 * S, 0.06 * S, 1, 2.5), matMetal);
    entryHood.position.set(0, plinthTopY + 2.02 * S, L.tier2W * 0.5 + 0.14 * S);
    baseGroup.add(entryHood);

    const matPlaque = makeCanvasDecal('mat_st_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C232D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(42, 38, 18, h - 76);
        ctx2d.fillStyle = '#EAEFF5';
        ctx2d.font = 'bold 56px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORBITAL-01', 82, h * 0.44, w - 120);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('SECTOR ALPHA · DOCKING HUB', 82, h * 0.74, w - 120);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('station_plaque_sign', tier2, matPlaque, [2.8 * S, 0.78 * S], { face: '+z', offsetUV: [0, 0.68 * S], surfaceOffset: 0.020 * S, parent: baseGroup });

    const buttressGeo = makeRoundedBox(0.86 * S, L.tier2H * 0.92, 0.86 * S, 0.09 * S, 1, 2.5, 0.78);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`station_corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matFrame);
            b.position.set(sx * (L.tier2W * 0.45), plinthTopY + L.tier2H * 0.44, sz * (L.tier2W * 0.45));
            baseGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // 2. Central Pressure Spine & Helical Conduit
    const spineBaseY = tier2TopY - 0.06 * S;
    const reactorGeo = makeLatheProfile([
        [0, 0], [L.rSpineLow * 1.18, 0], [L.rSpineLow * 1.22, 0.65 * S], [L.rSpineLow * 1.04, 1.85 * S], [0, 1.85 * S]
    ], 16);
    const reactorCollar = markNamedPart(makeMesh('station_lower_reactor_core', reactorGeo, matFrame));
    reactorCollar.position.set(0, spineBaseY, 0);
    spineGroup.add(reactorCollar);
    reactorGeo.dispose();

    const spineLowGeo = makeLatheProfile([
        [0, 0], [L.rSpineLow, 0], [L.rSpineLow * 0.96, L.spineH * 0.34], [L.rSpineMid * 1.04, L.spineH * 0.38], [0, L.spineH * 0.38]
    ], 16);
    const spineLow = markNamedPart(makeMesh('station_spine_lower', spineLowGeo, matHull));
    spineLow.position.set(0, spineBaseY + 1.72 * S, 0);
    spineGroup.add(spineLow);
    spineLowGeo.dispose();

    const spineMidY = spineBaseY + 1.72 * S + L.spineH * 0.36;
    const spineMidGeo = makeLatheProfile([
        [0, 0], [L.rSpineMid, 0], [L.rSpineMid, L.spineH * 0.36], [L.rSpineTop * 1.05, L.spineH * 0.40], [0, L.spineH * 0.40]
    ], 16);
    const spineMid = markNamedPart(makeMesh('station_spine_mid', spineMidGeo, matHull));
    spineMid.position.set(0, spineMidY, 0);
    spineGroup.add(spineMid);
    spineMidGeo.dispose();

    const spineTopY = spineMidY + L.spineH * 0.38;
    const spineUpGeo = makeLatheProfile([
        [0, 0], [L.rSpineTop, 0], [L.rSpineTop * 1.06, L.spineH * 0.24], [L.rSpineTop * 1.32, L.spineH * 0.30], [0, L.spineH * 0.30]
    ], 16);
    const spineUp = markNamedPart(makeMesh('station_spine_upper', spineUpGeo, matFrame));
    spineUp.position.set(0, spineTopY, 0);
    spineGroup.add(spineUp);
    spineUpGeo.dispose();

    const deckBaseY = spineTopY + L.spineH * 0.28;
    const collarGeo = makeLatheProfile([
        [0, 0], [1.0, 0], [1.05, 0.22 * S], [1.05, 0.44 * S], [1.0, 0.62 * S], [0, 0.62 * S]
    ], 16);
    for (let ci = 0; ci < 4; ci++) {
        const frac = 0.16 + ci * 0.22;
        const rCol = (L.rSpineLow * (1 - frac) + L.rSpineTop * frac) + 0.32 * S;
        const col = makeMesh(`station_spine_collar_${ci + 1}`, collarGeo, matMetal);
        col.scale.set(rCol, 1, rCol);
        col.position.set(0, spineBaseY + 1.5 * S + L.spineH * frac, 0);
        spineGroup.add(col);
    }
    collarGeo.dispose();

    const conduitGeo = wrapRibbonOnSurface(
        (y, t) => (L.rSpineLow * (1 - t) + L.rSpineTop * t) + 0.14 * S,
        spineBaseY + 2.0 * S,
        deckBaseY - 0.8 * S,
        { turns: 1.75, samples: 30, thickness: 0.14 * S, width: 0.30 * S, embed: 0.02 * S }
    );
    spineGroup.add(markNamedPart(makeMesh('station_helical_conduit', conduitGeo, matMetal)));
    conduitGeo.dispose();

    const ribGeo = makeRoundedBox(0.32 * S, L.spineH * 0.84, 0.34 * S, 0.06 * S, 1, 2.5);
    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri * Math.PI * 0.5) + Math.PI * 0.25;
        const rRib = L.rSpineMid + 0.18 * S;
        const rib = makeMesh(`station_spine_rib_${ri + 1}`, ribGeo, matFrame);
        rib.position.set(Math.cos(ang) * rRib, spineBaseY + 1.8 * S + L.spineH * 0.44, Math.sin(ang) * rRib);
        rib.rotation.y = -ang;
        spineGroup.add(rib);
    }
    ribGeo.dispose();

    // 3. Signature Habitat Centrifuge Ring (12 Chamfered Modules + 4 Radial Spokes + Braces)
    const hubCollarGeo = makeLatheProfile([
        [0, 0], [L.rSpineMid * 1.48, 0], [L.rSpineMid * 1.56, 0.55 * S], [L.rSpineMid * 1.56, 1.55 * S], [L.rSpineMid * 1.48, 2.1 * S], [0, 2.1 * S]
    ], 16);
    const ringHub = markNamedPart(makeMesh('station_ring_hub_collar', hubCollarGeo, matMetal));
    ringHub.position.set(0, L.ringY - 1.05 * S, 0);
    ringGroup.add(ringHub);
    hubCollarGeo.dispose();

    const segCount = 12;
    const segLen = (2 * Math.PI * L.rRing / segCount) * 1.06;
    const segGeo = bakeConvexEdgeHighlight(makeRoundedBox(segLen, L.ringTubeH, L.ringTubeW, 0.18 * S, 2, 2.45));
    const bulkGeo = makeRoundedBox(0.58 * S, L.ringTubeH + 0.28 * S, L.ringTubeW + 0.28 * S, 0.08 * S, 1, 2.5);
    const stripGeo = makeRoundedBox(segLen * 0.58, 0.26 * S, 0.14 * S, 0.04 * S, 1, 2.5);

    for (let si = 0; si < segCount; si++) {
        const ang = (si / segCount) * Math.PI * 2;
        const mx = Math.cos(ang) * L.rRing;
        const mz = Math.sin(ang) * L.rRing;
        const mod = makeMesh(`station_ring_module_${si + 1}`, segGeo, si % 3 === 0 ? matFrame : matHull);
        mod.position.set(mx, L.ringY, mz);
        mod.rotation.y = -ang + Math.PI * 0.5;
        ringGroup.add(mod);

        if (si % 3 === 0) {
            const bulk = makeMesh(`station_ring_bulkhead_${si + 1}`, bulkGeo, matMetal);
            bulk.position.set(mx, L.ringY, mz);
            bulk.rotation.y = -ang + Math.PI * 0.5;
            ringGroup.add(bulk);
        } else if (si % 3 === 1) {
            const rOut = L.rRing + L.ringTubeW * 0.5 + 0.03 * S;
            const strip = makeMesh(`station_ring_viewport_${si + 1}`, stripGeo, matGlow, false);
            strip.position.set(Math.cos(ang) * rOut, L.ringY, Math.sin(ang) * rOut);
            strip.rotation.y = -ang + Math.PI * 0.5;
            ringGroup.add(strip);
        }
    }
    segGeo.dispose(); bulkGeo.dispose(); stripGeo.dispose();

    for (let sp = 0; sp < 4; sp++) {
        const ang = sp * Math.PI * 0.5;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        makeStrutBetween(
            `station_ring_spoke_${sp + 1}`,
            [cx * (L.rSpineMid * 1.15), L.ringY, cz * (L.rSpineMid * 1.15)],
            [cx * (L.rRing - L.ringTubeW * 0.35), L.ringY, cz * (L.rRing - L.ringTubeW * 0.35)],
            [0.52 * S, 0.44 * S], matFrame, { embed: 0.25 * S, radialSeg: 10, parent: ringGroup }
        );
        makeStrutBetween(
            `station_ring_brace_${sp + 1}`,
            [cx * (L.rSpineMid * 1.02), L.ringY - 3.6 * S, cz * (L.rSpineMid * 1.02)],
            [cx * (L.rRing - L.ringTubeW * 0.30), L.ringY - L.ringTubeH * 0.32, cz * (L.rRing - L.ringTubeW * 0.30)],
            [0.26 * S, 0.22 * S], matMetal, { embed: 0.20 * S, radialSeg: 8, parent: ringGroup }
        );
    }

    // 4. Hero Asymmetry A (+X): Deep-Space Parabolic Comms Dish & Telemetry Boom
    const dishY = L.ringY + 3.4 * S;
    const dishX = L.rSpineTop + 3.2 * S;
    makeStrutBetween('station_comms_boom', [L.rSpineTop * 0.85, dishY, 0], [dishX, dishY + 0.45 * S, 0], [0.24 * S, 0.20 * S], matMetal, { embed: 0.18 * S, radialSeg: 8, parent: spineGroup });
    makeStrutBetween('station_comms_brace', [L.rSpineTop * 0.85, dishY - 1.55 * S, 0], [dishX - 0.55 * S, dishY + 0.30 * S, 0], [0.16 * S, 0.14 * S], matFrame, { embed: 0.16 * S, radialSeg: 8, parent: spineGroup });

    const dishMount = markNamedPart(makeMesh('station_comms_dish_mount', makeRoundedBox(0.75 * S, 0.75 * S, 0.75 * S, 0.10 * S, 1, 2.5), matFrame));
    dishMount.position.set(dishX, dishY + 0.45 * S, 0);
    spineGroup.add(dishMount);

    const dishGeo = makeLatheProfile([
        [0, 0], [0.42 * S, 0.05 * S], [1.25 * S, 0.28 * S], [1.95 * S, 0.78 * S], [1.85 * S, 0.86 * S], [0.95 * S, 0.34 * S], [0, 0.18 * S]
    ], 16);
    const dish = markNamedPart(makeMesh('station_comms_dish', dishGeo, matHull));
    dish.position.set(dishX + 0.25 * S, dishY + 0.55 * S, 0.15 * S);
    dish.rotation.set(0.35, 0, -Math.PI * 0.36);
    spineGroup.add(dish);
    dishGeo.dispose();

    const feedPos = [dishX + 1.35 * S, dishY + 1.05 * S, 0.45 * S];
    makeStrutBetween('station_comms_feed', [dishX + 0.28 * S, dishY + 0.58 * S, 0.18 * S], feedPos, [0.10 * S, 0.06 * S], matMetal, { embed: 0.12 * S, radialSeg: 8, parent: spineGroup });
    const dishTip = makeMesh('station_comms_tip', new THREE.SphereGeometry(0.16 * S, 8, 6), matGlow, false);
    dishTip.position.set(feedPos[0], feedPos[1], feedPos[2]);
    spineGroup.add(dishTip);

    // 5. Hero Asymmetry B (-X): Shuttle Docking Arm & Cargo Airlock Pod
    const armY = L.ringY - 3.8 * S;
    const armX = -(L.rSpineLow + 3.4 * S);
    makeStrutBetween('station_dock_arm_beam', [-L.rSpineLow * 0.85, armY, 0], [armX + 0.65 * S, armY, 0], [0.44 * S, 0.38 * S], matFrame, { embed: 0.24 * S, radialSeg: 10, parent: spineGroup });
    makeStrutBetween('station_dock_arm_brace', [-L.rSpineLow * 0.85, armY - 1.8 * S, 0], [armX + 1.2 * S, armY - 0.18 * S, 0], [0.22 * S, 0.18 * S], matMetal, { embed: 0.18 * S, radialSeg: 8, parent: spineGroup });

    const dockPod = markNamedPart(makeMesh('station_dock_pod', makeRoundedBox(1.85 * S, 1.95 * S, 2.25 * S, 0.20 * S, 2, 2.5), matHull));
    dockPod.position.set(armX, armY, 0);
    spineGroup.add(dockPod);

    const dockCollarGeo = makeLatheProfile([
        [0, 0], [0.76 * S, 0], [0.82 * S, 0.25 * S], [0.78 * S, 0.52 * S], [0, 0.52 * S]
    ], 14);
    const dockCollar = makeMesh('station_dock_collar', dockCollarGeo, matMetal);
    dockCollar.position.set(armX - 0.85 * S, armY, 0);
    dockCollar.rotation.z = Math.PI * 0.5;
    spineGroup.add(dockCollar);
    dockCollarGeo.dispose();

    const dockLight = makeMesh('station_dock_guide_light', new THREE.SphereGeometry(0.18 * S, 8, 6), matGlow, false);
    dockLight.position.set(armX, armY + 1.12 * S, 0);
    spineGroup.add(dockLight);

    // 6. Upper Command Deck, Observation Dome & Navigation Spire
    const deckGeo = makeLatheProfile([
        [0, 0], [L.rSpineTop * 1.28, 0], [L.rDeck, 0.72 * S], [L.rDeck * 1.04, 1.55 * S], [L.rDeck * 0.86, L.deckH], [0, L.deckH]
    ], 18);
    const commandDeck = markNamedPart(makeMesh('station_command_deck', deckGeo, matHull));
    commandDeck.position.set(0, deckBaseY, 0);
    spineGroup.add(commandDeck);
    deckGeo.dispose();

    const deckBandGeo = makeLatheProfile([
        [0, 0], [L.rDeck * 1.07, 0], [L.rDeck * 1.07, 0.42 * S], [0, 0.42 * S]
    ], 18);
    const deckBand = makeMesh('station_command_band', deckBandGeo, matFrame);
    deckBand.position.set(0, deckBaseY + 0.92 * S, 0);
    spineGroup.add(deckBand);
    deckBandGeo.dispose();

    const domeBaseY = deckBaseY + L.deckH - 0.08 * S;
    const domeGeo = makeLatheProfile([
        [0, 0], [L.rDeck * 0.76, 0], [L.rDeck * 0.72, L.domeH * 0.45], [L.rDeck * 0.46, L.domeH * 0.86], [0, L.domeH]
    ], 16);
    const commandDome = markNamedPart(makeMesh('station_observation_dome', domeGeo, matGlass, false));
    commandDome.position.set(0, domeBaseY, 0);
    spineGroup.add(commandDome);
    domeGeo.dispose();

    const mullionGeo = makeRoundedBox(0.18 * S, L.domeH * 0.96, 0.24 * S, 0.04 * S, 1, 2.5);
    for (let mi = 0; mi < 4; mi++) {
        const ang = mi * Math.PI * 0.5;
        const mul = makeMesh(`station_dome_mullion_${mi + 1}`, mullionGeo, matMetal);
        mul.position.set(Math.cos(ang) * (L.rDeck * 0.58), domeBaseY + L.domeH * 0.44, Math.sin(ang) * (L.rDeck * 0.58));
        mul.rotation.y = -ang;
        mul.rotation.z = 0.34;
        spineGroup.add(mul);
    }
    mullionGeo.dispose();

    const spireBaseY = domeBaseY + L.domeH - 0.14 * S;
    const spireGeo = makeLatheProfile([
        [0, 0], [0.64 * S, 0], [0.46 * S, L.spireH * 0.35], [0.24 * S, L.spireH * 0.80], [0.10 * S, L.spireH], [0, L.spireH]
    ], 12);
    const topSpire = markNamedPart(makeMesh('station_comm_spire', spireGeo, matMetal));
    topSpire.position.set(0, spireBaseY, 0);
    spineGroup.add(topSpire);
    spireGeo.dispose();

    const radarRingGeo = makeLatheProfile([
        [0, 0], [1.35 * S, 0], [1.42 * S, 0.14 * S], [1.35 * S, 0.26 * S], [0, 0.26 * S]
    ], 14);
    for (let rr = 0; rr < 2; rr++) {
        const ring = makeMesh(`station_spire_radar_${rr + 1}`, radarRingGeo, matFrame);
        const rScale = rr === 0 ? 1.0 : 0.68;
        ring.scale.set(rScale, 1, rScale);
        ring.position.set(0, spireBaseY + L.spireH * (0.28 + rr * 0.30), 0);
        spineGroup.add(ring);
    }
    radarRingGeo.dispose();

    const spireTopY = spireBaseY + L.spireH;
    const topBeacon = makeMesh('station_aviation_beacon', new THREE.SphereGeometry(0.32 * S, 10, 8), matGlow, false);
    topBeacon.position.set(0, spireTopY + 0.18 * S, 0);
    spineGroup.add(topBeacon);

    // 7. Structure Knob A: Twin Photovoltaic Solar Array Wings
    if (hasSolarArrays) {
        const solarY = deckBaseY + 1.15 * S;
        const panelW = L.solarSpan * 0.44;
        const panelD = 2.35 * S;
        const panelGeo = makeRoundedBox(panelW, 0.12 * S, panelD, 0.03 * S, 1, 2.5);
        const frameBarGeo = makeRoundedBox(panelW + 0.16 * S, 0.18 * S, 0.18 * S, 0.04 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `station_solar_boom_${sideTag}`,
                [sx * (L.rDeck * 0.86), solarY, 0],
                [sx * (L.rDeck + L.solarSpan + 0.35 * S), solarY, 0],
                [0.24 * S, 0.18 * S], matMetal, { embed: 0.22 * S, radialSeg: 8, parent: spineGroup }
            );
            for (let pi = 0; pi < 2; pi++) {
                const px = sx * (L.rDeck + 1.75 * S + pi * (panelW + 0.45 * S));
                for (const sz of [-1, 1]) {
                    const pTag = `${sideTag}_${pi + 1}_${sz > 0 ? 'f' : 'b'}`;
                    const wing = makeMesh(`station_solar_panel_${pTag}`, panelGeo, matSolar);
                    wing.position.set(px, solarY, sz * (panelD * 0.56 + 0.16 * S));
                    wing.rotation.x = sz * 0.14;
                    spineGroup.add(wing);

                    const bar = makeMesh(`station_solar_bar_${pTag}`, frameBarGeo, matFrame);
                    bar.position.set(px, solarY + 0.02 * S, sz * (panelD * 0.10 + 0.12 * S));
                    spineGroup.add(bar);
                }
            }
        }
        panelGeo.dispose(); frameBarGeo.dispose();
    }

    // 8. Structure Knob B: Plinth Docking Pods & Orbital Floodlight Beacons
    if (hasDockingPods) {
        const podGeo = makeRoundedBox(1.35 * S, 1.55 * S, 1.35 * S, 0.16 * S, 2, 2.5);
        const capGeo = makeRoundedBox(0.95 * S, 0.32 * S, 0.95 * S, 0.06 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        for (const [idx, [fx, fz]] of [[-0.80, 0.80], [0.80, 0.80], [-0.80, -0.80], [0.80, -0.80]].entries()) {
            const pod = makeMesh(`station_plinth_pod_${idx + 1}`, podGeo, matHull);
            placeOnPlinth(pod, plinth, { xRatio: fx, zRatio: fz, margin: 0.30 * S, embed: 0.05 * S });
            baseGroup.add(pod);

            const cap = makeMesh(`station_plinth_pod_cap_${idx + 1}`, capGeo, matMetal);
            cap.position.set(pod.position.x, pod.position.y + 0.88 * S, pod.position.z);
            baseGroup.add(cap);

            const lens = makeMesh(`station_plinth_beacon_${idx + 1}`, lensGeo, matGlow, false);
            lens.position.set(pod.position.x, pod.position.y + 1.18 * S, pod.position.z);
            baseGroup.add(lens);
        }
        podGeo.dispose(); capGeo.dispose(); lensGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, L.tier2W * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, spireTopY + 0.55 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('docking_port_r', animGroup, [armX - 1.42 * S, armY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_station_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(spineGroup, { name: 'col_station_spine', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(ringGroup, { name: 'col_station_ring', type: 'box', parentNode: animGroup, layer: 'architecture' });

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