// Asset: security_guard_booth | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical checkpoint guard booth with 360-degree observation glass, rooftop strobe beacon, CCTV camera, rear AC unit, and articulated boom barrier gate.
// Rig: static_diorama (optional barrier_arm_pivot + beacon_core) | Align: bottom-only | 4-view vinyl_chibi miniature diorama polish.

export const meta = {
    id: 'security_guard_booth',
    name: 'Security Guard Booth',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'checkpoint_barrier', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['building', 'security', 'guard_booth', 'checkpoint', 'gatehouse', 'barrier', 'rts', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_navy', options: ['civic_navy', 'tactical_olive', 'industrial_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boothWidth: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.5, step: 0.2 },
        hasBarrierGate: { type: 'boolean', group: 'structure', default: true },
        gateOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Civic Checkpoint', values: { colorway: 'civic_navy', accentColor: '', boothWidth: 2.1, hasBarrierGate: true, gateOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sentry Box', values: { colorway: 'civic_navy', accentColor: '', boothWidth: 1.7, hasBarrierGate: false, gateOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Gatehouse', values: { colorway: 'industrial_amber', accentColor: '', boothWidth: 2.5, hasBarrierGate: true, gateOpen: 0.3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Open', values: { colorway: 'civic_navy', accentColor: '#00E5FF', boothWidth: 2.1, hasBarrierGate: true, gateOpen: 0.85, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tactical Outpost', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', boothWidth: 2.3, hasBarrierGate: false, gateOpen: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['concrete_jersey_barrier', 'perimeter_chainlink_fence', 'industrial_floodlight_tower', 'tactical_patrol_cruiser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_navy', 'tactical_olive', 'industrial_amber'], 'civic_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boothWidth = clamp(options.boothWidth, 1.7, 2.5, 2.1);
    const hasBarrierGate = options.hasBarrierGate !== undefined ? Boolean(options.hasBarrierGate) : true;
    const gateOpen = clamp(options.gateOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boothWidth, hasBarrierGate, gateOpen, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_navy: { hull: '#385273', roof: '#E6ECF2', trim: '#2E343E', hazard: '#E8A825', stripeA: '#D93B3B', stripeB: '#F2F5F8', glow: '#00E5FF', concrete: '#838A94' },
        tactical_olive: { hull: '#4B5B45', roof: '#64725B', trim: '#2B302A', hazard: '#D49B35', stripeA: '#D49B35', stripeB: '#2B302A', glow: '#FF9E2C', concrete: '#787E7A' },
        industrial_amber: { hull: '#D48C28', roof: '#4A525E', trim: '#2C313A', hazard: '#F2C12E', stripeA: '#D93B3B', stripeB: '#F2F5F8', glow: '#FF9E2C', concrete: '#7A8088' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boothW: boothWidth * S,
        boothD: 1.95 * S,
        dadoH: 0.96 * S,
        winH: 1.04 * S,
        cabinH: 2.00 * S,
        roofSoffitH: 0.14 * S,
        roofCanopyH: 0.20 * S,
        roofOverhang: 0.34 * S,
        plinthH: 0.20 * S,
        plinthD: 2.75 * S,
        plinthW: (hasBarrierGate ? boothWidth + 1.55 : boothWidth + 0.85) * S,
        plinthCenterX: (hasBarrierGate ? 0.38 : 0.0) * S,
        pilasterW: 0.16 * S,
        cabW: 0.44 * S,
        cabH: 1.06 * S,
        cabD: 0.42 * S,
        armLen: 2.45 * S,
        rBeacon: 0.11 * S,
        rBollard: 0.075 * S,
        rLens: 0.048 * S,
        rHub: 0.095 * S
    });

    const matHull = makeMat('mat_booth_hull', 'primary_surface', { color: pal.hull, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines' });
    const matRoof = makeMat('mat_booth_roof', 'primary_surface', { color: pal.roof, roughness: 0.48, metalness: 0.10 });
    const matTrim = makeMat('mat_booth_trim', 'secondary_trim', { color: pal.trim, roughness: 0.62, metalness: 0.18 });
    const matConcrete = makeMat('mat_booth_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02 });
    const matSteel = makeMat('mat_booth_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matHazard = makeMat('mat_booth_hazard', 'secondary_trim', { color: pal.hazard, roughness: 0.46, metalness: 0.08 });
    const matStripeA = makeMat('mat_booth_stripe_a', 'cloth_accent', { color: pal.stripeA, roughness: 0.44, metalness: 0.06 });
    const matStripeB = makeMat('mat_booth_stripe_b', 'primary_surface', { color: pal.stripeB, roughness: 0.42, metalness: 0.06 });
    const matDesk = makeMat('mat_booth_desk', 'wood_natural', { color: '#8C623B', roughness: 0.72, metalness: 0.02 });
    const matGlass = makeMat('mat_booth_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.42, depthWrite: false });
    const matBeaconGlow = makeMat('mat_booth_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWarmLight = makeMat('mat_booth_eave_light', 'emissive_core', {
        color: '#FFF2CC', roughness: 0.16, metalness: 0.04,
        emissive: '#FFBE55', emissiveIntensity: nightMode ? 1.40 : 0.18,
        dayEmissive: '#FFBE55', dayEmissiveIntensity: 0.18, nightEmissive: '#FFBE55', nightEmissiveIntensity: 1.40
    });
    const matRedLed = makeMat('mat_booth_led_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.16, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.45, nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_hull) matByName.mat_booth_hull.color.set(p.hull);
        if (matByName.mat_booth_roof) matByName.mat_booth_roof.color.set(p.roof);
        if (matByName.mat_booth_trim) matByName.mat_booth_trim.color.set(p.trim);
        if (matByName.mat_booth_concrete) matByName.mat_booth_concrete.color.set(p.concrete);
        if (matByName.mat_booth_hazard) matByName.mat_booth_hazard.color.set(p.hazard);
        if (matByName.mat_booth_stripe_a) matByName.mat_booth_stripe_a.color.set(p.stripeA);
        if (matByName.mat_booth_stripe_b) matByName.mat_booth_stripe_b.color.set(p.stripeB);
        if (matByName.mat_booth_beacon) {
            matByName.mat_booth_beacon.color.set(g);
            setDayEmissive(matByName.mat_booth_beacon, g, 0.30);
            setNightEmissive(matByName.mat_booth_beacon, g, 1.55);
        }
        if (matByName.mat_booth_eave_light) {
            setDayEmissive(matByName.mat_booth_eave_light, '#FFBE55', 0.18);
            setNightEmissive(matByName.mat_booth_eave_light, '#FFBE55', 1.40);
        }
    });

    // 1. Stepped Concrete Island Plinth (zero coplanar Z-fighting)
    const plinthBase = markNamedPart(makeMesh('booth_plinth_base', makeRoundedBox(L.plinthW + 0.14 * S, L.plinthH * 0.55, L.plinthD + 0.14 * S, 0.04 * S, 2, 2.45), matConcrete));
    plinthBase.position.set(L.plinthCenterX, L.plinthH * 0.275, 0);
    animGroup.add(plinthBase);

    const plinthTop = markNamedPart(makeMesh('booth_plinth_top', makeRoundedBox(L.plinthW, L.plinthH * 0.55, L.plinthD, 0.04 * S, 2, 2.45), matConcrete));
    plinthTop.position.set(L.plinthCenterX, L.plinthH * 0.725, 0);
    animGroup.add(plinthTop);

    const floorY = L.plinthH - 0.015 * S;

    // 2. Lower Armored Dado Hull & Kickplate
    const lowerHull = markNamedPart(makeMesh('booth_lower_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW, L.dadoH, L.boothD, 0.06 * S, 2, 2.45, 0.96)), matHull));
    lowerHull.position.set(0, floorY + L.dadoH * 0.5, 0);
    animGroup.add(lowerHull);

    const kickTrim = makeMesh('booth_kick_trim', makeRoundedBox(L.boothW + 0.06 * S, 0.14 * S, L.boothD + 0.06 * S, 0.025 * S, 1, 2.5), matTrim);
    kickTrim.position.set(0, floorY + 0.07 * S, 0);
    animGroup.add(kickTrim);

    const beltBand = makeMesh('booth_belt_band', makeRoundedBox(L.boothW + 0.05 * S, 0.08 * S, L.boothD + 0.05 * S, 0.02 * S, 1, 2.5), matHazard);
    beltBand.position.set(0, floorY + L.dadoH - 0.04 * S, 0);
    animGroup.add(beltBand);

    // 3. Four Corner Structural Pilasters
    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.cabinH + 0.04 * S, L.pilasterW, 0.03 * S, 2, 2.55));
    const pilX = L.boothW * 0.5 - L.pilasterW * 0.38;
    const pilZ = L.boothD * 0.5 - L.pilasterW * 0.38;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`booth_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matTrim);
            pil.position.set(sx * pilX, floorY + L.cabinH * 0.5, sz * pilZ);
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    // 4. Solid Armored Rear Wall + Recessed Service Door Alcove (-Z)
    const rearWall = markNamedPart(makeMesh('booth_rear_wall', makeRoundedBox(L.boothW - L.pilasterW * 1.1, L.winH + 0.06 * S, 0.16 * S, 0.03 * S, 1, 2.5), matHull));
    rearWall.position.set(0, floorY + L.dadoH + L.winH * 0.5, -(L.boothD * 0.5 - 0.09 * S));
    animGroup.add(rearWall);

    const rearDoorAlcove = markNamedPart(makeMesh('booth_rear_door_alcove', makeRecessedPanel(0.84 * S, 1.72 * S, 0.22 * S, 0.08 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matTrim));
    rearDoorAlcove.position.set(-0.26 * S, floorY + 0.88 * S, -(L.boothD * 0.5 + 0.04 * S));
    animGroup.add(rearDoorAlcove);

    const rearDoorLeaf = makeMesh('booth_rear_door_leaf', makeRoundedBox(0.66 * S, 1.54 * S, 0.05 * S, 0.015 * S, 1, 2.5), matHull);
    rearDoorLeaf.position.set(-0.26 * S, floorY + 0.88 * S, -(L.boothD * 0.5 + 0.03 * S));
    animGroup.add(rearDoorLeaf);

    const doorHandle = makeMesh('booth_rear_door_handle', makeRoundedBox(0.14 * S, 0.035 * S, 0.06 * S, 0.01 * S, 1, 2.4), matSteel);
    doorHandle.position.set(-0.04 * S, floorY + 0.90 * S, -(L.boothD * 0.5 + 0.075 * S));
    animGroup.add(doorHandle);

    // 5. Rear Exterior AC Condenser Unit + Conduit + Breaker Box (back_34 detail)
    const acX = L.boothW * 0.24;
    const acY = floorY + 1.38 * S;
    const acZ = -(L.boothD * 0.5 + 0.16 * S);
    const acUnit = markNamedPart(makeMesh('booth_ac_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.26 * S, 0.03 * S, 2, 2.45)), matRoof));
    acUnit.position.set(acX, acY, acZ);
    animGroup.add(acUnit);

    const acFanGeo = makeLatheProfile([[0, -0.02 * S], [0.14 * S, -0.02 * S], [0.14 * S, 0.02 * S], [0, 0.02 * S]], 12);
    acFanGeo.rotateX(Math.PI * 0.5);
    const acFan = makeMesh('booth_ac_fan_grille', acFanGeo, matTrim);
    acFan.position.set(acX - 0.08 * S, acY, acZ - 0.135 * S);
    animGroup.add(acFan);
    acFanGeo.dispose();

    makeStrutBetween('booth_ac_bracket_l', [acX + 0.18 * S, acY - 0.18 * S, -(L.boothD * 0.5 - 0.02 * S)], [acX + 0.18 * S, acY - 0.18 * S, acZ - 0.08 * S], 0.022 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('booth_ac_bracket_r', [acX - 0.18 * S, acY - 0.18 * S, -(L.boothD * 0.5 - 0.02 * S)], [acX - 0.18 * S, acY - 0.18 * S, acZ - 0.08 * S], 0.022 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('booth_ac_conduit', [acX + 0.24 * S, acY - 0.12 * S, acZ + 0.04 * S], [acX + 0.24 * S, floorY + 0.72 * S, -(L.boothD * 0.5 + 0.06 * S)], 0.018 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

    const breakerBox = makeMesh('booth_breaker_box', makeRoundedBox(0.32 * S, 0.42 * S, 0.12 * S, 0.02 * S, 1, 2.5), matSteel);
    breakerBox.position.set(acX + 0.06 * S, floorY + 0.62 * S, -(L.boothD * 0.5 + 0.06 * S));
    animGroup.add(breakerBox);

    // 6. Observation Window Bays, Service Counter Ledge & Tinted Glass
    const winMidY = floorY + L.dadoH + L.winH * 0.5;
    const frontSill = markNamedPart(makeMesh('booth_front_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW - L.pilasterW * 0.6, 0.09 * S, 0.32 * S, 0.025 * S, 2, 2.4)), matSteel));
    frontSill.position.set(0, floorY + L.dadoH + 0.04 * S, L.boothD * 0.5 + 0.09 * S);
    animGroup.add(frontSill);

    const frontGlass = markNamedPart(makeMesh('booth_front_glass', makeRoundedBox(L.boothW - L.pilasterW * 1.4, L.winH - 0.08 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlass, false));
    frontGlass.position.set(0, winMidY + 0.02 * S, L.boothD * 0.5 - 0.06 * S);
    animGroup.add(frontGlass);

    const frontMullion = makeMesh('booth_front_mullion', makeRoundedBox(0.05 * S, L.winH - 0.06 * S, 0.07 * S, 0.01 * S, 1, 2.5), matTrim);
    frontMullion.position.set(0.18 * S, winMidY + 0.02 * S, L.boothD * 0.5 - 0.055 * S);
    animGroup.add(frontMullion);

    const sideSillGeo = makeRoundedBox(0.16 * S, 0.08 * S, L.boothD - L.pilasterW * 1.2, 0.02 * S, 1, 2.5);
    const sideGlassGeo = makeRoundedBox(0.04 * S, L.winH - 0.08 * S, L.boothD - L.pilasterW * 1.6, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const sSill = makeMesh(`booth_side_sill_${sx > 0 ? 'l' : 'r'}`, sideSillGeo, matTrim);
        sSill.position.set(sx * (L.boothW * 0.5 - 0.03 * S), floorY + L.dadoH + 0.03 * S, 0);
        const sGlass = makeMesh(`booth_side_glass_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
        sGlass.position.set(sx * (L.boothW * 0.5 - 0.06 * S), winMidY + 0.02 * S, 0);
        animGroup.add(sSill, sGlass);
    }
    sideSillGeo.dispose();
    sideGlassGeo.dispose();

    const intercomBox = makeMesh('booth_intercom_box', makeRoundedBox(0.16 * S, 0.24 * S, 0.07 * S, 0.015 * S, 1, 2.5), matSteel);
    intercomBox.position.set(pilX, floorY + 1.24 * S, pilZ + L.pilasterW * 0.5 + 0.025 * S);
    animGroup.add(intercomBox);

    // 7. Interior Guard Workstation (visible through 360-degree glass)
    const desk = markNamedPart(makeMesh('booth_interior_desk', makeRoundedBox(L.boothW - 0.42 * S, 0.07 * S, 0.52 * S, 0.02 * S, 1, 2.4), matDesk));
    desk.position.set(0, floorY + L.dadoH - 0.06 * S, L.boothD * 0.5 - 0.40 * S);
    animGroup.add(desk);

    const monitorBody = makeMesh('booth_interior_monitor', makeRoundedBox(0.42 * S, 0.28 * S, 0.06 * S, 0.015 * S, 1, 2.4), matTrim);
    monitorBody.position.set(-0.28 * S, floorY + L.dadoH + 0.16 * S, L.boothD * 0.5 - 0.34 * S);
    monitorBody.rotation.y = 0.22;
    animGroup.add(monitorBody);

    const monitorScreen = makeMesh('booth_monitor_screen', makeRoundedBox(0.36 * S, 0.22 * S, 0.02 * S, 0.005 * S, 1, 2.4), matBeaconGlow, false);
    monitorScreen.position.set(-0.28 * S, floorY + L.dadoH + 0.16 * S, L.boothD * 0.5 - 0.375 * S);
    monitorScreen.rotation.y = 0.22;
    animGroup.add(monitorScreen);

    const chairSeat = makeMesh('booth_interior_chair_seat', makeRoundedBox(0.40 * S, 0.08 * S, 0.40 * S, 0.025 * S, 1, 2.3), matTrim);
    chairSeat.position.set(0.10 * S, floorY + 0.48 * S, -0.18 * S);
    const chairBack = makeMesh('booth_interior_chair_back', makeRoundedBox(0.38 * S, 0.46 * S, 0.08 * S, 0.025 * S, 1, 2.3), matTrim);
    chairBack.position.set(0.10 * S, floorY + 0.74 * S, -0.36 * S);
    animGroup.add(chairSeat, chairBack);

    // 8. Chunky Cantilevered Overhanging Roof & Under-Eave Downlights
    const roofBaseY = floorY + L.cabinH - 0.02 * S;
    const roofSoffit = markNamedPart(makeMesh('booth_roof_soffit', makeRoundedBox(L.boothW + L.roofOverhang * 1.45, L.roofSoffitH, L.boothD + L.roofOverhang * 1.65, 0.04 * S, 2, 2.45), matTrim));
    roofSoffit.position.set(0, roofBaseY + L.roofSoffitH * 0.5, 0.06 * S);
    animGroup.add(roofSoffit);

    const roofCanopyY = roofBaseY + L.roofSoffitH - 0.015 * S;
    const roofCanopy = markNamedPart(makeMesh('booth_roof_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + L.roofOverhang * 1.9, L.roofCanopyH, L.boothD + L.roofOverhang * 2.1, 0.06 * S, 2, 2.45, 0.94)), matRoof));
    roofCanopy.position.set(0, roofCanopyY + L.roofCanopyH * 0.5, 0.08 * S);
    animGroup.add(roofCanopy);

    const roofTopY = roofCanopyY + L.roofCanopyH;
    const roofParapet = makeMesh('booth_roof_parapet', makeRoundedBox(L.boothW + 0.12 * S, 0.09 * S, L.boothD + 0.12 * S, 0.025 * S, 1, 2.5), matTrim);
    roofParapet.position.set(0, roofTopY + 0.03 * S, 0.02 * S);
    animGroup.add(roofParapet);

    const eaveGeo = makeRoundedBox(0.32 * S, 0.03 * S, 0.12 * S, 0.01 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const eaveLight = makeMesh(`booth_eave_light_${sx > 0 ? 'l' : 'r'}`, eaveGeo, matWarmLight, false);
        eaveLight.position.set(sx * (L.boothW * 0.30), roofBaseY - 0.005 * S, L.boothD * 0.5 + 0.14 * S);
        animGroup.add(eaveLight);
    }
    eaveGeo.dispose();

    // 9. Rooftop Illuminated SECURITY Header Sign (512px Canvas Decal)
    const signW = Math.min(L.boothW * 0.84, 1.72 * S);
    const signH = 0.34 * S;
    const signY = roofTopY + 0.28 * S;
    const signZ = L.boothD * 0.5 + 0.12 * S;
    const signBox = markNamedPart(makeMesh('booth_roof_sign_box', bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.12 * S, 0.025 * S, 2, 2.5)), matTrim));
    signBox.position.set(0, signY, signZ);
    animGroup.add(signBox);

    for (const sx of [-1, 1]) {
        makeStrutBetween(`booth_sign_strut_${sx > 0 ? 'l' : 'r'}`, [sx * (signW * 0.34), roofTopY - 0.02 * S, signZ], [sx * (signW * 0.34), signY - signH * 0.42, signZ], 0.026 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }

    const matSignDecal = makeCanvasDecal('mat_booth_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2432';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(10, 10, w - 20, 14);
        ctx2d.fillRect(10, h - 24, w - 20, 14);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = '900 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECURITY', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 512, height: 144, transparent: false, roughness: 0.24, metalness: 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
        nightEmissive: '#E6F7FF', nightEmissiveIntensity: 1.05
    });
    mountSurfaceDecal('booth_sign_decal', signBox, matSignDecal, [signW * 0.90, signH * 0.80], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 10. Hero Asymmetric Rooftop Gear: Strobe Beacon, CCTV Camera & Comms Antenna
    const beaconX = L.boothW * 0.34;
    const beaconZ = L.boothD * 0.18;
    const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.12, 0.08 * S], [L.rBeacon * 0.96, 0.12 * S], [0, 0.12 * S]], 14);
    const beaconBase = makeMesh('booth_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(beaconX, roofTopY + 0.06 * S, beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCore = markNamedPart(makeMesh('beacon_core', new THREE.SphereGeometry(L.rBeacon * 0.62, 10, 8), matBeaconGlow, false));
    beaconCore.position.set(beaconX, roofTopY + 0.22 * S, beaconZ);
    animGroup.add(beaconCore);

    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [L.rBeacon * 0.98, 0], [L.rBeacon * 0.96, 0.10 * S],
        [L.rBeacon * 0.80, 0.17 * S], [L.rBeacon * 0.45, 0.21 * S], [0, 0.22 * S]
    ], 14);
    const beaconDome = makeMesh('booth_beacon_dome', beaconDomeGeo, matGlass, false);
    beaconDome.position.set(beaconX, roofTopY + 0.17 * S, beaconZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    // CCTV Camera on front-right fascia (-X, +Z)
    const cctvRootX = -(L.boothW * 0.42);
    const cctvRootZ = L.boothD * 0.5 + L.roofOverhang * 0.88;
    const cctvY = roofCanopyY + 0.02 * S;
    makeStrutBetween('booth_cctv_arm', [cctvRootX, cctvY, cctvRootZ - 0.10 * S], [cctvRootX - 0.10 * S, cctvY - 0.10 * S, cctvRootZ + 0.16 * S], 0.022 * S, matTrim, { parent: animGroup, embed: 0.02 * S });

    const cctvHousing = markNamedPart(makeMesh('booth_cctv_housing', makeRoundedBox(0.14 * S, 0.13 * S, 0.28 * S, 0.025 * S, 2, 2.4), matRoof));
    cctvHousing.position.set(cctvRootX - 0.11 * S, cctvY - 0.12 * S, cctvRootZ + 0.22 * S);
    cctvHousing.rotation.set(0.32, -0.24, 0);
    animGroup.add(cctvHousing);

    const cctvLensGeo = makeLatheProfile([[0, -0.02 * S], [L.rLens, -0.02 * S], [L.rLens, 0.03 * S], [0, 0.03 * S]], 10);
    cctvLensGeo.rotateX(Math.PI * 0.5);
    const cctvLens = makeMesh('booth_cctv_lens', cctvLensGeo, matTrim);
    cctvLens.position.set(cctvRootX - 0.14 * S, cctvY - 0.16 * S, cctvRootZ + 0.34 * S);
    cctvLens.rotation.set(0.32, -0.24, 0);
    animGroup.add(cctvLens);
    cctvLensGeo.dispose();

    const cctvLed = makeMesh('booth_cctv_led', new THREE.SphereGeometry(0.016 * S, 6, 6), matRedLed, false);
    cctvLed.position.set(cctvRootX - 0.09 * S, cctvY - 0.10 * S, cctvRootZ + 0.34 * S);
    animGroup.add(cctvLed);

    // Rear-right rooftop comms antenna (-X, -Z)
    const antX = -(L.boothW * 0.34);
    const antZ = -(L.boothD * 0.28);
    const antBase = makeMesh('booth_antenna_base', makeRoundedBox(0.18 * S, 0.12 * S, 0.18 * S, 0.025 * S, 1, 2.5), matTrim);
    antBase.position.set(antX, roofTopY + 0.08 * S, antZ);
    animGroup.add(antBase);

    const antWhipGeo = makeTaperedTube([[antX, roofTopY + 0.12 * S, antZ], [antX, roofTopY + 0.58 * S, antZ], [antX, roofTopY + 0.98 * S, antZ]], [0.026 * S, 0.016 * S, 0.008 * S], 8, 8);
    const antWhip = markNamedPart(makeMesh('booth_antenna_whip', antWhipGeo, matSteel));
    animGroup.add(antWhip);
    antWhipGeo.dispose();

    // 11. Front Plinth Protective Bollards (clamped inside plinth footprint)
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.15, 0], [L.rBollard * 1.15, 0.05 * S],
        [L.rBollard, 0.07 * S], [L.rBollard, 0.62 * S], [L.rBollard * 0.72, 0.68 * S], [0, 0.70 * S]
    ], 12);
    const bollardBandGeo = makeLatheProfile([[0, 0], [L.rBollard * 1.04, 0], [L.rBollard * 1.04, 0.10 * S], [0, 0.10 * S]], 12);
    const bollardPositions = [
        [-(L.boothW * 0.44), L.plinthD * 0.5 - 0.20 * S],
        [L.boothW * 0.44, L.plinthD * 0.5 - 0.20 * S]
    ];
    for (const [bi, [bx, bz]] of bollardPositions.entries()) {
        const bol = makeMesh(`booth_bollard_${bi + 1}`, bollardGeo, matHazard);
        bol.position.set(bx, floorY, bz);
        const band = makeMesh(`booth_bollard_band_${bi + 1}`, bollardBandGeo, matTrim);
        band.position.set(bx, floorY + 0.44 * S, bz);
        animGroup.add(bol, band);
    }
    bollardGeo.dispose();
    bollardBandGeo.dispose();

    // 12. Optional Articulated Boom Barrier Gate (hasBarrierGate structure knob)
    let barrierCabinet = null;
    let barrierArmOffset = null;
    if (hasBarrierGate) {
        const cabX = L.boothW * 0.5 + 0.48 * S;
        const cabZ = 0.34 * S;

        barrierCabinet = markNamedPart(makeMesh('barrier_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.045 * S, 2, 2.45, 0.94)), matHazard));
        barrierCabinet.position.set(cabX, floorY + L.cabH * 0.5, cabZ);
        animGroup.add(barrierCabinet);

        const cabCap = makeMesh('barrier_cabinet_cap', makeRoundedBox(L.cabW + 0.04 * S, 0.09 * S, L.cabD + 0.04 * S, 0.025 * S, 1, 2.5), matTrim);
        cabCap.position.set(cabX, floorY + L.cabH + 0.02 * S, cabZ);
        animGroup.add(cabCap);

        const cabHatch = makeMesh('barrier_cabinet_hatch', makeRecessedPanel(L.cabW * 0.70, L.cabH * 0.52, 0.08 * S, 0.035 * S, 0.04 * S, 0.012 * S), matTrim);
        cabHatch.position.set(cabX, floorY + L.cabH * 0.44, cabZ + L.cabD * 0.5 + 0.015 * S);
        animGroup.add(cabHatch);

        const matHazardDecal = makeCanvasDecal('mat_barrier_hazard_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F2C12E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#1E232A';
            for (let i = -h; i < w + h; i += 44) {
                ctx2d.beginPath();
                ctx2d.moveTo(i, 0);
                ctx2d.lineTo(i + 22, 0);
                ctx2d.lineTo(i + 22 - h, h);
                ctx2d.lineTo(i - h, h);
                ctx2d.closePath();
                ctx2d.fill();
            }
        }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.05 });
        mountSurfaceDecal('barrier_hazard_stripe', barrierCabinet, matHazardDecal, [L.cabW * 0.72, 0.16 * S], { face: '+z', offsetUV: [0, 0.34 * S], surfaceOffset: 0.006 * S, parent: animGroup });

        const statusLed = makeMesh('barrier_status_led', new THREE.SphereGeometry(0.032 * S, 8, 6), gateOpen > 0.4 ? matBeaconGlow : matRedLed, false);
        statusLed.position.set(cabX, floorY + L.cabH + 0.085 * S, cabZ);
        animGroup.add(statusLed);

        // Zeroed Rest Pose pivot on cabinet front face; preview gateOpen sunk into offset group
        const armPivotY = floorY + L.cabH * 0.74;
        const armPivotZ = cabZ + L.cabD * 0.5 + 0.07 * S;
        const barrierArmPivot = mountPivotAtLocal('barrier_arm_pivot', animGroup, [cabX, armPivotY, armPivotZ], {
            role: 'barrier_gate',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [0, 82] },
            defaultOpenRatio: gateOpen
        });

        const openAngleRad = gateOpen * (78 * Math.PI / 180);
        barrierArmOffset = makeOffsetGroup(barrierArmPivot, 'barrier_arm_offset', { rot: [0, 0, openAngleRad] });

        const hubGeo = makeLatheProfile([[0, -0.07 * S], [L.rHub, -0.07 * S], [L.rHub, 0.07 * S], [0, 0.07 * S]], 12);
        hubGeo.rotateX(Math.PI * 0.5);
        const armHub = markNamedPart(makeMesh('barrier_arm_hub', hubGeo, matSteel));
        barrierArmOffset.add(armHub);
        hubGeo.dispose();

        const counterweight = makeMesh('barrier_arm_counterweight', makeRoundedBox(0.32 * S, 0.16 * S, 0.12 * S, 0.025 * S, 1, 2.4), matTrim);
        counterweight.position.set(-0.22 * S, 0, 0);
        barrierArmOffset.add(counterweight);

        const segCount = 6;
        const segLen = L.armLen / segCount;
        const armSegGeo = makeRoundedBox(segLen - 0.004 * S, 0.085 * S, 0.055 * S, 0.015 * S, 1, 2.4);
        for (let i = 0; i < segCount; i++) {
            const seg = makeMesh(`barrier_arm_seg_${i + 1}`, armSegGeo, i % 2 === 0 ? matStripeA : matStripeB);
            seg.position.set(0.08 * S + (i + 0.5) * segLen, 0, 0);
            barrierArmOffset.add(seg);
        }
        armSegGeo.dispose();

        const armTipLed = makeMesh('barrier_arm_tip_led', makeRoundedBox(0.10 * S, 0.092 * S, 0.062 * S, 0.018 * S, 1, 2.4), matBeaconGlow, false);
        armTipLed.position.set(0.08 * S + L.armLen + 0.04 * S, 0, 0);
        barrierArmOffset.add(armTipLed);
    }

    // 13. Standard Building Sockets (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill', animGroup, [0, floorY + L.dadoH + 0.09 * S, L.boothD * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // 14. Analytical Colliders (1-3 total)
    addAutoCollider([plinthBase, lowerHull, roofCanopy], { name: 'col_booth_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (barrierCabinet && barrierArmOffset) {
        addAutoCollider(barrierCabinet, { name: 'col_barrier_cabinet', type: 'box', parentNode: animGroup, layer: 'mechanism' });
        addAutoCollider(barrierArmOffset, { name: 'col_barrier_arm', type: 'box', parentNode: barrierArmOffset, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}