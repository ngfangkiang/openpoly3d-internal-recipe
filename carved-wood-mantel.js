// Asset: carved_wood_mantel | Pack: interior | OpenPoly3D V1.0 Recipe
// Architectural carved hardwood fireplace mantel with hinged brass hearth screen doors, recessed firebox & optional overmantel mirror.

export const meta = {
    id: 'carved_wood_mantel',
    name: 'Carved Wood Mantel',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['fireplace_mantel', 'openable_hearth_screen', 'surface_placement', 'cozy_lighting'],
    sceneTags: ['mantel', 'fireplace', 'hearth', 'carved_wood', 'interior', 'furniture', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'honey_oak', 'ebony_gilt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.28, max: 1.84, step: 0.14 },
        hasOvermantel: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany Heirloom Mantel', values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 1.56, hasOvermantel: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cottage Hearth', values: { colorway: 'honey_oak', accentColor: '', widthSpan: 1.28, hasOvermantel: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Manor Fireplace', values: { colorway: 'ebony_gilt', accentColor: '', widthSpan: 1.84, hasOvermantel: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Glowing Winter Fireside', values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', widthSpan: 1.56, hasOvermantel: true, openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Low Oak Mantel Shelf', values: { colorway: 'honey_oak', accentColor: '#FFB84D', widthSpan: 1.70, hasOvermantel: false, openAmount: 0.20, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tufted_leather_armchair', 'carved_oak_bookshelf', 'brass_floor_candelabra', 'woven_hearth_rug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'honey_oak', 'ebony_gilt'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.28, 1.84, 1.56);
    const hasOvermantel = options.hasOvermantel !== undefined ? Boolean(options.hasOvermantel) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOvermantel, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: { wood: '#733D26', woodDark: '#4D2617', stone: '#6E737D', stoneDark: '#3A3E46', brass: '#D4A24C', iron: '#323740', cloth: '#9E383E', vase: '#2F637A', glow: '#FF8A2B' },
        honey_oak: { wood: '#A87544', woodDark: '#7C522B', stone: '#8E887E', stoneDark: '#4A4742', brass: '#CFA052', iron: '#3A3F47', cloth: '#3B7A57', vase: '#C96A42', glow: '#FFA63B' },
        ebony_gilt: { wood: '#3A3330', woodDark: '#231E1C', stone: '#5F6670', stoneDark: '#2B3038', brass: '#E2B857', iron: '#272C34', cloth: '#6D3554', vase: '#3D5A80', glow: '#FF7A24' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        mantelW: widthSpan * S,
        hearthW: (widthSpan + 0.16) * S,
        hearthH: 0.10 * S,
        hearthD: 0.72 * S,
        bodyW: (widthSpan - 0.10) * S,
        bodyD: 0.44 * S,
        bodyZ: -0.11 * S,
        fireboxH: 0.82 * S,
        pilasterW: 0.21 * S,
        pilasterD: 0.10 * S,
        friezeH: 0.22 * S,
        crownH: 0.08 * S,
        shelfH: 0.065 * S,
        shelfD: 0.56 * S,
        plaqueW: 0.36 * S,
        plaqueH: 0.145 * S,
        overH: 0.82 * S,
        overD: 0.12 * S,
        maxOpenRad: (108 * Math.PI) / 180
    });

    const bodyFrontZ = L.bodyZ + L.bodyD * 0.5;
    const bodyBackZ = L.bodyZ - L.bodyD * 0.5;
    const fireboxW = L.bodyW - L.pilasterW * 2 - 0.04 * S;
    const fireboxCenterY = L.hearthH + L.fireboxH * 0.5;
    const friezeY = L.hearthH + L.fireboxH + L.friezeH * 0.5;
    const crownY = L.hearthH + L.fireboxH + L.friezeH + L.crownH * 0.5;
    const mantelH = L.hearthH + L.fireboxH + L.friezeH + L.crownH + L.shelfH;

    const matWood = makeMat('mat_mantel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_mantel_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02
    });
    const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matStoneDark = makeMat('mat_firebox_stone', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03
    });
    const matBrass = makeMat('mat_mantel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_hearth_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_overmantel_mirror', 'glass_clear', {
        color: '#D8EAF6', roughness: 0.08, metalness: 0.44,
        transparent: true, opacity: 0.76, side: THREE.FrontSide, depthWrite: false
    });
    const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
        color: '#FFF4DF', roughness: 0.46, metalness: 0.02
    });
    const matBook = makeMat('mat_decor_book', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matVase = makeMat('mat_decor_vase', 'primary_surface', {
        color: pal.vase, roughness: 0.28, metalness: 0.08
    });
    const matEmber = makeMat('mat_hearth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matFriezeDecal = makeCanvasDecal('decal_frieze_carving', (ctx, w, h) => {
        ctx.fillStyle = '#3C1E12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C99559';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#E6B97A';
        ctx.lineWidth = 4;
        for (const dir of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + dir * 34, h * 0.5);
            ctx.bezierCurveTo(w * 0.5 + dir * 82, h * 0.16, w * 0.5 + dir * 138, h * 0.84, w * 0.5 + dir * 188, h * 0.42);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(w * 0.5 + dir * 184, h * 0.52, 16, 0, Math.PI * 1.5);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(w * 0.5 + dir * 108, h * 0.5, 11, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = '#E6B97A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5A2D18';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 11, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 128, roughness: 0.68, metalness: 0.04, transparent: false });

    const matClockDecal = makeCanvasDecal('decal_mantel_clock', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#F7EFE0';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8893A';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#2B241E';
        ctx.lineWidth = 4;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (rad * 0.74), cy + Math.sin(a) * (rad * 0.74));
            ctx.lineTo(cx + Math.cos(a) * (rad * 0.88), cy + Math.sin(a) * (rad * 0.88));
            ctx.stroke();
        }
        ctx.fillStyle = '#2B241E';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('XII', cx, cy - rad * 0.56, 56);
        ctx.fillText('VI', cx, cy + rad * 0.58, 56);
        ctx.strokeStyle = '#1E1A16';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - rad * 0.36, cy - rad * 0.22);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.44, cy - rad * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#B8893A';
        ctx.beginPath();
        ctx.arc(cx, cy, 9, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mantel_wood) matByName.mat_mantel_wood.color.set(p.wood);
        if (matByName.mat_mantel_wood_dark) matByName.mat_mantel_wood_dark.color.set(p.woodDark);
        if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
        if (matByName.mat_firebox_stone) matByName.mat_firebox_stone.color.set(p.stoneDark);
        if (matByName.mat_mantel_brass) matByName.mat_mantel_brass.color.set(p.brass);
        if (matByName.mat_hearth_iron) matByName.mat_hearth_iron.color.set(p.iron);
        if (matByName.mat_decor_book) matByName.mat_decor_book.color.set(p.cloth);
        if (matByName.mat_decor_vase) matByName.mat_decor_vase.color.set(p.vase);
        if (matByName.mat_hearth_glow) {
            matByName.mat_hearth_glow.color.set(g);
            setDayEmissive(matByName.mat_hearth_glow, g, 0.28);
            setNightEmissive(matByName.mat_hearth_glow, g, 1.65);
        }
    });

    // 1. Stepped Hearth Base Plinth
    const hearthLowerH = L.hearthH * 0.56;
    const hearthUpperH = L.hearthH * 0.44;
    const hearthLower = markNamedPart(makeMesh('hearth_plinth_lower', makeRoundedBox(L.hearthW, hearthLowerH, L.hearthD, 0.012 * S, 2, 2.5), matStoneDark));
    hearthLower.position.set(0, hearthLowerH * 0.5, 0);
    const hearthSlab = markNamedPart(makeMesh('hearth_slab_top', bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW - 0.036 * S, hearthUpperH, L.hearthD - 0.036 * S, 0.012 * S, 2, 2.4)), matStone));
    hearthSlab.position.set(0, hearthLowerH + hearthUpperH * 0.5, 0);
    animGroup.add(hearthLower, hearthSlab);

    // 2. Recessed Stone Firebox Surround & Cast-Iron Fireback
    const borderSide = (L.bodyW - fireboxW) * 0.5;
    const fireboxBody = markNamedPart(makeMesh('firebox_surround', makeRecessedPanel(L.bodyW, L.fireboxH, L.bodyD, borderSide * 0.52, L.bodyD * 0.76, 0.010 * S, { upAxis: '+z' }), matStoneDark));
    fireboxBody.position.set(0, fireboxCenterY, L.bodyZ);
    animGroup.add(fireboxBody);

    const stoneTrimTop = makeMesh('firebox_lintel_stone', makeRoundedBox(fireboxW + 0.14 * S, 0.065 * S, 0.055 * S, 0.008 * S, 2, 2.5), matStone);
    stoneTrimTop.position.set(0, L.hearthH + L.fireboxH - 0.032 * S, bodyFrontZ + 0.010 * S);
    animGroup.add(stoneTrimTop);

    const firebackPlate = makeMesh('firebox_cast_back', makeRoundedBox(fireboxW * 0.72, L.fireboxH * 0.68, 0.024 * S, 0.008 * S, 2, 2.5), matIron);
    firebackPlate.position.set(0, L.hearthH + L.fireboxH * 0.42, L.bodyZ - L.bodyD * 0.24);
    const firebackCrest = makeMesh('firebox_back_crest', makeLatheProfile([[0, 0], [0.09 * S, 0.008 * S], [0.065 * S, 0.022 * S], [0, 0.026 * S]], 8), matBrass);
    firebackCrest.rotation.x = Math.PI * 0.5;
    firebackCrest.position.set(0, L.hearthH + L.fireboxH * 0.48, L.bodyZ - L.bodyD * 0.22);
    animGroup.add(firebackPlate, firebackCrest);

    // 3. Firebox Grate, Brass Andirons, Split Firewood Logs & Glowing Embers
    const grateW = fireboxW * 0.62;
    const grateBase = makeMesh('hearth_fire_grate', makeRoundedBox(grateW, 0.026 * S, 0.20 * S, 0.006 * S, 1, 2.6), matIron);
    grateBase.position.set(0, L.hearthH + 0.065 * S, L.bodyZ - 0.02 * S);
    animGroup.add(grateBase);

    const andironFinialGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.01 * S], [0.012 * S, 0.05 * S], [0.032 * S, 0.095 * S], [0.016 * S, 0.135 * S], [0, 0.155 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (grateW * 0.46);
        const leg = makeMesh(`andiron_foot_${tag}`, makeRoundedBox(0.032 * S, 0.065 * S, 0.24 * S, 0.008 * S, 1, 2.6), matIron);
        leg.position.set(ax, L.hearthH + 0.032 * S, L.bodyZ + 0.02 * S);
        const post = makeMesh(`andiron_finial_${tag}`, andironFinialGeo, matBrass);
        post.position.set(ax, L.hearthH + 0.055 * S, L.bodyZ + 0.11 * S);
        animGroup.add(leg, post);
    }
    andironFinialGeo.dispose();

    const logGeo = makeLatheProfile([[0, 0], [0.046 * S, 0.01 * S], [0.050 * S, grateW * 0.42], [0.044 * S, grateW * 0.84], [0, grateW * 0.85]], 9);
    const logSpecs = [
        { pos: [-0.02 * S, L.hearthH + 0.115 * S, L.bodyZ - 0.04 * S], rot: [0.04, 0.14, -Math.PI * 0.5 + 0.05] },
        { pos: [0.02 * S, L.hearthH + 0.115 * S, L.bodyZ + 0.03 * S], rot: [-0.05, -0.18, -Math.PI * 0.5 - 0.04] },
        { pos: [0, L.hearthH + 0.175 * S, L.bodyZ - 0.01 * S], rot: [0.08, 0.24, -Math.PI * 0.5 + 0.06] }
    ];
    logSpecs.forEach((ls, idx) => {
        const log = makeMesh(`firewood_log_${idx + 1}`, logGeo, matWoodDark);
        log.position.set(ls.pos[0] - grateW * 0.42, ls.pos[1], ls.pos[2]);
        log.rotation.set(ls.rot[0], ls.rot[1], ls.rot[2]);
        animGroup.add(log);
    });
    logGeo.dispose();

    const emberGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.24, freq: 3.1, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.15, seed: 19 });
    for (let i = 0; i < 5; i++) {
        const ex = (i - 2) * 0.075 * S + (rand() - 0.5) * 0.02 * S;
        const ez = L.bodyZ - 0.02 * S + (rand() - 0.5) * 0.08 * S;
        const ember = makeMesh(`hearth_ember_${i + 1}`, emberGeo, matEmber, false);
        ember.position.set(ex, L.hearthH + 0.095 * S, ez);
        ember.rotation.y = rand() * Math.PI * 2;
        animGroup.add(ember);
    }
    emberGeo.dispose();

    // 4. Carved Wooden Jambs / Fluted Pilasters, Turned Colonnettes & Scrolled Corbels
    const colGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.04 * S], [0.026 * S, 0.07 * S],
        [0.029 * S, L.fireboxH * 0.36], [0.024 * S, L.fireboxH * 0.68],
        [0.035 * S, L.fireboxH * 0.72], [0.038 * S, L.fireboxH * 0.76], [0, L.fireboxH * 0.76]
    ], 12);
    const corbelPts = [
        [0.0, 0.0], [0.045 * S, 0.015 * S], [0.068 * S, 0.065 * S], [0.056 * S, 0.125 * S],
        [0.095 * S, 0.175 * S], [0.105 * S, 0.215 * S], [0.085 * S, 0.235 * S], [0.0, 0.235 * S]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.075 * S, 0.010 * S, { axis: 'x', bevelSegments: 2, smoothBevel: true }));
    const rosetteGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.042 * S, 0.014 * S], [0.024 * S, 0.024 * S], [0, 0.028 * S]], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.bodyW * 0.5 - L.pilasterW * 0.5 + 0.015 * S);
        const pz = bodyFrontZ + L.pilasterD * 0.5 - 0.015 * S;

        const plinth = makeMesh(`pilaster_plinth_${tag}`, makeRoundedBox(L.pilasterW + 0.024 * S, 0.12 * S, L.pilasterD + 0.024 * S, 0.010 * S, 2, 2.5), matWoodDark);
        plinth.position.set(px, L.hearthH + 0.06 * S, pz);

        const shaft = markNamedPart(makeMesh(`pilaster_shaft_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.fireboxH - 0.18 * S, L.pilasterD, 0.012 * S, 2, 2.4)), matWood));
        shaft.position.set(px, L.hearthH + 0.12 * S + (L.fireboxH - 0.18 * S) * 0.5, pz);

        const cap = makeMesh(`pilaster_capital_${tag}`, makeRoundedBox(L.pilasterW + 0.028 * S, 0.075 * S, L.pilasterD + 0.028 * S, 0.010 * S, 2, 2.5), matWoodDark);
        cap.position.set(px, L.hearthH + L.fireboxH - 0.028 * S, pz);

        const colonnette = makeMesh(`pilaster_colonnette_${tag}`, colGeo, matWood);
        colonnette.position.set(px, L.hearthH + 0.115 * S, pz + L.pilasterD * 0.5 + 0.016 * S);

        const corbel = markNamedPart(makeMesh(`carved_corbel_${tag}`, corbelGeo, matWood));
        corbel.position.set(px, L.hearthH + L.fireboxH - 0.01 * S, pz + L.pilasterD * 0.42);

        const cornerRosette = makeMesh(`frieze_rosette_${tag}`, rosetteGeo, matBrass);
        cornerRosette.rotation.x = Math.PI * 0.5;
        cornerRosette.position.set(px, friezeY, pz + L.pilasterD * 0.5 + 0.008 * S);

        animGroup.add(plinth, shaft, cap, colonnette, corbel, cornerRosette);
    }
    colGeo.dispose(); corbelGeo.dispose(); rosetteGeo.dispose();

    // 5. Recessed Carved Frieze, Center Medallion Plaque, Stepped Crown & Mantel Shelf
    const friezePanel = markNamedPart(makeMesh('mantel_frieze_panel', makeRecessedPanel(L.bodyW + 0.04 * S, L.friezeH, L.bodyD + 0.06 * S, 0.038 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }), matWood));
    friezePanel.position.set(0, friezeY, L.bodyZ + 0.03 * S);
    animGroup.add(friezePanel);

    const friezePlaque = markNamedPart(makeMesh('mantel_frieze_plaque', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.028 * S, 0.008 * S, 2, 2.5)), matWoodDark));
    mountOnBounds(friezePlaque, friezePanel, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('frieze_carving_decal', friezePlaque, matFriezeDecal, [L.plaqueW * 0.88, L.plaqueH * 0.80], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const crownMolding = markNamedPart(makeMesh('mantel_crown_molding', makeRoundedBox(L.mantelW - 0.06 * S, L.crownH, L.shelfD - 0.05 * S, 0.014 * S, 2, 2.4), matWoodDark));
    crownMolding.position.set(0, crownY, L.bodyZ + 0.05 * S);

    const mantelShelf = markNamedPart(makeMesh('mantel_top_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.mantelW, L.shelfH, L.shelfD, 0.018 * S, 2, 2.35)), matWood));
    mantelShelf.position.set(0, mantelH - L.shelfH * 0.5, L.bodyZ + 0.06 * S);
    animGroup.add(crownMolding, mantelShelf);

    // 6. Articulated Twin Brass & Iron Hearth Screen Doors (Swing Outward Toward +Z)
    const doorH = L.fireboxH - 0.095 * S;
    const doorW = fireboxW * 0.485;
    const doorY = L.hearthH + 0.018 * S + doorH * 0.5;
    const doorZ = bodyFrontZ + 0.018 * S;
    const openRad = openAmount * L.maxOpenRad;
    const doorHingeX = fireboxW * 0.5 - 0.006 * S;

    const buildHearthDoor = (side) => {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * doorHingeX;
        const limits = side === 'l' ? { y: [0, 108] } : { y: [-108, 0] };
        const previewYaw = side === 'l' ? openRad : -openRad;

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, doorY, doorZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: limits, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, previewYaw, 0] });

        const dirX = -sgn;
        const midX = dirX * doorW * 0.5;
        const frameThick = 0.022 * S;
        const railW = 0.026 * S;

        const topRail = makeMesh(`screen_${side}_top`, makeRoundedBox(doorW, railW, frameThick, 0.005 * S, 1, 2.6), matIron);
        topRail.position.set(midX, doorH * 0.5 - railW * 0.5, 0);
        const botRail = makeMesh(`screen_${side}_bot`, makeRoundedBox(doorW, railW, frameThick, 0.005 * S, 1, 2.6), matIron);
        botRail.position.set(midX, -doorH * 0.5 + railW * 0.5, 0);
        const outerStile = makeMesh(`screen_${side}_outer`, makeRoundedBox(railW, doorH - railW * 2, frameThick, 0.005 * S, 1, 2.6), matIron);
        outerStile.position.set(dirX * railW * 0.5, 0, 0);
        const innerStile = makeMesh(`screen_${side}_inner`, makeRoundedBox(railW, doorH - railW * 2, frameThick, 0.005 * S, 1, 2.6), matIron);
        innerStile.position.set(dirX * (doorW - railW * 0.5), 0, 0);
        doorOff.add(topRail, botRail, outerStile, innerStile);

        const barCount = 4;
        for (let i = 1; i <= barCount; i++) {
            const bx = dirX * ((i / (barCount + 1)) * doorW);
            makeStrutBetween(`screen_${side}_bar_${i}`, [bx, -doorH * 0.5 + railW * 0.6, 0], [bx, doorH * 0.5 - railW * 0.6, 0], 0.006 * S, matBrass, { parent: doorOff, embed: 0.006 * S });
        }
        makeStrutBetween(`screen_${side}_crossbar`, [dirX * railW * 0.6, 0, 0.004 * S], [dirX * (doorW - railW * 0.6), 0, 0.004 * S], 0.006 * S, matBrass, { parent: doorOff, embed: 0.006 * S });

        const knob = makeMesh(`screen_${side}_knob`, makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.016 * S], [0.016 * S, 0.026 * S], [0.012 * S, 0.036 * S], [0, 0.038 * S]], 8), matBrass);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(dirX * (doorW - railW * 0.8), 0.02 * S, frameThick * 0.5);
        doorOff.add(knob);

        for (const hy of [-doorH * 0.34, doorH * 0.34]) {
            const knuckle = makeMesh(`screen_${side}_hinge_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.018 * S, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.6), matBrass);
            knuckle.position.set(0, hy, 0);
            doorOff.add(knuckle);
        }
        return doorOff;
    };

    const doorLOff = buildHearthDoor('l');
    const doorROff = buildHearthDoor('r');

    // 7. Optional Carved Overmantel Mirror, Broken Pediment & Twin Brass Sconces
    let overmantelGroup = null;
    if (hasOvermantel) {
        overmantelGroup = new THREE.Group();
        overmantelGroup.name = 'overmantel_assembly';
        const overW = L.mantelW * 0.82;
        const overZ = L.bodyZ - L.bodyD * 0.22;
        const overBaseY = mantelH - 0.012 * S;

        const mirrorFrame = markNamedPart(makeMesh('overmantel_mirror_frame', makeRecessedPanel(overW, L.overH, L.overD, 0.11 * S, 0.048 * S, 0.010 * S, { upAxis: '+z' }), matWood));
        mirrorFrame.position.set(0, overBaseY + L.overH * 0.5, overZ);
        overmantelGroup.add(mirrorFrame);

        const mirrorBack = makeMesh('overmantel_mirror_backing', makeRoundedBox(overW - 0.23 * S, L.overH - 0.23 * S, 0.012 * S, 0.004 * S, 1, 2.6), matStoneDark);
        mirrorBack.position.set(0, overBaseY + L.overH * 0.5, overZ + L.overD * 0.5 - 0.040 * S);
        const mirrorGlass = makeMesh('overmantel_mirror_glass', makeRoundedBox(overW - 0.23 * S, L.overH - 0.23 * S, 0.008 * S, 0.003 * S, 1, 2.6), matGlass, false);
        mirrorGlass.position.set(0, overBaseY + L.overH * 0.5, overZ + L.overD * 0.5 - 0.026 * S);
        overmantelGroup.add(mirrorBack, mirrorGlass);

        const pedimentPts = [
            [-overW * 0.52, 0], [overW * 0.52, 0], [overW * 0.46, 0.075 * S],
            [overW * 0.18, 0.165 * S], [0, 0.135 * S], [-overW * 0.18, 0.165 * S], [-overW * 0.46, 0.075 * S]
        ];
        const pediment = markNamedPart(makeMesh('overmantel_pediment', bakeConvexEdgeHighlight(makeBeveledExtrude(pedimentPts, L.overD + 0.03 * S, 0.010 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true })), matWoodDark));
        pediment.position.set(0, overBaseY + L.overH - 0.012 * S, overZ);
        overmantelGroup.add(pediment);

        const finialUrn = makeMesh('overmantel_finial_urn', makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.032 * S, 0.026 * S], [0.056 * S, 0.078 * S],
            [0.026 * S, 0.125 * S], [0.036 * S, 0.145 * S], [0, 0.185 * S]
        ], 12), matBrass);
        finialUrn.position.set(0, overBaseY + L.overH + 0.115 * S, overZ);
        overmantelGroup.add(finialUrn);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (overW * 0.45);
            const sy = overBaseY + L.overH * 0.54;
            const sz = overZ + L.overD * 0.5;
            const sconcePlate = makeMesh(`sconce_plate_${tag}`, makeRoundedBox(0.052 * S, 0.11 * S, 0.018 * S, 0.008 * S, 1, 2.5), matBrass);
            sconcePlate.position.set(sx, sy, sz + 0.006 * S);
            overmantelGroup.add(sconcePlate);
            makeStrutBetween(`sconce_arm_${tag}`, [sx, sy - 0.02 * S, sz + 0.01 * S], [sx, sy - 0.01 * S, sz + 0.09 * S], 0.007 * S, matBrass, { parent: overmantelGroup, embed: 0.008 * S });
            const sconceCup = makeMesh(`sconce_cup_${tag}`, makeLatheProfile([[0, 0], [0.028 * S, 0.008 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]], 10), matBrass);
            sconceCup.position.set(sx, sy - 0.015 * S, sz + 0.09 * S);
            const candle = makeMesh(`sconce_candle_${tag}`, makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.085 * S], [0, 0.088 * S]], 8), matWax);
            candle.position.set(sx, sy + 0.006 * S, sz + 0.09 * S);
            const flame = makeMesh(`sconce_flame_${tag}`, makeLatheProfile([[0, 0], [0.009 * S, 0.012 * S], [0.006 * S, 0.028 * S], [0, 0.042 * S]], 8), matEmber, false);
            flame.position.set(sx, sy + 0.092 * S, sz + 0.09 * S);
            overmantelGroup.add(sconceCup, candle, flame);
        }
        animGroup.add(overmantelGroup);
    }

    // 8. Mantelpiece Shelf Storytelling Decor (Arched Clock, Tilted Books, Ceramic Vase & Candlestick)
    const shelfTopY = mantelH;
    const decorZ = L.bodyZ + 0.14 * S;
    const clockX = hasOvermantel ? 0.06 * S : 0;
    const clockW = 0.24 * S, clockH = 0.26 * S, clockD = 0.11 * S;
    const clockCase = markNamedPart(makeMesh('mantel_clock_case', bakeConvexEdgeHighlight(makeRoundedBox(clockW, clockH, clockD, 0.036 * S, 2, 2.2)), matWoodDark));
    clockCase.position.set(clockX, shelfTopY + clockH * 0.5 - 0.006 * S, decorZ);
    const clockBase = makeMesh('mantel_clock_base', makeRoundedBox(clockW + 0.032 * S, 0.028 * S, clockD + 0.024 * S, 0.008 * S, 1, 2.6), matBrass);
    clockBase.position.set(clockX, shelfTopY + 0.012 * S, decorZ);
    animGroup.add(clockCase, clockBase);

    const clockFaceD = clockW * 0.62;
    mountSurfaceDecal('mantel_clock_face', clockCase, matClockDecal, [clockFaceD, clockFaceD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.012 * S], parent: animGroup
    });

    // Asymmetric tilted hardcover book stack on viewer's left (+X)
    const bookX = L.mantelW * 0.34;
    for (let i = 0; i < 3; i++) {
        const bw = (0.19 - i * 0.016) * S;
        const bh = 0.032 * S;
        const bd = (0.14 - i * 0.010) * S;
        const book = makeMesh(`mantel_book_${i + 1}`, makeRoundedBox(bw, bh, bd, 0.006 * S, 1, 2.5), i === 1 ? matWoodDark : matBook);
        book.position.set(bookX + (rand() - 0.5) * 0.015 * S, shelfTopY + bh * 0.5 + i * bh - 0.004 * S, decorZ + 0.01 * S);
        book.rotation.y = (rand() - 0.5) * 0.26;
        animGroup.add(book);
    }

    // Turned ceramic ginger jar on viewer's right (-X) + companion brass candlestick
    const vaseX = -L.mantelW * 0.34;
    const vaseMesh = markNamedPart(makeMesh('mantel_ceramic_vase', makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.044 * S, 0.02 * S], [0.084 * S, 0.11 * S],
        [0.072 * S, 0.19 * S], [0.038 * S, 0.23 * S], [0.048 * S, 0.255 * S], [0, 0.265 * S]
    ], 14), matVase));
    vaseMesh.position.set(vaseX, shelfTopY - 0.005 * S, decorZ - 0.01 * S);

    const stickX = -L.mantelW * 0.21;
    const candleStick = makeMesh('mantel_candlestick', makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.032 * S, 0.025 * S], [0.014 * S, 0.09 * S],
        [0.024 * S, 0.12 * S], [0.015 * S, 0.145 * S], [0.032 * S, 0.165 * S], [0, 0.165 * S]
    ], 12), matBrass);
    candleStick.position.set(stickX, shelfTopY - 0.005 * S, decorZ + 0.03 * S);
    const shelfCandle = makeMesh('mantel_shelf_candle', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.10 * S], [0, 0.104 * S]], 8), matWax);
    shelfCandle.position.set(stickX, shelfTopY + 0.158 * S, decorZ + 0.03 * S);
    const shelfFlame = makeMesh('mantel_shelf_flame', makeLatheProfile([[0, 0], [0.010 * S, 0.014 * S], [0.006 * S, 0.030 * S], [0, 0.044 * S]], 8), matEmber, false);
    shelfFlame.position.set(stickX, shelfTopY + 0.258 * S, decorZ + 0.03 * S);
    animGroup.add(vaseMesh, candleStick, shelfCandle, shelfFlame);

    // 9. Back 3/4 Architectural Polish (Recessed Rear Wainscoting, Wall Cleats & Flue Damper Collar)
    const rearPanel = markNamedPart(makeMesh('mantel_rear_wainscot', makeRecessedPanel(L.bodyW - 0.14 * S, L.fireboxH + L.friezeH - 0.12 * S, 0.036 * S, 0.065 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matWoodDark));
    rearPanel.position.set(0, L.hearthH + (L.fireboxH + L.friezeH) * 0.5, bodyBackZ - 0.014 * S);
    const flueFlange = makeMesh('rear_flue_flange', makeRoundedBox(0.32 * S, 0.26 * S, 0.032 * S, 0.008 * S, 1, 2.5), matIron);
    flueFlange.position.set(0, L.hearthH + L.fireboxH * 0.62, bodyBackZ - 0.028 * S);
    const fluePipe = makeMesh('rear_flue_collar', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.065 * S], [0.105 * S, 0.075 * S], [0, 0.075 * S]], 12), matIron);
    fluePipe.rotation.x = -Math.PI * 0.5;
    fluePipe.position.set(0, L.hearthH + L.fireboxH * 0.62, bodyBackZ - 0.032 * S);
    animGroup.add(rearPanel, flueFlange, fluePipe);

    for (const sx of [-1, 1]) {
        const cleat = makeMesh(`rear_wall_cleat_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, 0.045 * S, 0.024 * S, 0.005 * S, 1, 2.6), matBrass);
        cleat.position.set(sx * (L.bodyW * 0.36), mantelH - L.shelfH - 0.08 * S, bodyBackZ - 0.020 * S);
        animGroup.add(cleat);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, shelfTopY, decorZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.mantelW * 0.36, shelfTopY, decorZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [-L.mantelW * 0.36, shelfTopY, decorZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.hearthH + 0.08 * S, L.bodyZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([hearthLower, fireboxBody, mantelShelf], { name: 'col_mantel_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (overmantelGroup) {
        addAutoCollider(overmantelGroup, { name: 'col_mantel_overmantel', type: 'box', parentNode: animGroup, layer: 'prop' });
    }
    addAutoCollider(doorLOff, { name: 'col_hearth_door_l', type: 'box', parentNode: doorLOff, layer: 'mechanism' });
    addAutoCollider(doorROff, { name: 'col_hearth_door_r', type: 'box', parentNode: doorROff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}