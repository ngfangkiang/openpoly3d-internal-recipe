// Asset: poker_chip | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted clay-composite casino poker chip stack with 3-tone edge spots, recessed medallion decals, optional brass security rim, and walnut-felt tray.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
    id: 'poker_chip',
    name: 'Casino Poker Chip',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_token', 'stackable_prop'],
    sceneTags: ['poker', 'chip', 'casino', 'boardgame', 'token', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        denomination: { type: 'select', group: 'style', default: '500_purple', options: ['100_black', '500_purple', '1000_crimson', '5000_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackCount: { type: 'number', group: 'proportion', default: 3, min: 1, max: 5, step: 1 },
        hasMetalRim: { type: 'boolean', group: 'structure', default: true },
        hasFeltTray: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal $500 Stack',
            values: { denomination: '500_purple', accentColor: '', stackCount: 3, hasMetalRim: true, hasFeltTray: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Single $100 Chip',
            values: { denomination: '100_black', accentColor: '', stackCount: 1, hasMetalRim: false, hasFeltTray: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'High-Roller VIP Stack',
            values: { denomination: '5000_gold', accentColor: '', stackCount: 5, hasMetalRim: true, hasFeltTray: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Neon Lounge Chips',
            values: { denomination: '1000_crimson', accentColor: '#00E5FF', stackCount: 2, hasMetalRim: true, hasFeltTray: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Collector Tray Chip',
            values: { denomination: '1000_crimson', accentColor: '#FF9E2C', stackCount: 1, hasMetalRim: true, hasFeltTray: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['casino_playing_cards', 'wooden_dice_cup', 'ivory_gaming_dice', 'dealer_button_puck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const denomination = pick(options.denomination, ['100_black', '500_purple', '1000_crimson', '5000_gold'], '500_purple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackCount = clampInt(options.stackCount, 1, 5, 3);
    const hasMetalRim = options.hasMetalRim !== undefined ? Boolean(options.hasMetalRim) : true;
    const hasFeltTray = Boolean(options.hasFeltTray);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ denomination, accentColor, stackCount, hasMetalRim, hasFeltTray, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: denomination === '5000_gold' ? 'legendary' : denomination === '1000_crimson' ? 'epic' : 'rare'
    });

    const PALETTES = {
        '100_black': { label: '$100', clay: '#2E333B', spot: '#FFF6E5', metal: '#B8C4D0', glow: '#00E5FF', suit: '♠' },
        '500_purple': { label: '$500', clay: '#5B3A8C', spot: '#FFF6E5', metal: '#D4A24C', glow: '#FF9E2C', suit: '♦' },
        '1000_crimson': { label: '$1K', clay: '#B52B3B', spot: '#FFF6E5', metal: '#E0B254', glow: '#FF3B6B', suit: '♥' },
        '5000_gold': { label: '$5K', clay: '#2F6FD6', spot: '#FFF6E5', metal: '#E6B84C', glow: '#FFD166', suit: '♣' }
    };
    const pal = PALETTES[denomination] || PALETTES['500_purple'];
    const glowHex = resolveHex(accentColor, pal.glow);

    const rChip = 0.165 * S;
    const chipH = 0.052 * S;
    const rInlayRim = rChip * 0.66;
    const rInlay = rChip * 0.54;
    const trayH = 0.036 * S;
    const trayFloorY = 0.022 * S;
    const stackBaseY = hasFeltTray ? trayFloorY - 0.001 * S : 0;

    const L = strictLayout({
        S,
        stackCount,
        hasMetalRim: hasMetalRim ? 1 : 0,
        hasFeltTray: hasFeltTray ? 1 : 0,
        rChip,
        chipH,
        rInlayRim,
        rInlay,
        rTray: rChip * 1.30,
        rWell: rChip * 1.13,
        trayH,
        trayFloorY,
        stackBaseY,
        rStud: 0.0085 * S,
        totalH: stackBaseY + stackCount * chipH
    });

    const matClay = makeMat('mat_chip_clay', 'primary_surface', {
        color: pal.clay,
        roughness: 0.62,
        metalness: 0.02,
        microKind: 'knurled_grip',
        aoMode: 'warm',
        aoAxis: 'y'
    });
    const matSpot = makeMat('mat_chip_spot', 'secondary_trim', {
        color: pal.spot,
        roughness: 0.48,
        metalness: 0.02,
        aoMode: 'warm',
        aoAxis: 'y'
    });
    const matInlay = makeMat('mat_chip_inlay', 'secondary_trim', {
        color: '#FFF9EE',
        roughness: 0.16,
        metalness: 0.06,
        aoMode: 'warm',
        aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_chip_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoMode: 'warm',
        aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_chip_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.18,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matTrayWood = makeMat('mat_tray_wood', 'wood_natural', {
        color: '#6E4726',
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood',
        aoMode: 'warm',
        aoAxis: 'y'
    });
    const matTrayFelt = makeMat('mat_tray_felt', 'cloth_accent', {
        color: '#256B45',
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'cloth_fold',
        aoMode: 'warm',
        aoAxis: 'radial_y'
    });

    const matDecal = makeCanvasDecal('mat_chip_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.48;

        ctx.fillStyle = '#FFF9EE';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.clay;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.87, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.016;
        ctx.setLineDash([w * 0.032, w * 0.022]);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = pal.clay;
        ctx.font = `900 ${Math.round(w * 0.25)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, cx, cy + h * 0.02, w * 0.58);

        ctx.fillStyle = glowHex;
        ctx.font = `700 ${Math.round(w * 0.11)}px Georgia, serif`;
        ctx.fillText(pal.suit, cx, cy - h * 0.24, w * 0.24);
        ctx.fillText(pal.suit, cx, cy + h * 0.27, w * 0.24);
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.20,
        metalness: 0.08,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.28,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.denomination] || PALETTES['500_purple'];
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chip_clay) matByName.mat_chip_clay.color.set(p.clay);
        if (matByName.mat_chip_spot) matByName.mat_chip_spot.color.set(p.spot);
        if (matByName.mat_chip_metal) matByName.mat_chip_metal.color.set(p.metal);
        if (matByName.mat_chip_glow) {
            matByName.mat_chip_glow.color.set(g);
            setDayEmissive(matByName.mat_chip_glow, g, 0.22);
            setNightEmissive(matByName.mat_chip_glow, g, 1.35);
        }
        if (matByName.mat_chip_decal) {
            setNightEmissive(matByName.mat_chip_decal, g, 0.28);
        }
    });

    if (hasFeltTray) {
        const trayGroup = makeGroup('casino_tray_group');
        const trayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rTray * 0.94, 0],
            [L.rTray, 0.009 * S],
            [L.rTray, L.trayH - 0.006 * S],
            [L.rTray - 0.008 * S, L.trayH],
            [L.rWell + 0.006 * S, L.trayH],
            [L.rWell, L.trayH - 0.005 * S],
            [L.rWell, L.trayFloorY - 0.004 * S],
            [0, L.trayFloorY - 0.004 * S]
        ], 24));
        trayGroup.add(markNamedPart(makeMesh('casino_tray_base', trayGeo, matTrayWood)));
        trayGeo.dispose();

        const feltGeo = makeLatheProfile([
            [0, L.trayFloorY - 0.005 * S],
            [L.rWell - 0.003 * S, L.trayFloorY - 0.005 * S],
            [L.rWell - 0.003 * S, L.trayFloorY],
            [0, L.trayFloorY]
        ], 22);
        trayGroup.add(markNamedPart(makeMesh('casino_tray_felt', feltGeo, matTrayFelt)));
        feltGeo.dispose();

        const trayRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rTray - 0.002 * S, 0.011 * S],
            [L.rTray + 0.004 * S, 0.013 * S],
            [L.rTray + 0.004 * S, 0.024 * S],
            [L.rTray - 0.002 * S, 0.026 * S]
        ], 24));
        trayGroup.add(makeMesh('casino_tray_brass_band', trayRimGeo, matMetal));
        trayRimGeo.dispose();

        const footStudGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const stud = makeMesh(`casino_tray_stud_${i + 1}`, footStudGeo, matMetal);
            stud.position.set(Math.cos(a) * (L.rTray - 0.014 * S), L.trayH, Math.sin(a) * (L.rTray - 0.014 * S));
            trayGroup.add(stud);
        }
        footStudGeo.dispose();
        animGroup.add(trayGroup);
    }

    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.010 * S],
        [L.rInlayRim, 0.010 * S],
        [L.rInlayRim + 0.006 * S, 0],
        [L.rChip - 0.008 * S, 0],
        [L.rChip, 0.008 * S],
        [L.rChip, L.chipH * 0.36],
        [L.rChip - 0.004 * S, L.chipH * 0.42],
        [L.rChip - 0.004 * S, L.chipH * 0.58],
        [L.rChip, L.chipH * 0.64],
        [L.rChip, L.chipH - 0.008 * S],
        [L.rChip - 0.008 * S, L.chipH],
        [L.rInlayRim + 0.006 * S, L.chipH],
        [L.rInlayRim, L.chipH - 0.010 * S],
        [0, L.chipH - 0.010 * S]
    ], 22));

    const innerRingTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInlay + 0.007 * S, L.chipH - 0.011 * S],
        [L.rInlayRim - 0.002 * S, L.chipH - 0.011 * S],
        [L.rInlayRim - 0.002 * S, L.chipH - 0.002 * S],
        [L.rInlay + 0.010 * S, L.chipH - 0.001 * S],
        [L.rInlay + 0.007 * S, L.chipH - 0.004 * S]
    ], 22));

    const innerRingBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInlay + 0.007 * S, 0.004 * S],
        [L.rInlay + 0.010 * S, 0.001 * S],
        [L.rInlayRim - 0.002 * S, 0.002 * S],
        [L.rInlayRim - 0.002 * S, 0.011 * S],
        [L.rInlay + 0.007 * S, 0.011 * S]
    ], 22));

    const inlayTopGeo = makeLatheProfile([
        [0, L.chipH - 0.011 * S],
        [L.rInlay, L.chipH - 0.011 * S],
        [L.rInlay, L.chipH - 0.004 * S],
        [L.rInlay - 0.004 * S, L.chipH - 0.0025 * S],
        [0, L.chipH - 0.0025 * S]
    ], 20);

    const inlayBotGeo = makeLatheProfile([
        [0, 0.0025 * S],
        [L.rInlay - 0.004 * S, 0.0025 * S],
        [L.rInlay, 0.004 * S],
        [L.rInlay, 0.011 * S],
        [0, 0.011 * S]
    ], 20);

    const glowRingGeo = makeLatheProfile([
        [L.rInlay - 0.001 * S, L.chipH - 0.010 * S],
        [L.rInlay + 0.008 * S, L.chipH - 0.010 * S],
        [L.rInlay + 0.008 * S, L.chipH - 0.002 * S],
        [L.rInlay + 0.001 * S, L.chipH - 0.002 * S]
    ], 22);

    const metalRimGeo = hasMetalRim ? bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rChip - 0.006 * S, L.chipH * 0.40],
        [L.rChip + 0.002 * S, L.chipH * 0.43],
        [L.rChip + 0.002 * S, L.chipH * 0.57],
        [L.rChip - 0.006 * S, L.chipH * 0.60]
    ], 22)) : null;

    const spotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.chipH - 0.010 * S, 0.036 * S, 0.004 * S, 1, 2.3));
    const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.chipH - 0.016 * S, 0.039 * S, 0.003 * S, 1, 2.4));
    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);

    for (let idx = 0; idx < stackCount; idx++) {
        const chipGroup = makeGroup(`poker_chip_${idx + 1}`);
        const jitterX = idx === 0 ? 0 : (rand() - 0.5) * 0.014 * S;
        const jitterZ = idx === 0 ? 0 : (rand() - 0.5) * 0.014 * S;
        const yaw = idx === 0 ? 0 : (idx * 0.42 + (rand() - 0.5) * 0.25);
        chipGroup.position.set(jitterX, L.stackBaseY + idx * (L.chipH - 0.0005 * S), jitterZ);
        chipGroup.rotation.y = yaw;

        const bodyMesh = makeMesh(`chip_${idx + 1}_body`, bodyGeo, matClay);
        chipGroup.add(idx === stackCount - 1 ? markNamedPart(bodyMesh) : bodyMesh);
        chipGroup.add(makeMesh(`chip_${idx + 1}_inner_ring_top`, innerRingTopGeo, matMetal));
        chipGroup.add(makeMesh(`chip_${idx + 1}_inner_ring_bot`, innerRingBotGeo, matMetal));

        const topInlayMesh = makeMesh(`chip_${idx + 1}_inlay_top`, inlayTopGeo, matInlay);
        const botInlayMesh = makeMesh(`chip_${idx + 1}_inlay_bot`, inlayBotGeo, matInlay);
        chipGroup.add(idx === stackCount - 1 ? markNamedPart(topInlayMesh) : topInlayMesh);
        chipGroup.add(botInlayMesh);

        chipGroup.add(makeMesh(`chip_${idx + 1}_glow_ring`, glowRingGeo, matGlow, false));

        if (metalRimGeo) {
            chipGroup.add(makeMesh(`chip_${idx + 1}_metal_rim`, metalRimGeo, matMetal));
        }

        for (let sIdx = 0; sIdx < 6; sIdx++) {
            const ang = (sIdx / 6) * Math.PI * 2;
            const sinA = Math.sin(ang);
            const cosA = Math.cos(ang);

            const spot = makeMesh(`chip_${idx + 1}_edge_spot_${sIdx + 1}`, spotGeo, matSpot);
            spot.position.set(sinA * (L.rChip - 0.014 * S), L.chipH * 0.5, cosA * (L.rChip - 0.014 * S));
            spot.rotation.y = ang;
            chipGroup.add(spot);

            const pip = makeMesh(`chip_${idx + 1}_edge_pip_${sIdx + 1}`, pipGeo, matGlow, false);
            pip.position.set(sinA * (L.rChip - 0.013 * S), L.chipH * 0.5, cosA * (L.rChip - 0.013 * S));
            pip.rotation.y = ang;
            chipGroup.add(pip);
        }

        if (idx === stackCount - 1) {
            for (let pIdx = 0; pIdx < 6; pIdx++) {
                const ang = ((pIdx + 0.5) / 6) * Math.PI * 2;
                const stud = makeMesh(`chip_top_rim_stud_${pIdx + 1}`, studGeo, matMetal);
                stud.position.set(Math.sin(ang) * (L.rChip * 0.82), L.chipH - 0.001 * S, Math.cos(ang) * (L.rChip * 0.82));
                stud.scale.set(1.0, 0.45, 1.0);
                chipGroup.add(stud);
            }
            mountSurfaceDecal('chip_top_medallion_decal', topInlayMesh, matDecal, [L.rInlay * 1.80, L.rInlay * 1.80], {
                face: '+y',
                shape: 'circle',
                surfaceOffset: 0.0045,
                conformToSurface: 'auto',
                parent: chipGroup
            });
        }

        if (idx === 0) {
            mountSurfaceDecal('chip_bot_medallion_decal', botInlayMesh, matDecal, [L.rInlay * 1.80, L.rInlay * 1.80], {
                face: '-y',
                shape: 'circle',
                surfaceOffset: 0.0045,
                conformToSurface: 'auto',
                parent: chipGroup
            });
        }

        animGroup.add(chipGroup);
    }

    bodyGeo.dispose();
    innerRingTopGeo.dispose();
    innerRingBotGeo.dispose();
    inlayTopGeo.dispose();
    inlayBotGeo.dispose();
    glowRingGeo.dispose();
    if (metalRimGeo) metalRimGeo.dispose();
    spotGeo.dispose();
    pipGeo.dispose();
    studGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_poker_chip_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}