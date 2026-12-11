// Asset: pirate_treasure_map | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi unrolled pirate treasure chart on a brass-clasped leather folio,
// with turned wooden scroll spindles, crimson wax seal, luminous X-mark, and optional articulated brass compass + doubloons.

export const meta = {
    id: 'pirate_treasure_map',
    name: 'Pirate Treasure Map',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'quest_item', 'tabletop_prop'],
    sceneTags: ['pirate', 'treasure', 'map', 'scroll', 'compass', 'loot', 'pickup', 'nautical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        edition: { type: 'select', group: 'style', default: 'captain_gold', options: ['weathered_parchment', 'captain_gold', 'cursed_chart'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mapWidth: { type: 'number', group: 'proportion', default: 0.54, min: 0.42, max: 0.64, step: 0.04 },
        hasCompassAndCoins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.22, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Captain Gold Chart', values: { edition: 'captain_gold', accentColor: '', mapWidth: 0.54, hasCompassAndCoins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout Scroll', values: { edition: 'weathered_parchment', accentColor: '', mapWidth: 0.42, hasCompassAndCoins: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Admiral Chart', values: { edition: 'captain_gold', accentColor: '', mapWidth: 0.64, hasCompassAndCoins: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Cursed Ghost Chart', values: { edition: 'cursed_chart', accentColor: '#00E5FF', mapWidth: 0.54, hasCompassAndCoins: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Crimson Map', values: { edition: 'weathered_parchment', accentColor: '#C93B4B', mapWidth: 0.50, hasCompassAndCoins: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_brass_compass', 'pirate_treasure_chest', 'captain_cutlass', 'gold_doubloon_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const edition = pick(options.edition, ['weathered_parchment', 'captain_gold', 'cursed_chart'], 'captain_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mapWidth = clamp(options.mapWidth, 0.42, 0.64, 0.54);
    const hasCompassAndCoins = options.hasCompassAndCoins !== undefined ? Boolean(options.hasCompassAndCoins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.22, 1.0);

    setAppliedOptions({ edition, accentColor, mapWidth, hasCompassAndCoins, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: edition === 'cursed_chart' ? 'legendary' : edition === 'captain_gold' ? 'epic' : 'rare'
    });

    const PALETTES = {
        weathered_parchment: {
            parchment: '#E6CFA0', parchmentEdge: '#C7A972', leather: '#5A3A22', wood: '#6E4726',
            brass: '#B89048', gold: '#D4A24C', wax: '#B8323F', glow: '#FF5A36', quill: '#F2E8D5'
        },
        captain_gold: {
            parchment: '#F0DCB0', parchmentEdge: '#D1B174', leather: '#4B2E1B', wood: '#5E381E',
            brass: '#D8A84E', gold: '#E8BC4A', wax: '#C93B4B', glow: '#FF9E2C', quill: '#FFF6E5'
        },
        cursed_chart: {
            parchment: '#CFCAB8', parchmentEdge: '#96927E', leather: '#2E2B38', wood: '#3D312B',
            brass: '#8E99A8', gold: '#C4A554', wax: '#7A2848', glow: '#00E5FF', quill: '#D8ECF2'
        }
    };
    const pal = PALETTES[edition] || PALETTES.captain_gold;
    const glowHex = resolveHex(accentColor, pal.glow);
    const waxHex = resolveHex(accentColor, pal.wax);

    const mapW = mapWidth * S;
    const mapD = mapW * 0.68;
    const rRoll = 0.042 * S;
    const folioH = 0.016 * S;
    const sheetH = 0.014 * S;
    const sheetTopY = folioH + sheetH - 0.004 * S;

    const L = strictLayout({
        S, mapW, mapD, rRoll, folioH, sheetH, sheetTopY,
        folioW: mapW + 0.056 * S,
        folioD: mapD + 0.044 * S,
        sheetW: mapW - rRoll * 1.1,
        sheetD: mapD,
        rollLen: mapD + 0.020 * S,
        rRod: 0.017 * S,
        rCompass: 0.050 * S,
        compassH: 0.024 * S,
        rCoin: 0.025 * S,
        coinH: 0.0075 * S,
        rSeal: 0.032 * S,
        hasCompassAndCoins
    });

    const matParchment = makeMat('mat_map_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matScrollPaper = makeMat('mat_scroll_paper', 'primary_surface', {
        color: pal.parchmentEdge, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_folio_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matWood = makeMat('mat_scroll_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_map_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGold = makeMat('mat_doubloon_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWax = makeMat('mat_wax_seal', 'secondary_trim', {
        color: waxHex, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matQuill = makeMat('mat_quill_feather', 'cloth_accent', {
        color: pal.quill, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_magic_x', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matChartDecal = makeCanvasDecal('mat_chart_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.parchment;
        ctx.fillRect(0, 0, w, h);

        const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.18, w * 0.5, h * 0.5, w * 0.65);
        grad.addColorStop(0, 'rgba(255,248,225,0.22)');
        grad.addColorStop(1, 'rgba(110,70,30,0.34)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 28, w - 56, h - 56);

        ctx.strokeStyle = 'rgba(90, 58, 34, 0.22)';
        ctx.lineWidth = 1.5;
        for (let i = 1; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo((w / 6) * i, 28);
            ctx.lineTo((w / 6) * i, h - 28);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(28, (h / 6) * i);
            ctx.lineTo(w - 28, (h / 6) * i);
            ctx.stroke();
        }

        ctx.fillStyle = '#C8A66A';
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.44);
        ctx.bezierCurveTo(w * 0.28, h * 0.22, w * 0.58, h * 0.18, w * 0.68, h * 0.36);
        ctx.bezierCurveTo(w * 0.78, h * 0.50, w * 0.68, h * 0.76, w * 0.48, h * 0.74);
        ctx.bezierCurveTo(w * 0.32, h * 0.72, w * 0.18, h * 0.62, w * 0.24, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#3B6E52';
        ctx.lineWidth = 3;
        for (const [mx, my] of [[0.38, 0.36], [0.46, 0.33], [0.54, 0.38]]) {
            ctx.beginPath();
            ctx.moveTo(w * (mx - 0.04), h * (my + 0.04));
            ctx.lineTo(w * mx, h * (my - 0.04));
            ctx.lineTo(w * (mx + 0.04), h * (my + 0.04));
            ctx.stroke();
        }

        ctx.strokeStyle = '#2F6FD6';
        ctx.lineWidth = 2.5;
        for (const [wx, wy] of [[0.14, 0.28], [0.80, 0.26], [0.76, 0.74], [0.16, 0.78]]) {
            ctx.beginPath();
            ctx.moveTo(w * wx, h * wy);
            ctx.quadraticCurveTo(w * (wx + 0.03), h * (wy - 0.025), w * (wx + 0.06), h * wy);
            ctx.quadraticCurveTo(w * (wx + 0.09), h * (wy + 0.025), w * (wx + 0.12), h * wy);
            ctx.stroke();
        }

        ctx.save();
        ctx.strokeStyle = '#B8323F';
        ctx.lineWidth = 5;
        ctx.setLineDash([12, 10]);
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.62);
        ctx.quadraticCurveTo(w * 0.36, h * 0.56, w * 0.48, h * 0.50);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.translate(w * 0.16, h * 0.16);
        drawCivilizationMotif(ctx, 110, 110, 'maritime_compass', {
            bgColor: 'rgba(0,0,0,0)', primaryColor: '#5A3A22', accentColor: '#B8323F', transparentBg: true
        });
        ctx.restore();

        ctx.fillStyle = '#4A2B16';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('SKULL COVE', w * 0.52, h * 0.87, w * 0.46);
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.0, transparent: false });

    const matSealDecal = makeCanvasDecal('mat_wax_seal_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            bgColor: pal.wax, primaryColor: '#F6DFC2', accentColor: '#D8A84E', transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.40, metalness: 0.08, clipCircle: true });

    const matCompassDecal = makeCanvasDecal('mat_compass_dial_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: '#FFF6E5', primaryColor: '#2E333B', accentColor: '#C93B4B', transparentBg: false
        });
        ctx.fillStyle = '#2E333B';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.fillText('N', w * 0.5, h * 0.20, w * 0.25);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.05, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.edition] || PALETTES.captain_gold;
        const g = rHex(applied.accentColor, p.glow);
        const w = rHex(applied.accentColor, p.wax);
        if (matByName.mat_map_parchment) matByName.mat_map_parchment.color.set(p.parchment);
        if (matByName.mat_scroll_paper) matByName.mat_scroll_paper.color.set(p.parchmentEdge);
        if (matByName.mat_folio_leather) matByName.mat_folio_leather.color.set(p.leather);
        if (matByName.mat_scroll_wood) matByName.mat_scroll_wood.color.set(p.wood);
        if (matByName.mat_map_brass) matByName.mat_map_brass.color.set(p.brass);
        if (matByName.mat_doubloon_gold) matByName.mat_doubloon_gold.color.set(p.gold);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(w);
        if (matByName.mat_quill_feather) matByName.mat_quill_feather.color.set(p.quill);
        if (matByName.mat_magic_x) {
            matByName.mat_magic_x.color.set(g);
            setDayEmissive(matByName.mat_magic_x, g, 0.25);
            setNightEmissive(matByName.mat_magic_x, g, 1.45);
        }
    });

    // 1. Primary Leather Folio Base & Brass Trim Rails (grounded at y = 0)
    const folioGeo = makeRoundedBox(L.folioW, L.folioH, L.folioD, 0.006 * S, 2, 2.35);
    const folioMesh = markNamedPart(makeMesh('map_leather_folio', folioGeo, matLeather));
    folioMesh.position.set(0, L.folioH * 0.5, 0);
    animGroup.add(folioMesh);
    folioGeo.dispose();

    const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sheetW * 0.86, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.2));
    for (const [ti, zSign] of [[-1, -1], [1, 1]].entries()) {
        const rail = makeMesh(`folio_trim_rail_${ti + 1}`, trimRailGeo, matBrass);
        rail.position.set(0, L.folioH * 0.55, zSign[0] * (L.folioD * 0.5 - 0.003 * S));
        animGroup.add(rail);
    }
    trimRailGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.folioH + 0.008 * S, 0.036 * S, 0.005 * S, 1, 2.2));
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    let claspIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            claspIdx++;
            const cx = sx * (L.folioW * 0.5 - 0.015 * S);
            const cz = sz * (L.folioD * 0.5 - 0.015 * S);
            const clasp = makeMesh(`folio_corner_clasp_${claspIdx}`, claspGeo, matBrass);
            clasp.position.set(cx, L.folioH * 0.5 + 0.002 * S, cz);
            animGroup.add(clasp);

            const rivet = makeMesh(`folio_corner_rivet_${claspIdx}`, rivetGeo, matGold);
            rivet.position.set(cx - sx * 0.004 * S, L.folioH + 0.006 * S, cz - sz * 0.004 * S);
            animGroup.add(rivet);
        }
    }
    claspGeo.dispose();
    rivetGeo.dispose();

    // 2. Primary Unrolled Parchment Sheet + 512px Chart Decal + Luminous X-Mark
    const sheetGeo = makeRoundedBox(L.sheetW, L.sheetH, L.sheetD, 0.004 * S, 2, 2.45);
    const sheetMesh = markNamedPart(makeMesh('map_parchment_sheet', sheetGeo, matParchment));
    sheetMesh.position.set(0, L.folioH - 0.004 * S + L.sheetH * 0.5, 0);
    animGroup.add(sheetMesh);
    sheetGeo.dispose();

    mountSurfaceDecal('map_chart_decal', sheetMesh, matChartDecal, [L.sheetW * 0.90, L.sheetD * 0.88], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const xBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.2));
    for (const [xi, ang] of [Math.PI * 0.25, -Math.PI * 0.25].entries()) {
        const xBar = markNamedPart(makeMesh(`map_x_mark_${xi + 1}`, xBarGeo, matGlow, false));
        xBar.position.set(-L.sheetW * 0.02, L.sheetTopY + 0.005 * S + xi * 0.0012 * S, -L.sheetD * 0.01);
        xBar.rotation.y = ang;
        animGroup.add(xBar);
    }
    xBarGeo.dispose();

    // 3. Left & Right Chunky Rolled Parchment Scrolls, Wooden Spindles & Brass Finials
    const rollHalf = L.rollLen * 0.5;
    const rollGeo = makeLatheProfile([
        [0, -rollHalf], [L.rRoll * 0.88, -rollHalf], [L.rRoll, -rollHalf + 0.010 * S],
        [L.rRoll * 0.96, 0], [L.rRoll, rollHalf - 0.010 * S], [L.rRoll * 0.88, rollHalf], [0, rollHalf]
    ], 16);

    const rodHalf = rollHalf + 0.036 * S;
    const rodGeo = makeLatheProfile([
        [0, -rodHalf], [L.rRod, -rodHalf], [L.rRod, rodHalf], [0, rodHalf]
    ], 12);

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rRod * 1.15, 0], [L.rRod * 1.38, 0.012 * S],
        [L.rRod * 0.85, 0.022 * S], [L.rRod * 1.25, 0.034 * S],
        [L.rRod * 0.72, 0.046 * S], [0, 0.050 * S]
    ], 12));

    const strapBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRoll * 0.96, -0.014 * S], [L.rRoll * 1.10, -0.012 * S],
        [L.rRoll * 1.10, 0.012 * S], [L.rRoll * 0.96, 0.014 * S]
    ], 16));

    const rollY = L.folioH - 0.004 * S + L.rRoll;
    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
        const rx = sx * (L.mapW * 0.5);

        const rollMesh = markNamedPart(makeMesh(`scroll_roll_${sideTag}`, rollGeo, matScrollPaper));
        rollMesh.position.set(rx, rollY, 0);
        rollMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(rollMesh);

        const rodMesh = makeMesh(`scroll_rod_${sideTag}`, rodGeo, matWood);
        rodMesh.position.set(rx, rollY, 0);
        rodMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(rodMesh);

        for (const [endTag, sz] of [['front', 1], ['back', -1]]) {
            const finial = makeMesh(`scroll_finial_${sideTag}_${endTag}`, finialGeo, matBrass);
            finial.position.set(rx, rollY, sz * (rodHalf - 0.006 * S));
            finial.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(finial);
        }

        const band = makeMesh(`scroll_leather_band_${sideTag}`, strapBandGeo, matLeather);
        band.position.set(rx, rollY, sx * L.rollLen * 0.20);
        band.rotation.x = Math.PI * 0.5;
        animGroup.add(band);
    }
    rollGeo.dispose();
    rodGeo.dispose();
    finialGeo.dispose();
    strapBandGeo.dispose();

    // 4. Crimson Wax Seal & Silk Ribbon Tails (Front-Left Narrative Focal Point)
    const sealX = -L.sheetW * 0.25;
    const sealZ = L.sheetD * 0.22;
    const sealGeo = makeLatheProfile([
        [0, 0], [L.rSeal * 1.06, 0], [L.rSeal * 1.12, 0.006 * S],
        [L.rSeal * 0.94, 0.012 * S], [L.rSeal * 0.86, 0.013 * S], [0, 0.013 * S]
    ], 16);
    const sealMesh = markNamedPart(makeMesh('map_wax_seal', sealGeo, matWax));
    sealMesh.position.set(sealX, L.sheetTopY - 0.002 * S, sealZ);
    animGroup.add(sealMesh);
    sealGeo.dispose();

    mountSurfaceDecal('map_wax_seal_decal', sealMesh, matSealDecal, [L.rSeal * 1.48, L.rSeal * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const ribbonGeo = makeRoundedBox(0.016 * S, 0.004 * S, 0.068 * S, 0.0015 * S, 1, 2.2);
    for (const [ri, rotY, ox] of [[1, 0.34, -0.012], [2, -0.28, 0.012]]) {
        const rib = makeMesh(`map_seal_ribbon_${ri}`, ribbonGeo, matWax);
        rib.position.set(sealX + ox * S, L.sheetTopY + 0.001 * S, sealZ + 0.032 * S);
        rib.rotation.y = rotY;
        animGroup.add(rib);
    }
    ribbonGeo.dispose();

    // 5. Optional Pirate Gear Cluster: Articulated Brass Compass, Gold Doubloon Stack & Feather Quill
    if (hasCompassAndCoins) {
        const compX = L.sheetW * 0.23;
        const compZ = L.sheetD * 0.20;
        const compY = L.sheetTopY - 0.002 * S;

        const compBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCompass * 0.92, 0], [L.rCompass, 0.005 * S],
            [L.rCompass, L.compassH * 0.88], [L.rCompass * 0.88, L.compassH], [0, L.compassH]
        ], 18));
        const compBase = markNamedPart(makeMesh('compass_case_base', compBaseGeo, matBrass));
        compBase.position.set(compX, compY, compZ);
        animGroup.add(compBase);
        compBaseGeo.dispose();

        const compBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCompass * 0.84, L.compassH * 0.88], [L.rCompass * 1.04, L.compassH * 0.88],
            [L.rCompass * 1.04, L.compassH + 0.007 * S], [L.rCompass * 0.84, L.compassH + 0.007 * S]
        ], 18));
        const compBezel = makeMesh('compass_bezel_ring', compBezelGeo, matGold);
        compBezel.position.set(compX, compY, compZ);
        animGroup.add(compBezel);
        compBezelGeo.dispose();

        mountSurfaceDecal('compass_dial_decal', compBase, matCompassDecal, [L.rCompass * 1.54, L.rCompass * 1.54], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const needleGeo = makeBeveledExtrude([
            [0, L.rCompass * 0.68], [0.006 * S, 0], [0, -L.rCompass * 0.68], [-0.006 * S, 0]
        ], 0.003 * S, 0.001 * S, { axis: 'y' });
        const needleMesh = makeMesh('compass_needle', needleGeo, matGlow, false);
        needleMesh.position.set(compX, compY + L.compassH + 0.006 * S, compZ);
        needleMesh.rotation.y = 0.42;
        animGroup.add(needleMesh);
        needleGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, L.compassH + 0.006 * S], [L.rCompass * 0.85, L.compassH + 0.006 * S],
            [L.rCompass * 0.85, L.compassH + 0.011 * S], [0, L.compassH + 0.014 * S]
        ], 16);
        const glassMesh = makeMesh('compass_glass_lens', glassGeo, matGlass, false);
        glassMesh.position.set(compX, compY, compZ);
        animGroup.add(glassMesh);
        glassGeo.dispose();

        const loopGeo = new THREE.TorusGeometry(0.012 * S, 0.0035 * S, 8, 12);
        const loopMesh = makeMesh('compass_crown_loop', loopGeo, matGold);
        loopMesh.position.set(compX, compY + L.compassH * 0.55, compZ + L.rCompass + 0.009 * S);
        loopMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(loopMesh);
        loopGeo.dispose();

        // Hinged Compass Lid (Zeroed rest pivot + preview open angle in offset group)
        const lidPivot = mountPivotAtLocal('compass_lid_pivot', animGroup, [compX, compY + L.compassH + 0.002 * S, compZ - L.rCompass * 0.98], {
            role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-115, 0] }, defaultOpenRatio: 0.62
        });
        const lidOffset = makeOffsetGroup(lidPivot, 'compass_lid_offset', { rot: [-1.18, 0, 0] });

        const lidCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCompass * 1.02, 0], [L.rCompass * 0.98, 0.009 * S],
            [L.rCompass * 0.65, 0.014 * S], [0, 0.015 * S]
        ], 18));
        const lidCap = markNamedPart(makeMesh('compass_hinged_lid', lidCapGeo, matBrass));
        lidCap.position.set(0, 0, L.rCompass * 0.98);
        lidOffset.add(lidCap);
        lidCapGeo.dispose();

        const lidGemGeo = new THREE.SphereGeometry(0.008 * S, 10, 8);
        const lidGem = makeMesh('compass_lid_gem', lidGemGeo, matGlow, false);
        lidGem.position.set(0, 0.014 * S, L.rCompass * 0.98);
        lidGem.scale.set(1.0, 0.55, 1.0);
        lidOffset.add(lidGem);
        lidGemGeo.dispose();

        // Gold Doubloon Stack (Back-Left Corner Weight)
        const coinBaseX = -L.sheetW * 0.26;
        const coinBaseZ = -L.sheetD * 0.21;
        const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCoin * 0.96, 0], [L.rCoin, L.coinH * 0.25],
            [L.rCoin, L.coinH * 0.75], [L.rCoin * 0.94, L.coinH], [0, L.coinH]
        ], 14));
        for (let ci = 0; ci < 4; ci++) {
            const coin = makeMesh(`gold_doubloon_${ci + 1}`, coinGeo, matGold);
            const jx = (rand() - 0.5) * 0.007 * S;
            const jz = (rand() - 0.5) * 0.007 * S;
            coin.position.set(coinBaseX + jx, L.sheetTopY - 0.002 * S + ci * (L.coinH - 0.0005 * S), coinBaseZ + jz);
            animGroup.add(coin);
        }
        const looseCoin = makeMesh('gold_doubloon_loose', coinGeo, matGold);
        looseCoin.position.set(coinBaseX + L.rCoin * 1.95, L.sheetTopY - 0.002 * S, coinBaseZ + L.rCoin * 0.55);
        animGroup.add(looseCoin);
        coinGeo.dispose();

        // Sculpted Navigator's Feather Quill (Back-Right)
        const qBaseX = L.sheetW * 0.14;
        const qBaseZ = -L.sheetD * 0.24;
        const quillPts = [
            [qBaseX - 0.075 * S, L.sheetTopY + 0.005 * S, qBaseZ + 0.022 * S],
            [qBaseX - 0.020 * S, L.sheetTopY + 0.012 * S, qBaseZ + 0.004 * S],
            [qBaseX + 0.045 * S, L.sheetTopY + 0.022 * S, qBaseZ - 0.014 * S],
            [qBaseX + 0.095 * S, L.sheetTopY + 0.032 * S, qBaseZ - 0.026 * S]
        ];
        const quillShaftGeo = makeTaperedTube(quillPts, [0.0045 * S, 0.005 * S, 0.0038 * S, 0.002 * S], 10, 6);
        animGroup.add(makeMesh('navigator_quill_shaft', quillShaftGeo, matQuill));
        quillShaftGeo.dispose();

        const quillVaneGeo = makeTaperedTube(quillPts.slice(1), [0.014 * S, 0.020 * S, 0.004 * S], 10, 6, {
            profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh('navigator_quill_vane', quillVaneGeo, matQuill)));
        quillVaneGeo.dispose();

        const nibGeo = makeLatheProfile([
            [0, 0], [0.005 * S, 0.006 * S], [0.0045 * S, 0.018 * S], [0, 0.022 * S]
        ], 8);
        const nibMesh = makeMesh('navigator_quill_nib', nibGeo, matBrass);
        nibMesh.position.set(qBaseX - 0.075 * S, L.sheetTopY + 0.005 * S, qBaseZ + 0.022 * S);
        nibMesh.rotation.set(0, -0.30, Math.PI * 0.5);
        animGroup.add(nibMesh);
        nibGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.rRoll * 0.9, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pirate_map_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}