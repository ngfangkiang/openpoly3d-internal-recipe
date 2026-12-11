// Asset: modular_gothic_crypt_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, bottom-center, static_diorama)
// Features: Pointed gothic lancet alcove, stepped buttresses, wrought-iron grate, twin candle sconces & crest relief.

export const meta = {
    id: 'modular_gothic_crypt_wall',
    name: 'Modular Gothic Crypt Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'alcove_niche'],
    sceneTags: ['dungeon', 'gothic', 'crypt', 'wall', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'catacomb_slate', options: ['catacomb_slate', 'obsidian_basalt', 'weathered_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'gothic_crenel', options: ['gothic_crenel', 'dentil_cornice', 'plain_cap'] },
        hasIronGrate: { type: 'boolean', group: 'structure', default: true },
        hasCandleSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Catacomb Crypt Wall',
            values: { colorway: 'catacomb_slate', accentColor: '', wallHeight: 3.0, topTrimStyle: 'gothic_crenel', hasIronGrate: true, hasCandleSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Crypt Wall',
            values: { colorway: 'catacomb_slate', accentColor: '', wallHeight: 2.6, topTrimStyle: 'plain_cap', hasIronGrate: false, hasCandleSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Abbey Crypt Wall',
            values: { colorway: 'weathered_limestone', accentColor: '', wallHeight: 3.4, topTrimStyle: 'gothic_crenel', hasIronGrate: true, hasCandleSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Candlelit Obsidian Crypt',
            values: { colorway: 'obsidian_basalt', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'dentil_cornice', hasIronGrate: true, hasCandleSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Limestone Alcove',
            values: { colorway: 'weathered_limestone', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'dentil_cornice', hasIronGrate: false, hasCandleSconces: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_gothic_crypt_corner', 'modular_gothic_crypt_arch_gate', 'modular_gothic_crypt_floor', 'gothic_stone_sarcophagus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['catacomb_slate', 'obsidian_basalt', 'weathered_limestone'], 'catacomb_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['gothic_crenel', 'dentil_cornice', 'plain_cap'], 'gothic_crenel');
    const hasIronGrate = options.hasIronGrate !== undefined ? Boolean(options.hasIronGrate) : true;
    const hasCandleSconces = options.hasCandleSconces !== undefined ? Boolean(options.hasCandleSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasIronGrate, hasCandleSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        catacomb_slate: {
            stone: '#666E7C', trim: '#4B5260', darkStone: '#3B414D',
            iron: '#2E343E', brass: '#C99B49', wax: '#F2E8D5', flame: '#FF9E2C', crestBg: '#3D4450'
        },
        obsidian_basalt: {
            stone: '#484D59', trim: '#343844', darkStone: '#262933',
            iron: '#252932', brass: '#D4A24C', wax: '#EFE3CD', flame: '#FF9E2C', crestBg: '#2B303A'
        },
        weathered_limestone: {
            stone: '#9C9686', trim: '#787264', darkStone: '#5B564B',
            iron: '#323740', brass: '#C89B48', wax: '#F7EFE0', flame: '#FF9E2C', crestBg: '#645E52'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.catacomb_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.46,
        corniceH: 0.24,
        crenelH: topTrimStyle === 'gothic_crenel' ? 0.14 : 0.0,
        alcoveW: 0.90,
        alcoveBackThick: 0.12,
        alcoveTopY: wallHeight - 0.62,
        alcoveSpringY: wallHeight - 1.12,
        buttressX: 0.60,
        sconceX: 0.80,
        sconceY: Math.min(1.66, wallHeight * 0.56),
        insetMaxW: 1.992,
        rBar: 0.015,
        rCandle: 0.026,
        rFlame: 0.036,
        rTracery: 0.115
    });

    const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: roleProfile.primaryMicroKind || 'stone',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_crypt_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_crypt_dark_stone', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.91,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_crypt_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_crypt_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matWax = makeMat('mat_crypt_wax', 'secondary_trim', {
        color: pal.wax,
        roughness: 0.44,
        metalness: 0.02
    });
    const matFlame = makeMat('mat_crypt_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.04,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crypt_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: pal.wax,
            transparentBg: false
        });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.wax;
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SANCTUM IV', w * 0.5, h - 26, w - 40);
    }, { width: 256, height: 192, roughness: 0.78, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.catacomb_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
        if (matByName.mat_crypt_trim) matByName.mat_crypt_trim.color.set(p.trim);
        if (matByName.mat_crypt_dark_stone) matByName.mat_crypt_dark_stone.color.set(p.darkStone);
        if (matByName.mat_crypt_iron) matByName.mat_crypt_iron.color.set(p.iron);
        if (matByName.mat_crypt_brass) matByName.mat_crypt_brass.color.set(p.brass);
        if (matByName.mat_crypt_wax) matByName.mat_crypt_wax.color.set(p.wax);
        if (matByName.mat_crypt_flame) {
            matByName.mat_crypt_flame.color.set(f);
            setDayEmissive(matByName.mat_crypt_flame, f, 0.35);
            setNightEmissive(matByName.mat_crypt_flame, f, 1.65);
        }
    });

    const coreTopY = L.wallH - L.corniceH - L.crenelH;
    const sidePierW = (L.wallW - L.alcoveW) * 0.5;
    const alcoveH = L.alcoveTopY - L.dadoH;
    const headerH = coreTopY - L.alcoveTopY;

    // 1. Primary Structural Masonry Core (2.000m flush mating edges on X)
    const pierGeo = makeRoundedBox(sidePierW, coreTopY, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), coreTopY * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const dadoCore = markNamedPart(makeMesh('wall_dado_core', makeRoundedBox(L.alcoveW, L.dadoH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matStone));
    dadoCore.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoCore);

    const headerCore = markNamedPart(makeMesh('wall_header_core', makeRoundedBox(L.alcoveW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matStone));
    headerCore.position.set(0, L.alcoveTopY + headerH * 0.5, 0);
    animGroup.add(headerCore);

    const alcoveBack = markNamedPart(makeMesh('alcove_back_slab', makeRoundedBox(L.alcoveW, alcoveH, L.alcoveBackThick, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matDarkStone));
    alcoveBack.position.set(0, L.dadoH + alcoveH * 0.5, -L.wallD * 0.5 + L.alcoveBackThick * 0.5);
    animGroup.add(alcoveBack);

    const corniceCore = markNamedPart(makeMesh('wall_cornice_core', makeRoundedBox(L.wallW, L.corniceH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    corniceCore.position.set(0, coreTopY + L.corniceH * 0.5, 0);
    animGroup.add(corniceCore);

    // 2. Stepped Dado Plinth, Sill Ledge & Overhanging Cornice Lip (inset to |x| <= 0.996m)
    const dadoPlinth = markNamedPart(makeMesh('wall_dado_plinth', makeRoundedBox(L.insetMaxW, L.dadoH - 0.08, L.wallD + 0.056, 0.012, 1, 2.5), matTrim));
    dadoPlinth.position.set(0, (L.dadoH - 0.08) * 0.5, 0);
    animGroup.add(dadoPlinth);

    const dadoSill = markNamedPart(makeMesh('wall_dado_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.insetMaxW - 0.004, 0.08, L.wallD + 0.096, 0.014, 1, 2.6)), matTrim));
    dadoSill.position.set(0, L.dadoH - 0.04, 0);
    animGroup.add(dadoSill);

    const corniceLip = markNamedPart(makeMesh('wall_cornice_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.insetMaxW, 0.095, L.wallD + 0.10, 0.016, 1, 2.6)), matTrim));
    corniceLip.position.set(0, coreTopY + L.corniceH - 0.0475, 0);
    animGroup.add(corniceLip);

    const copingCap = markNamedPart(makeMesh('wall_coping_cap', makeRoundedBox(L.insetMaxW - 0.008, 0.045, L.wallD + 0.06, 0.012, 1, 2.5), matStone));
    copingCap.position.set(0, coreTopY + L.corniceH + 0.015, 0);
    animGroup.add(copingCap);

    // 3. Top Trim Style Structural Variations (all strictly inset within |x| <= 0.96m)
    if (topTrimStyle === 'gothic_crenel') {
        const merlonPositions = [-0.74, -0.25, 0.25, 0.74];
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, L.crenelH, L.wallD + 0.04, 0.014, 1, 2.5));
        const merlonCapGeo = makeRoundedBox(0.35, 0.036, L.wallD + 0.075, 0.010, 1, 2.5);
        for (let i = 0; i < merlonPositions.length; i++) {
            const mx = merlonPositions[i];
            const merlon = makeMesh(`wall_crenel_${i + 1}`, merlonGeo, matTrim);
            merlon.position.set(mx, coreTopY + L.corniceH + L.crenelH * 0.5, 0);
            const mCap = makeMesh(`wall_crenel_cap_${i + 1}`, merlonCapGeo, matStone);
            mCap.position.set(mx, L.wallH - 0.018, 0);
            animGroup.add(merlon, mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'dentil_cornice') {
        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.085, 0.068, 0.010, 1, 2.5));
        for (let i = -3; i <= 3; i++) {
            const dx = i * 0.27;
            const dFront = makeMesh(`cornice_dentil_f_${i + 4}`, dentilGeo, matStone);
            dFront.position.set(dx, coreTopY + L.corniceH - 0.135, L.wallD * 0.5 + 0.026);
            const dBack = makeMesh(`cornice_dentil_b_${i + 4}`, dentilGeo, matStone);
            dBack.position.set(dx, coreTopY + L.corniceH - 0.135, -(L.wallD * 0.5 + 0.026));
            animGroup.add(dFront, dBack);
        }
        dentilGeo.dispose();
    }

    // 4. Twin Stepped Gothic Buttress Pilasters (flanking the alcove)
    const buttressH = coreTopY - L.dadoH;
    const bBaseGeo = makeRoundedBox(0.20, 0.34, L.wallD + 0.12, 0.014, 1, 2.5, 0.90);
    const bShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155, buttressH - 0.16, L.wallD + 0.085, 0.012, 1, 2.6));
    const bRibGeo = makeRoundedBox(0.055, buttressH - 0.22, 0.045, 0.008, 1, 2.6);
    const bCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.14, L.wallD + 0.13, 0.014, 1, 2.6, 1.12));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.buttressX;
        const bBase = makeMesh(`buttress_base_${tag}`, bBaseGeo, matTrim);
        bBase.position.set(bx, L.dadoH + 0.17, 0);
        const bShaft = markNamedPart(makeMesh(`buttress_shaft_${tag}`, bShaftGeo, matTrim));
        bShaft.position.set(bx, L.dadoH + (buttressH - 0.16) * 0.5, 0);
        const bRibFront = makeMesh(`buttress_rib_f_${tag}`, bRibGeo, matStone);
        bRibFront.position.set(bx, L.dadoH + (buttressH - 0.16) * 0.5, L.wallD * 0.5 + 0.052);
        const bRibBack = makeMesh(`buttress_rib_b_${tag}`, bRibGeo, matStone);
        bRibBack.position.set(bx, L.dadoH + (buttressH - 0.16) * 0.5, -(L.wallD * 0.5 + 0.052));
        const bCap = makeMesh(`buttress_cap_${tag}`, bCapGeo, matStone);
        bCap.position.set(bx, coreTopY - 0.07, 0);
        animGroup.add(bBase, bShaft, bRibFront, bRibBack, bCap);
    }
    bBaseGeo.dispose();
    bShaftGeo.dispose();
    bRibGeo.dispose();
    bCapGeo.dispose();

    // 5. Pointed Gothic Lancet Arch Spandrel, Hood Molding, Keystone & Tracery
    const halfAlcoveW = L.alcoveW * 0.5;
    const archRise = L.alcoveTopY - L.alcoveSpringY;
    const archSteps = 7;
    const evalPointedArchY = (xAbs) => {
        const t = clamp(xAbs / halfAlcoveW, 0, 1, 0);
        return L.alcoveSpringY + archRise * Math.pow(1.0 - t * t, 0.62);
    };

    const spandrelPts = [
        [-halfAlcoveW, L.alcoveTopY],
        [halfAlcoveW, L.alcoveTopY],
        [halfAlcoveW, L.alcoveSpringY]
    ];
    for (let i = 1; i <= archSteps; i++) {
        const xVal = halfAlcoveW * (1 - i / archSteps);
        spandrelPts.push([xVal, evalPointedArchY(xVal)]);
    }
    for (let i = 1; i <= archSteps; i++) {
        const xVal = -halfAlcoveW * (i / archSteps);
        spandrelPts.push([xVal, evalPointedArchY(Math.abs(xVal))]);
    }
    const spandrelDepth = L.wallD - L.alcoveBackThick - 0.02;
    const spandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spandrelPts, spandrelDepth, 0.010, { axis: 'z', cornerRadius: 0.008 }));
    const spandrelMesh = markNamedPart(makeMesh('gothic_arch_spandrel', spandrelGeo, matTrim));
    spandrelMesh.position.set(0, 0, L.wallD * 0.5 - spandrelDepth * 0.5 - 0.006);
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    const hoodPts = [];
    for (let i = 0; i <= archSteps * 2; i++) {
        const u = -1 + (2 * i) / (archSteps * 2);
        const hx = u * (halfAlcoveW + 0.02);
        const hy = evalPointedArchY(Math.min(Math.abs(hx), halfAlcoveW)) + 0.015;
        hoodPts.push([hx, hy, L.wallD * 0.5 + 0.018]);
    }
    const hoodGeo = makeTaperedTube(hoodPts, 0.032, 18, 8, { profile: 'd_trim', normalHint: [0, 0, 1], capEnds: true });
    const hoodMesh = markNamedPart(makeMesh('gothic_arch_hood', hoodGeo, matStone));
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const keystonePts = [
        [0, 0.14],
        [0.09, 0.08],
        [0.065, -0.11],
        [-0.065, -0.11],
        [-0.09, 0.08]
    ];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.095, 0.010, { axis: 'z', cornerRadius: 0.008 }));
    const keystoneMesh = markNamedPart(makeMesh('gothic_arch_keystone', keystoneGeo, matStone));
    keystoneMesh.position.set(0, L.alcoveTopY + 0.03, L.wallD * 0.5 + 0.022);
    animGroup.add(keystoneMesh);
    keystoneGeo.dispose();

    // Recessed Gothic Alcove Back Panel, Shelf Ledge & Tracery Medallion
    const alcoveRecess = markNamedPart(makeMesh('alcove_recess_panel', makeRecessedPanel(L.alcoveW - 0.08, alcoveH - 0.18, 0.055, 0.06, 0.032, 0.008), matTrim));
    alcoveRecess.position.set(0, L.dadoH + (alcoveH - 0.18) * 0.5 + 0.04, -L.wallD * 0.5 + L.alcoveBackThick + 0.022);
    animGroup.add(alcoveRecess);

    const alcoveLedge = markNamedPart(makeMesh('alcove_ledge', makeRoundedBox(L.alcoveW - 0.02, 0.065, 0.19, 0.010, 1, 2.5), matStone));
    alcoveLedge.position.set(0, L.dadoH + 0.0325, 0.04);
    animGroup.add(alcoveLedge);

    const traceryY = L.alcoveSpringY + archRise * 0.44;
    const traceryRingGeo = new THREE.TorusGeometry(L.rTracery, 0.022, 8, 18);
    const traceryRing = markNamedPart(makeMesh('gothic_tracery_ring', traceryRingGeo, matTrim));
    traceryRing.position.set(0, traceryY, 0.035);
    animGroup.add(traceryRing);
    traceryRingGeo.dispose();

    const cuspGeo = new THREE.TorusGeometry(L.rTracery * 0.46, 0.014, 6, 12);
    for (let i = 0; i < 3; i++) {
        const ang = Math.PI * 0.5 + (i * Math.PI * 2) / 3;
        const cusp = makeMesh(`gothic_tracery_cusp_${i + 1}`, cuspGeo, matStone);
        cusp.position.set(Math.cos(ang) * L.rTracery * 0.42, traceryY + Math.sin(ang) * L.rTracery * 0.42, 0.035);
        animGroup.add(cusp);
    }
    cuspGeo.dispose();

    // 6. Optional Wrought-Iron Gothic Crypt Grate
    if (hasIronGrate) {
        const grateZ = 0.095;
        const barXs = [-0.32, -0.16, 0, 0.16, 0.32];
        const finialGeo = makeFaceted(new THREE.OctahedronGeometry(0.028, 0));
        for (let i = 0; i < barXs.length; i++) {
            const bx = barXs[i];
            const topY = evalPointedArchY(Math.abs(bx)) - 0.01;
            const botY = L.dadoH + 0.04;
            const barH = topY - botY;
            const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, barH, 8);
            const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matIron);
            bar.position.set(bx, botY + barH * 0.5, grateZ);
            animGroup.add(bar);
            barGeo.dispose();

            const finial = makeMesh(`grate_finial_${i + 1}`, finialGeo, matBrass);
            finial.scale.set(0.8, 1.45, 0.8);
            finial.position.set(bx, botY + barH * 0.72, grateZ);
            animGroup.add(finial);
        }
        finialGeo.dispose();

        const tieBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW - 0.02, 0.042, 0.036, 0.006, 1, 2.6));
        const tieYs = [L.dadoH + 0.34, L.alcoveSpringY - 0.04];
        for (let i = 0; i < tieYs.length; i++) {
            const tie = markNamedPart(makeMesh(`grate_tie_bar_${i + 1}`, tieBarGeo, matIron));
            tie.position.set(0, tieYs[i], grateZ);
            animGroup.add(tie);
        }
        tieBarGeo.dispose();

        const lockRingGeo = new THREE.TorusGeometry(0.075, 0.015, 8, 16);
        const lockRing = markNamedPart(makeMesh('grate_center_ring', lockRingGeo, matBrass));
        lockRing.position.set(0, (tieYs[0] + tieYs[1]) * 0.5, grateZ + 0.014);
        animGroup.add(lockRing);
        lockRingGeo.dispose();
    }

    // 7. Optional Twin Wrought-Iron Gothic Candle Sconces
    if (hasCandleSconces) {
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.24, 0.028, 0.010, 1, 2.6));
        const cupGeo = makeLatheProfile([
            [0, 0], [0.022, 0], [0.046, 0.028], [0.052, 0.048], [0.044, 0.052], [0.034, 0.036], [0, 0.032]
        ], 12);
        const candleGeo = makeLatheProfile([
            [0, 0], [L.rCandle, 0], [L.rCandle * 0.96, 0.11], [L.rCandle * 0.88, 0.13], [0, 0.125]
        ], 12);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(L.rFlame, 0));
        const rivetGeo = new THREE.SphereGeometry(0.013, 8, 6);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.sconceX;
            const sy = L.sconceY;
            const frontZ = L.wallD * 0.5;

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, backplateGeo, matIron));
            plate.position.set(sx, sy, frontZ + 0.008);
            animGroup.add(plate);

            const armPts = [
                [sx, sy - 0.06, frontZ + 0.015],
                [sx, sy - 0.075, frontZ + 0.095],
                [sx, sy - 0.02, frontZ + 0.135]
            ];
            const armGeo = makeTaperedTube(armPts, [0.014, 0.012, 0.010], 10, 8, { capEnds: true });
            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
            animGroup.add(arm);
            armGeo.dispose();

            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matIron);
            cup.position.set(sx, sy - 0.025, frontZ + 0.135);
            const candle = makeMesh(`sconce_candle_${tag}`, candleGeo, matWax);
            candle.position.set(sx, sy + 0.004, frontZ + 0.135);
            const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
            flame.scale.set(0.72, 1.48, 0.72);
            flame.position.set(sx, sy + 0.168, frontZ + 0.135);
            const rivet = makeMesh(`sconce_rivet_${tag}`, rivetGeo, matBrass);
            rivet.position.set(sx, sy + 0.075, frontZ + 0.024);

            animGroup.add(cup, candle, flame, rivet);
        }
        backplateGeo.dispose();
        cupGeo.dispose();
        candleGeo.dispose();
        flameGeo.dispose();
        rivetGeo.dispose();
    }

    // 8. Back-3/4 Architectural Detail & Anti-Tiling Ashlar Stone Relief (inboard of |x| <= 0.88m)
    const rearPanel = markNamedPart(makeMesh('rear_blind_panel', makeRecessedPanel(L.alcoveW - 0.08, alcoveH - 0.12, 0.048, 0.07, 0.026, 0.008, { face: '-z' }), matTrim));
    rearPanel.position.set(0, L.dadoH + alcoveH * 0.5, -(L.wallD * 0.5 + 0.016));
    animGroup.add(rearPanel);

    const ashlarSpecs = [
        [-0.81, 0.92, L.wallD * 0.5 + 0.006, 0.22, 0.13],
        [0.80, 1.18, L.wallD * 0.5 + 0.006, 0.21, 0.14],
        [-0.79, 2.08, L.wallD * 0.5 + 0.006, 0.23, 0.12],
        [0.81, 2.22, L.wallD * 0.5 + 0.006, 0.20, 0.13],
        [-0.79, 1.32, -(L.wallD * 0.5 + 0.006), 0.22, 0.14],
        [0.80, 1.84, -(L.wallD * 0.5 + 0.006), 0.23, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.024, 0.007, 1, 2.5);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matTrim : matDarkStone);
        aMesh.position.set(ax, Math.min(ay, coreTopY - 0.16), az);
        aMesh.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // 9. Unobstructed Heraldic Crypt Plaque Decal on Front Dado Plinth
    mountSurfaceDecal('dado_heraldry_decal', dadoPlinth, matCrestDecal, [0.34, 0.24], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.005,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 10. Modular 2m Snap Sockets, Alcove Prop Socket & Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.dadoH + 0.065, 0.03], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_crypt_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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