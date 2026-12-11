// Asset: site_office_container | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Modular vinyl-chibi construction site office container with optional 2-story stacked unit & exterior steel stairs.
// Features corrugated steel ribs, recessed entry/windows, HVAC condenser, 512px safety signage, and night office glow.

export const meta = {
    id: 'site_office_container',
    name: 'Site Office Container',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'container', 'site_office', 'construction', 'modular', 'rts_base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_blue', options: ['safety_blue', 'hazard_amber', 'contractor_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        stories: { type: 'number', group: 'structure', default: 1, min: 1, max: 2, step: 1 },
        hasAcAndSafetyKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blue Site HQ', values: { colorway: 'safety_blue', accentColor: '', footprintWidth: 5.2, stories: 1, hasAcAndSafetyKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Unit', values: { colorway: 'contractor_olive', accentColor: '', footprintWidth: 4.4, stories: 1, hasAcAndSafetyKit: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Double-Stack HQ', values: { colorway: 'hazard_amber', accentColor: '', footprintWidth: 6.0, stories: 2, hasAcAndSafetyKit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Office', values: { colorway: 'safety_blue', accentColor: '#FF9E2C', footprintWidth: 5.2, stories: 2, hasAcAndSafetyKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Twin Stack', values: { colorway: 'contractor_olive', accentColor: '#00E5FF', footprintWidth: 5.6, stories: 2, hasAcAndSafetyKit: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['construction_portable_generator', 'site_barrier_gate_booth', 'modular_storage_container', 'construction_light_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_blue', 'hazard_amber', 'contractor_olive'], 'safety_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.4, 6.0, 5.2);
    const stories = clampInt(options.stories, 1, 2, 1);
    const hasAcAndSafetyKit = options.hasAcAndSafetyKit !== undefined ? Boolean(options.hasAcAndSafetyKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, stories, hasAcAndSafetyKit, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_blue: { body: '#2F6FD6', frame: '#363E4A', hazard: '#F2B705', pad: '#7A828E', glow: '#FF9E2C', beacon: '#FF9E2C' },
        hazard_amber: { body: '#D98829', frame: '#343A44', hazard: '#2B3038', pad: '#767D87', glow: '#FFBE42', beacon: '#FF5722' },
        contractor_olive: { body: '#4A6B52', frame: '#32383F', hazard: '#E6B84C', pad: '#787E84', glow: '#FF9E2C', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_blue;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const stairExtraW = stories === 2 ? 1.45 : 0.0;
    const L = strictLayout({
        S,
        stories,
        hasAcAndSafetyKit,
        contW: footprintWidth * S,
        contH: 2.55 * S,
        contD: 2.55 * S,
        pierH: 0.14 * S,
        plinthW: (footprintWidth + 1.35 + stairExtraW) * S,
        plinthH: 0.22 * S,
        plinthD: 4.15 * S,
        plinthShiftX: stories === 2 ? -0.62 * S : 0,
        frameThick: 0.16 * S,
        doorX: -footprintWidth * 0.28 * S,
        roofDeckY1: (0.22 + 0.14 + 2.55) * S,
        upperBaseY: (0.22 + 0.14 + 2.55 + 0.06) * S
    });

    const matBody = makeMat('mat_cont_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_cont_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_cont_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_cont_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matHazard = makeMat('mat_cont_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.48, metalness: 0.06
    });
    const matPad = makeMat('mat_cont_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.88, metalness: 0.02
    });
    const matWood = makeMat('mat_cont_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02
    });
    const matCone = makeMat('mat_cont_cone', 'cloth_accent', {
        color: '#E85D2A', roughness: 0.46, metalness: 0.04
    });
    const matWindow = makeMat('mat_cont_window', 'emissive_core', {
        color: nightMode ? glowHex : '#8FD3F4',
        roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: '#8FD3F4', dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_cont_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.10, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_blue;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.beacon);
        const isNight = Boolean(applied.nightMode);
        if (matByName.mat_cont_body) matByName.mat_cont_body.color.set(p.body);
        if (matByName.mat_cont_frame) matByName.mat_cont_frame.color.set(p.frame);
        if (matByName.mat_cont_hazard) matByName.mat_cont_hazard.color.set(p.hazard);
        if (matByName.mat_cont_pad) matByName.mat_cont_pad.color.set(p.pad);
        if (matByName.mat_cont_window) {
            matByName.mat_cont_window.color.set(isNight ? g : '#8FD3F4');
            setDayEmissive(matByName.mat_cont_window, '#8FD3F4', 0.18);
            setNightEmissive(matByName.mat_cont_window, g, 1.55);
        }
        if (matByName.mat_cont_beacon) {
            matByName.mat_cont_beacon.color.set(b);
            setDayEmissive(matByName.mat_cont_beacon, b, 0.35);
            setNightEmissive(matByName.mat_cont_beacon, b, 1.85);
        }
    });

    const smoothVal = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.45;

    // 1. Concrete Diorama Pad & Leveling Piers
    const plinth = markNamedPart(makeMesh(
        'site_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, smoothVal),
        matPad
    ));
    plinth.position.set(L.plinthShiftX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pierGeo = makeRoundedBox(0.36 * S, L.pierH + 0.04 * S, 0.36 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`site_pier_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matDarkIron);
            pier.position.set(sx * (L.contW * 0.45), L.plinthH + L.pierH * 0.5 - 0.01 * S, sz * (L.contD * 0.44));
            animGroup.add(pier);
        }
    }
    pierGeo.dispose();

    const lowerBaseY = L.plinthH + L.pierH - 0.02 * S;

    // Helper inside buildAsset to build a complete container module shell + frame + corrugated ribs
    const buildContainerModule = (tag, baseY, w, h, d, offsetX, skipDoorZone) => {
        const hull = markNamedPart(makeMesh(
            `office_hull_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(w, h, d, 0.05 * S, 2, 2.5)),
            matBody
        ));
        hull.position.set(offsetX, baseY + h * 0.5, 0);
        animGroup.add(hull);

        // Top & bottom longitudinal steel header rails
        const railLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(w + 0.08 * S, L.frameThick, L.frameThick, 0.025 * S, 1, 2.55));
        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const rail = makeMesh(`frame_long_${tag}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, railLongGeo, matFrame);
                rail.position.set(offsetX, baseY + h * 0.5 + sy * (h * 0.5 - L.frameThick * 0.35), sz * (d * 0.5 - L.frameThick * 0.25));
                animGroup.add(rail);
            }
        }
        railLongGeo.dispose();

        // Side end transverse rails
        const railSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.frameThick, d + 0.08 * S, 0.025 * S, 1, 2.55));
        for (const sy of [-1, 1]) {
            for (const sx of [-1, 1]) {
                const sRail = makeMesh(`frame_end_${tag}_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'r' : 'l'}`, railSideGeo, matFrame);
                sRail.position.set(offsetX + sx * (w * 0.5 - L.frameThick * 0.25), baseY + h * 0.5 + sy * (h * 0.5 - L.frameThick * 0.35), 0);
                animGroup.add(sRail);
            }
        }
        railSideGeo.dispose();

        // 4 Heavy ISO Corner Posts + 8 Twist-Lock Castings
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick * 1.15, h + 0.04 * S, L.frameThick * 1.15, 0.03 * S, 1, 2.55));
        const castGeo = makeRoundedBox(L.frameThick * 1.38, L.frameThick * 1.38, L.frameThick * 1.38, 0.025 * S, 1, 2.55);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`corner_post_${tag}_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matFrame);
                post.position.set(offsetX + sx * (w * 0.5 - L.frameThick * 0.22), baseY + h * 0.5, sz * (d * 0.5 - L.frameThick * 0.22));
                animGroup.add(post);

                for (const sy of [-1, 1]) {
                    const cast = makeMesh(`corner_cast_${tag}_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, castGeo, matDarkIron);
                    cast.position.set(offsetX + sx * (w * 0.5 - L.frameThick * 0.20), baseY + h * 0.5 + sy * (h * 0.5 - L.frameThick * 0.28), sz * (d * 0.5 - L.frameThick * 0.20));
                    animGroup.add(cast);
                }
            }
        }
        postGeo.dispose();
        castGeo.dispose();

        // Corrugated vertical steel ribs along front (+Z) and back (-Z)
        const ribCount = Math.max(8, Math.round(w / (0.42 * S)));
        const ribGeo = makeRoundedBox(0.08 * S, h - L.frameThick * 2.1, 0.06 * S, 0.018 * S, 1, 2.5);
        for (let i = 0; i < ribCount; i++) {
            const rx = offsetX - w * 0.43 + (i / (ribCount - 1)) * (w * 0.86);
            // Back ribs always full coverage for rich back_34 view
            const backRib = makeMesh(`rib_back_${tag}_${i}`, ribGeo, matBody);
            backRib.position.set(rx, baseY + h * 0.5, -(d * 0.5 + 0.015 * S));
            animGroup.add(backRib);

            // Front ribs skip door opening zone if lower story
            if (!(skipDoorZone && Math.abs(rx - L.doorX) < 0.62 * S)) {
                const frontRib = makeMesh(`rib_front_${tag}_${i}`, ribGeo, matBody);
                frontRib.position.set(rx, baseY + h * 0.5, d * 0.5 + 0.015 * S);
                animGroup.add(frontRib);
            }
        }
        ribGeo.dispose();

        // Roof transverse corrugation ribs for crisp top_down view
        const roofRibCount = Math.max(6, Math.round(w / (0.62 * S)));
        const roofRibGeo = makeRoundedBox(0.11 * S, 0.055 * S, d - L.frameThick * 2.1, 0.016 * S, 1, 2.5);
        for (let i = 0; i < roofRibCount; i++) {
            const rx = offsetX - w * 0.42 + (i / (roofRibCount - 1)) * (w * 0.84);
            const rRib = makeMesh(`rib_roof_${tag}_${i}`, roofRibGeo, matBody);
            rRib.position.set(rx, baseY + h + 0.015 * S, 0);
            animGroup.add(rRib);
        }
        roofRibGeo.dispose();

        return hull;
    };

    const lowerHull = buildContainerModule('lower', lowerBaseY, L.contW, L.contH, L.contD, 0, true);

    // 2. Front Recessed Personnel Entry Door + 2-Step Steel Stoop
    const doorFrame = markNamedPart(makeMesh(
        'office_front_door_frame',
        makeRecessedPanel(1.06 * S, 2.02 * S, 0.24 * S, 0.09 * S, 0.18 * S, 0.02 * S),
        matFrame
    ));
    doorFrame.position.set(L.doorX, lowerBaseY + 1.04 * S, L.contD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('office_front_door_leaf', makeRoundedBox(0.84 * S, 1.84 * S, 0.06 * S, 0.015 * S, 1, 2.5), matSteel);
    doorLeaf.position.set(L.doorX, lowerBaseY + 1.04 * S, L.contD * 0.5 + 0.02 * S);
    const doorVisionGlass = makeMesh('office_door_vision_glass', makeRoundedBox(0.28 * S, 0.54 * S, 0.04 * S, 0.012 * S, 1, 2.5), matWindow, false);
    doorVisionGlass.position.set(L.doorX + 0.14 * S, lowerBaseY + 1.38 * S, L.contD * 0.5 + 0.045 * S);
    const doorHandle = makeMesh('office_door_handle', makeRoundedBox(0.05 * S, 0.22 * S, 0.08 * S, 0.012 * S, 1, 2.5), matDarkIron);
    doorHandle.position.set(L.doorX - 0.28 * S, lowerBaseY + 0.98 * S, L.contD * 0.5 + 0.08 * S);
    animGroup.add(doorLeaf, doorVisionGlass, doorHandle);

    // Non-overlapping entry stoop steps grounded on plinth
    const stoopTop = makeMesh('entry_stoop_top', makeRoundedBox(1.18 * S, 0.14 * S, 0.52 * S, 0.02 * S, 1, 2.5), matDarkIron);
    stoopTop.position.set(L.doorX, L.plinthH + 0.07 * S, L.contD * 0.5 + 0.28 * S);
    const stoopFront = makeMesh('entry_stoop_front', makeRoundedBox(1.12 * S, 0.08 * S, 0.30 * S, 0.018 * S, 1, 2.5), matSteel);
    stoopFront.position.set(L.doorX, L.plinthH + 0.04 * S, L.contD * 0.5 + 0.68 * S);
    animGroup.add(stoopTop, stoopFront);

    // 3. Recessed Office Windows with Mullions & Sills (Front +Z, Back -Z, and Left -X)
    const addOfficeWindow = (name, x, y, z, rotY, w, h) => {
        const frame = markNamedPart(makeMesh(
            `${name}_frame`,
            makeRecessedPanel(w, h, 0.18 * S, 0.075 * S, 0.12 * S, 0.016 * S),
            matFrame
        ));
        frame.position.set(x, y, z);
        frame.rotation.y = rotY;
        const nX = Math.sin(rotY);
        const nZ = Math.cos(rotY);

        const glass = makeMesh(`${name}_glass`, makeRoundedBox(w - 0.16 * S, h - 0.16 * S, 0.04 * S, 0.01 * S, 1, 2.5), matWindow, false);
        glass.position.set(x + nX * 0.01 * S, y, z + nZ * 0.01 * S);
        glass.rotation.y = rotY;

        const mullion = makeMesh(`${name}_mullion`, makeRoundedBox(0.055 * S, h - 0.14 * S, 0.06 * S, 0.01 * S, 1, 2.5), matFrame);
        mullion.position.set(x + nX * 0.045 * S, y, z + nZ * 0.045 * S);
        mullion.rotation.y = rotY;

        const sill = makeMesh(`${name}_sill`, makeRoundedBox(w + 0.12 * S, 0.08 * S, 0.24 * S, 0.018 * S, 1, 2.5), matSteel);
        sill.position.set(x + nX * 0.05 * S, y - h * 0.5 - 0.03 * S, z + nZ * 0.05 * S);
        sill.rotation.y = rotY;

        animGroup.add(frame, glass, mullion, sill);
    };

    const winY1 = lowerBaseY + 1.44 * S;
    addOfficeWindow('win_front_1', L.contW * 0.08, winY1, L.contD * 0.5 + 0.05 * S, 0, 1.18 * S, 0.94 * S);
    addOfficeWindow('win_front_2', L.contW * 0.34, winY1, L.contD * 0.5 + 0.05 * S, 0, 1.02 * S, 0.94 * S);
    addOfficeWindow('win_back_1', -L.contW * 0.22, winY1, -(L.contD * 0.5 + 0.05 * S), Math.PI, 1.18 * S, 0.94 * S);
    addOfficeWindow('win_back_2', L.contW * 0.22, winY1, -(L.contD * 0.5 + 0.05 * S), Math.PI, 1.18 * S, 0.94 * S);
    addOfficeWindow('win_left_1', -(L.contW * 0.5 + 0.05 * S), winY1, 0, -Math.PI * 0.5, 1.10 * S, 0.94 * S);

    // 4. Right End (+X) Authentic Shipping Container Locking Bars & Electrical Panel (Back-3/4 Polish)
    const lockBarGeo = makeRoundedBox(0.055 * S, L.contH - 0.42 * S, 0.055 * S, 0.014 * S, 1, 2.5);
    for (const [bi, bz] of [[1, -0.42 * S], [2, 0.42 * S]]) {
        const bar = makeMesh(`cargo_lock_bar_${bi}`, lockBarGeo, matSteel);
        bar.position.set(L.contW * 0.5 + 0.05 * S, lowerBaseY + L.contH * 0.5, bz);
        animGroup.add(bar);
    }
    lockBarGeo.dispose();

    const elecBox = markNamedPart(makeMesh(
        'elec_panel_box',
        makeRecessedPanel(0.56 * S, 0.76 * S, 0.22 * S, 0.055 * S, 0.08 * S, 0.016 * S),
        matSteel
    ));
    elecBox.position.set(L.contW * 0.36, lowerBaseY + 1.25 * S, -(L.contD * 0.5 + 0.10 * S));
    elecBox.rotation.y = Math.PI;
    animGroup.add(elecBox);
    makeStrutBetween(
        'elec_conduit_pipe',
        [L.contW * 0.36, lowerBaseY + 0.90 * S, -(L.contD * 0.5 + 0.12 * S)],
        [L.contW * 0.36, L.plinthH, -(L.contD * 0.5 + 0.12 * S)],
        0.032 * S,
        matDarkIron,
        { parent: animGroup, embed: 0.03 * S }
    );

    // 5. Header Signboard + 512px Canvas Decals
    const signBoard = markNamedPart(makeMesh(
        'site_header_sign_plate',
        makeRoundedBox(2.25 * S, 0.42 * S, 0.10 * S, 0.025 * S, 1, 2.5),
        matFrame
    ));
    signBoard.position.set(L.contW * 0.16, lowerBaseY + L.contH + 0.20 * S, L.contD * 0.5 - 0.02 * S);
    animGroup.add(signBoard);

    const matHeaderDecal = makeCanvasDecal('mat_site_header_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        // Hazard yellow/black chevron bar along bottom
        ctx2d.fillStyle = '#F2B705';
        ctx2d.fillRect(0, h - 34, w, 34);
        ctx2d.fillStyle = '#1E2229';
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 34);
            ctx2d.lineTo(sx + 20, h - 34);
            ctx2d.lineTo(sx + 4, h);
            ctx2d.lineTo(sx - 16, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        // Crisp border & title
        ctx2d.strokeStyle = '#F2B705';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 50);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SITE OFFICE · HQ-01', w * 0.5, h * 0.42, w - 48);
    }, {
        width: 512, height: 144, roughness: 0.36, metalness: 0.12, transparent: false,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.45
    });
    mountSurfaceDecal('site_header_sign_decal', signBoard, matHeaderDecal, [2.12 * S, 0.36 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const matIdStencil = makeCanvasDecal('mat_cont_id_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(24, 28, 34, 0.72)';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = '#F2B705';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 52px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D-204', w * 0.5, h * 0.40, w - 72);
        ctx2d.fillStyle = '#F2B705';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('HARD HAT AREA', w * 0.5, h * 0.72, w - 72);
    }, { width: 384, height: 192, roughness: 0.42, metalness: 0.10 });
    mountSurfaceDecal('cont_right_id_decal', lowerHull, matIdStencil, [1.18 * S, 0.58 * S], {
        face: '+x', offsetUV: [0, 0.42 * S], surfaceOffset: 0.010 * S, parent: animGroup
    });

    // 6. Optional Second-Story Stacked Container + Exterior Steel Staircase (Structure Knob 1)
    let upperHull = null;
    const topRoofY = stories === 2 ? (L.upperBaseY + L.contH) : (lowerBaseY + L.contH);

    if (stories === 2) {
        // Twist-lock stacking couplers
        const lockGeo = makeRoundedBox(0.26 * S, 0.10 * S, 0.26 * S, 0.02 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const lk = makeMesh(`stack_lock_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, lockGeo, matHazard);
                lk.position.set(sx * (L.contW * 0.46), lowerBaseY + L.contH + 0.03 * S, sz * (L.contD * 0.45));
                animGroup.add(lk);
            }
        }
        lockGeo.dispose();

        const upperW = L.contW * 0.94;
        const upperOffsetX = 0.14 * S;
        upperHull = buildContainerModule('upper', L.upperBaseY, upperW, L.contH, L.contD, upperOffsetX, false);

        // Upper story windows (front + back)
        const winY2 = L.upperBaseY + 1.42 * S;
        addOfficeWindow('win_upper_f1', upperOffsetX - upperW * 0.24, winY2, L.contD * 0.5 + 0.05 * S, 0, 1.18 * S, 0.94 * S);
        addOfficeWindow('win_upper_f2', upperOffsetX + upperW * 0.24, winY2, L.contD * 0.5 + 0.05 * S, 0, 1.18 * S, 0.94 * S);
        addOfficeWindow('win_upper_b1', upperOffsetX, winY2, -(L.contD * 0.5 + 0.05 * S), Math.PI, 1.56 * S, 0.94 * S);

        // Upper story entry door on -X end opening onto steel landing
        const upperDoor = markNamedPart(makeMesh(
            'office_upper_door',
            makeRecessedPanel(0.96 * S, 1.96 * S, 0.22 * S, 0.085 * S, 0.16 * S, 0.02 * S),
            matFrame
        ));
        upperDoor.position.set(upperOffsetX - upperW * 0.5 - 0.03 * S, L.upperBaseY + 1.02 * S, 0);
        upperDoor.rotation.y = -Math.PI * 0.5;
        animGroup.add(upperDoor);

        // Exterior Steel Landing Platform & Staircase on -X (strictly inside plinth bounds)
        const landX = -L.contW * 0.5 - 0.56 * S;
        const landY = L.upperBaseY + 0.04 * S;
        const landing = markNamedPart(makeMesh(
            'upper_stair_landing',
            makeRoundedBox(1.16 * S, 0.12 * S, 1.28 * S, 0.02 * S, 1, 2.5),
            matDarkIron
        ));
        landing.position.set(landX, landY - 0.06 * S, 0);
        animGroup.add(landing);

        // Twin support columns under landing grounded on plinth
        for (const sz of [-0.52 * S, 0.52 * S]) {
            makeStrutBetween(
                `landing_col_${sz > 0 ? 'f' : 'b'}`,
                [landX - 0.46 * S, L.plinthH, sz],
                [landX - 0.46 * S, landY - 0.06 * S, sz],
                0.055 * S,
                matFrame,
                { parent: animGroup, embed: 0.03 * S }
            );
        }

        // Landing safety handrail posts & top rail
        const railH = 0.96 * S;
        const postCoords = [
            [landX - 0.50 * S, landY, -0.56 * S],
            [landX - 0.50 * S, landY, 0.56 * S],
            [landX + 0.42 * S, landY, -0.56 * S]
        ];
        postCoords.forEach((pt, idx) => {
            makeStrutBetween(`landing_post_${idx}`, pt, [pt[0], pt[1] + railH, pt[2]], 0.028 * S, matHazard, { parent: animGroup, embed: 0.02 * S });
        });
        makeStrutBetween('landing_rail_outer', [landX - 0.50 * S, landY + railH, -0.56 * S], [landX - 0.50 * S, landY + railH, 0.56 * S], 0.026 * S, matHazard, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('landing_rail_back', [landX - 0.50 * S, landY + railH, -0.56 * S], [landX + 0.42 * S, landY + railH, -0.56 * S], 0.026 * S, matHazard, { parent: animGroup, embed: 0.02 * S });

        // Exterior steel stair flight running from +Z plinth up to landing (+Z edge)
        const stairBotZ = L.plinthD * 0.5 - 0.34 * S;
        const stairTopZ = 0.58 * S;
        for (const [si, sxOff] of [[1, -0.44 * S], [2, 0.34 * S]]) {
            makeStrutBetween(
                `stair_stringer_${si}`,
                [landX + sxOff, L.plinthH + 0.04 * S, stairBotZ],
                [landX + sxOff, landY - 0.04 * S, stairTopZ],
                0.048 * S,
                matFrame,
                { parent: animGroup, embed: 0.03 * S }
            );
            makeStrutBetween(
                `stair_handrail_${si}`,
                [landX + sxOff, L.plinthH + 0.88 * S, stairBotZ],
                [landX + sxOff, landY + railH, stairTopZ],
                0.024 * S,
                matHazard,
                { parent: animGroup, embed: 0.02 * S }
            );
            makeStrutBetween(
                `stair_bot_post_${si}`,
                [landX + sxOff, L.plinthH, stairBotZ],
                [landX + sxOff, L.plinthH + 0.88 * S, stairBotZ],
                0.026 * S,
                matHazard,
                { parent: animGroup, embed: 0.02 * S }
            );
        }

        const stepCount = 9;
        const treadGeo = makeRoundedBox(0.76 * S, 0.05 * S, 0.20 * S, 0.012 * S, 1, 2.5);
        for (let k = 1; k <= stepCount; k++) {
            const t = k / (stepCount + 1);
            const ty = L.plinthH + t * (landY - L.plinthH);
            const tz = stairBotZ + t * (stairTopZ - stairBotZ);
            const tread = makeMesh(`stair_tread_${k}`, treadGeo, matSteel);
            tread.position.set(landX - 0.05 * S, ty, tz);
            animGroup.add(tread);
        }
        treadGeo.dispose();
    }

    // 7. Roof Mechanical Details (Top-Down Polish)
    const roofHatch = markNamedPart(makeMesh(
        'roof_access_hatch',
        makeRecessedPanel(0.92 * S, 0.14 * S, 0.92 * S, 0.09 * S, 0.06 * S, 0.018 * S, { upAxis: '+y' }),
        matSteel
    ));
    roofHatch.position.set(-L.contW * 0.24, topRoofY + 0.07 * S, -0.18 * S);
    animGroup.add(roofHatch);

    const ventProfile = [
        [0, 0], [0.22 * S, 0], [0.24 * S, 0.14 * S], [0.30 * S, 0.24 * S],
        [0.26 * S, 0.36 * S], [0.16 * S, 0.42 * S], [0, 0.44 * S]
    ];
    const roofVent = markNamedPart(makeMesh('roof_vent_turbine', makeLatheProfile(ventProfile, 12), matSteel));
    roofVent.position.set(L.contW * 0.10, topRoofY - 0.01 * S, -0.35 * S);
    animGroup.add(roofVent);

    // 8. Optional HVAC Condenser, Entry Awning, Safety Beacon & Site Props (Structure Knob 2)
    if (hasAcAndSafetyKit) {
        // Entry steel rain awning above front door
        const awning = markNamedPart(makeMesh(
            'entry_rain_awning',
            makeRoundedBox(1.36 * S, 0.09 * S, 0.68 * S, 0.025 * S, 1, 2.5),
            matHazard
        ));
        awning.position.set(L.doorX, lowerBaseY + 2.22 * S, L.contD * 0.5 + 0.34 * S);
        awning.rotation.x = 0.22;
        animGroup.add(awning);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `awning_brace_${sgn > 0 ? 'r' : 'l'}`,
                [L.doorX + sgn * 0.56 * S, lowerBaseY + 1.82 * S, L.contD * 0.5],
                [L.doorX + sgn * 0.56 * S, lowerBaseY + 2.16 * S, L.contD * 0.5 + 0.56 * S],
                0.028 * S,
                matDarkIron,
                { parent: animGroup, embed: 0.03 * S }
            );
        }

        // Wall-mounted HVAC outdoor AC condenser on +X end wall
        const acX = L.contW * 0.5 + 0.28 * S;
        const acY = lowerBaseY + 1.66 * S;
        const acUnit = markNamedPart(makeMesh(
            'hvac_ac_condenser',
            makeRecessedPanel(0.42 * S, 0.64 * S, 0.84 * S, 0.07 * S, 0.09 * S, 0.02 * S, { upAxis: '+x' }),
            matSteel
        ));
        acUnit.position.set(acX, acY, -0.10 * S);
        animGroup.add(acUnit);

        const acFanHub = makeMesh('hvac_fan_hub', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.06 * S], [0, 0.06 * S]], 12), matDarkIron);
        acFanHub.rotation.z = -Math.PI * 0.5;
        acFanHub.position.set(acX + 0.13 * S, acY, -0.10 * S);
        animGroup.add(acFanHub);

        for (const dz of [-0.30 * S, 0.10 * S]) {
            makeStrutBetween(
                `ac_bracket_${dz > 0 ? 'f' : 'b'}`,
                [L.contW * 0.5, acY - 0.36 * S, dz],
                [acX + 0.14 * S, acY - 0.34 * S, dz],
                0.03 * S,
                matDarkIron,
                { parent: animGroup, embed: 0.03 * S }
            );
        }

        // Roof asymmetric safety beacon mast + comms dish
        const mastX = L.contW * 0.36;
        const mastZ = 0.25 * S;
        const mastBase = makeMesh('beacon_mast_base', makeRoundedBox(0.32 * S, 0.10 * S, 0.32 * S, 0.02 * S, 1, 2.5), matDarkIron);
        mastBase.position.set(mastX, topRoofY + 0.04 * S, mastZ);
        animGroup.add(mastBase);
        makeStrutBetween(
            'beacon_mast_pole',
            [mastX, topRoofY + 0.04 * S, mastZ],
            [mastX, topRoofY + 1.18 * S, mastZ],
            0.036 * S,
            matSteel,
            { parent: animGroup, embed: 0.03 * S }
        );
        const beaconCap = markNamedPart(makeMesh(
            'roof_safety_beacon',
            makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.18 * S], [0.07 * S, 0.24 * S], [0, 0.25 * S]], 12),
            matBeacon,
            false
        ));
        beaconCap.position.set(mastX, topRoofY + 1.15 * S, mastZ);
        animGroup.add(beaconCap);

        const dishProfile = [
            [0, 0], [0.06 * S, 0.02 * S], [0.22 * S, 0.08 * S], [0.34 * S, 0.18 * S],
            [0.32 * S, 0.21 * S], [0.18 * S, 0.11 * S], [0, 0.06 * S]
        ];
        const commsDish = markNamedPart(makeMesh('roof_comms_dish', makeLatheProfile(dishProfile, 14), matSteel));
        commsDish.position.set(mastX - 0.22 * S, topRoofY + 0.72 * S, mastZ + 0.12 * S);
        commsDish.rotation.set(0.85, 0.45, 0.2);
        animGroup.add(commsDish);
        makeStrutBetween(
            'comms_dish_arm',
            [mastX, topRoofY + 0.68 * S, mastZ],
            [mastX - 0.18 * S, topRoofY + 0.72 * S, mastZ + 0.10 * S],
            0.024 * S,
            matDarkIron,
            { parent: animGroup, embed: 0.02 * S }
        );

        // Exterior blueprint / safety noticeboard beside door
        const boardMesh = markNamedPart(makeMesh(
            'safety_notice_board',
            makeRecessedPanel(0.68 * S, 0.56 * S, 0.09 * S, 0.05 * S, 0.03 * S, 0.012 * S),
            matWood
        ));
        boardMesh.position.set(L.doorX + 0.94 * S, lowerBaseY + 1.42 * S, L.contD * 0.5 + 0.045 * S);
        animGroup.add(boardMesh);

        const matBoardDecal = makeCanvasDecal('mat_blueprint_board', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E4C8A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = 'rgba(255,255,255,0.45)';
            ctx2d.lineWidth = 3;
            for (let gx = 32; gx < w; gx += 32) {
                ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
            }
            for (let gy = 32; gy < h; gy += 32) {
                ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(48, 44, w - 96, h - 108);
            ctx2d.fillStyle = '#F2B705';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('SITE PLAN A-01', w * 0.5, h - 24, w - 40);
        }, { width: 256, height: 256, roughness: 0.52, metalness: 0.04, transparent: false });
        mountSurfaceDecal('safety_board_decal', boardMesh, matBoardDecal, [0.54 * S, 0.42 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Two chunky vinyl safety traffic cones clamped on plinth
        const coneProfile = [
            [0, 0], [0.19 * S, 0], [0.19 * S, 0.05 * S], [0.13 * S, 0.06 * S],
            [0.06 * S, 0.48 * S], [0.04 * S, 0.52 * S], [0, 0.52 * S]
        ];
        const coneGeo = makeLatheProfile(coneProfile, 12);
        const cone1 = makeMesh('safety_cone_1', coneGeo, matCone);
        placeOnPlinth(cone1, plinth, { xRatio: 0.80, zRatio: 0.78, margin: 0.24 * S, embed: 0.015 * S });
        const cone2 = makeMesh('safety_cone_2', coneGeo, matCone);
        placeOnPlinth(cone2, plinth, { xRatio: 0.64, zRatio: 0.82, margin: 0.24 * S, embed: 0.015 * S });
        animGroup.add(cone1, cone2);
        coneGeo.dispose();
    }

    // 9. Standard Building Sockets (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, L.contD * 0.5 + 0.78 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, topRoofY + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.contW * 0.16, lowerBaseY + L.contH + 0.20 * S, L.contD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });

    // 10. Low-Poly Analytical Colliders
    addAutoCollider(plinth, { name: 'col_site_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(lowerHull, { name: 'col_container_lower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (upperHull) {
        addAutoCollider(upperHull, { name: 'col_container_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });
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