// Asset: dwarven_fortress_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'dwarven_fortress_wall',
    name: 'Dwarven Fortress Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'dwarven_masonry', 'rune_sconce'],
    sceneTags: ['dwarven', 'wall', 'fortress', 'dungeon', 'modular', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_bronze', options: ['granite_bronze', 'obsidian_gold', 'ironforge_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasRuneSconces: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'stepped_frieze', 'beveled_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Fortress Wall', values: { colorway: 'granite_bronze', accentColor: '', wallHeight: 3.0, hasRuneSconces: true, topTrimStyle: 'crenellated', nightMode: false } },
        compact_min: { label: 'Low Ironforge Wall', values: { colorway: 'ironforge_slate', accentColor: '', wallHeight: 2.6, hasRuneSconces: false, topTrimStyle: 'beveled_cap', nightMode: false } },
        grand_max: { label: 'Grand Obsidian Frieze', values: { colorway: 'obsidian_gold', accentColor: '', wallHeight: 3.4, hasRuneSconces: true, topTrimStyle: 'stepped_frieze', nightMode: false } },
        night_or_state: { label: 'Lit Rune Bastion', values: { colorway: 'granite_bronze', accentColor: '#FF9E2C', wallHeight: 3.0, hasRuneSconces: true, topTrimStyle: 'stepped_frieze', nightMode: true } },
        alt_silhouette: { label: 'Rune-Crowned Bastion', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', wallHeight: 3.2, hasRuneSconces: false, topTrimStyle: 'crenellated', nightMode: false } }
    },
    relatedAssets: ['dwarven_arch_gate', 'dwarven_corner_pillar', 'dwarven_forge_brazier', 'dwarven_rune_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_bronze', 'obsidian_gold', 'ironforge_slate'], 'granite_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasRuneSconces = options.hasRuneSconces !== undefined ? Boolean(options.hasRuneSconces) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'stepped_frieze', 'beveled_cap'], 'crenellated');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasRuneSconces, topTrimStyle, nightMode });

    const role = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_bronze: { stone: '#737B86', trim: '#535A64', dark: '#3E444D', bronze: '#C99646', iron: '#383E47', rune: '#FF9E2C' },
        obsidian_gold: { stone: '#464A54', trim: '#323640', dark: '#242730', bronze: '#DDA94B', iron: '#2C313A', rune: '#00E5FF' },
        ironforge_slate: { stone: '#616C75', trim: '#465058', dark: '#343C42', bronze: '#B5844A', iron: '#2F363D', rune: '#FF7B29' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_bronze;
    const runeHex = resolveHex(accentColor, pal.rune);

    const dadoH = 0.56;
    const corniceH = 0.24;
    const shaftH = wallHeight - dadoH - corniceH;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH,
        corniceH,
        shaftH,
        bayW: 1.02,
        bayH: Math.max(1.24, shaftH - 0.34),
        bayCenterY: dadoH + shaftH * 0.5,
        pilasterX: 0.75,
        pilasterW: 0.32,
        sconceY: Math.min(1.92, dadoH + shaftH * 0.62),
        merlonH: 0.22,
        rMedallion: 0.24,
        rRivet: 0.015,
        rEmber: 0.056
    });

    const matStone = makeMat('mat_dw_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: role.weatheringPreset, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_dw_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: role.weatheringPreset, aoYRange: [0, L.wallH]
    });
    const matDark = makeMat('mat_dw_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: role.weatheringPreset, aoYRange: [0, L.wallH]
    });
    const matBronze = makeMat('mat_dw_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_dw_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matRune = makeMat('mat_dw_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.32,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_dw_medallion_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#2B3038';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 + Math.PI / 8;
            const px = cx + Math.cos(ang) * rad * 0.86;
            const py = cy + Math.sin(ang) * rad * 0.86;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.036;
        ctx.lineCap = 'square';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.54);
        ctx.lineTo(cx, cy + rad * 0.54);
        ctx.moveTo(cx - rad * 0.30, cy - rad * 0.22);
        ctx.lineTo(cx, cy - rad * 0.50);
        ctx.lineTo(cx + rad * 0.30, cy - rad * 0.22);
        ctx.moveTo(cx - rad * 0.28, cy + rad * 0.18);
        ctx.lineTo(cx, cy - rad * 0.08);
        ctx.lineTo(cx + rad * 0.28, cy + rad * 0.18);
        ctx.moveTo(cx - rad * 0.22, cy + rad * 0.44);
        ctx.lineTo(cx + rad * 0.22, cy + rad * 0.44);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.42,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_bronze;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_dw_stone) matByName.mat_dw_stone.color.set(p.stone);
        if (matByName.mat_dw_trim) matByName.mat_dw_trim.color.set(p.trim);
        if (matByName.mat_dw_dark) matByName.mat_dw_dark.color.set(p.dark);
        if (matByName.mat_dw_bronze) matByName.mat_dw_bronze.color.set(p.bronze);
        if (matByName.mat_dw_iron) matByName.mat_dw_iron.color.set(p.iron);
        if (matByName.mat_dw_rune) {
            matByName.mat_dw_rune.color.set(r);
            setDayEmissive(matByName.mat_dw_rune, r, 0.32);
            setNightEmissive(matByName.mat_dw_rune, r, 1.55);
        }
        if (matByName.mat_dw_medallion_decal) {
            setDayEmissive(matByName.mat_dw_medallion_decal, r, 0.16);
            setNightEmissive(matByName.mat_dw_medallion_decal, r, 0.85);
        }
    });

    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.056, 0.014, { segments: 1, smoothness: role.smoothness, flatAxes: ['x'] }),
        matDark
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const coreShaft = markNamedPart(makeMesh(
        'wall_core_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.012, { segments: 1, smoothness: role.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    coreShaft.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(coreShaft);

    const corniceBand = markNamedPart(makeMesh(
        'wall_cornice_band',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.068, 0.014, { segments: 1, smoothness: role.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    corniceBand.position.set(0, L.dadoH + L.shaftH + L.corniceH * 0.5, 0);
    animGroup.add(corniceBand);

    const dadoLedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.984, 0.044, 0.046, 0.010, 1, 2.5));
    for (const [zTag, zSgn] of [['front', 1], ['back', -1]]) {
        const ledge = makeMesh(`wall_dado_ledge_${zTag}`, dadoLedgeGeo, matTrim);
        ledge.position.set(0, L.dadoH + 0.022, zSgn * (L.wallD * 0.5 + 0.016));
        animGroup.add(ledge);
    }
    dadoLedgeGeo.dispose();

    const frontNiche = markNamedPart(makeMesh(
        'front_rune_niche',
        makeRecessedPanel(L.bayW, L.bayH, 0.088, 0.072, 0.062, 0.012, { face: '+z' }),
        matTrim
    ));
    frontNiche.position.set(0, L.bayCenterY, L.wallD * 0.5 + 0.028);
    animGroup.add(frontNiche);

    const chevronPts = [[-0.46, -0.07], [0.46, -0.07], [0.34, 0.09], [-0.34, 0.09]];
    const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevronPts, 0.072, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    const chevronLintel = markNamedPart(makeMesh('niche_chevron_lintel', chevronGeo, matDark));
    chevronLintel.position.set(0, L.bayCenterY + L.bayH * 0.5 - 0.02, L.wallD * 0.5 + 0.056);
    animGroup.add(chevronLintel);
    chevronGeo.dispose();

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + Math.PI / 8;
        octPts.push([Math.cos(ang) * L.rMedallion, Math.sin(ang) * L.rMedallion]);
    }
    const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.042, 0.010, { axis: 'z', cornerRadius: 0.008 }));
    const medallion = markNamedPart(makeMesh('niche_bronze_medallion', medallionGeo, matBronze));
    medallion.position.set(0, L.bayCenterY + 0.06, L.wallD * 0.5 + 0.032);
    animGroup.add(medallion);
    medallionGeo.dispose();

    mountSurfaceDecal('niche_rune_decal', medallion, matMedallionDecal, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const tieBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, L.bayH - 0.22, 0.032, 0.008, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bar = makeMesh(`niche_bronze_bar_${tag}`, tieBarGeo, matBronze);
        bar.position.set(sgn * 0.34, L.bayCenterY, L.wallD * 0.5 + 0.022);
        animGroup.add(bar);
    }
    tieBarGeo.dispose();

    const pilasterH = L.shaftH - 0.08;
    const pilBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, 0.16, 0.11, 0.012, 1, 2.5));
    const pilShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, 0.084, 0.014, 1, 2.6));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.05, 0.14, 0.116, 0.012, 1, 2.5));
    const pilBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.03, 0.058, 0.102, 0.008, 1, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.018, 6);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pBase = makeMesh(`pilaster_base_${tag}`, pilBaseGeo, matDark);
        pBase.position.set(px, L.dadoH + 0.08, L.wallD * 0.5 + 0.042);
        animGroup.add(pBase);

        const pShaft = markNamedPart(makeMesh(`pilaster_shaft_${tag}`, pilShaftGeo, matTrim));
        pShaft.position.set(px, L.dadoH + 0.04 + pilasterH * 0.5, L.wallD * 0.5 + 0.036);
        animGroup.add(pShaft);

        const pCap = makeMesh(`pilaster_cap_${tag}`, pilCapGeo, matDark);
        pCap.position.set(px, L.dadoH + L.shaftH - 0.07, L.wallD * 0.5 + 0.046);
        animGroup.add(pCap);

        const pBand = makeMesh(`pilaster_bronze_band_${tag}`, pilBandGeo, matBronze);
        pBand.position.set(px, L.dadoH + L.shaftH * 0.34, L.wallD * 0.5 + 0.042);
        animGroup.add(pBand);

        for (const rSgn of [-1, 1]) {
            const rTag = rSgn > 0 ? 'a' : 'b';
            const riv = makeMesh(`pilaster_rivet_${tag}_${rTag}`, rivetGeo, matIron);
            riv.position.set(px + rSgn * 0.095, L.dadoH + L.shaftH * 0.34, L.wallD * 0.5 + 0.096);
            animGroup.add(riv);
        }
    }
    pilBaseGeo.dispose();
    pilShaftGeo.dispose();
    pilCapGeo.dispose();
    pilBandGeo.dispose();

    const rearBay = markNamedPart(makeMesh(
        'rear_alcove_panel',
        makeRecessedPanel(0.96, L.bayH * 0.86, 0.084, 0.068, 0.056, 0.012, { face: '-z' }),
        matTrim
    ));
    rearBay.position.set(0, L.bayCenterY, -(L.wallD * 0.5 + 0.026));
    animGroup.add(rearBay);

    const rearButtressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.shaftH - 0.06, 0.088, 0.012, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = makeMesh(`rear_buttress_${tag}`, rearButtressGeo, matDark);
        rib.position.set(sgn * 0.72, L.dadoH + L.shaftH * 0.5, -(L.wallD * 0.5 + 0.036));
        animGroup.add(rib);
    }
    rearButtressGeo.dispose();

    const rearTieBar = makeMesh('rear_iron_tie_bar', bakeConvexEdgeHighlight(makeRoundedBox(1.66, 0.078, 0.034, 0.008, 1, 2.6)), matIron);
    rearTieBar.position.set(0, L.dadoH + L.shaftH * 0.74, -(L.wallD * 0.5 + 0.072));
    animGroup.add(rearTieBar);

    for (const [idx, rx] of [-0.66, -0.22, 0.22, 0.66].entries()) {
        const rRiv = makeMesh(`rear_bar_rivet_${idx + 1}`, rivetGeo, matBronze);
        rRiv.position.set(rx, L.dadoH + L.shaftH * 0.74, -(L.wallD * 0.5 + 0.092));
        animGroup.add(rRiv);
    }
    rivetGeo.dispose();

    const ashlarSpecs = [
        [-0.36, L.dadoH * 0.52, L.wallD * 0.5 + 0.034, 0.32, 0.16],
        [0.42, L.dadoH * 0.44, L.wallD * 0.5 + 0.034, 0.28, 0.14],
        [-0.08, L.dadoH + L.shaftH - 0.12, L.wallD * 0.5 + 0.008, 0.26, 0.12],
        [-0.44, L.dadoH * 0.48, -(L.wallD * 0.5 + 0.034), 0.30, 0.15],
        [0.36, L.dadoH + L.shaftH * 0.22, -(L.wallD * 0.5 + 0.008), 0.24, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.022, 0.007, 1, 2.5);
        const aMesh = makeMesh(`wall_ashlar_block_${i + 1}`, aGeo, i % 2 === 0 ? matTrim : matStone);
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    const topWalkPlinth = makeMesh('wall_top_cap_plinth', makeRoundedBox(1.984, 0.036, L.wallD + 0.02, 0.008, 1, 2.5), matDark);
    topWalkPlinth.position.set(0, L.wallH + 0.018, 0);
    animGroup.add(topWalkPlinth);

    if (topTrimStyle === 'crenellated') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, L.merlonH, 0.16, 0.014, 1, 2.6));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.042, 0.18, 0.010, 1, 2.6));
        for (const [mi, mx] of [-0.70, 0.0, 0.70].entries()) {
            const mBlock = markNamedPart(makeMesh(`top_merlon_${mi + 1}`, merlonGeo, matStone));
            mBlock.position.set(mx, L.wallH + 0.036 + L.merlonH * 0.5, L.wallD * 0.5 - 0.06);
            const mCap = makeMesh(`top_merlon_cap_${mi + 1}`, merlonCapGeo, matBronze);
            mCap.position.set(mx, L.wallH + 0.036 + L.merlonH + 0.021, L.wallD * 0.5 - 0.06);
            animGroup.add(mBlock, mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();

        const rearCopingGeo = makeRoundedBox(0.76, 0.11, 0.12, 0.012, 1, 2.5);
        for (const [ci, cx] of [-0.52, 0.52].entries()) {
            const rCop = makeMesh(`top_rear_coping_${ci + 1}`, rearCopingGeo, matTrim);
            rCop.position.set(cx, L.wallH + 0.036 + 0.055, -(L.wallD * 0.5 - 0.06));
            animGroup.add(rCop);
        }
        rearCopingGeo.dispose();
    } else if (topTrimStyle === 'stepped_frieze') {
        const friezePlinth = markNamedPart(makeMesh('top_frieze_plinth', makeRoundedBox(1.96, 0.12, L.wallD - 0.02, 0.012, 1, 2.5), matTrim));
        friezePlinth.position.set(0, L.wallH + 0.036 + 0.06, 0);
        animGroup.add(friezePlinth);

        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.09, L.wallD + 0.04, 0.010, 1, 2.6));
        for (const [di, dx] of [-0.76, -0.38, 0.0, 0.38, 0.76].entries()) {
            const dentil = makeMesh(`top_frieze_dentil_${di + 1}`, dentilGeo, matDark);
            dentil.position.set(dx, L.wallH + 0.036 + 0.145, 0);
            animGroup.add(dentil);
        }
        dentilGeo.dispose();

        const crownRail = makeMesh('top_crown_bronze_rail', bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.046, 0.14, 0.010, 1, 2.6)), matBronze);
        crownRail.position.set(0, L.wallH + 0.036 + 0.21, 0);
        animGroup.add(crownRail);
    } else {
        const capRidge = markNamedPart(makeMesh('top_beveled_ridge', bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.095, L.wallD - 0.06, 0.020, 2, 2.4)), matTrim));
        capRidge.position.set(0, L.wallH + 0.036 + 0.0475, 0);
        animGroup.add(capRidge);

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.115, L.wallD - 0.02, 0.010, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cMesh = makeMesh(`top_cap_clamp_${tag}`, clampGeo, matBronze);
            cMesh.position.set(sgn * 0.58, L.wallH + 0.036 + 0.052, 0);
            animGroup.add(cMesh);
        }
        clampGeo.dispose();
    }

    if (hasRuneSconces) {
        const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.18, 0.14, 0.010, 1, 2.6));
        const bowlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.09, 0.06], [0.09, 0.06], [0.055, -0.06], [-0.055, -0.06]], 0.14, 0.010, { axis: 'z', cornerRadius: 0.010 }));
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEmber, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.pilasterX;

            const arm = markNamedPart(makeMesh(`sconce_arm_${tag}`, armGeo, matIron));
            arm.position.set(sx, L.sconceY, L.wallD * 0.5 + 0.11);
            animGroup.add(arm);

            const bowl = makeMesh(`sconce_brazier_${tag}`, bowlGeo, matBronze);
            bowl.position.set(sx, L.sconceY + 0.09, L.wallD * 0.5 + 0.17);
            animGroup.add(bowl);

            const ember = markNamedPart(makeMesh(`sconce_rune_ember_${tag}`, emberGeo, matRune, false));
            ember.position.set(sx, L.sconceY + 0.17, L.wallD * 0.5 + 0.17);
            ember.rotation.y = Math.PI * 0.25;
            animGroup.add(ember);
        }
        armGeo.dispose();
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.bayCenterY + 0.06, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'shield', 'weapon_melee'] });
    addAutoCollider(animGroup, { name: 'col_dwarven_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}