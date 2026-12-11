// Asset: modular_vine_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m Grid-Locked Overgrown Colonnade Pillar · Helical Vines · Bioluminescent Spores · Optional Bronze Lantern

export const meta = {
    id: 'modular_vine_pillar',
    name: 'Modular Vine Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_colonnade', 'night_beacon'],
    sceneTags: ['dungeon', 'pillar', 'column', 'vine', 'ruin', 'modular', 'fantasy', 'moss'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_ruin', options: ['mossy_ruin', 'elven_marble', 'sandstone_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        vineDensity: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasLanternBracket: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Mossy Ruin Pillar', values: { colorway: 'mossy_ruin', accentColor: '', wallHeight: 3.0, vineDensity: 2, hasLanternBracket: true, nightMode: false } },
        compact_min: { label: 'Low Sparse Pillar', values: { colorway: 'mossy_ruin', accentColor: '', wallHeight: 2.6, vineDensity: 1, hasLanternBracket: false, nightMode: false } },
        grand_max: { label: 'Grand Elven Overgrowth', values: { colorway: 'elven_marble', accentColor: '', wallHeight: 3.4, vineDensity: 3, hasLanternBracket: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Night', values: { colorway: 'mossy_ruin', accentColor: '#00E5FF', wallHeight: 3.0, vineDensity: 3, hasLanternBracket: true, nightMode: true } },
        alt_silhouette: { label: 'Sandstone Oasis Column', values: { colorway: 'sandstone_oasis', accentColor: '#FF9E2C', wallHeight: 3.2, vineDensity: 2, hasLanternBracket: false, nightMode: false } }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'modular_ruin_archway', 'overgrown_stone_floor', 'hanging_vine_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_ruin', 'elven_marble', 'sandstone_oasis'], 'mossy_ruin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const vineDensity = clampInt(options.vineDensity, 1, 3, 2);
    const hasLanternBracket = options.hasLanternBracket !== undefined ? Boolean(options.hasLanternBracket) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, vineDensity, hasLanternBracket, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_ruin: {
            stone: '#6B747E', trim: '#4F5961', vine: '#5B432C', leaf: '#458B47',
            moss: '#569E49', bronze: '#9E7843', glass: '#9CE3F8', glow: '#38E8A5', decalBg: '#465058'
        },
        elven_marble: {
            stone: '#D6D8DC', trim: '#A8B1BC', vine: '#6A4E33', leaf: '#3B9662',
            moss: '#5AB36E', bronze: '#D4A24C', glass: '#AEE8FF', glow: '#00E5FF', decalBg: '#9BA5B0'
        },
        sandstone_oasis: {
            stone: '#C9AD82', trim: '#9B7F58', vine: '#6E4C2B', leaf: '#5C963E',
            moss: '#6CA848', bronze: '#B57B3A', glass: '#FFE3A8', glow: '#FF9E2C', decalBg: '#8A6F4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_ruin;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.22;
    const stepH = 0.08;
    const pedH = 0.44;
    const collarH = 0.14;
    const capitalH = 0.26;
    const abacusH = 0.12;
    const lintelH = 0.20;
    const corniceH = 0.08;
    const shaftBotY = plinthH + stepH + pedH + collarH - 0.03;
    const shaftTopY = wallHeight - corniceH - lintelH - abacusH - capitalH + 0.03;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthH,
        plinthD: 0.56,
        stepH,
        pedW: 0.72,
        pedH,
        collarH,
        shaftBotY,
        shaftTopY,
        shaftH: Math.max(0.9, shaftTopY - shaftBotY),
        rShaftBot: 0.285,
        rShaftTop: 0.245,
        capitalH,
        abacusH,
        lintelH,
        lintelD: 0.54,
        corniceH,
        vineDensity,
        hasLanternBracket: hasLanternBracket ? 1 : 0
    });

    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_pillar_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matVine = makeMat('mat_vine_bark', 'wood_natural', {
        color: pal.vine, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'bark'
    });
    const matLeaf = makeMat('mat_vine_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.46, metalness: 0.02
    });
    const matMoss = makeMat('mat_pillar_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.80, metalness: 0.02
    });
    const matBronze = makeMat('mat_pillar_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_pillar_rune_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.decalBg, primaryColor: pal.bronze, accentColor: glowHex, transparentBg: true
        });
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
    }, {
        size: 256, roughness: 0.76, metalness: 0.12, transparent: true, alphaTest: 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_ruin;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_vine_bark) matByName.mat_vine_bark.color.set(p.vine);
        if (matByName.mat_vine_leaf) matByName.mat_vine_leaf.color.set(p.leaf);
        if (matByName.mat_pillar_moss) matByName.mat_pillar_moss.color.set(p.moss);
        if (matByName.mat_pillar_bronze) matByName.mat_pillar_bronze.color.set(p.bronze);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_spore_glow) {
            matByName.mat_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_spore_glow, g, 0.28);
            setNightEmissive(matByName.mat_spore_glow, g, 1.55);
        }
        if (matByName.mat_pillar_rune_decal) {
            setDayEmissive(matByName.mat_pillar_rune_decal, g, 0.08);
            setNightEmissive(matByName.mat_pillar_rune_decal, g, 0.75);
        }
    });

    const plinthGroup = makeGroup('plinth_assembly');
    const columnGroup = makeGroup('column_assembly');
    const entablatureGroup = makeGroup('entablature_assembly');
    animGroup.add(plinthGroup, columnGroup, entablatureGroup);

    // ---- 1. 2.000m Grid-Locked Colonnade Plinth ----
    const plinthSlab = markNamedPart(makeMesh(
        'plinth_mating_slab',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    plinthSlab.position.set(0, L.plinthH * 0.5, 0);
    plinthGroup.add(plinthSlab);

    const plinthStep = markNamedPart(makeMesh(
        'plinth_step_trim',
        makeRoundedBox(L.wallW - 0.024, L.stepH + 0.015, L.plinthD - 0.09, 0.014, 1, 2.5),
        matStone
    ));
    plinthStep.position.set(0, L.plinthH + L.stepH * 0.5 - 0.008, 0);
    plinthGroup.add(plinthStep);

    // ---- 2. Stepped Central Pedestal & Fluted Shaft ----
    const pedBaseY = L.plinthH + L.stepH - 0.015;
    const pedCube = markNamedPart(makeMesh(
        'pillar_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.022, 2, 2.4)),
        matStone
    ));
    pedCube.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    columnGroup.add(pedCube);

    mountSurfaceDecal('pedestal_rune_front', pedCube, matRuneDecal, [0.34, 0.28], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: columnGroup
    });
    mountSurfaceDecal('pedestal_rune_back', pedCube, matRuneDecal, [0.34, 0.28], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: columnGroup
    });

    const pedCap = markNamedPart(makeMesh(
        'pedestal_cap_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.08, 0.075, L.pedW + 0.08, 0.016, 2, 2.4)),
        matTrim
    ));
    pedCap.position.set(0, pedBaseY + L.pedH - 0.012, 0);
    columnGroup.add(pedCap);

    const radialSeg = lodSeg(16, 10);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.355, 0], [0.365, 0.035], [0.345, 0.065],
        [0.310, 0.095], [0.322, 0.125], [0.295, L.collarH], [0, L.collarH]
    ], radialSeg, null, 35);
    const baseCollar = markNamedPart(makeMesh('pillar_base_collar', collarGeo, matTrim));
    baseCollar.position.set(0, pedBaseY + L.pedH + 0.015, 0);
    columnGroup.add(baseCollar);
    collarGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBot, 0],
        [L.rShaftBot * 1.015, L.shaftH * 0.22],
        [(L.rShaftBot + L.rShaftTop) * 0.505, L.shaftH * 0.55],
        [L.rShaftTop * 1.01, L.shaftH * 0.85],
        [L.rShaftTop, L.shaftH],
        [0, L.shaftH]
    ], radialSeg, null, 40);
    const pillarShaft = markNamedPart(makeMesh('pillar_shaft_core', shaftGeo, matStone));
    pillarShaft.position.set(0, L.shaftBotY, 0);
    columnGroup.add(pillarShaft);
    shaftGeo.dispose();

    const fluteGeo = makeRoundedBox(0.058, L.shaftH - 0.12, 0.044, 0.010, 1, 2.6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rMid = (L.rShaftBot + L.rShaftTop) * 0.5 - 0.008;
        const rib = makeMesh(`pillar_flute_${i + 1}`, fluteGeo, matTrim);
        rib.position.set(Math.sin(ang) * rMid, L.shaftBotY + L.shaftH * 0.5, Math.cos(ang) * rMid);
        rib.rotation.y = ang;
        columnGroup.add(rib);
    }
    fluteGeo.dispose();

    for (const [bi, frac] of [[1, 0.34], [2, 0.68]]) {
        const yBand = L.shaftBotY + L.shaftH * frac;
        const rAt = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * frac;
        const drumGeo = makeLatheProfile([
            [0, -0.032], [rAt + 0.024, -0.032], [rAt + 0.034, -0.012],
            [rAt + 0.034, 0.012], [rAt + 0.024, 0.032], [0, 0.032]
        ], radialSeg, null, 30);
        const drumBand = markNamedPart(makeMesh(`pillar_drum_band_${bi}`, drumGeo, matTrim));
        drumBand.position.set(0, yBand, 0);
        drumBand.rotation.y = (rand() - 0.5) * 0.14;
        columnGroup.add(drumBand);
        drumGeo.dispose();
    }

    // ---- 3. Forged Bronze Hardware Clamps & Rivets ----
    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.042, 0.036, 0.008, 1, 2.5));
    for (const [ci, frac] of [[1, 0.14], [2, 0.84]]) {
        const yClamp = L.shaftBotY + L.shaftH * frac;
        const rAt = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * frac;
        const clampGeo = makeLatheProfile([
            [0, -0.028], [rAt + 0.030, -0.028], [rAt + 0.038, -0.014],
            [rAt + 0.038, 0.014], [rAt + 0.030, 0.028], [0, 0.028]
        ], radialSeg, null, 28);
        const clampMesh = markNamedPart(makeMesh(`bronze_clamp_${ci}`, clampGeo, matBronze));
        clampMesh.position.set(0, yClamp, 0);
        columnGroup.add(clampMesh);
        clampGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI) * 0.5;
            const bolt = makeMesh(`bronze_bolt_${ci}_${k + 1}`, boltGeo, matBronze);
            bolt.position.set(Math.sin(ang) * (rAt + 0.036), yClamp, Math.cos(ang) * (rAt + 0.036));
            bolt.rotation.y = ang;
            columnGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- 4. Flared Capital & 2.000m Overhead Entablature ----
    const capGeo = makeLatheProfile([
        [0, 0], [L.rShaftTop * 0.98, 0], [L.rShaftTop * 1.12, L.capitalH * 0.25],
        [L.rShaftTop * 1.38, L.capitalH * 0.65], [0.42, L.capitalH * 0.90],
        [0.44, L.capitalH], [0, L.capitalH]
    ], radialSeg, null, 34);
    const capitalMesh = markNamedPart(makeMesh('pillar_capital_echinus', bakeConvexEdgeHighlight(capGeo), matTrim));
    capitalMesh.position.set(0, L.shaftTopY - 0.02, 0);
    columnGroup.add(capitalMesh);
    capGeo.dispose();

    const abacusY = L.shaftTopY + L.capitalH - 0.03 + L.abacusH * 0.5;
    const abacus = markNamedPart(makeMesh(
        'pillar_capital_abacus',
        bakeConvexEdgeHighlight(makeRoundedBox(0.88, L.abacusH, 0.78, 0.018, 2, 2.4)),
        matStone
    ));
    abacus.position.set(0, abacusY, 0);
    columnGroup.add(abacus);

    const lintelY = L.wallH - L.corniceH - L.lintelH * 0.5;
    const entablatureBeam = markNamedPart(makeMesh(
        'entablature_beam',
        makeRoundedBox(L.wallW, L.lintelH, L.lintelD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    entablatureBeam.position.set(0, lintelY, 0);
    entablatureGroup.add(entablatureBeam);

    const corniceCap = markNamedPart(makeMesh(
        'entablature_cornice_cap',
        makeRoundedBox(L.wallW, L.corniceH, L.lintelD + 0.08, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    corniceCap.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    entablatureGroup.add(corniceCap);

    const corbelPts = [[-0.24, 0.14], [0.24, 0.14], [0.24, 0.02], [0.06, -0.14], [-0.24, -0.14]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.28, 0.012, { axis: 'z', cornerRadius: 0.014 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = markNamedPart(makeMesh(`entablature_corbel_${tag}`, corbelGeo, matTrim));
        corbel.position.set(sgn * 0.60, lintelY - L.lintelH * 0.5 - 0.06, 0);
        if (sgn < 0) corbel.rotation.y = Math.PI;
        entablatureGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Top-down masonry capstones + moss mound
    const capStoneGeo = makeRoundedBox(0.36, 0.036, 0.34, 0.008, 1, 2.5);
    for (const [si, sx, sz] of [[1, -0.58, 0.04], [2, 0.54, -0.05]]) {
        const capStone = makeMesh(`top_capstone_${si}`, capStoneGeo, matStone);
        capStone.position.set(sx, L.wallH + 0.006, sz);
        capStone.rotation.y = (rand() - 0.5) * 0.16;
        entablatureGroup.add(capStone);
    }
    capStoneGeo.dispose();

    // ---- 5. Helical Climbing Vines, Foliage Blades & Bioluminescent Spores ----
    const leafShape = [
        [0, 0], [0.048, 0.042], [0.054, 0.115], [0, 0.185], [-0.054, 0.115], [-0.048, 0.042]
    ];
    const leafGeo = makeBeveledExtrude(leafShape, 0.014, 0.004, { axis: 'z', cornerRadius: 0.006 });
    const budGeo = makeFaceted(new THREE.OctahedronGeometry(0.028, 0));

    const evalPillarR = (y) => {
        if (y < L.shaftBotY) return 0.38;
        if (y > L.shaftTopY) return 0.34 + ((y - L.shaftTopY) / Math.max(0.1, L.capitalH)) * 0.12;
        const u = (y - L.shaftBotY) / L.shaftH;
        return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * u + 0.028;
    };

    const vineStartY = L.plinthH + 0.04;
    const vineEndY = lintelY - 0.02;
    const vineSamples = 18;
    let leafIdx = 0;
    let budIdx = 0;

    for (let v = 0; v < L.vineDensity; v++) {
        const phase = v * ((Math.PI * 2) / L.vineDensity) + 0.45;
        const turns = v === 0 ? 1.65 : (v === 1 ? -1.35 : 1.15);
        const pts = [];
        const radii = [];
        for (let s = 0; s <= vineSamples; s++) {
            const t = s / vineSamples;
            const y = vineStartY + (vineEndY - vineStartY) * t;
            const ang = phase + turns * Math.PI * 2 * t;
            const baseR = evalPillarR(y);
            const rVine = Math.min(0.82, baseR + 0.012 + Math.sin(t * Math.PI * 4) * 0.008);
            const x = clamp(Math.sin(ang) * rVine, -0.84, 0.84, 0);
            const z = Math.cos(ang) * rVine;
            pts.push([x, y, z]);
            radii.push(0.044 * (1 - t * 0.55) + 0.012);
        }
        const vineGeo = makeTaperedTube(pts, radii, lodSeg(24, 14), lodSeg(7, 5), { profile: 'round' });
        const vineMesh = markNamedPart(makeMesh(`climbing_vine_${v + 1}`, vineGeo, matVine));
        columnGroup.add(vineMesh);
        vineGeo.dispose();

        const leafStep = L.vineDensity === 1 ? 2 : 3;
        for (let s = 2; s < vineSamples; s += leafStep) {
            const pt = pts[s];
            const outAng = Math.atan2(pt[0], pt[2]);
            for (const side of [-1, 1]) {
                leafIdx++;
                const leaf = makeMesh(`vine_leaf_${leafIdx}`, leafGeo, matLeaf);
                leaf.position.set(pt[0], pt[1], pt[2]);
                leaf.rotation.set(
                    0.55 + (rand() - 0.5) * 0.35,
                    outAng + side * (0.65 + rand() * 0.35),
                    side * (0.28 + rand() * 0.25)
                );
                const ls = 0.82 + rand() * 0.38;
                leaf.scale.set(ls, ls, ls);
                columnGroup.add(leaf);
            }
            if (s % 6 === 2) {
                budIdx++;
                const bud = makeMesh(`vine_spore_bud_${budIdx}`, budGeo, matGlow, false);
                bud.position.set(pt[0] + Math.sin(outAng) * 0.036, pt[1] + 0.018, pt[2] + Math.cos(outAng) * 0.036);
                columnGroup.add(bud);
            }
        }
    }

    // Lush moss cushions at plinth/pedestal base and entablature crown
    const mossSpecs = [
        { pos: [-0.42, L.plinthH + L.stepH - 0.01, 0.14], sx: 1.5, sy: 0.55, sz: 1.1, r: 0.11 },
        { pos: [0.38, L.plinthH + L.stepH - 0.01, -0.12], sx: 1.3, sy: 0.50, sz: 1.0, r: 0.10 },
        { pos: [0.12, L.wallH - 0.01, 0.06], sx: 1.8, sy: 0.45, sz: 1.2, r: 0.12 }
    ];
    if (L.vineDensity >= 2) {
        mossSpecs.push({ pos: [-0.26, abacusY + L.abacusH * 0.35, 0.28], sx: 1.2, sy: 0.55, sz: 0.9, r: 0.095 });
    }
    if (L.vineDensity >= 3) {
        mossSpecs.push({ pos: [0.46, L.plinthH + L.stepH - 0.01, 0.15], sx: 1.4, sy: 0.60, sz: 1.1, r: 0.11 });
        mossSpecs.push({ pos: [-0.36, L.wallH - 0.01, -0.08], sx: 1.5, sy: 0.48, sz: 1.0, r: 0.11 });
    }
    for (let mi = 0; mi < mossSpecs.length; mi++) {
        const ms = mossSpecs[mi];
        const mGeo = makeSmoothBlob(ms.r, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: mi + 7 });
        const mossMesh = makeMesh(`moss_cushion_${mi + 1}`, mGeo, matMoss);
        mossMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        columnGroup.add(mossMesh);
        mGeo.dispose();
    }

    // Density 3 bonus: hanging vine tendrils under the overhead entablature
    if (L.vineDensity >= 3) {
        for (const [ti, tx, tz, tLen] of [[1, -0.68, 0.24, 0.56], [2, 0.70, -0.22, 0.48]]) {
            const topY = lintelY - L.lintelH * 0.5 + 0.02;
            const tendrilPts = [
                [tx, topY, tz],
                [tx + (ti === 1 ? -0.04 : 0.04), topY - tLen * 0.42, tz * 1.06],
                [tx + (ti === 1 ? 0.03 : -0.03), topY - tLen, tz * 0.94]
            ];
            const tendrilGeo = makeTaperedTube(tendrilPts, [0.024, 0.018, 0.008], 10, 6);
            const tendril = makeMesh(`hanging_tendril_${ti}`, tendrilGeo, matVine);
            entablatureGroup.add(tendril);
            tendrilGeo.dispose();

            const tipLeaf = makeMesh(`tendril_leaf_${ti}`, leafGeo, matLeaf);
            tipLeaf.position.set(tendrilPts[2][0], tendrilPts[2][1] + 0.02, tendrilPts[2][2]);
            tipLeaf.rotation.set(Math.PI * 0.85, ti * 1.4, 0.2);
            entablatureGroup.add(tipLeaf);
        }
    }
    leafGeo.dispose();
    budGeo.dispose();

    // ---- 6. Optional Forged Bronze Lantern Bracket (Hero Asymmetric Accent) ----
    if (hasLanternBracket) {
        const yMount = L.shaftBotY + L.shaftH * 0.72;
        const rMount = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * 0.72;
        const armPts = [
            [0.08, yMount, rMount - 0.02],
            [0.14, yMount + 0.06, rMount + 0.14],
            [0.16, yMount + 0.02, rMount + 0.28],
            [0.16, yMount - 0.06, rMount + 0.30]
        ];
        const armGeo = makeTaperedTube(armPts, [0.024, 0.020, 0.016, 0.014], 12, 6);
        const lanternArm = markNamedPart(makeMesh('lantern_bronze_arm', armGeo, matBronze));
        columnGroup.add(lanternArm);
        armGeo.dispose();

        const lx = 0.16;
        const ly = yMount - 0.16;
        const lz = rMount + 0.30;

        const capLanternGeo = makeLatheProfile([
            [0, 0], [0.095, 0], [0.072, 0.045], [0.028, 0.095], [0, 0.11]
        ], 8, null, 25);
        const lanternCap = markNamedPart(makeMesh('lantern_bronze_cap', capLanternGeo, matBronze));
        lanternCap.position.set(lx, ly + 0.07, lz);
        columnGroup.add(lanternCap);
        capLanternGeo.dispose();

        const baseLanternGeo = makeLatheProfile([
            [0, -0.055], [0.032, -0.045], [0.082, 0], [0.088, 0.024], [0, 0.024]
        ], 8, null, 25);
        const lanternBase = makeMesh('lantern_bronze_base', baseLanternGeo, matBronze);
        lanternBase.position.set(lx, ly - 0.085, lz);
        columnGroup.add(lanternBase);
        baseLanternGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, -0.07], [0.064, -0.07], [0.074, 0], [0.068, 0.072], [0, 0.072]
        ], 8, null, 25);
        const lanternGlass = markNamedPart(makeMesh('lantern_glass_housing', glassGeo, matGlass, false));
        lanternGlass.position.set(lx, ly, lz);
        columnGroup.add(lanternGlass);
        glassGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', coreGeo, matGlow, false));
        lanternCore.position.set(lx, ly, lz);
        columnGroup.add(lanternCore);
        coreGeo.dispose();

        // Rear forged bronze anchor medallion for back_34 balance
        const rearMedallion = makeMesh('rear_bronze_medallion', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, 0.036, 0.012, 1, 2.5)), matBronze);
        rearMedallion.position.set(0, yMount, -(rMount + 0.015));
        rearMedallion.rotation.z = Math.PI * 0.25;
        columnGroup.add(rearMedallion);
    }

    // ---- 7. Modular 2m Snap Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'modular_wall'] });

    addAutoCollider(plinthGroup, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(columnGroup, { name: 'col_pillar_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(entablatureGroup, { name: 'col_entablature_top', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}