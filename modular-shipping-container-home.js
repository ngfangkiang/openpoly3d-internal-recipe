// Asset: modular_shipping_container_home | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Two-tier cantilevered ISO shipping container home with recessed glazing, corrugated ribs, and modular roof kit.
// Rig: static_diorama | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'modular_shipping_container_home',
    name: 'Modular Shipping Container Home',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'house', 'container', 'modular', 'modern', 'eco', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'teal_cedar', options: ['teal_cedar', 'terracotta_slate', 'sage_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.6, max: 5.8, step: 0.3 },
        hasUpperModule: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'solar_deck', options: ['solar_deck', 'green_roof', 'flat_canopy'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Teal Cedar Duplex',
            values: { colorway: 'teal_cedar', accentColor: '', footprintWidth: 5.2, hasUpperModule: true, roofStyle: 'solar_deck', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Eco Studio',
            values: { colorway: 'sage_birch', accentColor: '', footprintWidth: 4.6, hasUpperModule: false, roofStyle: 'green_roof', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Pergola Loft',
            values: { colorway: 'terracotta_slate', accentColor: '', footprintWidth: 5.8, hasUpperModule: true, roofStyle: 'flat_canopy', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Warm Night Retreat',
            values: { colorway: 'teal_cedar', accentColor: '#FF9E2C', footprintWidth: 5.2, hasUpperModule: true, roofStyle: 'green_roof', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Solar Bungalow',
            values: { colorway: 'terracotta_slate', accentColor: '#00E5FF', footprintWidth: 5.5, hasUpperModule: false, roofStyle: 'solar_deck', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['solar_carport_canopy', 'backyard_deck_lounge_set', 'compact_wind_turbine_tower', 'modern_concrete_planter_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['teal_cedar', 'terracotta_slate', 'sage_birch'], 'teal_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.6, 5.8, 5.2);
    const hasUpperModule = options.hasUpperModule !== undefined ? Boolean(options.hasUpperModule) : true;
    const roofStyle = pick(options.roofStyle, ['solar_deck', 'green_roof', 'flat_canopy'], 'solar_deck');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasUpperModule, roofStyle, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        teal_cedar: { lower: '#2B6E7D', upper: '#384654', cedar: '#A66E3E', concrete: '#8A9098', steel: '#2F3640', foliage: '#4E9E47', glow: '#FF9E2C' },
        terracotta_slate: { lower: '#B8543B', upper: '#3D4856', cedar: '#946238', concrete: '#968F85', steel: '#2C3138', foliage: '#5A9B44', glow: '#FFB545' },
        sage_birch: { lower: '#4E7A65', upper: '#E6DFD1', cedar: '#BA8B57', concrete: '#8E938E', steel: '#343B42', foliage: '#438D48', glow: '#FFAA3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.teal_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.24 * S,
        plinthD: 5.1 * S,
        deckW: (footprintWidth + 0.55) * S,
        deckH: 0.14 * S,
        deckD: 1.55 * S,
        lowerW: footprintWidth * S,
        lowerH: 2.42 * S,
        lowerD: 2.52 * S,
        lowerZ: -0.45 * S,
        upperW: (footprintWidth * 0.68) * S,
        upperH: 2.28 * S,
        upperD: 2.44 * S,
        upperOffsetX: -footprintWidth * 0.22 * S,
        upperOffsetZ: 0.16 * S,
        cornerSize: 0.24 * S
    });

    const matConcrete = makeMat('mat_ch_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02 });
    const matCedar = makeMat('mat_ch_cedar', 'wood_natural', { color: pal.cedar, roughness: 0.72, metalness: 0.02 });
    const matLower = makeMat('mat_ch_container_lower', 'primary_surface', { color: pal.lower, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines' });
    const matUpper = makeMat('mat_ch_container_upper', 'secondary_trim', { color: pal.upper, roughness: 0.46, metalness: 0.12, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_ch_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matFoliage = makeMat('mat_ch_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.84, metalness: 0.02 });
    const matSolar = makeMat('mat_ch_solar_frame', 'metal_hardware', { color: '#223044', roughness: 0.22, metalness: 0.48, hdrMetalness: 0.82 });
    const matGlass = makeMat('mat_ch_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_ch_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.38, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.teal_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ch_container_lower) matByName.mat_ch_container_lower.color.set(p.lower);
        if (matByName.mat_ch_container_upper) matByName.mat_ch_container_upper.color.set(p.upper);
        if (matByName.mat_ch_cedar) matByName.mat_ch_cedar.color.set(p.cedar);
        if (matByName.mat_ch_concrete) matByName.mat_ch_concrete.color.set(p.concrete);
        if (matByName.mat_ch_foliage) matByName.mat_ch_foliage.color.set(p.foliage);
        if (matByName.mat_ch_window_glow) {
            matByName.mat_ch_window_glow.color.set(g);
            setDayEmissive(matByName.mat_ch_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_ch_window_glow, g, 1.38);
        }
    });

    const plinth = markNamedPart(makeMesh('container_home_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckZ = L.lowerZ + L.lowerD * 0.5 + L.deckD * 0.44;
    const deckY = L.plinthH + L.deckH * 0.5 - 0.01 * S;
    const deck = markNamedPart(makeMesh('front_cedar_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.45), matCedar));
    deck.position.set(0, deckY, deckZ);
    animGroup.add(deck);

    const step1 = makeMesh('entry_step_1', makeRoundedBox(1.55 * S, 0.10 * S, 0.34 * S, 0.02 * S, 1, 2.5), matConcrete);
    step1.position.set(-0.55 * S, L.plinthH + 0.04 * S, deckZ + L.deckD * 0.5 + 0.16 * S);
    const step2 = makeMesh('entry_step_2', makeRoundedBox(1.42 * S, 0.06 * S, 0.24 * S, 0.015 * S, 1, 2.5), matCedar);
    step2.position.set(-0.55 * S, L.plinthH + 0.10 * S, deckZ + L.deckD * 0.5 + 0.08 * S);
    animGroup.add(step1, step2);

    const lowerBaseY = L.plinthH - 0.02 * S;
    const lowerMidY = lowerBaseY + L.lowerH * 0.5;
    const lowerTopY = lowerBaseY + L.lowerH;

    const lowerBody = markNamedPart(makeMesh('lower_container_body', bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW, L.lowerH, L.lowerD, 0.05 * S, 2, 2.45)), matLower));
    lowerBody.position.set(0, lowerMidY, L.lowerZ);
    animGroup.add(lowerBody);

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerSize, L.cornerSize, L.cornerSize, 0.03 * S, 1, 2.5));
    const addCornerCastings = (prefix, cx, baseY, cz, w, h, d) => {
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    const c = makeMesh(`${prefix}_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`, cornerGeo, matSteel);
                    c.position.set(
                        cx + sx * (w * 0.5 - L.cornerSize * 0.36),
                        baseY + h * 0.5 + sy * (h * 0.5 - L.cornerSize * 0.36),
                        cz + sz * (d * 0.5 - L.cornerSize * 0.36)
                    );
                    animGroup.add(c);
                }
            }
        }
    };
    addCornerCastings('lower', 0, lowerBaseY, L.lowerZ, L.lowerW, L.lowerH, L.lowerD);

    const ribGeoZ = makeRoundedBox(0.075 * S, L.lowerH - 0.44 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    const ribGeoX = makeRoundedBox(0.05 * S, L.lowerH - 0.44 * S, 0.075 * S, 0.015 * S, 1, 2.5);
    const lowerFrontZ = L.lowerZ + L.lowerD * 0.5;
    const lowerBackZ = L.lowerZ - L.lowerD * 0.5;

    for (const rx of [-L.lowerW * 0.43, -L.lowerW * 0.37, L.lowerW * 0.37, L.lowerW * 0.43]) {
        const rf = makeMesh(`lower_rib_f_${Math.round(rx * 100)}`, ribGeoZ, matLower);
        rf.position.set(rx, lowerMidY, lowerFrontZ + 0.018 * S);
        animGroup.add(rf);
    }
    for (let i = -3; i <= 3; i++) {
        const bx = i * (L.lowerW * 0.125);
        if (Math.abs(bx - 0.35 * S) < 0.85 * S) continue;
        const rb = makeMesh(`lower_rib_b_${i + 4}`, ribGeoZ, matLower);
        rb.position.set(bx, lowerMidY, lowerBackZ - 0.018 * S);
        animGroup.add(rb);
    }
    for (const sx of [-1, 1]) {
        for (const dz of [-0.72 * S, -0.24 * S, 0.24 * S, 0.72 * S]) {
            const rs = makeMesh(`lower_rib_s_${sx > 0 ? 'l' : 'r'}_${Math.round(dz * 100)}`, ribGeoX, matLower);
            rs.position.set(sx * (L.lowerW * 0.5 + 0.018 * S), lowerMidY, L.lowerZ + dz);
            animGroup.add(rs);
        }
    }
    ribGeoZ.dispose();
    ribGeoX.dispose();

    const doorBayW = 2.05 * S;
    const doorBayH = 1.98 * S;
    const doorBayX = -0.55 * S;
    const doorBay = markNamedPart(makeMesh('lower_sliding_door_bay', makeRecessedPanel(doorBayW, doorBayH, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S), matSteel));
    doorBay.position.set(doorBayX, lowerBaseY + doorBayH * 0.5 + 0.12 * S, lowerFrontZ + 0.06 * S);
    animGroup.add(doorBay);

    const doorGlow = makeMesh('lower_door_interior_glow', makeRoundedBox(doorBayW - 0.24 * S, doorBayH - 0.24 * S, 0.03 * S, 0.01 * S, 1, 2.5), matGlow, false);
    doorGlow.position.set(doorBayX, doorBay.position.y, lowerFrontZ + 0.045 * S);
    const doorGlass = makeMesh('lower_door_glass', makeRoundedBox(doorBayW - 0.22 * S, doorBayH - 0.22 * S, 0.024 * S, 0.008 * S, 1, 2.5), matGlass, false);
    doorGlass.position.set(doorBayX, doorBay.position.y, lowerFrontZ + 0.095 * S);
    const doorMullion = makeMesh('lower_door_mullion', makeRoundedBox(0.07 * S, doorBayH - 0.18 * S, 0.08 * S, 0.015 * S, 1, 2.5), matSteel);
    doorMullion.position.set(doorBayX, doorBay.position.y, lowerFrontZ + 0.12 * S);
    const doorCanopy = makeMesh('lower_entry_visor', makeRoundedBox(doorBayW + 0.36 * S, 0.10 * S, 0.58 * S, 0.02 * S, 2, 2.45), matCedar);
    doorCanopy.position.set(doorBayX, lowerTopY - 0.16 * S, lowerFrontZ + 0.30 * S);
    animGroup.add(doorGlow, doorGlass, doorMullion, doorCanopy);

    const frontWinX = L.lowerW * 0.24;
    const frontWinY = lowerBaseY + 1.38 * S;
    const frontWin = markNamedPart(makeMesh('lower_front_window', makeRecessedPanel(1.02 * S, 0.96 * S, 0.20 * S, 0.09 * S, 0.12 * S, 0.018 * S), matSteel));
    frontWin.position.set(frontWinX, frontWinY, lowerFrontZ + 0.04 * S);
    const frontWinGlow = makeMesh('lower_front_win_glow', makeRoundedBox(0.80 * S, 0.74 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
    frontWinGlow.position.set(frontWinX, frontWinY, lowerFrontZ + 0.03 * S);
    const frontWinGlass = makeMesh('lower_front_win_glass', makeRoundedBox(0.82 * S, 0.76 * S, 0.02 * S, 0.006 * S, 1, 2.5), matGlass, false);
    frontWinGlass.position.set(frontWinX, frontWinY, lowerFrontZ + 0.075 * S);
    animGroup.add(frontWin, frontWinGlow, frontWinGlass);

    const rearWinX = 0.35 * S;
    const rearWinY = lowerBaseY + 1.44 * S;
    const rearWin = markNamedPart(makeMesh('lower_rear_window', makeRecessedPanel(1.38 * S, 0.86 * S, 0.20 * S, 0.09 * S, 0.12 * S, 0.018 * S, { face: '-z' }), matSteel));
    rearWin.position.set(rearWinX, rearWinY, lowerBackZ - 0.04 * S);
    const rearWinGlow = makeMesh('lower_rear_win_glow', makeRoundedBox(1.16 * S, 0.64 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
    rearWinGlow.position.set(rearWinX, rearWinY, lowerBackZ - 0.03 * S);
    const rearShade = makeMesh('lower_rear_sunshade', makeRoundedBox(1.52 * S, 0.08 * S, 0.42 * S, 0.02 * S, 1, 2.5), matCedar);
    rearShade.position.set(rearWinX, rearWinY + 0.50 * S, lowerBackZ - 0.22 * S);
    animGroup.add(rearWin, rearWinGlow, rearShade);

    const hvacX = -L.lowerW * 0.28;
    const hvacY = lowerBaseY + 0.68 * S;
    const hvacUnit = markNamedPart(makeMesh('rear_hvac_condenser', makeRoundedBox(0.76 * S, 0.54 * S, 0.34 * S, 0.04 * S, 2, 2.45), matConcrete));
    hvacUnit.position.set(hvacX, hvacY, lowerBackZ - 0.22 * S);
    const hvacGrille = makeMesh('rear_hvac_grille', makeRoundedBox(0.42 * S, 0.38 * S, 0.05 * S, 0.02 * S, 1, 2.5), matSteel);
    hvacGrille.position.set(hvacX - 0.10 * S, hvacY, lowerBackZ - 0.39 * S);
    animGroup.add(hvacUnit, hvacGrille);
    for (const dx of [-0.26 * S, 0.26 * S]) {
        makeStrutBetween(`hvac_bracket_${dx > 0 ? 'l' : 'r'}`, [hvacX + dx, hvacY - 0.46 * S, lowerBackZ], [hvacX + dx, hvacY - 0.24 * S, lowerBackZ - 0.34 * S], 0.026 * S, matSteel, { parent: animGroup, embed: 0.025 * S });
    }

    const downspoutX = -L.lowerW * 0.5 - 0.08 * S;
    makeStrutBetween('rain_downspout', [downspoutX, lowerBaseY + 0.06 * S, lowerBackZ + 0.14 * S], [downspoutX, lowerTopY - 0.06 * S, lowerBackZ + 0.14 * S], 0.042 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

    const planterX = -L.lowerW * 0.42;
    const planterZ = deckZ + L.deckD * 0.12;
    const planterBox = markNamedPart(makeMesh('front_planter_box', makeRoundedBox(1.12 * S, 0.46 * S, 0.62 * S, 0.04 * S, 2, 2.45), matConcrete));
    planterBox.position.set(planterX, L.plinthH + L.deckH + 0.21 * S, planterZ);
    animGroup.add(planterBox);

    const shrubGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.88, scaleZ: 1.05 });
    for (const [si, dx, sy] of [[1, -0.28 * S, 0.95], [2, 0.02 * S, 1.15], [3, 0.30 * S, 0.90]]) {
        const bush = makeMesh(`planter_shrub_${si}`, shrubGeo, matFoliage);
        bush.scale.set(sy, sy, sy);
        bush.position.set(planterX + dx, L.plinthH + L.deckH + 0.50 * S, planterZ);
        animGroup.add(bush);
    }
    shrubGeo.dispose();

    const benchX = L.lowerW * 0.28;
    const benchZ = deckZ + 0.08 * S;
    const benchTop = makeMesh('deck_bench_seat', makeRoundedBox(1.18 * S, 0.09 * S, 0.44 * S, 0.02 * S, 1, 2.5), matCedar);
    benchTop.position.set(benchX, L.plinthH + L.deckH + 0.36 * S, benchZ);
    animGroup.add(benchTop);
    for (const sx of [-0.46 * S, 0.46 * S]) {
        const leg = makeMesh(`deck_bench_leg_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.36 * S, 0.38 * S, 0.015 * S, 1, 2.5), matSteel);
        leg.position.set(benchX + sx, L.plinthH + L.deckH + 0.17 * S, benchZ);
        animGroup.add(leg);
    }

    const sconceBody = makeMesh('porch_wall_sconce', makeRoundedBox(0.14 * S, 0.28 * S, 0.14 * S, 0.02 * S, 1, 2.5), matSteel);
    sconceBody.position.set(doorBayX + doorBayW * 0.5 + 0.24 * S, lowerBaseY + 1.66 * S, lowerFrontZ + 0.07 * S);
    const sconceLens = makeMesh('porch_sconce_lens', makeRoundedBox(0.10 * S, 0.16 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    sconceLens.position.set(sconceBody.position.x, sconceBody.position.y, lowerFrontZ + 0.135 * S);
    animGroup.add(sconceBody, sconceLens);

    const matStencil = makeCanvasDecal('mat_container_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(24, 30, 38, 0.88)';
        ctx2d.fillRect(16, 20, w - 32, h - 40);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 28, w - 48, h - 56);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D-40HC', w * 0.5, h * 0.40, w - 72);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('ECO MODULAR HOME', w * 0.5, h * 0.70, w - 72);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.10 });
    mountSurfaceDecal('container_iso_stencil', lowerBody, matStencil, [0.96 * S, 0.36 * S], {
        face: '+z', offsetUV: [L.lowerW * 0.24, 0.78 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    let highestRoofY = lowerTopY;
    let highestRoofX = 0;
    let highestRoofZ = L.lowerZ;
    let highestRoofW = L.lowerW - 0.44 * S;
    let highestRoofD = L.lowerD - 0.36 * S;
    let upperBody = null;

    if (hasUpperModule) {
        const upperBaseY = lowerTopY - 0.02 * S;
        const upperMidY = upperBaseY + L.upperH * 0.5;
        const upperTopY = upperBaseY + L.upperH;
        const ux = L.upperOffsetX;
        const uz = L.lowerZ + L.upperOffsetZ;

        upperBody = markNamedPart(makeMesh('upper_container_body', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.05 * S, 2, 2.45)), matUpper));
        upperBody.position.set(ux, upperMidY, uz);
        animGroup.add(upperBody);

        addCornerCastings('upper', ux, upperBaseY, uz, L.upperW, L.upperH, L.upperD);

        const uRibGeoZ = makeRoundedBox(0.07 * S, L.upperH - 0.42 * S, 0.045 * S, 0.014 * S, 1, 2.5);
        const uRibGeoX = makeRoundedBox(0.045 * S, L.upperH - 0.42 * S, 0.07 * S, 0.014 * S, 1, 2.5);
        const uFrontZ = uz + L.upperD * 0.5;
        const uBackZ = uz - L.upperD * 0.5;
        for (const dx of [-L.upperW * 0.42, L.upperW * 0.42]) {
            const urf = makeMesh(`upper_rib_f_${dx > 0 ? 'l' : 'r'}`, uRibGeoZ, matUpper);
            urf.position.set(ux + dx, upperMidY, uFrontZ + 0.016 * S);
            animGroup.add(urf);
        }
        for (const dx of [-L.upperW * 0.38, -L.upperW * 0.14, L.upperW * 0.14, L.upperW * 0.38]) {
            const urb = makeMesh(`upper_rib_b_${Math.round(dx * 100)}`, uRibGeoZ, matUpper);
            urb.position.set(ux + dx, upperMidY, uBackZ - 0.016 * S);
            animGroup.add(urb);
        }
        for (const sx of [-1, 1]) {
            for (const dz of [-0.66 * S, 0, 0.66 * S]) {
                const urs = makeMesh(`upper_rib_s_${sx > 0 ? 'l' : 'r'}_${Math.round(dz * 100)}`, uRibGeoX, matUpper);
                urs.position.set(ux + sx * (L.upperW * 0.5 + 0.016 * S), upperMidY, uz + dz);
                animGroup.add(urs);
            }
        }
        uRibGeoZ.dispose();
        uRibGeoX.dispose();

        const uWinW = L.upperW * 0.64;
        const uWinH = 1.38 * S;
        const uWin = markNamedPart(makeMesh('upper_panoramic_window', makeRecessedPanel(uWinW, uWinH, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S), matSteel));
        uWin.position.set(ux, upperMidY + 0.04 * S, uFrontZ + 0.05 * S);
        const uWinGlow = makeMesh('upper_win_glow', makeRoundedBox(uWinW - 0.22 * S, uWinH - 0.22 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
        uWinGlow.position.set(ux, upperMidY + 0.04 * S, uFrontZ + 0.04 * S);
        const uWinGlass = makeMesh('upper_win_glass', makeRoundedBox(uWinW - 0.20 * S, uWinH - 0.20 * S, 0.02 * S, 0.006 * S, 1, 2.5), matGlass, false);
        uWinGlass.position.set(ux, upperMidY + 0.04 * S, uFrontZ + 0.088 * S);
        const uWinBar = makeMesh('upper_win_mullion', makeRoundedBox(0.06 * S, uWinH - 0.18 * S, 0.07 * S, 0.014 * S, 1, 2.5), matSteel);
        uWinBar.position.set(ux, upperMidY + 0.04 * S, uFrontZ + 0.11 * S);
        animGroup.add(uWin, uWinGlow, uWinGlass, uWinBar);

        const uRearWin = makeMesh('upper_rear_clerestory', makeRecessedPanel(1.32 * S, 0.56 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.015 * S, { face: '-z' }), matSteel);
        uRearWin.position.set(ux, upperMidY + 0.42 * S, uBackZ - 0.04 * S);
        const uRearGlow = makeMesh('upper_rear_glow', makeRoundedBox(1.14 * S, 0.38 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
        uRearGlow.position.set(ux, upperMidY + 0.42 * S, uBackZ - 0.03 * S);
        animGroup.add(uRearWin, uRearGlow);

        const cantColX = ux - L.upperW * 0.42;
        makeStrutBetween('cantilever_support_post', [cantColX, L.plinthH, uz + L.upperD * 0.36], [cantColX, upperBaseY + 0.04 * S, uz + L.upperD * 0.36], 0.075 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('cantilever_diag_brace', [-L.lowerW * 0.48, lowerBaseY + 1.55 * S, uz + L.upperD * 0.36], [cantColX, upperBaseY + 0.02 * S, uz + L.upperD * 0.36], 0.048 * S, matSteel, { parent: animGroup, embed: 0.03 * S });

        const terraceMinX = ux + L.upperW * 0.5 + 0.06 * S;
        const terraceMaxX = L.lowerW * 0.5 - 0.08 * S;
        const terraceW = Math.max(0.95 * S, terraceMaxX - terraceMinX);
        const terraceCX = (terraceMinX + terraceMaxX) * 0.5;
        const terraceDeck = markNamedPart(makeMesh('rooftop_terrace_deck', makeRoundedBox(terraceW, 0.10 * S, L.lowerD - 0.24 * S, 0.02 * S, 1, 2.5), matCedar));
        terraceDeck.position.set(terraceCX, lowerTopY + 0.04 * S, L.lowerZ);
        animGroup.add(terraceDeck);

        const railH = 0.82 * S;
        const railY0 = lowerTopY + 0.08 * S;
        const rFrontZ = L.lowerZ + L.lowerD * 0.5 - 0.14 * S;
        const rBackZ = L.lowerZ - L.lowerD * 0.5 + 0.14 * S;
        const rRightX = terraceMaxX - 0.04 * S;
        const rLeftX = terraceMinX + 0.04 * S;
        const railPostPts = [
            [rLeftX, rFrontZ], [rRightX, rFrontZ],
            [rLeftX, rBackZ], [rRightX, rBackZ],
            [rRightX, L.lowerZ]
        ];
        for (const [pi, [px, pz]] of railPostPts.entries()) {
            makeStrutBetween(`terrace_rail_post_${pi + 1}`, [px, railY0, pz], [px, railY0 + railH, pz], 0.028 * S, matSteel, { parent: animGroup, embed: 0.025 * S });
        }
        for (const hOff of [railH, railH * 0.5]) {
            makeStrutBetween(`terrace_rail_f_${Math.round(hOff * 100)}`, [rLeftX, railY0 + hOff, rFrontZ], [rRightX, railY0 + hOff, rFrontZ], 0.022 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`terrace_rail_b_${Math.round(hOff * 100)}`, [rLeftX, railY0 + hOff, rBackZ], [rRightX, railY0 + hOff, rBackZ], 0.022 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`terrace_rail_r_${Math.round(hOff * 100)}`, [rRightX, railY0 + hOff, rBackZ], [rRightX, railY0 + hOff, rFrontZ], 0.022 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
        }

        const stairX = L.lowerW * 0.5 + 0.34 * S;
        const stairBotZ = deckZ + 0.25 * S;
        const stairTopZ = L.lowerZ - 0.35 * S;
        const stairBotY = L.plinthH + L.deckH;
        const stairTopY = lowerTopY + 0.06 * S;
        for (const dx of [-0.22 * S, 0.22 * S]) {
            makeStrutBetween(`stair_stringer_${dx > 0 ? 'o' : 'i'}`, [stairX + dx, stairBotY, stairBotZ], [stairX + dx, stairTopY, stairTopZ], 0.042 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        }
        makeStrutBetween('stair_handrail_outer', [stairX + 0.24 * S, stairBotY + 0.82 * S, stairBotZ], [stairX + 0.24 * S, stairTopY + 0.82 * S, stairTopZ], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('stair_rail_post_bot', [stairX + 0.24 * S, stairBotY, stairBotZ], [stairX + 0.24 * S, stairBotY + 0.82 * S, stairBotZ], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('stair_rail_post_top', [stairX + 0.24 * S, stairTopY, stairTopZ], [stairX + 0.24 * S, stairTopY + 0.82 * S, stairTopZ], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

        const treadGeo = makeRoundedBox(0.56 * S, 0.06 * S, 0.24 * S, 0.012 * S, 1, 2.5);
        for (let ti = 1; ti <= 7; ti++) {
            const frac = ti / 8;
            const tread = makeMesh(`stair_tread_${ti}`, treadGeo, matCedar);
            tread.position.set(stairX, stairBotY + (stairTopY - stairBotY) * frac, stairBotZ + (stairTopZ - stairBotZ) * frac);
            animGroup.add(tread);
        }
        treadGeo.dispose();

        highestRoofY = upperTopY;
        highestRoofX = ux;
        highestRoofZ = uz;
        highestRoofW = L.upperW - 0.36 * S;
        highestRoofD = L.upperD - 0.34 * S;
    }

    if (roofStyle === 'solar_deck') {
        const panelCount = 3;
        const panelW = (highestRoofW * 0.86) / panelCount - 0.08 * S;
        const panelD = highestRoofD * 0.62;
        const matSolarGrid = makeCanvasDecal('mat_solar_cells', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#132743';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#5FA8D3';
            ctx2d.lineWidth = 4;
            for (let gx = 1; gx < 4; gx++) {
                ctx2d.beginPath();
                ctx2d.moveTo((w * gx) / 4, 0);
                ctx2d.lineTo((w * gx) / 4, h);
                ctx2d.stroke();
            }
            for (let gy = 1; gy < 6; gy++) {
                ctx2d.beginPath();
                ctx2d.moveTo(0, (h * gy) / 6);
                ctx2d.lineTo(w, (h * gy) / 6);
                ctx2d.stroke();
            }
        }, { width: 256, height: 256, roughness: 0.14, metalness: 0.36, transparent: false });

        for (let pi = 0; pi < panelCount; pi++) {
            const px = highestRoofX + (pi - 1) * (panelW + 0.10 * S);
            const panel = markNamedPart(makeMesh(`solar_panel_${pi + 1}`, makeRoundedBox(panelW, 0.06 * S, panelD, 0.015 * S, 1, 2.5), matSolar));
            panel.position.set(px, highestRoofY + 0.24 * S, highestRoofZ - 0.05 * S);
            panel.rotation.x = 0.24;
            animGroup.add(panel);
            mountSurfaceDecal(`solar_grid_decal_${pi + 1}`, panel, matSolarGrid, [panelW * 0.90, panelD * 0.90], {
                face: '+y', surfaceOffset: 0.008 * S, parent: animGroup
            });
            makeStrutBetween(`solar_rack_f_${pi + 1}`, [px, highestRoofY - 0.02 * S, highestRoofZ + panelD * 0.28], [px, highestRoofY + 0.16 * S, highestRoofZ + panelD * 0.28], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`solar_rack_b_${pi + 1}`, [px, highestRoofY - 0.02 * S, highestRoofZ - panelD * 0.32], [px, highestRoofY + 0.34 * S, highestRoofZ - panelD * 0.32], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        }
    } else if (roofStyle === 'green_roof') {
        const curb = markNamedPart(makeMesh('green_roof_curb', makeRecessedPanel(highestRoofW, 0.22 * S, highestRoofD, 0.12 * S, 0.12 * S, 0.02 * S, { face: '+y' }), matCedar));
        curb.position.set(highestRoofX, highestRoofY + 0.09 * S, highestRoofZ);
        animGroup.add(curb);
        const sedumGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.45, scaleY: 0.55, scaleZ: 1.25 });
        for (const [gi, dx, dz] of [
            [1, -highestRoofW * 0.26, -0.22 * S],
            [2, 0.02 * S, 0.18 * S],
            [3, highestRoofW * 0.26, -0.16 * S],
            [4, -highestRoofW * 0.12, 0.32 * S]
        ]) {
            const clump = makeMesh(`green_roof_clump_${gi}`, sedumGeo, matFoliage);
            clump.position.set(highestRoofX + dx, highestRoofY + 0.22 * S, highestRoofZ + dz);
            animGroup.add(clump);
        }
        sedumGeo.dispose();
        const skylight = makeMesh('roof_skylight_dome', makeRoundedBox(0.76 * S, 0.18 * S, 0.56 * S, 0.03 * S, 1, 2.5), matGlass, false);
        skylight.position.set(highestRoofX + highestRoofW * 0.22, highestRoofY + 0.18 * S, highestRoofZ + 0.36 * S);
        animGroup.add(skylight);
    } else {
        const pergH = 0.78 * S;
        const halfPW = highestRoofW * 0.44;
        const halfPD = highestRoofD * 0.40;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`pergola_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [highestRoofX + sx * halfPW, highestRoofY - 0.02 * S, highestRoofZ + sz * halfPD],
                    [highestRoofX + sx * halfPW, highestRoofY + pergH, highestRoofZ + sz * halfPD],
                    0.042 * S, matSteel, { parent: animGroup, embed: 0.025 * S });
            }
        }
        const beamGeo = makeRoundedBox(highestRoofW * 0.94, 0.08 * S, 0.10 * S, 0.015 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const bm = makeMesh(`pergola_beam_${sz > 0 ? 'f' : 'b'}`, beamGeo, matSteel);
            bm.position.set(highestRoofX, highestRoofY + pergH + 0.02 * S, highestRoofZ + sz * halfPD);
            animGroup.add(bm);
        }
        beamGeo.dispose();
        const slatGeo = makeRoundedBox(0.10 * S, 0.06 * S, highestRoofD * 0.88, 0.014 * S, 1, 2.5);
        for (let si = -3; si <= 3; si++) {
            const slat = makeMesh(`pergola_slat_${si + 4}`, slatGeo, matCedar);
            slat.position.set(highestRoofX + si * (highestRoofW * 0.13), highestRoofY + pergH + 0.08 * S, highestRoofZ);
            animGroup.add(slat);
        }
        slatGeo.dispose();
    }

    cornerGeo.dispose();

    addSocket('front_entry', animGroup, [-0.55 * S, L.plinthH + L.deckH, deckZ + L.deckD * 0.5 + 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [highestRoofX, highestRoofY + 0.42 * S, highestRoofZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [doorBayX + doorBayW * 0.5 + 0.24 * S, lowerBaseY + 1.98 * S, lowerFrontZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, deck, lowerBody], { name: 'col_container_lower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (upperBody) {
        addAutoCollider(upperBody, { name: 'col_container_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}