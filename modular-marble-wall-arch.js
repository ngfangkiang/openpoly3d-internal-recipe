// Asset: modular_marble_wall_arch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Classical 2m modular marble wall arch with fluted pilasters, sculpted archivolt, keystone, and optional brass lanterns.
// Strictly grid-locked to 2.000m width with continuous world-height AO and walkthrough arch colliders.

export const meta = {
    id: 'modular_marble_wall_arch',
    name: 'Modular Marble Wall Arch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['marble', 'arch', 'wall', 'modular', 'classical', 'palace', 'temple', 'grand_hall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_gold', options: ['carrara_gold', 'nero_marquina', 'emerald_verde', 'rose_travertine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.24, step: 0.04 },
        hasLanternSconces: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'dentil_cornice', options: ['dentil_cornice', 'balustrade_crest', 'clean_frieze'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Carrara Gold Arch',
            values: { colorway: 'carrara_gold', accentColor: '', wallHeight: 3.0, archWidth: 1.12, hasLanternSconces: true, topTrimStyle: 'dentil_cornice', nightMode: false }
        },
        compact_min: {
            label: 'Low Clean Gallery Arch',
            values: { colorway: 'carrara_gold', accentColor: '', wallHeight: 2.6, archWidth: 0.96, hasLanternSconces: false, topTrimStyle: 'clean_frieze', nightMode: false }
        },
        grand_max: {
            label: 'Grand Nero Balustrade',
            values: { colorway: 'nero_marquina', accentColor: '', wallHeight: 3.4, archWidth: 1.24, hasLanternSconces: true, topTrimStyle: 'balustrade_crest', nightMode: false }
        },
        night_or_state: {
            label: 'Lit Emerald Hall Night',
            values: { colorway: 'emerald_verde', accentColor: '#FF9E2C', wallHeight: 3.0, archWidth: 1.16, hasLanternSconces: true, topTrimStyle: 'dentil_cornice', nightMode: true }
        },
        alt_silhouette: {
            label: 'Rose Travertine Crest',
            values: { colorway: 'rose_travertine', accentColor: '#00E5FF', wallHeight: 3.2, archWidth: 1.04, hasLanternSconces: false, topTrimStyle: 'balustrade_crest', nightMode: false }
        }
    },
    relatedAssets: [
        'modular_marble_wall_straight',
        'modular_marble_column_corner',
        'modular_marble_floor_tile',
        'modular_marble_balustrade_rail'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_gold', 'nero_marquina', 'emerald_verde', 'rose_travertine'], 'carrara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archWidth = clamp(options.archWidth, 0.96, 1.24, 1.12);
    const hasLanternSconces = options.hasLanternSconces !== undefined ? Boolean(options.hasLanternSconces) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['dentil_cornice', 'balustrade_crest', 'clean_frieze'], 'dentil_cornice');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archWidth, hasLanternSconces, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        carrara_gold: {
            marble: '#E9E5DC',
            trim: '#CFC8BC',
            darkMarble: '#6E737B',
            brass: '#D4A24C',
            glass: '#D6EEF8',
            glow: '#FF9E2C',
            friezeBg: '#DDD6C9'
        },
        nero_marquina: {
            marble: '#363A42',
            trim: '#4D535E',
            darkMarble: '#22262C',
            brass: '#DCB058',
            glass: '#CFE7F5',
            glow: '#FFB347',
            friezeBg: '#2C3038'
        },
        emerald_verde: {
            marble: '#3A5A50',
            trim: '#56756A',
            darkMarble: '#253A34',
            brass: '#D8AB52',
            glass: '#D2F2EE',
            glow: '#FF9E2C',
            friezeBg: '#2F4B43'
        },
        rose_travertine: {
            marble: '#DFC7B8',
            trim: '#C2A391',
            darkMarble: '#7A635A',
            brass: '#C99648',
            glass: '#E2EFF7',
            glow: '#FFAE42',
            friezeBg: '#D1B5A4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rArchVal = archWidth * 0.5;
    const corniceHVal = 0.20;
    const corniceCapHVal = 0.044;
    const corniceBotYVal = wallHeight - corniceHVal - corniceCapHVal;
    const archCrownYVal = Math.min(corniceBotYVal - 0.30, 2.22 + (wallHeight - 3.0) * 0.45);
    const springYVal = archCrownYVal - rArchVal;
    const spandrelHVal = corniceBotYVal - springYVal;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.42,
        dadoCapH: 0.056,
        corniceH: corniceHVal,
        corniceCapH: corniceCapHVal,
        corniceBotY: corniceBotYVal,
        archW: archWidth,
        rArch: rArchVal,
        archCrownY: archCrownYVal,
        springY: springYVal,
        spandrelH: spandrelHVal,
        sidePierW: (2.0 - archWidth) * 0.5,
        pilasterW: 0.145,
        sconceX: Math.min(0.84, rArchVal + 0.24),
        smooth: roleProfile.smoothness || 2.5
    });

    const matMarble = makeMat('mat_marble_main', 'stone_mineral', {
        color: pal.marble,
        roughness: 0.84,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.32,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_marble_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.38,
        aoYRange: [0, L.wallH]
    });
    const matDarkMarble = makeMat('mat_marble_dark', 'stone_mineral', {
        color: pal.darkMarble,
        roughness: 0.78,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.28,
        aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_gilded_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.46,
        depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalFriezeMat = makeCanvasDecal('decal_marble_frieze', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.friezeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.lineWidth = 3;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        const step = 44;
        for (let x = 32; x < w - 44; x += step) {
            ctx.beginPath();
            ctx.moveTo(x, h * 0.5 + 14);
            ctx.lineTo(x, h * 0.5 - 14);
            ctx.lineTo(x + 26, h * 0.5 - 14);
            ctx.lineTo(x + 26, h * 0.5 + 6);
            ctx.lineTo(x + 12, h * 0.5 + 6);
            ctx.lineTo(x + 12, h * 0.5 - 4);
            ctx.stroke();
        }
    }, { width: 512, height: 128, roughness: 0.68, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_gold;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_marble_main) matByName.mat_marble_main.color.set(p.marble);
        if (matByName.mat_marble_trim) matByName.mat_marble_trim.color.set(p.trim);
        if (matByName.mat_marble_dark) matByName.mat_marble_dark.color.set(p.darkMarble);
        if (matByName.mat_gilded_brass) matByName.mat_gilded_brass.color.set(p.brass);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(gHex);
            setDayEmissive(matByName.mat_lantern_core, gHex, 0.28);
            setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
        }
    });

    const pierGeo = makeRoundedBox(L.sidePierW, L.corniceBotY, L.wallD, 0.010, {
        segments: 1,
        smoothness: L.smooth,
        flatAxes: ['x']
    });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.010, L.dadoH, L.wallD + 0.048, 0.012, 2, L.smooth);
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.008, L.dadoCapH, L.wallD + 0.068, 0.010, 2, L.smooth));
    const pilasterH = L.springY - (L.dadoH + L.dadoCapH) - 0.08;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.052, 0.012, 2, L.smooth));
    const fluteGeo = makeRoundedBox(0.018, pilasterH - 0.14, 0.014, 0.004, 1, 2.4);
    const impostCollarGeo = makeRoundedBox(L.pilasterW + 0.04, 0.026, L.wallD + 0.066, 0.006, 1, 2.5);
    const impostCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.075, 0.08, L.wallD + 0.084, 0.012, 2, L.smooth));

    const nicheW = Math.max(0.14, L.sidePierW - L.pilasterW - 0.07);
    const nicheH = Math.max(0.42, pilasterH - 0.26);
    const nicheGeo = makeRecessedPanel(nicheW, nicheH, 0.032, 0.028, 0.016, 0.005);

    let pierLMesh = null;
    let pierRMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matMarble));
        pier.position.set(pierX, L.corniceBotY * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) pierLMesh = pier;
        else pierRMesh = pier;

        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matDarkMarble));
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matTrim);
        dadoCap.position.set(pierX, L.dadoH + L.dadoCapH * 0.5, 0);
        animGroup.add(dadoCap);

        const pilX = sgn * (L.rArch + L.pilasterW * 0.5 + 0.006);
        const pilBaseY = L.dadoH + L.dadoCapH;
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilX, pilBaseY + pilasterH * 0.5, 0);
        animGroup.add(pilaster);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (const fIdx of [-1, 1]) {
                const flute = makeMesh(`pilaster_flute_${tag}_${zTag}_${fIdx > 0 ? 1 : 2}`, fluteGeo, matBrass);
                flute.position.set(pilX + fIdx * 0.032, pilBaseY + pilasterH * 0.5, zSgn * (L.wallD * 0.5 + 0.026));
                animGroup.add(flute);
            }
        }

        const collar = makeMesh(`impost_collar_${tag}`, impostCollarGeo, matBrass);
        collar.position.set(pilX, L.springY - 0.093, 0);
        animGroup.add(collar);

        const cap = markNamedPart(makeMesh(`impost_capital_${tag}`, impostCapGeo, matTrim));
        cap.position.set(pilX, L.springY - 0.04, 0);
        animGroup.add(cap);

        const outerCenterX = sgn * (L.rArch + L.pilasterW + (L.sidePierW - L.pilasterW) * 0.5);
        if (Math.abs(outerCenterX) + nicheW * 0.5 <= 0.985) {
            const nicheF = makeMesh(`pier_niche_f_${tag}`, nicheGeo, matTrim);
            nicheF.position.set(outerCenterX, pilBaseY + pilasterH * 0.5, L.wallD * 0.5 + 0.014);
            animGroup.add(nicheF);

            const nicheB = makeMesh(`pier_niche_b_${tag}`, nicheGeo, matTrim);
            nicheB.position.set(outerCenterX, pilBaseY + pilasterH * 0.5, -(L.wallD * 0.5 + 0.014));
            nicheB.rotation.y = Math.PI;
            animGroup.add(nicheB);
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    pilasterGeo.dispose();
    fluteGeo.dispose();
    impostCollarGeo.dispose();
    impostCapGeo.dispose();
    nicheGeo.dispose();

    const thresholdMesh = markNamedPart(makeMesh('arch_threshold', makeRoundedBox(L.archW + 0.012, 0.026, L.wallD + 0.036, 0.006, 1, 2.4), matDarkMarble));
    thresholdMesh.position.set(0, 0.013, 0);
    animGroup.add(thresholdMesh);

    const thresholdInlay = makeMesh('arch_threshold_inlay', makeRoundedBox(L.archW - 0.06, 0.008, 0.042, 0.002, 1, 2.2), matBrass);
    thresholdInlay.position.set(0, 0.028, 0);
    animGroup.add(thresholdInlay);

    const archSegs = lodSeg(18, 10);
    const spandrelPts = [[-L.rArch, L.spandrelH], [-L.rArch, 0]];
    for (let i = 1; i < archSegs; i++) {
        const ang = Math.PI * (1 - i / archSegs);
        spandrelPts.push([Math.cos(ang) * L.rArch, Math.sin(ang) * L.rArch]);
    }
    spandrelPts.push([L.rArch, 0], [L.rArch, L.spandrelH]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.016, 0.006, { axis: 'z', bevelSegments: 2 });
    const archSpandrel = markNamedPart(makeMesh('arch_spandrel', spandrelGeo, matMarble));
    archSpandrel.position.set(0, L.springY, 0);
    animGroup.add(archSpandrel);
    spandrelGeo.dispose();

    const rArchInner = L.rArch - 0.010;
    const rArchOuter = L.rArch + 0.088;
    const archivoltPts = [];
    for (let i = 0; i <= archSegs; i++) {
        const ang = Math.PI * (1 - i / archSegs);
        archivoltPts.push([Math.cos(ang) * rArchOuter, Math.sin(ang) * rArchOuter]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const ang = Math.PI * (1 - i / archSegs);
        archivoltPts.push([Math.cos(ang) * rArchInner, Math.sin(ang) * rArchInner]);
    }
    const archivoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archivoltPts, L.wallD + 0.044, 0.010, { axis: 'z', bevelSegments: 2 }));
    const archivolt = markNamedPart(makeMesh('arch_archivolt', archivoltGeo, matTrim));
    archivolt.position.set(0, L.springY, 0);
    animGroup.add(archivolt);
    archivoltGeo.dispose();

    const keystonePts = [[-0.115, 0.135], [0.115, 0.135], [0.075, -0.115], [-0.075, -0.115]];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, L.wallD + 0.086, 0.012, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archCrownY + 0.042, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const crestGeo = makeFaceted(makeRoundedBox(0.082, 0.115, 0.022, 0.008, 1, 2.3));
    for (const zSgn of [-1, 1]) {
        const crest = makeMesh(`keystone_crest_${zSgn > 0 ? 'f' : 'b'}`, crestGeo, matBrass);
        crest.position.set(0, L.archCrownY + 0.046, zSgn * (L.wallD * 0.5 + 0.048));
        animGroup.add(crest);
    }
    crestGeo.dispose();

    const rosetteGeo = makeLatheProfile([
        [0, 0], [0.056, 0], [0.058, 0.010], [0.042, 0.018], [0.024, 0.024], [0, 0.026]
    ], lodSeg(14, 8));
    const rosY = Math.min(L.corniceBotY - 0.12, L.springY + L.rArch * 0.84);
    const rosX = L.rArch * 0.78;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const ros = makeMesh(`spandrel_rosette_${tag}_${zTag}`, rosetteGeo, matBrass);
            ros.position.set(sgn * rosX, rosY, zSgn * (L.wallD * 0.5 - 0.008));
            ros.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(ros);
        }
    }
    rosetteGeo.dispose();

    const friezeBand = markNamedPart(makeMesh('wall_frieze_band', makeRoundedBox(L.wallW - 0.008, 0.072, L.wallD + 0.036, 0.008, 1, L.smooth), matTrim));
    friezeBand.position.set(0, L.corniceBotY - 0.036, 0);
    animGroup.add(friezeBand);

    mountSurfaceDecal('frieze_motif_decal_f', friezeBand, decalFriezeMat, [1.56, 0.058], { face: '+z', surfaceOffset: 0.0045 });
    mountSurfaceDecal('frieze_motif_decal_b', friezeBand, decalFriezeMat, [1.56, 0.058], { face: '-z', surfaceOffset: 0.0045 });

    const corniceMain = markNamedPart(makeMesh('wall_cornice_main', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.092, 0.014, {
        segments: 2,
        smoothness: L.smooth,
        flatAxes: ['x']
    }), matTrim));
    corniceMain.position.set(0, L.corniceBotY + L.corniceH * 0.5, 0);
    animGroup.add(corniceMain);

    const corniceCap = markNamedPart(makeMesh('wall_cornice_cap', makeRoundedBox(L.wallW - 0.008, L.corniceCapH, L.wallD + 0.034, 0.008, 1, L.smooth), matMarble));
    corniceCap.position.set(0, L.wallH - L.corniceCapH * 0.5, 0);
    animGroup.add(corniceCap);

    if (topTrimStyle === 'dentil_cornice') {
        const dentilGeo = makeRoundedBox(0.072, 0.052, 0.036, 0.006, 1, 2.5);
        const count = 9;
        for (let i = 0; i < count; i++) {
            const dx = -0.84 + (i / (count - 1)) * 1.68;
            for (const zSgn of [-1, 1]) {
                const dent = makeMesh(`cornice_dentil_${zSgn > 0 ? 'f' : 'b'}_${i + 1}`, dentilGeo, matMarble);
                dent.position.set(dx, L.corniceBotY + 0.026, zSgn * (L.wallD * 0.5 + 0.034));
                animGroup.add(dent);
            }
        }
        dentilGeo.dispose();

        const goldBarGeo = makeRoundedBox(L.wallW - 0.024, 0.018, 0.016, 0.004, 1, 2.4);
        for (const zSgn of [-1, 1]) {
            const bar = makeMesh(`cornice_gold_bar_${zSgn > 0 ? 'f' : 'b'}`, goldBarGeo, matBrass);
            bar.position.set(0, L.corniceBotY + L.corniceH * 0.65, zSgn * (L.wallD * 0.5 + 0.048));
            animGroup.add(bar);
        }
        goldBarGeo.dispose();
    } else if (topTrimStyle === 'balustrade_crest') {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.28, 0.16, 0.010, 1, L.smooth));
        for (const [idx, px] of [[-0.88], [0], [0.88]].map((v, i) => [i + 1, v[0]])) {
            const post = makeMesh(`balustrade_post_${idx}`, postGeo, matTrim);
            post.position.set(px, L.wallH + 0.14, 0);
            animGroup.add(post);
        }
        postGeo.dispose();

        const balusterGeo = makeLatheProfile([
            [0, 0], [0.036, 0], [0.036, 0.03], [0.022, 0.06], [0.040, 0.13], [0.020, 0.21], [0.034, 0.24], [0.034, 0.26], [0, 0.26]
        ], lodSeg(12, 8));
        const balXs = [-0.66, -0.44, -0.22, 0.22, 0.44, 0.66];
        for (let i = 0; i < balXs.length; i++) {
            const bal = makeMesh(`balustrade_spindle_${i + 1}`, balusterGeo, matMarble);
            bal.position.set(balXs[i], L.wallH - 0.008, 0);
            animGroup.add(bal);
        }
        balusterGeo.dispose();

        const topRail = markNamedPart(makeMesh('balustrade_top_rail', makeRoundedBox(1.94, 0.056, 0.19, 0.012, 2, L.smooth), matTrim));
        topRail.position.set(0, L.wallH + 0.28 + 0.028, 0);
        animGroup.add(topRail);
    } else {
        const cleanBarGeo = makeRoundedBox(L.wallW - 0.028, 0.024, 0.016, 0.004, 1, 2.4);
        for (const zSgn of [-1, 1]) {
            const bar = makeMesh(`clean_frieze_inlay_${zSgn > 0 ? 'f' : 'b'}`, cleanBarGeo, matBrass);
            bar.position.set(0, L.corniceBotY + L.corniceH * 0.5, zSgn * (L.wallD * 0.5 + 0.048));
            animGroup.add(bar);
        }
        cleanBarGeo.dispose();
    }

    if (hasLanternSconces) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.19, 0.024, 0.010, 1, 2.4));
        const cupGeo = makeLatheProfile([
            [0, 0], [0.032, 0], [0.058, 0.036], [0.064, 0.046], [0, 0.046]
        ], lodSeg(12, 8));
        const glassGeo = makeLatheProfile([
            [0, 0], [0.050, 0], [0.062, 0.09], [0.054, 0.17], [0, 0.17]
        ], lodSeg(12, 8));
        const capGeo = makeLatheProfile([
            [0, 0], [0.072, 0], [0.056, 0.032], [0.018, 0.062], [0.022, 0.082], [0, 0.098]
        ], lodSeg(12, 8));
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));

        const scY = L.springY - 0.04;
        const scBaseZ = L.wallD * 0.5;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.sconceX;

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, plateGeo, matBrass));
            plate.position.set(sx, scY, scBaseZ + 0.008);
            animGroup.add(plate);

            const armGeo = makeTaperedTube([
                [sx, scY - 0.04, scBaseZ + 0.008],
                [sx, scY - 0.07, scBaseZ + 0.08],
                [sx, scY - 0.02, scBaseZ + 0.145],
                [sx, scY + 0.02, scBaseZ + 0.155]
            ], [0.014, 0.012, 0.011, 0.012], 10, 6);
            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matBrass);
            animGroup.add(arm);
            armGeo.dispose();

            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(sx, scY + 0.01, scBaseZ + 0.155);
            animGroup.add(cup);

            const core = makeMesh(`sconce_core_${tag}`, coreGeo, matGlow, false);
            core.position.set(sx, scY + 0.125, scBaseZ + 0.155);
            animGroup.add(core);

            const glass = markNamedPart(makeMesh(`sconce_glass_${tag}`, glassGeo, matGlass, false));
            glass.position.set(sx, scY + 0.052, scBaseZ + 0.155);
            animGroup.add(glass);

            const cap = makeMesh(`sconce_cap_${tag}`, capGeo, matBrass);
            cap.position.set(sx, scY + 0.218, scBaseZ + 0.155);
            animGroup.add(cap);
        }
        plateGeo.dispose();
        cupGeo.dispose();
        glassGeo.dispose();
        capGeo.dispose();
        coreGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    if (pierLMesh) addAutoCollider(pierLMesh, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (pierRMesh) addAutoCollider(pierRMesh, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([archSpandrel, corniceMain], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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