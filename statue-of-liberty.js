// Asset: statue_of_liberty | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark (Star-Fort Pedestal + Draped Copper Statue + 7-Ray Crown + Torch)
// Rig: static_diorama | Pivot: bottom-center | Faces: +Z

export const meta = {
    id: 'statue_of_liberty',
    name: 'Statue of Liberty Landmark',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'harbor_monument'],
    sceneTags: ['landmark', 'monument', 'statue', 'liberty', 'harbor', 'city', 'architecture', 'copper'],
    region: ['north_america'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'verdigris_patina', options: ['verdigris_patina', 'fresh_copper', 'gilded_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.12, step: 0.04 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.08, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Classic Verdigris Monument',
            values: { colorway: 'verdigris_patina', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Civic Pedestal',
            values: { colorway: 'verdigris_patina', accentColor: '', spireRatio: 0.92, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Centennial Edition',
            values: { colorway: 'gilded_marble', accentColor: '', spireRatio: 1.12, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Harbor Night Beacon',
            values: { colorway: 'verdigris_patina', accentColor: '#FF9E2C', spireRatio: 1.04, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: '1886 Fresh Copper',
            values: { colorway: 'fresh_copper', accentColor: '#FFB347', spireRatio: 0.96, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['harbor_ferry_boat', 'suspension_bridge_span', 'neoclassical_city_hall', 'coastal_lighthouse_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['verdigris_patina', 'fresh_copper', 'gilded_marble'], 'verdigris_patina');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.12, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        verdigris_patina: {
            copper: '#63B49E', copperDeep: '#488A7A', stone: '#CFC7B8', stoneDark: '#6C6861',
            bronze: '#C89B4B', flame: '#FF9E2C', lamp: '#FFE1A8'
        },
        fresh_copper: {
            copper: '#B86B43', copperDeep: '#8A4B2B', stone: '#D5CBB8', stoneDark: '#5E5851',
            bronze: '#D9A74E', flame: '#FFB347', lamp: '#FFE7B8'
        },
        gilded_marble: {
            copper: '#EAE3D2', copperDeep: '#C8BFA8', stone: '#E5DFD3', stoneDark: '#686A72',
            bronze: '#D4A24C', flame: '#FFAE38', lamp: '#FFF0C8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.verdigris_patina;
    const flameHex = resolveHex(accentColor, pal.flame);
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        fortRadiusOuter: 6.6 * S,
        fortRadiusInner: 4.9 * S,
        fortH: 2.1 * S,
        terraceW: 8.6 * S,
        terraceH: 0.75 * S,
        pedLowW: 6.4 * S,
        pedLowH: 3.4 * S * spireRatio,
        pedMidW: 5.2 * S,
        pedMidH: 3.8 * S * spireRatio,
        colonnadeW: 4.7 * S,
        colonnadeH: 2.3 * S * spireRatio,
        balconyW: 5.5 * S,
        balconyH: 0.55 * S,
        statuePlinthW: 3.4 * S,
        statuePlinthH: 0.95 * S,
        statueH: 11.4 * S * spireRatio,
        robeBaseR: 1.48 * S,
        waistR: 0.92 * S,
        shoulderR: 1.18 * S,
        rHead: 0.64 * S,
        rCrown: 0.68 * S,
        torchArmLen: 4.35 * S * spireRatio,
        rTorch: 0.42 * S
    });

    const matStone = makeMat('mat_sol_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matStoneDark = makeMat('mat_sol_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matCopper = makeMat('mat_sol_copper', 'primary_surface', {
        color: pal.copper, roughness: 0.48, metalness: 0.34, hdrMetalness: 0.52,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matCopperDeep = makeMat('mat_sol_copper_deep', 'secondary_trim', {
        color: pal.copperDeep, roughness: 0.54, metalness: 0.30, hdrMetalness: 0.46
    });
    const matBronze = makeMat('mat_sol_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_sol_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.08,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.48,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.48,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matGlowLamp = makeMat('mat_sol_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.16, metalness: 0.06,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.18,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.verdigris_patina;
        const fHex = rHex(applied.accentColor, p.flame);
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_sol_stone) matByName.mat_sol_stone.color.set(p.stone);
        if (matByName.mat_sol_stone_dark) matByName.mat_sol_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_sol_copper) matByName.mat_sol_copper.color.set(p.copper);
        if (matByName.mat_sol_copper_deep) matByName.mat_sol_copper_deep.color.set(p.copperDeep);
        if (matByName.mat_sol_bronze) matByName.mat_sol_bronze.color.set(p.bronze);
        if (matByName.mat_sol_flame) {
            matByName.mat_sol_flame.color.set(fHex);
            setDayEmissive(matByName.mat_sol_flame, fHex, 0.48);
            setNightEmissive(matByName.mat_sol_flame, fHex, 1.85);
        }
        if (matByName.mat_sol_lamp) {
            matByName.mat_sol_lamp.color.set(lHex);
            setDayEmissive(matByName.mat_sol_lamp, lHex, 0.18);
            setNightEmissive(matByName.mat_sol_lamp, lHex, 1.45);
        }
    });

    // ---- 1. Star-Fort Foundation (Fort Wood 8-Point Bastion) ----
    const starPts = [];
    const starTips = 8;
    for (let i = 0; i < starTips * 2; i++) {
        const ang = (i / (starTips * 2)) * Math.PI * 2 + Math.PI / starTips;
        const r = i % 2 === 0 ? L.fortRadiusOuter : L.fortRadiusInner;
        starPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
    }
    const fortGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, L.fortH, 0.12 * S, { axis: 'y', bevelSegments: 2 }));
    const fortBase = markNamedPart(makeMesh('sol_star_fort_base', fortGeo, matStoneDark));
    fortBase.position.set(0, L.fortH * 0.5, 0);
    animGroup.add(fortBase);
    fortGeo.dispose();

    const starCapPts = starPts.map(([x, z]) => [x * 0.94, z * 0.94]);
    const fortCapGeo = makeBeveledExtrude(starCapPts, 0.34 * S, 0.06 * S, { axis: 'y', bevelSegments: 1 });
    const fortCap = makeMesh('sol_star_fort_coping', fortCapGeo, matStone);
    fortCap.position.set(0, L.fortH + 0.14 * S, 0);
    animGroup.add(fortCap);
    fortCapGeo.dispose();

    const terraceY = L.fortH + 0.28 * S;
    const terrace = markNamedPart(makeMesh(
        'sol_promenade_terrace',
        makeRoundedBox(L.terraceW, L.terraceH, L.terraceW, 0.14 * S, 2, roleProfile.smoothness, 0.96),
        matStone
    ));
    terrace.position.set(0, terraceY + L.terraceH * 0.5 - 0.03 * S, 0);
    animGroup.add(terrace);

    const stairStepGeo1 = makeRoundedBox(3.4 * S, 0.32 * S, 1.15 * S, 0.05 * S, 1, 2.4);
    const stairStepGeo2 = makeRoundedBox(2.9 * S, 0.32 * S, 0.85 * S, 0.05 * S, 1, 2.4);
    const step1 = makeMesh('sol_entry_step_low', stairStepGeo1, matStone);
    step1.position.set(0, terraceY + 0.14 * S, L.terraceW * 0.5 + 0.35 * S);
    const step2 = makeMesh('sol_entry_step_high', stairStepGeo2, matStone);
    step2.position.set(0, terraceY + 0.44 * S, L.terraceW * 0.5 + 0.08 * S);
    animGroup.add(step1, step2);
    stairStepGeo1.dispose();
    stairStepGeo2.dispose();

    // ---- 2. Multi-Tier Neoclassical Granite Pedestal ----
    const pedLowBaseY = terraceY + L.terraceH - 0.04 * S;
    const pedLow = markNamedPart(makeMesh(
        'sol_pedestal_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedLowW, L.pedLowH, L.pedLowW, 0.14 * S, 2, roleProfile.smoothness, 0.94)),
        matStone
    ));
    pedLow.position.set(0, pedLowBaseY + L.pedLowH * 0.5, 0);
    animGroup.add(pedLow);

    const entryPortal = markNamedPart(makeMesh(
        'sol_entry_vestibule',
        makeRecessedPanel(2.3 * S, 2.1 * S, 0.68 * S, 0.28 * S, 0.46 * S, 0.05 * S),
        matStoneDark
    ));
    entryPortal.position.set(0, pedLowBaseY + 1.05 * S, L.pedLowW * 0.5 - 0.02 * S);
    animGroup.add(entryPortal);

    const entryDoorGeo = makeRoundedBox(1.45 * S, 1.55 * S, 0.14 * S, 0.03 * S, 1, 2.3);
    const entryDoor = makeMesh('sol_entry_bronze_door', entryDoorGeo, matBronze);
    entryDoor.position.set(0, pedLowBaseY + 0.98 * S, L.pedLowW * 0.5 - 0.14 * S);
    animGroup.add(entryDoor);
    entryDoorGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_sol_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2E5C6';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LIBERTY ENLIGHTENING', w * 0.5, h * 0.36, w - 72);
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.fillStyle = pal.bronze;
        ctx2d.fillText('THE WORLD · 1886', w * 0.5, h * 0.68, w - 72);
    }, { width: 512, height: 192, dayEmissive: lampHex, dayEmissiveIntensity: 0.12, nightEmissive: lampHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('sol_pedestal_plaque', pedLow, matPlaque, [2.7 * S, 0.82 * S], {
        face: '+z', offsetUV: [0, 0.95 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    const quoinGeo = makeRoundedBox(0.68 * S, L.pedLowH - 0.18 * S, 0.68 * S, 0.08 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const quoin = makeMesh(`sol_ped_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneDark);
            quoin.position.set(sx * (L.pedLowW * 0.45), pedLowBaseY + L.pedLowH * 0.5 - 0.04 * S, sz * (L.pedLowW * 0.45));
            animGroup.add(quoin);
        }
    }
    quoinGeo.dispose();

    const pedLowCorniceY = pedLowBaseY + L.pedLowH;
    const corniceLow = makeMesh(
        'sol_pedestal_low_cornice',
        makeRoundedBox(L.pedLowW + 0.36 * S, 0.38 * S, L.pedLowW + 0.36 * S, 0.08 * S, 1, 2.4),
        matStoneDark
    );
    corniceLow.position.set(0, pedLowCorniceY - 0.12 * S, 0);
    animGroup.add(corniceLow);

    const pedMidBaseY = pedLowCorniceY + 0.04 * S;
    const pedMid = markNamedPart(makeMesh(
        'sol_pedestal_mid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedMidW, L.pedMidH, L.pedMidW, 0.14 * S, 2, roleProfile.smoothness, 0.92)),
        matStone
    ));
    pedMid.position.set(0, pedMidBaseY + L.pedMidH * 0.5, 0);
    animGroup.add(pedMid);

    // Decorative recessed niches on all 4 sides of middle pedestal (rich front, side & back_34 detail)
    const nicheGeo = makeRecessedPanel(1.9 * S, L.pedMidH * 0.66, 0.38 * S, 0.22 * S, 0.24 * S, 0.04 * S);
    const shieldGeo = makeRoundedBox(0.95 * S, 1.05 * S, 0.14 * S, 0.06 * S, 1, 2.4);
    for (const [tag, px, pz, ry] of [
        ['f', 0, L.pedMidW * 0.48, 0],
        ['b', 0, -L.pedMidW * 0.48, Math.PI],
        ['l', L.pedMidW * 0.48, 0, Math.PI * 0.5],
        ['r', -L.pedMidW * 0.48, 0, -Math.PI * 0.5]
    ]) {
        const niche = makeMesh(`sol_ped_niche_${tag}`, nicheGeo, matStoneDark);
        niche.position.set(px, pedMidBaseY + L.pedMidH * 0.52, pz);
        niche.rotation.y = ry;
        animGroup.add(niche);
        const crest = makeMesh(`sol_ped_crest_${tag}`, shieldGeo, matBronze);
        crest.position.set(px * 1.01, pedMidBaseY + L.pedMidH * 0.52, pz * 1.01);
        crest.rotation.y = ry;
        animGroup.add(crest);
    }
    nicheGeo.dispose();
    shieldGeo.dispose();

    // ---- 3. Upper Colonnade Loggia & Observation Balcony (scales with tierSegments) ----
    const colBaseY = pedMidBaseY + L.pedMidH - 0.04 * S;
    const colCore = markNamedPart(makeMesh(
        'sol_colonnade_core',
        makeRoundedBox(L.colonnadeW * 0.72, L.colonnadeH, L.colonnadeW * 0.72, 0.10 * S, 1, 2.4),
        matStoneDark
    ));
    colCore.position.set(0, colBaseY + L.colonnadeH * 0.5, 0);
    animGroup.add(colCore);

    const loggiaGlow = makeMesh(
        'sol_colonnade_uplight_band',
        makeRoundedBox(L.colonnadeW * 0.76, L.colonnadeH * 0.42, L.colonnadeW * 0.76, 0.06 * S, 1, 2.4),
        matGlowLamp,
        false
    );
    loggiaGlow.position.set(0, colBaseY + L.colonnadeH * 0.56, 0);
    animGroup.add(loggiaGlow);

    const rCol = 0.21 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [rCol * 1.28, 0], [rCol * 1.28, 0.18 * S],
        [rCol, 0.26 * S], [rCol * 0.90, L.colonnadeH - 0.26 * S],
        [rCol * 1.25, L.colonnadeH - 0.16 * S], [rCol * 1.25, L.colonnadeH], [0, L.colonnadeH]
    ], 10);
    const colSpan = L.colonnadeW * 0.45;
    for (let ci = 0; ci < L.tierSegments; ci++) {
        const t = L.tierSegments === 1 ? 0 : (ci / (L.tierSegments - 1)) * 2 - 1;
        const offset = t * (colSpan * 0.74);
        const placements = [
            [`f_${ci}`, offset, colSpan],
            [`b_${ci}`, offset, -colSpan],
            [`l_${ci}`, colSpan, offset],
            [`r_${ci}`, -colSpan, offset]
        ];
        for (const [k, cx, cz] of placements) {
            const col = makeMesh(`sol_loggia_col_${k}`, colGeo, matStone);
            col.position.set(cx, colBaseY - 0.03 * S, cz);
            animGroup.add(col);
        }
    }
    colGeo.dispose();

    const balconyBaseY = colBaseY + L.colonnadeH - 0.04 * S;
    const balcony = markNamedPart(makeMesh(
        'sol_observation_balcony',
        bakeConvexEdgeHighlight(makeRoundedBox(L.balconyW, L.balconyH, L.balconyW, 0.09 * S, 2, 2.45)),
        matStone
    ));
    balcony.position.set(0, balconyBaseY + L.balconyH * 0.5, 0);
    animGroup.add(balcony);

    const railH = 0.52 * S;
    const railThick = 0.14 * S;
    const railSpan = L.balconyW - 0.36 * S;
    const railXGeo = makeRoundedBox(railSpan, railH, railThick, 0.03 * S, 1, 2.4);
    const railZGeo = makeRoundedBox(railThick, railH, railSpan - 0.28 * S, 0.03 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const rx = makeMesh(`sol_balcony_rail_z_${sgn > 0 ? 'f' : 'b'}`, railXGeo, matStoneDark);
        rx.position.set(0, balconyBaseY + L.balconyH + railH * 0.46, sgn * (L.balconyW * 0.46));
        const rz = makeMesh(`sol_balcony_rail_x_${sgn > 0 ? 'l' : 'r'}`, railZGeo, matStoneDark);
        rz.position.set(sgn * (L.balconyW * 0.46), balconyBaseY + L.balconyH + railH * 0.46, 0);
        animGroup.add(rx, rz);
    }
    railXGeo.dispose();
    railZGeo.dispose();

    const statuePlinthY = balconyBaseY + L.balconyH - 0.03 * S;
    const statuePlinth = markNamedPart(makeMesh(
        'sol_statue_plinth',
        makeRoundedBox(L.statuePlinthW, L.statuePlinthH, L.statuePlinthW, 0.10 * S, 2, 2.45, 0.90),
        matStoneDark
    ));
    statuePlinth.position.set(0, statuePlinthY + L.statuePlinthH * 0.5, 0);
    animGroup.add(statuePlinth);

    const plinthTrim = makeMesh(
        'sol_statue_plinth_trim',
        makeRoundedBox(L.statuePlinthW * 0.94, 0.20 * S, L.statuePlinthW * 0.94, 0.04 * S, 1, 2.4),
        matBronze
    );
    plinthTrim.position.set(0, statuePlinthY + L.statuePlinthH - 0.06 * S, 0);
    animGroup.add(plinthTrim);

    // ---- 4. Lady Liberty Sculpted Monumental Figure ----
    const statueBaseY = statuePlinthY + L.statuePlinthH - 0.05 * S;
    const robeH = L.statueH * 0.82;
    const robeProfile = [
        [0, 0],
        [L.robeBaseR, 0],
        [L.robeBaseR * 0.98, robeH * 0.14],
        [L.robeBaseR * 0.86, robeH * 0.36],
        [L.waistR * 1.06, robeH * 0.56],
        [L.waistR * 0.96, robeH * 0.68],
        [L.shoulderR * 0.96, robeH * 0.84],
        [L.shoulderR * 0.84, robeH * 0.94],
        [0.48 * S, robeH],
        [0, robeH]
    ];
    const robeGeo = bakeConvexEdgeHighlight(makeLatheProfile(robeProfile, 16, [1.0, 1.0, 0.84]));
    const robeMesh = markNamedPart(makeMesh('sol_liberty_robe', robeGeo, matCopper));
    robeMesh.position.set(0, statueBaseY, 0);
    animGroup.add(robeMesh);
    robeGeo.dispose();

    // Flowing vertical & diagonal classical drapery folds (front, sides & back_34 sculptural relief)
    const foldAngles = [0, 0.55, 1.15, 1.85, 2.55, 3.14, 3.75, 4.45, 5.15, 5.75];
    for (let fi = 0; fi < foldAngles.length; fi++) {
        const ang = foldAngles[fi];
        const pts = [];
        for (let step = 0; step <= 5; step++) {
            const u = step / 5;
            const y = statueBaseY + 0.18 * S + u * (robeH * 0.88);
            const rAtU = (L.robeBaseR * (1 - u) + L.shoulderR * 0.86 * u) * (1 - 0.14 * Math.sin(u * Math.PI));
            const swirl = ang + Math.sin(u * Math.PI) * 0.22;
            pts.push([Math.cos(swirl) * rAtU * 0.96, y, Math.sin(swirl) * rAtU * 0.80]);
        }
        const foldGeo = makeTaperedTube(pts, [0.16 * S, 0.13 * S, 0.10 * S], 10, 6);
        animGroup.add(makeMesh(`sol_robe_fold_${fi + 1}`, foldGeo, fi % 2 === 0 ? matCopper : matCopperDeep));
        foldGeo.dispose();
    }

    // Diagonal classical palla sash sweeping from left shoulder (+X) across chest to right hip (-X)
    const sashGeo = wrapRibbonOnSurface(
        (y, t) => (L.waistR * 1.10 + (1 - t) * 0.34 * S) * 0.95,
        statueBaseY + robeH * 0.22,
        statueBaseY + robeH * 0.92,
        { turns: 0.72, samples: 22, thickness: 0.18 * S, width: 0.62 * S, embed: 0.06 * S, startDeg: 25 }
    );
    animGroup.add(markNamedPart(makeMesh('sol_palla_sash', sashGeo, matCopperDeep)));
    sashGeo.dispose();

    // Sculpted back cape drape for rich back_34 silhouette
    const backDrapePts = [
        [0.62 * S, statueBaseY + robeH * 0.90, -0.58 * S],
        [0.42 * S, statueBaseY + robeH * 0.60, -0.96 * S],
        [0.18 * S, statueBaseY + robeH * 0.28, -1.18 * S],
        [-0.08 * S, statueBaseY + 0.24 * S, -1.24 * S]
    ];
    const backDrapeGeo = makeTaperedTube(backDrapePts, [0.34 * S, 0.44 * S, 0.52 * S, 0.46 * S], 12, 8, {
        profile: 'ribbon', aspect: 0.42, normalHint: [0, 0, -1]
    });
    animGroup.add(makeMesh('sol_back_mantle_drape', backDrapeGeo, matCopperDeep));
    backDrapeGeo.dispose();

    // Asymmetric broken shackle & chain at Lady Liberty's feet (+X / +Z plinth accent)
    const shackleGeo = new THREE.TorusGeometry(0.24 * S, 0.08 * S, 7, 12);
    for (let si = 0; si < 3; si++) {
        const link = makeMesh(`sol_broken_chain_${si + 1}`, shackleGeo, matBronze);
        link.position.set((0.88 + si * 0.26) * S, statueBaseY + 0.14 * S, (0.92 - si * 0.14) * S);
        link.rotation.set(Math.PI * 0.45, si * 0.65, si * 0.4);
        animGroup.add(link);
    }
    shackleGeo.dispose();

    // ---- 5. Neck, Neoclassical Head, Hair Bun & Iconic 7-Ray Crown ----
    const shoulderY = statueBaseY + robeH * 0.95;
    const neckGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.36 * S, 0.58 * S], [0.38 * S, 0.88 * S], [0, 0.88 * S]
    ], 12);
    const neck = makeMesh('sol_liberty_neck', neckGeo, matCopper);
    neck.position.set(0, shoulderY - 0.12 * S, 0);
    animGroup.add(neck);
    neckGeo.dispose();

    const headCenterY = shoulderY + 0.62 * S + L.rHead * 0.82;
    const headGeo = makeSmoothBlob(L.rHead, { wSeg: 16, hSeg: 12, amp: 0.02, scaleX: 0.86, scaleY: 1.14, scaleZ: 0.96, seed: 1886 });
    const headMesh = markNamedPart(makeMesh('sol_liberty_head', headGeo, matCopper));
    headMesh.position.set(0, headCenterY, 0.04 * S);
    animGroup.add(headMesh);
    headGeo.dispose();

    const noseGeo = makeRoundedBox(0.14 * S, 0.30 * S, 0.20 * S, 0.04 * S, 1, 2.3);
    const nose = makeMesh('sol_liberty_nose', noseGeo, matCopper);
    nose.position.set(0, headCenterY + 0.02 * S, 0.04 * S + L.rHead * 0.92);
    animGroup.add(nose);
    noseGeo.dispose();

    const hairBunGeo = makeSmoothBlob(L.rHead * 0.56, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.05, scaleY: 0.86, scaleZ: 0.92, seed: 1887 });
    const hairBun = makeMesh('sol_liberty_hair_bun', hairBunGeo, matCopperDeep);
    hairBun.position.set(0, headCenterY - 0.06 * S, -L.rHead * 0.78);
    animGroup.add(hairBun);
    hairBunGeo.dispose();

    // Crown diadem band + illuminated observation windows + 7 radial spikes
    const crownY = headCenterY + L.rHead * 0.52;
    const crownBandGeo = makeLatheProfile([
        [0, 0], [L.rCrown * 0.86, 0], [L.rCrown * 1.02, 0.14 * S],
        [L.rCrown * 1.08, 0.44 * S], [L.rCrown * 0.92, 0.54 * S], [0, 0.54 * S]
    ], 16, [0.94, 1.0, 1.02]);
    const crownBand = markNamedPart(makeMesh('sol_crown_diadem', crownBandGeo, matCopperDeep));
    crownBand.position.set(0, crownY - 0.14 * S, 0.02 * S);
    animGroup.add(crownBand);
    crownBandGeo.dispose();

    const crownWinGeo = makeRoundedBox(0.14 * S, 0.16 * S, 0.12 * S, 0.02 * S, 1, 2.2);
    for (let wi = -2; wi <= 2; wi++) {
        const wAng = wi * 0.34;
        const win = makeMesh(`sol_crown_window_${wi + 3}`, crownWinGeo, matGlowLamp, false);
        win.position.set(
            Math.sin(wAng) * (L.rCrown * 0.96),
            crownY + 0.14 * S,
            0.02 * S + Math.cos(wAng) * (L.rCrown * 1.04)
        );
        win.rotation.y = wAng;
        animGroup.add(win);
    }
    crownWinGeo.dispose();

    const spikeLen = 1.48 * S * spireRatio;
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.11 * S, spikeLen, 4)));
    for (let ri = 0; ri < 7; ri++) {
        const t = ri / 6;
        const tiltZ = (t - 0.5) * 2.45;
        const spike = makeMesh(`sol_crown_ray_${ri + 1}`, spikeGeo, matCopper);
        const baseX = -Math.sin(tiltZ) * (L.rCrown * 0.88);
        const baseY = crownY + 0.24 * S + Math.cos(tiltZ) * (L.rCrown * 0.42);
        spike.position.set(
            baseX - Math.sin(tiltZ) * (spikeLen * 0.45),
            baseY + Math.cos(tiltZ) * (spikeLen * 0.45),
            0.10 * S
        );
        spike.rotation.set(0.18, 0, tiltZ);
        animGroup.add(spike);
    }
    spikeGeo.dispose();

    // ---- 6. Left Arm (+X) Cradling the Inscribed Tablet (Tabula Ansata) ----
    const leftArmPts = [
        [L.shoulderR * 0.88, shoulderY - 0.18 * S, 0.05 * S],
        [L.shoulderR * 1.18, shoulderY - 1.45 * S, 0.26 * S],
        [L.shoulderR * 1.02, shoulderY - 2.35 * S, 0.86 * S],
        [0.72 * S, shoulderY - 2.08 * S, 1.18 * S]
    ];
    const leftArmGeo = makeTaperedTube(leftArmPts, [0.42 * S, 0.36 * S, 0.30 * S, 0.22 * S], 14, 10);
    animGroup.add(markNamedPart(makeMesh('sol_left_arm', leftArmGeo, matCopper)));
    leftArmGeo.dispose();

    const tablet = markNamedPart(makeMesh(
        'sol_liberty_tablet',
        bakeConvexEdgeHighlight(makeRoundedBox(1.28 * S, 2.05 * S, 0.34 * S, 0.07 * S, 2, 2.4)),
        matCopperDeep
    ));
    tablet.position.set(1.06 * S, shoulderY - 1.42 * S, 0.94 * S);
    tablet.rotation.set(-0.14, 0.36, 0.16);
    animGroup.add(tablet);

    const matTabletDecal = makeCanvasDecal('mat_sol_tablet_text', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.copperDeep;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#F7EFE0';
        ctx2d.font = 'bold 44px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('JULY IV', w * 0.5, h * 0.34, w - 56);
        ctx2d.font = 'bold 38px Georgia, serif';
        ctx2d.fillText('MDCCLXXVI', w * 0.5, h * 0.64, w - 56);
    }, { width: 384, height: 512, roughness: 0.52, metalness: 0.24 });
    mountSurfaceDecal('sol_tablet_inscription', tablet, matTabletDecal, [1.04 * S, 1.72 * S], {
        face: '+z', surfaceOffset: 0.016 * S, parent: tablet
    });

    // ---- 7. Right Arm (-X) Raised High Holding the Torch & Flame ----
    const torchHandPos = [-1.42 * S, shoulderY + L.torchArmLen, 0.34 * S];
    const rightArmPts = [
        [-L.shoulderR * 0.86, shoulderY - 0.16 * S, 0.02 * S],
        [-L.shoulderR * 1.24, shoulderY + L.torchArmLen * 0.34, 0.16 * S],
        [-L.shoulderR * 1.22, shoulderY + L.torchArmLen * 0.72, 0.28 * S],
        torchHandPos
    ];
    const rightArmGeo = makeTaperedTube(rightArmPts, [0.46 * S, 0.38 * S, 0.30 * S, 0.24 * S], 14, 10);
    animGroup.add(markNamedPart(makeMesh('sol_right_arm_raised', rightArmGeo, matCopper)));
    rightArmGeo.dispose();

    const sleeveDrapePts = [
        [-L.shoulderR * 1.18, shoulderY + L.torchArmLen * 0.30, 0.14 * S],
        [-L.shoulderR * 1.48, shoulderY - 0.32 * S, 0.12 * S],
        [-L.shoulderR * 1.32, shoulderY - 1.25 * S, 0.08 * S]
    ];
    const sleeveDrapeGeo = makeTaperedTube(sleeveDrapePts, [0.34 * S, 0.42 * S, 0.26 * S], 10, 8);
    animGroup.add(makeMesh('sol_right_sleeve_drape', sleeveDrapeGeo, matCopperDeep));
    sleeveDrapeGeo.dispose();

    const torchHandGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.05, scaleY: 0.95, scaleZ: 1.05, seed: 1888 });
    const torchHand = makeMesh('sol_torch_hand', torchHandGeo, matCopper);
    torchHand.position.set(torchHandPos[0], torchHandPos[1] + 0.04 * S, torchHandPos[2]);
    animGroup.add(torchHand);
    torchHandGeo.dispose();

    const torchBaseY = torchHandPos[1] - 0.35 * S;
    const torchBodyGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.22 * S, 0.65 * S],
        [L.rTorch * 0.85, 1.15 * S], [L.rTorch * 1.55, 1.48 * S],
        [L.rTorch * 1.68, 1.72 * S], [L.rTorch * 1.18, 1.78 * S],
        [L.rTorch * 1.12, 2.02 * S], [0, 2.02 * S]
    ], 14);
    const torchBody = markNamedPart(makeMesh('sol_torch_gallery', torchBodyGeo, matBronze));
    torchBody.position.set(torchHandPos[0], torchBaseY, torchHandPos[2]);
    animGroup.add(torchBody);
    torchBodyGeo.dispose();

    // Torch gallery rail struts
    const railTopY = torchBaseY + 2.04 * S;
    const railRingGeo = new THREE.TorusGeometry(L.rTorch * 1.58, 0.045 * S, 6, 14);
    const railRing = makeMesh('sol_torch_balcony_rail', railRingGeo, matBronze);
    railRing.rotation.x = Math.PI * 0.5;
    railRing.position.set(torchHandPos[0], railTopY, torchHandPos[2]);
    animGroup.add(railRing);
    railRingGeo.dispose();

    for (let ti = 0; ti < L.tierSegments + 2; ti++) {
        const ang = (ti / (L.tierSegments + 2)) * Math.PI * 2;
        const rx = torchHandPos[0] + Math.cos(ang) * (L.rTorch * 1.54);
        const rz = torchHandPos[2] + Math.sin(ang) * (L.rTorch * 1.54);
        makeStrutBetween(
            `sol_torch_post_${ti + 1}`,
            [rx, torchBaseY + 1.66 * S, rz],
            [rx, railTopY, rz],
            0.038 * S, matBronze, { embed: 0.03 * S, parent: animGroup }
        );
    }

    // Faceted golden torch flame beacon
    const flameBaseY = torchBaseY + 1.96 * S;
    const flameH = 2.05 * S * spireRatio;
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rTorch * 0.88, 0.04 * S], [L.rTorch * 1.12, flameH * 0.28],
        [L.rTorch * 0.78, flameH * 0.58], [L.rTorch * 0.34, flameH * 0.84], [0, flameH]
    ], 8)));
    const flameMesh = markNamedPart(makeMesh('sol_torch_flame', flameGeo, matFlame, false));
    flameMesh.position.set(torchHandPos[0], flameBaseY, torchHandPos[2]);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    // ---- 8. Optional Star-Fort Perimeter Floodlights & Promenade Bollards ----
    if (hasFloodlights) {
        const floodPostGeo = makeRoundedBox(0.52 * S, 0.88 * S, 0.52 * S, 0.07 * S, 1, 2.4);
        const floodLensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        const bollardGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.18 * S, 0.72 * S], [0.24 * S, 0.84 * S], [0, 0.92 * S]
        ], 8);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`sol_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, floodPostGeo, matStoneDark);
            placeOnPlinth(post, terrace, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`sol_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, floodLensGeo, matGlowLamp, false);
            lens.position.set(post.position.x, post.position.y + 0.50 * S, post.position.z);
            animGroup.add(lens);
        }
        for (let bi = 0; bi < 4; bi++) {
            const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
            const bol = makeMesh(`sol_fort_bollard_${bi + 1}`, bollardGeo, matBronze);
            bol.position.set(Math.cos(ang) * (L.fortRadiusOuter * 0.84), L.fortH + 0.26 * S, Math.sin(ang) * (L.fortRadiusOuter * 0.84));
            animGroup.add(bol);
        }
        floodPostGeo.dispose();
        floodLensGeo.dispose();
        bollardGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    const torchTipY = flameBaseY + flameH;
    addSocket('front_entry', animGroup, [0, terraceY + L.terraceH, L.pedLowW * 0.5 + 0.65 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });
    addSocket('roof_mount', animGroup, [torchHandPos[0], torchTipY + 0.25 * S, torchHandPos[2]], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider([fortBase, terrace], { name: 'col_sol_star_fort', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pedLow, pedMid, colCore, balcony], { name: 'col_sol_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([robeMesh, headMesh, torchBody, flameMesh], { name: 'col_sol_statue', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}