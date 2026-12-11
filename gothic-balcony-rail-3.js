// Asset: gothic_balcony_rail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Gothic Balustrade
// Hero Massing: Stepped Stone Plinth + Chamfered Lancet Piers + Pierced Gothic Arcade + Optional Lanterns/Spires

export const meta = {
    id: 'gothic_balcony_rail',
    name: 'Gothic Balcony Rail',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'balcony_railing', 'tiling_barrier'],
    sceneTags: ['gothic', 'balcony', 'railing', 'balustrade', 'fence', 'modular', 'castle', 'iron'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_slate', options: ['cathedral_slate', 'obsidian_iron', 'sandstone_abbey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.35, step: 0.1 },
        balusterCount: { type: 'number', group: 'proportion', default: 7, min: 5, max: 9, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'lantern_finials', options: ['lantern_finials', 'gothic_spires', 'flat_coping'] },
        hasCorbelBrackets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Lantern Rail',
            values: { colorway: 'cathedral_slate', accentColor: '', railHeight: 1.15, balusterCount: 7, topTrimStyle: 'lantern_finials', hasCorbelBrackets: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Coping Balustrade',
            values: { colorway: 'cathedral_slate', accentColor: '', railHeight: 0.95, balusterCount: 5, topTrimStyle: 'flat_coping', hasCorbelBrackets: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Abbey Spire Rail',
            values: { colorway: 'sandstone_abbey', accentColor: '', railHeight: 1.35, balusterCount: 9, topTrimStyle: 'gothic_spires', hasCorbelBrackets: true, nightMode: false }
        },
        night_or_state: {
            label: 'Midnight Lantern Glow',
            values: { colorway: 'obsidian_iron', accentColor: '#FF9E2C', railHeight: 1.25, balusterCount: 7, topTrimStyle: 'lantern_finials', hasCorbelBrackets: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Obsidian Spire Crest',
            values: { colorway: 'obsidian_iron', accentColor: '#00E5FF', railHeight: 1.15, balusterCount: 5, topTrimStyle: 'gothic_spires', hasCorbelBrackets: false, nightMode: false }
        }
    },
    relatedAssets: ['gothic_balcony_corner_pillar', 'gothic_iron_garden_gate', 'gothic_stone_arch_window', 'gothic_wall_lantern_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_slate', 'obsidian_iron', 'sandstone_abbey'], 'cathedral_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.95, 1.35, 1.15);
    const balusterCount = clampInt(options.balusterCount, 5, 9, 7);
    const topTrimStyle = pick(options.topTrimStyle, ['lantern_finials', 'gothic_spires', 'flat_coping'], 'lantern_finials');
    const hasCorbelBrackets = options.hasCorbelBrackets !== undefined ? Boolean(options.hasCorbelBrackets) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, balusterCount, topTrimStyle, hasCorbelBrackets, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cathedral_slate: { stone: '#6C7482', trim: '#4F5663', iron: '#343A44', brass: '#D4A24C', flame: '#FF9E2C', glass: '#B8DCF2' },
        obsidian_iron: { stone: '#454B56', trim: '#323740', iron: '#272C34', brass: '#C79B52', flame: '#00E5FF', glass: '#9AD4F5' },
        sandstone_abbey: { stone: '#B8A07E', trim: '#8C7658', iron: '#3A3E46', brass: '#D9A74E', flame: '#FF9E2C', glass: '#C7E2F2' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_slate;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const weather = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

    const L = strictLayout({
        tileW: 2.0,
        railH: railHeight,
        plinthH: 0.18,
        plinthD: 0.28,
        ledgeH: 0.046,
        ledgeD: 0.244,
        pierW: 0.20,
        pierD: 0.216,
        pierX: 0.885,
        handrailH: 0.088,
        handrailD: 0.156,
        lowerBarH: 0.044,
        lowerBarD: 0.056,
        upperBarH: 0.048,
        upperBarD: 0.064,
        spanInnerW: 1.57,
        rBaluster: 0.019,
        rMedallion: 0.125,
        rLantern: 0.078,
        rSpire: 0.072,
        corbelW: 0.11,
        corbelH: 0.15,
        corbelD: 0.085
    });

    const ironBotY = L.plinthH + L.ledgeH + 0.042;
    const ironTopY = L.railH - L.handrailH - 0.048;
    const balusterBotY = ironBotY + L.lowerBarH * 0.5 - 0.012;
    const balusterTopY = ironTopY - L.upperBarH * 0.5 + 0.012;
    const balusterLen = balusterTopY - balusterBotY;
    const midY = (ironBotY + ironTopY) * 0.5;
    const pierTopY = L.railH + 0.038;
    const pierH = pierTopY - L.plinthH + 0.014;

    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weather, aoYRange: [0, L.railH + 0.42]
    });
    const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, weathering: weather, aoYRange: [0, L.railH + 0.42]
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: weather
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_gothic_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#2B303A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#E6BE6A';
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * rOuter * 0.34, cy + Math.sin(ang) * rOuter * 0.34, rOuter * 0.28, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.36);
        ctx.lineTo(cx + rOuter * 0.22, cy);
        ctx.lineTo(cx, cy + rOuter * 0.36);
        ctx.lineTo(cx - rOuter * 0.22, cy);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(f);
            setDayEmissive(matByName.mat_lantern_flame, f, 0.30);
            setNightEmissive(matByName.mat_lantern_flame, f, 1.65);
        }
    });

    // 1. Primary: 2.000m grid-locked plinth, drip ledge, and continuous top handrail (flatAxes: ['x'])
    const plinth = markNamedPart(makeMesh(
        'balcony_plinth',
        makeRoundedBox(L.tileW, L.plinthH, L.plinthD, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthLedge = markNamedPart(makeMesh(
        'balcony_plinth_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.ledgeH, L.ledgeD, 0.012, { segments: 2, smoothness: smooth, flatAxes: ['x'] })),
        matTrim
    ));
    plinthLedge.position.set(0, L.plinthH + L.ledgeH * 0.5 - 0.008, 0);
    animGroup.add(plinthLedge);

    const handrail = markNamedPart(makeMesh(
        'top_handrail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.handrailH, L.handrailD, 0.016, { segments: 2, smoothness: smooth, flatAxes: ['x'] })),
        matTrim
    ));
    handrail.position.set(0, L.railH - L.handrailH * 0.5, 0);
    animGroup.add(handrail);

    const ironLowerRail = markNamedPart(makeMesh(
        'iron_lower_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanInnerW + 0.08, L.lowerBarH, L.lowerBarD, 0.008, 1, 2.6)),
        matIron
    ));
    ironLowerRail.position.set(0, ironBotY, 0);
    animGroup.add(ironLowerRail);

    const ironUpperRail = markNamedPart(makeMesh(
        'iron_upper_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanInnerW + 0.08, L.upperBarH, L.upperBarD, 0.009, 1, 2.6)),
        matIron
    ));
    ironUpperRail.position.set(0, ironTopY, 0);
    animGroup.add(ironUpperRail);

    // Subtle ashlar stone relief blocks on both +Z and -Z faces of the plinth (inboard of x = ±0.85)
    const ashlarGeo = makeRoundedBox(0.24, 0.092, 0.022, 0.007, 1, 2.5);
    const ashlarCoords = [[-0.56, 0.085, 1], [0.18, 0.085, 1], [0.58, 0.085, -1], [-0.22, 0.085, -1]];
    for (let i = 0; i < ashlarCoords.length; i++) {
        const [ax, ay, zSgn] = ashlarCoords[i];
        const block = makeMesh(`plinth_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ax, ay + (rand() - 0.5) * 0.008, zSgn * (L.plinthD * 0.5 + 0.005));
        block.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // 2. Primary/Secondary: Gothic chamfered stone newel piers (strictly inside |x| <= 0.985m)
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, pierH, L.pierD, 0.016, 2, smooth));
    const pierPanelH = Math.max(0.32, pierH * 0.56);
    const pierPanelGeo = makeRecessedPanel(L.pierW * 0.64, pierPanelH, 0.036, 0.022, 0.020, 0.006);
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.022, 0.034, L.pierD + 0.022, 0.008, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.011, lodSeg(8, 6), lodSeg(6, 4));
    const collarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.024, 0.056, L.pierD + 0.024, 0.012, 2, smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const pier = markNamedPart(makeMesh(`newel_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, L.plinthH - 0.014 + pierH * 0.5, 0);
        animGroup.add(pier);

        const capCollar = markNamedPart(makeMesh(`newel_collar_${tag}`, collarCapGeo, matTrim));
        capCollar.position.set(px, pierTopY + 0.018, 0);
        animGroup.add(capCollar);

        // Recessed lancet panels on both front (+Z) and back (-Z)
        for (const zSgn of [1, -1]) {
            const faceTag = zSgn > 0 ? 'front' : 'back';
            const panel = makeMesh(`newel_panel_${tag}_${faceTag}`, pierPanelGeo, matTrim);
            panel.position.set(px, L.plinthH + pierH * 0.52, zSgn * (L.pierD * 0.5 + 0.012));
            if (zSgn < 0) panel.rotation.y = Math.PI;
            animGroup.add(panel);
        }

        // Forged iron strap bands with chunky brass rivets
        for (const [bi, by] of [[1, ironBotY], [2, ironTopY]]) {
            const band = makeMesh(`pier_iron_band_${tag}_${bi}`, bandGeo, matIron);
            band.position.set(px, by, 0);
            animGroup.add(band);

            for (const zSgn of [1, -1]) {
                const riv = makeMesh(`pier_rivet_${tag}_${bi}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(px, by, zSgn * (L.pierD * 0.5 + 0.014));
                animGroup.add(riv);
            }
        }
    }
    pierGeo.dispose();
    pierPanelGeo.dispose();
    bandGeo.dispose();
    collarCapGeo.dispose();

    // 3. Secondary: Forged wrought-iron balusters & pierced Gothic pointed-arch arcade
    const balusterPts = [
        [0, 0],
        [L.rBaluster * 1.15, 0],
        [L.rBaluster * 1.25, balusterLen * 0.06],
        [L.rBaluster * 0.78, balusterLen * 0.14],
        [L.rBaluster * 0.68, balusterLen * 0.42],
        [L.rBaluster * 1.38, balusterLen * 0.50],
        [L.rBaluster * 0.68, balusterLen * 0.58],
        [L.rBaluster * 0.78, balusterLen * 0.86],
        [L.rBaluster * 1.25, balusterLen * 0.94],
        [L.rBaluster * 1.15, balusterLen],
        [0, balusterLen]
    ];
    const balusterGeo = makeLatheProfile(balusterPts, lodSeg(10, 8), null, 38);
    const balusterBrassRingGeo = new THREE.TorusGeometry(L.rBaluster * 1.32, 0.007, lodSeg(6, 5), lodSeg(10, 8));

    const spanUseW = L.spanInnerW - 0.10;
    const stepX = spanUseW / (balusterCount - 1);
    const balusterXs = [];
    for (let i = 0; i < balusterCount; i++) {
        const bx = -spanUseW * 0.5 + i * stepX;
        balusterXs.push(bx);
        const bal = makeMesh(`iron_baluster_${i + 1}`, balusterGeo, matIron);
        bal.position.set(bx, balusterBotY, 0);
        animGroup.add(bal);

        const bRing = makeMesh(`baluster_collar_${i + 1}`, balusterBrassRingGeo, matBrass);
        bRing.position.set(bx, midY, 0);
        bRing.rotation.x = Math.PI * 0.5;
        animGroup.add(bRing);
    }
    balusterGeo.dispose();
    balusterBrassRingGeo.dispose();

    // Pointed Gothic lancet arches between adjacent balusters (pierced via holes)
    const archH = Math.min(0.24, balusterLen * 0.36);
    const archHalfW = stepX * 0.5 + 0.008;
    const archOuter = [
        [-archHalfW, 0],
        [-archHalfW, archH],
        [archHalfW, archH],
        [archHalfW, 0],
        [archHalfW - 0.026, 0],
        [archHalfW - 0.032, archH * 0.42],
        [0, archH * 0.86],
        [-(archHalfW - 0.032), archH * 0.42],
        [-(archHalfW - 0.026), 0]
    ];
    const spandrelHoleL = [
        [-archHalfW + 0.026, archH - 0.022],
        [-archHalfW * 0.34, archH - 0.022],
        [-archHalfW + 0.026, archH * 0.60]
    ];
    const spandrelHoleR = [
        [archHalfW * 0.34, archH - 0.022],
        [archHalfW - 0.026, archH - 0.022],
        [archHalfW - 0.026, archH * 0.60]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archOuter, 0.036, 0.005, {
        axis: 'z',
        cornerRadius: 0.004,
        holes: stepX >= 0.22 ? [spandrelHoleL, spandrelHoleR] : []
    }));

    for (let i = 0; i < balusterXs.length - 1; i++) {
        const cx = (balusterXs[i] + balusterXs[i + 1]) * 0.5;
        const arch = makeMesh(`gothic_arch_${i + 1}`, archGeo, matIron);
        arch.position.set(cx, ironTopY - L.upperBarH * 0.45 - archH, 0);
        animGroup.add(arch);
    }
    archGeo.dispose();

    // 4. Focal Accent: Central Gothic Quatrefoil Medallion with Brass Ring + Dual-Face Crest Decal
    const medFramePts = [
        [0, -0.024],
        [L.rMedallion, -0.024],
        [L.rMedallion + 0.012, -0.012],
        [L.rMedallion + 0.012, 0.012],
        [L.rMedallion, 0.024],
        [0, 0.024]
    ];
    const medFrameGeo = makeLatheProfile(medFramePts, lodSeg(16, 12), null, 40);
    const medFrame = markNamedPart(makeMesh('center_medallion', medFrameGeo, matIron));
    medFrame.position.set(0, midY, 0);
    medFrame.rotation.x = Math.PI * 0.5;
    animGroup.add(medFrame);
    medFrameGeo.dispose();

    const medRingGeo = new THREE.TorusGeometry(L.rMedallion + 0.006, 0.013, lodSeg(8, 6), lodSeg(18, 12));
    const medRing = markNamedPart(makeMesh('center_medallion_ring', medRingGeo, matBrass));
    medRing.position.set(0, midY, 0);
    animGroup.add(medRing);
    medRingGeo.dispose();

    const decalD = L.rMedallion * 1.72;
    mountSurfaceDecal('crest_decal_front', medFrame, crestDecalMat, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('crest_decal_back', medFrame, crestDecalMat, [decalD, decalD], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 5. Structure Knob A: topTrimStyle ('lantern_finials' | 'gothic_spires' | 'flat_coping')
    if (topTrimStyle === 'lantern_finials') {
        const lanternBaseY = pierTopY + 0.040;
        const pedGeo = makeLatheProfile([
            [0, 0], [0.064, 0], [0.058, 0.026], [0.034, 0.056], [0.056, 0.082], [0.068, 0.095], [0, 0.095]
        ], lodSeg(8, 6), null, 35);
        const glassH = 0.165;
        const glassGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.88, glassH], [0, glassH]
        ], lodSeg(6, 6), null, 25);
        const roofGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.24, 0], [L.rLantern * 0.92, 0.045], [L.rLantern * 0.34, 0.115], [0.014, 0.165], [0, 0.185]
        ], lodSeg(6, 6), null, 30);
        const mullionGeo = makeRoundedBox(0.014, glassH + 0.02, 0.014, 0.004, 1, 2.4);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.pierX;

            const ped = markNamedPart(makeMesh(`lantern_pedestal_${tag}`, pedGeo, matIron));
            ped.position.set(px, lanternBaseY, 0);
            animGroup.add(ped);

            const glassY = lanternBaseY + 0.088;
            const glass = markNamedPart(makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false));
            glass.position.set(px, glassY, 0);
            animGroup.add(glass);

            const flame = markNamedPart(makeMesh(`lantern_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(px, glassY + glassH * 0.48, 0);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(flame);

            for (let m = 0; m < 4; m++) {
                const ang = (m * Math.PI) * 0.5 + Math.PI * 0.25;
                const mul = makeMesh(`lantern_mullion_${tag}_${m + 1}`, mullionGeo, matIron);
                mul.position.set(px + Math.cos(ang) * L.rLantern * 0.84, glassY + glassH * 0.5, Math.sin(ang) * L.rLantern * 0.84);
                animGroup.add(mul);
            }

            const roof = markNamedPart(makeMesh(`lantern_roof_${tag}`, roofGeo, matIron));
            roof.position.set(px, glassY + glassH - 0.008, 0);
            animGroup.add(roof);

            const finialBall = makeMesh(`lantern_finial_${tag}`, rivetGeo, matBrass);
            finialBall.position.set(px, glassY + glassH + 0.182, 0);
            finialBall.scale.set(1.6, 1.6, 1.6);
            animGroup.add(finialBall);
        }
        pedGeo.dispose();
        glassGeo.dispose();
        roofGeo.dispose();
        mullionGeo.dispose();
        flameGeo.dispose();
    } else if (topTrimStyle === 'gothic_spires') {
        const spireBaseY = pierTopY + 0.040;
        const spireGeo = makeLatheProfile([
            [0, 0],
            [L.rSpire * 1.18, 0],
            [L.rSpire * 1.02, 0.048],
            [L.rSpire * 0.68, 0.095],
            [L.rSpire * 0.78, 0.125],
            [L.rSpire * 0.42, 0.235],
            [L.rSpire * 0.16, 0.325],
            [0, 0.365]
        ], lodSeg(6, 6), null, 28);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.pierX;
            const spire = markNamedPart(makeMesh(`gothic_spire_${tag}`, spireGeo, matTrim));
            spire.position.set(px, spireBaseY, 0);
            animGroup.add(spire);

            const spireTip = makeMesh(`spire_brass_tip_${tag}`, rivetGeo, matBrass);
            spireTip.position.set(px, spireBaseY + 0.365, 0);
            spireTip.scale.set(1.5, 2.2, 1.5);
            animGroup.add(spireTip);
        }
        spireGeo.dispose();

        // Fleur-de-lis spear finials along top handrail crest
        const spearPts = [
            [-0.016, 0], [0.016, 0], [0.032, 0.045], [0.014, 0.068],
            [0, 0.125], [-0.014, 0.068], [-0.032, 0.045]
        ];
        const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spearPts, 0.020, 0.004, { axis: 'z', cornerRadius: 0.003 }));
        for (let i = 0; i < balusterXs.length; i++) {
            const spear = makeMesh(`crest_spear_${i + 1}`, spearGeo, matIron);
            spear.position.set(balusterXs[i], L.railH - 0.010, 0);
            animGroup.add(spear);
        }
        spearGeo.dispose();
    } else {
        // flat_coping
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.016, 0.052, L.pierD - 0.016, 0.012, 2, smooth));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.pierX;
            const cap = markNamedPart(makeMesh(`pier_coping_cap_${tag}`, copingGeo, matStone));
            cap.position.set(px, pierTopY + 0.062, 0);
            animGroup.add(cap);

            const stud = makeMesh(`coping_stud_${tag}`, rivetGeo, matBrass);
            stud.position.set(px, pierTopY + 0.092, 0);
            stud.scale.set(1.5, 1.0, 1.5);
            animGroup.add(stud);
        }
        copingGeo.dispose();
    }
    rivetGeo.dispose();

    // 6. Structure Knob B: hasCorbelBrackets (sculpted stone corbels + flanking iron S-scrollwork)
    if (hasCorbelBrackets) {
        const corbelProfile = [
            [0, 0],
            [L.corbelD, 0],
            [L.corbelD, -L.corbelH * 0.28],
            [L.corbelD * 0.68, -L.corbelH * 0.56],
            [L.corbelD * 0.36, -L.corbelH * 0.84],
            [0, -L.corbelH]
        ];
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelProfile, L.corbelW, 0.008, { axis: 'x', cornerRadius: 0.008 }));
        const corbelXs = [-0.62, 0, 0.62];
        for (let i = 0; i < corbelXs.length; i++) {
            for (const zSgn of [1, -1]) {
                const c = makeMesh(`stone_corbel_${i + 1}_${zSgn > 0 ? 'f' : 'b'}`, corbelGeo, matTrim);
                c.position.set(corbelXs[i], L.plinthH - 0.012, zSgn * (L.plinthD * 0.5 - 0.014));
                if (zSgn < 0) c.rotation.y = Math.PI;
                animGroup.add(c);
            }
        }
        corbelGeo.dispose();

        // Flanking wrought-iron S-volutes bracing the central medallion
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const scrollPts = [
                [sgn * (L.rMedallion + 0.012), midY + 0.04, 0],
                [sgn * (L.rMedallion + 0.085), midY + 0.11, 0],
                [sgn * (L.rMedallion + 0.165), midY + 0.03, 0],
                [sgn * (L.rMedallion + 0.195), midY - 0.08, 0],
                [sgn * (L.rMedallion + 0.125), midY - 0.12, 0]
            ];
            const scrollGeo = makeTaperedTube(scrollPts, [0.015, 0.014, 0.013, 0.011, 0.009], lodSeg(14, 10), lodSeg(6, 5));
            const scroll = makeMesh(`iron_scroll_volute_${tag}`, scrollGeo, matIron);
            animGroup.add(scroll);
            scrollGeo.dispose();
        }
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, midY, L.handrailD * 0.5 + 0.025], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_balcony_rail_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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