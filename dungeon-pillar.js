// Asset: dungeon_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular dungeon pillar bay with fluted/banded/monolith shafts, iron chains & torch sconces.

export const meta = {
    id: 'dungeon_pillar',
    name: 'Dungeon Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'load_bearing_column', 'tiling_wall'],
    sceneTags: ['dungeon', 'pillar', 'column', 'modular', 'arch', 'fantasy', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_vault', 'sandstone_ruin', 'mossy_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        shaftStyle: { type: 'select', group: 'structure', default: 'fluted_octagonal', options: ['fluted_octagonal', 'banded_square', 'cracked_monolith'] },
        hasTorchSconces: { type: 'boolean', group: 'structure', default: true },
        hasIronChains: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Runic Pillar',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, shaftStyle: 'fluted_octagonal', hasTorchSconces: true, hasIronChains: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Pillar',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, shaftStyle: 'banded_square', hasTorchSconces: false, hasIronChains: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Catacomb Column',
            values: { colorway: 'sandstone_ruin', accentColor: '#FF9E2C', wallHeight: 3.4, shaftStyle: 'fluted_octagonal', hasTorchSconces: true, hasIronChains: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Obsidian Sanctum',
            values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', wallHeight: 3.0, shaftStyle: 'banded_square', hasTorchSconces: true, hasIronChains: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Cracked Monolith',
            values: { colorway: 'mossy_catacomb', accentColor: '#3FB950', wallHeight: 3.2, shaftStyle: 'cracked_monolith', hasTorchSconces: true, hasIronChains: false, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_arch_wall', 'dungeon_stone_floor', 'dungeon_iron_brazier', 'dungeon_portcullis_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_vault', 'sandstone_ruin', 'mossy_catacomb'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const shaftStyle = pick(options.shaftStyle, ['fluted_octagonal', 'banded_square', 'cracked_monolith'], 'fluted_octagonal');
    const hasTorchSconces = options.hasTorchSconces !== undefined ? Boolean(options.hasTorchSconces) : true;
    const hasIronChains = options.hasIronChains !== undefined ? Boolean(options.hasIronChains) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, shaftStyle, hasTorchSconces, hasIronChains, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6E7785', trim: '#4B5360', accentStone: '#5B6472', iron: '#343A44', brass: '#C99A48', flame: '#FF9E2C', rune: '#00E5FF' },
        obsidian_vault: { stone: '#3E434F', trim: '#2A2E38', accentStone: '#4D5363', iron: '#282D36', brass: '#D4A24C', flame: '#00E5FF', rune: '#00E5FF' },
        sandstone_ruin: { stone: '#C6AA80', trim: '#927855', accentStone: '#AE9168', iron: '#3D3B38', brass: '#D4A24C', flame: '#FF9E2C', rune: '#FF9E2C' },
        mossy_catacomb: { stone: '#637167', trim: '#46544B', accentStone: '#4B6B4E', iron: '#30363C', brass: '#B8954A', flame: '#3FB950', rune: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);
    const runeHex = resolveHex(accentColor, pal.rune);

    const curbH = 0.18;
    const plinthLowH = 0.24;
    const plinthUpH = 0.16;
    const baseTorusH = 0.12;
    const lintelH = 0.24;
    const corniceH = 0.08;
    const abacusH = 0.14;
    const capitalH = 0.22;

    const shaftBotY = curbH + plinthLowH + plinthUpH + baseTorusH - 0.036;
    const shaftTopY = wallHeight - lintelH - corniceH - abacusH - capitalH + 0.036;
    const shaftH = Math.max(1.1, shaftTopY - shaftBotY);

    const L = strictLayout({
        bayW: 2.0,
        wallH: wallHeight,
        curbH,
        curbD: 0.78,
        plinthLowW: 0.74,
        plinthLowH,
        plinthUpW: 0.64,
        plinthUpH,
        baseTorusH,
        shaftBotY,
        shaftTopY,
        shaftH,
        shaftMidY: shaftBotY + shaftH * 0.5,
        rShaft: 0.26,
        capitalH,
        abacusW: 0.74,
        abacusH,
        corniceW: 1.984,
        corniceH,
        corniceD: 0.68,
        lintelH,
        lintelD: 0.62,
        rMedallion: 0.135
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_pillar_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matAccentStone = makeMat('mat_pillar_accent_stone', 'stone_mineral', {
        color: pal.accentStone,
        roughness: 0.86,
        metalness: 0.03,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_pillar_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_pillar_brass', 'secondary_trim', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matFlame = makeMat('mat_pillar_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_pillar_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        const rIn = w * 0.29;

        ctx.fillStyle = '#2A2F38';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.042;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut - w * 0.03, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.026;
        ctx.beginPath();
        ctx.arc(cx, cy, rIn, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.028;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(0, -rIn * 0.85);
        ctx.lineTo(rIn * 0.62, 0);
        ctx.lineTo(0, rIn * 0.85);
        ctx.lineTo(-rIn * 0.62, 0);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, -rIn * 0.96);
        ctx.lineTo(0, rIn * 0.96);
        ctx.moveTo(-rIn * 0.45, -rIn * 0.32);
        ctx.lineTo(rIn * 0.45, -rIn * 0.32);
        ctx.moveTo(-rIn * 0.45, rIn * 0.32);
        ctx.lineTo(rIn * 0.45, rIn * 0.32);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.fillStyle = pal.brass;
            ctx.beginPath();
            ctx.arc(Math.cos(ang) * (rOut - w * 0.095), Math.sin(ang) * (rOut - w * 0.095), w * 0.018, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.48,
        metalness: 0.18,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_accent_stone) matByName.mat_pillar_accent_stone.color.set(p.accentStone);
        if (matByName.mat_pillar_iron) matByName.mat_pillar_iron.color.set(p.iron);
        if (matByName.mat_pillar_brass) matByName.mat_pillar_brass.color.set(p.brass);
        if (matByName.mat_pillar_flame) {
            matByName.mat_pillar_flame.color.set(f);
            setDayEmissive(matByName.mat_pillar_flame, f, 0.38);
            setNightEmissive(matByName.mat_pillar_flame, f, 1.65);
        }
        if (matByName.mat_pillar_rune_decal) {
            setDayEmissive(matByName.mat_pillar_rune_decal, r, 0.12);
            setNightEmissive(matByName.mat_pillar_rune_decal, r, 0.95);
        }
    });

    // 1. Seamless 2.000m Base Curb & Stepped Plinth
    const curbBase = markNamedPart(makeMesh(
        'pillar_curb_base',
        makeRoundedBox(L.bayW, L.curbH, L.curbD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    curbBase.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbBase);

    const plinthLowY = L.curbH - 0.012 + L.plinthLowH * 0.5;
    const plinthLower = markNamedPart(makeMesh(
        'pillar_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthLowW, L.plinthLowH, L.plinthLowW, 0.016, 2, smooth)),
        matStone
    ));
    plinthLower.position.set(0, plinthLowY, 0);
    animGroup.add(plinthLower);

    const plinthUpY = L.curbH - 0.012 + L.plinthLowH - 0.012 + L.plinthUpH * 0.5;
    const plinthUpper = markNamedPart(makeMesh(
        'pillar_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthUpW, L.plinthUpH, L.plinthUpW, 0.014, { segments: 2, smoothness: smooth, taper: 0.88 })),
        matTrim
    ));
    plinthUpper.position.set(0, plinthUpY, 0);
    animGroup.add(plinthUpper);

    const baseTorusGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.31, 0],
        [0.325, L.baseTorusH * 0.34],
        [0.295, L.baseTorusH * 0.68],
        [0.275, L.baseTorusH],
        [0, L.baseTorusH]
    ], 16));
    const baseTorus = markNamedPart(makeMesh('pillar_base_torus', baseTorusGeo, matAccentStone));
    baseTorus.position.set(0, L.shaftBotY - L.baseTorusH + 0.012, 0);
    animGroup.add(baseTorus);
    baseTorusGeo.dispose();

    // 2. Central Column Shaft (Structural Variation)
    let shaftCore;
    if (shaftStyle === 'fluted_octagonal') {
        const shaftGeo = makeLatheProfile([
            [0, 0],
            [L.rShaft * 1.02, 0],
            [L.rShaft * 1.05, L.shaftH * 0.32],
            [L.rShaft * 1.00, L.shaftH * 0.68],
            [L.rShaft * 0.94, L.shaftH],
            [0, L.shaftH]
        ], 8);
        shaftCore = markNamedPart(makeMesh('pillar_shaft_core', shaftGeo, matStone));
        shaftCore.position.set(0, L.shaftBotY, 0);
        animGroup.add(shaftCore);
        shaftGeo.dispose();

        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.shaftH - 0.08, 0.044, 0.010, 1, smooth));
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 + Math.PI / 8;
            const rib = makeMesh(`pillar_flute_rib_${i + 1}`, ribGeo, matAccentStone);
            rib.position.set(Math.sin(ang) * (L.rShaft * 0.96), L.shaftMidY, Math.cos(ang) * (L.rShaft * 0.96));
            rib.rotation.y = ang;
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rShaft * 1.14, 0],
            [L.rShaft * 1.18, 0.055],
            [L.rShaft * 1.14, 0.11],
            [0, 0.11]
        ], 12));
        const midRing = markNamedPart(makeMesh('pillar_shaft_mid_ring', midRingGeo, matTrim));
        midRing.position.set(0, L.shaftMidY - 0.055, 0);
        animGroup.add(midRing);
        midRingGeo.dispose();
    } else if (shaftStyle === 'banded_square') {
        const sqW = L.rShaft * 1.88;
        shaftCore = markNamedPart(makeMesh(
            'pillar_shaft_core',
            makeRoundedBox(sqW, L.shaftH, sqW, 0.018, { segments: 2, smoothness: smooth, taper: 0.95 }),
            matStone
        ));
        shaftCore.position.set(0, L.shaftMidY, 0);
        animGroup.add(shaftCore);

        const recessGeo = makeRecessedPanel(sqW * 0.64, L.shaftH * 0.72, 0.052, 0.042, 0.028, 0.008);
        const faceDirs = [
            { tag: 'f', pos: [0, L.shaftMidY, sqW * 0.5 - 0.006], rotY: 0 },
            { tag: 'b', pos: [0, L.shaftMidY, -sqW * 0.5 + 0.006], rotY: Math.PI },
            { tag: 'l', pos: [sqW * 0.5 - 0.006, L.shaftMidY, 0], rotY: Math.PI * 0.5 },
            { tag: 'r', pos: [-sqW * 0.5 + 0.006, L.shaftMidY, 0], rotY: -Math.PI * 0.5 }
        ];
        for (const fd of faceDirs) {
            const panel = makeMesh(`pillar_shaft_panel_${fd.tag}`, recessGeo, matAccentStone);
            panel.position.set(fd.pos[0], fd.pos[1], fd.pos[2]);
            panel.rotation.y = fd.rotY;
            animGroup.add(panel);
        }
        recessGeo.dispose();

        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(sqW + 0.08, 0.095, sqW + 0.08, 0.012, 1, smooth));
        for (let b = 0; b < 3; b++) {
            const frac = 0.22 + b * 0.28;
            const band = makeMesh(`pillar_shaft_band_${b + 1}`, bandGeo, matTrim);
            band.position.set(0, L.shaftBotY + L.shaftH * frac, 0);
            animGroup.add(band);
        }
        bandGeo.dispose();

        const buttressGeo = makeRoundedBox(0.085, L.shaftH - 0.06, 0.085, 0.012, 1, smooth);
        let ci = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                ci += 1;
                const rib = makeMesh(`pillar_corner_rib_${ci}`, buttressGeo, matTrim);
                rib.position.set(sx * (sqW * 0.46), L.shaftMidY, sz * (sqW * 0.46));
                animGroup.add(rib);
            }
        }
        buttressGeo.dispose();
    } else {
        const drumCount = 5;
        const drumH = (L.shaftH + 0.04) / drumCount;
        const baseCoreGeo = makeLatheProfile([
            [0, 0],
            [L.rShaft * 0.86, 0],
            [L.rShaft * 0.82, L.shaftH],
            [0, L.shaftH]
        ], 8);
        shaftCore = markNamedPart(makeMesh('pillar_shaft_core', baseCoreGeo, matTrim));
        shaftCore.position.set(0, L.shaftBotY, 0);
        animGroup.add(shaftCore);
        baseCoreGeo.dispose();

        for (let i = 0; i < drumCount; i++) {
            const t = i / (drumCount - 1);
            const rDrum = L.rShaft * (1.06 - t * 0.10);
            const rawDrum = makeLatheProfile([
                [0, 0],
                [rDrum, 0],
                [rDrum * 1.03, drumH * 0.5],
                [rDrum * 0.98, drumH],
                [0, drumH]
            ], 8);
            const drumGeo = bakeConvexEdgeHighlight(makeFaceted(rawDrum));
            const drum = makeMesh(`pillar_monolith_drum_${i + 1}`, drumGeo, i % 2 === 0 ? matStone : matAccentStone);
            drum.position.set((rand() - 0.5) * 0.018, L.shaftBotY + i * (drumH - 0.008), (rand() - 0.5) * 0.018);
            drum.rotation.set((rand() - 0.5) * 0.03, (i * Math.PI) / 8 + (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.03);
            animGroup.add(drum);
            drumGeo.dispose();
        }

        const wedgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
            [-0.14, 0], [0.14, 0.04], [0.09, 0.24], [-0.11, 0.18]
        ], 0.12, 0.010, { axis: 'z', cornerRadius: 0.008 })));
        for (const [wi, wx, wy, wz, ry] of [
            [1, 0.26, L.curbH + 0.12, 0.24, 0.45],
            [2, -0.28, L.curbH + 0.10, -0.22, -2.35],
            [3, 0.21, L.shaftMidY + 0.18, 0.20, 0.65]
        ]) {
            const wedge = makeMesh(`pillar_fracture_stone_${wi}`, wedgeGeo, matAccentStone);
            wedge.position.set(wx, wy, wz);
            wedge.rotation.y = ry;
            animGroup.add(wedge);
        }
        wedgeGeo.dispose();
    }

    // 3. Sculpted Capital, Volute Bosses & Abacus
    const capBotY = L.shaftTopY - 0.012;
    const echinusGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 0.96, 0],
        [L.rShaft * 1.12, L.capitalH * 0.35],
        [L.rShaft * 1.38, L.capitalH * 0.82],
        [L.rShaft * 1.44, L.capitalH],
        [0, L.capitalH]
    ], 12));
    const echinus = markNamedPart(makeMesh('pillar_capital_echinus', echinusGeo, matAccentStone));
    echinus.position.set(0, capBotY, 0);
    animGroup.add(echinus);
    echinusGeo.dispose();

    const abacusY = L.wallH - L.lintelH - L.corniceH - L.abacusH * 0.5 + 0.024;
    const abacus = markNamedPart(makeMesh(
        'pillar_capital_abacus',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.014, 2, smooth)),
        matTrim
    ));
    abacus.position.set(0, abacusY, 0);
    animGroup.add(abacus);

    const voluteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.08, -0.09], [0.08, -0.09], [0.10, 0.05], [0.03, 0.10], [-0.08, 0.06]
    ], 0.10, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    let vi = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            vi += 1;
            const vol = makeMesh(`pillar_capital_volute_${vi}`, voluteGeo, matStone);
            vol.position.set(sx * (L.abacusW * 0.41), abacusY - L.abacusH * 0.52, sz * (L.abacusW * 0.41));
            vol.rotation.y = Math.atan2(sx, sz);
            animGroup.add(vol);
        }
    }
    voluteGeo.dispose();

    // 4. Seamless 2.000m Top Lintel, Stepped Cornice & Side Corbels
    const lintelBeam = markNamedPart(makeMesh(
        'pillar_lintel_beam',
        makeRoundedBox(L.bayW, L.lintelH, L.lintelD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    lintelBeam.position.set(0, L.wallH - L.lintelH * 0.5, 0);
    animGroup.add(lintelBeam);

    const lintelCornice = markNamedPart(makeMesh(
        'pillar_lintel_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.012, 1, smooth)),
        matTrim
    ));
    lintelCornice.position.set(0, L.wallH - L.lintelH - L.corniceH * 0.5 + 0.012, 0);
    animGroup.add(lintelCornice);

    const topCap = makeMesh(
        'pillar_lintel_top_cap',
        makeRoundedBox(1.86, 0.024, 0.44, 0.008, 1, smooth),
        matAccentStone
    );
    topCap.position.set(0, L.wallH - 0.004, 0);
    animGroup.add(topCap);

    const corbelPts = [
        [0, 0], [0.54, 0], [0.54, -0.10], [0.34, -0.16], [0.16, -0.32], [0, -0.38]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.34, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = markNamedPart(makeMesh(`pillar_corbel_${tag}`, corbelGeo, matTrim));
        corbel.position.set(sgn * 0.34, L.wallH - L.lintelH - L.corniceH + 0.018, 0);
        if (sgn < 0) corbel.rotation.y = Math.PI;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 5. Front & Back Runic Medallions + 512px Decals (4-View Polish)
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMedallion, 0],
        [L.rMedallion * 0.94, 0.036],
        [0, 0.036]
    ], 16));
    const medZ = L.rShaft + 0.024;
    const medY = L.shaftTopY - 0.24;
    for (const [mTag, zSgn, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const med = markNamedPart(makeMesh(`pillar_medallion_${mTag}`, medGeo, matBrass));
        med.position.set(0, medY, zSgn * medZ);
        med.rotation.x = zSgn * Math.PI * 0.5;
        animGroup.add(med);

        mountSurfaceDecal(`pillar_rune_decal_${mTag}`, med, matRuneDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
            face,
            shape: 'circle',
            surfaceOffset: 0.0045
        });
    }
    medGeo.dispose();

    // 6. Anti-Tiling Ashlar Relief Stones (Inboard of |x| <= 0.85m)
    const ashlarSpecs = [
        [-0.72, L.wallH - L.lintelH * 0.52, L.lintelD * 0.5 + 0.008, 0.26, 0.12],
        [0.68, L.wallH - L.lintelH * 0.48, -L.lintelD * 0.5 - 0.008, 0.28, 0.11],
        [0.74, L.curbH * 0.54, L.curbD * 0.5 + 0.008, 0.24, 0.10],
        [-0.70, L.curbH * 0.50, -L.curbD * 0.5 - 0.008, 0.26, 0.10]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.022, 0.006, 1, smooth);
        const aMesh = makeMesh(`pillar_ashlar_${i + 1}`, aGeo, matAccentStone);
        aMesh.position.set(ax, ay, az);
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // 7. Iron Reinforcement Collar, Shackle Rings & Asymmetric Hanging Chains
    const collarY = L.shaftBotY + L.shaftH * 0.42;
    if (hasIronChains) {
        const rCollar = L.rShaft * 1.13;
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [rCollar, 0],
            [rCollar + 0.012, 0.045],
            [rCollar, 0.09],
            [0, 0.09]
        ], 12));
        const collar = markNamedPart(makeMesh('pillar_iron_collar', collarGeo, matIron));
        collar.position.set(0, collarY - 0.045, 0);
        animGroup.add(collar);
        collarGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.017, 6, 5);
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const riv = makeMesh(`pillar_collar_rivet_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(Math.sin(ang) * (rCollar + 0.010), collarY, Math.cos(ang) * (rCollar + 0.010));
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const lugGeo = makeRoundedBox(0.054, 0.068, 0.062, 0.010, 1, smooth);
        const ringGeo = new THREE.TorusGeometry(0.052, 0.012, 6, 12);
        const linkGeo = new THREE.TorusGeometry(0.032, 0.009, 6, 10);

        for (const [tag, xSgn, zSgn, chainLen] of [['fr', 1, 1, 5], ['bl', -1, -1, 4]]) {
            const ang = Math.atan2(xSgn, zSgn);
            const lx = Math.sin(ang) * (rCollar + 0.018);
            const lz = Math.cos(ang) * (rCollar + 0.018);

            const lug = makeMesh(`pillar_shackle_lug_${tag}`, lugGeo, matIron);
            lug.position.set(lx, collarY, lz);
            lug.rotation.y = ang;
            animGroup.add(lug);

            const ring = markNamedPart(makeMesh(`pillar_shackle_ring_${tag}`, ringGeo, matIron));
            ring.position.set(Math.sin(ang) * (rCollar + 0.056), collarY - 0.048, Math.cos(ang) * (rCollar + 0.056));
            ring.rotation.y = ang;
            animGroup.add(ring);

            for (let k = 0; k < chainLen; k++) {
                const link = makeMesh(`pillar_chain_${tag}_${k + 1}`, linkGeo, matIron);
                const sway = Math.sin(k * 0.7) * 0.008;
                link.position.set(
                    Math.sin(ang) * (rCollar + 0.056 + sway),
                    collarY - 0.108 - k * 0.048,
                    Math.cos(ang) * (rCollar + 0.056 + sway)
                );
                link.rotation.y = ang + (k % 2 === 0 ? 0 : Math.PI * 0.5);
                animGroup.add(link);
            }
        }
        lugGeo.dispose();
        ringGeo.dispose();
        linkGeo.dispose();
    }

    // 8. Twin Wrought-Iron Wall Torch Sconces (+Z Front & -Z Back)
    if (hasTorchSconces) {
        const sconceY = L.shaftBotY + L.shaftH * 0.62;
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.032, 0.010, 1, smooth));
        const basketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.038, 0],
            [0.068, 0.09],
            [0.088, 0.14],
            [0.072, 0.14],
            [0.052, 0.07],
            [0, 0.07]
        ], 10));
        const armGeo = makeTaperedTube([
            [0, -0.08, 0],
            [0, -0.02, 0.09],
            [0, 0.05, 0.16],
            [0, 0.11, 0.19]
        ], [0.016, 0.014, 0.014, 0.018], 10, 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.064, 0));
        const innerFlameGeo = makeFaceted(new THREE.OctahedronGeometry(0.038, 0));

        for (const [sTag, zSgn] of [['front', 1], ['back', -1]]) {
            const baseZ = zSgn * (L.rShaft + 0.012);
            const plate = markNamedPart(makeMesh(`sconce_plate_${sTag}`, plateGeo, matIron));
            plate.position.set(0, sconceY, baseZ);
            animGroup.add(plate);

            const arm = makeMesh(`sconce_arm_${sTag}`, armGeo, matIron);
            arm.position.set(0, sconceY, baseZ);
            if (zSgn < 0) arm.rotation.y = Math.PI;
            animGroup.add(arm);

            const basketZ = zSgn * (L.rShaft + 0.202);
            const basket = markNamedPart(makeMesh(`sconce_basket_${sTag}`, basketGeo, matIron));
            basket.position.set(0, sconceY + 0.095, basketZ);
            animGroup.add(basket);

            const flame = markNamedPart(makeMesh(`sconce_flame_${sTag}`, flameGeo, matFlame, false));
            flame.position.set(0, sconceY + 0.265, basketZ);
            flame.scale.set(0.88, 1.38, 0.88);
            animGroup.add(flame);

            const innerFlame = makeMesh(`sconce_flame_core_${sTag}`, innerFlameGeo, matFlame, false);
            innerFlame.position.set(0, sconceY + 0.245, basketZ);
            innerFlame.scale.set(0.75, 1.25, 0.75);
            animGroup.add(innerFlame);
        }
        plateGeo.dispose();
        basketGeo.dispose();
        armGeo.dispose();
        flameGeo.dispose();
        innerFlameGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, collarY + 0.14, L.rShaft + 0.04], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([curbBase], { name: 'col_pillar_curb', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([plinthLower, shaftCore, abacus], { name: 'col_pillar_column', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lintelBeam], { name: 'col_pillar_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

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