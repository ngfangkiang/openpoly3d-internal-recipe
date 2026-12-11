// Asset: stained_glass_gothic_arch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m modular Gothic stained-glass archway with true two-center ogive spandrels,
// sculpted stone tracery & rose wheel, 512px leaded glass decals, recessed dado, and iron sconces.

export const meta = {
    id: 'stained_glass_gothic_arch',
    name: 'Stained Glass Gothic Arch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'stained_glass_window', 'tiling_wall'],
    sceneTags: ['gothic', 'cathedral', 'arch', 'stained_glass', 'modular', 'wall', 'window', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'obsidian_abbey', 'sandstone_cloister'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        traceryDensity: { type: 'select', group: 'structure', default: 'rose_tracery', options: ['simple_lancet', 'rose_tracery', 'grand_cathedral'] },
        hasIronSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cathedral Rose Arch', values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 3.2, traceryDensity: 'rose_tracery', hasIronSconces: true, nightMode: false } },
        compact_min: { label: 'Simple Cloister Lancet', values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 2.8, traceryDensity: 'simple_lancet', hasIronSconces: false, nightMode: false } },
        grand_max: { label: 'Grand Cathedral Arch', values: { colorway: 'sandstone_cloister', accentColor: '', wallHeight: 3.6, traceryDensity: 'grand_cathedral', hasIronSconces: true, nightMode: false } },
        night_or_state: { label: 'Vesper Candlelight Abbey', values: { colorway: 'obsidian_abbey', accentColor: '#FF9E2C', wallHeight: 3.2, traceryDensity: 'grand_cathedral', hasIronSconces: true, nightMode: true } },
        alt_silhouette: { label: 'Sapphire Obsidian Arch', values: { colorway: 'obsidian_abbey', accentColor: '#38BDF8', wallHeight: 3.4, traceryDensity: 'rose_tracery', hasIronSconces: false, nightMode: false } }
    },
    relatedAssets: ['gothic_buttress_wall', 'cathedral_stone_pillar', 'gothic_iron_chancel_gate', 'vaulted_cloister_ceiling'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_abbey', 'sandstone_cloister'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const traceryDensity = pick(options.traceryDensity, ['simple_lancet', 'rose_tracery', 'grand_cathedral'], 'rose_tracery');
    const hasIronSconces = options.hasIronSconces !== undefined ? Boolean(options.hasIronSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, traceryDensity, hasIronSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_limestone: {
            stone: '#9A978F', trim: '#78746C', darkStone: '#5B5852', iron: '#2F343C', brass: '#D4A24C',
            glassTint: '#8FD3F4', flame: '#FF9E2C', glassPrimary: '#2458B8', glassRuby: '#C82D42', glassGold: '#E8A838', glassEmerald: '#2A8F62'
        },
        obsidian_abbey: {
            stone: '#525763', trim: '#3D424D', darkStone: '#2D313B', iron: '#23272F', brass: '#C79A4B',
            glassTint: '#7DD3FC', flame: '#FF9E2C', glassPrimary: '#3B2F9E', glassRuby: '#B91C4A', glassGold: '#F59E0B', glassEmerald: '#0EA5E9'
        },
        sandstone_cloister: {
            stone: '#C2AA86', trim: '#9B8260', darkStone: '#735F45', iron: '#353432', brass: '#D8A852',
            glassTint: '#A5E1F8', flame: '#FF9E2C', glassPrimary: '#1E64A8', glassRuby: '#C23838', glassGold: '#EAB308', glassEmerald: '#348A55'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const accentHex = resolveHex(accentColor, pal.flame);

    const wallW = 2.0;
    const wallD = 0.36;
    const sillY = 0.72;
    const corniceH = 0.24;
    const corniceY = wallHeight - corniceH;
    const archHalfW = 0.60;
    const pierW = (wallW - archHalfW * 2) * 0.5;
    const apexY = corniceY - 0.14;
    const springY = sillY + (apexY - sillY) * 0.54;
    const archRise = apexY - springY;
    const ogiveR = (archHalfW * archHalfW + archRise * archRise) / (2 * archHalfW);
    const ogiveCx = archHalfW - ogiveR;
    const ogiveThetaMax = Math.atan2(archRise, ogiveR - archHalfW);

    const L = strictLayout({
        wallW,
        wallH: wallHeight,
        wallD,
        sillY,
        corniceH,
        corniceY,
        archHalfW,
        pierW,
        apexY,
        springY,
        archRise,
        ogiveR,
        ogiveCx,
        ogiveThetaMax,
        rColonnette: 0.042,
        rRose: 0.21,
        rMullion: 0.026,
        rLantern: 0.064,
        smoothness: roleProfile.smoothness || 2.5
    });

    const evalOgive = (sgn, t) => {
        const th = t * L.ogiveThetaMax;
        return [sgn * (L.ogiveCx + L.ogiveR * Math.cos(th)), L.springY + L.ogiveR * Math.sin(th)];
    };

    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_gothic_plinth', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.86, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_gothic_glass', 'glass_clear', {
        color: pal.glassTint, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matFlame = makeMat('mat_gothic_flame', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.32,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const glassW = L.archHalfW * 2 - 0.02;
    const glassH = L.apexY - L.sillY - 0.01;
    const matStainedDecal = makeCanvasDecal('mat_stained_glass_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const toPxX = (mx) => ((mx / (glassW * 0.5)) * 0.5 + 0.5) * w;
        const toPxY = (my) => (1 - (my - L.sillY) / glassH) * h;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(toPxX(-L.archHalfW + 0.01), toPxY(L.sillY));
        ctx.lineTo(toPxX(-L.archHalfW + 0.01), toPxY(L.springY));
        const steps = 20;
        for (let i = 1; i <= steps; i++) {
            const p = evalOgive(-1, i / steps);
            ctx.lineTo(toPxX(p[0]), toPxY(p[1]));
        }
        for (let i = steps - 1; i >= 0; i--) {
            const p = evalOgive(1, i / steps);
            ctx.lineTo(toPxX(p[0]), toPxY(p[1]));
        }
        ctx.lineTo(toPxX(L.archHalfW - 0.01), toPxY(L.sillY));
        ctx.closePath();
        ctx.clip();

        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        bgGrad.addColorStop(0.0, pal.glassPrimary);
        bgGrad.addColorStop(0.45, '#1D3E78');
        bgGrad.addColorStop(1.0, '#162A52');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        const cols = traceryDensity === 'simple_lancet' ? 6 : 9;
        const rows = 16;
        const cellW = w / cols;
        const cellH = h / rows;
        const jewelColors = [pal.glassPrimary, pal.glassRuby, pal.glassGold, pal.glassEmerald, accentHex];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cx = (c + 0.5) * cellW;
                const cy = (r + 0.5) * cellH;
                const idx = (r * 3 + Math.abs(c - Math.floor(cols * 0.5)) * 2) % jewelColors.length;
                ctx.fillStyle = jewelColors[idx];
                ctx.beginPath();
                ctx.moveTo(cx, cy - cellH * 0.46);
                ctx.lineTo(cx + cellW * 0.46, cy);
                ctx.lineTo(cx, cy + cellH * 0.46);
                ctx.lineTo(cx - cellW * 0.46, cy);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = '#181C24';
                ctx.lineWidth = 3.2;
                ctx.stroke();
            }
        }

        const roseCy = toPxY(L.springY + L.archRise * 0.38);
        const roseCx = w * 0.5;
        const rosePxR = (L.rRose / (glassW * 0.5)) * (w * 0.5) * 0.96;
        ctx.fillStyle = '#141923';
        ctx.beginPath();
        ctx.arc(roseCx, roseCy, rosePxR * 1.06, 0, Math.PI * 2);
        ctx.fill();

        const petals = traceryDensity === 'grand_cathedral' ? 12 : 8;
        for (let i = 0; i < petals; i++) {
            const a0 = (i / petals) * Math.PI * 2;
            const a1 = ((i + 1) / petals) * Math.PI * 2;
            ctx.fillStyle = i % 2 === 0 ? pal.glassRuby : pal.glassGold;
            ctx.beginPath();
            ctx.moveTo(roseCx, roseCy);
            ctx.arc(roseCx, roseCy, rosePxR * 0.94, a0, a1);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#181C24';
            ctx.lineWidth = 4;
            ctx.stroke();
        }
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.arc(roseCx, roseCy, rosePxR * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#181C24';
        ctx.lineWidth = 4.5;
        ctx.stroke();

        ctx.strokeStyle = '#141820';
        ctx.lineWidth = 10;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.restore();
    }, {
        size: 512, roughness: 0.14, metalness: 0.12, transparent: true, alphaTest: 0.35,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.14,
        nightEmissive: accentHex, nightEmissiveIntensity: 0.52, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const aHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_gothic_plinth) matByName.mat_gothic_plinth.color.set(p.darkStone);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_glass) matByName.mat_gothic_glass.color.set(p.glassTint);
        if (matByName.mat_gothic_flame) {
            matByName.mat_gothic_flame.color.set(aHex);
            setDayEmissive(matByName.mat_gothic_flame, aHex, 0.32);
            setNightEmissive(matByName.mat_gothic_flame, aHex, 1.55);
        }
        if (matByName.mat_stained_glass_decal) {
            setDayEmissive(matByName.mat_stained_glass_decal, aHex, 0.14);
            setNightEmissive(matByName.mat_stained_glass_decal, aHex, 0.52);
        }
    });

    // 1. Primary 2.000m Grid-Locked Masonry: Dado Base, Side Piers, Cornice (flatAxes: ['x'])
    const dadoBase = markNamedPart(makeMesh(
        'arch_dado_base',
        makeRoundedBox(L.wallW, L.sillY, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    dadoBase.position.set(0, L.sillY * 0.5, 0);
    animGroup.add(dadoBase);

    const plinthStrip = markNamedPart(makeMesh(
        'arch_plinth_strip',
        makeRoundedBox(L.wallW - 0.008, 0.16, L.wallD + 0.056, 0.012, 1, L.smoothness),
        matDarkStone
    ));
    plinthStrip.position.set(0, 0.08, 0);
    animGroup.add(plinthStrip);

    const pierH = L.corniceY - L.sillY;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`arch_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5), L.sillY + pierH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'arch_cornice_cap',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.068, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const dentilGeo = makeRoundedBox(0.11, 0.055, L.wallD + 0.092, 0.006, 1, 2.6);
    for (let i = 0; i < 7; i++) {
        const dx = -0.81 + i * 0.27;
        const dentil = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, matDarkStone);
        dentil.position.set(dx, L.corniceY + 0.04, 0);
        animGroup.add(dentil);
    }
    dentilGeo.dispose();

    // 2. Pointed Gothic Ogive Spandrels & Hood Molding (Inset 10mm in Z from piers -> zero Z-fighting)
    const spandrelH = L.corniceY - L.springY;
    const spandrelSteps = 12;
    const spandrelPtsR = [[L.archHalfW, 0], [L.archHalfW, spandrelH], [0, spandrelH], [0, L.archRise]];
    for (let i = spandrelSteps - 1; i >= 1; i--) {
        const p = evalOgive(1, i / spandrelSteps);
        spandrelPtsR.push([p[0], p[1] - L.springY]);
    }
    const spandrelPtsL = [[0, L.archRise], [0, spandrelH], [-L.archHalfW, spandrelH], [-L.archHalfW, 0]];
    for (let i = 1; i <= spandrelSteps - 1; i++) {
        const p = evalOgive(-1, i / spandrelSteps);
        spandrelPtsL.push([p[0], p[1] - L.springY]);
    }

    const spandrelRGeo = makeBeveledExtrude(spandrelPtsR, L.wallD - 0.020, 0.005, { axis: 'z', bevelSegments: 1 });
    const spandrelLGeo = makeBeveledExtrude(spandrelPtsL, L.wallD - 0.020, 0.005, { axis: 'z', bevelSegments: 1 });
    const spandrelR = markNamedPart(makeMesh('arch_spandrel_l', spandrelRGeo, matStone));
    const spandrelL = markNamedPart(makeMesh('arch_spandrel_r', spandrelLGeo, matStone));
    spandrelR.position.set(0, L.springY, 0);
    spandrelL.position.set(0, L.springY, 0);
    animGroup.add(spandrelR, spandrelL);
    spandrelRGeo.dispose();
    spandrelLGeo.dispose();

    for (const zSgn of [1, -1]) {
        const fTag = zSgn > 0 ? 'front' : 'back';
        const zMolding = zSgn * (L.wallD * 0.5 + 0.018);
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const ribPts = [];
            for (let i = 0; i <= 14; i++) {
                const p = evalOgive(sgn, i / 14);
                ribPts.push([p[0] * 1.03, p[1], zMolding]);
            }
            const hoodGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, 0.036, 16, 8, { profile: 'd_trim', normalHint: [0, 0, zSgn] }));
            const hood = markNamedPart(makeMesh(`arch_hood_mold_${fTag}_${sTag}`, hoodGeo, matTrim));
            animGroup.add(hood);
            hoodGeo.dispose();
        }
    }

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.085, 0.11], [0.085, 0.11], [0.055, -0.10], [-0.055, -0.10]],
        L.wallD + 0.085, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('arch_apex_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.apexY + 0.02, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // 3. Stepped Gothic Sill, Recessed Dado Blind-Arcades & Buttress Pilasters (Front & Back)
    const sillLedge = markNamedPart(makeMesh(
        'arch_window_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.archHalfW * 2 + 0.12, 0.072, L.wallD + 0.11, 0.012, 1, L.smoothness)),
        matTrim
    ));
    sillLedge.position.set(0, L.sillY + 0.018, 0);
    animGroup.add(sillLedge);

    for (const zSgn of [1, -1]) {
        const fTag = zSgn > 0 ? 'front' : 'back';
        const dadoRecess = makeMesh(
            `dado_blind_arcade_${fTag}`,
            makeRecessedPanel(1.16, 0.36, 0.044, 0.055, 0.026, 0.008, { upAxis: zSgn > 0 ? '+z' : '-z' }),
            matDarkStone
        );
        dadoRecess.position.set(0, 0.42, zSgn * (L.wallD * 0.5 + 0.016));
        animGroup.add(dadoRecess);

        const mullionDado = makeMesh(`dado_divider_${fTag}`, makeRoundedBox(0.055, 0.28, 0.032, 0.006, 1, 2.5), matTrim);
        mullionDado.position.set(0, 0.42, zSgn * (L.wallD * 0.5 + 0.024));
        animGroup.add(mullionDado);
    }

    const buttressH = L.corniceY - 0.16;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, buttressH, L.wallD + 0.09, 0.014, 1, L.smoothness));
    const buttressCapGeo = makeBeveledExtrude([[-0.105, 0], [0.105, 0], [0.068, 0.11], [-0.068, 0.11]], L.wallD + 0.11, 0.008, { axis: 'z', cornerRadius: 0.008 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * 0.84;
        const buttress = markNamedPart(makeMesh(`arch_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(bx, 0.16 + buttressH * 0.5, 0);
        animGroup.add(buttress);

        const cap = makeMesh(`arch_buttress_cap_${tag}`, buttressCapGeo, matDarkStone);
        cap.position.set(bx, L.springY - 0.12, 0);
        animGroup.add(cap);
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    // 4. Clustered Jamb Colonnettes with Watertight Lathe Capitals & Bases
    const colH = L.springY - L.sillY - 0.04;
    const colShaftGeo = makeLatheProfile([
        [0, 0], [L.rColonnette * 1.45, 0], [L.rColonnette * 1.45, 0.055],
        [L.rColonnette * 1.15, 0.09], [L.rColonnette, 0.12],
        [L.rColonnette, colH - 0.12], [L.rColonnette * 1.25, colH - 0.07],
        [L.rColonnette * 1.55, colH - 0.02], [L.rColonnette * 1.55, colH], [0, colH]
    ], 12);
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        for (const zSgn of [1, -1]) {
            const fTag = zSgn > 0 ? 'f' : 'b';
            const col = makeMesh(`jamb_colonnette_${sTag}_${fTag}`, colShaftGeo, matTrim);
            col.position.set(sgn * (L.archHalfW - 0.025), L.sillY + 0.04, zSgn * 0.105);
            animGroup.add(col);
        }
    }
    colShaftGeo.dispose();

    // 5. Pointed Stained Glass Carrier Slab + 512px Leaded Stained Glass Decals (Front & Back)
    const archPts = [[-L.archHalfW + 0.01, 0], [L.archHalfW - 0.01, 0]];
    for (let i = 0; i <= 14; i++) {
        const p = evalOgive(1, i / 14);
        archPts.push([p[0] * 0.985, p[1] - L.sillY]);
    }
    for (let i = 13; i >= 0; i--) {
        const p = evalOgive(-1, i / 14);
        archPts.push([p[0] * 0.985, p[1] - L.sillY]);
    }
    const carrierGeo = makeBeveledExtrude(archPts, 0.018, 0.001, { axis: 'z', bevelSegments: 1 });
    const glassCarrier = markNamedPart(makeMesh('stained_glass_carrier', carrierGeo, matIron));
    glassCarrier.position.set(0, L.sillY, 0);
    animGroup.add(glassCarrier);
    carrierGeo.dispose();

    mountSurfaceDecal('stained_glass_front', glassCarrier, matStainedDecal, [glassW, glassH], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: false
    });
    mountSurfaceDecal('stained_glass_back', glassCarrier, matStainedDecal, [glassW, glassH], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: false
    });

    // 6. 3D Sculpted Stone Tracery & Rose Wheel (Driven by traceryDensity structure knob)
    const transomY = L.sillY + (L.springY - L.sillY) * 0.56;
    const transom = markNamedPart(makeMesh('tracery_transom', makeRoundedBox(L.archHalfW * 2 - 0.02, 0.056, 0.11, 0.008, 1, 2.5), matTrim));
    transom.position.set(0, transomY, 0);
    animGroup.add(transom);

    if (traceryDensity === 'simple_lancet') {
        const centerMulH = L.apexY - L.sillY - 0.08;
        const centerMul = markNamedPart(makeMesh('tracery_mullion_center', makeRoundedBox(0.054, centerMulH, 0.105, 0.008, 1, 2.5), matTrim));
        centerMul.position.set(0, L.sillY + centerMulH * 0.5, 0);
        animGroup.add(centerMul);

        const tieBar = makeMesh('tracery_iron_tie', makeRoundedBox(L.archHalfW * 2 - 0.04, 0.022, 0.052, 0.004, 1, 2.4), matIron);
        tieBar.position.set(0, L.springY, 0);
        animGroup.add(tieBar);
    } else {
        const roseCenterY = L.springY + L.archRise * 0.38;
        const mulTopY = roseCenterY - L.rRose + 0.02;
        const mulH = mulTopY - L.sillY;
        const mulGeo = makeRoundedBox(0.048, mulH, 0.105, 0.008, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const m = markNamedPart(makeMesh(`tracery_mullion_${sgn > 0 ? 'l' : 'r'}`, mulGeo, matTrim));
            m.position.set(sgn * 0.21, L.sillY + mulH * 0.5, 0);
            animGroup.add(m);
        }
        mulGeo.dispose();

        const rosePts = [];
        const roseSegs = 20;
        for (let i = 0; i <= roseSegs; i++) {
            const ang = (i / roseSegs) * Math.PI * 2;
            rosePts.push([Math.cos(ang) * L.rRose, roseCenterY + Math.sin(ang) * L.rRose, 0]);
        }
        const roseRingGeo = makeTaperedTube(rosePts, L.rMullion * 1.15, 24, 8, { closed: true });
        const roseRing = markNamedPart(makeMesh('tracery_rose_ring', roseRingGeo, matTrim));
        animGroup.add(roseRing);
        roseRingGeo.dispose();

        const spokeCount = traceryDensity === 'grand_cathedral' ? 12 : 6;
        const spokeGeo = makeRoundedBox(0.022, L.rRose * 1.88, 0.072, 0.004, 1, 2.4);
        for (let i = 0; i < spokeCount / 2; i++) {
            const spoke = makeMesh(`tracery_rose_spoke_${i + 1}`, spokeGeo, matTrim);
            spoke.position.set(0, roseCenterY, 0);
            spoke.rotation.z = (i / (spokeCount / 2)) * Math.PI;
            animGroup.add(spoke);
        }
        spokeGeo.dispose();

        const bossGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 1));
        const roseBoss = markNamedPart(makeMesh('tracery_rose_boss', bossGeo, matBrass));
        roseBoss.position.set(0, roseCenterY, 0);
        roseBoss.scale.set(1.0, 1.0, 1.4);
        animGroup.add(roseBoss);
        bossGeo.dispose();

        if (traceryDensity === 'grand_cathedral') {
            for (const sgn of [-1, 1]) {
                const subPts = [
                    [sgn * 0.21, L.springY - 0.04, 0],
                    [sgn * 0.36, L.springY + 0.14, 0],
                    [sgn * 0.56, L.springY - 0.02, 0]
                ];
                const subGeo = makeTaperedTube(subPts, 0.022, 10, 6);
                const subArch = makeMesh(`tracery_sub_arch_${sgn > 0 ? 'l' : 'r'}`, subGeo, matTrim);
                animGroup.add(subArch);
                subGeo.dispose();

                const spireGeo = makeLatheProfile([
                    [0, 0], [0.068, 0], [0.055, 0.14], [0.022, 0.32], [0, 0.38]
                ], 6);
                const spire = makeMesh(`buttress_pinnacle_${sgn > 0 ? 'l' : 'r'}`, spireGeo, matTrim);
                spire.position.set(sgn * 0.84, L.springY - 0.02, L.wallD * 0.5 + 0.045);
                animGroup.add(spire);
                spireGeo.dispose();
            }
            const quatRing = makeMesh('tracery_center_collar', new THREE.TorusGeometry(0.085, 0.016, 6, 12), matBrass);
            quatRing.position.set(0, transomY + 0.16, 0);
            animGroup.add(quatRing);
        }
    }

    // 7. Optional Gothic Wrought-Iron Wall Sconces (Structure Knob)
    if (hasIronSconces) {
        const lanternCageGeo = makeLatheProfile([
            [0, 0], [0.036, 0], [L.rLantern, 0.05], [L.rLantern * 1.08, 0.17],
            [0.045, 0.23], [0.018, 0.29], [0, 0.31]
        ], 6);
        const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.78, L.rLantern * 0.66, 0.12, 6);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.84;
            const sy = 1.62;
            const sz = L.wallD * 0.5 + 0.045;

            const backplate = makeMesh(`sconce_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.24, 0.026, 0.008, 1, 2.6)), matIron);
            backplate.position.set(sx, sy, sz);
            animGroup.add(backplate);

            const armPts = [[sx, sy - 0.05, sz], [sx, sy - 0.02, sz + 0.09], [sx, sy + 0.03, sz + 0.14]];
            const armGeo = makeTaperedTube(armPts, 0.014, 8, 6);
            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
            animGroup.add(arm);
            armGeo.dispose();

            const cage = markNamedPart(makeMesh(`sconce_lantern_${tag}`, lanternCageGeo, matIron));
            cage.position.set(sx, sy + 0.02, sz + 0.14);
            animGroup.add(cage);

            const glassPane = makeMesh(`sconce_glass_${tag}`, lanternGlassGeo, matGlass, false);
            glassPane.position.set(sx, sy + 0.13, sz + 0.14);
            animGroup.add(glassPane);

            const flame = markNamedPart(makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(sx, sy + 0.13, sz + 0.14);
            animGroup.add(flame);
        }
        lanternCageGeo.dispose();
        lanternGlassGeo.dispose();
        flameGeo.dispose();
    }

    // 8. Ashlar Stone Relief Blocks (Asymmetric Anti-Tiling Rhythm, Front & Back)
    const ashlarSpecs = [
        [-0.74, 1.08, L.wallD * 0.5 + 0.008],
        [0.74, 2.18, L.wallD * 0.5 + 0.008],
        [-0.76, 1.92, -(L.wallD * 0.5 + 0.008)],
        [0.75, 1.18, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.16, 0.11, 0.018, 0.006, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const block = makeMesh(`arch_ashlar_relief_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + 0.056, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_gothic_arch_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}