// Asset: military_hangar | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical military aircraft hangar diorama with arched steel shell, sliding blast doors,
// deep recessed bay, fuel depot, and optional side airfield control tower with spinning radar.

export const meta = {
    id: 'military_hangar',
    name: 'Military Tactical Hangar',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'sliding_blast_doors', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'military', 'hangar', 'airfield', 'rts', 'base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayWidth: { type: 'number', group: 'proportion', default: 5.8, min: 4.8, max: 6.8, step: 0.5 },
        doorOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasControlTowerAndRadar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Tactical Hangar',
            values: { colorway: 'olive_drab', accentColor: '', bayWidth: 5.8, doorOpen: 0.35, hasControlTowerAndRadar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Outpost Bay',
            values: { colorway: 'desert_sand', accentColor: '', bayWidth: 4.8, doorOpen: 0.0, hasControlTowerAndRadar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Airwing Hangar',
            values: { colorway: 'olive_drab', accentColor: '', bayWidth: 6.8, doorOpen: 0.75, hasControlTowerAndRadar: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Scramble Alert',
            values: { colorway: 'arctic_slate', accentColor: '#FF9E2C', bayWidth: 5.8, doorOpen: 0.65, hasControlTowerAndRadar: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Desert Shelter',
            values: { colorway: 'desert_sand', accentColor: '#00E5FF', bayWidth: 6.3, doorOpen: 0.9, hasControlTowerAndRadar: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['military_radar_tower', 'tactical_fuel_depot', 'armored_guard_bunker', 'airfield_control_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayWidth = clamp(options.bayWidth, 4.8, 6.8, 5.8);
    const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.35);
    const hasControlTowerAndRadar = options.hasControlTowerAndRadar !== undefined ? Boolean(options.hasControlTowerAndRadar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bayWidth, doorOpen, hasControlTowerAndRadar, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        olive_drab: {
            hull: '#586652',
            door: '#4A5745',
            trim: '#353C42',
            concrete: '#636A73',
            hazard: '#E2A429',
            steel: '#9DAAB8',
            glass: '#7CC6E8',
            glow: '#FF9E2C'
        },
        desert_sand: {
            hull: '#B8A27E',
            door: '#9F8A68',
            trim: '#463F38',
            concrete: '#7A7267',
            hazard: '#D98824',
            steel: '#A6A29A',
            glass: '#7AC0DE',
            glow: '#FFB340'
        },
        arctic_slate: {
            hull: '#8E9CA8',
            door: '#738290',
            trim: '#2F3842',
            concrete: '#5A6470',
            hazard: '#E59A24',
            steel: '#B6C4D2',
            glass: '#8CD7F5',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const sideMargin = hasControlTowerAndRadar ? 1.85 : 1.35;
    const L = strictLayout({
        S,
        hasControlTowerAndRadar: hasControlTowerAndRadar ? 1 : 0,
        plinthW: (bayWidth + sideMargin * 2) * S,
        plinthH: 0.26 * S,
        plinthD: 7.4 * S,
        hangarW: bayWidth * S,
        hangarH: 3.75 * S,
        hangarD: 5.2 * S,
        eaveH: 2.35 * S,
        bayOpenW: (bayWidth - 1.3) * S,
        bayOpenH: 2.45 * S,
        bayRecessD: 0.92 * S,
        doorThick: 0.14 * S,
        towerW: 1.55 * S,
        towerH: 4.55 * S,
        towerD: 1.85 * S,
        rTank: 0.34 * S,
        tankLen: 1.95 * S,
        rDish: 0.46 * S,
        rVent: 0.22 * S,
        rBollard: 0.08 * S
    });

    const rL = roleProfile.roughnessLadder;
    const matConcrete = makeMat('mat_hangar_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: Math.max(0.86, rL.primary || 0.88), metalness: 0.02, weathering: 'subtle'
    });
    const matHull = makeMat('mat_hangar_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDoor = makeMat('mat_hangar_door', 'primary_surface', {
        color: pal.door, roughness: 0.48, metalness: 0.22, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_hangar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.34, weathering: 'subtle'
    });
    const matInterior = makeMat('mat_hangar_interior', 'secondary_trim', {
        color: '#252B33', roughness: 0.84, metalness: 0.05
    });
    const matHazard = makeMat('mat_hangar_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.42, metalness: 0.08
    });
    const matSteel = makeMat('mat_hangar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_hangar_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.52 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.52, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_hangar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hangar_concrete) matByName.mat_hangar_concrete.color.set(p.concrete);
        if (matByName.mat_hangar_hull) matByName.mat_hangar_hull.color.set(p.hull);
        if (matByName.mat_hangar_door) matByName.mat_hangar_door.color.set(p.door);
        if (matByName.mat_hangar_trim) matByName.mat_hangar_trim.color.set(p.trim);
        if (matByName.mat_hangar_hazard) matByName.mat_hangar_hazard.color.set(p.hazard);
        if (matByName.mat_hangar_steel) matByName.mat_hangar_steel.color.set(p.steel);
        if (matByName.mat_hangar_glass) {
            matByName.mat_hangar_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_hangar_glass, g, 0.08);
            setNightEmissive(matByName.mat_hangar_glass, g, 0.52);
        }
        if (matByName.mat_hangar_beacon) {
            matByName.mat_hangar_beacon.color.set(g);
            setDayEmissive(matByName.mat_hangar_beacon, g, 0.24);
            setNightEmissive(matByName.mat_hangar_beacon, g, 1.55);
        }
    });

    // 1. Concrete Airfield Apron Plinth + Taxi Markings
    const plinth = markNamedPart(makeMesh(
        'hangar_apron_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const floorY = L.plinthH;
    const hangarCenterZ = -0.35 * S;
    const frontWallZ = hangarCenterZ + L.hangarD * 0.5;
    const rearWallZ = hangarCenterZ - L.hangarD * 0.5;

    const taxiStripeGeo = makeRoundedBox(0.16 * S, 0.024 * S, 1.45 * S, 0.008 * S, 1, 2.5);
    const taxiCenter = makeMesh('apron_taxi_centerline', taxiStripeGeo, matHazard);
    taxiCenter.position.set(0, floorY + 0.006 * S, frontWallZ + 0.92 * S);
    animGroup.add(taxiCenter);
    taxiStripeGeo.dispose();

    const taxiSideGeo = makeRoundedBox(0.10 * S, 0.022 * S, 1.25 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const ts = makeMesh(`apron_taxi_guide_${sgn > 0 ? 'l' : 'r'}`, taxiSideGeo, matHazard);
        ts.position.set(sgn * (L.bayOpenW * 0.42), floorY + 0.005 * S, frontWallZ + 0.85 * S);
        animGroup.add(ts);
    }
    taxiSideGeo.dispose();

    // 2. Primary Arched Military Hangar Shell + Structural Ribs & Side Buttresses
    const halfW = L.hangarW * 0.5;
    const archPts = [
        [-halfW, 0],
        [-halfW * 0.96, L.eaveH],
        [-halfW * 0.66, L.hangarH * 0.88],
        [-halfW * 0.24, L.hangarH],
        [halfW * 0.24, L.hangarH],
        [halfW * 0.66, L.hangarH * 0.88],
        [halfW * 0.96, L.eaveH],
        [halfW, 0]
    ];
    const shellGeo = makeBeveledExtrude(archPts, L.hangarD, 0.05 * S, {
        axis: 'z', cornerRadius: 0.08 * S, bevelSegments: 2, smoothBevel: true
    });
    const hangarShell = markNamedPart(makeMesh('hangar_main_shell', shellGeo, matHull));
    hangarShell.position.set(0, floorY - 0.02 * S, hangarCenterZ);
    animGroup.add(hangarShell);

    const ribOut = 0.11 * S;
    const ribPts = [
        [-(halfW + ribOut), 0],
        [-(halfW * 0.96 + ribOut), L.eaveH + 0.03 * S],
        [-(halfW * 0.66 + ribOut * 0.85), L.hangarH * 0.88 + ribOut * 0.85],
        [-(halfW * 0.24 + ribOut * 0.3), L.hangarH + ribOut],
        [halfW * 0.24 + ribOut * 0.3, L.hangarH + ribOut],
        [halfW * 0.66 + ribOut * 0.85, L.hangarH * 0.88 + ribOut * 0.85],
        [halfW * 0.96 + ribOut, L.eaveH + 0.03 * S],
        [halfW + ribOut, 0]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.24 * S, 0.024 * S, {
        axis: 'z', cornerRadius: 0.05 * S, bevelSegments: 2
    }));
    const ribCount = 5;
    for (let i = 0; i < ribCount; i++) {
        const rz = rearWallZ + 0.32 * S + (i / (ribCount - 1)) * (L.hangarD - 0.64 * S);
        const rib = makeMesh(`hangar_arch_rib_${i + 1}`, ribGeo, matTrim);
        rib.position.set(0, floorY - 0.02 * S, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 1.48 * S, 0.34 * S, 0.04 * S, 2, 2.5, 0.82));
    for (const sgn of [-1, 1]) {
        for (let b = 0; b < 3; b++) {
            const bz = rearWallZ + 0.95 * S + b * ((L.hangarD - 1.9 * S) * 0.5);
            if (sgn > 0 && hasControlTowerAndRadar && b === 1) continue;
            const but = makeMesh(`hangar_buttress_${sgn > 0 ? 'l' : 'r'}_${b + 1}`, buttressGeo, matConcrete);
            but.position.set(sgn * (halfW + 0.14 * S), floorY + 0.72 * S, bz);
            animGroup.add(but);
        }
    }
    buttressGeo.dispose();

    // 3. Deep Recessed Hangar Bay (Front +Z) + Interior Light Strip & Header Lintel
    const frontPortal = markNamedPart(makeMesh(
        'hangar_front_bay_portal',
        makeRecessedPanel(L.bayOpenW + 0.52 * S, L.bayOpenH + 0.28 * S, L.bayRecessD, 0.26 * S, L.bayRecessD - 0.12 * S, 0.03 * S),
        matTrim
    ));
    frontPortal.position.set(0, floorY + (L.bayOpenH + 0.28 * S) * 0.5 - 0.02 * S, frontWallZ - L.bayRecessD * 0.5 + 0.14 * S);
    animGroup.add(frontPortal);

    const bayBackWall = makeMesh(
        'hangar_bay_interior_back',
        makeRoundedBox(L.bayOpenW - 0.08 * S, L.bayOpenH - 0.08 * S, 0.06 * S, 0.015 * S, 1, 2.5),
        matInterior
    );
    bayBackWall.position.set(0, floorY + L.bayOpenH * 0.5, frontWallZ - L.bayRecessD + 0.30 * S);
    animGroup.add(bayBackWall);

    const bayLightBar = makeMesh(
        'hangar_bay_overhead_light',
        makeRoundedBox(L.bayOpenW * 0.72, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.5),
        matBeacon,
        false
    );
    bayLightBar.position.set(0, floorY + L.bayOpenH - 0.12 * S, frontWallZ - 0.16 * S);
    animGroup.add(bayLightBar);

    const lintelBeam = markNamedPart(makeMesh(
        'hangar_front_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayOpenW + 0.92 * S, 0.56 * S, 0.28 * S, 0.04 * S, 2, 2.5)),
        matTrim
    ));
    lintelBeam.position.set(0, floorY + L.bayOpenH + 0.42 * S, frontWallZ + 0.14 * S);
    animGroup.add(lintelBeam);

    const doorRailTop = makeMesh(
        'hangar_door_rail_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hangarW + 0.28 * S, 0.14 * S, 0.22 * S, 0.02 * S, 1, 2.5)),
        matSteel
    );
    doorRailTop.position.set(0, floorY + L.bayOpenH + 0.10 * S, frontWallZ + 0.24 * S);
    animGroup.add(doorRailTop);

    const doorRailBot = makeMesh(
        'hangar_door_rail_bot',
        makeRoundedBox(L.hangarW + 0.24 * S, 0.04 * S, 0.18 * S, 0.01 * S, 1, 2.5),
        matSteel
    );
    doorRailBot.position.set(0, floorY + 0.012 * S, frontWallZ + 0.24 * S);
    animGroup.add(doorRailBot);

    // 4. Articulated Twin Sliding Armored Blast Doors (Zeroed Prismatic Pivots)
    const leafW = L.bayOpenW * 0.5 - 0.015 * S;
    const leafH = L.bayOpenH + 0.02 * S;
    const maxSlide = leafW * 0.78;
    const curSlide = maxSlide * doorOpen;
    const doorZ = frontWallZ + 0.24 * S;

    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, L.doorThick, 0.03 * S, 2, 2.45));
    const leafRibGeo = makeRoundedBox(leafW - 0.16 * S, 0.11 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    const leafBumperGeo = makeRoundedBox(leafW - 0.06 * S, 0.22 * S, L.doorThick + 0.035 * S, 0.02 * S, 1, 2.5);

    const chevronMat = makeCanvasDecal('mat_hangar_door_chevron', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#2B3138';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let sx = -h; sx < w + h; sx += 72) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h);
            ctx2d.lineTo(sx + 36, h);
            ctx2d.lineTo(sx + 36 + h * 0.75, 0);
            ctx2d.lineTo(sx + h * 0.75, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#1B2026';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 128, roughness: 0.44, metalness: 0.12 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pivot = mountPivotAtLocal(`door_${side}_pivot`, animGroup, [sgn * (leafW * 0.5 + 0.012 * S), floorY + leafH * 0.5 + 0.02 * S, doorZ], {
            role: 'door_slide',
            kind: 'prismatic_slide',
            axes: ['x'],
            limitsMeters: { x: sgn > 0 ? [0, maxSlide] : [-maxSlide, 0] },
            defaultOpenRatio: doorOpen
        });
        const offsetGrp = makeOffsetGroup(pivot, `door_${side}_offset`, [0, 0, 0], [sgn * curSlide, 0, 0]);
        const leafMesh = markNamedPart(makeMesh(`blast_door_${side}`, leafGeo, matDoor));
        offsetGrp.add(leafMesh);

        for (const ry of [-0.62 * S, 0.0, 0.62 * S]) {
            const dr = makeMesh(`blast_door_${side}_rib_${ry > 0 ? 't' : ry < 0 ? 'b' : 'm'}`, leafRibGeo, matTrim);
            dr.position.set(0, ry, L.doorThick * 0.5 + 0.012 * S);
            offsetGrp.add(dr);
        }
        const bumper = makeMesh(`blast_door_${side}_bumper`, leafBumperGeo, matHazard);
        bumper.position.set(0, -leafH * 0.5 + 0.16 * S, 0.008 * S);
        offsetGrp.add(bumper);

        mountSurfaceDecal(`blast_door_${side}_stripe`, leafMesh, chevronMat, [leafW * 0.84, 0.24 * S], {
            face: '+z', offsetUV: [0, -leafH * 0.28], surfaceOffset: 0.012 * S, parent: offsetGrp
        });
    }
    leafGeo.dispose();
    leafRibGeo.dispose();
    leafBumperGeo.dispose();

    // 5. Front Signage Decal + Floodlight Hoods + Apron Edge Beacons
    const signMat = makeCanvasDecal('mat_hangar_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(26, 26, 42, h - 52);
        ctx2d.fillRect(w - 68, 26, 42, h - 52);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HANGAR 04', w * 0.5, h * 0.42, w - 180);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('TACTICAL AIR WING', w * 0.5, h * 0.74, w - 180);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('hangar_lintel_sign', lintelBeam, signMat, [L.bayOpenW * 0.56, 0.44 * S], {
        face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
    });

    const floodHoodGeo = makeRoundedBox(0.38 * S, 0.22 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    const floodLensGeo = makeRoundedBox(0.30 * S, 0.14 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const fx = sgn * (L.bayOpenW * 0.38);
        const fy = floorY + L.bayOpenH + 0.78 * S;
        const fz = frontWallZ + 0.34 * S;
        makeStrutBetween(`flood_arm_${sgn > 0 ? 'l' : 'r'}`, [fx, fy - 0.12 * S, frontWallZ + 0.06 * S], [fx, fy, fz], 0.032 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        const hood = makeMesh(`hangar_flood_hood_${sgn > 0 ? 'l' : 'r'}`, floodHoodGeo, matTrim);
        hood.position.set(fx, fy, fz);
        hood.rotation.x = 0.35;
        const lens = makeMesh(`hangar_flood_lens_${sgn > 0 ? 'l' : 'r'}`, floodLensGeo, matBeacon, false);
        lens.position.set(fx, fy - 0.03 * S, fz + 0.11 * S);
        lens.rotation.x = 0.35;
        animGroup.add(hood, lens);
    }
    floodHoodGeo.dispose();
    floodLensGeo.dispose();

    // Perimeter Safety Bollards + Apron Runway Edge Lights (Clamped strictly inside plinth)
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.35, 0], [L.rBollard * 1.35, 0.08 * S],
        [L.rBollard, 0.10 * S], [L.rBollard * 0.92, 0.44 * S], [L.rBollard * 0.6, 0.50 * S], [0, 0.52 * S]
    ], 10);
    const edgeLampGeo = makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.025 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const bx = sgn * (L.bayOpenW * 0.5 + 0.36 * S);
        const bol = makeMesh(`apron_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matHazard);
        bol.position.set(bx, floorY - 0.015 * S, frontWallZ + 0.56 * S);
        animGroup.add(bol);

        const lx = sgn * (L.plinthW * 0.5 - 0.32 * S);
        const lz = L.plinthD * 0.5 - 0.34 * S;
        const lampBase = makeMesh(`apron_edge_base_${sgn > 0 ? 'l' : 'r'}`, edgeLampGeo, matTrim);
        lampBase.position.set(lx, floorY + 0.04 * S, lz);
        const lampGlow = makeMesh(`apron_edge_glow_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.08 * S, 0.10 * S, 0.02 * S, 1, 2.4), matBeacon, false);
        lampGlow.position.set(lx, floorY + 0.11 * S, lz);
        animGroup.add(lampBase, lampGlow);
    }
    bollardGeo.dispose();
    edgeLampGeo.dispose();

    // 6. Roof Spine Monitor, Turbine Vents & Rooftop Stencil (Top-Down Polish)
    const roofMonitor = markNamedPart(makeMesh(
        'hangar_roof_monitor',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.36 * S, L.hangarD - 1.15 * S, 0.05 * S, 2, 2.5, 0.90)),
        matTrim
    ));
    roofMonitor.position.set(0, floorY + L.hangarH + 0.14 * S, hangarCenterZ);
    animGroup.add(roofMonitor);

    const ventGeo = makeLatheProfile([
        [0, 0], [L.rVent * 0.72, 0], [L.rVent * 0.72, 0.14 * S],
        [L.rVent, 0.18 * S], [L.rVent, 0.30 * S], [L.rVent * 0.55, 0.36 * S], [0, 0.38 * S]
    ], 12);
    for (let v = 0; v < 3; v++) {
        const vz = rearWallZ + 1.25 * S + v * 1.35 * S;
        const vent = makeMesh(`hangar_roof_vent_${v + 1}`, ventGeo, matSteel);
        vent.position.set(0, floorY + L.hangarH + 0.28 * S, vz);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    const roofMarkMat = makeCanvasDecal('mat_hangar_roof_mark', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2F5F8';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 120px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('04', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.08, clipCircle: true });
    mountSurfaceDecal('hangar_roof_id_decal', roofMonitor, roofMarkMat, [0.84 * S, 0.84 * S], {
        face: '+y', shape: 'circle', offsetUV: [0, 0], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 7. Rear Facade (-Z) Industrial Exhaust Fans, Service Hatch & Roof Access Ladder (Back-3/4 Polish)
    const rearHatch = markNamedPart(makeMesh(
        'hangar_rear_hatch',
        makeRecessedPanel(1.18 * S, 1.72 * S, 0.24 * S, 0.11 * S, 0.14 * S, 0.02 * S, { face: '-z' }),
        matTrim
    ));
    rearHatch.position.set(-0.75 * S, floorY + 0.86 * S, rearWallZ - 0.06 * S);
    animGroup.add(rearHatch);

    const fanGeo = makeLatheProfile([
        [0, 0], [0.42 * S, 0], [0.46 * S, 0.18 * S], [0.36 * S, 0.24 * S], [0, 0.24 * S]
    ], 12);
    for (const fx of [0.65 * S, 1.65 * S]) {
        const fan = makeMesh(`hangar_rear_fan_${fx > 1.0 * S ? 'outer' : 'inner'}`, fanGeo, matSteel);
        fan.position.set(fx, floorY + 1.55 * S, rearWallZ - 0.02 * S);
        fan.rotation.x = -Math.PI * 0.5;
        animGroup.add(fan);
    }
    fanGeo.dispose();

    const ladX = -1.78 * S;
    const ladZ = rearWallZ - 0.20 * S;
    for (const dx of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(`rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [ladX + dx, floorY - 0.02 * S, ladZ], [ladX + dx, floorY + L.eaveH + 0.18 * S, ladZ], 0.026 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`rear_ladder_tie_${dx > 0 ? 'l' : 'r'}`, [ladX + dx, floorY + L.eaveH * 0.72, rearWallZ + 0.04 * S], [ladX + dx, floorY + L.eaveH * 0.72, ladZ], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }
    for (let r = 0; r < 6; r++) {
        const ry = floorY + 0.36 * S + r * 0.36 * S;
        makeStrutBetween(`rear_ladder_rung_${r + 1}`, [ladX - 0.18 * S, ry, ladZ], [ladX + 0.18 * S, ry, ladZ], 0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }

    // 8. Right Flank (-X) Aviation Fuel Tanks, Saddle Cradles & Overhead Manifold Pipes
    const tankX = -(halfW + 0.68 * S);
    const tankGeo = makeLatheProfile([
        [0, -L.tankLen * 0.5], [L.rTank * 0.62, -L.tankLen * 0.46], [L.rTank, -L.tankLen * 0.36],
        [L.rTank, L.tankLen * 0.36], [L.rTank * 0.62, L.tankLen * 0.46], [0, L.tankLen * 0.5]
    ], 14);
    const fuelTank = markNamedPart(makeMesh('hangar_fuel_tank', tankGeo, matSteel));
    fuelTank.position.set(tankX, floorY + L.rTank + 0.24 * S, hangarCenterZ - 0.25 * S);
    fuelTank.rotation.x = Math.PI * 0.5;
    animGroup.add(fuelTank);
    tankGeo.dispose();

    const cradleGeo = makeRoundedBox(L.rTank * 2.1, 0.32 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    for (const dz of [-0.56 * S, 0.56 * S]) {
        const cr = makeMesh(`fuel_tank_cradle_${dz > 0 ? 'f' : 'b'}`, cradleGeo, matConcrete);
        cr.position.set(tankX, floorY + 0.15 * S, hangarCenterZ - 0.25 * S + dz);
        animGroup.add(cr);
    }
    cradleGeo.dispose();

    makeStrutBetween('fuel_pipe_riser', [tankX, floorY + L.rTank * 2 + 0.20 * S, hangarCenterZ - 0.25 * S], [tankX, floorY + 1.38 * S, hangarCenterZ - 0.25 * S], 0.045 * S, matHazard, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('fuel_pipe_bridge', [tankX, floorY + 1.38 * S, hangarCenterZ - 0.25 * S], [-(halfW - 0.08 * S), floorY + 1.38 * S, hangarCenterZ - 0.25 * S], 0.045 * S, matHazard, { parent: animGroup, embed: 0.04 * S });

    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.52 * S, 0.54 * S, 0.035 * S, 2, 2.45));
    const crateBot = makeMesh('supply_crate_bot', crateGeo, matHull);
    crateBot.position.set(tankX, floorY + 0.25 * S, frontWallZ - 0.72 * S);
    crateBot.rotation.y = 0.08;
    const crateTop = makeMesh('supply_crate_top', makeRoundedBox(0.54 * S, 0.42 * S, 0.44 * S, 0.03 * S, 2, 2.45), matDoor);
    crateTop.position.set(tankX + 0.02 * S, floorY + 0.71 * S, frontWallZ - 0.74 * S);
    crateTop.rotation.y = -0.14;
    animGroup.add(crateBot, crateTop);
    crateGeo.dispose();

    // 9. Hero Asymmetric Accent (Left Flank +X): Airfield Control Tower + Spinning Radar Pivot
    let towerGroup = null;
    if (hasControlTowerAndRadar) {
        const towerX = halfW + L.towerW * 0.5 - 0.14 * S;
        const towerZ = hangarCenterZ + 0.35 * S;
        towerGroup = animGroup;

        const baseH = L.towerH * 0.62;
        const towerBase = markNamedPart(makeMesh(
            'control_tower_shaft',
            bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, baseH, L.towerD, 0.06 * S, 2, 2.45, 0.94)),
            matConcrete
        ));
        towerBase.position.set(towerX, floorY + baseH * 0.5 - 0.02 * S, towerZ);
        animGroup.add(towerBase);

        const deckY = floorY + baseH;
        const deckSlab = makeMesh(
            'control_tower_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.24 * S, 0.18 * S, L.towerD + 0.24 * S, 0.04 * S, 2, 2.5)),
            matTrim
        );
        deckSlab.position.set(towerX, deckY + 0.07 * S, towerZ);
        animGroup.add(deckSlab);

        const cabH = 1.05 * S;
        const cabGlass = markNamedPart(makeMesh(
            'control_tower_cab_glass',
            makeRoundedBox(L.towerW * 0.88, cabH, L.towerD * 0.88, 0.04 * S, 2, 2.5, 1.12),
            matGlass
        ));
        cabGlass.position.set(towerX, deckY + 0.14 * S + cabH * 0.5, towerZ);
        animGroup.add(cabGlass);

        const cabRoofY = deckY + 0.14 * S + cabH;
        const cabRoof = markNamedPart(makeMesh(
            'control_tower_roof',
            bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.42 * S, 0.22 * S, L.towerD + 0.42 * S, 0.05 * S, 2, 2.45)),
            matTrim
        ));
        cabRoof.position.set(towerX, cabRoofY + 0.08 * S, towerZ);
        animGroup.add(cabRoof);

        const radarPedestal = makeMesh(
            'radar_pedestal',
            makeLatheProfile([[0, 0], [0.22 * S, 0], [0.18 * S, 0.34 * S], [0, 0.36 * S]], 10),
            matSteel
        );
        radarPedestal.position.set(towerX, cabRoofY + 0.16 * S, towerZ);
        animGroup.add(radarPedestal);

        const radarPivot = mountPivotAtLocal('radar_dish_pivot', animGroup, [towerX, cabRoofY + 0.52 * S, towerZ], {
            role: 'radar_spin',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        });
        const dishHub = makeMesh('radar_dish_hub', makeRoundedBox(0.24 * S, 0.20 * S, 0.24 * S, 0.03 * S, 1, 2.5), matTrim);
        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.45, 0.04 * S], [L.rDish, 0.16 * S],
            [L.rDish * 0.96, 0.20 * S], [L.rDish * 0.42, 0.08 * S], [0, 0.05 * S]
        ], 14, [1.25, 1.0, 0.85]);
        const radarDish = markNamedPart(makeMesh('radar_dish_array', dishGeo, matSteel));
        radarDish.position.set(0, 0.18 * S, 0.06 * S);
        radarDish.rotation.x = Math.PI * 0.38;
        radarPivot.add(dishHub, radarDish);
        makeStrutBetween('radar_feed_horn', [0, 0.18 * S, 0.08 * S], [0, 0.34 * S, 0.34 * S], 0.022 * S, matHazard, { parent: radarPivot, embed: 0.02 * S });
        dishGeo.dispose();

        const mastX = towerX + L.towerW * 0.34;
        const mastZ = towerZ - L.towerD * 0.34;
        makeStrutBetween('tower_antenna_mast', [mastX, cabRoofY + 0.14 * S, mastZ], [mastX, cabRoofY + 1.18 * S, mastZ], 0.024 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
        const spireBeacon = makeMesh('tower_obstruction_beacon', makeRoundedBox(0.12 * S, 0.14 * S, 0.12 * S, 0.04 * S, 1, 2.4), matBeacon, false);
        spireBeacon.position.set(mastX, cabRoofY + 1.22 * S, mastZ);
        animGroup.add(spireBeacon);
    }

    // 10. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, floorY, frontWallZ + 0.72 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, floorY + L.hangarH + 0.34 * S, hangarCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.bayOpenW * 0.5 + 0.35 * S, floorY + 1.45 * S, frontWallZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinth, { name: 'col_hangar_apron', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hangarShell, frontPortal], { name: 'col_hangar_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (towerGroup && hasControlTowerAndRadar) {
        const towerBounds = animGroup.getObjectByName('control_tower_shaft');
        const towerRoofObj = animGroup.getObjectByName('control_tower_roof');
        if (towerBounds && towerRoofObj) {
            addAutoCollider([towerBounds, towerRoofObj], { name: 'col_control_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
        }
    }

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