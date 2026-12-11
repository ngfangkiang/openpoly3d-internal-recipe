// Asset: prison_corner_tower | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// 2m-grid-locked reinforced concrete prison corner watchtower with cantilevered catwalk,
// recessed security vestibule, rear caged ladder, and articulating roof searchlight rig.

export const meta = {
    id: 'prison_corner_tower',
    name: 'Prison Corner Tower',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'watchtower_landmark', 'searchlight_sweep', 'night_beacon'],
    sceneTags: ['prison', 'tower', 'watchtower', 'corner', 'modular', 'security', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concrete_yard', options: ['concrete_yard', 'penitentiary_rust', 'high_sec_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'searchlight_roof', options: ['searchlight_roof', 'barbed_parapet', 'radar_beacon'] },
        hasSearchlightAndWire: { type: 'boolean', group: 'structure', default: true },
        searchlightYaw: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Maximum Security Tower',
            values: { colorway: 'concrete_yard', accentColor: '', towerHeight: 4.8, topTrimStyle: 'searchlight_roof', hasSearchlightAndWire: true, searchlightYaw: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Yard Post',
            values: { colorway: 'concrete_yard', accentColor: '', towerHeight: 4.0, topTrimStyle: 'barbed_parapet', hasSearchlightAndWire: false, searchlightYaw: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Fortress Watchtower',
            values: { colorway: 'high_sec_slate', accentColor: '', towerHeight: 5.6, topTrimStyle: 'searchlight_roof', hasSearchlightAndWire: true, searchlightYaw: 0.5, nightMode: false }
        },
        night_or_state: {
            label: 'Night Lockdown Sweep',
            values: { colorway: 'high_sec_slate', accentColor: '#FF9E2C', towerHeight: 4.8, topTrimStyle: 'radar_beacon', hasSearchlightAndWire: true, searchlightYaw: -0.5, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rustbelt Open Parapet',
            values: { colorway: 'penitentiary_rust', accentColor: '#FF3B30', towerHeight: 5.2, topTrimStyle: 'barbed_parapet', hasSearchlightAndWire: true, searchlightYaw: 0.25, nightMode: false }
        }
    },
    relatedAssets: ['prison_concrete_wall_2m', 'prison_cell_gate_2m', 'prison_searchlight_post', 'prison_barbed_fence_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concrete_yard', 'penitentiary_rust', 'high_sec_slate'], 'concrete_yard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.0, 5.6, 4.8);
    const topTrimStyle = pick(options.topTrimStyle, ['searchlight_roof', 'barbed_parapet', 'radar_beacon'], 'searchlight_roof');
    const hasSearchlightAndWire = options.hasSearchlightAndWire !== undefined ? Boolean(options.hasSearchlightAndWire) : true;
    const searchlightYaw = clamp(options.searchlightYaw, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, towerHeight, topTrimStyle, hasSearchlightAndWire, searchlightYaw, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        concrete_yard: { concrete: '#8A9199', trim: '#5B626C', steel: '#3A414A', roof: '#46515E', hazard: '#E0A42B', glow: '#FF9E2C', beacon: '#FF3B30' },
        penitentiary_rust: { concrete: '#8E8479', trim: '#635950', steel: '#4B3A32', roof: '#6A4436', hazard: '#D98E2B', glow: '#FFB347', beacon: '#FF453A' },
        high_sec_slate: { concrete: '#6A7380', trim: '#434B56', steel: '#2D343D', roof: '#323C48', hazard: '#E5B82E', glow: '#7EE8FF', beacon: '#FF3B30' }
    };
    const pal = PALETTES[colorway] || PALETTES.concrete_yard;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = pal.beacon;

    const plinthH = 0.34;
    const deckH = 0.18;
    const cabH = 1.18;
    const roofCapH = topTrimStyle === 'searchlight_roof' ? 0.34 : 0.14;
    const shaftH = Math.max(1.8, towerHeight - plinthH - deckH - cabH - roofCapH);
    const deckY = plinthH - 0.02 + shaftH;
    const cabBaseY = deckY + deckH - 0.02;
    const cabTopY = cabBaseY + cabH;
    const roofTopY = cabTopY + roofCapH;

    const L = strictLayout({
        wallW: 2.0,
        wallD: 1.96,
        towerH: towerHeight,
        plinthH,
        stubW: 0.22,
        stubH: 2.15,
        stubD: 0.34,
        shaftW: 1.54,
        shaftD: 1.54,
        shaftH,
        shaftTaper: 0.92,
        deckW: 1.92,
        deckD: 1.92,
        deckH,
        deckY,
        railH: 0.62,
        cabW: 1.32,
        cabD: 1.32,
        cabH,
        cabBaseY,
        cabTopY,
        roofCapH,
        roofTopY,
        hasSearchlightAndWire
    });

    const matConcrete = makeMat('mat_tower_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.towerH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tower_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.towerH]
    });
    const matSteel = makeMat('mat_tower_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matBrightSteel = makeMat('mat_tower_bright_steel', 'metal_hardware', {
        color: '#AEB9C6', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRoof = makeMat('mat_tower_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.62, metalness: 0.14, microKind: 'panel_lines'
    });
    const matHazard = makeMat('mat_tower_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.52, metalness: 0.08
    });
    const matWinGlow = makeMat('mat_tower_win_glow', 'emissive_core', {
        color: nightMode ? glowHex : '#5C7C94', roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSearchLens = makeMat('mat_tower_search_lens', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.08,
        emissive: '#FFF2CC', emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.35, nightEmissive: '#FFF2CC', nightEmissiveIntensity: 1.85
    });
    const matBeacon = makeMat('mat_tower_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.32,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.32, nightEmissive: beaconHex, nightEmissiveIntensity: 1.75
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concrete_yard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_concrete) matByName.mat_tower_concrete.color.set(p.concrete);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_steel) matByName.mat_tower_steel.color.set(p.steel);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_hazard) matByName.mat_tower_hazard.color.set(p.hazard);
        if (matByName.mat_tower_win_glow) {
            matByName.mat_tower_win_glow.color.set(applied.nightMode ? g : '#5C7C94');
            setDayEmissive(matByName.mat_tower_win_glow, g, 0.12);
            setNightEmissive(matByName.mat_tower_win_glow, g, 1.45);
        }
        if (matByName.mat_tower_beacon) {
            matByName.mat_tower_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_tower_beacon, p.beacon, 0.32);
            setNightEmissive(matByName.mat_tower_beacon, p.beacon, 1.75);
        }
    });

    // ---- 1. 2.000m Grid-Locked Plinth & Flush Mating Wall Stubs ----
    const plinth = markNamedPart(makeMesh(
        'tower_base_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.wallD, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stubGeo = makeRoundedBox(L.stubW, L.stubH, L.stubD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const stubCapGeo = makeRoundedBox(L.stubW - 0.008, 0.10, L.stubD + 0.04, 0.014, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const sx = sgn * (L.wallW * 0.5 - L.stubW * 0.5);
        const stub = markNamedPart(makeMesh(`wall_mating_stub_${tag}`, stubGeo, matConcrete));
        stub.position.set(sx, L.plinthH - 0.02 + L.stubH * 0.5, 0);
        const cap = makeMesh(`wall_stub_cap_${tag}`, stubCapGeo, matTrim);
        cap.position.set(sx, L.plinthH - 0.02 + L.stubH + 0.04, 0);
        animGroup.add(stub, cap);
    }
    stubGeo.dispose();
    stubCapGeo.dispose();

    // ---- 2. Tapered Reinforced Concrete Tower Shaft ----
    const shaftBaseY = L.plinthH - 0.02;
    const shaft = markNamedPart(makeMesh(
        'tower_shaft_main',
        makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.05, 2, 2.45, L.shaftTaper),
        matConcrete
    ));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, L.shaftH + 0.02, 0.20, 0.024, 1, 2.5, L.shaftTaper));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`shaft_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTrim);
            p.position.set(sx * (L.shaftW * 0.46), shaftBaseY + L.shaftH * 0.5, sz * (L.shaftD * 0.46));
            animGroup.add(p);
        }
    }
    pilasterGeo.dispose();

    const midBandY = shaftBaseY + L.shaftH * 0.52;
    const midBandRatio = 1 - (1 - L.shaftTaper) * 0.52;
    const midBand = makeMesh(
        'shaft_belt_course',
        makeRoundedBox(L.shaftW * midBandRatio + 0.10, 0.14, L.shaftD * midBandRatio + 0.10, 0.02, 1, 2.5),
        matTrim
    );
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);

    const collarBand = makeMesh(
        'shaft_top_collar',
        makeRoundedBox(L.shaftW * L.shaftTaper + 0.12, 0.16, L.shaftD * L.shaftTaper + 0.12, 0.024, 1, 2.5),
        matTrim
    );
    collarBand.position.set(0, L.deckY - 0.08, 0);
    animGroup.add(collarBand);

    // ---- 3. Front Recessed Security Door & Hazard Stencil Plate (+Z) ----
    const doorH = 1.38;
    const doorW = 0.74;
    const doorD = 0.16;
    const doorBotY = shaftBaseY + 0.02;
    const zWallDoor = L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * ((doorBotY - shaftBaseY) / L.shaftH));
    const doorRecess = markNamedPart(makeMesh(
        'tower_security_door_frame',
        makeRecessedPanel(doorW, doorH, doorD, 0.075, 0.09, 0.014),
        matSteel
    ));
    doorRecess.position.set(0, doorBotY + doorH * 0.5, zWallDoor + 0.03);
    animGroup.add(doorRecess);

    const doorSlit = makeMesh('door_peep_slit', makeRoundedBox(0.24, 0.07, 0.03, 0.008, 1, 2.6), matWinGlow, false);
    doorSlit.position.set(0, doorBotY + doorH * 0.72, zWallDoor + 0.045);
    const doorHandle = makeMesh('door_steel_handle', makeRoundedBox(0.04, 0.24, 0.06, 0.008, 1, 2.6), matBrightSteel);
    doorHandle.position.set(0.22, doorBotY + doorH * 0.48, zWallDoor + 0.08);
    const keypadBox = makeMesh('door_keypad_box', makeRoundedBox(0.11, 0.16, 0.05, 0.01, 1, 2.6), matSteel);
    keypadBox.position.set(0.46, doorBotY + 0.88, zWallDoor + 0.01);
    const keypadLed = makeMesh('door_keypad_led', makeRoundedBox(0.04, 0.024, 0.02, 0.004, 1, 2.6), matBeacon, false);
    keypadLed.position.set(0.46, doorBotY + 0.93, zWallDoor + 0.035);
    animGroup.add(doorSlit, doorHandle, keypadBox, keypadLed);

    const signY = shaftBaseY + L.shaftH * 0.78;
    const signZWall = L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * 0.78);
    const signPlate = markNamedPart(makeMesh('tower_sector_sign_plate', makeRoundedBox(0.86, 0.30, 0.05, 0.01, 1, 2.6), matSteel));
    signPlate.position.set(0, signY, signZWall + 0.025);
    animGroup.add(signPlate);

    const sectorDecalMat = makeCanvasDecal('mat_tower_sector_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242930';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillRect(0, h - 34, w, 34);
        ctx2d.fillStyle = '#1E2228';
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 20, 0); ctx2d.lineTo(sx + 6, 34); ctx2d.lineTo(sx - 14, 34);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 34); ctx2d.lineTo(sx + 20, h - 34); ctx2d.lineTo(sx + 6, h); ctx2d.lineTo(sx - 14, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECTOR 04', w * 0.5, h * 0.44, w - 48);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('RESTRICTED WATCHTOWER', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.14 });
    mountSurfaceDecal('tower_sector_stencil', signPlate, sectorDecalMat, [0.78, 0.24], {
        face: '+z', surfaceOffset: 0.005, parent: animGroup
    });

    // ---- 4. Rear Caged Access Ladder (-Z) & Side Conduit (-X) for 360-Degree Detail ----
    const ladderBotY = shaftBaseY + 0.06;
    const ladderTopY = L.deckY + 0.04;
    const zRearBot = -L.shaftD * 0.5 - 0.10;
    const zRearTop = -L.shaftD * 0.5 * L.shaftTaper - 0.10;
    for (const lx of [-0.18, 0.18]) {
        makeStrutBetween(`ladder_rail_${lx > 0 ? 'l' : 'r'}`, [lx, ladderBotY, zRearBot], [lx, ladderTopY, zRearTop], 0.022, matSteel, { parent: animGroup, embed: 0.02 });
    }
    const rungCount = Math.max(5, Math.round((ladderTopY - ladderBotY) / 0.34));
    for (let i = 0; i < rungCount; i++) {
        const t = (i + 0.5) / rungCount;
        const ry = ladderBotY + t * (ladderTopY - ladderBotY);
        const rz = zRearBot + t * (zRearTop - zRearBot);
        makeStrutBetween(`ladder_rung_${i + 1}`, [-0.18, ry, rz], [0.18, ry, rz], 0.014, matBrightSteel, { parent: animGroup, embed: 0.015 });
    }
    const hoopGeo = new THREE.TorusGeometry(0.24, 0.014, 6, 12, Math.PI);
    for (let c = 0; c < 3; c++) {
        const t = 0.35 + c * 0.26;
        const hy = ladderBotY + t * (ladderTopY - ladderBotY);
        const hz = zRearBot + t * (zRearTop - zRearBot);
        const hoop = makeMesh(`ladder_cage_hoop_${c + 1}`, hoopGeo, matSteel);
        hoop.position.set(0, hy, hz);
        hoop.rotation.x = Math.PI * 0.5;
        hoop.rotation.z = Math.PI;
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const xSideBot = -L.shaftW * 0.5 - 0.04;
    const xSideTop = -L.shaftW * 0.5 * L.shaftTaper - 0.04;
    makeStrutBetween('side_conduit_pipe', [xSideBot, shaftBaseY + 0.10, -0.28], [xSideTop, L.deckY, -0.28], 0.026, matBrightSteel, { parent: animGroup, embed: 0.02 });
    const jBox = markNamedPart(makeMesh('side_junction_box', makeRecessedPanel(0.10, 0.42, 0.34, 0.03, 0.04, 0.008, { upAxis: '-x' }), matSteel));
    jBox.position.set(xSideBot - 0.02, shaftBaseY + 1.15, -0.28);
    animGroup.add(jBox);

    // ---- 5. Cantilevered Catwalk Deck, Corbel Struts & Guardrails ----
    const deck = markNamedPart(makeMesh(
        'tower_catwalk_deck',
        makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.032, 2, 2.5),
        matTrim
    ));
    deck.position.set(0, L.deckY + L.deckH * 0.5, 0);
    animGroup.add(deck);

    const corbelBotY = L.deckY - 0.44;
    const corbelBotRatio = 1 - (1 - L.shaftTaper) * ((corbelBotY - shaftBaseY) / L.shaftH);
    const sHalfBot = L.shaftW * 0.5 * corbelBotRatio;
    for (const sgn of [-1, 1]) {
        for (const off of [-0.42, 0.42]) {
            makeStrutBetween(`corbel_z_${sgn > 0 ? 'f' : 'b'}_${off > 0 ? 'l' : 'r'}`, [off, corbelBotY, sgn * (sHalfBot - 0.04)], [off, L.deckY + 0.04, sgn * (L.deckD * 0.46)], 0.045, matSteel, { parent: animGroup, embed: 0.03 });
            makeStrutBetween(`corbel_x_${sgn > 0 ? 'l' : 'r'}_${off > 0 ? 'f' : 'b'}`, [sgn * (sHalfBot - 0.04), corbelBotY, off], [sgn * (L.deckW * 0.46), L.deckY + 0.04, off], 0.045, matSteel, { parent: animGroup, embed: 0.03 });
        }
    }

    const railBaseY = L.deckY + L.deckH - 0.02;
    const railHalf = L.deckW * 0.5 - 0.06;
    const railPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.railH, 0.068, 0.012, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rp = makeMesh(`catwalk_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, railPostGeo, matSteel);
            rp.position.set(sx * railHalf, railBaseY + L.railH * 0.5, sz * railHalf);
            animGroup.add(rp);
        }
    }
    railPostGeo.dispose();

    const shieldGeoZ = makeRoundedBox(railHalf * 2 - 0.14, 0.30, 0.042, 0.008, 1, 2.6);
    const shieldGeoX = makeRoundedBox(0.042, 0.30, railHalf * 2 - 0.14, 0.008, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tagZ = sgn > 0 ? 'f' : 'b';
        const tagX = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rail_top_z_${tagZ}`, [-railHalf, railBaseY + L.railH - 0.04, sgn * railHalf], [railHalf, railBaseY + L.railH - 0.04, sgn * railHalf], 0.02, matBrightSteel, { parent: animGroup, embed: 0.015 });
        makeStrutBetween(`rail_top_x_${tagX}`, [sgn * railHalf, railBaseY + L.railH - 0.04, -railHalf], [sgn * railHalf, railBaseY + L.railH - 0.04, railHalf], 0.02, matBrightSteel, { parent: animGroup, embed: 0.015 });
        const szShield = makeMesh(`balustrade_shield_z_${tagZ}`, shieldGeoZ, matRoof);
        szShield.position.set(0, railBaseY + 0.22, sgn * railHalf);
        const sxShield = makeMesh(`balustrade_shield_x_${tagX}`, shieldGeoX, matRoof);
        sxShield.position.set(sgn * railHalf, railBaseY + 0.22, 0);
        animGroup.add(szShield, sxShield);
    }
    shieldGeoZ.dispose();
    shieldGeoX.dispose();

    // ---- 6. Outward-Canted Observation Guardhouse Cab & 4-Sided Windows ----
    const cab = markNamedPart(makeMesh(
        'tower_guard_cab',
        makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.04, 2, 2.45, 1.06),
        matConcrete
    ));
    cab.position.set(0, L.cabBaseY + L.cabH * 0.5, 0);
    animGroup.add(cab);

    const winY = L.cabBaseY + L.cabH * 0.56;
    const winOff = L.cabW * 0.5 * 1.032 + 0.015;
    const cabWinFrameGeo = makeRecessedPanel(0.94, 0.54, 0.12, 0.06, 0.07, 0.012);
    const cabWinGlassGeo = makeRoundedBox(0.80, 0.40, 0.03, 0.008, 1, 2.6);
    const cabMullionGeo = makeRoundedBox(0.042, 0.42, 0.055, 0.006, 1, 2.6);
    for (const [wi, wx, wz, ry] of [
        [1, 0, winOff, 0],
        [2, 0, -winOff, Math.PI],
        [3, winOff, 0, Math.PI * 0.5],
        [4, -winOff, 0, -Math.PI * 0.5]
    ]) {
        const wf = makeMesh(`cab_win_frame_${wi}`, cabWinFrameGeo, matSteel);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`cab_win_glass_${wi}`, cabWinGlassGeo, matWinGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.014, winY, wz + Math.cos(ry) * 0.014);
        wg.rotation.y = ry;
        const wm = makeMesh(`cab_win_mullion_${wi}`, cabMullionGeo, matSteel);
        wm.position.set(wx + Math.sin(ry) * 0.026, winY, wz + Math.cos(ry) * 0.026);
        wm.rotation.y = ry;
        animGroup.add(wf, wg, wm);
    }
    cabWinFrameGeo.dispose();
    cabWinGlassGeo.dispose();
    cabMullionGeo.dispose();

    // ---- 7. Top Trim Structure Variant (`topTrimStyle`) ----
    if (topTrimStyle === 'searchlight_roof') {
        const roofEave = markNamedPart(makeMesh('tower_roof_eave', makeRoundedBox(1.76, 0.15, 1.76, 0.032, 2, 2.45, 0.94), matRoof));
        roofEave.position.set(0, L.cabTopY + 0.06, 0);
        const roofCap = markNamedPart(makeMesh('tower_roof_cap', makeRoundedBox(1.26, 0.20, 1.26, 0.036, 2, 2.45, 0.84), matTrim));
        roofCap.position.set(0, L.cabTopY + 0.23, 0);
        const acVent = makeMesh('roof_ac_unit', makeRecessedPanel(0.42, 0.22, 0.34, 0.035, 0.04, 0.008), matSteel);
        acVent.position.set(-0.46, L.cabTopY + 0.22, -0.38);
        animGroup.add(roofEave, roofCap, acVent);
    } else if (topTrimStyle === 'barbed_parapet') {
        const roofSlab = markNamedPart(makeMesh('tower_parapet_deck', makeRoundedBox(1.66, 0.14, 1.66, 0.024, 2, 2.5), matTrim));
        roofSlab.position.set(0, L.cabTopY + 0.06, 0);
        animGroup.add(roofSlab);
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.42, 0.36, 0.024, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const m = makeMesh(`parapet_merlon_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, merlonGeo, matConcrete);
                m.position.set(sx * 0.64, L.cabTopY + 0.32, sz * 0.64);
                animGroup.add(m);
            }
        }
        merlonGeo.dispose();
        const crate = makeMesh('parapet_ammo_crate', makeRoundedBox(0.44, 0.24, 0.30, 0.018, 1, 2.6), matHazard);
        crate.position.set(-0.34, L.cabTopY + 0.24, -0.32);
        crate.rotation.y = 0.24;
        animGroup.add(crate);
    } else {
        const equipDeck = markNamedPart(makeMesh('tower_radar_deck', makeRoundedBox(1.68, 0.14, 1.68, 0.024, 2, 2.5), matRoof));
        equipDeck.position.set(0, L.cabTopY + 0.06, 0);
        const mastBase = makeMesh('radar_mast_base', makeRoundedBox(0.28, 0.22, 0.28, 0.02, 1, 2.6), matSteel);
        mastBase.position.set(-0.48, L.cabTopY + 0.22, -0.44);
        makeStrutBetween('radar_mast_pole', [-0.48, L.cabTopY + 0.28, -0.44], [-0.48, L.cabTopY + 1.18, -0.44], 0.028, matBrightSteel, { parent: animGroup, embed: 0.02 });
        const dishGeo = makeLatheProfile([[0, 0], [0.06, 0.01], [0.24, 0.08], [0.22, 0.10], [0, 0.03]], 14);
        const radarDish = markNamedPart(makeMesh('radar_dish', dishGeo, matBrightSteel));
        radarDish.position.set(-0.48, L.cabTopY + 0.86, -0.38);
        radarDish.rotation.x = Math.PI * 0.42;
        dishGeo.dispose();
        const beaconDome = markNamedPart(makeMesh('aviation_beacon_dome', new THREE.SphereGeometry(0.068, 10, 8), matBeacon, false));
        beaconDome.position.set(-0.48, L.cabTopY + 1.22, -0.44);
        animGroup.add(equipDeck, mastBase, radarDish, beaconDome);
    }

    // ---- 8. Articulated Searchlight Rig, Megaphone & Razor Wire (`hasSearchlightAndWire`) ----
    if (hasSearchlightAndWire) {
        const pedBaseY = L.roofTopY - 0.02;
        const pedGeo = makeLatheProfile([[0, 0], [0.22, 0], [0.19, 0.10], [0.14, 0.22], [0, 0.22]], 12);
        const ped = markNamedPart(makeMesh('searchlight_pedestal', pedGeo, matSteel));
        ped.position.set(0.10, pedBaseY, 0.08);
        animGroup.add(ped);
        pedGeo.dispose();

        const yawPivot = markNamedPart(mountPivotAtLocal('searchlight_yaw_pivot', animGroup, [0.10, pedBaseY + 0.22, 0.08], {
            role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
            limitsDeg: { y: [-180, 180] },
            idleMotion: { spinRpm: 3.5, spinAxis: 'y' }
        }));
        const yawOff = makeOffsetGroup(yawPivot, 'searchlight_yaw_offset', { rot: [0, searchlightYaw * 1.3, 0] });

        const yokeBase = makeMesh('searchlight_yoke_base', makeRoundedBox(0.38, 0.055, 0.16, 0.012, 1, 2.6), matSteel);
        yokeBase.position.set(0, 0.025, 0);
        yawOff.add(yokeBase);
        for (const sx of [-1, 1]) {
            const arm = makeMesh(`searchlight_yoke_arm_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.052, 0.26, 0.10, 0.01, 1, 2.6), matSteel);
            arm.position.set(sx * 0.17, 0.15, 0);
            yawOff.add(arm);
        }

        const pitchPivot = markNamedPart(mountPivotAtLocal('searchlight_pitch_pivot', yawOff, [0, 0.24, 0], {
            role: 'turret_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-15, 45] }
        }));
        const pitchOff = makeOffsetGroup(pitchPivot, 'searchlight_pitch_offset', { rot: [0.34, 0, 0] });

        const lampGeo = makeLatheProfile([[0, -0.18], [0.09, -0.18], [0.15, -0.10], [0.18, 0.06], [0.21, 0.18], [0.17, 0.18], [0, 0.14]], 14);
        const lampHousing = markNamedPart(makeMesh('searchlight_housing', lampGeo, matSteel));
        lampHousing.rotation.x = Math.PI * 0.5;
        lampGeo.dispose();

        const rLens = 0.165;
        const lensGeo = new THREE.CylinderGeometry(rLens, rLens, 0.03, 14);
        const lampLens = makeMesh('searchlight_lens', lensGeo, matSearchLens, false);
        lampLens.position.set(0, 0, 0.165);
        lampLens.rotation.x = Math.PI * 0.5;
        lensGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(0.185, 0.022, 6, 14);
        const lampRim = makeMesh('searchlight_bezel', rimGeo, matHazard);
        lampRim.position.set(0, 0, 0.18);
        rimGeo.dispose();

        pitchOff.add(lampHousing, lampLens, lampRim);

        // Asymmetric PA Megaphone on front-left cab corner
        makeStrutBetween('megaphone_mount_arm', [0.64, L.cabTopY - 0.14, 0.64], [0.76, L.cabTopY - 0.10, 0.76], 0.02, matSteel, { parent: animGroup, embed: 0.02 });
        const hornGeo = makeLatheProfile([[0, 0], [0.04, 0], [0.055, 0.08], [0.11, 0.22], [0.095, 0.22], [0, 0.16]], 12);
        const horn = markNamedPart(makeMesh('pa_megaphone_horn', hornGeo, matBrightSteel));
        horn.position.set(0.76, L.cabTopY - 0.10, 0.76);
        horn.rotation.set(Math.PI * 0.58, 0.32, 0);
        animGroup.add(horn);
        hornGeo.dispose();

        // Stylized coiled razor wire atop left/right wall mating stubs (strictly inside |x| <= 0.975)
        const rWire = 0.092;
        const wireGeo = new THREE.TorusGeometry(rWire, 0.012, 6, 12);
        const wireY = L.plinthH - 0.02 + L.stubH + 0.15;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'r' : 'l';
            for (let k = 0; k < 2; k++) {
                const coil = makeMesh(`razor_wire_${tag}_${k + 1}`, wireGeo, matBrightSteel);
                coil.position.set(sgn * 0.87, wireY, -0.07 + k * 0.14);
                coil.rotation.set(0.18, Math.PI * 0.5 + (k === 0 ? 0.22 : -0.22), 0);
                animGroup.add(coil);
            }
        }
        wireGeo.dispose();
    }

    // ---- 9. Modular 2m Snap Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, shaft], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deck, cab], { name: 'col_tower_cab', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}