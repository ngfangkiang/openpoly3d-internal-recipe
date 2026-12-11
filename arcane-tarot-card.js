// Asset: arcane_tarot_card | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'arcane_tarot_card',
    name: 'Arcane Tarot Card',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'divination_card'],
    sceneTags: ['tarot', 'card', 'arcane', 'mystic', 'boardgame', 'collectible', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        arcana: { type: 'select', group: 'style', default: 'star', options: ['sun', 'moon', 'star'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cardHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.02 },
        hasOrnateStand: { type: 'boolean', group: 'structure', default: true },
        hasArcaneHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'XVII · The Star',
            values: { arcana: 'star', accentColor: '', cardHeight: 0.42, hasOrnateStand: true, hasArcaneHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Lunar Card',
            values: { arcana: 'moon', accentColor: '', cardHeight: 0.34, hasOrnateStand: false, hasArcaneHalo: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Solar Arcana',
            values: { arcana: 'sun', accentColor: '', cardHeight: 0.52, hasOrnateStand: true, hasArcaneHalo: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Astral Reading',
            values: { arcana: 'star', accentColor: '#00E5FF', cardHeight: 0.44, hasOrnateStand: true, hasArcaneHalo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Sun Display',
            values: { arcana: 'sun', accentColor: '#FF3B6B', cardHeight: 0.46, hasOrnateStand: true, hasArcaneHalo: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mystic_crystal_ball', 'tarot_deck_velvet_box', 'brass_astrology_compass', 'runic_divination_dice'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const arcana = pick(options.arcana, ['sun', 'moon', 'star'], 'star');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cardHeight = clamp(options.cardHeight, 0.32, 0.54, 0.42);
    const hasOrnateStand = options.hasOrnateStand !== undefined ? Boolean(options.hasOrnateStand) : true;
    const hasArcaneHalo = options.hasArcaneHalo !== undefined ? Boolean(options.hasArcaneHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ arcana, accentColor, cardHeight, hasOrnateStand, hasArcaneHalo, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        star: {
            card: '#1F2544', velvet: '#3A2352', wood: '#5E3B26',
            gold: '#D8A94E', seal: '#8C2F4E', glow: '#00E5FF',
            artBg: '#161B36', artInk: '#F3D27A', title: 'XVII · THE STAR'
        },
        moon: {
            card: '#1B2A3D', velvet: '#243B55', wood: '#4D3629',
            gold: '#C4CEDB', seal: '#4A3D7A', glow: '#7C9CFF',
            artBg: '#122030', artInk: '#DCE7F7', title: 'XVIII · THE MOON'
        },
        sun: {
            card: '#FFF5E1', velvet: '#7A2030', wood: '#6E4224',
            gold: '#E0AA3E', seal: '#B8323B', glow: '#FF9E2C',
            artBg: '#FAF0D7', artInk: '#C47E1A', title: 'XIX · THE SUN'
        }
    };
    const pal = PALETTES[arcana] || PALETTES.star;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cardH = cardHeight * S;
    const cardW = cardH * 0.60;
    const cardThick = 0.018 * S;
    const baseH = hasOrnateStand ? 0.044 * S : 0.022 * S;
    const cardLiftY = baseH + (hasOrnateStand ? 0.014 * S : 0.004 * S);
    const cardCenterY = cardLiftY + cardH * 0.5;
    const tiltRad = hasOrnateStand ? -0.11 : 0;

    const L = strictLayout({
        S, cardH, cardW, cardThick,
        cardBevel: 0.0055 * S,
        frameW: cardW * 0.058,
        frameH: cardH * 0.046,
        frameThick: cardThick + 0.007 * S,
        baseH,
        baseW: cardW + (hasOrnateStand ? 0.095 * S : 0.040 * S),
        baseD: hasOrnateStand ? 0.165 * S : 0.072 * S,
        cardLiftY,
        cardCenterY,
        tiltRad,
        rGem: 0.020 * S,
        rSeal: 0.017 * S,
        rHalo: cardW * 0.5 + 0.062 * S,
        hasOrnateStand,
        hasArcaneHalo
    });

    const matCard = makeMat('mat_card_parchment', 'primary_surface', {
        color: pal.card, roughness: 0.76, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matGold = makeMat('mat_gold_filigree', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSeal = makeMat('mat_wax_seal', 'secondary_trim', {
        color: pal.seal, roughness: 0.46, metalness: 0.04, microKind: 'leather'
    });
    const matGem = makeMat('mat_arcane_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const drawStarPoly = (ctx, cx, cy, spikes, rOut, rIn) => {
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
            const r = i % 2 === 0 ? rOut : rIn;
            const a = (i * Math.PI) / spikes - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
    };

    const matFrontDecal = makeCanvasDecal('mat_tarot_front_art', (ctx, w, h) => {
        ctx.fillStyle = pal.artBg;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.artInk;
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.lineWidth = 3;
        ctx.strokeRect(34, 34, w - 68, h - 68);

        // Celestial arch frame
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.36, w * 0.34, Math.PI, 0, false);
        ctx.lineTo(w * 0.84, h * 0.78);
        ctx.lineTo(w * 0.16, h * 0.78);
        ctx.closePath();
        ctx.strokeStyle = pal.artInk;
        ctx.lineWidth = 5;
        ctx.stroke();

        // Corner diamond stars
        ctx.fillStyle = pal.artInk;
        for (const [cx, cy] of [[60, 62], [w - 60, 62], [60, h - 118], [w - 60, h - 118]]) {
            drawStarPoly(ctx, cx, cy, 4, 15, 5);
            ctx.fill();
        }

        // Central Major Arcana Emblem
        const mx = w * 0.5;
        const my = h * 0.44;
        if (arcana === 'sun') {
            ctx.fillStyle = glowHex;
            drawStarPoly(ctx, mx, my, 12, 118, 66);
            ctx.fill();
            ctx.strokeStyle = pal.artInk;
            ctx.lineWidth = 5;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(mx, my, 54, 0, Math.PI * 2);
            ctx.fillStyle = pal.artBg;
            ctx.fill();
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(mx, my, 28, 0, Math.PI * 2);
            ctx.fillStyle = pal.artInk;
            ctx.fill();
        } else if (arcana === 'moon') {
            ctx.fillStyle = glowHex;
            ctx.beginPath();
            ctx.arc(mx, my, 92, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = pal.artBg;
            ctx.beginPath();
            ctx.arc(mx + 34, my - 18, 76, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = pal.artInk;
            ctx.lineWidth = 4;
            for (let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.moveTo(w * 0.24, h * (0.64 + i * 0.045));
                ctx.quadraticCurveTo(mx, h * (0.62 + i * 0.045), w * 0.76, h * (0.64 + i * 0.045));
                ctx.stroke();
            }
        } else {
            ctx.fillStyle = glowHex;
            drawStarPoly(ctx, mx, my, 8, 108, 36);
            ctx.fill();
            ctx.strokeStyle = pal.artInk;
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.fillStyle = pal.artInk;
            for (let i = 0; i < 6; i++) {
                const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
                drawStarPoly(ctx, mx + Math.cos(a) * 134, my + Math.sin(a) * 134, 4, 18, 6);
                ctx.fill();
            }
        }

        // Bottom title cartouche
        ctx.fillStyle = pal.artInk;
        ctx.fillRect(54, h - 102, w - 108, 4);
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.title, w * 0.5, h - 66, w - 96);
    }, {
        width: 512, height: 768, roughness: 0.62, metalness: 0.14,
        transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
    });

    const matBackDecal = makeCanvasDecal('mat_tarot_back_art', (ctx, w, h) => {
        ctx.fillStyle = pal.artBg;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.artInk;
        ctx.lineWidth = 7;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.lineWidth = 3;
        ctx.strokeRect(40, 40, w - 80, h - 80);

        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.artInk;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx, 70);
        ctx.lineTo(w - 70, cy);
        ctx.lineTo(cx, h - 70);
        ctx.lineTo(70, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, 118, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, 86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.artInk;
        drawStarPoly(ctx, cx, cy, 8, 76, 22);
        ctx.fill();
        ctx.fillStyle = glowHex;
        drawStarPoly(ctx, cx, cy, 4, 34, 12);
        ctx.fill();

        for (const dy of [-210, 210]) {
            ctx.fillStyle = pal.artInk;
            ctx.beginPath();
            ctx.arc(cx, cy + dy, 34, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = pal.artBg;
            ctx.beginPath();
            ctx.arc(cx, cy + dy + (dy < 0 ? 12 : -12), 28, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        width: 512, height: 768, roughness: 0.64, metalness: 0.16,
        transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.03,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.16, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.arcana] || PALETTES.star;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_card_parchment) matByName.mat_card_parchment.color.set(p.card);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_gold_filigree) matByName.mat_gold_filigree.color.set(p.gold);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
        if (matByName.mat_arcane_gem) {
            matByName.mat_arcane_gem.color.set(g);
            setDayEmissive(matByName.mat_arcane_gem, g, 0.32);
            setNightEmissive(matByName.mat_arcane_gem, g, 1.45);
        }
        if (matByName.mat_tarot_front_art) {
            setDayEmissive(matByName.mat_tarot_front_art, g, 0.04);
            setNightEmissive(matByName.mat_tarot_front_art, g, 0.22);
        }
        if (matByName.mat_tarot_back_art) {
            setDayEmissive(matByName.mat_tarot_back_art, g, 0.03);
            setNightEmissive(matByName.mat_tarot_back_art, g, 0.16);
        }
    });

    // ---- Card Assembly (Zeroed Pivot + Preview Tilt Offset) ----
    const cardPivot = mountPivotAtLocal('card_pivot', animGroup, [0, L.cardLiftY, 0], {
        role: 'card_display', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 20], y: [-180, 180] }
    });
    const cardOffset = makeOffsetGroup(cardPivot, 'card_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    const slabGeo = makeRoundedBox(L.cardW, L.cardH, L.cardThick, L.cardBevel, 2, 2.35);
    const cardSlab = markNamedPart(makeMesh('tarot_card_slab', slabGeo, matCard));
    cardSlab.position.set(0, L.cardH * 0.5, 0);
    cardOffset.add(cardSlab);
    slabGeo.dispose();

    // Sculpted 3D Perimeter Gold Filigree Rails (outside decal zone, zero Z-fighting)
    const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW - L.frameW * 1.4, L.frameH, L.frameThick, 0.004 * S, 2, 2.4));
    for (const [tag, yPos] of [['top', L.cardH - L.frameH * 0.5], ['bot', L.frameH * 0.5]]) {
        const rail = makeMesh(`card_frame_${tag}`, railHGeo, matGold);
        rail.position.set(0, yPos, 0);
        cardOffset.add(rail);
    }
    railHGeo.dispose();

    const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.cardH - L.frameH * 1.6, L.frameThick, 0.004 * S, 2, 2.4));
    for (const [tag, xSign] of [['l', 1], ['r', -1]]) {
        const rail = makeMesh(`card_frame_${tag}`, railVGeo, matGold);
        rail.position.set(xSign * (L.cardW * 0.5 - L.frameW * 0.5), L.cardH * 0.5, 0);
        cardOffset.add(rail);
    }
    railVGeo.dispose();

    // 4 Chunky Corner Filigree Caps + Studs
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 1.42, L.frameH * 1.38, L.frameThick + 0.005 * S, 0.0045 * S, 2, 2.3));
    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const corners = [
        ['tl', 1, L.cardH - L.frameH * 0.52],
        ['tr', -1, L.cardH - L.frameH * 0.52],
        ['bl', 1, L.frameH * 0.52],
        ['br', -1, L.frameH * 0.52]
    ];
    for (const [cTag, xSgn, yPos] of corners) {
        const cx = xSgn * (L.cardW * 0.5 - L.frameW * 0.45);
        const cap = makeMesh(`card_corner_${cTag}`, cornerGeo, matGold);
        cap.position.set(cx, yPos, 0);
        cardOffset.add(cap);
        const riv = makeMesh(`card_corner_rivet_${cTag}`, rivetGeo, matGold);
        riv.position.set(cx, yPos, L.frameThick * 0.5 + 0.004 * S);
        cardOffset.add(riv);
    }
    cornerGeo.dispose();
    rivetGeo.dispose();

    // Top Celestial Crest + Energy Core Gem
    const crestPts = [
        [-0.044 * S, 0], [-0.028 * S, 0.026 * S], [0, 0.042 * S],
        [0.028 * S, 0.026 * S], [0.044 * S, 0], [0.024 * S, -0.008 * S], [-0.024 * S, -0.008 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, L.frameThick + 0.004 * S, 0.0035 * S, { bevelSegments: 2 }));
    const topCrest = markNamedPart(makeMesh('card_top_crest', crestGeo, matGold));
    topCrest.position.set(0, L.cardH - 0.004 * S, 0);
    cardOffset.add(topCrest);
    crestGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', cardOffset, [0, L.cardH + 0.014 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0 }
    });
    const gemRaw = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRaw.scale(0.82, 1.25, 0.72);
    const gemGeo = makeFaceted(gemRaw);
    const topGem = markNamedPart(makeMesh('card_top_gem', gemGeo, matGem, false));
    corePivot.add(topGem);
    gemGeo.dispose();

    // Bottom Brass Clasp + Rear Wax Seal Medallion (on bottom frame, outside back decal)
    const botClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, L.frameThick + 0.006 * S, 0.004 * S, 2, 2.3));
    const botClasp = makeMesh('card_bot_clasp', botClaspGeo, matGold);
    botClasp.position.set(0, L.frameH * 0.5, 0);
    cardOffset.add(botClasp);
    botClaspGeo.dispose();

    const sealGeo = makeLatheProfile([
        [0, 0], [L.rSeal, 0], [L.rSeal * 0.96, 0.006 * S], [L.rSeal * 0.72, 0.009 * S], [0, 0.009 * S]
    ], 14);
    const waxSeal = markNamedPart(makeMesh('card_wax_seal', sealGeo, matSeal));
    waxSeal.rotation.x = -Math.PI * 0.5;
    waxSeal.position.set(0, L.frameH * 0.52, -(L.frameThick * 0.5 + 0.002 * S));
    cardOffset.add(waxSeal);
    sealGeo.dispose();

    // Mount Front & Back High-Res Tarot Artwork Decals
    mountSurfaceDecal('tarot_front_art', cardSlab, matFrontDecal, [L.cardW * 0.84, L.cardH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cardOffset
    });
    mountSurfaceDecal('tarot_back_art', cardSlab, matBackDecal, [L.cardW * 0.84, L.cardH * 0.86], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cardOffset
    });

    // ---- Base Plinth / Ornate Divination Easel Stand ----
    if (L.hasOrnateStand) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.009 * S, 2, 2.35, 0.90));
        const plinth = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matWood));
        plinth.position.set(0, L.baseH * 0.5, -0.018 * S);
        animGroup.add(plinth);
        plinthGeo.dispose();

        const velvetGeo = makeRoundedBox(L.baseW * 0.84, 0.014 * S, L.baseD * 0.76, 0.005 * S, 2, 2.3);
        const velvetPad = markNamedPart(makeMesh('stand_velvet_pad', velvetGeo, matVelvet));
        velvetPad.position.set(0, L.baseH + 0.005 * S, -0.018 * S);
        animGroup.add(velvetPad);
        velvetGeo.dispose();

        const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.78, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.3));
        const cradle = makeMesh('stand_front_cradle', cradleGeo, matGold);
        cradle.position.set(0, L.baseH + 0.018 * S, 0.020 * S);
        animGroup.add(cradle);
        cradleGeo.dispose();

        // Corner brass plinth studs
        const pStudGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        for (const [si, sx, sz] of [
            [1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]
        ]) {
            const pStud = makeMesh(`stand_plinth_stud_${si}`, pStudGeo, matGold);
            pStud.position.set(sx * (L.baseW * 0.41), L.baseH * 0.56, -0.018 * S + sz * (L.baseD * 0.42));
            animGroup.add(pStud);
        }
        pStudGeo.dispose();

        // Rear Brass A-Frame Easel Struts (Polished Back-3/4 Detail)
        const rearSupportY = L.cardLiftY + L.cardH * 0.54;
        const rearSupportZ = Math.sin(L.tiltRad) * (L.cardH * 0.54) - L.cardThick * 0.5;
        const rearFootZ = -0.018 * S - L.baseD * 0.36;
        for (const [tag, xSgn] of [['l', 1], ['r', -1]]) {
            const xFoot = xSgn * L.cardW * 0.30;
            const xTop = xSgn * L.cardW * 0.22;
            makeStrutBetween(`stand_rear_strut_${tag}`, [xFoot, L.baseH * 0.85, rearFootZ], [xTop, rearSupportY, rearSupportZ], 0.0075 * S, matGold, {
                embed: 0.010 * S, radialSeg: 8, parent: animGroup
            });
        }
        makeStrutBetween('stand_rear_crossbar', [-L.cardW * 0.25, L.baseH + L.cardH * 0.24, (rearFootZ + rearSupportZ) * 0.52], [L.cardW * 0.25, L.baseH + L.cardH * 0.24, (rearFootZ + rearSupportZ) * 0.52], 0.006 * S, matGold, {
            embed: 0.006 * S, radialSeg: 8, parent: animGroup
        });
    } else {
        const minPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.006 * S, 2, 2.3));
        const minPlinth = markNamedPart(makeMesh('card_minimal_plinth', minPlinthGeo, matWood));
        minPlinth.position.set(0, L.baseH * 0.5, 0);
        animGroup.add(minPlinth);
        minPlinthGeo.dispose();

        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, L.frameThick + 0.014 * S, 0.004 * S, 2, 2.3));
        for (const [tag, xSgn] of [['l', 1], ['r', -1]]) {
            const clip = makeMesh(`card_minimal_clip_${tag}`, clipGeo, matGold);
            clip.position.set(xSgn * L.cardW * 0.34, L.baseH + 0.008 * S, 0);
            animGroup.add(clip);
        }
        clipGeo.dispose();
    }

    // ---- Optional Orbiting Celestial Halo Ring ----
    if (L.hasArcaneHalo) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cardCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.65 }
        });
        const ringTilt = makeOffsetGroup(ringPivot, 'ring_1_tilt_offset', { rot: [0.22, 0, -0.14] });

        const ringPts = [];
        const ringSegs = 28;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
        }
        const haloGeo = makeTaperedTube(ringPts, 0.0055 * S, 32, 6, { profile: 'strap', closed: true });
        const haloMesh = markNamedPart(makeMesh('arcane_halo_ring', haloGeo, matGold, false));
        haloMesh.userData.allowFloat = true;
        ringTilt.add(haloMesh);
        haloGeo.dispose();

        const starRaw = new THREE.OctahedronGeometry(0.013 * S, 0);
        starRaw.scale(0.85, 1.35, 0.85);
        const starGeo = makeFaceted(starRaw);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const starMote = makeMesh(`halo_star_mote_${i + 1}`, starGeo, matGem, false);
            starMote.position.set(Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo);
            starMote.userData.allowFloat = true;
            ringTilt.add(starMote);
        }
        starGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cardCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_tarot_card_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}