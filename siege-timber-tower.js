// Asset: siege_timber_tower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama + articulated drawbridge & skinned war banner
// Silhouette: Wheeled tapered medieval siege tower with recessed embrasures, rear ladder, battlement canopy, and asymmetric brazier/banner

export const meta = {
    id: 'siege_timber_tower',
    name: 'Siege Timber Tower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_drawbridge', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['tower', 'siege', 'medieval', 'timber', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'crimson_crusade', 'royal_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tiers: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        drawbridgeDrop: { type: 'number', group: 'state', default: 0.25, min: 0, max: 1.0, step: 0.25 },
        hasWarBannersAndMantlets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak Iron Siege Tower',
            values: { colorway: 'oak_iron', accentColor: '', tiers: 3, drawbridgeDrop: 0.25, hasWarBannersAndMantlets: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Assault Belfry',
            values: { colorway: 'oak_iron', accentColor: '', tiers: 2, drawbridgeDrop: 0.0, hasWarBannersAndMantlets: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crusade Siege Tower',
            values: { colorway: 'crimson_crusade', accentColor: '', tiers: 4, drawbridgeDrop: 0.5, hasWarBannersAndMantlets: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Siege Brazier Assault',
            values: { colorway: 'royal_blue', accentColor: '#FF9E2C', tiers: 3, drawbridgeDrop: 0.75, hasWarBannersAndMantlets: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tall Stripped Vanguard Tower',
            values: { colorway: 'crimson_crusade', accentColor: '#FF9E2C', tiers: 4, drawbridgeDrop: 0.25, hasWarBannersAndMantlets: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['golden_medieval_tavern', 'battering_ram_wagon', 'medieval_trebuchet_catapult', 'castle_stone_gatehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFlaredRoof, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, bindAutoSkinByAxis, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_iron', 'crimson_crusade', 'royal_blue'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tiers = clampInt(options.tiers, 2, 4, 3);
    const drawbridgeDrop = clamp(options.drawbridgeDrop, 0.0, 1.0, 0.25);
    const hasWarBannersAndMantlets = options.hasWarBannersAndMantlets !== undefined ? Boolean(options.hasWarBannersAndMantlets) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tiers, drawbridgeDrop, hasWarBannersAndMantlets, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_iron: { wood: '#9C6B3F', darkWood: '#634022', hide: '#7C5A3C', banner: '#B83642', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        crimson_crusade: { wood: '#8E5E35', darkWood: '#523219', hide: '#6D4C34', banner: '#C93B4B', iron: '#333942', brass: '#E0AE52', glow: '#FF8A2B' },
        royal_blue: { wood: '#9E7147', darkWood: '#5A3A20', hide: '#6F5844', banner: '#2F6FD6', iron: '#3C4552', brass: '#D8AB50', glow: '#FFAA3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWheelVal = 0.56 * S;
    const chassisYVal = rWheelVal * 1.18;
    const chassisHVal = 0.34 * S;
    const baseWVal = 2.95 * S;
    const baseDVal = 3.15 * S;
    const tierHVal = 1.48 * S;
    const towerHVal = tiers * tierHVal;
    const towerTaperVal = 0.84;
    const topWVal = baseWVal * towerTaperVal;
    const topDVal = baseDVal * towerTaperVal;
    const topDeckYVal = chassisYVal + chassisHVal + towerHVal;

    const L = strictLayout({
        S,
        tiers,
        hasWarBannersAndMantlets,
        rWheel: rWheelVal,
        wheelThick: 0.30 * S,
        rAxle: 0.11 * S,
        chassisY: chassisYVal,
        chassisH: chassisHVal,
        baseW: baseWVal,
        baseD: baseDVal,
        tierH: tierHVal,
        towerH: towerHVal,
        towerTaper: towerTaperVal,
        topW: topWVal,
        topD: topDVal,
        topDeckY: topDeckYVal,
        deckW: topWVal + 0.58 * S,
        deckD: topDVal + 0.54 * S,
        deckH: 0.24 * S,
        parapetH: 0.92 * S,
        bridgeW: topWVal * 0.72,
        bridgeL: 2.05 * S,
        bridgeThick: 0.14 * S
    });

    const matTimber = makeMat('mat_siege_timber', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matDarkWood = makeMat('mat_siege_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.80, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWheelWood = makeMat('mat_siege_wheel_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.02, aoAxis: 'radial_y' });
    const matHide = makeMat('mat_siege_hide', 'secondary_trim', { color: pal.hide, roughness: 0.85, metalness: 0.02, microKind: 'leather' });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIronWheel = makeMat('mat_siege_iron_wheel', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_siege_banner_cloth', 'cloth_accent', { color: pal.banner, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGlow = makeMat('mat_siege_ember_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_siege_timber) matByName.mat_siege_timber.color.set(p.wood);
        if (matByName.mat_siege_dark_wood) matByName.mat_siege_dark_wood.color.set(p.darkWood);
        if (matByName.mat_siege_wheel_wood) matByName.mat_siege_wheel_wood.color.set(p.darkWood);
        if (matByName.mat_siege_hide) matByName.mat_siege_hide.color.set(p.hide);
        if (matByName.mat_siege_banner_cloth) matByName.mat_siege_banner_cloth.color.set(p.banner);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_ember_glow) {
            matByName.mat_siege_ember_glow.color.set(g);
            setDayEmissive(matByName.mat_siege_ember_glow, g, 0.32);
            setNightEmissive(matByName.mat_siege_ember_glow, g, 1.65);
        }
    });

    // 1. Heavy Wheeled Siege Undercarriage (4 Watertight Iron-Banded Timber Wheels + Axles + Chassis)
    const wheelHalfT = L.wheelThick * 0.5;
    const wheelWoodGeo = makeLatheProfile([
        [0, -wheelHalfT], [L.rWheel * 0.86, -wheelHalfT], [L.rWheel * 0.90, -wheelHalfT * 0.78],
        [L.rWheel * 0.90, wheelHalfT * 0.78], [L.rWheel * 0.86, wheelHalfT], [0, wheelHalfT]
    ], 20);
    const wheelTireGeo = makeLatheProfile([
        [0, -wheelHalfT * 0.84], [L.rWheel, -wheelHalfT * 0.84], [L.rWheel, wheelHalfT * 0.84], [0, wheelHalfT * 0.84]
    ], 20);
    const wheelHubGeo = makeLatheProfile([
        [0, -wheelHalfT * 1.28], [L.rWheel * 0.28, -wheelHalfT * 1.28], [L.rWheel * 0.34, -wheelHalfT * 1.04],
        [L.rWheel * 0.34, wheelHalfT * 1.04], [L.rWheel * 0.28, wheelHalfT * 1.28], [0, wheelHalfT * 1.28]
    ], 14);
    const spokeGeo = makeRoundedBox(0.11 * S, L.rWheel * 1.66, 0.08 * S, 0.02 * S, 1, 2.5);

    const wheelX = L.baseW * 0.5 + L.wheelThick * 0.42;
    const wheelZ = L.baseD * 0.34;
    for (const sz of [-1, 1]) {
        const axleZ = sz * wheelZ;
        makeStrutBetween(`siege_axle_${sz > 0 ? 'f' : 'r'}`, [-wheelX, L.rWheel, axleZ], [wheelX, L.rWheel, axleZ], L.rAxle, matDarkWood, { parent: animGroup, embed: 0.04 * S });
        for (const sx of [-1, 1]) {
            const wTag = `${sz > 0 ? 'f' : 'r'}_${sx > 0 ? 'l' : 'r'}`;
            const wGroup = markNamedPart(makeMesh(`siege_wheel_${wTag}`, wheelWoodGeo, matWheelWood));
            wGroup.position.set(sx * wheelX, L.rWheel, axleZ);
            wGroup.rotation.z = Math.PI * 0.5;
            const wTire = makeMesh(`siege_tire_${wTag}`, wheelTireGeo, matIronWheel);
            wTire.position.set(sx * wheelX, L.rWheel, axleZ);
            wTire.rotation.z = Math.PI * 0.5;
            const wHub = makeMesh(`siege_hub_${wTag}`, wheelHubGeo, matIronWheel);
            wHub.position.set(sx * wheelX, L.rWheel, axleZ);
            wHub.rotation.z = Math.PI * 0.5;
            animGroup.add(wGroup, wTire, wHub);

            for (let k = 0; k < 2; k++) {
                const sp = makeMesh(`siege_spoke_${wTag}_${k}`, spokeGeo, matTimber);
                sp.position.set(sx * (wheelX + sx * wheelHalfT * 0.12), L.rWheel, axleZ);
                sp.rotation.set(k * Math.PI * 0.5, 0, Math.PI * 0.5);
                animGroup.add(sp);
            }
            makeStrutBetween(`axle_brace_${wTag}`, [sx * (L.baseW * 0.42), L.rWheel, axleZ], [sx * (L.baseW * 0.36), L.chassisY + 0.08 * S, axleZ], 0.085 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S });
        }
    }
    wheelWoodGeo.dispose(); wheelTireGeo.dispose(); wheelHubGeo.dispose(); spokeGeo.dispose();

    const chassisBase = markNamedPart(makeMesh('siege_chassis_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.24 * S, L.chassisH, L.baseD + 0.28 * S, 0.06 * S, 2, 2.45)), matDarkWood));
    chassisBase.position.set(0, L.chassisY + L.chassisH * 0.5, 0);
    animGroup.add(chassisBase);

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, L.baseD + 0.68 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const skid = makeMesh(`chassis_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matTimber);
        skid.position.set(sx * (L.baseW * 0.36), L.chassisY + 0.06 * S, 0);
        animGroup.add(skid);
    }
    skidGeo.dispose();

    const frontProw = markNamedPart(makeMesh('siege_front_prow', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.88, 0.28 * S, 0.36 * S, 0.05 * S, 2, 2.4)), matIron));
    frontProw.position.set(0, L.chassisY + L.chassisH * 0.48, L.baseD * 0.5 + 0.22 * S);
    animGroup.add(frontProw);

    // Rear push-bar assembly (back_34 detail)
    const rearBarZ = -(L.baseD * 0.5 + 0.34 * S);
    makeStrutBetween('rear_push_bar', [-L.baseW * 0.36, L.chassisY + 0.42 * S, rearBarZ], [L.baseW * 0.36, L.chassisY + 0.42 * S, rearBarZ], 0.055 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    for (const sx of [-1, 1]) {
        makeStrutBetween(`rear_push_arm_${sx > 0 ? 'l' : 'r'}`, [sx * L.baseW * 0.34, L.chassisY + 0.24 * S, -L.baseD * 0.48], [sx * L.baseW * 0.34, L.chassisY + 0.42 * S, rearBarZ], 0.05 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    }

    // 2. Tapered Multi-Tier Armored Timber Tower Core & Corner Posts
    const towerBaseY = L.chassisY + L.chassisH - 0.03 * S;
    const towerCore = markNamedPart(makeMesh('siege_tower_core', makeRoundedBox(L.baseW * 0.92, L.towerH + 0.06 * S, L.baseD * 0.92, 0.07 * S, 2, 2.45, L.towerTaper), matHide));
    towerCore.position.set(0, towerBaseY + L.towerH * 0.5, 0);
    animGroup.add(towerCore);

    const evalTaperAtY = (y) => {
        const u = clamp((y - towerBaseY) / L.towerH, 0, 1, 0);
        return 1 - (1 - L.towerTaper) * u;
    };

    // 4 heavy tapered corner timber columns + horizontal floor bands + X-bracing per tier
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `tower_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.baseW * 0.47, towerBaseY - 0.02 * S, sz * L.baseD * 0.47],
                [sx * L.topW * 0.47, L.topDeckY + 0.06 * S, sz * L.topD * 0.47],
                [0.14 * S, 0.115 * S], matDarkWood, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }

    for (let t = 0; t < L.tiers; t++) {
        const y0 = towerBaseY + t * L.tierH;
        const y1 = towerBaseY + (t + 1) * L.tierH;
        const tap0 = evalTaperAtY(y0);
        const tap1 = evalTaperAtY(y1);
        const wMid = L.baseW * 0.95 * tap1;
        const dMid = L.baseD * 0.95 * tap1;

        // Horizontal iron-strapped timber belt beam at top of each tier
        const belt = makeMesh(`tier_belt_${t + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(wMid + 0.14 * S, 0.16 * S, dMid + 0.14 * S, 0.035 * S, 2, 2.5)), matTimber);
        belt.position.set(0, y1 - 0.06 * S, 0);
        animGroup.add(belt);

        const ironBand = makeMesh(`tier_iron_band_${t + 1}`, makeRoundedBox(wMid + 0.17 * S, 0.055 * S, dMid + 0.17 * S, 0.015 * S, 1, 2.6), matIron);
        ironBand.position.set(0, y1 - 0.06 * S, 0);
        animGroup.add(ironBand);

        // Side X-bracing on +/-X flanks (offset slightly in X so crossing beams never Z-fight)
        for (const sx of [-1, 1]) {
            const x0 = sx * (L.baseW * 0.47 * tap0 + 0.02 * S);
            const x1 = sx * (L.baseW * 0.47 * tap1 + 0.02 * S);
            const z0 = L.baseD * 0.45 * tap0;
            const z1 = L.baseD * 0.45 * tap1;
            makeStrutBetween(`side_brace_a_${t + 1}_${sx > 0 ? 'l' : 'r'}`, [x0, y0 + 0.08 * S, -z0], [x1, y1 - 0.08 * S, z1], 0.055 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
            makeStrutBetween(`side_brace_b_${t + 1}_${sx > 0 ? 'l' : 'r'}`, [x0 + sx * 0.022 * S, y0 + 0.08 * S, z0], [x1 + sx * 0.022 * S, y1 - 0.08 * S, -z1], 0.055 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
        }

        // Front recessed armored arrow-slit shutters (+Z face, seated strictly proud of tapered wall)
        const ySlit = y0 + L.tierH * 0.54;
        const tapSlitBot = evalTaperAtY(ySlit - 0.34 * S);
        const zWallFront = L.baseD * 0.46 * tapSlitBot;
        const slitBox = makeMesh(`front_embrasure_${t + 1}`, makeRecessedPanel(0.92 * S, 0.64 * S, 0.22 * S, 0.10 * S, 0.11 * S, 0.02 * S), matTimber);
        slitBox.position.set(0, ySlit, zWallFront + 0.06 * S);
        animGroup.add(slitBox);

        // Glowing warm interior slit window inside the embrasure
        const slitGlow = makeMesh(`front_embrasure_glow_${t + 1}`, makeRoundedBox(0.58 * S, 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
        slitGlow.position.set(0, ySlit, zWallFront + 0.06 * S + 0.01 * S);
        animGroup.add(slitGlow);
    }

    // 3. Rear Entry Alcove & Exterior Siege Ladder (back_34 detail)
    const rearEntry = markNamedPart(makeMesh('siege_rear_entry', makeRecessedPanel(1.06 * S, 1.38 * S, 0.26 * S, 0.11 * S, 0.16 * S, 0.02 * S), matDarkWood));
    rearEntry.position.set(-0.34 * S, towerBaseY + 0.70 * S, -(L.baseD * 0.46 + 0.05 * S));
    rearEntry.rotation.y = Math.PI;
    animGroup.add(rearEntry);

    const ladderX = 0.58 * S;
    const ladderBotZ = -(L.baseD * 0.46 + 0.18 * S);
    const ladderTopZ = -(L.topD * 0.46 + 0.18 * S);
    for (const dx of [-0.24 * S, 0.24 * S]) {
        makeStrutBetween(`rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [ladderX + dx, towerBaseY + 0.04 * S, ladderBotZ], [ladderX + dx, L.topDeckY + 0.12 * S, ladderTopZ], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }
    const rungCount = L.tiers * 3 + 1;
    for (let r = 0; r < rungCount; r++) {
        const u = (r + 0.5) / rungCount;
        const ry = towerBaseY + 0.12 * S + u * (L.towerH - 0.16 * S);
        const rz = ladderBotZ + u * (ladderTopZ - ladderBotZ);
        makeStrutBetween(`rear_ladder_rung_${r + 1}`, [ladderX - 0.24 * S, ry, rz], [ladderX + 0.24 * S, ry, rz], 0.028 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
    }

    // 4. Cantilevered Top Battlement Platform, Crenellations & Shelter Roof
    const topDeck = markNamedPart(makeMesh('siege_top_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45)), matTimber));
    topDeck.position.set(0, L.topDeckY + L.deckH * 0.5, 0);
    animGroup.add(topDeck);

    // Underside knee-braces supporting cantilevered deck
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `deck_corbel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.topW * 0.44, L.topDeckY - 0.52 * S, sz * L.topD * 0.44],
                [sx * L.deckW * 0.45, L.topDeckY + 0.02 * S, sz * L.deckD * 0.45],
                0.075 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    const deckSurfaceY = L.topDeckY + L.deckH;
    // Left, right, and rear timber battlements (crenellations)
    const wallSideGeo = makeRoundedBox(0.18 * S, L.parapetH * 0.68, L.deckD - 0.16 * S, 0.03 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const sw = makeMesh(`parapet_side_${sx > 0 ? 'l' : 'r'}`, wallSideGeo, matDarkWood);
        sw.position.set(sx * (L.deckW * 0.5 - 0.11 * S), deckSurfaceY + L.parapetH * 0.34, 0);
        animGroup.add(sw);
        for (const mz of [-L.deckD * 0.34, 0, L.deckD * 0.34]) {
            const merlon = makeMesh(`parapet_merlon_${sx > 0 ? 'l' : 'r'}_${Math.round(mz * 10)}`, makeRoundedBox(0.22 * S, L.parapetH * 0.36, 0.54 * S, 0.03 * S, 2, 2.5), matTimber);
            merlon.position.set(sx * (L.deckW * 0.5 - 0.11 * S), deckSurfaceY + L.parapetH * 0.84, mz);
            animGroup.add(merlon);
        }
    }
    wallSideGeo.dispose();

    const rearParapet = makeMesh('parapet_rear', makeRoundedBox(L.deckW - 0.36 * S, L.parapetH * 0.72, 0.18 * S, 0.03 * S, 2, 2.5), matDarkWood);
    rearParapet.position.set(0, deckSurfaceY + L.parapetH * 0.36, -(L.deckD * 0.5 - 0.11 * S));
    animGroup.add(rearParapet);

    // Front heavy timber header portal + 512px Heraldry Shield
    const portalPostH = 1.65 * S;
    for (const sx of [-1, 1]) {
        const pp = makeMesh(`front_portal_post_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, portalPostH, 0.22 * S, 0.03 * S, 2, 2.5)), matDarkWood);
        pp.position.set(sx * (L.bridgeW * 0.5 + 0.14 * S), deckSurfaceY + portalPostH * 0.5, L.deckD * 0.5 - 0.14 * S);
        animGroup.add(pp);
    }
    const portalLintel = markNamedPart(makeMesh('front_portal_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.94, 0.34 * S, 0.28 * S, 0.04 * S, 2, 2.45)), matTimber));
    portalLintel.position.set(0, deckSurfaceY + portalPostH + 0.12 * S, L.deckD * 0.5 - 0.14 * S);
    animGroup.add(portalLintel);

    // Heraldic crest plaque on the top front brow
    const crestPlate = markNamedPart(makeMesh('siege_heraldry_plaque', makeRoundedBox(0.84 * S, 0.84 * S, 0.10 * S, 0.03 * S, 2, 2.5), matIron));
    crestPlate.position.set(0, deckSurfaceY + portalPostH + 0.12 * S, L.deckD * 0.5 + 0.05 * S);
    animGroup.add(crestPlate);

    const heraldryMat = makeCanvasDecal('mat_siege_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkWood, primaryColor: pal.brass, accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('siege_heraldry_decal', crestPlate, heraldryMat, [0.74 * S, 0.74 * S], { face: '+z', surfaceOffset: 0.012 * S, parent: animGroup });

    // Protective sloped timber canopy roof over rear 65% of top fighting deck
    const canopyPostH = 1.62 * S;
    const canopyZ = -L.deckD * 0.14;
    const canopyD = L.deckD * 0.70;
    for (const sx of [-1, 1]) {
        const rp = makeMesh(`canopy_rear_post_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.16 * S, canopyPostH, 0.16 * S, 0.025 * S, 1, 2.5), matDarkWood);
        rp.position.set(sx * (L.deckW * 0.5 - 0.14 * S), deckSurfaceY + canopyPostH * 0.5, -(L.deckD * 0.5 - 0.16 * S));
        animGroup.add(rp);
    }
    const shelterRoof = markNamedPart(makeMesh('siege_shelter_roof', makeFlaredRoof(L.deckW + 0.42 * S, 0.82 * S, canopyD + 0.36 * S, 0.14 * S, 0.08 * S, { ridgeAxis: 'x' }), matHide));
    shelterRoof.position.set(0, deckSurfaceY + canopyPostH - 0.04 * S, canopyZ);
    animGroup.add(shelterRoof);

    const roofRidge = makeMesh('siege_roof_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.50 * S, 0.16 * S, 0.18 * S, 0.03 * S, 2, 2.5)), matDarkWood);
    roofRidge.position.set(0, deckSurfaceY + canopyPostH + 0.80 * S, canopyZ);
    animGroup.add(roofRidge);

    // 5. Articulated Assault Drawbridge (Zeroed Rest Pose + Preview Drop Sunk into Offset Group)
    const bridgeHingeY = deckSurfaceY + 0.06 * S;
    const bridgeHingeZ = L.deckD * 0.5 + 0.02 * S;
    const drawbridgePivot = markNamedPart(mountPivotAtLocal('drawbridge_pivot', animGroup, [0, bridgeHingeY, bridgeHingeZ], {
        role: 'drawbridge_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 100] }, defaultOpenRatio: drawbridgeDrop
    }));
    const drawbridgeOffset = makeOffsetGroup(drawbridgePivot, 'drawbridge_offset', { rot: [drawbridgeDrop * (Math.PI * 0.52), 0, 0] });

    const bridgeDeck = markNamedPart(makeMesh('drawbridge_ramp', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeL, L.bridgeThick, 0.035 * S, 2, 2.45)), matTimber));
    bridgeDeck.position.set(0, L.bridgeL * 0.5, L.bridgeThick * 0.5);
    drawbridgeOffset.add(bridgeDeck);

    // Iron hinge knuckles, cleats, and grapple spikes on the ramp tip
    const cleatGeo = makeRoundedBox(L.bridgeW * 0.88, 0.07 * S, 0.05 * S, 0.015 * S, 1, 2.6);
    for (let c = 0; c < 5; c++) {
        const cl = makeMesh(`bridge_cleat_${c + 1}`, cleatGeo, matDarkWood);
        cl.position.set(0, 0.28 * S + c * 0.36 * S, -0.02 * S);
        drawbridgeOffset.add(cl);
    }
    cleatGeo.dispose();

    const hingeGeo = makeRoundedBox(0.18 * S, 0.22 * S, 0.22 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const hg = makeMesh(`bridge_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matIron);
        hg.position.set(sx * (L.bridgeW * 0.34), 0.04 * S, 0.02 * S);
        drawbridgeOffset.add(hg);
        const strap = makeMesh(`bridge_iron_strap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, L.bridgeL * 0.92, L.bridgeThick + 0.03 * S, 0.02 * S, 1, 2.5), matIron);
        strap.position.set(sx * (L.bridgeW * 0.34), L.bridgeL * 0.5, L.bridgeThick * 0.5);
        drawbridgeOffset.add(strap);
        const spike = makeMesh(`bridge_grapple_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.26 * S, 0.08 * S, 0.02 * S, 1, 2.5), matIron);
        spike.position.set(sx * (L.bridgeW * 0.34), L.bridgeL + 0.08 * S, 0.03 * S);
        drawbridgeOffset.add(spike);
    }
    hingeGeo.dispose();

    // 6. Hero Asymmetry & Structure Knob: Skinned War Banner + Hanging Iron Brazier + Side Mantlets & Winch
    if (L.hasWarBannersAndMantlets) {
        // Left-side tall war banner mast with skinned cloth flag
        const poleX = L.deckW * 0.5 - 0.14 * S;
        const poleZ = L.deckD * 0.5 - 0.16 * S;
        const poleH = 2.65 * S;
        makeStrutBetween('war_banner_mast', [poleX, deckSurfaceY + 0.10 * S, poleZ], [poleX, deckSurfaceY + poleH, poleZ], 0.048 * S, matDarkWood, { parent: animGroup, embed: 0.05 * S });
        const finial = makeMesh('war_banner_finial', makeLatheProfile([[0, 0], [0.10 * S, 0.06 * S], [0.04 * S, 0.18 * S], [0, 0.26 * S]], 12), matBrass);
        finial.position.set(poleX, deckSurfaceY + poleH - 0.02 * S, poleZ);
        animGroup.add(finial);

        const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [poleX, deckSurfaceY + poleH - 0.18 * S, poleZ], {
            role: 'cloth_flag', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const flagGeo = makeSubdividedSheet(0.72 * S, 1.38 * S, 0.022 * S, {
            segX: 4, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.56, curveZ: -0.14 * S, pleatAmp: 0.028 * S, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('siege_war_banner', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
        });
        flagRig.mesh.position.set(0, 0, -0.04 * S);
        flagRig.mesh.receiveShadow = false;
        flagGeo.dispose();

        // Right-side asymmetric hanging iron siege brazier with glowing embers
        const brazierX = -(L.deckW * 0.5 + 0.42 * S);
        const brazierY = deckSurfaceY + 1.24 * S;
        const brazierZ = L.deckD * 0.26;
        makeStrutBetween('brazier_arm', [-(L.deckW * 0.5 - 0.12 * S), brazierY + 0.36 * S, brazierZ], [brazierX, brazierY + 0.36 * S, brazierZ], 0.042 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('brazier_brace', [-(L.deckW * 0.5 - 0.12 * S), brazierY - 0.14 * S, brazierZ], [brazierX + 0.18 * S, brazierY + 0.36 * S, brazierZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('brazier_chain', [brazierX, brazierY + 0.36 * S, brazierZ], [brazierX, brazierY + 0.06 * S, brazierZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const brazierBowl = markNamedPart(makeMesh('siege_brazier_basket', makeLatheProfile([
            [0, -0.16 * S], [0.14 * S, -0.16 * S], [0.26 * S, 0.08 * S], [0.22 * S, 0.12 * S], [0, 0.04 * S]
        ], 12), matIron));
        brazierBowl.position.set(brazierX, brazierY, brazierZ);
        const brazierEmber = makeMesh('siege_brazier_embers', makeLatheProfile([
            [0, 0], [0.19 * S, 0.04 * S], [0.14 * S, 0.16 * S], [0, 0.22 * S]
        ], 10), matGlow, false);
        brazierEmber.position.set(brazierX, brazierY + 0.03 * S, brazierZ);
        animGroup.add(brazierBowl, brazierEmber);

        // Hanging armored mantlet shields along left & right middle tier flanks
        const mantletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.74 * S, 0.62 * S, 0.025 * S, 2, 2.5));
        const bossGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.06 * S, 0.08 * S], [0, 0.10 * S]], 10);
        const mY = towerBaseY + L.tierH * 1.48;
        const mTap = evalTaperAtY(mY);
        for (const sx of [-1, 1]) {
            const mx = sx * (L.baseW * 0.48 * mTap + 0.08 * S);
            for (const mz of [-0.56 * S, 0.56 * S]) {
                const sh = makeMesh(`side_mantlet_${sx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, mantletGeo, matTimber);
                sh.position.set(mx, mY, mz);
                const boss = makeMesh(`side_mantlet_boss_${sx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, bossGeo, matBrass);
                boss.position.set(mx + sx * 0.055 * S, mY, mz);
                boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                animGroup.add(sh, boss);
            }
        }
        mantletGeo.dispose(); bossGeo.dispose();

        // Right-lower asymmetric siege rope winch drum
        const winchX = -(L.baseW * 0.5 + 0.16 * S);
        const winchY = towerBaseY + 0.72 * S;
        const winchDrum = markNamedPart(makeMesh('siege_winch_drum', makeLatheProfile([
            [0, -0.34 * S], [0.22 * S, -0.34 * S], [0.14 * S, -0.26 * S], [0.14 * S, 0.26 * S], [0.22 * S, 0.34 * S], [0, 0.34 * S]
        ], 14), matDarkWood));
        winchDrum.position.set(winchX, winchY, 0);
        winchDrum.rotation.x = Math.PI * 0.5;
        animGroup.add(winchDrum);
        makeStrutBetween('winch_mount_f', [-L.baseW * 0.45, winchY, 0.36 * S], [winchX, winchY, 0.36 * S], 0.045 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('winch_mount_b', [-L.baseW * 0.45, winchY, -0.36 * S], [winchX, winchY, -0.36 * S], 0.045 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.chassisY + L.chassisH, L.baseD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, deckSurfaceY + canopyPostH + 0.90 * S, canopyZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('drawbridge_tip', drawbridgeOffset, [0, L.bridgeL, L.bridgeThick * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_impact'] });

    addAutoCollider([chassisBase, towerCore, topDeck, shelterRoof], { name: 'col_siege_tower_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_siege_drawbridge', type: 'box', parentNode: drawbridgeOffset,
        center: [0, L.bridgeL * 0.5, L.bridgeThick * 0.5],
        halfExtents: [L.bridgeW * 0.5, L.bridgeL * 0.5, L.bridgeThick * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}