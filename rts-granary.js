// Asset: rts_granary | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Role: RTS Resource Drop-Off Granary with Silo Tower, Hoist Boom & Faction Banner
// Rig: static_diorama | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'rts_granary',
    name: 'RTS Granary',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'resource_dropoff', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'rts', 'granary', 'silo', 'food', 'storage', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_blue', options: ['royal_blue', 'crimson_clan', 'emerald_guild', 'amber_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasSiloAndHoist: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_thatch', options: ['flared_thatch', 'slate_tile'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Blue Granary',
            values: { colorway: 'royal_blue', accentColor: '', footprintWidth: 4.4, hasSiloAndHoist: true, roofStyle: 'flared_thatch', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Grain Barn',
            values: { colorway: 'amber_citadel', accentColor: '', footprintWidth: 3.8, hasSiloAndHoist: false, roofStyle: 'flared_thatch', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Fortified Imperial Granary',
            values: { colorway: 'crimson_clan', accentColor: '', footprintWidth: 5.0, hasSiloAndHoist: true, roofStyle: 'slate_tile', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Watch Granary',
            values: { colorway: 'royal_blue', accentColor: '#FF9E2C', footprintWidth: 4.4, hasSiloAndHoist: true, roofStyle: 'slate_tile', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Slate Storehouse',
            values: { colorway: 'emerald_guild', accentColor: '#FFBE42', footprintWidth: 4.7, hasSiloAndHoist: false, roofStyle: 'slate_tile', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_barracks', 'rts_lumber_mill', 'rts_watchtower', 'rts_town_hall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bindAutoSkinByAxis,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_blue', 'crimson_clan', 'emerald_guild', 'amber_citadel'], 'royal_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const hasSiloAndHoist = options.hasSiloAndHoist !== undefined ? Boolean(options.hasSiloAndHoist) : true;
    const roofStyle = pick(options.roofStyle, ['flared_thatch', 'slate_tile'], 'flared_thatch');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasSiloAndHoist, roofStyle, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_blue: { faction: '#2F6FD6', plaster: '#EFE5D2', timber: '#7A4E2A', stone: '#78808C', thatch: '#C89B4B', slate: '#3D526B', glow: '#FF9E2C' },
        crimson_clan: { faction: '#C93B4B', plaster: '#F2E7D8', timber: '#633C22', stone: '#70757F', thatch: '#C49547', slate: '#5E3842', glow: '#FF9E2C' },
        emerald_guild: { faction: '#2F8A56', plaster: '#EBE6D6', timber: '#694426', stone: '#6E7974', thatch: '#C99E4E', slate: '#355A4A', glow: '#FFBE42' },
        amber_citadel: { faction: '#D48A28', plaster: '#F3EAD8', timber: '#734824', stone: '#7E7A72', thatch: '#CFA350', slate: '#4B5666', glow: '#FFB340' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_blue;
    const glowHex = resolveHex(accentColor, pal.glow);
    const roofHex = roofStyle === 'slate_tile' ? pal.slate : pal.thatch;
    const wallTaper = clamp(roleProfile.wallTaper, 0.90, 0.95, 0.93);

    const L = strictLayout({
        S,
        wallTaper,
        plinthW: (footprintWidth + (hasSiloAndHoist ? 1.55 : 0.95)) * S,
        plinthH: 0.24 * S,
        plinthD: 4.55 * S,
        barnOffsetX: (hasSiloAndHoist ? -0.36 : 0) * S,
        wallW: footprintWidth * S,
        wallH: 2.50 * S,
        wallD: 3.35 * S,
        roofW: (footprintWidth + 0.88) * S,
        roofD: 4.22 * S,
        pitchH: (roofStyle === 'slate_tile' ? 1.92 : 1.78) * S,
        roofThick: 0.16 * S,
        roofSag: (roofStyle === 'slate_tile' ? 0.08 : 0.13) * S,
        rSilo: 0.86 * S,
        siloH: 3.85 * S,
        siloRoofH: 1.28 * S,
        dockW: 1.56 * S,
        dockH: 0.20 * S,
        dockD: 0.72 * S
    });

    const matPlaster = makeMat('mat_granary_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_granary_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matStone = makeMat('mat_granary_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_granary_roof', 'primary_surface', {
        color: roofHex,
        roughness: roofStyle === 'slate_tile' ? 0.62 : 0.78,
        metalness: roofStyle === 'slate_tile' ? 0.06 : 0.02,
        microKind: roofStyle === 'slate_tile' ? 'roof_tiles' : 'woven_basket'
    });
    const matFaction = makeMat('mat_granary_faction', 'cloth_accent', {
        color: pal.faction, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matBurlap = makeMat('mat_granary_burlap', 'cloth_accent', { color: '#C9AE7E', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_granary_iron', 'metal_hardware', { color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_granary_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_granary_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_granary_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_blue;
        const g = rHex(applied.accentColor, p.glow);
        const rColor = applied.roofStyle === 'slate_tile' ? p.slate : p.thatch;
        if (matByName.mat_granary_plaster) matByName.mat_granary_plaster.color.set(p.plaster);
        if (matByName.mat_granary_timber) matByName.mat_granary_timber.color.set(p.timber);
        if (matByName.mat_granary_stone) matByName.mat_granary_stone.color.set(p.stone);
        if (matByName.mat_granary_roof) matByName.mat_granary_roof.color.set(rColor);
        if (matByName.mat_granary_faction) matByName.mat_granary_faction.color.set(p.faction);
        if (matByName.mat_granary_glow) {
            matByName.mat_granary_glow.color.set(g);
            setDayEmissive(matByName.mat_granary_glow, g, 0.22);
            setNightEmissive(matByName.mat_granary_glow, g, 1.45);
        }
    });

    // 1. Plinth & Main Granary Barn
    const plinth = markNamedPart(makeMesh('granary_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const bx = L.barnOffsetX;
    const wallMesh = markNamedPart(makeMesh('granary_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(bx, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDadoH = 0.62 * S;
    const stoneDado = markNamedPart(makeMesh('granary_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, stoneDadoH, L.wallD + 0.12 * S, 0.05 * S, 2, 2.5), matStone));
    stoneDado.position.set(bx, wallBaseY + stoneDadoH * 0.5, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.55));
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.28 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`timber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(bx + sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            const q = makeMesh(`stone_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStone);
            q.position.set(bx + sx * (L.wallW * 0.49), wallBaseY + 0.48 * S, sz * (L.wallD * 0.49));
            animGroup.add(p, q);
        }
    }
    postGeo.dispose();
    quoinGeo.dispose();

    const beltY = wallBaseY + 1.38 * S;
    const taperBelt = 1 - (1 - L.wallTaper) * ((beltY - wallBaseY) / L.wallH);
    const frontTie = makeMesh('timber_tie_front', makeRoundedBox(L.wallW * taperBelt + 0.08 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTimber);
    frontTie.position.set(bx, beltY, L.wallD * 0.5 * taperBelt + 0.02 * S);
    const backTie = makeMesh('timber_tie_back', makeRoundedBox(L.wallW * taperBelt + 0.08 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTimber);
    backTie.position.set(bx, beltY, -(L.wallD * 0.5 * taperBelt + 0.02 * S));
    animGroup.add(frontTie, backTie);

    // 2. Flared Roof, Gables & Ridge Cupola
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('granary_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(bx, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('granary_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(bx, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`granary_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(bx + sgn * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const cupolaBaseY = roofBaseY + L.pitchH + 0.04 * S;
    const cupolaH = (roofStyle === 'slate_tile' ? 0.62 : 0.44) * S;
    const cupolaW = (roofStyle === 'slate_tile' ? 0.86 : 1.04) * S;
    const cupolaBase = markNamedPart(makeMesh('granary_cupola_base', makeRoundedBox(cupolaW, cupolaH, 0.68 * S, 0.04 * S, 2, 2.5), matTimber));
    cupolaBase.position.set(bx, cupolaBaseY + cupolaH * 0.5, 0);
    const cupolaCap = makeMesh('granary_cupola_cap', makeFlaredRoof(cupolaW + 0.34 * S, 0.44 * S, 0.96 * S, 0.09 * S, 0.04 * S, { ridgeAxis: 'x' }), matRoof);
    cupolaCap.position.set(bx, cupolaBaseY + cupolaH - 0.03 * S, 0);
    const cupolaBand = makeMesh('granary_cupola_faction_trim', makeRoundedBox(cupolaW + 0.05 * S, 0.11 * S, 0.73 * S, 0.02 * S, 1, 2.5), matFaction);
    cupolaBand.position.set(bx, cupolaBaseY + cupolaH * 0.24, 0);
    animGroup.add(cupolaBase, cupolaCap, cupolaBand);

    // 3. Front Resource Drop-Off Bay, Loading Dock & Porch Awning
    const doorX = bx - 0.32 * S;
    const doorH = 1.72 * S;
    const doorD = 0.26 * S;
    const doorZ = L.wallD * 0.5 + 0.08 * S;
    const doorFrame = markNamedPart(makeMesh('granary_front_door', makeRecessedPanel(1.24 * S, doorH, doorD, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(doorX, wallBaseY + doorH * 0.5 + 0.06 * S, doorZ);
    animGroup.add(doorFrame);

    for (const hy of [0.56 * S, 1.24 * S]) {
        const strap = makeMesh(`door_hinge_strap_${hy > 1 * S ? 'top' : 'bot'}`, makeRoundedBox(0.96 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.6), matIron);
        strap.position.set(doorX, wallBaseY + hy, doorZ + doorD * 0.5 - 0.14 * S);
        animGroup.add(strap);
    }

    const dockZ = Math.min(L.wallD * 0.5 + L.dockD * 0.5 + 0.04 * S, L.plinthD * 0.5 - L.dockD * 0.5 - 0.06 * S);
    const loadingDock = markNamedPart(makeMesh('granary_loading_dock', makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.03 * S, 2, 2.5), matTimber));
    loadingDock.position.set(doorX, L.plinthH + L.dockH * 0.5 - 0.01 * S, dockZ);
    animGroup.add(loadingDock);

    const stepZ = Math.min(dockZ + L.dockD * 0.5 + 0.14 * S, L.plinthD * 0.5 - 0.16 * S);
    const dockStep = makeMesh('granary_dock_step', makeRoundedBox(1.12 * S, 0.10 * S, 0.26 * S, 0.02 * S, 1, 2.5), matStone);
    dockStep.position.set(doorX, L.plinthH + 0.04 * S, stepZ);
    animGroup.add(dockStep);

    const porchAwning = makeMesh('granary_porch_awning', makeRoundedBox(1.74 * S, 0.13 * S, 0.78 * S, 0.03 * S, 2, 2.4), matRoof);
    porchAwning.position.set(doorX, wallBaseY + 1.98 * S, L.wallD * 0.5 + 0.36 * S);
    porchAwning.rotation.x = 0.28;
    animGroup.add(porchAwning);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [doorX + sgn * 0.66 * S, wallBaseY + 1.44 * S, L.wallD * 0.5 - 0.02 * S],
            [doorX + sgn * 0.66 * S, wallBaseY + 1.88 * S, L.wallD * 0.5 + 0.62 * S],
            0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const crestMat = makeCanvasDecal('mat_granary_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.faction, primaryColor: '#F0C654', accentColor: pal.timber });
        ctx2d.strokeStyle = '#FFF3C4';
        ctx2d.lineWidth = w * 0.026;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.76);
        ctx2d.lineTo(w * 0.5, h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F7D364';
        for (let i = 0; i < 4; i++) {
            const gy = h * (0.30 + i * 0.10);
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.42, gy, w * 0.07, h * 0.032, -0.55, 0, Math.PI * 2);
            ctx2d.ellipse(w * 0.58, gy, w * 0.07, h * 0.032, 0.55, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(h * 0.09)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GRANARY', w * 0.5, h * 0.90, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('granary_lintel_crest', doorFrame, crestMat, [0.54 * S, 0.54 * S], {
        face: '+z', offsetUV: [0, 0.58 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 4. Taper-Matched Windows & Back Grain Chute
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.80 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.60 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.56 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const windowDefs = [
        [1, bx + 1.05 * S, L.wallD * 0.5 * taperWin + 0.03 * S, 0, -slopeZ],
        [2, bx - 0.45 * S, -(L.wallD * 0.5 * taperWin + 0.03 * S), Math.PI, -slopeZ],
        [3, bx - (L.wallW * 0.5 * taperWin + 0.03 * S), 0.10 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of windowDefs) {
        const wf = makeMesh(`granary_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`granary_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`granary_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.40 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    const chuteX = bx + 0.78 * S;
    const rearChute = makeMesh('granary_rear_chute', makeRoundedBox(0.76 * S, 0.56 * S, 0.48 * S, 0.04 * S, 2, 2.5), matTimber);
    rearChute.position.set(chuteX, wallBaseY + 0.56 * S, -(L.wallD * 0.5 + 0.14 * S));
    rearChute.rotation.x = 0.24;
    const rearChuteHood = makeMesh('granary_rear_chute_hood', makeRoundedBox(0.92 * S, 0.10 * S, 0.62 * S, 0.02 * S, 1, 2.5), matRoof);
    rearChuteHood.position.set(chuteX, wallBaseY + 0.94 * S, -(L.wallD * 0.5 + 0.18 * S));
    rearChuteHood.rotation.x = -0.26;
    animGroup.add(rearChute, rearChuteHood);

    // 5. Clamped Plinth Props: Grain Sacks, Barrel & Hanging Lantern
    const clampX = (x, halfW) => Math.max(-(L.plinthW * 0.5 - halfW - 0.08 * S), Math.min(L.plinthW * 0.5 - halfW - 0.08 * S, x));
    const clampZ = (z, halfD) => Math.max(-(L.plinthD * 0.5 - halfD - 0.08 * S), Math.min(L.plinthD * 0.5 - halfD - 0.08 * S, z));

    const sackGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 1.28, scaleZ: 0.92 });
    const tieGeo = makeRoundedBox(0.14 * S, 0.05 * S, 0.14 * S, 0.015 * S, 1, 2.5);
    const sackCoords = [
        [clampX(doorX + 0.88 * S, 0.26 * S), L.plinthH + 0.24 * S, clampZ(L.wallD * 0.5 + 0.34 * S, 0.26 * S), 0.06],
        [clampX(doorX + 1.28 * S, 0.26 * S), L.plinthH + 0.23 * S, clampZ(L.wallD * 0.5 + 0.42 * S, 0.26 * S), -0.08],
        [clampX(doorX + 1.06 * S, 0.26 * S), L.plinthH + 0.58 * S, clampZ(L.wallD * 0.5 + 0.36 * S, 0.26 * S), 0.14]
    ];
    for (const [si, [sx, sy, sz, tilt]] of sackCoords.entries()) {
        const sack = makeMesh(`grain_sack_${si + 1}`, sackGeo, matBurlap);
        sack.position.set(sx, sy, sz);
        sack.rotation.z = tilt;
        const tie = makeMesh(`grain_sack_tie_${si + 1}`, tieGeo, matTimber);
        tie.position.set(sx - Math.sin(tilt) * 0.24 * S, sy + Math.cos(tilt) * 0.26 * S, sz);
        tie.rotation.z = tilt;
        animGroup.add(sack, tie);
    }
    sackGeo.dispose();
    tieGeo.dispose();

    const rBarrel = 0.25 * S;
    const barrelH = 0.62 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [rBarrel * 0.84, 0], [rBarrel, barrelH * 0.35],
        [rBarrel, barrelH * 0.65], [rBarrel * 0.84, barrelH], [0, barrelH]
    ], 12);
    const barrelX = clampX(bx - L.wallW * 0.42, rBarrel);
    const barrelZ = clampZ(L.wallD * 0.5 + 0.34 * S, rBarrel);
    const barrel = markNamedPart(makeMesh('granary_grain_barrel', barrelGeo, matTimber));
    barrel.position.set(barrelX, L.plinthH - 0.01 * S, barrelZ);
    animGroup.add(barrel);
    barrelGeo.dispose();

    const hoopGeo = makeLatheProfile([
        [rBarrel * 0.96, 0], [rBarrel * 1.03, 0], [rBarrel * 1.03, 0.055 * S], [rBarrel * 0.96, 0.055 * S]
    ], 12);
    for (const hy of [0.14 * S, 0.44 * S]) {
        const hoop = makeMesh(`barrel_hoop_${hy > 0.3 * S ? 'top' : 'bot'}`, hoopGeo, matIron);
        hoop.position.set(barrelX, L.plinthH + hy, barrelZ);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.1 });
    for (const [bi, bxPos, bzPos] of [
        [1, clampX(bx - L.wallW * 0.5 - 0.18 * S, 0.32 * S), clampZ(-0.65 * S, 0.30 * S)],
        [2, clampX(bx - L.wallW * 0.34, 0.32 * S), clampZ(-(L.wallD * 0.5 + 0.26 * S), 0.30 * S)]
    ]) {
        const bush = makeMesh(`granary_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bxPos, L.plinthH + 0.16 * S, bzPos);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const lanX = doorX - 0.82 * S;
    const lanY = wallBaseY + 1.88 * S;
    const lanZ = L.wallD * 0.5 + 0.34 * S;
    makeStrutBetween('lantern_arm', [lanX, lanY, L.wallD * 0.5 - 0.04 * S], [lanX, lanY, lanZ + 0.06 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    const lanternCap = makeMesh('granary_lantern_cap', makeRoundedBox(0.22 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
    lanternCap.position.set(lanX, lanY - 0.09 * S, lanZ);
    const lanternCore = makeMesh('granary_lantern_glow', makeRoundedBox(0.15 * S, 0.22 * S, 0.15 * S, 0.02 * S, 1, 2.5), matGlow, false);
    lanternCore.position.set(lanX, lanY - 0.22 * S, lanZ);
    animGroup.add(lanternCap, lanternCore);

    // 6. Hero Asymmetric Silo Tower, Cantilevered Hoist Crane & Skinned Faction Banner
    if (hasSiloAndHoist) {
        const siloX = clampX(bx + L.wallW * 0.44 + L.rSilo * 0.58, L.rSilo);
        const siloZ = clampZ(-0.34 * S, L.rSilo);

        const siloGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 1.06, 0], [L.rSilo * 1.04, 0.55 * S],
            [L.rSilo * 0.98, 0.62 * S], [L.rSilo * 0.92, L.siloH], [0, L.siloH]
        ], 16);
        const siloTower = markNamedPart(makeMesh('granary_silo_tower', siloGeo, matStone));
        siloTower.position.set(siloX, wallBaseY, siloZ);
        animGroup.add(siloTower);
        siloGeo.dispose();

        for (const [hi, hy] of [0.95 * S, 2.15 * S, 3.30 * S].entries()) {
            const tH = hy / L.siloH;
            const rAtH = L.rSilo * (0.98 - 0.06 * tH);
            const bandGeo = makeLatheProfile([
                [rAtH * 0.97, 0], [rAtH * 1.05, 0], [rAtH * 1.05, 0.11 * S], [rAtH * 0.97, 0.11 * S]
            ], 16);
            const band = makeMesh(`silo_iron_band_${hi + 1}`, bandGeo, matIron);
            band.position.set(siloX, wallBaseY + hy, siloZ);
            animGroup.add(band);
            bandGeo.dispose();
        }

        const siloRoofGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 1.18, 0], [L.rSilo * 1.15, 0.12 * S],
            [L.rSilo * 0.72, L.siloRoofH * 0.56], [L.rSilo * 0.24, L.siloRoofH * 0.88], [0, L.siloRoofH]
        ], 16);
        const siloRoof = markNamedPart(makeMesh('granary_silo_roof', siloRoofGeo, matRoof));
        siloRoof.position.set(siloX, wallBaseY + L.siloH - 0.06 * S, siloZ);
        animGroup.add(siloRoof);
        siloRoofGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.14 * S, 0.14 * S], [0.06 * S, 0.26 * S], [0.03 * S, 0.42 * S], [0, 0.48 * S]
        ], 10);
        const siloFinial = makeMesh('silo_roof_finial', finialGeo, matBrass);
        siloFinial.position.set(siloX, wallBaseY + L.siloH + L.siloRoofH - 0.10 * S, siloZ);
        animGroup.add(siloFinial);
        finialGeo.dispose();

        // Cantilevered Grain Hoist Boom + Pulley + Hanging Sack
        const hoistY = wallBaseY + L.siloH - 0.36 * S;
        const hoistTipZ = clampZ(siloZ + L.rSilo + 0.78 * S, 0.28 * S);
        makeStrutBetween('hoist_boom_beam', [siloX, hoistY, siloZ + L.rSilo * 0.6], [siloX, hoistY, hoistTipZ], 0.075 * S, matTimber, { parent: animGroup, embed: 0.06 * S });
        makeStrutBetween('hoist_boom_brace', [siloX, hoistY - 0.64 * S, siloZ + L.rSilo * 0.84], [siloX, hoistY - 0.03 * S, hoistTipZ - 0.14 * S], 0.048 * S, matTimber, { parent: animGroup, embed: 0.04 * S });

        const pulleyGeo = makeLatheProfile([
            [0, -0.05 * S], [0.13 * S, -0.05 * S], [0.13 * S, 0.05 * S], [0, 0.05 * S]
        ], 12);
        const pulley = makeMesh('hoist_pulley_wheel', pulleyGeo, matIron);
        pulley.position.set(siloX, hoistY - 0.12 * S, hoistTipZ - 0.06 * S);
        pulley.rotation.z = Math.PI * 0.5;
        animGroup.add(pulley);
        pulleyGeo.dispose();

        const hangSackY = hoistY - 1.32 * S;
        makeStrutBetween('hoist_rope', [siloX, hoistY - 0.14 * S, hoistTipZ - 0.06 * S], [siloX, hangSackY + 0.24 * S, hoistTipZ - 0.06 * S], 0.018 * S, matBurlap, { parent: animGroup, embed: 0.02 * S });
        const hangSack = markNamedPart(makeMesh('hoist_hanging_sack', makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.32, scaleZ: 1.0 }), matBurlap));
        hangSack.position.set(siloX, hangSackY, hoistTipZ - 0.06 * S);
        animGroup.add(hangSack);

        // RTS Faction Banner Flagpole + Skinned Pennant
        const poleX = clampX(siloX + 0.54 * S, 0.14 * S);
        const poleZ = clampZ(L.wallD * 0.5 + 0.22 * S, 0.14 * S);
        const poleH = 3.65 * S;
        makeStrutBetween('faction_flagpole', [poleX, L.plinthH - 0.02 * S, poleZ], [poleX, L.plinthH + poleH, poleZ], 0.042 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        const poleBase = makeMesh('faction_flagpole_base', makeRoundedBox(0.28 * S, 0.18 * S, 0.28 * S, 0.03 * S, 1, 2.5), matStone);
        poleBase.position.set(poleX, L.plinthH + 0.08 * S, poleZ);
        const poleBall = makeMesh('faction_flagpole_finial', makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
        poleBall.position.set(poleX, L.plinthH + poleH + 0.06 * S, poleZ);
        animGroup.add(poleBase, poleBall);

        const bannerW = 0.88 * S;
        const bannerH = 0.56 * S;
        const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.016 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.82,
            curveZ: 0.06 * S, pleatAmp: 0.024 * S, pleatCount: 2, centered: false
        });
        bannerGeo.translate(0, -bannerH, 0);
        bannerGeo.rotateY(Math.PI * 0.5);
        const flagRig = bindAutoSkinByAxis('granary_faction_banner', bannerGeo, matFaction, {
            boneCount: 3, bonePrefix: 'flag', axis: 'z', pinRoot: true, parent: animGroup
        });
        flagRig.group.position.set(poleX, L.plinthH + poleH - 0.12 * S, poleZ + 0.03 * S);
        flagRig.mesh.receiveShadow = false;

        addAutoCollider([siloTower, siloRoof], { name: 'col_granary_silo', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    // 7. Standard Building Sockets & Primary Collider
    addSocket('front_entry', animGroup, [doorX, L.plinthH + L.dockH, dockZ + L.dockD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [bx, cupolaBaseY + cupolaH + 0.42 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [bx + 1.05 * S, wallBaseY + 0.92 * S, L.wallD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider([plinth, wallMesh, roofMesh], { name: 'col_granary_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}