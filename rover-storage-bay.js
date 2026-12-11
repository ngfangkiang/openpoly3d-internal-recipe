// Asset: rover_storage_bay | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi planetary rover storage bay with hollow interior, bi-parting sliding blast doors, side airlock annex, cryo tanks, and optional roof comms/solar rig.

export const meta = {
    id: 'rover_storage_bay',
    name: 'Rover Storage Bay',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'openable_bay_door', 'equippable_sockets'],
    sceneTags: ['building', 'hangar', 'rover', 'storage', 'bay', 'scifi', 'colony', 'rts_base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_ceramic', options: ['nasa_ceramic', 'mars_ochre', 'lunar_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayWidth: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.4, step: 0.3 },
        hasCommsAndSolar: { type: 'boolean', group: 'structure', default: true },
        doorOpenRatio: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 0.85, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ceramic Colony Bay',
            values: { colorway: 'nasa_ceramic', accentColor: '', bayWidth: 5.4, hasCommsAndSolar: true, doorOpenRatio: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sealed Depot',
            values: { colorway: 'lunar_slate', accentColor: '', bayWidth: 4.6, hasCommsAndSolar: false, doorOpenRatio: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Mars Hangar',
            values: { colorway: 'mars_ochre', accentColor: '', bayWidth: 6.4, hasCommsAndSolar: true, doorOpenRatio: 0.75, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Beacon Bay',
            values: { colorway: 'nasa_ceramic', accentColor: '#00E5FF', bayWidth: 5.7, hasCommsAndSolar: true, doorOpenRatio: 0.6, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Open Outpost',
            values: { colorway: 'mars_ochre', accentColor: '#FF9E2C', bayWidth: 5.8, hasCommsAndSolar: false, doorOpenRatio: 0.85, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['planetary_exploration_rover', 'colony_solar_array', 'lunar_comm_relay_tower', 'space_cargo_crate_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_ceramic', 'mars_ochre', 'lunar_slate'], 'nasa_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayWidth = clamp(options.bayWidth, 4.6, 6.4, 5.4);
    const hasCommsAndSolar = options.hasCommsAndSolar !== undefined ? Boolean(options.hasCommsAndSolar) : true;
    const doorOpenRatio = clamp(options.doorOpenRatio, 0.0, 0.85, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bayWidth, hasCommsAndSolar, doorOpenRatio, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nasa_ceramic: {
            hull: '#EAECEF', frame: '#3C444F', plinth: '#747B86',
            hazard: '#E88A25', metal: '#B8C4D0', glow: '#00E5FF', solar: '#244A7C'
        },
        mars_ochre: {
            hull: '#E6D6C3', frame: '#443B38', plinth: '#8C624A',
            hazard: '#D95B26', metal: '#B5BFC8', glow: '#FF9E2C', solar: '#22456E'
        },
        lunar_slate: {
            hull: '#CFD6DF', frame: '#2E3540', plinth: '#666E78',
            hazard: '#E5B23A', metal: '#AEB9C6', glow: '#38E8FF', solar: '#1E3C66'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hullW = bayWidth * S;
    const hullD = 4.6 * S;
    const hullH = 2.95 * S;
    const plinthH = 0.26 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const doorApertureW = hullW * 0.56;
    const doorApertureH = 2.08 * S;
    const sideWallW = (hullW - doorApertureW) * 0.5;
    const annexW = 1.48 * S;
    const annexD = 2.75 * S;
    const annexH = 2.24 * S;

    const L = strictLayout({
        S,
        hullW, hullD, hullH, plinthH, wallBaseY,
        plinthW: hullW + annexW + 1.05 * S,
        plinthD: hullD + 1.45 * S,
        plinthCenterX: annexW * 0.34,
        doorApertureW, doorApertureH, sideWallW,
        leafW: doorApertureW * 0.5 - 0.008 * S,
        leafH: doorApertureH - 0.04 * S,
        leafD: 0.13 * S,
        doorMaxSlide: hullW * 0.18,
        doorZ: hullD * 0.5 - 0.16 * S,
        doorBaseY: wallBaseY + 0.04 * S,
        backWallThick: 0.34 * S,
        roofThick: 0.32 * S,
        roofTopY: wallBaseY + hullH + 0.44 * S,
        annexW, annexD, annexH,
        annexX: hullW * 0.5 + annexW * 0.44,
        annexZ: -0.18 * S,
        rTank: 0.25 * S,
        rWheel: 0.34 * S,
        rDish: 0.56 * S,
        rMast: 0.055 * S,
        rBeacon: 0.095 * S
    });

    const matHull = makeMat('mat_bay_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.46, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_bay_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.36, hdrMetalness: 0.72,
        microKind: 'metal', weathering: 'subtle'
    });
    const matPlinth = makeMat('mat_bay_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matMetal = makeMat('mat_bay_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matHazard = makeMat('mat_bay_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.10
    });
    const matRubber = makeMat('mat_bay_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matSolar = makeMat('mat_bay_solar', 'metal_hardware', {
        color: pal.solar, roughness: 0.18, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_bay_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.28,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_bay_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bay_hull) matByName.mat_bay_hull.color.set(p.hull);
        if (matByName.mat_bay_frame) matByName.mat_bay_frame.color.set(p.frame);
        if (matByName.mat_bay_plinth) matByName.mat_bay_plinth.color.set(p.plinth);
        if (matByName.mat_bay_hazard) matByName.mat_bay_hazard.color.set(p.hazard);
        if (matByName.mat_bay_solar) matByName.mat_bay_solar.color.set(p.solar);
        if (matByName.mat_bay_glow) {
            matByName.mat_bay_glow.color.set(g);
            setDayEmissive(matByName.mat_bay_glow, g, 0.28);
            setNightEmissive(matByName.mat_bay_glow, g, 1.55);
        }
    });

    // ---- 1. Plinth, Drive-In Ramp & Interior Floor Pad ----
    const plinth = markNamedPart(makeMesh(
        'bay_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45),
        matPlinth
    ));
    plinth.position.set(L.plinthCenterX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const rampPts = [
        [-0.08 * S, 0],
        [0.86 * S, 0],
        [0.86 * S, 0.04 * S],
        [0.02 * S, L.plinthH - 0.01 * S],
        [-0.08 * S, L.plinthH - 0.01 * S]
    ];
    const rampGeo = makeBeveledExtrude(rampPts, L.doorApertureW + 0.52 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const driveRamp = markNamedPart(makeMesh('bay_drive_ramp', rampGeo, matFrame));
    driveRamp.position.set(0, 0, L.plinthD * 0.5 - 0.02 * S);
    animGroup.add(driveRamp);

    const floorSlab = makeMesh(
        'bay_interior_floor',
        makeRoundedBox(L.doorApertureW + 0.28 * S, 0.06 * S, L.hullD - 0.18 * S, 0.015 * S, 1, 2.5),
        matRubber
    );
    floorSlab.position.set(0, L.plinthH + 0.02 * S, 0.08 * S);
    animGroup.add(floorSlab);

    // ---- 2. Open-Front Hollow Hangar Shell & Stepped Roof ----
    const hangarGroup = [];
    for (const sgn of [-1, 1]) {
        const wallMesh = markNamedPart(makeMesh(
            `bay_side_wall_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(L.sideWallW, L.hullH, L.hullD, 0.06 * S, 2, 2.45, 0.94),
            matHull
        ));
        wallMesh.position.set(sgn * (L.doorApertureW * 0.5 + L.sideWallW * 0.5), L.wallBaseY + L.hullH * 0.5, 0);
        animGroup.add(wallMesh);
        hangarGroup.push(wallMesh);

        const cheekBumper = makeMesh(
            `bay_door_bumper_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.doorApertureH + 0.10 * S, 0.28 * S, 0.03 * S, 2, 2.5)),
            matHazard
        );
        cheekBumper.position.set(sgn * (L.doorApertureW * 0.5 + 0.09 * S), L.wallBaseY + (L.doorApertureH + 0.10 * S) * 0.5, L.hullD * 0.5 + 0.04 * S);
        animGroup.add(cheekBumper);
    }

    const backWall = markNamedPart(makeMesh(
        'bay_back_bulkhead',
        makeRoundedBox(L.hullW - 0.08 * S, L.hullH - 0.04 * S, L.backWallThick, 0.05 * S, 2, 2.5),
        matHull
    ));
    backWall.position.set(0, L.wallBaseY + (L.hullH - 0.04 * S) * 0.5, -L.hullD * 0.5 + L.backWallThick * 0.5);
    animGroup.add(backWall);
    hangarGroup.push(backWall);

    const headerH = L.hullH - L.doorApertureH;
    const headerLintel = markNamedPart(makeMesh(
        'bay_door_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorApertureW + 0.54 * S, headerH, 0.52 * S, 0.05 * S, 2, 2.45)),
        matFrame
    ));
    headerLintel.position.set(0, L.wallBaseY + L.doorApertureH + headerH * 0.5, L.hullD * 0.5 - 0.12 * S);
    animGroup.add(headerLintel);

    const roofMain = markNamedPart(makeMesh(
        'bay_roof_deck',
        makeRoundedBox(L.hullW + 0.24 * S, L.roofThick, L.hullD + 0.22 * S, 0.07 * S, 2, 2.45, 0.94),
        matHull
    ));
    roofMain.position.set(0, L.wallBaseY + L.hullH + L.roofThick * 0.35, 0);
    animGroup.add(roofMain);
    hangarGroup.push(roofMain);

    const roofCrown = makeMesh(
        'bay_roof_crown',
        makeRoundedBox(L.hullW * 0.78, 0.24 * S, L.hullD * 0.84, 0.06 * S, 2, 2.45, 0.90),
        matFrame
    );
    roofCrown.position.set(0, L.wallBaseY + L.hullH + L.roofThick * 0.82, -0.05 * S);
    animGroup.add(roofCrown);

    // Structural armored exo-ribs wrapping left, top, and right
    const ribTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW + 0.36 * S, 0.16 * S, 0.22 * S, 0.03 * S, 2, 2.5));
    const ribSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.hullH + 0.16 * S, 0.22 * S, 0.03 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const rz = -L.hullD * 0.36 + i * (L.hullD * 0.72 / 3);
        const rTop = makeMesh(`bay_exo_rib_top_${i + 1}`, ribTopGeo, matFrame);
        rTop.position.set(0, L.wallBaseY + L.hullH + L.roofThick * 0.62, rz);
        animGroup.add(rTop);
        for (const sgn of [-1, 1]) {
            const rSide = makeMesh(`bay_exo_rib_${sgn > 0 ? 'l' : 'r'}_${i + 1}`, ribSideGeo, matFrame);
            rSide.position.set(sgn * (L.hullW * 0.5 + 0.05 * S), L.wallBaseY + L.hullH * 0.5, rz);
            animGroup.add(rSide);
        }
    }
    ribTopGeo.dispose();
    ribSideGeo.dispose();

    // ---- 3. Bi-Parting Articulated Blast Doors (Zeroed Pivots + Offset Groups) ----
    const doorLPivot = mountPivotAtLocal('door_l_pivot', animGroup, [L.leafW * 0.5 + 0.008 * S, L.doorBaseY + L.leafH * 0.5, L.doorZ], {
        role: 'bay_door_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.doorMaxSlide] }, defaultOpenRatio: doorOpenRatio
    });
    const doorRPivot = mountPivotAtLocal('door_r_pivot', animGroup, [-(L.leafW * 0.5 + 0.008 * S), L.doorBaseY + L.leafH * 0.5, L.doorZ], {
        role: 'bay_door_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.doorMaxSlide, 0] }, defaultOpenRatio: doorOpenRatio
    });
    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, 0, 0], pos: [doorOpenRatio * L.doorMaxSlide, 0, 0] });
    const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, 0, 0], pos: [-doorOpenRatio * L.doorMaxSlide, 0, 0] });

    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.025 * S, 2, 2.5));
    const doorRibGeo = makeRoundedBox(L.leafW * 0.84, 0.14 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    const doorSeamGeo = makeRoundedBox(0.08 * S, L.leafH * 0.86, 0.07 * S, 0.015 * S, 1, 2.5);

    const doorLMesh = markNamedPart(makeMesh('bay_door_leaf_l', leafGeo, matFrame));
    const doorRMesh = markNamedPart(makeMesh('bay_door_leaf_r', leafGeo, matFrame));
    doorLOffset.add(doorLMesh);
    doorROffset.add(doorRMesh);

    for (const [host, tag, sgn] of [[doorLOffset, 'l', 1], [doorROffset, 'r', -1]]) {
        for (const [ri, ry] of [[-0.58 * S], [0.58 * S]].map((v, idx) => [idx + 1, v[0]])) {
            const bar = makeMesh(`door_rib_${tag}_${ri}`, doorRibGeo, matMetal);
            bar.position.set(0, ry, L.leafD * 0.5 + 0.015 * S);
            host.add(bar);
        }
        const seam = makeMesh(`door_lock_bar_${tag}`, doorSeamGeo, matHazard);
        seam.position.set(-sgn * (L.leafW * 0.5 - 0.06 * S), 0, L.leafD * 0.5 + 0.018 * S);
        host.add(seam);
    }
    leafGeo.dispose();
    doorRibGeo.dispose();
    doorSeamGeo.dispose();

    // ---- 4. Interior Rover Bay Details (Wheel Rails, Charging Dock, Spare Wheels, Lamps) ----
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.09 * S, L.hullD - 0.85 * S, 0.02 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`bay_wheel_guide_${sgn > 0 ? 'l' : 'r'}`, railGeo, matMetal);
        rail.position.set(sgn * (L.doorApertureW * 0.30), L.plinthH + 0.07 * S, 0.06 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const dockZ = -L.hullD * 0.5 + L.backWallThick + 0.24 * S;
    const chargeDock = markNamedPart(makeMesh(
        'bay_charge_dock',
        makeRoundedBox(1.18 * S, 1.38 * S, 0.44 * S, 0.05 * S, 2, 2.5),
        matFrame
    ));
    chargeDock.position.set(0, L.plinthH + 0.72 * S, dockZ);
    animGroup.add(chargeDock);

    const dockGlowBar = makeMesh('bay_charge_glow_bar', makeRoundedBox(0.76 * S, 0.14 * S, 0.06 * S, 0.02 * S, 1, 2.5), matGlow, false);
    dockGlowBar.position.set(0, L.plinthH + 1.18 * S, dockZ + 0.22 * S);
    animGroup.add(dockGlowBar);

    const cablePts = [
        [0.48 * S, L.plinthH + 0.96 * S, dockZ + 0.18 * S],
        [0.68 * S, L.plinthH + 0.64 * S, dockZ + 0.36 * S],
        [0.54 * S, L.plinthH + 0.26 * S, dockZ + 0.54 * S],
        [0.32 * S, L.plinthH + 0.08 * S, dockZ + 0.42 * S]
    ];
    const chargeCable = makeMesh('bay_charge_umbilical', makeTaperedTube(cablePts, 0.036 * S, 14, 8), matRubber);
    animGroup.add(chargeCable);

    const rackX = -(L.doorApertureW * 0.5 - 0.28 * S);
    const spareRack = makeMesh('bay_spare_rack', makeRoundedBox(0.42 * S, 0.86 * S, 1.38 * S, 0.03 * S, 2, 2.5), matMetal);
    spareRack.position.set(rackX, L.plinthH + 0.46 * S, -0.42 * S);
    animGroup.add(spareRack);

    const wheelProfile = [
        [0, -0.10 * S], [L.rWheel * 0.85, -0.10 * S], [L.rWheel, -0.07 * S],
        [L.rWheel, 0.07 * S], [L.rWheel * 0.85, 0.10 * S], [0, 0.10 * S]
    ];
    const spareWheelGeo = makeLatheProfile(wheelProfile, 14);
    for (const [wi, wz] of [[1, -0.74 * S], [2, -0.08 * S]]) {
        const sw = makeMesh(`bay_spare_wheel_${wi}`, spareWheelGeo, matRubber);
        sw.position.set(rackX + 0.08 * S, L.plinthH + 0.58 * S, wz);
        sw.rotation.z = Math.PI * 0.5;
        animGroup.add(sw);
    }
    spareWheelGeo.dispose();

    const lampGeo = makeRoundedBox(0.92 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    for (const [li, lz] of [[1, 0.65 * S], [2, -0.65 * S]]) {
        const lamp = makeMesh(`bay_interior_lamp_${li}`, lampGeo, matGlow, false);
        lamp.position.set(0, L.wallBaseY + L.hullH - 0.12 * S, lz);
        animGroup.add(lamp);
    }
    lampGeo.dispose();

    // ---- 5. Hero Asymmetric Control & Airlock Annex (+X Side) ----
    const annexHull = markNamedPart(makeMesh(
        'bay_control_annex',
        makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.06 * S, 2, 2.45, 0.94),
        matHull
    ));
    annexHull.position.set(L.annexX, L.wallBaseY + L.annexH * 0.5, L.annexZ);
    animGroup.add(annexHull);

    const annexRoof = makeMesh(
        'bay_annex_roof',
        makeRoundedBox(L.annexW + 0.14 * S, 0.20 * S, L.annexD + 0.14 * S, 0.04 * S, 2, 2.5),
        matFrame
    );
    annexRoof.position.set(L.annexX, L.wallBaseY + L.annexH + 0.06 * S, L.annexZ);
    animGroup.add(annexRoof);

    const viewFrame = markNamedPart(makeMesh(
        'annex_viewport_frame',
        makeRecessedPanel(0.92 * S, 0.64 * S, 0.18 * S, 0.09 * S, 0.11 * S, 0.018 * S),
        matFrame
    ));
    viewFrame.position.set(L.annexX + 0.02 * S, L.wallBaseY + 1.38 * S, L.annexZ + L.annexD * 0.5 + 0.01 * S);
    animGroup.add(viewFrame);

    const viewGlow = makeMesh('annex_console_glow', makeRoundedBox(0.70 * S, 0.42 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    viewGlow.position.set(L.annexX + 0.02 * S, L.wallBaseY + 1.38 * S, L.annexZ + L.annexD * 0.5 - 0.01 * S);
    animGroup.add(viewGlow);

    const viewGlass = makeMesh('annex_viewport_glass', makeRoundedBox(0.74 * S, 0.46 * S, 0.03 * S, 0.01 * S, 1, 2.5), matGlass, false);
    viewGlass.position.set(L.annexX + 0.02 * S, L.wallBaseY + 1.38 * S, L.annexZ + L.annexD * 0.5 + 0.05 * S);
    animGroup.add(viewGlass);

    const airlockHatch = markNamedPart(makeMesh(
        'annex_airlock_hatch',
        makeRecessedPanel(0.20 * S, 1.56 * S, 0.94 * S, 0.09 * S, 0.12 * S, 0.018 * S, { upAxis: '+x' }),
        matFrame
    ));
    airlockHatch.position.set(L.annexX + L.annexW * 0.5 + 0.02 * S, L.wallBaseY + 0.84 * S, L.annexZ);
    animGroup.add(airlockHatch);

    const airlockStep = makeMesh('annex_airlock_step', makeRoundedBox(0.36 * S, 0.12 * S, 1.06 * S, 0.02 * S, 1, 2.5), matHazard);
    airlockStep.position.set(L.annexX + L.annexW * 0.5 + 0.20 * S, L.plinthH + 0.05 * S, L.annexZ);
    animGroup.add(airlockStep);

    // ---- 6. Cryo Tank & Manifold Rack (-X Side) ----
    const tankX = -(L.hullW * 0.5 + L.rTank + 0.14 * S);
    const tankProfile = [
        [0, -0.78 * S], [L.rTank * 0.72, -0.76 * S], [L.rTank, -0.62 * S],
        [L.rTank, 0.62 * S], [L.rTank * 0.72, 0.76 * S], [0, 0.78 * S]
    ];
    const tankGeo = makeLatheProfile(tankProfile, 14);
    for (const [ti, ty] of [[1, L.plinthH + 0.54 * S], [2, L.plinthH + 1.18 * S]]) {
        const tank = markNamedPart(makeMesh(`bay_cryo_tank_${ti}`, tankGeo, matMetal));
        tank.position.set(tankX, ty, -0.25 * S);
        tank.rotation.x = Math.PI * 0.5;
        animGroup.add(tank);
    }
    tankGeo.dispose();

    const cradleGeo = makeRoundedBox(0.56 * S, 1.48 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    for (const [ci, cz] of [[1, -0.74 * S], [2, 0.24 * S]]) {
        const cradle = makeMesh(`bay_tank_cradle_${ci}`, cradleGeo, matFrame);
        cradle.position.set(tankX + 0.08 * S, L.plinthH + 0.74 * S, cz);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    for (const [pi, py] of [[1, L.plinthH + 0.54 * S], [2, L.plinthH + 1.18 * S]]) {
        makeStrutBetween(
            `bay_tank_pipe_${pi}`,
            [tankX, py, -0.96 * S],
            [-(L.hullW * 0.5 - 0.04 * S), py, -0.96 * S],
            0.042 * S, matHazard, { parent: animGroup, embed: 0.04 * S }
        );
    }

    // ---- 7. Back-3/4 Mechanical Detail (-Z Bulkhead) ----
    const rearVent = markNamedPart(makeMesh(
        'bay_rear_exhaust_vent',
        makeRecessedPanel(1.68 * S, 0.94 * S, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearVent.position.set(0.45 * S, L.wallBaseY + 1.65 * S, -L.hullD * 0.5 - 0.04 * S);
    animGroup.add(rearVent);

    const rearPowerBox = markNamedPart(makeMesh(
        'bay_rear_power_box',
        makeRoundedBox(1.12 * S, 1.24 * S, 0.42 * S, 0.04 * S, 2, 2.5),
        matFrame
    ));
    rearPowerBox.position.set(-L.hullW * 0.28, L.plinthH + 0.62 * S, -L.hullD * 0.5 - 0.16 * S);
    animGroup.add(rearPowerBox);

    for (const [ci, cx] of [[1, -L.hullW * 0.16], [2, -L.hullW * 0.38]]) {
        const pipePts = [
            [cx, L.plinthH + 1.20 * S, -L.hullD * 0.5 - 0.14 * S],
            [cx, L.wallBaseY + L.hullH - 0.22 * S, -L.hullD * 0.5 - 0.14 * S],
            [cx, L.wallBaseY + L.hullH - 0.22 * S, -L.hullD * 0.5 + 0.10 * S]
        ];
        animGroup.add(makeMesh(`bay_rear_conduit_${ci}`, makeTaperedTube(pipePts, 0.046 * S, 12, 8), matMetal));
    }

    // ---- 8. Roof Vent Pods, Front Header Beacons & Plinth Bollards ----
    const ventPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.34 * S, 0.92 * S, 0.05 * S, 2, 2.5));
    for (const [vi, vx] of [[1, L.hullW * 0.24], [2, -L.hullW * 0.24]]) {
        const vp = makeMesh(`bay_roof_vent_${vi}`, ventPodGeo, matMetal);
        vp.position.set(vx, L.roofTopY + 0.08 * S, -0.72 * S);
        animGroup.add(vp);
    }
    ventPodGeo.dispose();

    const beaconBaseGeo = makeRoundedBox(0.24 * S, 0.18 * S, 0.20 * S, 0.03 * S, 1, 2.5);
    const beaconLensGeo = makeLatheProfile([
        [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.09 * S], [L.rBeacon * 0.65, 0.15 * S], [0, 0.16 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const bx = sgn * (L.doorApertureW * 0.5 + 0.16 * S);
        const by = L.wallBaseY + L.hullH - 0.12 * S;
        const bz = L.hullD * 0.5 + 0.08 * S;
        const bb = makeMesh(`bay_beacon_housing_${sgn > 0 ? 'l' : 'r'}`, beaconBaseGeo, matFrame);
        bb.position.set(bx, by, bz);
        const bl = makeMesh(`bay_beacon_lens_${sgn > 0 ? 'l' : 'r'}`, beaconLensGeo, matGlow, false);
        bl.position.set(bx, by + 0.08 * S, bz);
        animGroup.add(bb, bl);
    }
    beaconBaseGeo.dispose();
    beaconLensGeo.dispose();

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.09 * S, 0.36 * S], [0.06 * S, 0.42 * S], [0, 0.42 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const bol = makeMesh(`bay_plinth_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matHazard);
        bol.position.set(sgn * (L.doorApertureW * 0.5 + 0.44 * S), L.plinthH - 0.01 * S, L.plinthD * 0.5 - 0.28 * S);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // ---- 9. Optional Comms Dish Mast, Roof Solar Array & Floodlight Stanchions ----
    if (hasCommsAndSolar) {
        const mastBaseX = L.annexX;
        const mastBaseY = L.wallBaseY + L.annexH + 0.14 * S;
        const mastBaseZ = L.annexZ - 0.35 * S;
        const mastTopY = mastBaseY + 1.55 * S;

        makeStrutBetween('comms_mast_pole', [mastBaseX, mastBaseY - 0.04 * S, mastBaseZ], [mastBaseX, mastTopY, mastBaseZ], L.rMast, matMetal, { parent: animGroup, embed: 0.04 * S });
        const dishHub = makeMesh('comms_dish_hub', makeRoundedBox(0.24 * S, 0.24 * S, 0.28 * S, 0.04 * S, 2, 2.5), matFrame);
        dishHub.position.set(mastBaseX, mastTopY, mastBaseZ);
        animGroup.add(dishHub);

        const dishProfile = [
            [0, 0], [L.rDish * 0.35, 0.03 * S], [L.rDish * 0.72, 0.11 * S],
            [L.rDish, 0.24 * S], [L.rDish * 0.96, 0.27 * S],
            [L.rDish * 0.68, 0.15 * S], [L.rDish * 0.30, 0.07 * S], [0, 0.05 * S]
        ];
        const dishMesh = markNamedPart(makeMesh('comms_parabolic_dish', makeLatheProfile(dishProfile, 16), matHull));
        dishMesh.position.set(mastBaseX, mastTopY + 0.06 * S, mastBaseZ + 0.14 * S);
        dishMesh.rotation.set(Math.PI * 0.34, 0.28, 0);
        animGroup.add(dishMesh);

        const feedTip = makeMesh('comms_dish_feed', makeLatheProfile([[0, 0], [0.045 * S, 0], [0.035 * S, 0.32 * S], [0, 0.34 * S]], 10), matHazard);
        feedTip.position.set(mastBaseX + 0.08 * S, mastTopY + 0.22 * S, mastBaseZ + 0.32 * S);
        feedTip.rotation.set(Math.PI * 0.34, 0.28, 0);
        animGroup.add(feedTip);

        // Tilted Roof Solar Array (-X side of roof crown)
        const solarX = -L.hullW * 0.18;
        const solarY = L.roofTopY + 0.42 * S;
        const solarZ = 0.56 * S;
        const solarFrame = markNamedPart(makeMesh('roof_solar_frame', makeRoundedBox(1.86 * S, 0.08 * S, 1.12 * S, 0.025 * S, 2, 2.5), matMetal));
        solarFrame.position.set(solarX, solarY, solarZ);
        solarFrame.rotation.x = 0.28;
        animGroup.add(solarFrame);

        const solarCellGeo = makeRoundedBox(0.84 * S, 0.04 * S, 0.98 * S, 0.01 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const cell = makeMesh(`roof_solar_panel_${sgn > 0 ? 'l' : 'r'}`, solarCellGeo, matSolar);
            cell.position.set(solarX + sgn * 0.45 * S, solarY + 0.04 * S, solarZ + 0.01 * S);
            cell.rotation.x = 0.28;
            animGroup.add(cell);
        }
        solarCellGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`solar_strut_f_${sgn > 0 ? 'l' : 'r'}`, [solarX + sgn * 0.72 * S, L.roofTopY - 0.04 * S, solarZ + 0.34 * S], [solarX + sgn * 0.72 * S, solarY - 0.08 * S, solarZ + 0.34 * S], 0.032 * S, matFrame, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`solar_strut_b_${sgn > 0 ? 'l' : 'r'}`, [solarX + sgn * 0.72 * S, L.roofTopY - 0.04 * S, solarZ - 0.34 * S], [solarX + sgn * 0.72 * S, solarY + 0.08 * S, solarZ - 0.34 * S], 0.032 * S, matFrame, { parent: animGroup, embed: 0.03 * S });
        }

        // Front Roof Floodlight Stanchions
        const floodHeadGeo = makeRoundedBox(0.46 * S, 0.16 * S, 0.22 * S, 0.03 * S, 2, 2.5);
        const floodLensGeo = makeRoundedBox(0.36 * S, 0.10 * S, 0.04 * S, 0.01 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const fx = sgn * (L.doorApertureW * 0.34);
            const fz = L.hullD * 0.5 - 0.14 * S;
            makeStrutBetween(`flood_post_${sgn > 0 ? 'l' : 'r'}`, [fx, L.wallBaseY + L.hullH + 0.08 * S, fz], [fx, L.roofTopY + 0.34 * S, fz + 0.18 * S], 0.034 * S, matFrame, { parent: animGroup, embed: 0.04 * S });
            const fh = makeMesh(`flood_head_${sgn > 0 ? 'l' : 'r'}`, floodHeadGeo, matFrame);
            fh.position.set(fx, L.roofTopY + 0.38 * S, fz + 0.22 * S);
            fh.rotation.x = 0.34;
            const fl = makeMesh(`flood_lens_${sgn > 0 ? 'l' : 'r'}`, floodLensGeo, matGlow, false);
            fl.position.set(fx, L.roofTopY + 0.34 * S, fz + 0.32 * S);
            fl.rotation.x = 0.34;
            animGroup.add(fh, fl);
        }
        floodHeadGeo.dispose();
        floodLensGeo.dispose();
    }

    // ---- 10. 512px Surface Decals (Header Sign, Blast Door Stencil, Rear Plate) ----
    const headerDecalMat = makeCanvasDecal('mat_bay_header_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        for (let sx = -40; sx < 84; sx += 24) {
            ctx.beginPath();
            ctx.moveTo(sx, h); ctx.lineTo(sx + 14, h); ctx.lineTo(sx + 38, 0); ctx.lineTo(sx + 24, 0);
            ctx.closePath(); ctx.fill();
        }
        for (let sx = w - 84; sx < w + 40; sx += 24) {
            ctx.beginPath();
            ctx.moveTo(sx, h); ctx.lineTo(sx + 14, h); ctx.lineTo(sx + 38, 0); ctx.lineTo(sx + 24, 0);
            ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY-04 // ROVER', w * 0.5, h * 0.52, w * 0.64);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.14 });
    mountSurfaceDecal('bay_header_sign_decal', headerLintel, headerDecalMat, [Math.min(L.doorApertureW * 0.72, 2.2 * S), 0.52 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const doorStencilMat = makeCanvasDecal('mat_bay_door_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 14;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.5, h * 0.44, w * 0.68);
        ctx.fillStyle = '#E8EDF2';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('AIRLOCK', w * 0.5, h * 0.76, w * 0.74);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('bay_door_stencil_decal', doorLMesh, doorStencilMat, [0.58 * S, 0.58 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: doorLOffset
    });

    const rearPlateMat = makeCanvasDecal('mat_bay_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#222830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(28, 30, w - 56, 36);
        ctx.fillStyle = '#1C2026';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AUX POWER', w * 0.5, 48, w - 68);
        ctx.fillStyle = '#D8E0E8';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('480V DC BUS', w * 0.5, 130, w - 60);
        ctx.fillText('UNIT R-04', w * 0.5, 185, w - 60);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.20 });
    mountSurfaceDecal('bay_rear_plate_decal', rearPowerBox, rearPlateMat, [0.64 * S, 0.64 * S], {
        face: '-z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // ---- 11. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.hullD * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY + 0.04 * S, -0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.plinthH + 0.05 * S, 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('pipe_port_rear', animGroup, [-L.hullW * 0.28, L.plinthH + 0.85 * S, -L.hullD * 0.5 - 0.37 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinth, { name: 'col_bay_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(hangarGroup, { name: 'col_bay_hangar', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(annexHull, { name: 'col_bay_annex', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}