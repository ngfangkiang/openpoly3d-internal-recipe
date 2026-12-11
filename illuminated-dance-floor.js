// Asset: illuminated_dance_floor | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Modular LED stage platform with beveled acrylic tiles, localized night-safe glow, perimeter ramps, corner light bollards, and rear DMX box.

export const meta = {
    id: 'illuminated_dance_floor',
    name: 'Illuminated Dance Floor',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stage_platform', 'illuminated_tiles', 'surface_placement', 'night_light'],
    sceneTags: ['dance_floor', 'disco', 'music_stage', 'stage', 'neon', 'led', 'nightclub', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'retro_disco', options: ['retro_disco', 'cyber_club', 'gold_gala'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gridSize: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasCornerPosts: { type: 'boolean', group: 'structure', default: true },
        hasEntryRamps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Retro Disco 4x4',
            values: { colorway: 'retro_disco', accentColor: '', gridSize: 4, hasCornerPosts: true, hasEntryRamps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Club 3x3',
            values: { colorway: 'cyber_club', accentColor: '', gridSize: 3, hasCornerPosts: false, hasEntryRamps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Gala 5x5',
            values: { colorway: 'gold_gala', accentColor: '', gridSize: 5, hasCornerPosts: true, hasEntryRamps: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Midnight Cyber Glow',
            values: { colorway: 'cyber_club', accentColor: '#00E5FF', gridSize: 4, hasCornerPosts: true, hasEntryRamps: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Ramp Stage',
            values: { colorway: 'retro_disco', accentColor: '#FF3B6B', gridSize: 4, hasCornerPosts: false, hasEntryRamps: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['dj_turntable_booth', 'mirror_disco_ball', 'stage_truss_spotlight', 'club_subwoofer_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['retro_disco', 'cyber_club', 'gold_gala'], 'retro_disco');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gridSize = clampInt(options.gridSize, 3, 5, 4);
    const hasCornerPosts = options.hasCornerPosts !== undefined ? Boolean(options.hasCornerPosts) : true;
    const hasEntryRamps = options.hasEntryRamps !== undefined ? Boolean(options.hasEntryRamps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gridSize, hasCornerPosts, hasEntryRamps, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        retro_disco: {
            plinth: '#262A34', frame: '#3A414E', metal: '#C4CED8',
            tileA: '#3B6FD8', tileB: '#D44878', tileC: '#3B9E8C',
            ledA: '#FF3B6B', ledB: '#00E5FF', badgeBg: '#1D222C'
        },
        cyber_club: {
            plinth: '#1E222B', frame: '#2E3442', metal: '#AEB9C6',
            tileA: '#2B4E8A', tileB: '#6238A8', tileC: '#1F7A8C',
            ledA: '#00E5FF', ledB: '#FF3B6B', badgeBg: '#151924'
        },
        gold_gala: {
            plinth: '#292522', frame: '#443C36', metal: '#D4A24C',
            tileA: '#FFF4DE', tileB: '#D9B16C', tileC: '#58504A',
            ledA: '#FF9E2C', ledB: '#FFF2A6', badgeBg: '#231E1A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.retro_disco;
    const ledAHex = resolveHex(accentColor, pal.ledA);
    const ledBHex = pal.ledB;

    const tilePitch = 0.48 * S;
    const gridSpan = gridSize * tilePitch;
    const borderW = 0.16 * S;
    const deckW = gridSpan + borderW * 2;
    const plinthH = 0.055 * S;
    const deckH = 0.095 * S;

    const L = strictLayout({
        S, gridSize, tilePitch, gridSpan, borderW,
        deckW, deckD: deckW,
        plinthW: deckW + 0.044 * S, plinthD: deckW + 0.044 * S, plinthH,
        deckH, deckY: plinthH - 0.008 * S,
        deckTopY: plinthH + deckH - 0.008 * S,
        recessDepth: 0.046 * S,
        tileW: tilePitch - 0.032 * S,
        tileH: 0.036 * S,
        rampD: 0.24 * S, rampH: plinthH + deckH - 0.014 * S,
        rampLen: gridSpan * 0.72,
        postH: 0.56 * S,
        dmxW: 0.34 * S, dmxH: 0.11 * S, dmxD: 0.12 * S
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matPlinth = makeMat('mat_floor_plinth', 'primary_surface', {
        color: pal.plinth, roughness: 0.86, metalness: 0.02, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_floor_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.65, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_floor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matTileA = makeMat('mat_tile_a', 'secondary_trim', {
        color: pal.tileA, roughness: 0.16, metalness: 0.08, clearcoat: 0.6, clearcoatRoughness: 0.12
    });
    const matTileB = makeMat('mat_tile_b', 'secondary_trim', {
        color: pal.tileB, roughness: 0.16, metalness: 0.08, clearcoat: 0.6, clearcoatRoughness: 0.12
    });
    const matTileC = makeMat('mat_tile_c', 'secondary_trim', {
        color: pal.tileC, roughness: 0.18, metalness: 0.08, clearcoat: 0.5, clearcoatRoughness: 0.14
    });
    const matGlass = makeMat('mat_bollard_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
    });
    const matLedA = makeMat('mat_led_a', 'emissive_core', {
        color: ledAHex, roughness: 0.14, metalness: 0.05,
        emissive: ledAHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: ledAHex, dayEmissiveIntensity: 0.35,
        nightEmissive: ledAHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matLedB = makeMat('mat_led_b', 'emissive_core', {
        color: ledBHex, roughness: 0.14, metalness: 0.05,
        emissive: ledBHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: ledBHex, dayEmissiveIntensity: 0.28,
        nightEmissive: ledBHex, nightEmissiveIntensity: 1.65, nightUseAccent: false
    });

    const matFrontBadge = makeCanvasDecal('mat_stage_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        const bars = 12;
        const barW = (w - 90) / bars;
        const heights = [0.35, 0.62, 0.85, 0.54, 0.92, 0.70, 0.45, 0.88, 0.96, 0.64, 0.48, 0.32];
        for (let i = 0; i < bars; i++) {
            const bh = heights[i] * (h * 0.44);
            ctx.fillStyle = i % 2 === 0 ? ledAHex : ledBHex;
            ctx.fillRect(45 + i * barW + 4, h * 0.58 - bh, barW - 8, bh);
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STAGE PULSE MK-IV', w * 0.5, h * 0.78, w - 64);
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.28, metalness: 0.15,
        dayEmissive: ledAHex, dayEmissiveIntensity: 0.12, nightEmissive: ledAHex, nightEmissiveIntensity: 0.55
    });

    const matDmxPanel = makeCanvasDecal('mat_dmx_panel_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6C7888';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(24, 24, w - 48, 36);
        ctx.fillStyle = '#181C24';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DMX-512 LED CONTROLLER', w * 0.5, 42, w - 72);
        ctx.fillStyle = '#0D1117';
        ctx.fillRect(32, 82, 168, 84);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        ctx.strokeRect(32, 82, 168, 84);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('CH 016', 116, 126, 152);
        ctx.fillStyle = '#C4CED8';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('AC IN  240V', 228, 108, 240);
        ctx.fillText('SYNC   AUTO', 228, 146, 240);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('CAUTION: HIGH LUMEN', 32, 212, w - 64);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.34, metalness: 0.12,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.08, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.retro_disco;
        const gA = rHex(applied.accentColor, p.ledA);
        const gB = p.ledB;
        if (matByName.mat_floor_plinth) matByName.mat_floor_plinth.color.set(p.plinth);
        if (matByName.mat_floor_frame) matByName.mat_floor_frame.color.set(p.frame);
        if (matByName.mat_floor_metal) matByName.mat_floor_metal.color.set(p.metal);
        if (matByName.mat_tile_a) matByName.mat_tile_a.color.set(p.tileA);
        if (matByName.mat_tile_b) matByName.mat_tile_b.color.set(p.tileB);
        if (matByName.mat_tile_c) matByName.mat_tile_c.color.set(p.tileC);
        if (matByName.mat_led_a) {
            matByName.mat_led_a.color.set(gA);
            setDayEmissive(matByName.mat_led_a, gA, 0.35);
            setNightEmissive(matByName.mat_led_a, gA, 1.85);
        }
        if (matByName.mat_led_b) {
            matByName.mat_led_b.color.set(gB);
            setDayEmissive(matByName.mat_led_b, gB, 0.28);
            setNightEmissive(matByName.mat_led_b, gB, 1.65);
        }
        if (matByName.mat_stage_badge_decal) {
            setDayEmissive(matByName.mat_stage_badge_decal, gA, 0.12);
            setNightEmissive(matByName.mat_stage_badge_decal, gA, 0.55);
        }
        if (matByName.mat_dmx_panel_decal) {
            setDayEmissive(matByName.mat_dmx_panel_decal, gB, 0.08);
            setNightEmissive(matByName.mat_dmx_panel_decal, gB, 0.45);
        }
    });

    // 1. Primary multi-tier stage plinth & recessed LED deck housing
    const plinthMesh = markNamedPart(makeMesh(
        'floor_rubber_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, smooth),
        matPlinth
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const deckMesh = markNamedPart(makeMesh(
        'floor_main_deck',
        makeRecessedPanel(L.deckW, L.deckH, L.deckD, L.borderW, L.recessDepth, 0.008 * S, { upAxis: '+y' }),
        matFrame
    ));
    deckMesh.position.set(0, L.deckY + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    // Perimeter brushed-metal bezel rails, corner gussets & under-glow LED strips
    const railLen = L.deckW - 0.18 * S;
    const railThick = 0.024 * S;
    const railH = 0.018 * S;
    const railOffset = L.deckW * 0.5 - L.borderW * 0.5;
    const underStripGeoX = makeRoundedBox(L.gridSpan * 0.86, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    const underStripGeoZ = makeRoundedBox(0.014 * S, 0.012 * S, L.gridSpan * 0.86, 0.004 * S, 1, 2.5);
    const bezelGeoX = bakeConvexEdgeHighlight(makeRoundedBox(railLen, railH, railThick, 0.006 * S, 2, 2.5));
    const bezelGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(railThick, railH, railLen, 0.006 * S, 2, 2.5));

    for (const sgn of [-1, 1]) {
        const tagZ = sgn > 0 ? 'front' : 'back';
        const bezelZ = makeMesh(`floor_bezel_${tagZ}`, bezelGeoX, matMetal);
        bezelZ.position.set(0, L.deckTopY + railH * 0.5 - 0.006 * S, sgn * railOffset);
        const stripZ = makeMesh(`floor_underglow_${tagZ}`, underStripGeoX, sgn > 0 ? matLedA : matLedB, false);
        stripZ.position.set(0, L.plinthH + 0.006 * S, sgn * (L.deckD * 0.5 + 0.005 * S));
        animGroup.add(bezelZ, stripZ);

        const tagX = sgn > 0 ? 'left' : 'right';
        const bezelX = makeMesh(`floor_bezel_${tagX}`, bezelGeoZ, matMetal);
        bezelX.position.set(sgn * railOffset, L.deckTopY + railH * 0.5 - 0.006 * S, 0);
        const stripX = makeMesh(`floor_underglow_${tagX}`, underStripGeoZ, sgn > 0 ? matLedB : matLedA, false);
        stripX.position.set(sgn * (L.deckW * 0.5 + 0.005 * S), L.plinthH + 0.006 * S, 0);
        animGroup.add(bezelX, stripX);
    }
    bezelGeoX.dispose(); bezelGeoZ.dispose(); underStripGeoX.dispose(); underStripGeoZ.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.026 * S, 0.15 * S, 0.010 * S, 2, 2.4));
    const boltGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.010 * S], [0.006 * S, 0.015 * S], [0, 0.015 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.deckW * 0.5 - 0.08 * S);
            const cz = sz * (L.deckD * 0.5 - 0.08 * S);
            const gusset = markNamedPart(makeMesh(`floor_corner_gusset_${cTag}`, gussetGeo, matMetal));
            gusset.position.set(cx, L.deckTopY + 0.007 * S, cz);
            const bolt = makeMesh(`floor_corner_bolt_${cTag}`, boltGeo, matFrame);
            bolt.position.set(cx - sx * 0.038 * S, L.deckTopY + 0.018 * S, cz - sz * 0.038 * S);
            animGroup.add(gusset, bolt);
        }
    }
    gussetGeo.dispose(); boltGeo.dispose();

    // 2. LED Tile Grid & Recessed Divider Bars (offset in Y at crossings to avoid coplanar overlap)
    const cavityFloorY = L.deckTopY - L.recessDepth;
    const tileY = cavityFloorY + L.tileH * 0.5 + 0.004 * S;
    const tileTopY = cavityFloorY + L.tileH + 0.004 * S;
    const tileGeo = makeRoundedBox(L.tileW, L.tileH, L.tileW, 0.010 * S, 2, 2.4);
    const pipGeo = makeRoundedBox(L.tileW * 0.28, 0.010 * S, L.tileW * 0.28, 0.004 * S, 1, 2.4);
    const divBarXGeo = makeRoundedBox(L.gridSpan - 0.016 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    const divBarZGeo = makeRoundedBox(0.014 * S, 0.016 * S, L.gridSpan - 0.016 * S, 0.004 * S, 1, 2.5);

    for (let i = 1; i < L.gridSize; i++) {
        const offset = -L.gridSpan * 0.5 + i * L.tilePitch;
        const barX = makeMesh(`tile_divider_x_${i}`, divBarXGeo, matFrame);
        barX.position.set(0, cavityFloorY + 0.014 * S, offset);
        const barZ = makeMesh(`tile_divider_z_${i}`, divBarZGeo, matFrame);
        barZ.position.set(offset, cavityFloorY + 0.011 * S, 0);
        animGroup.add(barX, barZ);
    }
    divBarXGeo.dispose(); divBarZGeo.dispose();

    const tileMats = [matTileA, matTileB, matTileC];
    for (let ix = 0; ix < L.gridSize; ix++) {
        for (let iz = 0; iz < L.gridSize; iz++) {
            const tx = -L.gridSpan * 0.5 + (ix + 0.5) * L.tilePitch;
            const tz = -L.gridSpan * 0.5 + (iz + 0.5) * L.tilePitch;
            const matIdx = (ix + iz * 2) % 3;
            const tile = makeMesh(`led_tile_${ix}_${iz}`, tileGeo, tileMats[matIdx]);
            tile.position.set(tx, tileY, tz);
            animGroup.add(tile);

            if ((ix + iz) % 2 === 0) {
                const isA = (ix % 2 === 0);
                const pip = makeMesh(`led_core_pip_${ix}_${iz}`, pipGeo, isA ? matLedA : matLedB, false);
                pip.position.set(tx, tileTopY + 0.003 * S, tz);
                pip.rotation.y = Math.PI * 0.25;
                animGroup.add(pip);
            }
        }
    }
    tileGeo.dispose(); pipGeo.dispose();

    // 3. Front +Z Equalizer Badge Plate (unobstructed on front bezel)
    const badgeFrame = markNamedPart(makeMesh(
        'stage_front_badge_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.014 * S, 0.13 * S, 0.005 * S, 2, 2.5)),
        matMetal
    ));
    badgeFrame.position.set(0, L.deckTopY + 0.016 * S, L.deckD * 0.5 - L.borderW * 0.5);
    animGroup.add(badgeFrame);
    mountSurfaceDecal('stage_front_badge_decal', badgeFrame, matFrontBadge, [0.42 * S, 0.105 * S], {
        face: '+y', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // 4. Rear -Z DMX-512 Controller Box (hero asymmetry + back-3/4 detail)
    const dmxX = -L.deckW * 0.24;
    const dmxZ = -L.deckD * 0.5 + L.borderW * 0.52;
    const dmxY = L.deckTopY + L.dmxH * 0.5 - 0.006 * S;
    const dmxBox = markNamedPart(makeMesh(
        'stage_dmx_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dmxW, L.dmxH, L.dmxD, 0.012 * S, 2, 2.5)),
        matFrame
    ));
    dmxBox.position.set(dmxX, dmxY, dmxZ);
    animGroup.add(dmxBox);

    mountSurfaceDecal('stage_dmx_panel_decal', dmxBox, matDmxPanel, [L.dmxW * 0.84, L.dmxH * 0.78], {
        face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const dmxCap = makeMesh('stage_dmx_top_cap', makeRoundedBox(L.dmxW - 0.03 * S, 0.014 * S, L.dmxD - 0.024 * S, 0.005 * S, 1, 2.5), matMetal);
    dmxCap.position.set(dmxX, dmxY + L.dmxH * 0.5 + 0.004 * S, dmxZ);
    const dmxLed = makeMesh('stage_dmx_status_led', makeRoundedBox(0.08 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matLedB, false);
    dmxLed.position.set(dmxX + 0.09 * S, dmxY + L.dmxH * 0.5 + 0.012 * S, dmxZ + 0.015 * S);
    animGroup.add(dmxCap, dmxLed);

    const plugGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0.011 * S, 0.026 * S], [0, 0.026 * S]], 10);
    for (const px of [-0.07 * S, 0.07 * S]) {
        const plug = makeMesh(`dmx_xlr_port_${px > 0 ? 'l' : 'r'}`, plugGeo, matMetal);
        plug.position.set(dmxX + px, dmxY + 0.006 * S, dmxZ + L.dmxD * 0.5 - 0.004 * S);
        plug.rotation.x = Math.PI * 0.5;
        animGroup.add(plug);
    }
    plugGeo.dispose();

    for (const sgn of [-1, 1]) {
        const hx = dmxX + sgn * (L.dmxW * 0.5 + 0.014 * S);
        makeStrutBetween(`dmx_guard_handle_${sgn > 0 ? 'l' : 'r'}`, [hx, L.deckTopY + 0.006 * S, dmxZ - 0.03 * S], [hx, dmxY + 0.028 * S, dmxZ - 0.03 * S], 0.008 * S, matMetal, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween(`dmx_guard_top_${sgn > 0 ? 'l' : 'r'}`, [dmxX + sgn * (L.dmxW * 0.5 - 0.01 * S), dmxY + 0.028 * S, dmxZ - 0.03 * S], [hx, dmxY + 0.028 * S, dmxZ - 0.03 * S], 0.008 * S, matMetal, { parent: animGroup, embed: 0.006 * S });
    }

    // 5. Optional Perimeter Access Ramps (hasEntryRamps)
    if (hasEntryRamps) {
        const rampPts = [[0, 0], [L.rampD, 0], [L.rampD, 0.014 * S], [0, L.rampH]];
        const rampGeo = makeBeveledExtrude(rampPts, L.rampLen, 0.006 * S, { axis: 'x', bevelSegments: 2 });
        const treadGeo = makeRoundedBox(L.rampLen * 0.88, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5);
        const slopeAng = Math.atan2(L.rampH - 0.014 * S, L.rampD);
        const rampDefs = [
            { tag: 'front', pos: [0, 0, L.plinthD * 0.5 - 0.010 * S], ry: 0 },
            { tag: 'back', pos: [0, 0, -L.plinthD * 0.5 + 0.010 * S], ry: Math.PI },
            { tag: 'left', pos: [L.plinthW * 0.5 - 0.010 * S, 0, 0], ry: Math.PI * 0.5 },
            { tag: 'right', pos: [-L.plinthW * 0.5 + 0.010 * S, 0, 0], ry: -Math.PI * 0.5 }
        ];
        for (const rd of rampDefs) {
            const rGroup = new THREE.Group();
            rGroup.name = `entry_ramp_${rd.tag}_grp`;
            rGroup.position.set(rd.pos[0], rd.pos[1], rd.pos[2]);
            rGroup.rotation.y = rd.ry;
            const rampMesh = markNamedPart(makeMesh(`entry_ramp_${rd.tag}`, rampGeo, matMetal));
            rGroup.add(rampMesh);
            for (const frac of [0.34, 0.68]) {
                const tr = makeMesh(`entry_ramp_tread_${rd.tag}_${frac > 0.5 ? '2' : '1'}`, treadGeo, matPlinth);
                tr.position.set(0, L.rampH * (1 - frac) + 0.014 * S * frac + 0.004 * S, L.rampD * frac);
                tr.rotation.x = slopeAng;
                rGroup.add(tr);
            }
            animGroup.add(rGroup);
        }
        rampGeo.dispose(); treadGeo.dispose();
    }

    // 6. Optional Corner Truss Light Bollards (hasCornerPosts)
    if (hasCornerPosts) {
        const collarGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.048 * S, 0.038 * S], [0, 0.038 * S]], 12);
        const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.11 * S, 0.012 * S, 2, 2.4));
        const glowRingGeo = makeLatheProfile([[0.042 * S, 0], [0.050 * S, 0.008 * S], [0.050 * S, 0.032 * S], [0.042 * S, 0.040 * S]], 12);
        const lensGeo = makeLatheProfile([[0, 0], [0.040 * S, 0], [0.034 * S, 0.036 * S], [0, 0.048 * S]], 12);
        const baseY = L.deckTopY + 0.014 * S;
        const topY = baseY + L.postH;

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const px = sx * (L.deckW * 0.5 - 0.08 * S);
                const pz = sz * (L.deckD * 0.5 - 0.08 * S);

                const collar = markNamedPart(makeMesh(`corner_post_collar_${tag}`, collarGeo, matFrame));
                collar.position.set(px, baseY - 0.006 * S, pz);
                animGroup.add(collar);

                const sp = 0.026 * S;
                makeStrutBetween(`corner_post_rod_a_${tag}`, [px - sp, baseY + 0.016 * S, pz - sp], [px - sp, topY - 0.02 * S, pz - sp], 0.010 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
                makeStrutBetween(`corner_post_rod_b_${tag}`, [px + sp, baseY + 0.016 * S, pz + sp], [px + sp, topY - 0.02 * S, pz + sp], 0.010 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
                makeStrutBetween(`corner_post_brace_${tag}`, [px - sp, baseY + L.postH * 0.25, pz - sp], [px + sp, baseY + L.postH * 0.65, pz + sp], 0.007 * S, matFrame, { parent: animGroup, embed: 0.008 * S });

                const crown = makeMesh(`corner_post_crown_${tag}`, crownGeo, matFrame);
                crown.position.set(px, topY, pz);
                const ring = makeMesh(`corner_post_led_${tag}`, glowRingGeo, (sx * sz > 0) ? matLedA : matLedB, false);
                ring.position.set(px, topY - 0.056 * S, pz);
                const lens = makeMesh(`corner_post_lens_${tag}`, lensGeo, matGlass, false);
                lens.position.set(px, topY + 0.018 * S, pz);
                animGroup.add(crown, ring, lens);
            }
        }
        collarGeo.dispose(); crownGeo.dispose(); glowRingGeo.dispose(); lensGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, tileTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + (hasEntryRamps ? L.rampD : 0.04 * S)], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [L.gridSpan * 0.32, tileTopY, L.gridSpan * 0.32], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [-L.gridSpan * 0.32, tileTopY, -L.gridSpan * 0.32], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthMesh, deckMesh], { name: 'col_dance_floor_deck', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(dmxBox, { name: 'col_dmx_box', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}