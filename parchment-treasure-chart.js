// Asset: parchment_treasure_chart | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Unfurled vinyl-chibi treasure chart with rolled mahogany spindles, pocket compass, wax seal, wayfinder gem, and optional navigator tools.

export const meta = {
    id: 'parchment_treasure_chart',
    name: 'Parchment Treasure Chart',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'quest_map', 'treasure_clue'],
    sceneTags: ['map', 'scroll', 'parchment', 'treasure', 'pirate', 'compass', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chartWidth: { type: 'number', group: 'proportion', default: 0.50, min: 0.38, max: 0.62, step: 0.04 },
        rollRadius: { type: 'number', group: 'proportion', default: 0.036, min: 0.026, max: 0.048, step: 0.004 },
        hasNavTools: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Captain Chart',
            values: { rarity: 'epic', accentColor: '', chartWidth: 0.50, rollRadius: 0.036, hasNavTools: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Clue Scroll',
            values: { rarity: 'rare', accentColor: '', chartWidth: 0.38, rollRadius: 0.026, hasNavTools: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign Atlas',
            values: { rarity: 'legendary', accentColor: '', chartWidth: 0.62, rollRadius: 0.048, hasNavTools: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Arcane Night Chart',
            values: { rarity: 'epic', accentColor: '#00E5FF', chartWidth: 0.54, rollRadius: 0.038, hasNavTools: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sealed Relic Scroll',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', chartWidth: 0.46, rollRadius: 0.044, hasNavTools: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'brass_wayfinder_compass', 'golden_elixir_flask', 'pirate_spyglass_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeFeatherGeo, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chartWidth = clamp(options.chartWidth, 0.38, 0.62, 0.50);
    const rollRadius = clamp(options.rollRadius, 0.026, 0.048, 0.036);
    const hasNavTools = options.hasNavTools !== undefined ? Boolean(options.hasNavTools) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, chartWidth, rollRadius, hasNavTools, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { parchment: '#EFE3C8', paperCore: '#DEC99F', wood: '#8A5C36', leather: '#5E3D26', wax: '#2F6FD6', brass: '#B8C4D0', gem: '#00E5FF', ink: '#3B2818', mark: '#2F6FD6' },
        epic: { parchment: '#EBD5AD', paperCore: '#D6B784', wood: '#6E4726', leather: '#5A3A22', wax: '#C93B4B', brass: '#D4A24C', gem: '#FF9E2C', ink: '#3A2314', mark: '#C93B4B' },
        legendary: { parchment: '#E5C994', paperCore: '#CCA66A', wood: '#57341B', leather: '#472B18', wax: '#A82438', brass: '#E6B84C', gem: '#FF3B6B', ink: '#2F1B0E', mark: '#B81D33' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.gem);

    const mapW = chartWidth * S;
    const mapD = chartWidth * 0.72 * S;
    const rRoll = rollRadius * S;
    const rollX = mapW * 0.5 - rRoll;
    const flatW = Math.max(0.18 * S, rollX * 2 - rRoll * 0.30);
    const sheetH = 0.014 * S;
    const sheetBotY = 0.003 * S;
    const sheetTopY = sheetBotY + sheetH;
    const innerHalfW = Math.max(0.08 * S, rollX - rRoll - 0.010 * S);
    const innerHalfD = mapD * 0.5 - 0.016 * S;
    const rCompass = Math.min(0.044 * S, innerHalfW * 0.34);
    const rWax = Math.min(0.036 * S, innerHalfW * 0.28);

    const L = strictLayout({
        S,
        mapW,
        mapD,
        rRoll,
        rollX,
        flatW,
        sheetH,
        sheetBotY,
        sheetTopY,
        innerHalfW,
        innerHalfD,
        rSpindle: rRoll * 0.36,
        spindleLen: mapD + 0.068 * S,
        rCompass,
        compassH: 0.018 * S,
        compassX: innerHalfW - rCompass - 0.008 * S,
        compassZ: innerHalfD - rCompass - 0.008 * S,
        rWax,
        waxX: -(innerHalfW - rWax - 0.010 * S),
        waxZ: innerHalfD - rWax - 0.008 * S,
        rGem: 0.018 * S,
        pinX: innerHalfW * 0.16,
        pinZ: -innerHalfD * 0.06,
        rCoin: 0.019 * S,
        coinH: 0.005 * S,
        decalW: (rollX - rRoll) * 1.90,
        decalD: mapD * 0.88,
        hasNavTools
    });

    const matParchment = makeMat('mat_chart_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold',
        weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matPaperCore = makeMat('mat_chart_paper_core', 'primary_surface', {
        color: pal.paperCore, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWood = makeMat('mat_chart_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_chart_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
    });
    const matWax = makeMat('mat_chart_wax', 'cloth_accent', {
        color: pal.wax, roughness: 0.36, metalness: 0.05, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_chart_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_chart_glass', 'glass_clear', {
        color: '#C8EEFF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matGem = makeMat('mat_chart_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matFeather = makeMat('mat_chart_feather', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.62, metalness: 0.0, aoMode: 'warm'
    });

    const matMapDecal = makeCanvasDecal('mat_chart_map_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 18;
        ctx.fillStyle = pal.parchment;
        ctx.fillRect(pad, pad, w - pad * 2, h - pad * 2);

        const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.12, w * 0.5, h * 0.5, w * 0.54);
        grad.addColorStop(0, 'rgba(255,248,228,0.22)');
        grad.addColorStop(1, 'rgba(130,86,42,0.24)');
        ctx.fillStyle = grad;
        ctx.fillRect(pad, pad, w - pad * 2, h - pad * 2);

        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 5;
        ctx.strokeRect(pad + 6, pad + 6, w - (pad + 6) * 2, h - (pad + 6) * 2);
        ctx.lineWidth = 2;
        ctx.strokeRect(pad + 15, pad + 15, w - (pad + 15) * 2, h - (pad + 15) * 2);

        ctx.strokeStyle = 'rgba(72,48,26,0.22)';
        ctx.lineWidth = 1.5;
        for (let i = 1; i < 6; i++) {
            const gx = pad + 15 + ((w - (pad + 15) * 2) * i) / 6;
            ctx.beginPath(); ctx.moveTo(gx, pad + 15); ctx.lineTo(gx, h - pad - 15); ctx.stroke();
        }
        for (let j = 1; j < 4; j++) {
            const gy = pad + 15 + ((h - (pad + 15) * 2) * j) / 4;
            ctx.beginPath(); ctx.moveTo(pad + 15, gy); ctx.lineTo(w - pad - 15, gy); ctx.stroke();
        }

        ctx.fillStyle = 'rgba(184,142,88,0.34)';
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.56);
        ctx.bezierCurveTo(w * 0.20, h * 0.30, w * 0.42, h * 0.20, w * 0.60, h * 0.28);
        ctx.bezierCurveTo(w * 0.78, h * 0.32, w * 0.80, h * 0.56, w * 0.68, h * 0.68);
        ctx.bezierCurveTo(w * 0.56, h * 0.78, w * 0.32, h * 0.74, w * 0.24, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(65,42,22,0.42)';
        ctx.lineWidth = 2;
        for (const [mx, my, ms] of [[0.38, 0.40, 22], [0.46, 0.36, 26], [0.54, 0.41, 20]]) {
            ctx.beginPath();
            ctx.moveTo(w * mx - ms, h * my + ms * 0.6);
            ctx.lineTo(w * mx, h * my - ms * 0.5);
            ctx.lineTo(w * mx + ms, h * my + ms * 0.6);
            ctx.stroke();
        }

        ctx.strokeStyle = pal.mark;
        ctx.lineWidth = 5;
        ctx.setLineDash([12, 9]);
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.62);
        ctx.quadraticCurveTo(w * 0.42, h * 0.58, w * 0.50, h * 0.48);
        ctx.quadraticCurveTo(w * 0.56, h * 0.40, w * 0.58, h * 0.46);
        ctx.stroke();
        ctx.setLineDash([]);

        const xCx = w * 0.58, xCy = h * 0.46, xR = 18;
        ctx.strokeStyle = pal.mark;
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(xCx - xR, xCy - xR); ctx.lineTo(xCx + xR, xCy + xR);
        ctx.moveTo(xCx + xR, xCy - xR); ctx.lineTo(xCx - xR, xCy + xR);
        ctx.stroke();

        const rx = w * 0.21, ry = h * 0.28, rr = 26;
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < 4; k++) {
            const a = (k * Math.PI) * 0.5;
            ctx.beginPath();
            ctx.moveTo(rx + Math.cos(a) * rr * 1.25, ry + Math.sin(a) * rr * 1.25);
            ctx.lineTo(rx - Math.cos(a) * rr * 1.25, ry - Math.sin(a) * rr * 1.25);
            ctx.stroke();
        }

        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 26px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('ISLE OF GOLD', w * 0.50, h - pad - 28, w - (pad + 36) * 2);
    }, {
        width: 512, height: 384, roughness: 0.82, metalness: 0.0, transparent: true,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
    });

    const matCompassDecal = makeCanvasDecal('mat_chart_compass_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF7E4';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#3B2818';
        ctx.lineWidth = 8;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2); ctx.stroke();

        for (let i = 0; i < 16; i++) {
            const a = (i * Math.PI) / 8;
            const len = i % 4 === 0 ? 0.24 : 0.12;
            ctx.lineWidth = i % 4 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * (0.90 - len), cy + Math.sin(a) * r * (0.90 - len));
            ctx.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
            ctx.stroke();
        }
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62); ctx.lineTo(cx + 14, cy); ctx.lineTo(cx - 14, cy); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#2B3544';
        ctx.beginPath();
        ctx.moveTo(cx, cy + r * 0.58); ctx.lineTo(cx + 14, cy); ctx.lineTo(cx - 14, cy); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#3B2818';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('N', cx, cy - r * 0.66, r * 0.5);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.05, transparent: true, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_chart_parchment) matByName.mat_chart_parchment.color.set(p.parchment);
        if (matByName.mat_chart_paper_core) matByName.mat_chart_paper_core.color.set(p.paperCore);
        if (matByName.mat_chart_wood) matByName.mat_chart_wood.color.set(p.wood);
        if (matByName.mat_chart_leather) matByName.mat_chart_leather.color.set(p.leather);
        if (matByName.mat_chart_wax) matByName.mat_chart_wax.color.set(p.wax);
        if (matByName.mat_chart_brass) matByName.mat_chart_brass.color.set(p.brass);
        if (matByName.mat_chart_gem) {
            matByName.mat_chart_gem.color.set(g);
            setDayEmissive(matByName.mat_chart_gem, g, 0.30);
            setNightEmissive(matByName.mat_chart_gem, g, 1.35);
        }
        if (matByName.mat_chart_map_decal) {
            setDayEmissive(matByName.mat_chart_map_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_chart_map_decal, g, 0.22);
        }
    });

    const sheetGeo = makeRoundedBox(L.flatW, L.sheetH, L.mapD, 0.004 * S, 2, 2.35);
    const sheetMesh = markNamedPart(makeMesh('chart_parchment_sheet', sheetGeo, matParchment));
    sheetMesh.position.set(0, L.sheetBotY + L.sheetH * 0.5, 0);
    animGroup.add(sheetMesh);
    sheetGeo.dispose();

    mountSurfaceDecal('chart_map_decal', sheetMesh, matMapDecal, [L.decalW, L.decalD], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0035 * S, conformToSurface: 'auto'
    });

    const rollOuterGeo = makeLatheProfile([
        [0, -L.mapD * 0.5], [L.rRoll * 0.86, -L.mapD * 0.5],
        [L.rRoll, -L.mapD * 0.47], [L.rRoll * 1.03, 0],
        [L.rRoll, L.mapD * 0.47], [L.rRoll * 0.86, L.mapD * 0.5], [0, L.mapD * 0.5]
    ], 16);
    const rollCoreGeo = makeLatheProfile([
        [0, -L.mapD * 0.506], [L.rRoll * 0.68, -L.mapD * 0.506],
        [L.rRoll * 0.72, -L.mapD * 0.48], [L.rRoll * 0.72, L.mapD * 0.48],
        [L.rRoll * 0.68, L.mapD * 0.506], [0, L.mapD * 0.506]
    ], 12);
    const spindleGeo = makeLatheProfile([
        [0, -L.spindleLen * 0.5], [L.rSpindle, -L.spindleLen * 0.5],
        [L.rSpindle, L.spindleLen * 0.5], [0, L.spindleLen * 0.5]
    ], 12);
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSpindle * 1.25, 0], [L.rSpindle * 1.48, 0.014 * S],
        [L.rSpindle * 0.92, 0.028 * S], [0, 0.034 * S]
    ], 12));
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.007 * S], [L.rRoll * 1.08, -0.007 * S],
        [L.rRoll * 1.12, 0], [L.rRoll * 1.08, 0.007 * S], [0, 0.007 * S]
    ], 14));

    for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
        const rx = sgn * L.rollX;
        const roll = markNamedPart(makeMesh(`chart_roll_${tag}`, rollOuterGeo, matParchment));
        roll.rotation.x = Math.PI * 0.5;
        roll.position.set(rx, L.rRoll, 0);
        animGroup.add(roll);

        const core = makeMesh(`chart_roll_core_${tag}`, rollCoreGeo, matPaperCore);
        core.rotation.x = Math.PI * 0.5;
        core.position.set(rx, L.rRoll, 0);
        animGroup.add(core);

        const spindle = makeMesh(`chart_spindle_${tag}`, spindleGeo, matWood);
        spindle.rotation.x = Math.PI * 0.5;
        spindle.position.set(rx, L.rRoll, 0);
        animGroup.add(spindle);

        for (const [endTag, zSgn] of [['f', 1], ['b', -1]]) {
            const fin = makeMesh(`chart_finial_${endTag}${tag}`, finialGeo, matBrass);
            fin.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            fin.position.set(rx, L.rRoll, zSgn * (L.spindleLen * 0.5 - 0.004 * S));
            animGroup.add(fin);

            const col = makeMesh(`chart_collar_${endTag}${tag}`, collarGeo, matBrass);
            col.rotation.x = Math.PI * 0.5;
            col.position.set(rx, L.rRoll, zSgn * (L.mapD * 0.44));
            animGroup.add(col);
        }
    }
    rollOuterGeo.dispose();
    rollCoreGeo.dispose();
    spindleGeo.dispose();
    finialGeo.dispose();
    collarGeo.dispose();

    const strapPts = [
        [-L.rollX * 0.72, 0.005 * S, -L.mapD * 0.5 - 0.006 * S],
        [0, 0.005 * S, -L.mapD * 0.5 - 0.012 * S],
        [L.rollX * 0.72, 0.005 * S, -L.mapD * 0.5 - 0.006 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
    animGroup.add(makeMesh('chart_strap_back', strapGeo, matLeather));
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.4));
    const buckleMesh = makeMesh('chart_strap_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(0, 0.009 * S, -L.mapD * 0.5 - 0.008 * S);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const compBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCompass * 0.94, 0], [L.rCompass, L.compassH * 0.45],
        [L.rCompass * 0.96, L.compassH], [0, L.compassH]
    ], 18));
    const compBase = markNamedPart(makeMesh('compass_base', compBaseGeo, matBrass));
    compBase.position.set(L.compassX, L.sheetTopY - 0.002 * S, L.compassZ);
    animGroup.add(compBase);
    compBaseGeo.dispose();

    const compBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCompass * 0.78, L.compassH * 0.85], [L.rCompass * 1.04, L.compassH * 0.85],
        [L.rCompass * 1.02, L.compassH + 0.008 * S], [L.rCompass * 0.82, L.compassH + 0.008 * S]
    ], 18));
    const compBezel = makeMesh('compass_bezel', compBezelGeo, matBrass);
    compBezel.position.set(L.compassX, L.sheetTopY - 0.002 * S, L.compassZ);
    animGroup.add(compBezel);
    compBezelGeo.dispose();

    const dialPlateGeo = makeLatheProfile([
        [0, 0], [L.rCompass * 0.82, 0], [L.rCompass * 0.82, 0.004 * S], [0, 0.004 * S]
    ], 16);
    const dialPlate = makeMesh('compass_dial_plate', dialPlateGeo, matParchment);
    dialPlate.position.set(L.compassX, L.sheetTopY - 0.002 * S + L.compassH, L.compassZ);
    animGroup.add(dialPlate);
    dialPlateGeo.dispose();

    mountSurfaceDecal('compass_dial_decal', dialPlate, matCompassDecal, [L.rCompass * 1.46, L.rCompass * 1.46], {
        face: '+y', shape: 'circle', surfaceOffset: 0.002 * S
    });

    const needleGeo = makeRoundedBox(0.006 * S, 0.003 * S, L.rCompass * 1.15, 0.001 * S, 1, 2.2);
    const needleMesh = makeMesh('compass_needle', needleGeo, matWax);
    needleMesh.position.set(L.compassX, L.sheetTopY + L.compassH + 0.004 * S, L.compassZ);
    needleMesh.rotation.y = 0.42;
    animGroup.add(needleMesh);
    needleGeo.dispose();

    const compGlassGeo = makeLatheProfile([
        [0, L.compassH + 0.011 * S], [L.rCompass * 0.55, L.compassH + 0.010 * S],
        [L.rCompass * 0.84, L.compassH + 0.005 * S], [L.rCompass * 0.84, L.compassH + 0.002 * S]
    ], 16);
    const compGlass = makeMesh('compass_glass', compGlassGeo, matGlass, false);
    compGlass.position.set(L.compassX, L.sheetTopY - 0.002 * S, L.compassZ);
    animGroup.add(compGlass);
    compGlassGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 8, 14);
    const compRing = makeMesh('compass_ring', ringGeo, matBrass);
    compRing.rotation.x = Math.PI * 0.5;
    compRing.position.set(L.compassX, L.sheetTopY + L.compassH * 0.48, L.compassZ - L.rCompass - 0.006 * S);
    animGroup.add(compRing);
    ringGeo.dispose();

    const waxGeo = makeSmoothBlob(L.rWax, { wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.2, scaleX: 1.05, scaleY: 0.24, scaleZ: 1.02, seed: 19 });
    const waxMesh = markNamedPart(makeMesh('wax_seal_puddle', waxGeo, matWax));
    waxMesh.position.set(L.waxX, L.sheetTopY + 0.003 * S, L.waxZ);
    animGroup.add(waxMesh);
    waxGeo.dispose();

    const stampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rWax * 0.68, 0], [L.rWax * 0.72, 0.006 * S], [L.rWax * 0.56, 0.007 * S], [0, 0.004 * S]
    ], 14));
    const stampMesh = makeMesh('wax_seal_stamp', stampGeo, matWax);
    stampMesh.position.set(L.waxX, L.sheetTopY + 0.006 * S, L.waxZ);
    animGroup.add(stampMesh);
    stampGeo.dispose();

    for (const [rTag, dx, dz] of [['l', -0.024, 0.042], ['r', 0.020, 0.046]]) {
        const ribPts = [
            [L.waxX, L.sheetTopY + 0.004 * S, L.waxZ + 0.004 * S],
            [L.waxX + dx * 0.55 * S, L.sheetTopY + 0.003 * S, L.waxZ + dz * 0.55 * S],
            [L.waxX + dx * S, L.sheetTopY - 0.006 * S, L.waxZ + dz * S]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.009 * S, 0.011 * S, 0.008 * S], 8, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`wax_ribbon_${rTag}`, ribGeo, matWax));
        ribGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.pinX, L.sheetTopY - 0.001 * S, L.pinZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
    });
    const pinCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGem * 1.12, 0], [L.rGem * 1.24, 0.008 * S],
        [L.rGem * 0.88, 0.016 * S], [0, 0.016 * S]
    ], 10));
    corePivot.add(makeMesh('wayfinder_collar', pinCollarGeo, matBrass));
    pinCollarGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = markNamedPart(makeMesh('wayfinder_crystal', gemGeo, matGem, false));
    gemMesh.scale.set(0.85, 1.45, 0.85);
    gemMesh.position.set(0, 0.014 * S + L.rGem * 1.15, 0);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    if (L.hasNavTools) {
        const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCoin, 0], [L.rCoin, L.coinH], [L.rCoin * 0.86, L.coinH + 0.0015 * S], [0, L.coinH + 0.0015 * S]
        ], 14));
        const coinBaseX = L.innerHalfW - L.rCoin - 0.016 * S;
        const coinBaseZ = -(L.innerHalfD - L.rCoin - 0.016 * S);
        for (let i = 0; i < 4; i++) {
            const coin = makeMesh(`chart_coin_${i + 1}`, coinGeo, matBrass);
            const jx = (rand() - 0.5) * 0.006 * S;
            const jz = (rand() - 0.5) * 0.006 * S;
            coin.position.set(coinBaseX + jx, L.sheetTopY - 0.0015 * S + i * L.coinH, coinBaseZ + jz);
            coin.rotation.y = rand() * Math.PI;
            animGroup.add(coin);
        }
        coinGeo.dispose();

        const spyLen = Math.min(0.135 * S, L.innerHalfW * 0.88);
        const rSpy = 0.016 * S;
        const spyGroup = new THREE.Group();
        spyGroup.name = 'spyglass_assembly';
        const spyX = -(L.innerHalfW - spyLen * 0.5 - 0.012 * S);
        const spyZ = -(L.innerHalfD - rSpy * 1.45 - 0.010 * S);
        spyGroup.position.set(spyX, L.sheetTopY + rSpy - 0.002 * S, spyZ);
        spyGroup.rotation.y = 0.22;
        animGroup.add(spyGroup);

        const spyBodyGeo = makeLatheProfile([
            [0, -spyLen * 0.45], [rSpy * 0.78, -spyLen * 0.45],
            [rSpy * 1.0, spyLen * 0.12], [0, spyLen * 0.12]
        ], 14);
        const spyBody = markNamedPart(makeMesh('spyglass_body', spyBodyGeo, matLeather));
        spyBody.rotation.z = -Math.PI * 0.5;
        spyGroup.add(spyBody);
        spyBodyGeo.dispose();

        const spyDrawGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, spyLen * 0.08], [rSpy * 0.76, spyLen * 0.08],
            [rSpy * 0.82, spyLen * 0.50], [0, spyLen * 0.50]
        ], 14));
        const spyDraw = makeMesh('spyglass_draw', spyDrawGeo, matBrass);
        spyDraw.rotation.z = -Math.PI * 0.5;
        spyGroup.add(spyDraw);
        spyDrawGeo.dispose();

        const spyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [rSpy * 1.12, -0.008 * S],
            [rSpy * 1.12, 0.008 * S], [0, 0.008 * S]
        ], 14));
        for (const [bTag, bx] of [['f', spyLen * 0.12], ['b', -spyLen * 0.40]]) {
            const band = makeMesh(`spyglass_band_${bTag}`, spyBandGeo, matBrass);
            band.rotation.z = -Math.PI * 0.5;
            band.position.set(bx, 0, 0);
            spyGroup.add(band);
        }
        spyBandGeo.dispose();

        const spyLensGeo = makeLatheProfile([
            [0, 0], [rSpy * 0.68, 0], [rSpy * 0.62, 0.005 * S], [0, 0.006 * S]
        ], 12);
        const spyLens = makeMesh('spyglass_lens', spyLensGeo, matGlass, false);
        spyLens.rotation.z = -Math.PI * 0.5;
        spyLens.position.set(spyLen * 0.50, 0, 0);
        spyGroup.add(spyLens);
        spyLensGeo.dispose();

        const quillPts = [
            [-0.03 * S, L.sheetTopY + 0.003 * S, -L.innerHalfD * 0.56],
            [0.02 * S, L.sheetTopY + 0.016 * S, -L.innerHalfD * 0.64],
            [0.08 * S, L.sheetTopY + 0.038 * S, -L.innerHalfD * 0.72]
        ];
        const quillShaftGeo = makeTaperedTube(quillPts, [0.0022 * S, 0.0036 * S, 0.0024 * S], 10, 6);
        animGroup.add(makeMesh('quill_shaft', quillShaftGeo, matFeather));
        quillShaftGeo.dispose();

        const quillVaneGeo = makeFeatherGeo(0.082 * S, 0.026 * S, 0.0035 * S, { segL: 5, ringPts: 6, droop: 0.008 * S, side: 'r', style: 'avian_organic' });
        const quillVane = makeMesh('quill_vane', quillVaneGeo, matFeather);
        quillVane.position.set(0.012 * S, L.sheetTopY + 0.015 * S, -L.innerHalfD * 0.62);
        quillVane.rotation.set(-0.32, 1.28, 0.14);
        animGroup.add(quillVane);
        quillVaneGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.rRoll * 1.1, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chart_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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