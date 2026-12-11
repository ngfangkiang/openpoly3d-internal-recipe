// Asset: mahjong_ivory_tile | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Two-tone ivory & jade/bamboo mahjong tile with dovetail joinery, carved front face & optional rosewood stand.
export const meta = {
    id: 'mahjong_ivory_tile',
    name: 'Mahjong Ivory Tile',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece', 'tabletop_prop'],
    sceneTags: ['mahjong', 'ivory', 'tile', 'boardgame', 'tabletop', 'east_asian', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tileFace: { type: 'select', group: 'style', default: 'red_dragon', options: ['red_dragon', 'green_dragon', 'bamboo_one', 'circle_one'] },
        backColor: { type: 'select', group: 'style', default: 'jade_green', options: ['jade_green', 'bamboo_amber', 'royal_cobalt', 'crimson_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        thicknessRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Red Dragon', values: { tileFace: 'red_dragon', backColor: 'jade_green', accentColor: '', thicknessRatio: 1.0, hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Circle Tile', values: { tileFace: 'circle_one', backColor: 'bamboo_amber', accentColor: '', thicknessRatio: 0.80, hasDisplayStand: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Emerald Dragon', values: { tileFace: 'green_dragon', backColor: 'royal_cobalt', accentColor: '', thicknessRatio: 1.24, hasDisplayStand: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Lantern Glow Tile', values: { tileFace: 'red_dragon', backColor: 'jade_green', accentColor: '#FF9E2C', thicknessRatio: 1.05, hasDisplayStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Bamboo Solo', values: { tileFace: 'bamboo_one', backColor: 'crimson_lacquer', accentColor: '', thicknessRatio: 1.15, hasDisplayStand: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['carved_wooden_dice_cup', 'lacquer_mahjong_rack', 'jade_wind_indicator_disc', 'brass_scoring_sticks_bundle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tileFace = pick(options.tileFace, ['red_dragon', 'green_dragon', 'bamboo_one', 'circle_one'], 'red_dragon');
    const backColor = pick(options.backColor, ['jade_green', 'bamboo_amber', 'royal_cobalt', 'crimson_lacquer'], 'jade_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const thicknessRatio = clamp(options.thicknessRatio, 0.78, 1.28, 1.0);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ tileFace, backColor, accentColor, thicknessRatio, hasDisplayStand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const BACK_PALETTES = {
        jade_green: { back: '#2E7D5B', seam: '#1F5C42', velvet: '#7A2332', glow: '#FF9E2C' },
        bamboo_amber: { back: '#C98A3E', seam: '#8F5B22', velvet: '#244F3C', glow: '#FFD166' },
        royal_cobalt: { back: '#2856A3', seam: '#1A3B73', velvet: '#7A2332', glow: '#00E5FF' },
        crimson_lacquer: { back: '#A62938', seam: '#6E1A24', velvet: '#1F4B3A', glow: '#FF9E2C' }
    };
    const FACE_PALETTES = {
        red_dragon: { ink: '#C42836', sub: '#D4A24C', symbol: '\u4E2D', label: 'ZHONG' },
        green_dragon: { ink: '#1E7A4C', sub: '#D4A24C', symbol: '\u767C', label: 'FA' },
        bamboo_one: { ink: '#1E7A4C', sub: '#C42836', symbol: '\u4E00', label: 'BAMBOO' },
        circle_one: { ink: '#2558A8', sub: '#C42836', symbol: '\u7B52', label: 'CIRCLE' }
    };
    const bPal = BACK_PALETTES[backColor] || BACK_PALETTES.jade_green;
    const fPal = FACE_PALETTES[tileFace] || FACE_PALETTES.red_dragon;
    const glowHex = resolveHex(accentColor, bPal.glow);

    const tileW = 0.248 * S;
    const tileH = 0.336 * S;
    const tileD = 0.146 * S * thicknessRatio;
    const ivoryD = tileD * 0.64;
    const backD = tileD * 0.38;
    const standH = 0.042 * S;
    const standTierH = 0.015 * S;
    const trayD = 0.016 * S;
    const standTopY = standH + standTierH + 0.004 * S;
    const tileBaseY = hasDisplayStand ? standTopY - 0.004 * S : 0;
    const ivoryCenterZ = backD * 0.5 - 0.008 * S;
    const backCenterZ = -ivoryD * 0.5 + 0.008 * S;
    const ivoryFrontZ = ivoryCenterZ + ivoryD * 0.5;
    const backRearZ = backCenterZ - backD * 0.5;
    const seamZ = ivoryCenterZ - ivoryD * 0.5 + 0.006 * S;

    const L = strictLayout({
        S, tileW, tileH, tileD, ivoryD, backD,
        standH, standTierH, trayD, standTopY, tileBaseY,
        ivoryCenterZ, backCenterZ, ivoryFrontZ, backRearZ, seamZ,
        bezelW: tileW * 0.84, bezelH: tileH * 0.86, bezelD: 0.018 * S, bezelBorder: 0.015 * S, bezelRecess: 0.008 * S,
        backMedW: tileW * 0.68, backMedH: tileH * 0.68,
        standW: tileW * 1.62, standD: tileD * 1.72 + 0.09 * S,
        rStud: 0.0085 * S, rPip: 0.0105 * S, rCoin: 0.028 * S
    });

    const matIvory = makeMat('mat_tile_ivory', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.40, metalness: 0.02, microKind: 'horn_bone',
        aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matCarveTrim = makeMat('mat_tile_carve_trim', 'stone_mineral', {
        color: '#E9DAC0', roughness: 0.62, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBack = makeMat('mat_tile_back', 'secondary_trim', {
        color: bPal.back, roughness: 0.16, metalness: 0.06, clearcoat: 0.55, clearcoatRoughness: 0.14
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRosewood = makeMat('mat_stand_rosewood', 'wood_natural', {
        color: '#5C3320', roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: bPal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_tile_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFaceDecal = makeCanvasDecal('mat_tile_face_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7EAD2';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = fPal.sub;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = fPal.ink;
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, w - 64, h - 64);

        const cx = w * 0.5, cy = h * 0.5;
        if (tileFace === 'red_dragon' || tileFace === 'green_dragon') {
            ctx.fillStyle = 'rgba(0,0,0,0.14)';
            ctx.font = 'bold 260px serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(fPal.symbol, cx + 6, cy + 12, w - 96);
            ctx.fillStyle = fPal.ink;
            ctx.fillText(fPal.symbol, cx, cy + 4, w - 96);
        } else if (tileFace === 'circle_one') {
            ctx.strokeStyle = fPal.ink;
            ctx.lineWidth = 18;
            ctx.beginPath();
            ctx.arc(cx, cy, 138, 0, Math.PI * 2);
            ctx.stroke();
            for (let i = 0; i < 8; i++) {
                const a = (i * Math.PI) / 4;
                ctx.fillStyle = i % 2 === 0 ? fPal.sub : fPal.ink;
                ctx.beginPath();
                ctx.arc(cx + Math.cos(a) * 96, cy + Math.sin(a) * 96, 22, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.fillStyle = fPal.sub;
            ctx.beginPath();
            ctx.arc(cx, cy, 52, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#FFF6E5';
            ctx.lineWidth = 6;
            ctx.stroke();
        } else {
            ctx.fillStyle = fPal.ink;
            ctx.beginPath();
            ctx.ellipse(cx, cy + 18, 68, 96, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = fPal.sub;
            ctx.beginPath();
            ctx.arc(cx, cy - 86, 44, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#D4A24C';
            ctx.lineWidth = 12;
            for (let i = -2; i <= 2; i++) {
                ctx.beginPath();
                ctx.moveTo(cx + i * 24, cy + 92);
                ctx.lineTo(cx + i * 38, cy + 158);
                ctx.stroke();
            }
            ctx.fillStyle = '#FFF6E5';
            ctx.beginPath();
            ctx.arc(cx - 12, cy - 92, 9, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = fPal.ink;
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(fPal.label, cx, h - 42, w - 96);
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.04, transparent: true });

    const matBackDecal = makeCanvasDecal('mat_tile_back_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: bPal.seam, primaryColor: '#D4A24C', accentColor: '#FFF6E5', transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25, clipCircle: true, transparent: true });

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2314';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5D58E';
        ctx.font = 'bold 64px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('\u9EBB \u96C0', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.40, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const bp = BACK_PALETTES[applied.backColor] || BACK_PALETTES.jade_green;
        const g = rHex(applied.accentColor, bp.glow);
        if (matByName.mat_tile_back) matByName.mat_tile_back.color.set(bp.back);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(bp.velvet);
        if (matByName.mat_tile_glow) {
            matByName.mat_tile_glow.color.set(g);
            setDayEmissive(matByName.mat_tile_glow, g, 0.22);
            setNightEmissive(matByName.mat_tile_glow, g, 1.45);
        }
    });

    const tileCenterY = L.tileBaseY + L.tileH * 0.5;

    const ivoryGeo = makeRoundedBox(L.tileW, L.tileH, L.ivoryD, 0.022 * S, 2, 2.35);
    const ivoryMesh = markNamedPart(makeMesh('tile_ivory_front', ivoryGeo, matIvory));
    ivoryMesh.position.set(0, tileCenterY, L.ivoryCenterZ);
    animGroup.add(ivoryMesh);
    ivoryGeo.dispose();

    const backGeo = makeRoundedBox(L.tileW * 0.992, L.tileH * 0.992, L.backD, 0.020 * S, 2, 2.35);
    const backMesh = markNamedPart(makeMesh('tile_back_shell', backGeo, matBack));
    backMesh.position.set(0, tileCenterY, L.backCenterZ);
    animGroup.add(backMesh);
    backGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bezelW, L.bezelH, L.bezelD, L.bezelBorder, L.bezelRecess, 0.003 * S, { upAxis: '+z' }));
    const frontBezel = markNamedPart(makeMesh('tile_front_bezel', bezelGeo, matCarveTrim));
    frontBezel.position.set(0, tileCenterY, L.ivoryFrontZ + 0.003 * S);
    animGroup.add(frontBezel);
    bezelGeo.dispose();

    mountSurfaceDecal('tile_face_decal', frontBezel, matFaceDecal, [L.bezelW - L.bezelBorder * 2.15, L.bezelH - L.bezelBorder * 2.15], {
        face: '+z', insideRecess: true, recessDepth: L.bezelRecess, surfaceOffset: 0.0035, conformToSurface: false, parent: animGroup
    });

    const backMedGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.backMedW, L.backMedH, L.bezelD, L.bezelBorder * 0.85, L.bezelRecess * 0.75, 0.003 * S, { upAxis: '-z' }));
    const backMed = markNamedPart(makeMesh('tile_back_medallion', backMedGeo, matBrass));
    backMed.position.set(0, tileCenterY, L.backRearZ - 0.003 * S);
    animGroup.add(backMed);
    backMedGeo.dispose();

    const backDecalDiam = Math.min(L.backMedW, L.backMedH) * 0.78;
    mountSurfaceDecal('tile_back_decal', backMed, matBackDecal, [backDecalDiam, backDecalDiam], {
        face: '-z', shape: 'circle', insideRecess: true, recessDepth: L.bezelRecess * 0.75, surfaceOffset: 0.0035, conformToSurface: false, parent: animGroup
    });

    const topSeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW * 0.82, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.3));
    const topSeam = makeMesh('tile_dovetail_ridge_top', topSeamGeo, matBrass);
    topSeam.position.set(0, L.tileBaseY + L.tileH - 0.001 * S, L.seamZ);
    animGroup.add(topSeam);
    topSeamGeo.dispose();

    const doveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.022 * S, 0.004 * S, 1, 2.2));
    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
        for (const [idx, yFrac] of [[1, 0.30], [2, 0.70]]) {
            const dove = makeMesh(`tile_dovetail_${sideTag}_${idx}`, doveGeo, matCarveTrim);
            dove.position.set(sgn * (L.tileW * 0.5 - 0.002 * S), L.tileBaseY + L.tileH * yFrac, L.seamZ);
            animGroup.add(dove);
        }
    }
    doveGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    const cOffX = L.bezelW * 0.5 - L.bezelBorder * 0.5;
    const cOffY = L.bezelH * 0.5 - L.bezelBorder * 0.5;
    let cIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            cIdx++;
            const stud = makeMesh(`tile_corner_inlay_${cIdx}`, studGeo, matBrass);
            stud.position.set(sx * cOffX, tileCenterY + sy * cOffY, L.ivoryFrontZ + 0.011 * S);
            stud.scale.set(1.0, 1.0, 0.55);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bezelW * 0.52, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2));
    for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
        const bar = makeMesh(`tile_inlay_bar_${tag}`, barGeo, matBrass);
        bar.position.set(0, tileCenterY + sy * (L.bezelH * 0.5 - L.bezelBorder * 0.5), L.ivoryFrontZ + 0.011 * S);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(L.rPip, 10, 8);
    for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
        const pip = markNamedPart(makeMesh(`tile_emissive_pip_${tag}`, pipGeo, matGlow));
        pip.position.set(0, tileCenterY + sy * (L.bezelH * 0.5 - L.bezelBorder * 0.5), L.ivoryFrontZ + 0.014 * S);
        pip.scale.set(1.0, 1.0, 0.55);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    if (hasDisplayStand) {
        const plinthGeo = makeRoundedBox(L.standW, L.standH, L.standD, 0.010 * S, { segments: 2, smoothness: 2.35, taper: 0.94 });
        const plinth = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matRosewood));
        plinth.position.set(0, L.standH * 0.5, 0.012 * S);
        animGroup.add(plinth);
        plinthGeo.dispose();

        const tierGeo = makeRoundedBox(L.standW - 0.028 * S, L.standTierH, L.standD - 0.028 * S, 0.006 * S, 2, 2.35);
        const tier = makeMesh('stand_plinth_tier', tierGeo, matRosewood);
        tier.position.set(0, L.standH + L.standTierH * 0.5 - 0.004 * S, 0.012 * S);
        animGroup.add(tier);
        tierGeo.dispose();

        const trayW = L.tileW + 0.036 * S;
        const trayDepth = L.tileD + 0.036 * S;
        const trayGeo = makeRecessedPanel(trayW, L.trayD, trayDepth, 0.012 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
        const tray = markNamedPart(makeMesh('stand_velvet_tray', trayGeo, matVelvet));
        tray.position.set(0, L.standTopY - 0.002 * S, 0);
        animGroup.add(tray);
        trayGeo.dispose();

        const railZ = L.backRearZ - 0.022 * S;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW * 0.90, 0.034 * S, 0.016 * S, 0.005 * S, 1, 2.3));
        const rail = makeMesh('stand_back_rail', railGeo, matRosewood);
        rail.position.set(0, L.standTopY + 0.072 * S, railZ);
        animGroup.add(rail);
        railGeo.dispose();

        for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
            const xB = sgn * L.tileW * 0.34;
            makeStrutBetween(`stand_bracket_${sideTag}`, [xB, L.standH + 0.004 * S, railZ - 0.006 * S], [xB, L.standTopY + 0.068 * S, railZ], 0.0085 * S, matBrass, {
                embed: 0.012 * S, radialSeg: 8, parent: animGroup
            });
        }

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.standH * 0.72, 0.028 * S, 0.005 * S, 1, 2.3));
        let kIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                kIdx++;
                const clasp = makeMesh(`stand_brass_corner_${kIdx}`, claspGeo, matBrass);
                clasp.position.set(sx * (L.standW * 0.5 - 0.010 * S), L.standH * 0.48, 0.012 * S + sz * (L.standD * 0.5 - 0.010 * S));
                animGroup.add(clasp);
            }
        }
        claspGeo.dispose();

        const plaqueW = L.standW * 0.38;
        const plaqueH = L.standH * 0.62;
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.010 * S, 0.002 * S, 1, 2.2));
        const plaque = makeMesh('stand_front_plaque', plaqueGeo, matBrass);
        plaque.position.set(0, L.standH * 0.48, 0.012 * S + L.standD * 0.5 + 0.002 * S);
        animGroup.add(plaque);
        plaqueGeo.dispose();

        mountSurfaceDecal('stand_plaque_decal', plaque, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.84], {
            face: '+z', surfaceOffset: 0.0035, conformToSurface: false, parent: animGroup
        });

        const dieSize = 0.036 * S;
        const dieX = L.standW * 0.36;
        const dieZ = L.ivoryFrontZ + 0.056 * S;
        const dieY = L.standH + L.standTierH - 0.004 * S + dieSize * 0.5;
        const dieGeo = makeRoundedBox(dieSize, dieSize, dieSize, 0.006 * S, 2, 2.4);
        const die = markNamedPart(makeMesh('companion_die_1', dieGeo, matIvory));
        die.position.set(dieX, dieY, dieZ);
        die.rotation.y = 0.38;
        animGroup.add(die);
        dieGeo.dispose();

        const diePipGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
        const diePip = makeMesh('die_1_pip_top', diePipGeo, matGlow);
        diePip.position.set(dieX, dieY + dieSize * 0.5 + 0.001 * S, dieZ);
        diePip.scale.set(1.0, 0.45, 1.0);
        animGroup.add(diePip);
        diePipGeo.dispose();

        const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCoin * 0.28, 0], [L.rCoin, 0], [L.rCoin, 0.009 * S], [L.rCoin * 0.28, 0.009 * S], [L.rCoin * 0.28, 0]
        ], 16));
        const coin = makeMesh('companion_coin_1', coinGeo, matBrass);
        coin.position.set(-L.standW * 0.35, L.standH + L.standTierH - 0.004 * S, L.ivoryFrontZ + 0.052 * S);
        animGroup.add(coin);
        coinGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, tileCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', animGroup, [0, L.tileBaseY + L.tileH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_mahjong_tile_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}