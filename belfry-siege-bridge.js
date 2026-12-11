// Asset: belfry_siege_bridge | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Wheeled medieval siege belfry tower with articulated boarding drawbridge, taut iron chains & heraldic banner.
// Archetype: #15 nature_structure | Rig: static_diorama | Alignment: bottom-only

export const meta = {
    id: 'belfry_siege_bridge',
    name: 'Belfry Siege Bridge',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_drawbridge', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['belfry', 'siege', 'bridge', 'tower', 'medieval', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_oak', options: ['iron_oak', 'crimson_crusade', 'royal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerTiers: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        bridgeDeploy: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.05 },
        hasShieldMantletAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Oak Siege Belfry',
            values: { colorway: 'iron_oak', accentColor: '', towerTiers: 2, bridgeDeploy: 0.45, hasShieldMantletAndBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Belfry',
            values: { colorway: 'iron_oak', accentColor: '', towerTiers: 1, bridgeDeploy: 0.0, hasShieldMantletAndBanner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand 3-Tier Assault Tower',
            values: { colorway: 'crimson_crusade', accentColor: '', towerTiers: 3, bridgeDeploy: 0.95, hasShieldMantletAndBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Torch Siege',
            values: { colorway: 'royal_cobalt', accentColor: '#FF9E2C', towerTiers: 2, bridgeDeploy: 0.75, hasShieldMantletAndBanner: true, nightMode: true, scale: 0.95 }
        },
        alt_silhouette: {
            label: 'Stripped Boarding Bridge',
            values: { colorway: 'crimson_crusade', accentColor: '#FF9E2C', towerTiers: 2, bridgeDeploy: 1.0, hasShieldMantletAndBanner: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'ironclad_battering_ram',
        'medieval_castle_gatehouse',
        'siege_counterweight_trebuchet',
        'knight_palisade_barricade'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, makeOffsetGroup, makeBonePivot,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_oak', 'crimson_crusade', 'royal_cobalt'], 'iron_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerTiers = clampInt(options.towerTiers, 1, 3, 2);
    const bridgeDeploy = clamp(options.bridgeDeploy, 0.0, 1.0, 0.45);
    const hasShieldMantletAndBanner = options.hasShieldMantletAndBanner !== undefined ? Boolean(options.hasShieldMantletAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerTiers, bridgeDeploy, hasShieldMantletAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_oak: { oak: '#8B5E34', darkOak: '#5D3C20', hide: '#6D513B', cloth: '#B8383F', roof: '#465463', stone: '#737B84', brass: '#D4A24C', glow: '#FF9E2C' },
        crimson_crusade: { oak: '#7E512E', darkOak: '#4E2F19', hide: '#5C4030', cloth: '#C93B4B', roof: '#7A2E36', stone: '#6E727A', brass: '#E0B152', glow: '#FF8C24' },
        royal_cobalt: { oak: '#94683E', darkOak: '#634124', hide: '#5D4D42', cloth: '#2F6FD6', roof: '#344B6E', stone: '#7A838E', brass: '#D9AE54', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.22 * S;
    const rWheel = 0.44 * S;
    const axleY = plinthH + rWheel - 0.04 * S;
    const deckBaseY = axleY + 0.24 * S;
    const tierH = 1.38 * S;
    const towerH = tierH * towerTiers;
    const parapetY = deckBaseY + towerH;
    const hoodPostH = 1.68 * S;
    const roofBaseY = parapetY + hoodPostH - 0.08 * S;

    const L = strictLayout({
        S, towerTiers, bridgeDeploy, hasShieldMantletAndBanner,
        plinthW: 3.90 * S, plinthH, plinthD: 4.50 * S,
        rWheel, wheelW: 0.24 * S, axleY, axleZ: 1.12 * S, wheelX: 1.38 * S,
        chassisW: 2.38 * S, chassisD: 3.50 * S, deckBaseY,
        towerW: 2.34 * S, towerD: 2.54 * S, tierH, towerH, towerTaper: 0.88,
        parapetY, galleryW: 2.66 * S, galleryD: 2.86 * S, parapetH: 0.72 * S,
        hoodPostH, roofBaseY,
        roofW: 3.16 * S, roofD: 3.36 * S, pitchH: 1.24 * S, roofThick: 0.14 * S, roofSag: 0.08 * S,
        bridgeW: 1.54 * S, bridgeLen: 2.38 * S, bridgeThick: 0.14 * S,
        bridgeHingeY: parapetY + 0.14 * S, bridgeHingeZ: 1.36 * S
    });

    const matEarth = makeMat('mat_belfry_earth', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, aoBottom: 0.56 });
    const matOak = makeMat('mat_belfry_oak', 'wood_natural', { color: pal.oak, roughness: 0.74, metalness: 0.03 });
    const matDarkOak = makeMat('mat_belfry_dark_oak', 'wood_natural', { color: pal.darkOak, roughness: 0.78, metalness: 0.03 });
    const matHide = makeMat('mat_belfry_hide', 'cloth_accent', { color: pal.hide, roughness: 0.62, metalness: 0.04, microKind: 'leather' });
    const matBanner = makeMat('mat_belfry_banner', 'cloth_accent', { color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matRoof = makeMat('mat_belfry_roof', 'primary_surface', { color: pal.roof, roughness: 0.60, metalness: 0.08, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_belfry_iron', 'metal_hardware', { color: '#383F49', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matWheelWood = makeMat('mat_belfry_wheel_wood', 'wood_natural', { color: pal.darkOak, roughness: 0.74, metalness: 0.03, aoAxis: 'radial_y' });
    const matWheelIron = makeMat('mat_belfry_wheel_iron', 'metal_hardware', { color: '#383F49', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matBrass = makeMat('mat_belfry_brass', 'secondary_trim', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86 });
    const matRope = makeMat('mat_belfry_rope', 'secondary_trim', { color: '#C8A878', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matGlow = makeMat('mat_belfry_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_belfry_oak) matByName.mat_belfry_oak.color.set(p.oak);
        if (matByName.mat_belfry_dark_oak) matByName.mat_belfry_dark_oak.color.set(p.darkOak);
        if (matByName.mat_belfry_wheel_wood) matByName.mat_belfry_wheel_wood.color.set(p.darkOak);
        if (matByName.mat_belfry_hide) matByName.mat_belfry_hide.color.set(p.hide);
        if (matByName.mat_belfry_banner) matByName.mat_belfry_banner.color.set(p.cloth);
        if (matByName.mat_belfry_roof) matByName.mat_belfry_roof.color.set(p.roof);
        if (matByName.mat_belfry_earth) matByName.mat_belfry_earth.color.set(p.stone);
        if (matByName.mat_belfry_brass) matByName.mat_belfry_brass.color.set(p.brass);
        if (matByName.mat_belfry_ember) {
            matByName.mat_belfry_ember.color.set(g);
            setDayEmissive(matByName.mat_belfry_ember, g, 0.22);
            setNightEmissive(matByName.mat_belfry_ember, g, 1.48);
        }
    });

    const smooth = roleProfile.smoothness || 2.4;

    // 1. Grounded Siege Diorama Plinth & Rutted Track Planks
    const plinth = markNamedPart(makeMesh('belfry_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, smooth), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const trackGeo = makeRoundedBox(0.42 * S, 0.06 * S, L.plinthD - 0.50 * S, 0.018 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const track = makeMesh(`siege_track_${sgn > 0 ? 'l' : 'r'}`, trackGeo, matDarkOak);
        track.position.set(sgn * L.wheelX, L.plinthH + 0.01 * S, 0);
        animGroup.add(track);
    }
    trackGeo.dispose();

    // 2. Heavy Rolling Timber Chassis & 4 Solid Iron-Banded Siege Wheels
    const wheelCoreGeo = makeLatheProfile([
        [0, -L.wheelW * 0.46], [L.rWheel * 0.88, -L.wheelW * 0.46], [L.rWheel * 0.94, -L.wheelW * 0.36],
        [L.rWheel * 0.94, L.wheelW * 0.36], [L.rWheel * 0.88, L.wheelW * 0.46], [0, L.wheelW * 0.46]
    ], 14);
    const wheelRimGeo = makeLatheProfile([
        [0, -L.wheelW * 0.50], [L.rWheel * 0.86, -L.wheelW * 0.50], [L.rWheel, -L.wheelW * 0.44],
        [L.rWheel, L.wheelW * 0.44], [L.rWheel * 0.86, L.wheelW * 0.50], [0, L.wheelW * 0.50]
    ], 14);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.62], [0.15 * S, -L.wheelW * 0.62], [0.17 * S, -L.wheelW * 0.48],
        [0.17 * S, L.wheelW * 0.48], [0.15 * S, L.wheelW * 0.62], [0, L.wheelW * 0.62]
    ], 10);

    for (const sz of [-1, 1]) {
        const axle = makeMesh(`siege_axle_${sz > 0 ? 'f' : 'r'}`, makeRoundedBox(L.wheelX * 2 + 0.26 * S, 0.22 * S, 0.22 * S, 0.03 * S, 1, 2.5), matDarkOak);
        axle.position.set(0, L.axleY, sz * L.axleZ);
        animGroup.add(axle);

        for (const sx of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'r'}_${sx > 0 ? 'l' : 'r'}`;
            const wWood = makeMesh(`wheel_disc_${tag}`, wheelCoreGeo, matWheelWood);
            wWood.position.set(sx * L.wheelX, L.axleY, sz * L.axleZ);
            wWood.rotation.z = Math.PI * 0.5;
            const wRim = makeMesh(`wheel_rim_${tag}`, wheelRimGeo, matWheelIron);
            wRim.position.set(sx * (L.wheelX + 0.006 * S), L.axleY, sz * L.axleZ);
            wRim.rotation.z = Math.PI * 0.5;
            const wHub = makeMesh(`wheel_hub_${tag}`, hubGeo, matBrass);
            wHub.position.set(sx * (L.wheelX + 0.01 * S), L.axleY, sz * L.axleZ);
            wHub.rotation.z = Math.PI * 0.5;
            animGroup.add(wWood, wRim, wHub);
        }
    }
    wheelCoreGeo.dispose();
    wheelRimGeo.dispose();
    hubGeo.dispose();

    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.28 * S, L.chassisD, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const runner = makeMesh(`chassis_runner_${sx > 0 ? 'l' : 'r'}`, runnerGeo, matDarkOak);
        runner.position.set(sx * (L.chassisW * 0.44), L.deckBaseY - 0.12 * S, 0);
        animGroup.add(runner);
    }
    runnerGeo.dispose();

    const chassisDeck = markNamedPart(makeMesh('belfry_chassis_deck', makeRoundedBox(L.chassisW + 0.28 * S, 0.18 * S, L.chassisD - 0.28 * S, 0.04 * S, 2, 2.45), matOak));
    chassisDeck.position.set(0, L.deckBaseY, 0);
    animGroup.add(chassisDeck);

    // Front iron ram-bumper & tow rings
    const bumper = makeMesh('chassis_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW + 0.14 * S, 0.22 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matIron);
    bumper.position.set(0, L.deckBaseY - 0.08 * S, L.chassisD * 0.5 - 0.04 * S);
    animGroup.add(bumper);

    // 3. Tapered Multi-Tier Belfry Tower Shaft & Timber Frame
    const towerCore = markNamedPart(makeMesh('belfry_tower_core', makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.06 * S, 2, 2.45, L.towerTaper), matOak));
    towerCore.position.set(0, L.deckBaseY + L.towerH * 0.5, 0);
    animGroup.add(towerCore);

    const evalWallHalfW = (y) => L.towerW * 0.5 * (1 - (1 - L.towerTaper) * Math.max(0, Math.min(1, (y - L.deckBaseY) / L.towerH)));
    const evalWallHalfD = (y) => L.towerD * 0.5 * (1 - (1 - L.towerTaper) * Math.max(0, Math.min(1, (y - L.deckBaseY) / L.towerH)));

    // 4 Battered Corner Timber Posts
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pBot = [sx * (L.towerW * 0.49), L.deckBaseY, sz * (L.towerD * 0.49)];
            const pTop = [sx * (L.towerW * 0.49 * L.towerTaper), L.parapetY + 0.02 * S, sz * (L.towerD * 0.49 * L.towerTaper)];
            makeStrutBetween(`tower_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pBot, pTop, [0.12 * S, 0.11 * S], matDarkOak, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });
        }
    }

    // Tier Ledges, Side/Rear Diagonal X-Bracing & Recessed Arrow Slits
    const embrasureGeo = makeRecessedPanel(0.46 * S, 0.72 * S, 0.18 * S, 0.08 * S, 0.11 * S, 0.018 * S);
    const embrasureGlowGeo = makeRoundedBox(0.24 * S, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.5);

    for (let t = 0; t < towerTiers; t++) {
        const y0 = L.deckBaseY + t * L.tierH;
        const y1 = y0 + L.tierH;
        const yMid = (y0 + y1) * 0.5;
        const hw0 = evalWallHalfW(y0), hw1 = evalWallHalfW(y1), hwM = evalWallHalfW(yMid);
        const hd0 = evalWallHalfD(y0), hd1 = evalWallHalfD(y1), hdM = evalWallHalfD(yMid);

        if (t > 0) {
            const belt = makeMesh(`tier_belt_${t}`, bakeConvexEdgeHighlight(makeRoundedBox(hw0 * 2 + 0.22 * S, 0.16 * S, hd0 * 2 + 0.22 * S, 0.03 * S, 2, 2.5)), matDarkOak);
            belt.position.set(0, y0, 0);
            animGroup.add(belt);
        }

        // Side X-braces on left & right walls
        for (const sx of [-1, 1]) {
            makeStrutBetween(`side_brace_a_${t}_${sx > 0 ? 'l' : 'r'}`, [sx * (hw0 + 0.02 * S), y0 + 0.10 * S, -hd0 * 0.82], [sx * (hw1 + 0.02 * S), y1 - 0.10 * S, hd1 * 0.82], 0.055 * S, matDarkOak, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
            makeStrutBetween(`side_brace_b_${t}_${sx > 0 ? 'l' : 'r'}`, [sx * (hw0 + 0.02 * S), y0 + 0.10 * S, hd0 * 0.82], [sx * (hw1 + 0.02 * S), y1 - 0.10 * S, -hd1 * 0.82], 0.055 * S, matDarkOak, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        }

        // Front & side recessed archer embrasures
        const embF = makeMesh(`front_embrasure_${t}`, embrasureGeo, matDarkOak);
        embF.position.set(0, yMid, hdM + 0.05 * S);
        const embFG = makeMesh(`front_embrasure_glow_${t}`, embrasureGlowGeo, matGlow, false);
        embFG.position.set(0, yMid, hdM + 0.03 * S);
        animGroup.add(embF, embFG);
    }
    embrasureGeo.dispose();
    embrasureGlowGeo.dispose();

    // 4. Rear Assault Entry Portal, Climbing Ladder & Winch Capstan (Back-3/4 Polish)
    const rearPortal = markNamedPart(makeMesh('belfry_rear_portal', makeRecessedPanel(1.12 * S, 1.32 * S, 0.24 * S, 0.11 * S, 0.18 * S, 0.02 * S), matDarkOak));
    rearPortal.position.set(0, L.deckBaseY + 0.68 * S, -(evalWallHalfD(L.deckBaseY + 0.68 * S) + 0.06 * S));
    rearPortal.rotation.y = Math.PI;
    animGroup.add(rearPortal);

    const ladderTopY = L.parapetY - 0.06 * S;
    const ladderBotZ = -(L.chassisD * 0.45);
    const ladderTopZ = -(evalWallHalfD(ladderTopY) + 0.14 * S);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`rear_ladder_rail_${sx > 0 ? 'l' : 'r'}`, [sx * 0.30 * S, L.deckBaseY + 0.04 * S, ladderBotZ], [sx * 0.30 * S, ladderTopY, ladderTopZ], 0.036 * S, matDarkOak, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
    }
    const rungCount = 3 + towerTiers * 2;
    for (let r = 0; r < rungCount; r++) {
        const u = (r + 0.5) / rungCount;
        const ry = L.deckBaseY + 0.12 * S + u * (ladderTopY - L.deckBaseY - 0.20 * S);
        const rz = ladderBotZ + u * (ladderTopZ - ladderBotZ);
        makeStrutBetween(`rear_ladder_rung_${r}`, [-0.30 * S, ry, rz], [0.30 * S, ry, rz], 0.024 * S, matOak, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    }

    // Rear Winch Drum on Chassis Deck
    const winchDrum = markNamedPart(makeMesh('belfry_winch_drum', makeLatheProfile([
        [0, -0.44 * S], [0.16 * S, -0.44 * S], [0.16 * S, -0.34 * S], [0.11 * S, -0.32 * S],
        [0.11 * S, 0.32 * S], [0.16 * S, 0.34 * S], [0.16 * S, 0.44 * S], [0, 0.44 * S]
    ], 12), matRope));
    winchDrum.position.set(0.66 * S, L.deckBaseY + 0.34 * S, -(L.chassisD * 0.38));
    winchDrum.rotation.z = Math.PI * 0.5;
    animGroup.add(winchDrum);
    for (const sx of [-0.46 * S, 0.46 * S]) {
        makeStrutBetween(`winch_stand_${sx > 0 ? 'l' : 'r'}`, [0.66 * S + sx, L.deckBaseY, -(L.chassisD * 0.38)], [0.66 * S + sx, L.deckBaseY + 0.40 * S, -(L.chassisD * 0.38)], 0.04 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
    }

    // 5. Overhanging Upper Fighting Gallery, Corbels & Crenellated Parapets
    const galleryDeck = markNamedPart(makeMesh('belfry_fighting_gallery', bakeConvexEdgeHighlight(makeRoundedBox(L.galleryW, 0.20 * S, L.galleryD, 0.04 * S, 2, 2.45)), matDarkOak));
    galleryDeck.position.set(0, L.parapetY, 0);
    animGroup.add(galleryDeck);

    const hwTop = evalWallHalfW(L.parapetY - 0.10 * S);
    const hdTop = evalWallHalfD(L.parapetY - 0.10 * S);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(`gallery_corbel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (hwTop * 0.92), L.parapetY - 0.52 * S, sz * (hdTop * 0.92)],
                [sx * (L.galleryW * 0.46), L.parapetY - 0.04 * S, sz * (L.galleryD * 0.46)],
                0.075 * S, matDarkOak, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
        }
    }

    // Side & Rear Crenellated Parapet Walls (Front left open for Siege Drawbridge)
    const wallThick = 0.16 * S;
    for (const sx of [-1, 1]) {
        const sideWall = makeMesh(`parapet_wall_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(wallThick, L.parapetH * 0.62, L.galleryD - 0.18 * S, 0.03 * S, 2, 2.5), matOak);
        sideWall.position.set(sx * (L.galleryW * 0.5 - wallThick * 0.5), L.parapetY + L.parapetH * 0.31 + 0.08 * S, 0);
        animGroup.add(sideWall);

        for (let m = 0; m < 3; m++) {
            const mz = (-0.82 + m * 0.82) * S;
            const merlon = makeMesh(`parapet_merlon_${sx > 0 ? 'l' : 'r'}_${m}`, bakeConvexEdgeHighlight(makeRoundedBox(wallThick + 0.04 * S, L.parapetH * 0.48, 0.50 * S, 0.03 * S, 2, 2.5)), matIron);
            merlon.position.set(sx * (L.galleryW * 0.5 - wallThick * 0.5), L.parapetY + L.parapetH * 0.76 + 0.06 * S, mz);
            animGroup.add(merlon);
        }
    }
    const rearWall = makeMesh('parapet_wall_rear', makeRoundedBox(L.galleryW - wallThick * 2 - 0.04 * S, L.parapetH * 0.72, wallThick, 0.03 * S, 2, 2.5), matOak);
    rearWall.position.set(0, L.parapetY + L.parapetH * 0.36 + 0.08 * S, -(L.galleryD * 0.5 - wallThick * 0.5));
    animGroup.add(rearWall);

    // 6. Protective Pitched Belfry Hood Roof & Signal Lantern
    const postInsetX = L.galleryW * 0.42;
    const postInsetZ = L.galleryD * 0.42;
    const hoodPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.hoodPostH, 0.18 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const hp = makeMesh(`hood_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hoodPostGeo, matDarkOak);
            hp.position.set(sx * postInsetX, L.parapetY + L.hoodPostH * 0.5 + 0.04 * S, sz * postInsetZ);
            animGroup.add(hp);
        }
    }
    hoodPostGeo.dispose();

    const frontHeaderBeam = makeMesh('hood_front_header', bakeConvexEdgeHighlight(makeRoundedBox(L.galleryW + 0.10 * S, 0.20 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matDarkOak);
    frontHeaderBeam.position.set(0, L.roofBaseY + 0.06 * S, postInsetZ);
    animGroup.add(frontHeaderBeam);

    const hoodRoof = markNamedPart(makeMesh('belfry_hood_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    hoodRoof.position.set(0, L.roofBaseY, 0);
    animGroup.add(hoodRoof);

    const ridgeBeam = makeMesh('belfry_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matIron);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.galleryD * 0.44;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.galleryW * 0.42, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`hood_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matOak);
        g.position.set(sgn * postInsetX, L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Hanging War Signal Lantern under Front Roof Beam
    const lanternY = L.roofBaseY - 0.34 * S;
    const lanternZ = postInsetZ + 0.04 * S;
    makeStrutBetween('lantern_chain', [0, L.roofBaseY + 0.02 * S, lanternZ], [0, lanternY + 0.16 * S, lanternZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    const lanternCap = makeMesh('signal_lantern_cap', makeRoundedBox(0.26 * S, 0.08 * S, 0.26 * S, 0.02 * S, 1, 2.5), matIron);
    lanternCap.position.set(0, lanternY + 0.14 * S, lanternZ);
    const lanternCore = markNamedPart(makeMesh('signal_lantern_core', makeRoundedBox(0.18 * S, 0.22 * S, 0.18 * S, 0.03 * S, 1, 2.4), matGlow, false));
    lanternCore.position.set(0, lanternY, lanternZ);
    const lanternBot = makeMesh('signal_lantern_base', makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
    lanternBot.position.set(0, lanternY - 0.13 * S, lanternZ);
    animGroup.add(lanternCap, lanternCore, lanternBot);

    // 7. Articulated Siege Assault Drawbridge (Zeroed Pivot + Preview Offset + Taut Chains)
    const drawbridgePivot = markNamedPart(mountPivotAtLocal('drawbridge_pivot', animGroup, [0, L.bridgeHingeY, L.bridgeHingeZ], {
        role: 'hinge_bridge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 95] },
        defaultOpenRatio: bridgeDeploy
    }));

    const bridgeRotX = bridgeDeploy * (Math.PI * 0.5);
    const drawbridgeOffset = makeOffsetGroup(drawbridgePivot, 'drawbridge_offset', { rot: [bridgeRotX, 0, 0] });

    // Twin Heavy Oak Stringer Beams & Plank Deck
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.bridgeLen, 0.18 * S, 0.03 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const st = makeMesh(`bridge_stringer_${sx > 0 ? 'l' : 'r'}`, stringerGeo, matDarkOak);
        st.position.set(sx * (L.bridgeW * 0.45), L.bridgeLen * 0.5, 0);
        drawbridgeOffset.add(st);

        // Forged Iron Wall-Grappling Hook at Bridge Tip
        const hookPts = [[0, 0], [0.24 * S, 0.04 * S], [0.30 * S, -0.18 * S], [0.20 * S, -0.22 * S], [0.14 * S, -0.06 * S], [0, -0.10 * S]];
        const hook = makeMesh(`bridge_grapple_${sx > 0 ? 'l' : 'r'}`, makeBeveledExtrude(hookPts, 0.08 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.015 * S }), matIron);
        hook.position.set(sx * (L.bridgeW * 0.45), L.bridgeLen - 0.04 * S, 0.04 * S);
        drawbridgeOffset.add(hook);

        // Iron Hinge Knuckle
        const hinge = makeMesh(`bridge_hinge_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.22 * S, 0.22 * S, 0.24 * S, 0.04 * S, 1, 2.5), matIron);
        hinge.position.set(sx * (L.bridgeW * 0.45), 0.04 * S, 0);
        animGroup.add(hinge);
        hinge.position.set(sx * (L.bridgeW * 0.45), L.bridgeHingeY, L.bridgeHingeZ);
    }
    stringerGeo.dispose();

    const bridgeBacking = markNamedPart(makeMesh('siege_bridge_deck', makeRoundedBox(L.bridgeW - 0.18 * S, L.bridgeLen - 0.08 * S, 0.09 * S, 0.025 * S, 2, 2.5), matOak));
    bridgeBacking.position.set(0, L.bridgeLen * 0.5, 0.02 * S);
    drawbridgeOffset.add(bridgeBacking);

    const plankCount = 7;
    const plankGeo = makeRoundedBox(L.bridgeW - 0.22 * S, 0.22 * S, 0.07 * S, 0.02 * S, 1, 2.5);
    for (let p = 0; p < plankCount; p++) {
        const py = 0.20 * S + (p / (plankCount - 1)) * (L.bridgeLen - 0.40 * S);
        const plank = makeMesh(`bridge_plank_${p}`, plankGeo, p % 2 === 0 ? matOak : matDarkOak);
        plank.position.set(0, py, -0.05 * S);
        plank.rotation.z = (rand() - 0.5) * 0.03;
        drawbridgeOffset.add(plank);
    }
    plankGeo.dispose();

    // Iron Shield Rim Bands across Outer Bridge Face
    for (const by of [0.36 * S, L.bridgeLen * 0.5, L.bridgeLen - 0.36 * S]) {
        const band = makeMesh(`bridge_iron_band_${Math.round(by * 100)}`, makeRoundedBox(L.bridgeW + 0.04 * S, 0.11 * S, 0.06 * S, 0.015 * S, 1, 2.5), matIron);
        band.position.set(0, by, 0.08 * S);
        drawbridgeOffset.add(band);
    }

    // 512px Medieval Heraldic Shield Crest on Outer Drawbridge Face
    const heraldryMat = makeCanvasDecal('mat_belfry_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkOak, primaryColor: pal.brass, accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('belfry_bridge_crest', bridgeBacking, heraldryMat, [0.92 * S, 0.92 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.008 * S, parent: drawbridgeOffset
    });

    // Dynamic Taut Iron Drawbridge Chains from Upper Roof Pulleys to Bridge Rings
    const ringX = L.bridgeW * 0.46;
    const ringY = L.bridgeLen * 0.72;
    const ringZ = -0.06 * S;
    const rotY = ringY * Math.cos(bridgeRotX) - ringZ * Math.sin(bridgeRotX);
    const rotZ = ringY * Math.sin(bridgeRotX) + ringZ * Math.cos(bridgeRotX);
    for (const sx of [-1, 1]) {
        const pPulley = [sx * ringX, L.roofBaseY + 0.06 * S, postInsetZ + 0.06 * S];
        const pRing = [sx * ringX, L.bridgeHingeY + rotY, L.bridgeHingeZ + rotZ];
        makeStrutBetween(`bridge_chain_${sx > 0 ? 'l' : 'r'}`, pPulley, pRing, 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });

        const pulley = makeMesh(`chain_pulley_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.18 * S, 0.18 * S, 0.03 * S, 1, 2.5), matBrass);
        pulley.position.set(pPulley[0], pPulley[1], pPulley[2]);
        animGroup.add(pulley);
    }

    // 8. Optional Structure Toggle: Hide Mantlets, Asymmetric Skinned Banner, Hoist Boom & Plinth Braziers
    if (hasShieldMantletAndBanner) {
        // Side Protective Wet-Hide & Iron-Boss Mantlets on Lower Tier
        const mantletY = L.deckBaseY + L.tierH * 0.48;
        const mantletHalfW = evalWallHalfW(mantletY) + 0.10 * S;
        const mantletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.tierH * 0.76, L.towerD * 0.72, 0.03 * S, 2, 2.4));
        const bossGeo = makeRoundedBox(0.06 * S, 0.14 * S, 0.14 * S, 0.025 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const mantlet = markNamedPart(makeMesh(`side_mantlet_${sx > 0 ? 'l' : 'r'}`, mantletGeo, matHide));
            mantlet.position.set(sx * mantletHalfW, mantletY, 0);
            animGroup.add(mantlet);
            for (const dz of [-0.52 * S, 0, 0.52 * S]) {
                const boss = makeMesh(`mantlet_boss_${sx > 0 ? 'l' : 'r'}_${Math.round(dz * 100)}`, bossGeo, matBrass);
                boss.position.set(sx * (mantletHalfW + 0.05 * S), mantletY, dz);
                animGroup.add(boss);
            }
        }
        mantletGeo.dispose();
        bossGeo.dispose();

        // Hero Asymmetric Skinned Heraldic War Banner (+X Upper Corner)
        const bannerPoleX = L.galleryW * 0.5 + 0.44 * S;
        const bannerTopY = L.roofBaseY - 0.12 * S;
        const bannerZ = 0.55 * S;
        makeStrutBetween('banner_arm_pole', [postInsetX, bannerTopY, bannerZ], [bannerPoleX + 0.36 * S, bannerTopY, bannerZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
        const finial = makeMesh('banner_spear_finial', makeLatheProfile([[0, 0], [0.06 * S, 0.08 * S], [0.02 * S, 0.24 * S], [0, 0.28 * S]], 8), matBrass);
        finial.position.set(bannerPoleX + 0.36 * S, bannerTopY, bannerZ);
        finial.rotation.z = -Math.PI * 0.5;
        animGroup.add(finial);

        const bannerPivot = markNamedPart(makeBonePivot('banner_pivot', animGroup, [bannerPoleX, bannerTopY - 0.02 * S, bannerZ], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-18, 18], z: [-18, 18] }
        }));
        const bannerGeo = makeSubdividedSheet(0.64 * S, 1.48 * S, 0.026 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.76,
            curveZ: 0.07 * S, pleatAmp: 0.02 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('belfry_war_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'banner', axis: 'y', invert: true, pinRoot: true, parent: bannerPivot
        });
        if (bannerRig.mesh) bannerRig.mesh.receiveShadow = false;

        // Hero Asymmetric Counter-Side Supply Hoist Boom (-X Upper Corner)
        const hoistX = -(L.galleryW * 0.5 + 0.56 * S);
        const hoistY = L.roofBaseY - 0.16 * S;
        const hoistZ = -0.35 * S;
        makeStrutBetween('hoist_boom_arm', [-postInsetX, hoistY, hoistZ], [hoistX, hoistY + 0.18 * S, hoistZ], 0.045 * S, matDarkOak, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
        makeStrutBetween('hoist_rope_line', [hoistX + 0.04 * S, hoistY + 0.16 * S, hoistZ], [hoistX + 0.04 * S, hoistY - 0.92 * S, hoistZ], 0.018 * S, matRope, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        const supplyCrate = makeMesh('hoist_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.03 * S, 1, 2.5)), matOak);
        supplyCrate.position.set(hoistX + 0.04 * S, hoistY - 1.08 * S, hoistZ);
        supplyCrate.rotation.y = 0.24;
        animGroup.add(supplyCrate);

        // Twin Front Plinth Fire Braziers (Clamped Strictly Inside Plinth Bounds)
        const brazierX = L.plinthW * 0.5 - 0.42 * S;
        const brazierZ = L.plinthD * 0.5 - 0.42 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.10 * S, 0.24 * S], [0.24 * S, 0.44 * S],
            [0.26 * S, 0.52 * S], [0.18 * S, 0.52 * S], [0, 0.40 * S]
        ], 10);
        const emberGeo = makeRoundedBox(0.28 * S, 0.14 * S, 0.28 * S, 0.05 * S, 1, 2.3);
        for (const sx of [-1, 1]) {
            const stand = makeMesh(`siege_brazier_${sx > 0 ? 'l' : 'r'}`, bowlGeo, matIron);
            stand.position.set(sx * brazierX, L.plinthH - 0.02 * S, brazierZ);
            const ember = makeMesh(`siege_brazier_ember_${sx > 0 ? 'l' : 'r'}`, emberGeo, matGlow, false);
            ember.position.set(sx * brazierX, L.plinthH + 0.46 * S, brazierZ);
            animGroup.add(stand, ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, L.parapetY + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('bridge_tip', drawbridgeOffset, [0, L.bridgeLen, 0.04 * S], [0, 0, 0], { accepts: ['vfx_impact', 'prop_small'] });

    addAutoCollider([plinth, towerCore, galleryDeck, hoodRoof], { name: 'col_belfry_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(drawbridgeOffset, { name: 'col_siege_bridge', type: 'box', parentNode: drawbridgeOffset, layer: 'architecture' });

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