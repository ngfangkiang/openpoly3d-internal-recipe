// Asset: rts_vehicle_factory | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Chunky vinyl-diorama RTS armored vehicle assembly factory with recessed rollout bay,
// articulated overhead blast door, control bunker, spinning roof radar, and side gantry.

export const meta = {
    id: 'rts_vehicle_factory',
    name: 'RTS Vehicle Factory',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'articulated_door', 'rotating_radar'],
    sceneTags: ['rts', 'building', 'factory', 'vehicle_bay', 'military', 'sci_fi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_steel', options: ['allied_steel', 'vanguard_olive', 'crimson_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        bayDoorOpen: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        hasRadarAndGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Allied Armor Works',
            values: { colorway: 'allied_steel', accentColor: '', footprintWidth: 5.6, bayDoorOpen: 0.75, hasRadarAndGantry: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Field Depot',
            values: { colorway: 'vanguard_olive', accentColor: '', footprintWidth: 4.8, bayDoorOpen: 0.25, hasRadarAndGantry: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Titan Foundry',
            values: { colorway: 'crimson_foundry', accentColor: '', footprintWidth: 6.4, bayDoorOpen: 1.0, hasRadarAndGantry: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Assembly',
            values: { colorway: 'allied_steel', accentColor: '#00E5FF', footprintWidth: 6.0, bayDoorOpen: 1.0, hasRadarAndGantry: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sealed Armored Hangar',
            values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', footprintWidth: 6.0, bayDoorOpen: 0.0, hasRadarAndGantry: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_laser_turret', 'rts_power_generator', 'rts_tracked_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_steel', 'vanguard_olive', 'crimson_foundry'], 'allied_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.8, 6.4, 5.6);
    const bayDoorOpen = clamp(options.bayDoorOpen, 0.0, 1.0, 0.75);
    const hasRadarAndGantry = options.hasRadarAndGantry !== undefined ? Boolean(options.hasRadarAndGantry) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, bayDoorOpen, hasRadarAndGantry, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        allied_steel: {
            hull: '#B8C4D0',
            trim: '#2F6FD6',
            concrete: '#6E7682',
            hazard: '#E8A828',
            glow: '#00E5FF',
            beacon: '#FF9E2C'
        },
        vanguard_olive: {
            hull: '#6E7D63',
            trim: '#3B5C42',
            concrete: '#6A6E68',
            hazard: '#D99B26',
            glow: '#FF9E2C',
            beacon: '#FF4B3E'
        },
        crimson_foundry: {
            hull: '#5A606B',
            trim: '#B8363E',
            concrete: '#5E626B',
            hazard: '#E59F2A',
            glow: '#FF9E2C',
            beacon: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_steel;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = pal.beacon;

    const plinthW = (footprintWidth + 1.5) * S;
    const plinthH = 0.28 * S;
    const plinthD = 6.2 * S;
    const hullW = (footprintWidth * 0.72) * S;
    const hullH = 2.75 * S;
    const hullD = 4.15 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const roofDeckH = 0.42 * S;
    const roofTopY = wallBaseY + hullH + roofDeckH - 0.04 * S;

    const bayW = Math.min(hullW * 0.74, 2.95 * S);
    const bayH = 2.05 * S;
    const bayDepth = 0.96 * S;
    const bayRecess = 0.78 * S;
    const doorMaxSlide = 1.25 * S;

    const bunkerW = 1.38 * S;
    const bunkerH = 3.15 * S;
    const bunkerD = 2.65 * S;
    const bunkerX = hullW * 0.5 + bunkerW * 0.38;
    const bunkerZ = -0.22 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD,
        hullW, hullH, hullD,
        wallBaseY, roofDeckH, roofTopY,
        bayW, bayH, bayDepth, bayRecess, doorMaxSlide,
        bunkerW, bunkerH, bunkerD, bunkerX, bunkerZ,
        rStack: 0.22 * S,
        rSilo: 0.42 * S,
        rDish: 0.68 * S,
        rBeacon: 0.11 * S,
        wallTaper: roleProfile.wallTaper || 0.92
    });

    const matConcrete = makeMat('mat_factory_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matHull = makeMat('mat_factory_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_factory_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.22, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_factory_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_factory_dark_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matHazard = makeMat('mat_factory_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.48, metalness: 0.08
    });
    const matGlow = makeMat('mat_factory_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_factory_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.80 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.80
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_factory_hull) matByName.mat_factory_hull.color.set(p.hull);
        if (matByName.mat_factory_trim) matByName.mat_factory_trim.color.set(p.trim);
        if (matByName.mat_factory_concrete) matByName.mat_factory_concrete.color.set(p.concrete);
        if (matByName.mat_factory_hazard) matByName.mat_factory_hazard.color.set(p.hazard);
        if (matByName.mat_factory_window_glow) {
            matByName.mat_factory_window_glow.color.set(g);
            setDayEmissive(matByName.mat_factory_window_glow, g, 0.28);
            setNightEmissive(matByName.mat_factory_window_glow, g, 1.55);
        }
        if (matByName.mat_factory_beacon) {
            matByName.mat_factory_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_factory_beacon, p.beacon, 0.35);
            setNightEmissive(matByName.mat_factory_beacon, p.beacon, 1.80);
        }
    });

    // ---- 1. Foundation Plinth & Front Rollout Apron ----
    const plinth = markNamedPart(makeMesh(
        'factory_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronW = L.bayW + 0.52 * S;
    const apronD = 1.48 * S;
    const apronH = 0.06 * S;
    const apronZ = L.hullD * 0.5 + apronD * 0.36;
    const apron = markNamedPart(makeMesh(
        'factory_rollout_apron',
        makeRoundedBox(apronW, apronH, apronD, 0.02 * S, 2, 2.5),
        matDarkIron
    ));
    apron.position.set(-0.22 * S, L.plinthH + apronH * 0.5 - 0.01 * S, apronZ);
    animGroup.add(apron);

    const apronDecalMat = makeCanvasDecal('mat_factory_apron_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#2B3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A828';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(14, i * 86 + 12, 26, 52);
            ctx2d.fillRect(w - 40, i * 86 + 12, 26, 52);
        }
        ctx2d.strokeStyle = '#E8A828';
        ctx2d.lineWidth = 18;
        for (let row = 0; row < 2; row++) {
            const cy = 170 + row * 180;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.28, cy - 48);
            ctx2d.lineTo(w * 0.5, cy + 28);
            ctx2d.lineTo(w * 0.72, cy - 48);
            ctx2d.stroke();
        }
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.06 });
    mountSurfaceDecal('factory_apron_chevrons', apron, apronDecalMat, [apronW * 0.86, apronD * 0.84], {
        face: '+y', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const bollardGeo = makeRoundedBox(0.18 * S, 0.42 * S, 0.18 * S, 0.04 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const bx = -0.22 * S + sgn * (apronW * 0.5 + 0.14 * S);
        const bz = Math.min(apronZ + apronD * 0.34, L.plinthD * 0.5 - 0.22 * S);
        const bollard = makeMesh(`rollout_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matHazard);
        bollard.position.set(bx, L.plinthH + 0.19 * S, bz);
        animGroup.add(bollard);
    }
    bollardGeo.dispose();

    // ---- 2. Main Armored Hangar Hull & Roof Assembly ----
    const hullX = -0.22 * S;
    const hullZ = -0.25 * S;
    const mainHull = markNamedPart(makeMesh(
        'factory_main_hull',
        makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.14 * S, 2, 2.4, 0.92),
        matHull
    ));
    mainHull.position.set(hullX, L.wallBaseY + L.hullH * 0.5, hullZ);
    animGroup.add(mainHull);

    const baseSkirt = makeMesh(
        'factory_base_skirt',
        makeRoundedBox(L.hullW + 0.14 * S, 0.44 * S, L.hullD + 0.14 * S, 0.06 * S, 2, 2.5),
        matConcrete
    );
    baseSkirt.position.set(hullX, L.wallBaseY + 0.22 * S, hullZ);
    animGroup.add(baseSkirt);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.hullH * 0.92, 0.36 * S, 0.05 * S, 2, 2.5, 0.86));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const buttress = makeMesh(`hull_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matDarkIron);
            buttress.position.set(
                hullX + sx * (L.hullW * 0.47),
                L.wallBaseY + L.hullH * 0.46,
                hullZ + sz * (L.hullD * 0.47)
            );
            animGroup.add(buttress);
        }
    }
    buttressGeo.dispose();

    const roofDeck = markNamedPart(makeMesh(
        'factory_roof_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.92, L.roofDeckH, L.hullD * 0.92, 0.10 * S, 2, 2.4, 0.88)),
        matTrim
    ));
    roofDeck.position.set(hullX, L.wallBaseY + L.hullH + L.roofDeckH * 0.5 - 0.04 * S, hullZ);
    animGroup.add(roofDeck);

    const roofRibGeo = makeRoundedBox(L.hullW * 0.86, 0.14 * S, 0.22 * S, 0.03 * S, 2, 2.5);
    for (const [ri, rz] of [[-1.15 * S], [0], [1.15 * S]].map((v, i) => [i + 1, v[0]])) {
        const rib = makeMesh(`roof_armor_rib_${ri}`, roofRibGeo, matDarkIron);
        rib.position.set(hullX, L.roofTopY + 0.04 * S, hullZ + rz);
        animGroup.add(rib);
    }
    roofRibGeo.dispose();

    const roofVentGeo = makeRecessedPanel(1.05 * S, 0.22 * S, 0.86 * S, 0.10 * S, 0.12 * S, 0.02 * S, { upAxis: '+y' });
    for (const sgn of [-1, 1]) {
        const vent = makeMesh(`roof_cooling_vent_${sgn > 0 ? 'l' : 'r'}`, roofVentGeo, matDarkIron);
        vent.position.set(hullX + sgn * (L.hullW * 0.22), L.roofTopY + 0.08 * S, hullZ - 0.58 * S);
        animGroup.add(vent);
    }
    roofVentGeo.dispose();

    const roofPad = makeMesh(
        'roof_emblem_pad',
        makeRoundedBox(1.24 * S, 0.10 * S, 0.94 * S, 0.03 * S, 2, 2.5),
        matSteel
    );
    roofPad.position.set(hullX, L.roofTopY + 0.04 * S, hullZ + 0.58 * S);
    animGroup.add(roofPad);

    const roofLogoMat = makeCanvasDecal('mat_factory_roof_logo', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B323C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8A828';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#E8A828';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, 72, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#2B323C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, 34, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('VF-01', w * 0.5, h * 0.84, w - 64);
    }, { width: 512, height: 512, roughness: 0.46, metalness: 0.18 });
    mountSurfaceDecal('factory_roof_emblem', roofPad, roofLogoMat, [1.06 * S, 0.78 * S], {
        face: '+y', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // ---- 3. Deep Recessed Vehicle Assembly Bay & Articulated Blast Shutter ----
    const bayCenterZ = hullZ + L.hullD * 0.5 + L.bayDepth * 0.5 - 0.12 * S;
    const bayPortal = markNamedPart(makeMesh(
        'factory_bay_portal',
        makeRecessedPanel(L.bayW, L.bayH, L.bayDepth, 0.24 * S, L.bayRecess, 0.04 * S, { upAxis: '+z' }),
        matDarkIron
    ));
    bayPortal.position.set(hullX, L.wallBaseY + L.bayH * 0.5 + 0.02 * S, bayCenterZ);
    animGroup.add(bayPortal);

    const bayInnerLight = makeMesh(
        'bay_inner_worklight',
        makeRoundedBox(L.bayW - 0.62 * S, 0.12 * S, 0.12 * S, 0.02 * S, 1, 2.5),
        matGlow,
        false
    );
    bayInnerLight.position.set(hullX, L.wallBaseY + L.bayH - 0.30 * S, bayCenterZ - L.bayRecess * 0.32);
    animGroup.add(bayInnerLight);

    const railGeo = makeRoundedBox(0.14 * S, 0.06 * S, L.bayRecess * 0.92, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`bay_guide_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matSteel);
        rail.position.set(hullX + sgn * (L.bayW * 0.24), L.plinthH + 0.04 * S, bayCenterZ + 0.04 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const bayDoorPivot = mountPivotAtLocal('bay_door_pivot', animGroup, [hullX, L.wallBaseY + 0.12 * S, bayCenterZ + L.bayDepth * 0.28], {
        role: 'blast_shutter',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.doorMaxSlide] },
        defaultOpenRatio: bayDoorOpen
    });
    const bayDoorOffset = makeOffsetGroup(bayDoorPivot, 'bay_door_offset', [0, 0, 0], [0, bayDoorOpen * L.doorMaxSlide, 0]);
    const doorW = L.bayW - 0.52 * S;
    const doorH = 0.62 * S;
    const bayDoorPanel = markNamedPart(makeMesh(
        'bay_blast_door',
        bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.14 * S, 0.025 * S, 2, 2.5)),
        matSteel
    ));
    bayDoorPanel.position.set(0, doorH * 0.5, 0);
    bayDoorOffset.add(bayDoorPanel);

    const doorDecalMat = makeCanvasDecal('mat_bay_door_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#38404A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A828';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, h - 76);
            ctx2d.lineTo(i * 64 + 34, h - 76);
            ctx2d.lineTo(i * 64 + 10, h);
            ctx2d.lineTo(i * 64 - 24, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EDF2F7';
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAY 01', w * 0.5, h * 0.48, w - 48);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.22 });
    mountSurfaceDecal('bay_door_sign', bayDoorPanel, doorDecalMat, [doorW * 0.88, doorH * 0.80], {
        face: '+z', surfaceOffset: 0.008 * S, parent: bayDoorOffset
    });

    const bayCanopy = markNamedPart(makeMesh(
        'bay_lintel_canopy',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.36 * S, 0.26 * S, 0.72 * S, 0.04 * S, 2, 2.4)),
        matTrim
    ));
    bayCanopy.position.set(hullX, L.wallBaseY + L.bayH + 0.14 * S, bayCenterZ + 0.26 * S);
    animGroup.add(bayCanopy);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `canopy_brace_${sgn > 0 ? 'l' : 'r'}`,
            [hullX + sgn * (L.bayW * 0.46), L.wallBaseY + L.bayH - 0.42 * S, bayCenterZ + 0.18 * S],
            [hullX + sgn * (L.bayW * 0.46), L.wallBaseY + L.bayH + 0.08 * S, bayCenterZ + 0.54 * S],
            0.055 * S,
            matSteel,
            { parent: animGroup, embed: 0.03 * S }
        );
        const beacon = makeMesh(
            `bay_beacon_${sgn > 0 ? 'l' : 'r'}`,
            makeLatheProfile([
                [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.10 * S],
                [L.rBeacon * 0.78, 0.18 * S], [0, 0.21 * S]
            ], 12),
            matBeacon,
            false
        );
        beacon.position.set(hullX + sgn * (L.bayW * 0.42), L.wallBaseY + L.bayH + 0.25 * S, bayCenterZ + 0.42 * S);
        animGroup.add(beacon);
    }

    const bannerMat = makeCanvasDecal('mat_factory_banner', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, 24);
        ctx2d.fillRect(0, h - 24, w, 24);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ARMOR WORKS', w * 0.5, h * 0.64, w - 48);
    }, { width: 512, height: 128, roughness: 0.40, metalness: 0.18 });
    mountSurfaceDecal('bay_canopy_banner', bayCanopy, bannerMat, [L.bayW * 0.76, 0.20 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // ---- 4. Asymmetric Control Bunker (+X Wing) ----
    const controlBunker = markNamedPart(makeMesh(
        'factory_control_bunker',
        makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.10 * S, 2, 2.4, 0.92),
        matHull
    ));
    controlBunker.position.set(L.bunkerX, L.wallBaseY + L.bunkerH * 0.5, L.bunkerZ);
    animGroup.add(controlBunker);

    const bunkerCap = makeMesh(
        'control_bunker_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW + 0.14 * S, 0.22 * S, L.bunkerD + 0.14 * S, 0.04 * S, 2, 2.5)),
        matTrim
    );
    bunkerCap.position.set(L.bunkerX, L.wallBaseY + L.bunkerH + 0.08 * S, L.bunkerZ);
    animGroup.add(bunkerCap);

    const viewportFrame = markNamedPart(makeMesh(
        'control_viewport_frame',
        makeRecessedPanel(L.bunkerW * 0.78, 0.62 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '+z' }),
        matDarkIron
    ));
    viewportFrame.position.set(L.bunkerX, L.wallBaseY + L.bunkerH - 0.56 * S, L.bunkerZ + L.bunkerD * 0.48 + 0.04 * S);
    animGroup.add(viewportFrame);

    const viewportGlass = makeMesh(
        'control_viewport_glass',
        makeRoundedBox(L.bunkerW * 0.60, 0.42 * S, 0.05 * S, 0.015 * S, 1, 2.5),
        matGlow,
        false
    );
    viewportGlass.position.set(L.bunkerX, L.wallBaseY + L.bunkerH - 0.56 * S, L.bunkerZ + L.bunkerD * 0.48 + 0.05 * S);
    animGroup.add(viewportGlass);

    const sideHatch = makeMesh(
        'control_side_hatch',
        makeRecessedPanel(0.20 * S, 1.32 * S, 0.84 * S, 0.09 * S, 0.10 * S, 0.02 * S, { upAxis: '+x' }),
        matDarkIron
    );
    sideHatch.position.set(L.bunkerX + L.bunkerW * 0.48 + 0.03 * S, L.wallBaseY + 0.72 * S, L.bunkerZ);
    animGroup.add(sideHatch);

    // ---- 5. Rear Generator Housing (-Z) & Twin Exhaust Stacks (-X) ----
    const rearGen = markNamedPart(makeMesh(
        'rear_generator_housing',
        makeRoundedBox(L.hullW * 0.64, 1.48 * S, 0.78 * S, 0.08 * S, 2, 2.4, 0.94),
        matDarkIron
    ));
    rearGen.position.set(hullX, L.wallBaseY + 0.74 * S, hullZ - L.hullD * 0.5 - 0.28 * S);
    animGroup.add(rearGen);

    const rearRadiator = makeMesh(
        'rear_radiator_vent',
        makeRecessedPanel(L.hullW * 0.46, 0.82 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.02 * S, { upAxis: '-z' }),
        matSteel
    );
    rearRadiator.position.set(hullX, L.wallBaseY + 0.78 * S, hullZ - L.hullD * 0.5 - 0.66 * S);
    animGroup.add(rearRadiator);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `rear_coolant_pipe_${sgn > 0 ? 'l' : 'r'}`,
            [hullX + sgn * (L.hullW * 0.24), L.wallBaseY + 1.42 * S, hullZ - L.hullD * 0.5 - 0.26 * S],
            [hullX + sgn * (L.hullW * 0.24), L.wallBaseY + 2.02 * S, hullZ - L.hullD * 0.44],
            0.09 * S,
            matSteel,
            { parent: animGroup, embed: 0.04 * S }
        );
    }

    const stackProfile = [
        [0, 0], [L.rStack * 1.15, 0], [L.rStack * 1.15, 0.24 * S],
        [L.rStack, 0.30 * S], [L.rStack * 0.88, 2.35 * S],
        [L.rStack * 1.08, 2.45 * S], [L.rStack * 1.08, 2.68 * S], [0, 2.68 * S]
    ];
    const stackGeo = makeLatheProfile(stackProfile, 14);
    const stackX = hullX - L.hullW * 0.5 - 0.28 * S;
    const stackTopY = L.wallBaseY + 0.52 * S + 2.68 * S;
    for (const [si, sz] of [[1, hullZ - 0.65 * S], [2, hullZ + 0.15 * S]]) {
        const stack = markNamedPart(makeMesh(`exhaust_stack_${si}`, stackGeo, matDarkIron));
        stack.position.set(stackX, L.wallBaseY + 0.52 * S, sz);
        animGroup.add(stack);
        makeStrutBetween(
            `stack_brace_${si}`,
            [stackX, L.wallBaseY + 1.85 * S, sz],
            [hullX - L.hullW * 0.44, L.wallBaseY + 1.85 * S, sz],
            0.075 * S,
            matSteel,
            { parent: animGroup, embed: 0.04 * S }
        );
    }
    stackGeo.dispose();

    // ---- 6. Structure Extension: Rotating Radar Dish, Side Gantry Crane & Coolant Silos ----
    if (hasRadarAndGantry) {
        const radarBaseY = L.wallBaseY + L.bunkerH + 0.18 * S;
        const radarPedestal = markNamedPart(makeMesh(
            'radar_pedestal',
            makeLatheProfile([
                [0, 0], [0.42 * S, 0], [0.36 * S, 0.26 * S],
                [0.24 * S, 0.58 * S], [0, 0.58 * S]
            ], 12),
            matDarkIron
        ));
        radarPedestal.position.set(L.bunkerX, radarBaseY, L.bunkerZ - 0.18 * S);
        animGroup.add(radarPedestal);

        const radarDishPivot = mountPivotAtLocal(
            'radar_dish_pivot',
            animGroup,
            [L.bunkerX, radarBaseY + 0.56 * S, L.bunkerZ - 0.18 * S],
            {
                role: 'radar_scanner',
                kind: 'rigid_pivot',
                axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm: 12, spinAxis: 'y' }
            }
        );
        const radarOffset = makeOffsetGroup(radarDishPivot, 'radar_dish_offset', [0.32, 0, 0], [0, 0, 0]);
        const dishMesh = markNamedPart(makeMesh(
            'radar_dish_bowl',
            makeLatheProfile([
                [0, 0], [0.22 * S, 0.02 * S], [L.rDish * 0.65, 0.10 * S],
                [L.rDish, 0.26 * S], [L.rDish * 0.96, 0.31 * S],
                [L.rDish * 0.58, 0.16 * S], [0, 0.08 * S]
            ], 16),
            matSteel
        ));
        dishMesh.rotation.x = Math.PI * 0.5;
        dishMesh.position.set(0, 0.34 * S, 0);
        radarOffset.add(dishMesh);

        makeStrutBetween('radar_feed_arm', [0, 0.34 * S, 0.06 * S], [0, 0.34 * S, 0.56 * S], 0.036 * S, matDarkIron, {
            parent: radarOffset, embed: 0.02 * S
        });
        const feedTip = makeMesh(
            'radar_feed_beacon',
            makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.03 * S, 1, 2.4),
            matBeacon,
            false
        );
        feedTip.position.set(0, 0.34 * S, 0.58 * S);
        radarOffset.add(feedTip);

        // Side Exterior Assembly Gantry Crane (-X Front Flank, clamped inside plinth)
        const gantryX = Math.max(hullX - L.hullW * 0.5 - 0.54 * S, -L.plinthW * 0.5 + 0.36 * S);
        const gantryZ = hullZ + L.hullD * 0.42;
        const gantryTopY = L.wallBaseY + L.hullH + 0.46 * S;
        const gantryPillar = markNamedPart(makeMesh(
            'gantry_pillar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, gantryTopY - L.plinthH, 0.28 * S, 0.04 * S, 2, 2.5)),
            matHazard
        ));
        gantryPillar.position.set(gantryX, L.plinthH + (gantryTopY - L.plinthH) * 0.5 - 0.02 * S, gantryZ);
        animGroup.add(gantryPillar);

        const jibLen = Math.abs(hullX - gantryX) + 0.72 * S;
        const gantryJib = markNamedPart(makeMesh(
            'gantry_jib_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(jibLen, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)),
            matHazard
        ));
        gantryJib.position.set(gantryX + jibLen * 0.5 - 0.12 * S, gantryTopY, gantryZ);
        animGroup.add(gantryJib);

        makeStrutBetween(
            'gantry_knee_brace',
            [gantryX, gantryTopY - 0.72 * S, gantryZ],
            [gantryX + 0.72 * S, gantryTopY, gantryZ],
            0.055 * S,
            matDarkIron,
            { parent: animGroup, embed: 0.03 * S }
        );

        const hoistX = gantryX + jibLen * 0.62;
        const hoistBlock = makeMesh(
            'gantry_hoist_block',
            makeRoundedBox(0.30 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5),
            matDarkIron
        );
        hoistBlock.position.set(hoistX, gantryTopY - 0.62 * S, gantryZ);
        animGroup.add(hoistBlock);
        for (const dx of [-0.08 * S, 0.08 * S]) {
            makeStrutBetween(
                `gantry_cable_${dx > 0 ? 'l' : 'r'}`,
                [hoistX + dx, gantryTopY - 0.08 * S, gantryZ],
                [hoistX + dx, gantryTopY - 0.52 * S, gantryZ],
                0.016 * S,
                matSteel,
                { parent: animGroup, embed: 0.02 * S }
            );
        }

        // Rear-Right (-X, -Z) Coolant Silo clamped inside plinth
        const siloX = Math.max(hullX - L.hullW * 0.5 - 0.54 * S, -L.plinthW * 0.5 + L.rSilo + 0.14 * S);
        const siloZ = Math.max(hullZ - L.hullD * 0.36, -L.plinthD * 0.5 + L.rSilo + 0.16 * S);
        const siloGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 1.06, 0], [L.rSilo * 1.06, 0.18 * S],
            [L.rSilo, 0.22 * S], [L.rSilo, 1.48 * S],
            [L.rSilo * 0.72, 1.72 * S], [0, 1.80 * S]
        ], 14);
        const silo = markNamedPart(makeMesh('coolant_silo', siloGeo, matSteel));
        silo.position.set(siloX, L.plinthH - 0.02 * S, siloZ);
        animGroup.add(silo);
        siloGeo.dispose();

        makeStrutBetween(
            'silo_feed_pipe',
            [siloX, L.plinthH + 1.25 * S, siloZ],
            [hullX - L.hullW * 0.44, L.plinthH + 1.25 * S, siloZ],
            0.085 * S,
            matDarkIron,
            { parent: animGroup, embed: 0.04 * S }
        );
    }

    // ---- 7. Mandatory Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [hullX, L.plinthH + apronH, apronZ + apronD * 0.42], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [hullX, L.roofTopY + 0.12 * S, hullZ + 0.58 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_exhaust', animGroup, [stackX, stackTopY + 0.04 * S, hullZ - 0.65 * S], [0, 0, 0], {
        accepts: ['vfx_thruster', 'vfx_status']
    });

    addAutoCollider(plinth, { name: 'col_factory_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([mainHull, roofDeck, bayPortal], { name: 'col_factory_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([controlBunker, bunkerCap], { name: 'col_factory_bunker', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}