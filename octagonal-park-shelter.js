// Asset: octagonal_park_shelter | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'octagonal_park_shelter',
    name: 'Octagonal Park Shelter',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['park', 'shelter', 'gazebo', 'pavilion', 'octagonal', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_moss', options: ['cedar_moss', 'birch_slate', 'teak_terracotta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pavilionRadius: { type: 'number', group: 'proportion', default: 2.35, min: 1.95, max: 2.85, step: 0.15 },
        roofTierStyle: { type: 'select', group: 'structure', default: 'cupola', options: ['single', 'cupola'] },
        hasBenchesAndPlanters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cedar Moss Gazebo', values: { colorway: 'cedar_moss', accentColor: '', pavilionRadius: 2.35, roofTierStyle: 'cupola', hasBenchesAndPlanters: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trail Shelter', values: { colorway: 'birch_slate', accentColor: '', pavilionRadius: 1.95, roofTierStyle: 'single', hasBenchesAndPlanters: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Park Pavilion', values: { colorway: 'teak_terracotta', accentColor: '', pavilionRadius: 2.85, roofTierStyle: 'cupola', hasBenchesAndPlanters: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Pavilion', values: { colorway: 'cedar_moss', accentColor: '#FF9E2C', pavilionRadius: 2.50, roofTierStyle: 'cupola', hasBenchesAndPlanters: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single Roof Birch', values: { colorway: 'birch_slate', accentColor: '#48D1CC', pavilionRadius: 2.20, roofTierStyle: 'single', hasBenchesAndPlanters: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['park_wooden_bench', 'stone_garden_lantern', 'trailhead_signpost', 'flowering_park_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_moss', 'birch_slate', 'teak_terracotta'], 'cedar_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pavilionRadius = clamp(options.pavilionRadius, 1.95, 2.85, 2.35);
    const roofTierStyle = pick(options.roofTierStyle, ['single', 'cupola'], 'cupola');
    const hasBenchesAndPlanters = options.hasBenchesAndPlanters !== undefined ? Boolean(options.hasBenchesAndPlanters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pavilionRadius, roofTierStyle, hasBenchesAndPlanters, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_moss: { wood: '#8F5E38', woodDark: '#5E3B20', stone: '#7C848E', roof: '#34684B', brass: '#D4A24C', foliage: '#4FA444', blossom: '#F6B8C6', glow: '#FF9E2C' },
        birch_slate: { wood: '#C4A47C', woodDark: '#7A6248', stone: '#8A919A', roof: '#3F556B', brass: '#C8A658', foliage: '#4E9A54', blossom: '#FFF2B2', glow: '#FFBE42' },
        teak_terracotta: { wood: '#7C4B2A', woodDark: '#4D2C16', stone: '#8C8175', roof: '#A64D38', brass: '#DCAA48', foliage: '#5AA442', blossom: '#FFB074', glow: '#FF9628' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rOuter = pavilionRadius * S;
    const octCos = Math.cos(Math.PI / 8);
    const octSin = Math.sin(Math.PI / 8);
    const rCol = rOuter * 0.84;
    const plinthH = 0.28 * S;
    const deckInsetH = 0.05 * S;
    const deckTopY = plinthH + deckInsetH;
    const colBaseH = 0.36 * S;
    const colH = 2.38 * S;
    const eaveY = deckTopY + colH;
    const mainRoofH = (roofTierStyle === 'cupola' ? 1.24 : 1.48) * S;
    const cupolaBaseY = eaveY + mainRoofH - 0.08 * S;
    const cupolaDrumH = 0.44 * S;
    const cupolaRoofH = 0.56 * S;
    const finialBaseY = roofTierStyle === 'cupola' ? (cupolaBaseY + cupolaDrumH + cupolaRoofH - 0.04 * S) : (eaveY + mainRoofH - 0.04 * S);
    const finialH = 0.42 * S;

    const L = strictLayout({
        S,
        rPlinth: rOuter * 1.06,
        rDeck: rOuter * 0.94,
        rCol,
        apothemPlinth: rOuter * 1.06 * octCos,
        apothemCol: rCol * octCos,
        colSideLen: 2 * rCol * octSin,
        plinthH,
        deckInsetH,
        deckTopY,
        colBaseH,
        colH,
        colW: 0.20 * S,
        eaveY,
        rRoofEave: rOuter * 1.18,
        mainRoofH,
        rCupolaBase: rOuter * 0.34,
        rCupolaEave: rOuter * 0.46,
        cupolaBaseY,
        cupolaDrumH,
        cupolaRoofH,
        finialBaseY,
        finialH,
        finialTopY: finialBaseY + finialH,
        railTopY: deckTopY + 0.86 * S,
        railBotY: deckTopY + 0.16 * S,
        hasCupola: roofTierStyle === 'cupola',
        hasBenchesAndPlanters
    });

    const matWood = makeMat('mat_shelter_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_shelter_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.68, metalness: 0.03 });
    const matStone = makeMat('mat_shelter_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matRoof = makeMat('mat_shelter_roof', 'primary_surface', { color: pal.roof, roughness: 0.54, metalness: 0.08, microKind: 'roof_tiles' });
    const matBrass = makeMat('mat_shelter_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_shelter_iron', 'metal_hardware', { color: '#343A42', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matFoliage = makeMat('mat_shelter_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.84, metalness: 0.02 });
    const matBlossom = makeMat('mat_shelter_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.46, metalness: 0.04 });
    const matGlass = makeMat('mat_shelter_glass', 'glass_clear', { color: '#D8F1FA', roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.38, depthWrite: false });
    const matGlow = makeMat('mat_shelter_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelter_wood) matByName.mat_shelter_wood.color.set(p.wood);
        if (matByName.mat_shelter_wood_dark) matByName.mat_shelter_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shelter_stone) matByName.mat_shelter_stone.color.set(p.stone);
        if (matByName.mat_shelter_roof) matByName.mat_shelter_roof.color.set(p.roof);
        if (matByName.mat_shelter_brass) matByName.mat_shelter_brass.color.set(p.brass);
        if (matByName.mat_shelter_foliage) matByName.mat_shelter_foliage.color.set(p.foliage);
        if (matByName.mat_shelter_blossom) matByName.mat_shelter_blossom.color.set(p.blossom);
        if (matByName.mat_shelter_lantern_glow) {
            matByName.mat_shelter_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_shelter_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_shelter_lantern_glow, g, 1.55);
        }
    });

    const octRotY = Math.PI / 8;
    const cornerPos = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        cornerPos.push({ ang, x: L.rCol * Math.sin(ang), z: L.rCol * Math.cos(ang) });
    }

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH - 0.04 * S],
        [L.rPlinth - 0.05 * S, L.plinthH],
        [0, L.plinthH]
    ], 8, null, 24);
    const plinthBase = markNamedPart(makeMesh('shelter_plinth_base', plinthGeo, matStone));
    plinthBase.rotation.y = octRotY;
    animGroup.add(plinthBase);

    const deckGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S],
        [L.rDeck, L.plinthH - 0.01 * S],
        [L.rDeck, L.deckTopY - 0.015 * S],
        [L.rDeck - 0.03 * S, L.deckTopY],
        [0, L.deckTopY]
    ], 8, null, 24);
    const deckFloor = markNamedPart(makeMesh('shelter_deck_floor', deckGeo, matWood));
    deckFloor.rotation.y = octRotY;
    animGroup.add(deckFloor);

    const centerMedallionGeo = makeLatheProfile([
        [0, L.deckTopY - 0.005 * S],
        [L.rDeck * 0.34, L.deckTopY - 0.005 * S],
        [L.rDeck * 0.32, L.deckTopY + 0.014 * S],
        [0, L.deckTopY + 0.014 * S]
    ], 8, null, 24);
    const centerMedallion = makeMesh('shelter_floor_inlay', centerMedallionGeo, matStone);
    centerMedallion.rotation.y = octRotY;
    animGroup.add(centerMedallion);

    const stepW1 = L.colSideLen * 0.94;
    const stepW2 = L.colSideLen * 1.12;
    const stepUpper = markNamedPart(makeMesh('shelter_entry_step_upper', makeRoundedBox(stepW1, L.plinthH * 0.82, 0.38 * S, 0.035 * S, 2, 2.45), matStone));
    stepUpper.position.set(0, L.plinthH * 0.41, L.apothemPlinth + 0.14 * S);
    const stepLower = markNamedPart(makeMesh('shelter_entry_step_lower', makeRoundedBox(stepW2, L.plinthH * 0.44, 0.36 * S, 0.035 * S, 2, 2.45), matStone));
    stepLower.position.set(0, L.plinthH * 0.22, L.apothemPlinth + 0.46 * S);
    animGroup.add(stepUpper, stepLower);

    const colPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 1.55, L.colBaseH, L.colW * 1.55, 0.03 * S, 1, 2.5));
    const colShaftH = L.colH - L.colBaseH + 0.08 * S;
    const colShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colShaftH, L.colW, 0.035 * S, 2, 2.45, 0.92));
    const colCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 1.42, 0.12 * S, L.colW * 1.42, 0.025 * S, 1, 2.5));
    const colCollarGeo = makeRoundedBox(L.colW * 1.24, 0.07 * S, L.colW * 1.24, 0.018 * S, 1, 2.5);

    for (let i = 0; i < 8; i++) {
        const c = cornerPos[i];
        const ped = makeMesh(`col_pedestal_${i + 1}`, colPedGeo, matStone);
        ped.position.set(c.x, L.deckTopY + L.colBaseH * 0.5 - 0.02 * S, c.z);
        ped.rotation.y = c.ang;

        const shaft = markNamedPart(makeMesh(`timber_column_${i + 1}`, colShaftGeo, matWoodDark));
        shaft.position.set(c.x, L.deckTopY + L.colBaseH - 0.04 * S + colShaftH * 0.5, c.z);
        shaft.rotation.y = c.ang;

        const collar = makeMesh(`col_brass_collar_${i + 1}`, colCollarGeo, matBrass);
        collar.position.set(c.x, L.deckTopY + L.colBaseH + 0.01 * S, c.z);
        collar.rotation.y = c.ang;

        const cap = makeMesh(`col_capital_${i + 1}`, colCapGeo, matWood);
        cap.position.set(c.x, L.eaveY - 0.08 * S, c.z);
        cap.rotation.y = c.ang;

        animGroup.add(ped, shaft, collar, cap);
    }
    colPedGeo.dispose(); colShaftGeo.dispose(); colCapGeo.dispose(); colCollarGeo.dispose();

    const beamLen = L.colSideLen - L.colW * 0.45;
    const ringBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamLen, 0.20 * S, 0.18 * S, 0.03 * S, 1, 2.5));
    const topRailGeo = makeRoundedBox(beamLen, 0.08 * S, 0.11 * S, 0.02 * S, 1, 2.45);
    const botRailGeo = makeRoundedBox(beamLen, 0.07 * S, 0.09 * S, 0.018 * S, 1, 2.45);
    const balusterH = L.railTopY - L.railBotY + 0.04 * S;
    const balusterGeo = makeRoundedBox(0.065 * S, balusterH, 0.065 * S, 0.016 * S, 1, 2.5);
    let frontHeaderBeam = null;

    for (let i = 0; i < 8; i++) {
        const cA = cornerPos[i];
        const cB = cornerPos[(i + 1) % 8];
        const mx = (cA.x + cB.x) * 0.5;
        const mz = (cA.z + cB.z) * 0.5;
        const faceAng = Math.atan2(mx, mz);
        const dx = cB.x - cA.x;
        const dz = cB.z - cA.z;

        const beam = makeMesh(`eave_ring_beam_${i + 1}`, ringBeamGeo, matWoodDark);
        beam.position.set(mx, L.eaveY - 0.06 * S, mz);
        beam.rotation.y = faceAng;
        animGroup.add(beam);
        if (i === 7) frontHeaderBeam = beam;

        for (const tFrac of [0.16, 0.84]) {
            const pCol = tFrac < 0.5 ? cA : cB;
            const bx = cA.x + dx * tFrac;
            const bz = cA.z + dz * tFrac;
            makeStrutBetween(
                `knee_brace_${i + 1}_${tFrac < 0.5 ? 'a' : 'b'}`,
                [pCol.x, L.eaveY - 0.56 * S, pCol.z],
                [bx, L.eaveY - 0.08 * S, bz],
                0.042 * S, matWood, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
            );
        }

        if (i !== 7) {
            const topRail = makeMesh(`balustrade_top_${i + 1}`, topRailGeo, matWood);
            topRail.position.set(mx, L.railTopY, mz);
            topRail.rotation.y = faceAng;

            const botRail = makeMesh(`balustrade_bot_${i + 1}`, botRailGeo, matWoodDark);
            botRail.position.set(mx, L.railBotY, mz);
            botRail.rotation.y = faceAng;
            animGroup.add(topRail, botRail);

            for (let b = 1; b <= 3; b++) {
                const bt = b / 4;
                const bal = makeMesh(`baluster_${i + 1}_${b}`, balusterGeo, matWood);
                bal.position.set(cA.x + dx * bt, (L.railTopY + L.railBotY) * 0.5, cA.z + dz * bt);
                bal.rotation.y = faceAng;
                animGroup.add(bal);
            }
        }
    }
    ringBeamGeo.dispose(); topRailGeo.dispose(); botRailGeo.dispose(); balusterGeo.dispose();

    const rRoofTop = L.hasCupola ? L.rCupolaBase * 0.94 : 0.14 * S;
    const roofProfile = [
        [0, L.eaveY + 0.04 * S],
        [L.rRoofEave * 0.96, L.eaveY - 0.02 * S],
        [L.rRoofEave, L.eaveY + 0.05 * S],
        [L.rRoofEave * 0.96, L.eaveY + 0.14 * S],
        [L.rRoofEave * 0.72, L.eaveY + L.mainRoofH * 0.36],
        [L.rRoofEave * 0.44, L.eaveY + L.mainRoofH * 0.72],
        [rRoofTop, L.eaveY + L.mainRoofH],
        [0, L.eaveY + L.mainRoofH]
    ];
    const mainRoof = markNamedPart(makeMesh('shelter_main_roof', makeLatheProfile(roofProfile, 8, null, 22), matRoof));
    mainRoof.rotation.y = octRotY;
    animGroup.add(mainRoof);

    const fasciaGeo = makeLatheProfile([
        [L.rRoofEave - 0.08 * S, L.eaveY - 0.03 * S],
        [L.rRoofEave + 0.03 * S, L.eaveY - 0.03 * S],
        [L.rRoofEave + 0.03 * S, L.eaveY + 0.11 * S],
        [L.rRoofEave - 0.05 * S, L.eaveY + 0.11 * S],
        [L.rRoofEave - 0.08 * S, L.eaveY - 0.03 * S]
    ], 8, null, 22);
    const roofFascia = makeMesh('shelter_roof_fascia', fasciaGeo, matWoodDark);
    roofFascia.rotation.y = octRotY;
    animGroup.add(roofFascia);

    for (let i = 0; i < 8; i++) {
        const ang = cornerPos[i].ang;
        const pBot = [L.rRoofEave * 0.99 * Math.sin(ang), L.eaveY + 0.12 * S, L.rRoofEave * 0.99 * Math.cos(ang)];
        const pTop = [rRoofTop * 0.96 * Math.sin(ang), L.eaveY + L.mainRoofH + 0.01 * S, rRoofTop * 0.96 * Math.cos(ang)];
        makeStrutBetween(`roof_hip_rib_${i + 1}`, pBot, pTop, [0.052 * S, 0.038 * S], matWoodDark, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });
    }

    if (L.hasCupola) {
        const drumGeo = makeLatheProfile([
            [0, L.cupolaBaseY],
            [L.rCupolaBase, L.cupolaBaseY],
            [L.rCupolaBase, L.cupolaBaseY + L.cupolaDrumH],
            [0, L.cupolaBaseY + L.cupolaDrumH]
        ], 8, null, 24);
        const cupolaDrum = markNamedPart(makeMesh('shelter_cupola_drum', drumGeo, matWoodDark));
        cupolaDrum.rotation.y = octRotY;
        animGroup.add(cupolaDrum);

        const cupPostGeo = makeRoundedBox(0.085 * S, L.cupolaDrumH + 0.04 * S, 0.085 * S, 0.018 * S, 1, 2.5);
        for (let i = 0; i < 8; i++) {
            const ang = cornerPos[i].ang;
            const cp = makeMesh(`cupola_post_${i + 1}`, cupPostGeo, matWood);
            cp.position.set((L.rCupolaBase + 0.015 * S) * Math.sin(ang), L.cupolaBaseY + L.cupolaDrumH * 0.5, (L.rCupolaBase + 0.015 * S) * Math.cos(ang));
            cp.rotation.y = ang;
            animGroup.add(cp);
        }
        cupPostGeo.dispose();

        const cupRoofY = L.cupolaBaseY + L.cupolaDrumH - 0.02 * S;
        const cupRoofProfile = [
            [0, cupRoofY],
            [L.rCupolaEave, cupRoofY],
            [L.rCupolaEave, cupRoofY + 0.07 * S],
            [L.rCupolaEave * 0.54, cupRoofY + L.cupolaRoofH * 0.56],
            [0.10 * S, cupRoofY + L.cupolaRoofH],
            [0, cupRoofY + L.cupolaRoofH]
        ];
        const cupolaRoof = markNamedPart(makeMesh('shelter_cupola_roof', makeLatheProfile(cupRoofProfile, 8, null, 22), matRoof));
        cupolaRoof.rotation.y = octRotY;
        animGroup.add(cupolaRoof);
    }

    const finialGeo = makeLatheProfile([
        [0, L.finialBaseY],
        [0.15 * S, L.finialBaseY],
        [0.12 * S, L.finialBaseY + 0.07 * S],
        [0.055 * S, L.finialBaseY + 0.14 * S],
        [0.11 * S, L.finialBaseY + 0.22 * S],
        [0.08 * S, L.finialBaseY + 0.29 * S],
        [0.025 * S, L.finialBaseY + L.finialH * 0.88],
        [0, L.finialTopY]
    ], 12, null, 30);
    const roofFinial = markNamedPart(makeMesh('shelter_brass_finial', finialGeo, matBrass));
    animGroup.add(roofFinial);

    const lanternY = L.eaveY - 0.36 * S;
    makeStrutBetween('lantern_hang_rod', [0, L.eaveY + 0.06 * S, 0], [0, lanternY + 0.18 * S, 0], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    const lanternCap = makeMesh('shelter_lantern_cap', makeLatheProfile([
        [0, lanternY + 0.12 * S],
        [0.19 * S, lanternY + 0.12 * S],
        [0.12 * S, lanternY + 0.20 * S],
        [0, lanternY + 0.22 * S]
    ], 8, null, 26), matIron);
    const lanternBase = makeMesh('shelter_lantern_base', makeLatheProfile([
        [0, lanternY - 0.18 * S],
        [0.07 * S, lanternY - 0.14 * S],
        [0.15 * S, lanternY - 0.11 * S],
        [0, lanternY - 0.11 * S]
    ], 8, null, 26), matIron);
    const lanternGlass = makeMesh('shelter_lantern_glass', makeLatheProfile([
        [0, lanternY - 0.11 * S],
        [0.13 * S, lanternY - 0.11 * S],
        [0.15 * S, lanternY + 0.12 * S],
        [0, lanternY + 0.12 * S]
    ], 8, null, 24), matGlass, false);
    const lanternCore = markNamedPart(makeMesh('shelter_lantern_core', makeLatheProfile([
        [0, lanternY - 0.07 * S],
        [0.075 * S, lanternY - 0.04 * S],
        [0.075 * S, lanternY + 0.06 * S],
        [0, lanternY + 0.09 * S]
    ], 10, null, 30), matGlow, false));
    animGroup.add(lanternCap, lanternBase, lanternGlass, lanternCore);

    const crestMat = makeCanvasDecal('mat_shelter_park_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.woodDark, primaryColor: pal.brass, accentColor: pal.roof });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = Math.max(6, w * 0.025);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PARK', w * 0.5, h * 0.5, w * 0.58);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.16 });

    if (frontHeaderBeam) {
        const crestPlaque = markNamedPart(makeMesh('shelter_front_crest_plaque', makeLatheProfile([
            [0, -0.028 * S],
            [0.24 * S, -0.028 * S],
            [0.26 * S, 0],
            [0.24 * S, 0.028 * S],
            [0, 0.028 * S]
        ], 16, null, 28), matWoodDark));
        crestPlaque.rotation.x = Math.PI * 0.5;
        crestPlaque.position.set(0, L.eaveY - 0.05 * S, L.apothemCol + 0.11 * S);
        animGroup.add(crestPlaque);
        mountSurfaceDecal('shelter_crest_emblem', crestPlaque, crestMat, [0.42 * S, 0.42 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    const nbCorner = cornerPos[0];
    const nbX = nbCorner.x + 0.42 * S;
    const nbZ = nbCorner.z - 0.06 * S;
    const nbBoard = markNamedPart(makeMesh('park_trail_noticeboard', makeRoundedBox(0.68 * S, 0.56 * S, 0.10 * S, 0.022 * S, 2, 2.5), matWoodDark));
    nbBoard.position.set(nbX, L.deckTopY + 1.24 * S, nbZ);
    nbBoard.rotation.y = 0.24;
    const nbHood = makeMesh('park_noticeboard_hood', makeRoundedBox(0.80 * S, 0.08 * S, 0.26 * S, 0.02 * S, 1, 2.5), matRoof);
    nbHood.position.set(nbX, L.deckTopY + 1.54 * S, nbZ + 0.02 * S);
    nbHood.rotation.set(0.18, 0.24, 0);
    animGroup.add(nbBoard, nbHood);
    makeStrutBetween('noticeboard_mount_top', [nbCorner.x, L.deckTopY + 1.42 * S, nbCorner.z], [nbX - 0.22 * S, L.deckTopY + 1.42 * S, nbZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
    makeStrutBetween('noticeboard_mount_bot', [nbCorner.x, L.deckTopY + 1.04 * S, nbCorner.z], [nbX - 0.22 * S, L.deckTopY + 1.04 * S, nbZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });

    const mapDecalMat = makeCanvasDecal('mat_park_trail_map', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2E7CF';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#5E3B20';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = '#4FA444';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(48, h * 0.72);
        ctx2d.bezierCurveTo(w * 0.3, h * 0.35, w * 0.65, h * 0.78, w - 48, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.48, h * 0.56, 16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#3B2818';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TRAIL MAP', w * 0.5, 58, w - 56);
    }, { width: 512, height: 384, roughness: 0.62, metalness: 0.02 });
    mountSurfaceDecal('park_trail_map_decal', nbBoard, mapDecalMat, [0.56 * S, 0.42 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const bhCorner = cornerPos[7];
    const bhX = bhCorner.x - 0.30 * S;
    const bhZ = bhCorner.z + 0.14 * S;
    makeStrutBetween('birdhouse_bracket', [bhCorner.x, L.eaveY - 0.24 * S, bhCorner.z], [bhX, L.eaveY - 0.24 * S, bhZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
    makeStrutBetween('birdhouse_chain', [bhX, L.eaveY - 0.24 * S, bhZ], [bhX, L.eaveY - 0.48 * S, bhZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    const bhBody = markNamedPart(makeMesh('park_hanging_birdhouse', makeRoundedBox(0.22 * S, 0.24 * S, 0.22 * S, 0.03 * S, 1, 2.5), matWood));
    bhBody.position.set(bhX, L.eaveY - 0.58 * S, bhZ);
    bhBody.rotation.y = -0.35;
    const bhRoof = makeMesh('park_birdhouse_roof', makeLatheProfile([
        [0, 0],
        [0.19 * S, 0],
        [0.02 * S, 0.14 * S],
        [0, 0.15 * S]
    ], 4, null, 24), matRoof);
    bhRoof.position.set(bhX, L.eaveY - 0.48 * S, bhZ);
    bhRoof.rotation.y = Math.PI * 0.25 - 0.35;
    animGroup.add(bhBody, bhRoof);

    if (L.hasBenchesAndPlanters) {
        const benchW = L.colSideLen * 0.78;
        const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.075 * S, 0.38 * S, 0.02 * S, 1, 2.45));
        const backGeo = makeRoundedBox(benchW, 0.28 * S, 0.06 * S, 0.018 * S, 1, 2.45);
        const legGeo = makeRoundedBox(0.08 * S, 0.44 * S, 0.32 * S, 0.016 * S, 1, 2.5);

        for (const edgeIdx of [2, 3, 4]) {
            const cA = cornerPos[edgeIdx];
            const cB = cornerPos[(edgeIdx + 1) % 8];
            const mx = (cA.x + cB.x) * 0.5;
            const mz = (cA.z + cB.z) * 0.5;
            const dist = Math.hypot(mx, mz) || 1;
            const nx = mx / dist;
            const nz = mz / dist;
            const benchDist = dist - 0.28 * S;
            const bx = nx * benchDist;
            const bz = nz * benchDist;
            const faceInAng = Math.atan2(-nx, -nz);

            const seat = markNamedPart(makeMesh(`park_bench_seat_${edgeIdx}`, seatGeo, matWood));
            seat.position.set(bx, L.deckTopY + 0.44 * S, bz);
            seat.rotation.y = faceInAng;

            const back = makeMesh(`park_bench_back_${edgeIdx}`, backGeo, matWood);
            back.position.set(bx + nx * 0.15 * S, L.deckTopY + 0.68 * S, bz + nz * 0.15 * S);
            back.rotation.y = faceInAng;
            back.rotateX(-0.14);

            animGroup.add(seat, back);

            const tx = -nz;
            const tz = nx;
            for (const sgn of [-1, 1]) {
                const leg = makeMesh(`park_bench_leg_${edgeIdx}_${sgn > 0 ? 'l' : 'r'}`, legGeo, matWoodDark);
                leg.position.set(bx + tx * sgn * (benchW * 0.36), L.deckTopY + 0.22 * S, bz + tz * sgn * (benchW * 0.36));
                leg.rotation.y = faceInAng;
                animGroup.add(leg);
            }
        }
        seatGeo.dispose(); backGeo.dispose(); legGeo.dispose();

        const planterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.46 * S, 0.04 * S, 2, 2.5));
        const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.15 });
        const blossomGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.08 });

        for (const [pi, sgn] of [[1, 1], [2, -1]]) {
            const px = sgn * (stepW1 * 0.5 + 0.30 * S);
            const pz = L.apothemPlinth - 0.28 * S;
            const box = markNamedPart(makeMesh(`entry_planter_box_${pi}`, planterGeo, matStone));
            box.position.set(px, L.plinthH + 0.15 * S, pz);
            const bush = makeMesh(`entry_planter_bush_${pi}`, bushGeo, matFoliage);
            bush.position.set(px, L.plinthH + 0.42 * S, pz);
            const bud = makeMesh(`entry_planter_blossom_${pi}`, blossomGeo, matBlossom);
            bud.position.set(px + sgn * 0.08 * S, L.plinthH + 0.56 * S, pz + 0.06 * S);
            animGroup.add(box, bush, bud);
        }
        planterGeo.dispose(); bushGeo.dispose(); blossomGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.deckTopY, L.apothemPlinth + 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.finialTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthBase, { name: 'col_shelter_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(mainRoof, { name: 'col_shelter_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_shelter_columns',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY + L.colH * 0.5, 0],
        halfExtents: [L.apothemCol * 0.94, L.colH * 0.5, L.apothemCol * 0.94],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}