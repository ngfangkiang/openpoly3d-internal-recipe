// Asset: prison_guard_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Tactical watchtower with tapered concrete core, battered steel truss legs, catwalk booth, rear caged ladder, and 360° rotary searchlight.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot + rotor_pivot beacon) | Align: bottom-only

export const meta = {
    id: 'prison_guard_tower',
    name: 'Prison Guard Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'rotary_searchlight', 'equippable_sockets'],
    sceneTags: ['tower', 'guard_tower', 'prison', 'watchtower', 'security', 'searchlight', 'tower_defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'penitentiary_slate', options: ['penitentiary_slate', 'desert_outpost', 'black_site_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 6.4, min: 5.2, max: 7.6, step: 0.6 },
        hasPerimeterArmor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Penitentiary Slate Tower', values: { colorway: 'penitentiary_slate', accentColor: '', towerHeight: 6.4, hasPerimeterArmor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Yard Post', values: { colorway: 'penitentiary_slate', accentColor: '', towerHeight: 5.2, hasPerimeterArmor: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Max-Security Citadel Tower', values: { colorway: 'black_site_ops', accentColor: '', towerHeight: 7.6, hasPerimeterArmor: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lockdown Night Watch', values: { colorway: 'black_site_ops', accentColor: '#FF9E2C', towerHeight: 7.0, hasPerimeterArmor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Outpost Watchtower', values: { colorway: 'desert_outpost', accentColor: '#00E5FF', towerHeight: 5.8, hasPerimeterArmor: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['prison_cell_wall_2m', 'perimeter_razor_fence', 'riot_guard_officer', 'security_patrol_van'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['penitentiary_slate', 'desert_outpost', 'black_site_ops'], 'penitentiary_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 5.2, 7.6, 6.4);
    const hasPerimeterArmor = options.hasPerimeterArmor !== undefined ? Boolean(options.hasPerimeterArmor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasPerimeterArmor, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        penitentiary_slate: {
            concrete: '#828A94', concreteDark: '#636B75', steelDark: '#3A414A',
            steelBright: '#AEB8C4', roof: '#46525E', hazard: '#D89A2B',
            windowGlow: '#FFAE42', beamGlow: '#FFF2CC', beacon: '#FF3B30'
        },
        desert_outpost: {
            concrete: '#C6B398', concreteDark: '#9E8B72', steelDark: '#47433E',
            steelBright: '#B8B0A4', roof: '#6A5643', hazard: '#D97B29',
            windowGlow: '#FFC05C', beamGlow: '#E8F9FF', beacon: '#FF6B2B'
        },
        black_site_ops: {
            concrete: '#5E6670', concreteDark: '#434A54', steelDark: '#2A3038',
            steelBright: '#8F9AA8', roof: '#2E3844', hazard: '#E0A82E',
            windowGlow: '#FF9E2C', beamGlow: '#D6F6FF', beacon: '#FF2D55'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.penitentiary_slate;
    const beamHex = resolveHex(accentColor, pal.beamGlow);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const plinthH = 0.28 * S;
    const padH = 0.20 * S;
    const shaftBaseY = plinthH + padH - 0.03 * S;
    const shaftH = (towerHeight - 2.35) * S;
    const deckH = 0.24 * S;
    const deckBotY = shaftBaseY + shaftH - 0.04 * S;
    const deckTopY = deckBotY + deckH;
    const boothH = 2.02 * S;
    const boothBaseY = deckTopY - 0.03 * S;
    const roofBaseY = boothBaseY + boothH - 0.06 * S;
    const pitchH = 0.86 * S;
    const turretPadH = 0.16 * S;
    const turretPadY = roofBaseY + pitchH + 0.04 * S;
    const yawPivotY = turretPadY + turretPadH * 0.5 + 0.08 * S;

    const L = strictLayout({
        S,
        plinthW: 3.85 * S, plinthH, plinthD: 3.85 * S,
        padW: 3.25 * S, padH, padD: 3.25 * S,
        shaftW: 1.56 * S, shaftD: 1.56 * S, shaftH, shaftBaseY, shaftTaper: 0.86,
        legSpreadBot: 1.32 * S, legSpreadTop: 1.18 * S, rLeg: 0.105 * S,
        deckW: 3.36 * S, deckD: 3.36 * S, deckH, deckBotY, deckTopY,
        railH: 0.96 * S,
        boothW: 2.18 * S, boothD: 2.18 * S, boothH, boothBaseY, boothTaper: 0.94,
        roofW: 3.06 * S, roofD: 3.06 * S, pitchH, roofThick: 0.14 * S, roofSag: 0.05 * S, roofBaseY,
        turretPadW: 0.92 * S, turretPadH, turretPadY,
        yawPivotY, trunnionH: 0.34 * S, rLamp: 0.22 * S, lampLen: 0.48 * S,
        rBeacon: 0.11 * S, rBollard: 0.085 * S
    });

    const matConcrete = makeMat('mat_tower_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'subtle'
    });
    const matConcreteDark = makeMat('mat_tower_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matSteelDark = makeMat('mat_tower_steel_dark', 'metal_hardware', {
        color: pal.steelDark, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines'
    });
    const matSteelBright = makeMat('mat_tower_steel_bright', 'metal_hardware', {
        color: pal.steelBright, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.62, metalness: 0.16, microKind: 'panel_lines'
    });
    const matHazard = makeMat('mat_tower_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.14
    });
    const matWindowGlow = makeMat('mat_tower_window_glow', 'emissive_core', {
        color: nightMode ? pal.windowGlow : '#6E95B0',
        roughness: 0.14, metalness: 0.18,
        emissive: pal.windowGlow, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: '#7FA8C4', dayEmissiveIntensity: 0.12,
        nightEmissive: pal.windowGlow, nightEmissiveIntensity: 1.35
    });
    const matSearchlight = makeMat('mat_tower_searchlight', 'emissive_core', {
        color: beamHex, roughness: 0.10, metalness: 0.12,
        emissive: beamHex, emissiveIntensity: nightMode ? 1.85 : 0.25,
        dayEmissive: beamHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beamHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matBeaconGlow = makeMat('mat_tower_beacon_glow', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.24,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.penitentiary_slate;
        const bHex = rHex(applied.accentColor, p.beamGlow);
        const aHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_tower_concrete) matByName.mat_tower_concrete.color.set(p.concrete);
        if (matByName.mat_tower_concrete_dark) matByName.mat_tower_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_tower_steel_dark) matByName.mat_tower_steel_dark.color.set(p.steelDark);
        if (matByName.mat_tower_steel_bright) matByName.mat_tower_steel_bright.color.set(p.steelBright);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_hazard) matByName.mat_tower_hazard.color.set(p.hazard);
        if (matByName.mat_tower_window_glow) {
            matByName.mat_tower_window_glow.color.set(applied.nightMode ? p.windowGlow : '#6E95B0');
            setDayEmissive(matByName.mat_tower_window_glow, '#7FA8C4', 0.12);
            setNightEmissive(matByName.mat_tower_window_glow, p.windowGlow, 1.35);
        }
        if (matByName.mat_tower_searchlight) {
            matByName.mat_tower_searchlight.color.set(bHex);
            setDayEmissive(matByName.mat_tower_searchlight, bHex, 0.25);
            setNightEmissive(matByName.mat_tower_searchlight, bHex, 1.85);
        }
        if (matByName.mat_tower_beacon_glow) {
            matByName.mat_tower_beacon_glow.color.set(aHex);
            setDayEmissive(matByName.mat_tower_beacon_glow, aHex, 0.24);
            setNightEmissive(matByName.mat_tower_beacon_glow, aHex, 1.65);
        }
    });

    // 1. Plinth, Stepped Concrete Pad & Clamped Security Bollards
    const plinth = markNamedPart(makeMesh('tower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matConcreteDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const foundationPad = markNamedPart(makeMesh('tower_foundation_pad', makeRoundedBox(L.padW, L.padH, L.padD, 0.05 * S, 2, 2.45), matConcrete));
    foundationPad.position.set(0, L.plinthH + L.padH * 0.5 - 0.02 * S, 0);
    animGroup.add(foundationPad);

    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.26 * S, 0.46 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ft = makeMesh(`tower_footing_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footingGeo, matConcreteDark);
            ft.position.set(sx * L.legSpreadBot, L.plinthH + L.padH + 0.08 * S, sz * L.legSpreadBot);
            animGroup.add(ft);
        }
    }
    footingGeo.dispose();

    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.15, 0], [L.rBollard * 1.15, 0.08 * S],
        [L.rBollard, 0.12 * S], [L.rBollard, 0.52 * S], [L.rBollard * 0.85, 0.58 * S], [0, 0.60 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const bolX = sx * 0.72 * S;
        const bolZ = Math.min(L.plinthD * 0.5 - L.rBollard * 1.6, L.padD * 0.5 + 0.14 * S);
        const bol = makeMesh(`entry_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matHazard);
        bol.position.set(bolX, L.plinthH - 0.015 * S, bolZ);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 2. Tapered Central Concrete Core & Recessed Steel Access Door
    const coreShaft = markNamedPart(makeMesh('tower_core_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.06 * S, 2, 2.45, L.shaftTaper), matConcrete));
    coreShaft.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(coreShaft);

    const doorH = 1.56 * S;
    const doorD = 0.24 * S;
    const doorRecess = 0.16 * S;
    const doorBotY = L.plinthH + L.padH - 0.02 * S;
    const zWallAtDoorBot = L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * Math.max(0, (doorBotY - L.shaftBaseY) / L.shaftH));
    const doorCenterZ = zWallAtDoorBot + doorRecess - doorD * 0.5 + 0.06 * S;
    const accessDoor = markNamedPart(makeMesh('tower_access_door', makeRecessedPanel(0.88 * S, doorH, doorD, 0.09 * S, doorRecess, 0.02 * S), matSteelDark));
    accessDoor.position.set(0, doorBotY + doorH * 0.5, doorCenterZ);
    animGroup.add(accessDoor);

    const doorHandle = makeMesh('tower_door_handle', makeRoundedBox(0.05 * S, 0.22 * S, 0.07 * S, 0.015 * S, 1, 2.5), matSteelBright);
    doorHandle.position.set(0.24 * S, doorBotY + doorH * 0.48, doorCenterZ + doorD * 0.5 - doorRecess + 0.03 * S);
    animGroup.add(doorHandle);

    const doorBadgeMat = makeCanvasDecal('mat_tower_door_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, w, h * 0.28);
        ctx2d.fillStyle = '#1C2026';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 + 8, h * 0.28);
            ctx2d.lineTo(i * 44 - 14, h * 0.28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF3F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AUTHORIZED', w * 0.5, h * 0.56, w * 0.86);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('ONLY // SEC-04', w * 0.5, h * 0.80, w * 0.86);
    }, { width: 256, height: 192, roughness: 0.42, metalness: 0.15 });
    mountSurfaceDecal('tower_door_sign', accessDoor, doorBadgeMat, [0.54 * S, 0.36 * S], {
        face: '+z', insideRecess: true, offsetUV: [0, 0.22 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Asymmetric side power box + conduit on -X base (strictly below yawPivotY)
    const jBoxX = -(L.shaftW * 0.5 + 0.11 * S);
    const jBoxY = L.shaftBaseY + 1.05 * S;
    const jBox = markNamedPart(makeMesh('tower_power_box', makeRoundedBox(0.24 * S, 0.56 * S, 0.44 * S, 0.025 * S, 2, 2.5), matSteelDark));
    jBox.position.set(jBoxX, jBoxY, 0.14 * S);
    animGroup.add(jBox);
    makeStrutBetween('tower_power_conduit', [jBoxX + 0.02 * S, jBoxY + 0.24 * S, 0.14 * S], [-(L.shaftW * 0.45), L.deckBotY + 0.04 * S, 0.14 * S], 0.032 * S, matSteelBright, { parent: animGroup, embed: 0.03 * S });

    // 3. Four Battered Steel Support Legs, Mid Collar & X-Bracing
    const legBotY = L.plinthH + L.padH + 0.10 * S;
    const legTopY = L.deckBotY + 0.04 * S;
    const midY = legBotY + (legTopY - legBotY) * 0.50;
    const legMidSpread = (L.legSpreadBot + L.legSpreadTop) * 0.50;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `tower_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.legSpreadBot, legBotY, sz * L.legSpreadBot],
                [sx * L.legSpreadTop, legTopY, sz * L.legSpreadTop],
                [L.rLeg * 1.12, L.rLeg * 0.96],
                matSteelDark,
                { parent: animGroup, embed: 0.05 * S, radialSeg: 8 }
            );
            makeStrutBetween(
                `deck_gusset_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.shaftW * 0.42, L.deckBotY - 0.58 * S, sz * L.shaftD * 0.42],
                [sx * (L.deckW * 0.44), L.deckBotY + 0.02 * S, sz * (L.deckD * 0.44)],
                0.055 * S,
                matSteelDark,
                { parent: animGroup, embed: 0.04 * S, radialSeg: 6 }
            );
        }
    }

    // Horizontal mid-collar beams & non-overlapping diagonal cross-braces
    for (const sz of [-1, 1]) {
        makeStrutBetween(`mid_beam_z_${sz > 0 ? 'f' : 'b'}`, [-legMidSpread, midY, sz * legMidSpread], [legMidSpread, midY, sz * legMidSpread], 0.048 * S, matSteelDark, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        const zOffA = sz * (legMidSpread + 0.018 * S);
        const zOffB = sz * (legMidSpread - 0.018 * S);
        makeStrutBetween(`brace_z_a_${sz > 0 ? 'f' : 'b'}`, [-L.legSpreadBot, legBotY + 0.16 * S, zOffA], [legMidSpread, midY, zOffA], 0.032 * S, matSteelBright, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });
        makeStrutBetween(`brace_z_b_${sz > 0 ? 'f' : 'b'}`, [L.legSpreadBot, legBotY + 0.16 * S, zOffB], [-legMidSpread, midY, zOffB], 0.032 * S, matSteelBright, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });
        makeStrutBetween(`brace_uz_a_${sz > 0 ? 'f' : 'b'}`, [-legMidSpread, midY, zOffA], [L.legSpreadTop, legTopY - 0.08 * S, zOffA], 0.032 * S, matSteelBright, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });
        makeStrutBetween(`brace_uz_b_${sz > 0 ? 'f' : 'b'}`, [legMidSpread, midY, zOffB], [-L.legSpreadTop, legTopY - 0.08 * S, zOffB], 0.032 * S, matSteelBright, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });
    }
    for (const sx of [-1, 1]) {
        makeStrutBetween(`mid_beam_x_${sx > 0 ? 'l' : 'r'}`, [sx * legMidSpread, midY, -legMidSpread], [sx * legMidSpread, midY, legMidSpread], 0.048 * S, matSteelDark, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        const xOffA = sx * (legMidSpread + 0.018 * S);
        const xOffB = sx * (legMidSpread - 0.018 * S);
        makeStrutBetween(`brace_x_a_${sx > 0 ? 'l' : 'r'}`, [xOffA, legBotY + 0.16 * S, -L.legSpreadBot], [xOffA, midY, legMidSpread], 0.032 * S, matSteelBright, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });
        makeStrutBetween(`brace_x_b_${sx > 0 ? 'l' : 'r'}`, [xOffB, legBotY + 0.16 * S, L.legSpreadBot], [xOffB, midY, -legMidSpread], 0.032 * S, matSteelBright, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });
    }

    // Back-3/4 Feature: Rear Steel Access Ladder with Safety Cage Hoops (-Z)
    const ladderZ = -(L.shaftD * 0.5 + 0.22 * S);
    const ladderW = 0.44 * S;
    const ladderTopY = L.deckTopY + 0.12 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(`ladder_rail_${sx > 0 ? 'l' : 'r'}`, [sx * ladderW * 0.5, L.plinthH + L.padH - 0.02 * S, ladderZ], [sx * ladderW * 0.5, ladderTopY, ladderZ], 0.024 * S, matSteelBright, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    }
    const rungCount = Math.max(7, Math.round(L.shaftH / (0.44 * S)));
    for (let i = 0; i < rungCount; i++) {
        const ry = L.plinthH + L.padH + 0.24 * S + (i / (rungCount - 1)) * (L.deckTopY - L.plinthH - L.padH - 0.36 * S);
        makeStrutBetween(`ladder_rung_${i + 1}`, [-ladderW * 0.5, ry, ladderZ], [ladderW * 0.5, ry, ladderZ], 0.016 * S, matSteelBright, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
    }
    for (let h = 0; h < 3; h++) {
        const hy = L.shaftBaseY + L.shaftH * (0.36 + h * 0.25);
        const hoopPts = [];
        for (let a = 0; a <= 8; a++) {
            const ang = Math.PI * (a / 8);
            hoopPts.push([Math.cos(ang) * 0.34 * S, hy, ladderZ - Math.sin(ang) * 0.34 * S]);
        }
        const hoop = makeMesh(`ladder_cage_hoop_${h + 1}`, makeTaperedTube(hoopPts, 0.018 * S, 12, 6), matSteelDark);
        animGroup.add(hoop);
    }

    // 4. Cantilevered Catwalk Deck, Railings & Optional Perimeter Armor
    const catwalkDeck = markNamedPart(makeMesh('tower_catwalk_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45)), matConcreteDark));
    catwalkDeck.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(catwalkDeck);

    const sectorSignMat = makeCanvasDecal('mat_tower_sector_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(14, 14, 72, h - 28);
        ctx2d.fillStyle = '#1E232A';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('04', 50, h * 0.52, 62);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('SECTOR WATCHTOWER', w * 0.58, h * 0.52, w * 0.72);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.16 });
    mountSurfaceDecal('tower_fascia_plaque', catwalkDeck, sectorSignMat, [1.46 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Catwalk corner & mid posts + top/mid rails (leave rear ladder entry gap on -Z center)
    const railInset = L.deckW * 0.5 - 0.12 * S;
    const railPostGeo = makeRoundedBox(0.08 * S, L.railH, 0.08 * S, 0.015 * S, 1, 2.5);
    const postCoords = [
        [-railInset, -railInset], [railInset, -railInset], [-railInset, railInset], [railInset, railInset],
        [0, railInset], [-railInset, 0], [railInset, 0], [-0.42 * S, -railInset], [0.42 * S, -railInset]
    ];
    for (let i = 0; i < postCoords.length; i++) {
        const [px, pz] = postCoords[i];
        const post = makeMesh(`catwalk_post_${i + 1}`, railPostGeo, matSteelDark);
        post.position.set(px, L.deckTopY + L.railH * 0.5 - 0.02 * S, pz);
        animGroup.add(post);
    }
    railPostGeo.dispose();

    const railYLevels = [L.deckTopY + L.railH - 0.05 * S, L.deckTopY + L.railH * 0.52];
    for (let li = 0; li < railYLevels.length; li++) {
        const ry = railYLevels[li];
        const railSpan = railInset * 2 - 0.08 * S;
        const fRail = makeMesh(`catwalk_rail_f_${li + 1}`, makeRoundedBox(railSpan, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.5), matSteelBright);
        fRail.position.set(0, ry, railInset);
        const lRail = makeMesh(`catwalk_rail_l_${li + 1}`, makeRoundedBox(0.055 * S, 0.055 * S, railSpan, 0.012 * S, 1, 2.5), matSteelBright);
        lRail.position.set(railInset, ry, 0);
        const rRail = makeMesh(`catwalk_rail_r_${li + 1}`, makeRoundedBox(0.055 * S, 0.055 * S, railSpan, 0.012 * S, 1, 2.5), matSteelBright);
        rRail.position.set(-railInset, ry, 0);
        const sideBackLen = railInset - 0.42 * S - 0.04 * S;
        const bRailL = makeMesh(`catwalk_rail_bl_${li + 1}`, makeRoundedBox(sideBackLen, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.5), matSteelBright);
        bRailL.position.set(0.42 * S + sideBackLen * 0.5 + 0.02 * S, ry, -railInset);
        const bRailR = makeMesh(`catwalk_rail_br_${li + 1}`, makeRoundedBox(sideBackLen, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.5), matSteelBright);
        bRailR.position.set(-(0.42 * S + sideBackLen * 0.5 + 0.02 * S), ry, -railInset);
        animGroup.add(fRail, lRail, rRail, bRailL, bRailR);
    }

    if (hasPerimeterArmor) {
        const shieldH = 0.68 * S;
        const shieldY = L.deckTopY + shieldH * 0.5 + 0.04 * S;
        const fShield = markNamedPart(makeMesh('parapet_shield_f', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.32 * S, shieldH, 0.07 * S, 0.016 * S, 1, 2.5)), matSteelDark));
        fShield.position.set(0, shieldY, railInset + 0.05 * S);
        const lShield = makeMesh('parapet_shield_l', bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, shieldH, L.deckD - 0.32 * S, 0.016 * S, 1, 2.5)), matSteelDark);
        lShield.position.set(railInset + 0.05 * S, shieldY, 0);
        const rShield = makeMesh('parapet_shield_r', bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, shieldH, L.deckD - 0.32 * S, 0.016 * S, 1, 2.5)), matSteelDark);
        rShield.position.set(-(railInset + 0.05 * S), shieldY, 0);
        animGroup.add(fShield, lShield, rShield);

        // Asymmetric PA Loudspeaker horn on front-left booth corner (strictly below yawPivotY)
        const hornGeo = makeLatheProfile([
            [0, 0], [0.07 * S, 0], [0.08 * S, 0.10 * S], [0.18 * S, 0.28 * S],
            [0.20 * S, 0.32 * S], [0.16 * S, 0.32 * S], [0.06 * S, 0.14 * S], [0, 0.12 * S]
        ], 14);
        const paHorn = markNamedPart(makeMesh('tower_pa_megaphone', hornGeo, matSteelBright));
        paHorn.position.set(L.boothW * 0.5 + 0.14 * S, L.roofBaseY - 0.24 * S, L.boothD * 0.42);
        paHorn.rotation.set(Math.PI * 0.5 + 0.22, 0.35, 0);
        animGroup.add(paHorn);
        makeStrutBetween('pa_horn_bracket', [L.boothW * 0.46, L.roofBaseY - 0.24 * S, L.boothD * 0.36], [L.boothW * 0.5 + 0.12 * S, L.roofBaseY - 0.24 * S, L.boothD * 0.42], 0.025 * S, matSteelDark, { parent: animGroup, embed: 0.02 * S });

        // Side short comms whip antenna on -X booth fascia (tip strictly below yawPivotY - 0.12*S)
        const antBaseY = L.deckTopY + L.railH - 0.06 * S;
        const antTopY = Math.min(L.yawPivotY - 0.18 * S, L.roofBaseY + 0.45 * S);
        makeStrutBetween('tower_comms_mast', [-(railInset + 0.05 * S), antBaseY, -0.58 * S], [-(railInset + 0.05 * S), antTopY, -0.58 * S], [0.032 * S, 0.016 * S], matSteelBright, { parent: animGroup, embed: 0.03 * S });
        const antBox = makeMesh('tower_comms_box', makeRoundedBox(0.14 * S, 0.28 * S, 0.22 * S, 0.02 * S, 1, 2.5), matHazard);
        antBox.position.set(-(railInset + 0.05 * S), antBaseY + 0.22 * S, -0.58 * S);
        animGroup.add(antBox);
    }

    // 5. Observation Guard Booth & 360° Panoramic Windows
    const guardBooth = markNamedPart(makeMesh('tower_guard_booth', makeRoundedBox(L.boothW, L.boothH, L.boothD, 0.06 * S, 2, 2.45, L.boothTaper), matConcrete));
    guardBooth.position.set(0, L.boothBaseY + L.boothH * 0.5, 0);
    animGroup.add(guardBooth);

    const winY = L.boothBaseY + L.boothH * 0.58;
    const taperAtWin = 1 - (1 - L.boothTaper) * ((winY - L.boothBaseY) / L.boothH);
    const boothSlope = Math.atan2(L.boothW * 0.5 * (1 - L.boothTaper), L.boothH);
    const winW = L.boothW * 0.72;
    const winH = 0.88 * S;
    const winFrameGeo = makeRecessedPanel(winW, winH, 0.18 * S, 0.07 * S, 0.10 * S, 0.015 * S);
    const winPaneGeo = makeRoundedBox(winW - 0.18 * S, winH - 0.18 * S, 0.04 * S, 0.008 * S, 1, 2.6);
    const mullionGeo = makeRoundedBox(0.045 * S, winH - 0.12 * S, 0.06 * S, 0.008 * S, 1, 2.5);
    const winOffset = L.boothW * 0.5 * taperAtWin + 0.02 * S;

    for (const [wi, wx, wz, ry] of [
        [1, 0, winOffset, 0],
        [2, 0, -winOffset, Math.PI],
        [3, winOffset, 0, Math.PI * 0.5],
        [4, -winOffset, 0, -Math.PI * 0.5]
    ]) {
        const wf = makeMesh(`booth_win_frame_${wi}`, winFrameGeo, matSteelDark);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(-boothSlope);
        const wp = makeMesh(`booth_win_glass_${wi}`, winPaneGeo, matWindowGlow, false);
        wp.position.set(wx + Math.sin(ry) * 0.012 * S, winY, wz + Math.cos(ry) * 0.012 * S);
        wp.rotation.set(0, ry, 0);
        wp.rotateX(-boothSlope);
        const wm = makeMesh(`booth_win_mullion_${wi}`, mullionGeo, matSteelDark);
        wm.position.set(wx + Math.sin(ry) * 0.048 * S, winY, wz + Math.cos(ry) * 0.048 * S);
        wm.rotation.set(0, ry, 0);
        wm.rotateX(-boothSlope);
        animGroup.add(wf, wp, wm);
    }
    winFrameGeo.dispose(); winPaneGeo.dispose(); mullionGeo.dispose();

    // 6. Overhanging Flared Security Roof & Gables
    const roofMesh = markNamedPart(makeMesh('tower_security_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const gHalfD = L.boothD * 0.45;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.boothW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`roof_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matConcreteDark);
        g.position.set(sgn * (L.boothW * 0.42), L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const turretPad = markNamedPart(makeMesh('tower_turret_pad', bakeConvexEdgeHighlight(makeRoundedBox(L.turretPadW, L.turretPadH, L.turretPadW, 0.03 * S, 2, 2.5)), matSteelDark));
    turretPad.position.set(0, L.turretPadY, 0);
    animGroup.add(turretPad);

    // 7. Articulated Rotary Searchlight Turret (turret_yaw_pivot -> barrel_pitch_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 4, spinAxis: 'y' }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.08 * S], [0.34 * S, -0.08 * S], [0.36 * S, 0], [0.30 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const slewRing = makeMesh('searchlight_slew_ring', slewRingGeo, matSteelBright);
    turretYawPivot.add(slewRing);

    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.trunnionH + 0.08 * S, 0.14 * S, 0.02 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const arm = makeMesh(`searchlight_yoke_${sx > 0 ? 'l' : 'r'}`, yokeArmGeo, matSteelDark);
        arm.position.set(sx * (L.rLamp + 0.05 * S), L.trunnionH * 0.5 + 0.02 * S, 0);
        turretYawPivot.add(arm);
    }
    yokeArmGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionH, 0], {
        role: 'turret_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 12] }
    }));

    const lampDrumGeo = makeLatheProfile([
        [0, -L.lampLen * 0.52], [L.rLamp * 0.62, -L.lampLen * 0.50], [L.rLamp * 0.92, -L.lampLen * 0.34],
        [L.rLamp, -L.lampLen * 0.08], [L.rLamp * 1.08, L.lampLen * 0.34], [L.rLamp * 1.12, L.lampLen * 0.48],
        [L.rLamp * 0.94, L.lampLen * 0.50], [L.rLamp * 0.88, L.lampLen * 0.36], [0, L.lampLen * 0.32]
    ], 18);
    const lampDrum = markNamedPart(makeMesh('searchlight_housing', lampDrumGeo, matSteelDark));
    lampDrum.rotation.x = Math.PI * 0.5;
    barrelPitchPivot.add(lampDrum);

    const lensGeo = makeLatheProfile([
        [0, 0], [L.rLamp * 0.88, 0], [L.rLamp * 0.84, 0.06 * S], [L.rLamp * 0.45, 0.09 * S], [0, 0.10 * S]
    ], 16);
    const lampLens = markNamedPart(makeMesh('searchlight_lens', lensGeo, matSearchlight, false));
    lampLens.rotation.x = Math.PI * 0.5;
    lampLens.position.set(0, 0, L.lampLen * 0.30);
    barrelPitchPivot.add(lampLens);

    const hoodVisor = makeMesh('searchlight_hood', makeRoundedBox(L.rLamp * 1.75, 0.05 * S, 0.22 * S, 0.015 * S, 1, 2.5), matHazard);
    hoodVisor.position.set(0, L.rLamp * 1.02, L.lampLen * 0.44);
    barrelPitchPivot.add(hoodVisor);

    // 8. Side-Mounted Rotating Alarm Beacon (strictly below yawPivotY for 360° turret clearance)
    const beaconX = -(L.boothW * 0.5 + 0.20 * S);
    const beaconY = L.roofBaseY - 0.18 * S;
    const beaconZ = L.boothD * 0.42;
    makeStrutBetween('beacon_bracket_arm', [-(L.boothW * 0.44), beaconY, beaconZ], [beaconX, beaconY, beaconZ], 0.028 * S, matSteelDark, { parent: animGroup, embed: 0.025 * S });
    const beaconBase = makeMesh('alarm_beacon_base', makeRoundedBox(0.20 * S, 0.09 * S, 0.20 * S, 0.02 * S, 1, 2.5), matSteelDark);
    beaconBase.position.set(beaconX, beaconY + 0.03 * S, beaconZ);
    animGroup.add(beaconBase);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [beaconX, beaconY + 0.08 * S, beaconZ], {
        role: 'alarm_beacon_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 45, spinAxis: 'y' }
    }));
    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.13 * S], [L.rBeacon * 0.72, 0.20 * S], [0, 0.22 * S]
    ], 14);
    const beaconDome = markNamedPart(makeMesh('alarm_beacon_dome', beaconDomeGeo, matBeaconGlow, false));
    rotorPivot.add(beaconDome);
    const beaconReflector = makeMesh('alarm_beacon_reflector', makeRoundedBox(0.06 * S, 0.12 * S, 0.03 * S, 0.008 * S, 1, 2.5), matSteelBright);
    beaconReflector.position.set(0, 0.09 * S, 0.03 * S);
    rotorPivot.add(beaconReflector);

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.20 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.turretPadY + L.turretPadH * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0, L.lampLen * 0.52], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinth, foundationPad, coreShaft], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([catwalkDeck, guardBooth, roofMesh], { name: 'col_tower_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_searchlight_turret', type: 'sphere', parentNode: turretYawPivot,
        center: [0, L.trunnionH, 0], radius: 0.42 * S, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}