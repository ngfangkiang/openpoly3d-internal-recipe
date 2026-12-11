// Asset: gothic_stained_glass | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.0m Gothic cathedral stained glass window wall with pointed-arch tracery,
// double-sided leaded stained glass mosaics, wrought-iron saddle bars, and optional sconces.

export const meta = {
    id: 'gothic_stained_glass',
    name: 'Gothic Stained Glass Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'stained_glass_glow', 'tiling_wall'],
    sceneTags: ['gothic', 'cathedral', 'stained_glass', 'window', 'wall', 'modular', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'obsidian_abbey', 'sandstone_chapel'] },
        glassTheme: { type: 'select', group: 'style', default: 'ruby_cobalt', options: ['ruby_cobalt', 'emerald_gold', 'amethyst_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        traceryStyle: { type: 'select', group: 'structure', default: 'rose_lancet', options: ['rose_lancet', 'twin_lancet', 'trefoil_arch'] },
        hasSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Rose Lancet',
            values: { colorway: 'cathedral_limestone', glassTheme: 'ruby_cobalt', accentColor: '', wallHeight: 3.2, traceryStyle: 'rose_lancet', hasSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Twin Lancet Wall',
            values: { colorway: 'cathedral_limestone', glassTheme: 'ruby_cobalt', accentColor: '', wallHeight: 2.8, traceryStyle: 'twin_lancet', hasSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Sandstone Clerestory',
            values: { colorway: 'sandstone_chapel', glassTheme: 'emerald_gold', accentColor: '', wallHeight: 3.6, traceryStyle: 'rose_lancet', hasSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Abbey Night',
            values: { colorway: 'obsidian_abbey', glassTheme: 'ruby_cobalt', accentColor: '#FF9E2C', wallHeight: 3.2, traceryStyle: 'trefoil_arch', hasSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Amethyst Trefoil Nave',
            values: { colorway: 'obsidian_abbey', glassTheme: 'amethyst_rose', accentColor: '#FF3B6B', wallHeight: 3.4, traceryStyle: 'trefoil_arch', hasSconces: false, nightMode: false }
        }
    },
    relatedAssets: ['gothic_stone_pillar', 'cathedral_arch_doorway', 'gothic_iron_chandelier', 'carved_stone_pew'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_abbey', 'sandstone_chapel'], 'cathedral_limestone');
    const glassTheme = pick(options.glassTheme, ['ruby_cobalt', 'emerald_gold', 'amethyst_rose'], 'ruby_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const traceryStyle = pick(options.traceryStyle, ['rose_lancet', 'twin_lancet', 'trefoil_arch'], 'rose_lancet');
    const hasSconces = options.hasSconces !== undefined ? Boolean(options.hasSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, glassTheme, accentColor, wallHeight, traceryStyle, hasSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const STONE_PALETTES = {
        cathedral_limestone: { stone: '#8E8B82', trim: '#6E6B64', tracery: '#A6A298', iron: '#343A42', brass: '#D4A24C', flame: '#FF9E2C' },
        obsidian_abbey: { stone: '#4E5460', trim: '#383D47', tracery: '#68707E', iron: '#282D34', brass: '#C89B48', flame: '#FF9E2C' },
        sandstone_chapel: { stone: '#C4A882', trim: '#9B805E', tracery: '#D4BC9A', iron: '#3A3E44', brass: '#D8A850', flame: '#FF9E2C' }
    };

    const GLASS_THEMES = {
        ruby_cobalt: { primary: '#C92A42', secondary: '#2458B8', gold: '#F0B838', emerald: '#2B8C5E', tint: '#5B84D6', glow: '#E88B5A' },
        emerald_gold: { primary: '#258A54', secondary: '#1D5E78', gold: '#F2C044', emerald: '#54B87A', tint: '#5AB89C', glow: '#7CE0A0' },
        amethyst_rose: { primary: '#7E34A8', secondary: '#C9386A', gold: '#F0BA48', emerald: '#3E5CB8', tint: '#A66ED6', glow: '#D872FF' }
    };

    const pal = STONE_PALETTES[colorway] || STONE_PALETTES.cathedral_limestone;
    const gPal = GLASS_THEMES[glassTheme] || GLASS_THEMES.ruby_cobalt;
    const flameHex = resolveHex(accentColor, pal.flame);
    const glassGlowHex = resolveHex(accentColor, gPal.glow);

    const winW = 1.12;
    const halfWinW = winW * 0.5;
    const dadoH = 0.42;
    const corniceH = 0.22;
    const sillY = dadoH + 0.34;
    const archApexY = wallHeight - corniceH - 0.16;
    const archRise = 0.62;
    const archSpringY = archApexY - archRise;
    const spandrelTopY = wallHeight - corniceH;
    const cxArch = (archRise * archRise - halfWinW * halfWinW) / (2 * halfWinW);
    const rArch = halfWinW + cxArch;
    const angApex = Math.atan2(archRise, cxArch);

    const mullionW = 0.068;
    const jambW = 0.056;
    const innerSpanW = winW - jambW * 2;
    const lancetBayW = (innerSpanW - mullionW) * 0.5;
    const lancetOffsetX = (mullionW + lancetBayW) * 0.5;
    const lancetPaneW = lancetBayW - 0.024;
    const lancetTopY = archSpringY - 0.06;
    const lancetBotY = sillY + 0.065;
    const lancetPaneH = lancetTopY - lancetBotY;
    const rRose = 0.215;
    const roseCenterY = archSpringY + 0.235;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        corniceH,
        winW,
        halfWinW,
        sidePierW: (2.0 - winW) * 0.5,
        sillY,
        archSpringY,
        archApexY,
        archRise,
        spandrelTopY,
        cxArch,
        rArch,
        angApex,
        mullionW,
        jambW,
        lancetBayW,
        lancetOffsetX,
        lancetPaneW,
        lancetBotY,
        lancetTopY,
        lancetPaneH,
        rRose,
        roseCenterY,
        smooth: roleProfile.smoothness || 2.55
    });

    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTracery = makeMat('mat_gothic_tracery', 'secondary_trim', {
        color: pal.tracery,
        roughness: 0.78,
        metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matCandle = makeMat('mat_gothic_candle', 'primary_surface', {
        color: '#F4ECDA',
        roughness: 0.48,
        metalness: 0.02
    });
    const matGlass = makeMat('mat_gothic_glass', 'glass_clear', {
        color: gPal.tint,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matLeadCore = makeMat('mat_gothic_lead_core', 'metal_hardware', {
        color: '#262B32',
        roughness: 0.42,
        metalness: 0.52,
        hdrMetalness: 0.80
    });
    const matFlame = makeMat('mat_gothic_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.04,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matLancetDecal = makeCanvasDecal('mat_lancet_glass_decal', (ctx, w, h) => {
        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        bgGrad.addColorStop(0, gPal.secondary);
        bgGrad.addColorStop(0.5, gPal.primary);
        bgGrad.addColorStop(1, gPal.secondary);
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        const pad = w * 0.09;
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, pad * 0.65);
        ctx.fillRect(0, h - pad * 0.65, w, pad * 0.65);
        ctx.fillRect(0, 0, pad * 0.65, h);
        ctx.fillRect(w - pad * 0.65, 0, pad * 0.65, h);

        const rows = 8;
        const cols = 4;
        const innerW = w - pad * 2;
        const innerH = h - pad * 2;
        const cellW = innerW / cols;
        const cellH = innerH / rows;
        const jewelColors = [gPal.primary, gPal.secondary, gPal.gold, gPal.emerald];

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cx = pad + (c + 0.5) * cellW;
                const cy = pad + (r + 0.5) * cellH;
                ctx.fillStyle = jewelColors[(r + c) % jewelColors.length];
                ctx.beginPath();
                ctx.moveTo(cx, cy - cellH * 0.5);
                ctx.lineTo(cx + cellW * 0.5, cy);
                ctx.lineTo(cx, cy + cellH * 0.5);
                ctx.lineTo(cx - cellW * 0.5, cy);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = '#181C22';
                ctx.lineWidth = Math.max(4, w * 0.016);
                ctx.stroke();
            }
        }

        const medY = h * 0.42;
        const medR = w * 0.27;
        ctx.fillStyle = gPal.gold;
        ctx.beginPath();
        ctx.arc(w * 0.5, medY, medR, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = Math.max(6, w * 0.022);
        ctx.strokeStyle = '#181C22';
        ctx.stroke();

        ctx.fillStyle = gPal.primary;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, medY - medR * 0.72);
        ctx.lineTo(w * 0.5 + medR * 0.52, medY);
        ctx.lineTo(w * 0.5, medY + medR * 0.72);
        ctx.lineTo(w * 0.5 - medR * 0.52, medY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = gPal.gold;
        ctx.lineWidth = Math.max(5, w * 0.018);
        ctx.strokeRect(pad * 0.75, pad * 0.75, w - pad * 1.5, h - pad * 1.5);
    }, {
        width: 256,
        height: 512,
        transparent: false,
        roughness: 0.16,
        metalness: 0.08,
        dayEmissive: glassGlowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glassGlowHex,
        nightEmissiveIntensity: 0.72,
        nightUseAccent: true
    });

    const matRoseDecal = makeCanvasDecal('mat_rose_glass_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        ctx.fillStyle = gPal.secondary;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        const petals = 12;
        for (let i = 0; i < petals; i++) {
            const a0 = (i / petals) * Math.PI * 2;
            const a1 = ((i + 1) / petals) * Math.PI * 2;
            ctx.fillStyle = i % 3 === 0 ? gPal.primary : (i % 3 === 1 ? gPal.gold : gPal.emerald);
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, rMax * 0.88, a0, a1);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#181C22';
            ctx.lineWidth = 7;
            ctx.stroke();
        }

        ctx.fillStyle = gPal.gold;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#181C22';
        ctx.stroke();

        ctx.fillStyle = gPal.primary;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }, {
        size: 512,
        clipCircle: true,
        transparent: true,
        alphaTest: 0.35,
        roughness: 0.14,
        metalness: 0.08,
        dayEmissive: glassGlowHex,
        dayEmissiveIntensity: 0.16,
        nightEmissive: glassGlowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = STONE_PALETTES[applied.colorway] || STONE_PALETTES.cathedral_limestone;
        const gp = GLASS_THEMES[applied.glassTheme] || GLASS_THEMES.ruby_cobalt;
        const fHex = rHex(applied.accentColor, p.flame);
        const gHex = rHex(applied.accentColor, gp.glow);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_gothic_tracery) matByName.mat_gothic_tracery.color.set(p.tracery);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_glass) matByName.mat_gothic_glass.color.set(gp.tint);
        if (matByName.mat_gothic_flame) {
            matByName.mat_gothic_flame.color.set(fHex);
            setDayEmissive(matByName.mat_gothic_flame, fHex, 0.30);
            setNightEmissive(matByName.mat_gothic_flame, fHex, 1.55);
        }
        if (matByName.mat_lancet_glass_decal) {
            setDayEmissive(matByName.mat_lancet_glass_decal, gHex, 0.12);
            setNightEmissive(matByName.mat_lancet_glass_decal, gHex, 0.72);
        }
        if (matByName.mat_rose_glass_decal) {
            setDayEmissive(matByName.mat_rose_glass_decal, gHex, 0.16);
            setNightEmissive(matByName.mat_rose_glass_decal, gHex, 0.85);
        }
    });

    // 1. Primary 2.000m Grid-Locked Masonry Shell (Dado, Apron, Side Piers, Spandrel, Cornice)
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.05, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoCap = makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.055, L.wallD + 0.085, 0.010, 1, L.smooth)),
        matTracery
    );
    dadoCap.position.set(0, L.dadoH + 0.0275, 0);
    animGroup.add(dadoCap);

    const apronH = L.sillY - L.dadoH;
    const wallApron = markNamedPart(makeMesh(
        'wall_apron',
        makeRoundedBox(L.winW, apronH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    wallApron.position.set(0, L.dadoH + apronH * 0.5, 0);
    animGroup.add(wallApron);

    const pierH = L.spandrelTopY - L.dadoH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), L.dadoH + pierH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const archSteps = 12;
    const leftArchPts = [];
    const rightArchPts = [];
    for (let i = 0; i <= archSteps; i++) {
        const a = (i / archSteps) * L.angApex;
        const rx = -L.cxArch + L.rArch * Math.cos(a);
        const ry = L.archSpringY + L.rArch * Math.sin(a);
        rightArchPts.push([rx, ry]);
        leftArchPts.push([-rx, ry]);
    }

    const spandrelPts = [
        [-L.halfWinW, L.spandrelTopY],
        [-L.halfWinW, L.archSpringY]
    ];
    for (let i = 1; i <= archSteps; i++) spandrelPts.push(leftArchPts[i]);
    for (let i = archSteps - 1; i >= 0; i--) spandrelPts.push(rightArchPts[i]);
    spandrelPts.push([L.halfWinW, L.spandrelTopY]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD, 0.0, { axis: 'z', creaseDeg: 40 });
    const spandrelMesh = markNamedPart(makeMesh('wall_spandrel', spandrelGeo, matStone));
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // 2. Secondary Gothic Architecture: Stepped Buttress Pilasters, Sill, Hood Molds, Keystone & Dentils
    const buttressH = L.archSpringY - L.dadoH + 0.24;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, buttressH, L.wallD + 0.075, 0.014, 1, L.smooth));
    const capGeo = makeBeveledExtrude([[-0.085, 0], [0.085, 0], [0.062, 0.12], [-0.062, 0.12]], L.wallD + 0.10, 0.010, { axis: 'z', cornerRadius: 0.010 });
    const jambH = L.archSpringY - L.sillY;
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, jambH, L.wallD - 0.04, 0.010, 1, L.smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttressX = sgn * (L.halfWinW + 0.095);
        const buttress = markNamedPart(makeMesh(`wall_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(buttressX, L.dadoH + buttressH * 0.5, 0);
        animGroup.add(buttress);

        const cap = makeMesh(`wall_buttress_cap_${tag}`, capGeo, matTracery);
        cap.position.set(buttressX, L.dadoH + buttressH - 0.01, 0);
        animGroup.add(cap);

        const jamb = makeMesh(`window_jamb_${tag}`, jambGeo, matTracery);
        jamb.position.set(sgn * (L.halfWinW - L.jambW * 0.5), L.sillY + jambH * 0.5, 0);
        animGroup.add(jamb);
    }
    buttressGeo.dispose();
    capGeo.dispose();
    jambGeo.dispose();

    const windowSill = markNamedPart(makeMesh(
        'window_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.12, 0.095, L.wallD + 0.11, 0.014, 1, L.smooth)),
        matTracery
    ));
    windowSill.position.set(0, L.sillY + 0.02, 0);
    animGroup.add(windowSill);

    for (const zSign of [1, -1]) {
        const faceTag = zSign > 0 ? 'front' : 'back';
        const hoodZ = zSign * (L.wallD * 0.5 + 0.012);
        const hoodPtsL = leftArchPts.map(([px, py]) => [px * 1.03, py + 0.028, hoodZ]);
        const hoodPtsR = rightArchPts.map(([px, py]) => [px * 1.03, py + 0.028, hoodZ]);
        const hoodL = makeMesh(`window_hood_${faceTag}_l`, makeTaperedTube(hoodPtsL, 0.032, 12, 8, { profile: 'd_trim', normalHint: [0, 0, zSign] }), matTracery);
        const hoodR = makeMesh(`window_hood_${faceTag}_r`, makeTaperedTube(hoodPtsR, 0.032, 12, 8, { profile: 'd_trim', normalHint: [0, 0, zSign] }), matTracery);
        animGroup.add(hoodL, hoodR);
    }

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.085, 0.11], [0.085, 0.11], [0.058, -0.10], [-0.058, -0.10]], L.wallD + 0.09, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    const keystone = markNamedPart(makeMesh('window_keystone', keystoneGeo, matTracery));
    keystone.position.set(0, L.archApexY + 0.025, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const bossGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
    for (const zSign of [1, -1]) {
        const boss = makeMesh(`keystone_boss_${zSign > 0 ? 'front' : 'back'}`, bossGeo, matBrass);
        boss.position.set(0, L.archApexY + 0.025, zSign * (L.wallD * 0.5 + 0.052));
        animGroup.add(boss);
    }
    bossGeo.dispose();

    const dentilGeo = makeRoundedBox(0.095, 0.068, 0.042, 0.006, 1, L.smooth);
    const dentilXs = [-0.82, -0.49, -0.16, 0.16, 0.49, 0.82];
    for (let i = 0; i < dentilXs.length; i++) {
        for (const zSign of [1, -1]) {
            const dMesh = makeMesh(`wall_dentil_${zSign > 0 ? 'f' : 'b'}_${i + 1}`, dentilGeo, matTracery);
            dMesh.position.set(dentilXs[i], L.wallH - L.corniceH - 0.034, zSign * (L.wallD * 0.5 + 0.016));
            animGroup.add(dMesh);
        }
    }
    dentilGeo.dispose();

    // 3. Stained Glass Window Core, Stone Tracery Variants & Double-Sided Leaded Mosaics
    const glassArchPts = [[-L.halfWinW + 0.03, L.sillY + 0.03]];
    for (let i = 0; i <= archSteps; i++) glassArchPts.push([leftArchPts[i][0] * 0.96, leftArchPts[i][1] - 0.01]);
    for (let i = archSteps - 1; i >= 0; i--) glassArchPts.push([rightArchPts[i][0] * 0.96, rightArchPts[i][1] - 0.01]);
    glassArchPts.push([L.halfWinW - 0.03, L.sillY + 0.03]);

    const archGlassGeo = makeBeveledExtrude(glassArchPts, 0.016, 0.002, { axis: 'z', creaseDeg: 45 });
    const archGlass = markNamedPart(makeMesh('window_arch_glass', archGlassGeo, matGlass, false));
    animGroup.add(archGlass);
    archGlassGeo.dispose();

    const mullionH = L.archSpringY - L.sillY + 0.04;
    const centerMullion = markNamedPart(makeMesh(
        'tracery_mullion_center',
        bakeConvexEdgeHighlight(makeRoundedBox(L.mullionW, mullionH, 0.10, 0.010, 1, L.smooth)),
        matTracery
    ));
    centerMullion.position.set(0, L.sillY + mullionH * 0.5, 0);
    animGroup.add(centerMullion);

    const transomBar = makeMesh(
        'tracery_transom',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW - L.jambW * 1.6, 0.056, 0.092, 0.008, 1, L.smooth)),
        matTracery
    );
    transomBar.position.set(0, L.archSpringY, 0);
    animGroup.add(transomBar);

    const paneGeo = makeRoundedBox(L.lancetPaneW, L.lancetPaneH, 0.026, 0.003, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pane = markNamedPart(makeMesh(`lancet_pane_${tag}`, paneGeo, matLeadCore, false));
        pane.position.set(sgn * L.lancetOffsetX, L.lancetBotY + L.lancetPaneH * 0.5, 0);
        animGroup.add(pane);

        mountSurfaceDecal(`lancet_decal_${tag}_front`, pane, matLancetDecal, [L.lancetPaneW * 0.96, L.lancetPaneH * 0.96], {
            face: '+z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal(`lancet_decal_${tag}_back`, pane, matLancetDecal, [L.lancetPaneW * 0.96, L.lancetPaneH * 0.96], {
            face: '-z', surfaceOffset: 0.0045
        });

        const subArchPts = [
            [sgn * (L.mullionW * 0.5), L.archSpringY - 0.01, 0],
            [sgn * L.lancetOffsetX, L.archSpringY + 0.11, 0],
            [sgn * (L.halfWinW - L.jambW), L.archSpringY - 0.01, 0]
        ];
        const subArch = makeMesh(`tracery_subarch_${tag}`, makeTaperedTube(subArchPts, 0.024, 10, 8), matTracery);
        animGroup.add(subArch);
    }
    paneGeo.dispose();

    // Structural Tracery Variants (rose_lancet | trefoil_arch | twin_lancet)
    if (traceryStyle === 'rose_lancet') {
        const roseRingGeo = new THREE.TorusGeometry(L.rRose, 0.032, 8, 24);
        const roseRing = markNamedPart(makeMesh('tracery_rose_ring', roseRingGeo, matTracery));
        roseRing.position.set(0, L.roseCenterY, 0);
        animGroup.add(roseRing);
        roseRingGeo.dispose();

        const roseDiskGeo = new THREE.CylinderGeometry(L.rRose - 0.018, L.rRose - 0.018, 0.028, 20);
        roseDiskGeo.rotateX(Math.PI * 0.5);
        const roseDisk = markNamedPart(makeMesh('rose_pane_core', roseDiskGeo, matLeadCore, false));
        roseDisk.position.set(0, L.roseCenterY, 0);
        animGroup.add(roseDisk);
        roseDiskGeo.dispose();

        const roseDecalD = (L.rRose - 0.024) * 1.82;
        mountSurfaceDecal('rose_decal_front', roseDisk, matRoseDecal, [roseDecalD, roseDecalD], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('rose_decal_back', roseDisk, matRoseDecal, [roseDecalD, roseDecalD], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045
        });

        const hubGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.068, 12);
        hubGeo.rotateX(Math.PI * 0.5);
        const roseHub = makeMesh('tracery_rose_hub', hubGeo, matBrass);
        roseHub.position.set(0, L.roseCenterY, 0);
        animGroup.add(roseHub);
        hubGeo.dispose();
    } else if (traceryStyle === 'trefoil_arch') {
        const lobeCoords = [
            [0, L.roseCenterY + 0.11, 0.115],
            [-0.125, L.roseCenterY - 0.06, 0.105],
            [0.125, L.roseCenterY - 0.06, 0.105]
        ];
        for (let i = 0; i < lobeCoords.length; i++) {
            const [lx, ly, rLobe] = lobeCoords[i];
            const lobeGeo = new THREE.TorusGeometry(rLobe, 0.026, 8, 18);
            const lobe = markNamedPart(makeMesh(`tracery_trefoil_${i + 1}`, lobeGeo, matTracery));
            lobe.position.set(lx, ly, 0);
            animGroup.add(lobe);
            lobeGeo.dispose();
        }
        const trefoilGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));
        const trefoilGem = markNamedPart(makeMesh('tracery_trefoil_gem', trefoilGemGeo, matBrass));
        trefoilGem.position.set(0, L.roseCenterY + 0.01, 0);
        animGroup.add(trefoilGem);
        trefoilGemGeo.dispose();
    } else {
        const mullionExtH = L.archApexY - L.archSpringY - 0.04;
        const upperMullion = markNamedPart(makeMesh(
            'tracery_upper_mullion',
            bakeConvexEdgeHighlight(makeRoundedBox(0.054, mullionExtH, 0.088, 0.008, 1, L.smooth)),
            matTracery
        ));
        upperMullion.position.set(0, L.archSpringY + mullionExtH * 0.5, 0);
        animGroup.add(upperMullion);

        const bossDiamondGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0.13], [0.10, 0], [0, -0.13], [-0.10, 0]], 0.10, 0.010, { axis: 'z', cornerRadius: 0.008 }));
        const bossDiamond = markNamedPart(makeMesh('tracery_diamond_boss', bossDiamondGeo, matBrass));
        bossDiamond.position.set(0, L.roseCenterY + 0.02, 0);
        animGroup.add(bossDiamond);
        bossDiamondGeo.dispose();
    }

    // 4. Tertiary Wrought-Iron Saddle Bars, Ashlar Stone Reliefs & Optional Wall Sconces
    const saddleBarGeo = makeRoundedBox(L.winW - L.jambW * 1.5, 0.018, 0.018, 0.003, 1, 2.4);
    for (let i = 1; i <= 3; i++) {
        const sy = L.lancetBotY + (L.lancetPaneH * i) / 4;
        const barF = makeMesh(`iron_saddle_bar_f_${i}`, saddleBarGeo, matIron);
        barF.position.set(0, sy, 0.036);
        const barB = makeMesh(`iron_saddle_bar_b_${i}`, saddleBarGeo, matIron);
        barB.position.set(0, sy, -0.036);
        animGroup.add(barF, barB);
    }
    saddleBarGeo.dispose();

    const ashlarSpecs = [
        [-0.82, L.dadoH + 0.44, 1],
        [0.81, L.dadoH + 0.92, 1],
        [-0.80, L.archSpringY + 0.18, 1],
        [0.82, L.dadoH + 0.56, -1],
        [-0.81, L.dadoH + 1.24, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.022, 0.006, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zSgn] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ax, ay, zSgn * (L.wallD * 0.5 + 0.008));
        block.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    if (hasSconces) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.22, 0.028, 0.008, 1, L.smooth));
        const armGeo = makeRoundedBox(0.032, 0.032, 0.13, 0.006, 1, L.smooth);
        const cupGeo = new THREE.CylinderGeometry(0.048, 0.034, 0.042, 10);
        const candleGeo = new THREE.CylinderGeometry(0.024, 0.026, 0.12, 10);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.80;
            const sy = L.sillY + 0.88;
            const plateZ = L.wallD * 0.5 + 0.012;

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, plateGeo, matIron));
            plate.position.set(sx, sy, plateZ);

            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
            arm.position.set(sx, sy - 0.03, plateZ + 0.065);

            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(sx, sy + 0.005, plateZ + 0.12);

            const candle = makeMesh(`sconce_candle_${tag}`, candleGeo, matCandle);
            candle.position.set(sx, sy + 0.08, plateZ + 0.12);

            const flame = markNamedPart(makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(sx, sy + 0.175, plateZ + 0.12);

            animGroup.add(plate, arm, cup, candle, flame);
        }
        plateGeo.dispose();
        armGeo.dispose();
        cupGeo.dispose();
        candleGeo.dispose();
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + 0.068, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_gothic_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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