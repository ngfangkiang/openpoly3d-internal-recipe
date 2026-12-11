// Asset: stained_glass_lancet_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m modular Gothic stained glass lancet window wall with pointed arch spandrel, 3D tracery, and backlit glass.

export const meta = {
    id: 'stained_glass_lancet_window',
    name: 'Stained Glass Lancet Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'stained_glass_glow', 'tiling_wall'],
    sceneTags: ['gothic', 'cathedral', 'window', 'stained_glass', 'lancet', 'modular', 'wall', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'obsidian_abbey', 'sandstone_cloister'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        windowWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.76, max: 1.12, step: 0.08 },
        traceryStyle: { type: 'select', group: 'structure', default: 'trefoil_rose', options: ['trefoil_rose', 'twin_lancet', 'iron_grille'] },
        hasCandleLedge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Rose Lancet',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 3.2, windowWidth: 0.96, traceryStyle: 'trefoil_rose', hasCandleLedge: true, nightMode: false }
        },
        compact_min: {
            label: 'Narrow Grilled Lancet',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 2.8, windowWidth: 0.76, traceryStyle: 'iron_grille', hasCandleLedge: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Cloister Twin-Lancet',
            values: { colorway: 'sandstone_cloister', accentColor: '', wallHeight: 3.6, windowWidth: 1.12, traceryStyle: 'twin_lancet', hasCandleLedge: true, nightMode: false }
        },
        night_or_state: {
            label: 'Backlit Abbey Night',
            values: { colorway: 'obsidian_abbey', accentColor: '#FFB347', wallHeight: 3.4, windowWidth: 0.96, traceryStyle: 'trefoil_rose', hasCandleLedge: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cloister Twin Mullion',
            values: { colorway: 'sandstone_cloister', accentColor: '#3B9EFF', wallHeight: 3.0, windowWidth: 1.04, traceryStyle: 'twin_lancet', hasCandleLedge: false, nightMode: false }
        }
    },
    relatedAssets: [
        'gothic_buttress_wall_corner',
        'cathedral_pointed_arch_doorway',
        'stone_clerestory_rose_wall',
        'wrought_iron_cathedral_candelabra'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_abbey', 'sandstone_cloister'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const windowWidth = clamp(options.windowWidth, 0.76, 1.12, 0.96);
    const traceryStyle = pick(options.traceryStyle, ['trefoil_rose', 'twin_lancet', 'iron_grille'], 'trefoil_rose');
    const hasCandleLedge = options.hasCandleLedge !== undefined ? Boolean(options.hasCandleLedge) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, windowWidth, traceryStyle, hasCandleLedge, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_limestone: {
            stone: '#9BA0A8', trim: '#787E87', iron: '#2F353E', brass: '#D4A24C',
            glassMain: '#2E6FD8', glassRuby: '#C9384D', glassAmber: '#E8A838', glassEmerald: '#2F9B6E',
            wax: '#F2E7D2', flame: '#FF9E2C'
        },
        obsidian_abbey: {
            stone: '#58606E', trim: '#3D4450', iron: '#232830', brass: '#C99642',
            glassMain: '#4756D6', glassRuby: '#D63868', glassAmber: '#FFAA3B', glassEmerald: '#2E8FA6',
            wax: '#E8DCC6', flame: '#FFB347'
        },
        sandstone_cloister: {
            stone: '#C6AD86', trim: '#9A805A', iron: '#3A3530', brass: '#D9A74A',
            glassMain: '#2C82C9', glassRuby: '#C9443B', glassAmber: '#F0B642', glassEmerald: '#3B9C5E',
            wax: '#F5EBD8', flame: '#FF9A2E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const amberHex = resolveHex(accentColor, pal.glassAmber);
    const flameHex = resolveHex(accentColor, pal.flame);

    const hwInit = windowWidth * 0.5;
    const corniceHInit = 0.20;
    const copingHInit = 0.06;
    const spandrelTopYInit = wallHeight - corniceHInit - copingHInit;
    const archRiseInit = hwInit * 1.24;
    const archApexYInit = spandrelTopYInit - 0.14;
    const springYInit = archApexYInit - archRiseInit;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        sillY: 0.78,
        sillH: 0.09,
        winW: windowWidth,
        winHalfW: hwInit,
        pierW: (2.0 - windowWidth) * 0.5,
        corniceH: corniceHInit,
        copingH: copingHInit,
        spandrelTopY: spandrelTopYInit,
        archRise: archRiseInit,
        archApexY: archApexYInit,
        springY: springYInit,
        spandrelH: spandrelTopYInit - springYInit,
        glassThick: 0.026
    });

    const matStone = makeMat('mat_lancet_stone', 'stone_mineral', {
        color: pal.stone, roughness: roleProfile.roughnessLadder.primary || 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_lancet_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_lancet_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_lancet_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlassBlue = makeMat('mat_glass_sapphire', 'glass_clear', {
        color: pal.glassMain, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.86,
        depthWrite: false, emissive: pal.glassMain, emissiveIntensity: nightMode ? 0.82 : 0.10,
        dayEmissive: pal.glassMain, dayEmissiveIntensity: 0.10, nightEmissive: pal.glassMain, nightEmissiveIntensity: 0.82
    });
    const matGlassRuby = makeMat('mat_glass_ruby', 'glass_clear', {
        color: pal.glassRuby, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.88,
        depthWrite: false, emissive: pal.glassRuby, emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: pal.glassRuby, dayEmissiveIntensity: 0.12, nightEmissive: pal.glassRuby, nightEmissiveIntensity: 0.95
    });
    const matGlassAmber = makeMat('mat_glass_amber', 'glass_clear', {
        color: amberHex, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.88,
        depthWrite: false, emissive: amberHex, emissiveIntensity: nightMode ? 1.05 : 0.14,
        dayEmissive: amberHex, dayEmissiveIntensity: 0.14, nightEmissive: amberHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    const matGlassEmerald = makeMat('mat_glass_emerald', 'glass_clear', {
        color: pal.glassEmerald, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.86,
        depthWrite: false, emissive: pal.glassEmerald, emissiveIntensity: nightMode ? 0.78 : 0.10,
        dayEmissive: pal.glassEmerald, dayEmissiveIntensity: 0.10, nightEmissive: pal.glassEmerald, nightEmissiveIntensity: 0.78
    });
    const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.46, metalness: 0.02
    });
    const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35, nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGlassArt = makeCanvasDecal('mat_stained_glass_mosaic', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0.0, pal.glassMain);
        grad.addColorStop(0.48, pal.glassRuby);
        grad.addColorStop(1.0, pal.glassMain);
        ctx.fillStyle = grad;
        ctx.fillRect(10, 10, w - 20, h - 20);

        const cols = 6;
        const rows = 10;
        const cw = (w - 36) / cols;
        const ch = (h - 36) / rows;
        const jewelColors = [pal.glassMain, pal.glassRuby, amberHex, pal.glassEmerald];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cx = 18 + (c + 0.5) * cw;
                const cy = 18 + (r + 0.5) * ch;
                ctx.fillStyle = jewelColors[(r + c) % jewelColors.length];
                ctx.beginPath();
                ctx.moveTo(cx, cy - ch * 0.48);
                ctx.lineTo(cx + cw * 0.48, cy);
                ctx.lineTo(cx, cy + ch * 0.48);
                ctx.lineTo(cx - cw * 0.48, cy);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = '#1C2028';
                ctx.lineWidth = 4;
                ctx.stroke();
            }
        }

        const midX = w * 0.5;
        const midY = h * 0.46;
        const rMed = Math.min(w, h) * 0.25;
        ctx.fillStyle = amberHex;
        ctx.beginPath();
        ctx.arc(midX, midY, rMed, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 7;
        ctx.strokeStyle = '#1C2028';
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const px = midX + Math.cos(ang) * rMed * 0.58;
            const py = midY + Math.sin(ang) * rMed * 0.58;
            ctx.fillStyle = i % 2 === 0 ? pal.glassRuby : pal.glassMain;
            ctx.beginPath();
            ctx.arc(px, py, rMed * 0.24, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = 4;
            ctx.stroke();
        }

        ctx.fillStyle = '#FFF5D6';
        ctx.beginPath();
        ctx.arc(midX, midY, rMed * 0.26, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.strokeStyle = '#181C22';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
    }, {
        width: 512, height: 512, roughness: 0.12, metalness: 0.14, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.62 : 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08, nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.62
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const amb = rHex(applied.accentColor, p.glassAmber);
        const flm = rHex(applied.accentColor, p.flame);
        if (matByName.mat_lancet_stone) matByName.mat_lancet_stone.color.set(p.stone);
        if (matByName.mat_lancet_trim) matByName.mat_lancet_trim.color.set(p.trim);
        if (matByName.mat_lancet_iron) matByName.mat_lancet_iron.color.set(p.iron);
        if (matByName.mat_lancet_brass) matByName.mat_lancet_brass.color.set(p.brass);
        if (matByName.mat_glass_sapphire) {
            matByName.mat_glass_sapphire.color.set(p.glassMain);
            setDayEmissive(matByName.mat_glass_sapphire, p.glassMain, 0.10);
            setNightEmissive(matByName.mat_glass_sapphire, p.glassMain, 0.82);
        }
        if (matByName.mat_glass_ruby) {
            matByName.mat_glass_ruby.color.set(p.glassRuby);
            setDayEmissive(matByName.mat_glass_ruby, p.glassRuby, 0.12);
            setNightEmissive(matByName.mat_glass_ruby, p.glassRuby, 0.95);
        }
        if (matByName.mat_glass_amber) {
            matByName.mat_glass_amber.color.set(amb);
            setDayEmissive(matByName.mat_glass_amber, amb, 0.14);
            setNightEmissive(matByName.mat_glass_amber, amb, 1.05);
        }
        if (matByName.mat_glass_emerald) {
            matByName.mat_glass_emerald.color.set(p.glassEmerald);
            setDayEmissive(matByName.mat_glass_emerald, p.glassEmerald, 0.10);
            setNightEmissive(matByName.mat_glass_emerald, p.glassEmerald, 0.78);
        }
        if (matByName.mat_candle_flame) {
            matByName.mat_candle_flame.color.set(flm);
            setDayEmissive(matByName.mat_candle_flame, flm, 0.35);
            setNightEmissive(matByName.mat_candle_flame, flm, 1.55);
        }
    });

    const sampleLancetArch = (halfW, rise, segsPerSide) => {
        const cx = (rise * rise - halfW * halfW) / (2 * halfW);
        const rArc = halfW + cx;
        const apexAng = Math.atan2(rise, cx);
        const pts = [];
        for (let i = 0; i <= segsPerSide; i++) {
            const t = i / segsPerSide;
            const ang = Math.PI - t * apexAng;
            pts.push([cx + Math.cos(ang) * rArc, Math.sin(ang) * rArc]);
        }
        for (let i = 1; i <= segsPerSide; i++) {
            const t = i / segsPerSide;
            const ang = apexAng * (1 - t);
            pts.push([-cx + Math.cos(ang) * rArc, Math.sin(ang) * rArc]);
        }
        return pts;
    };

    const archSegs = lodSeg(10, 6);

    // 1. Primary Masonry: Lower Apron, Dado Plinth, Side Piers, Pointed Arch Spandrel, Cornice & Coping
    const apronMesh = markNamedPart(makeMesh(
        'wall_lower_apron',
        makeRoundedBox(L.wallW, L.sillY, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    apronMesh.position.set(0, L.sillY * 0.5, 0);
    animGroup.add(apronMesh);

    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.044, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const dadoCapMesh = makeMesh(
        'wall_dado_cap',
        makeRoundedBox(L.wallW, 0.048, L.wallD + 0.068, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matTrim
    );
    dadoCapMesh.position.set(0, L.dadoH + 0.024, 0);
    animGroup.add(dadoCapMesh);

    const pierH = L.springY - L.sillY;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5), L.sillY + pierH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const innerArchPts = sampleLancetArch(L.winHalfW, L.archRise, archSegs);
    const spandrelPoly = [
        [-1.0, 0],
        ...innerArchPts,
        [1.0, 0],
        [1.0, L.spandrelH],
        [-1.0, L.spandrelH]
    ];
    const spandrelGeo = makeBeveledExtrude(spandrelPoly, L.wallD, 0.0, { axis: 'z' });
    const spandrelMesh = markNamedPart(makeMesh('wall_lancet_spandrel', spandrelGeo, matStone));
    spandrelMesh.position.set(0, L.springY, 0);
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.spandrelTopY + L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    const copingMesh = markNamedPart(makeMesh(
        'wall_top_coping',
        makeRoundedBox(L.wallW, L.copingH, L.wallD + 0.12, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matTrim
    ));
    copingMesh.position.set(0, L.wallH - L.copingH * 0.5, 0);
    animGroup.add(copingMesh);

    // 2. Secondary Architecture: Gothic Window Sill, Corbels, Hood Moldings, Buttress Pilasters & Colonnettes
    const sillMesh = markNamedPart(makeMesh(
        'window_stone_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.22, L.sillH, L.wallD + 0.16, 0.014, 2, 2.5)),
        matTrim
    ));
    sillMesh.position.set(0, L.sillY + L.sillH * 0.5 - 0.01, 0);
    animGroup.add(sillMesh);

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.13, 0.09, 0.012, 1, 2.5));
    for (const sideZ of [-1, 1]) {
        const zTag = sideZ > 0 ? 'ext' : 'int';
        for (const sgn of [-1, 1]) {
            const xTag = sgn > 0 ? 'l' : 'r';
            const corbel = makeMesh(`sill_corbel_${zTag}_${xTag}`, corbelGeo, matTrim);
            corbel.position.set(sgn * (L.winHalfW + 0.03), L.sillY - 0.065, sideZ * (L.wallD * 0.5 + 0.025));
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    const hoodOuterPts = sampleLancetArch(L.winHalfW + 0.105, L.archRise + 0.115, archSegs);
    const hoodInnerPts = sampleLancetArch(L.winHalfW - 0.012, L.archRise - 0.012, archSegs).reverse();
    const hoodRingPoly = [...hoodOuterPts, ...hoodInnerPts];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodRingPoly, 0.064, 0.010, { axis: 'z', bevelDepth: 0.010, bevelSegments: 2 }));
    for (const sideZ of [-1, 1]) {
        const zTag = sideZ > 0 ? 'front' : 'back';
        const hood = markNamedPart(makeMesh(`lancet_arch_hood_${zTag}`, hoodGeo, matTrim));
        hood.position.set(0, L.springY, sideZ * (L.wallD * 0.5 + 0.012));
        animGroup.add(hood);
    }
    hoodGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.075, 0.10], [0.075, 0.10], [0.048, -0.09], [-0.048, -0.09]],
        L.wallD + 0.10, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('lancet_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archApexY + 0.055, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const colH = L.springY - (L.sillY + L.sillH - 0.01);
    const rCol = 0.036;
    const colGeo = new THREE.CylinderGeometry(rCol, rCol * 1.08, colH, lodSeg(10, 8));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.075, 0.11, 0.012, 1, 2.4));
    for (const sideZ of [-1, 1]) {
        const zTag = sideZ > 0 ? 'ext' : 'int';
        for (const sgn of [-1, 1]) {
            const xTag = sgn > 0 ? 'l' : 'r';
            const colX = sgn * (L.winHalfW + 0.032);
            const colZ = sideZ * (L.wallD * 0.5 + 0.008);
            const col = makeMesh(`jamb_colonnette_${zTag}_${xTag}`, colGeo, matTrim);
            col.position.set(colX, L.sillY + L.sillH - 0.01 + colH * 0.5, colZ);
            animGroup.add(col);

            const cap = makeMesh(`jamb_capital_${zTag}_${xTag}`, capGeo, matTrim);
            cap.position.set(colX, L.springY, colZ);
            animGroup.add(cap);
        }
    }
    colGeo.dispose();
    capGeo.dispose();

    const pilasterH = L.spandrelTopY - L.dadoH - 0.04;
    const pilasterW = Math.min(0.16, Math.max(0.10, L.pierW * 0.34));
    const pilasterX = Math.min(0.88, 1.0 - pilasterW * 0.5 - 0.045);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, pilasterH, 0.068, 0.012, 1, 2.5));
    const pilasterBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW * 0.82, pilasterH, 0.046, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const xTag = sgn > 0 ? 'l' : 'r';
        const pExt = markNamedPart(makeMesh(`buttress_pilaster_${xTag}`, pilasterGeo, matTrim));
        pExt.position.set(sgn * pilasterX, L.dadoH + 0.04 + pilasterH * 0.5, L.wallD * 0.5 + 0.022);
        animGroup.add(pExt);

        const pInt = makeMesh(`interior_rib_${xTag}`, pilasterBackGeo, matTrim);
        pInt.position.set(sgn * pilasterX, L.dadoH + 0.04 + pilasterH * 0.5, -(L.wallD * 0.5 + 0.014));
        animGroup.add(pInt);
    }
    pilasterGeo.dispose();
    pilasterBackGeo.dispose();

    const dentilGeo = makeRoundedBox(0.08, 0.055, 0.048, 0.008, 1, 2.4);
    for (let i = 0; i < 7; i++) {
        const dx = -0.84 + i * 0.28;
        for (const sideZ of [-1, 1]) {
            const dMesh = makeMesh(`cornice_dentil_${sideZ > 0 ? 'f' : 'b'}_${i + 1}`, dentilGeo, matTrim);
            dMesh.position.set(dx, L.spandrelTopY - 0.028, sideZ * (L.wallD * 0.5 + 0.024));
            animGroup.add(dMesh);
        }
    }
    dentilGeo.dispose();

    const ashlarSpecs = [
        [-0.78, 0.62, L.wallD * 0.5 + 0.008],
        [0.74, 1.32, L.wallD * 0.5 + 0.008],
        [-0.76, 1.88, L.wallD * 0.5 + 0.008],
        [0.76, 0.60, -(L.wallD * 0.5 + 0.008)],
        [-0.75, 1.44, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.18, 0.11, 0.020, 0.006, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az] = ashlarSpecs[i];
        if (Math.abs(ax) > L.winHalfW + 0.14 || ay < L.sillY - 0.06) {
            const aMesh = makeMesh(`wall_ashlar_relief_${i + 1}`, ashlarGeo, matTrim);
            aMesh.position.set(ax, ay, az);
            animGroup.add(aMesh);
        }
    }
    ashlarGeo.dispose();

    // 3. Stained Glass Lancet Window Panes & Procedural Mosaic Artwork
    const glassBaseY = L.sillY + L.sillH - 0.02;
    const glassArchPts = sampleLancetArch(L.winHalfW + 0.015, L.archRise + 0.015, archSegs);
    const glassFullPoly = [
        [-(L.winHalfW + 0.015), -(L.springY - glassBaseY)],
        [L.winHalfW + 0.015, -(L.springY - glassBaseY)],
        ...glassArchPts.slice().reverse()
    ];
    const lancetGlassGeo = makeBeveledExtrude(glassFullPoly, L.glassThick, 0.0, { axis: 'z' });
    const lancetGlassMesh = markNamedPart(makeMesh('lancet_glass_base', lancetGlassGeo, matGlassBlue, false));
    lancetGlassMesh.position.set(0, L.springY, 0);
    animGroup.add(lancetGlassMesh);
    lancetGlassGeo.dispose();

    const mosaicW = L.winW - 0.12;
    const mosaicH = (L.springY - glassBaseY) - 0.10;
    const mosaicHostGeo = makeRoundedBox(mosaicW, mosaicH, L.glassThick + 0.006, 0.004, 1, 2.4);
    const mosaicHost = makeMesh('lancet_mosaic_carrier', mosaicHostGeo, matGlassRuby, false);
    mosaicHost.position.set(0, glassBaseY + (L.springY - glassBaseY) * 0.5, 0);
    animGroup.add(mosaicHost);
    mosaicHostGeo.dispose();

    mountSurfaceDecal('stained_glass_art_front', mosaicHost, matGlassArt, [mosaicW * 0.96, mosaicH * 0.96], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('stained_glass_art_back', mosaicHost, matGlassArt, [mosaicW * 0.96, mosaicH * 0.96], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045
    });

    const jewelGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));
    const jewelPositions = [
        [0, L.springY + L.archRise * 0.56, matGlassAmber],
        [-L.winHalfW * 0.44, L.springY + L.archRise * 0.24, matGlassRuby],
        [L.winHalfW * 0.44, L.springY + L.archRise * 0.24, matGlassEmerald]
    ];
    for (let i = 0; i < jewelPositions.length; i++) {
        const [jx, jy, jMat] = jewelPositions[i];
        const jewel = makeMesh(`stained_arch_jewel_${i + 1}`, jewelGeo, jMat, false);
        jewel.scale.set(1.0, 1.35, 0.36);
        jewel.position.set(jx, jy, 0);
        animGroup.add(jewel);
    }
    jewelGeo.dispose();

    // 4. Lead Cames & Gothic Tracery Variants (traceryStyle structure knob)
    const barCount = 3;
    const saddleGeo = makeRoundedBox(L.winW + 0.02, 0.024, 0.056, 0.005, 1, 2.4);
    for (let i = 1; i <= barCount; i++) {
        const by = glassBaseY + ((L.springY - glassBaseY) * i) / (barCount + 1);
        const bar = makeMesh(`lead_saddle_bar_${i}`, saddleGeo, matIron);
        bar.position.set(0, by, 0);
        animGroup.add(bar);
    }
    saddleGeo.dispose();

    const transomBar = markNamedPart(makeMesh(
        'lancet_spring_transom',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.02, 0.044, 0.072, 0.008, 1, 2.5)),
        matTrim
    ));
    transomBar.position.set(0, L.springY, 0);
    animGroup.add(transomBar);

    if (traceryStyle === 'trefoil_rose') {
        const centerMullion = markNamedPart(makeMesh(
            'tracery_center_mullion',
            bakeConvexEdgeHighlight(makeRoundedBox(0.054, L.springY - glassBaseY + 0.02, 0.076, 0.010, 1, 2.5)),
            matTrim
        ));
        centerMullion.position.set(0, glassBaseY + (L.springY - glassBaseY) * 0.5, 0);
        animGroup.add(centerMullion);

        const rRose = Math.min(L.winHalfW * 0.42, L.archRise * 0.34);
        const roseY = L.springY + L.archRise * 0.44;
        const roseRing = markNamedPart(makeMesh(
            'tracery_rose_ring',
            new THREE.TorusGeometry(rRose, 0.028, 8, lodSeg(20, 12)),
            matTrim
        ));
        roseRing.position.set(0, roseY, 0);
        animGroup.add(roseRing);

        const brassRing = makeMesh(
            'tracery_rose_brass_trim',
            new THREE.TorusGeometry(rRose * 0.54, 0.014, 6, lodSeg(16, 10)),
            matBrass
        );
        brassRing.position.set(0, roseY, 0);
        animGroup.add(brassRing);

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const pEnd = [Math.cos(ang) * rRose, roseY + Math.sin(ang) * rRose, 0];
            makeStrutBetween(`tracery_rose_spoke_${i + 1}`, [0, roseY, 0], pEnd, 0.012, matIron, { embed: 0.01, radialSeg: 6, parent: animGroup });
        }

        const oculusGem = makeMesh('tracery_rose_oculus', makeFaceted(new THREE.OctahedronGeometry(rRose * 0.34, 0)), matGlassAmber, false);
        oculusGem.scale.set(1.0, 1.0, 0.45);
        oculusGem.position.set(0, roseY, 0);
        animGroup.add(oculusGem);
    } else if (traceryStyle === 'twin_lancet') {
        const mullionOffsets = [-L.winHalfW * 0.36, L.winHalfW * 0.36];
        const mGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, L.springY - glassBaseY + 0.02, 0.076, 0.008, 1, 2.5));
        for (let i = 0; i < mullionOffsets.length; i++) {
            const mx = mullionOffsets[i];
            const mul = markNamedPart(makeMesh(`tracery_twin_mullion_${i + 1}`, mGeo, matTrim));
            mul.position.set(mx, glassBaseY + (L.springY - glassBaseY) * 0.5, 0);
            animGroup.add(mul);

            makeStrutBetween(
                `tracery_y_rib_${i + 1}`,
                [mx, L.springY, 0],
                [0, L.archApexY - 0.04, 0],
                0.022, matTrim, { embed: 0.015, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `tracery_side_rib_${i + 1}`,
                [mx, L.springY, 0],
                [mx < 0 ? -L.winHalfW * 0.62 : L.winHalfW * 0.62, L.springY + L.archRise * 0.48, 0],
                0.018, matTrim, { embed: 0.012, radialSeg: 8, parent: animGroup }
            );
        }
        mGeo.dispose();

        const diamondFrame = markNamedPart(makeMesh(
            'tracery_center_quatrefoil',
            new THREE.TorusGeometry(L.winHalfW * 0.20, 0.020, 6, 4),
            matBrass
        ));
        diamondFrame.position.set(0, L.springY + L.archRise * 0.36, 0);
        animGroup.add(diamondFrame);
    } else {
        const barOffsets = [-L.winHalfW * 0.55, 0, L.winHalfW * 0.55];
        const barH = L.springY - glassBaseY + L.archRise * 0.52;
        const spearGeo = makeFaceted(new THREE.ConeGeometry(0.026, 0.08, 4));
        for (let i = 0; i < barOffsets.length; i++) {
            const bx = barOffsets[i];
            const thisH = i === 1 ? barH + L.archRise * 0.28 : barH;
            const gBar = makeMesh(`iron_grille_bar_${i + 1}`, new THREE.CylinderGeometry(0.014, 0.014, thisH, 6), matIron);
            gBar.position.set(bx, glassBaseY + thisH * 0.5, 0.072);
            animGroup.add(gBar);

            const spear = makeMesh(`iron_grille_finial_${i + 1}`, spearGeo, matIron);
            spear.position.set(bx, glassBaseY + thisH + 0.032, 0.072);
            animGroup.add(spear);
        }
        spearGeo.dispose();

        const crossGeo = makeRoundedBox(L.winW + 0.04, 0.028, 0.024, 0.005, 1, 2.4);
        for (const [ci, cy] of [[1, glassBaseY + 0.36], [2, L.springY - 0.14]]) {
            const cross = makeMesh(`iron_grille_cross_${ci}`, crossGeo, matIron);
            cross.position.set(0, cy, 0.088);
            animGroup.add(cross);
        }
        crossGeo.dispose();
    }

    // 5. Optional Gothic Brass Sconces & Interior Votive Candles (hasCandleLedge structure knob)
    if (hasCandleLedge) {
        const sconceX = Math.min(0.84, L.winHalfW + L.pierW * 0.48);
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.22, 0.028, 0.008, 1, 2.4));
        const cupGeo = new THREE.CylinderGeometry(0.044, 0.026, 0.048, 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * sconceX;
            const plate = markNamedPart(makeMesh(`sconce_backplate_${tag}`, plateGeo, matIron));
            plate.position.set(sx, 1.56, L.wallD * 0.5 + 0.016);
            animGroup.add(plate);

            makeStrutBetween(
                `sconce_arm_${tag}`,
                [sx, 1.50, L.wallD * 0.5 + 0.018],
                [sx, 1.56, L.wallD * 0.5 + 0.125],
                0.012, matIron, { embed: 0.01, radialSeg: 6, parent: animGroup }
            );

            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(sx, 1.58, L.wallD * 0.5 + 0.125);
            animGroup.add(cup);

            const sCandle = makeMesh(`sconce_candle_${tag}`, new THREE.CylinderGeometry(0.020, 0.022, 0.10, 8), matWax);
            sCandle.position.set(sx, 1.64, L.wallD * 0.5 + 0.125);
            animGroup.add(sCandle);

            const sFlame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
            sFlame.scale.set(0.78, 1.35, 0.78);
            sFlame.position.set(sx, 1.725, L.wallD * 0.5 + 0.125);
            animGroup.add(sFlame);
        }

        const votiveSpecs = [
            [-0.22, 0.14, 0.026],
            [-0.12, 0.09, 0.022],
            [0.20, 0.12, 0.024]
        ];
        const sillTopY = L.sillY + L.sillH - 0.01;
        for (let i = 0; i < votiveSpecs.length; i++) {
            const [vx, vh, rVot] = votiveSpecs[i];
            const vz = -(L.wallD * 0.5 + 0.028);
            const tray = makeMesh(`votive_tray_${i + 1}`, new THREE.CylinderGeometry(rVot * 1.45, rVot * 1.25, 0.014, 8), matBrass);
            tray.position.set(vx, sillTopY + 0.002, vz);
            animGroup.add(tray);

            const candle = makeMesh(`votive_candle_${i + 1}`, new THREE.CylinderGeometry(rVot * 0.92, rVot, vh, 8), matWax);
            candle.position.set(vx, sillTopY + vh * 0.5, vz);
            animGroup.add(candle);

            const flm = makeMesh(`votive_flame_${i + 1}`, flameGeo, matFlame, false);
            flm.scale.set(0.62, 1.18, 0.62);
            flm.position.set(vx, sillTopY + vh + 0.032, vz);
            animGroup.add(flm);
        }

        plateGeo.dispose();
        cupGeo.dispose();
        flameGeo.dispose();
    }

    // 6. Standard Modular 2m Sockets & Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + L.sillH - 0.01, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_lancet_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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