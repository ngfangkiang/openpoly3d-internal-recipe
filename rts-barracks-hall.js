// Asset: rts_barracks_hall | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi fortified RTS barracks hall with flared roof, portcullis gatehouse,
// asymmetric watchtower, skinned faction rally banner, training yard props, and rear supply annex.

export const meta = {
    id: 'rts_barracks_hall',
    name: 'RTS Barracks Hall',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'unit_training_hall', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'barracks', 'rts', 'base', 'fortress', 'training_hall', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_blue', options: ['royal_blue', 'crimson_legion', 'emerald_vanguard', 'iron_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        hasWatchtowerAndYard: { type: 'boolean', group: 'structure', default: true },
        garrisonTier: { type: 'select', group: 'structure', default: 'tier_2', options: ['tier_1', 'tier_2'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Barracks',
            values: { colorway: 'royal_blue', accentColor: '', footprintWidth: 4.8, hasWatchtowerAndYard: true, garrisonTier: 'tier_2', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Recruit Hut',
            values: { colorway: 'iron_citadel', accentColor: '', footprintWidth: 4.0, hasWatchtowerAndYard: false, garrisonTier: 'tier_1', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Legion Citadel',
            values: { colorway: 'crimson_legion', accentColor: '', footprintWidth: 5.6, hasWatchtowerAndYard: true, garrisonTier: 'tier_2', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Rally',
            values: { colorway: 'emerald_vanguard', accentColor: '#FF9E2C', footprintWidth: 4.8, hasWatchtowerAndYard: true, garrisonTier: 'tier_1', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Armored Keep',
            values: { colorway: 'crimson_legion', accentColor: '#00E5FF', footprintWidth: 5.2, hasWatchtowerAndYard: false, garrisonTier: 'tier_2', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_archery_range', 'rts_watch_tower', 'rts_command_center', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_blue', 'crimson_legion', 'emerald_vanguard', 'iron_citadel'], 'royal_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.6, 4.8);
    const hasWatchtowerAndYard = options.hasWatchtowerAndYard !== undefined ? Boolean(options.hasWatchtowerAndYard) : true;
    const garrisonTier = pick(options.garrisonTier, ['tier_1', 'tier_2'], 'tier_2');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasWatchtowerAndYard, garrisonTier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_blue: { plaster: '#EAE2D3', stone: '#76808E', timber: '#6B4628', roof: '#2C5AA0', banner: '#2F6FD6', brass: '#D4A24C', glow: '#FF9E2C' },
        crimson_legion: { plaster: '#EDE4D8', stone: '#6D727D', timber: '#5B3720', roof: '#962E3A', banner: '#C93B4B', brass: '#DCAA4E', glow: '#FF9E2C' },
        emerald_vanguard: { plaster: '#E8E4D5', stone: '#68746F', timber: '#5D3F24', roof: '#2C6A4A', banner: '#3B8C5A', brass: '#D4A24C', glow: '#FFBE42' },
        iron_citadel: { plaster: '#DFDFE4', stone: '#626A76', timber: '#4F3A2B', roof: '#455162', banner: '#4E6B8A', brass: '#C79B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = clamp(roleProfile.wallTaper, 0.90, 0.95, 0.93);
    const L = strictLayout({
        S,
        wallTaper,
        plinthBaseW: (footprintWidth + 1.85) * S,
        plinthBaseH: 0.16 * S,
        plinthBaseD: 5.50 * S,
        plinthTopW: (footprintWidth + 1.55) * S,
        plinthTopH: 0.14 * S,
        plinthTopD: 5.20 * S,
        plinthTopY: 0.28 * S,
        hallCenterZ: -0.28 * S,
        wallW: footprintWidth * S,
        wallH: 2.55 * S,
        wallD: 3.15 * S,
        roofW: (footprintWidth + 0.90) * S,
        roofD: 4.05 * S,
        pitchH: 1.78 * S,
        roofThick: 0.17 * S,
        roofSag: 0.09 * S,
        gateW: 1.56 * S,
        gateH: 1.98 * S,
        gateD: 0.36 * S,
        towerW: 1.32 * S,
        towerH: 4.75 * S,
        towerD: 1.32 * S,
        isTier2: garrisonTier === 'tier_2' ? 1 : 0,
        hasTowerYard: hasWatchtowerAndYard ? 1 : 0
    });

    const matStone = makeMat('mat_barracks_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matPlaster = makeMat('mat_barracks_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.82, metalness: 0.02 });
    const matTimber = makeMat('mat_barracks_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03 });
    const matRoof = makeMat('mat_barracks_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_barracks_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_barracks_iron', 'metal_hardware', { color: '#39404A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_barracks_brass', 'secondary_trim', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_barracks_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barracks_stone) matByName.mat_barracks_stone.color.set(p.stone);
        if (matByName.mat_barracks_plaster) matByName.mat_barracks_plaster.color.set(p.plaster);
        if (matByName.mat_barracks_timber) matByName.mat_barracks_timber.color.set(p.timber);
        if (matByName.mat_barracks_roof) matByName.mat_barracks_roof.color.set(p.roof);
        if (matByName.mat_barracks_banner) matByName.mat_barracks_banner.color.set(p.banner);
        if (matByName.mat_barracks_brass) matByName.mat_barracks_brass.color.set(p.brass);
        if (matByName.mat_barracks_glow) {
            matByName.mat_barracks_glow.color.set(g);
            setDayEmissive(matByName.mat_barracks_glow, g, 0.22);
            setNightEmissive(matByName.mat_barracks_glow, g, 1.45);
        }
    });

    // 1. Stepped Fortified Plinth & Front Entry Apron
    const plinthBase = markNamedPart(makeMesh(
        'barracks_plinth_base',
        makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseD, 0.07 * S, 2, 2.4),
        matStone
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTop = markNamedPart(makeMesh(
        'barracks_plinth_top',
        makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.05 * S, 2, 2.45),
        matStone
    ));
    plinthTop.position.set(0, L.plinthBaseH + L.plinthTopH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthTop);

    const entryApron = makeMesh(
        'barracks_entry_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(L.gateW + 0.52 * S, 0.07 * S, 1.08 * S, 0.025 * S, 2, 2.5)),
        matStone
    );
    entryApron.position.set(0, L.plinthTopY + 0.02 * S, L.hallCenterZ + L.wallD * 0.5 + 0.52 * S);
    animGroup.add(entryApron);

    // 2. Main Tapered Hall, Stone Dado & Armored Corner Buttresses
    const wallBaseY = L.plinthTopY - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh(
        'barracks_main_hall',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper),
        matPlaster
    ));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, L.hallCenterZ);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh(
        'barracks_stone_dado',
        makeRoundedBox(L.wallW + 0.10 * S, 0.72 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5, 0.97),
        matStone
    );
    stoneDado.position.set(0, wallBaseY + 0.36 * S, L.hallCenterZ);
    animGroup.add(stoneDado);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.wallH + 0.06 * S, 0.36 * S, 0.04 * S, 2, 2.5, 0.88));
    const capGeo = makeRoundedBox(0.42 * S, 0.12 * S, 0.42 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.wallW * 0.485);
            const bz = L.hallCenterZ + sz * (L.wallD * 0.485);
            const bp = makeMesh(`corner_buttress_${tag}`, buttressGeo, matStone);
            bp.position.set(bx, wallBaseY + L.wallH * 0.5, bz);
            const bc = makeMesh(`corner_cap_${tag}`, capGeo, matIron);
            bc.position.set(bx, wallBaseY + L.wallH + 0.04 * S, bz);
            animGroup.add(bp, bc);
        }
    }
    buttressGeo.dispose();
    capGeo.dispose();

    const beltY = wallBaseY + L.wallH * 0.68;
    const beltTaper = 1 - (1 - L.wallTaper) * ((beltY - wallBaseY) / L.wallH);
    const beltBeam = makeMesh(
        'barracks_timber_belt',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * beltTaper + 0.14 * S, 0.16 * S, L.wallD * beltTaper + 0.14 * S, 0.03 * S, 2, 2.5)),
        matTimber
    );
    beltBeam.position.set(0, beltY, L.hallCenterZ);
    animGroup.add(beltBeam);

    // 3. Thick Flared Pitched Roof (ridgeAxis: 'x') + Matching Gables + Ridge Armor
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh(
        'barracks_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(0, roofBaseY, L.hallCenterZ);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh(
        'barracks_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.24 * S, 0.28 * S, 0.04 * S, 2, 2.5)),
        matIron
    ));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.07 * S, L.hallCenterZ);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.13 * S, 0.07 * S], [0.06 * S, 0.16 * S],
        [0.09 * S, 0.24 * S], [0.02 * S, 0.42 * S], [0, 0.46 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sx * (L.roofW * 0.46), roofBaseY + L.pitchH + 0.14 * S, L.hallCenterZ);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.03 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.03 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`barracks_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gable.position.set(sgn * (L.wallW * 0.455), roofBaseY, L.hallCenterZ);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // 4. Fortified Front Portcullis Gatehouse (+Z)
    const frontWallZ = L.hallCenterZ + L.wallD * 0.5;
    const gateFrame = markNamedPart(makeMesh(
        'barracks_gate_frame',
        makeRecessedPanel(L.gateW, L.gateH, L.gateD, 0.15 * S, 0.24 * S, 0.025 * S),
        matStone
    ));
    gateFrame.position.set(0, wallBaseY + L.gateH * 0.5, frontWallZ + 0.08 * S);
    animGroup.add(gateFrame);

    const gateLintel = makeMesh(
        'barracks_gate_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.gateW + 0.34 * S, 0.44 * S, 0.36 * S, 0.035 * S, 2, 2.5)),
        matTimber
    );
    gateLintel.position.set(0, wallBaseY + L.gateH + 0.16 * S, frontWallZ + 0.12 * S);
    animGroup.add(gateLintel);

    const gateCanopy = makeMesh(
        'barracks_gate_canopy',
        makeRoundedBox(L.gateW + 0.68 * S, 0.14 * S, 0.88 * S, 0.035 * S, 2, 2.4),
        matRoof
    );
    gateCanopy.position.set(0, wallBaseY + L.gateH + 0.46 * S, frontWallZ + 0.44 * S);
    gateCanopy.rotation.x = 0.26;
    animGroup.add(gateCanopy);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `gate_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.gateW * 0.46), wallBaseY + L.gateH * 0.72, frontWallZ + 0.06 * S],
            [sx * (L.gateW * 0.46), wallBaseY + L.gateH + 0.34 * S, frontWallZ + 0.72 * S],
            0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Portcullis iron bars (Z-offset between vertical & horizontal bars prevents Z-fighting)
    const portZVert = frontWallZ + 0.14 * S;
    const portZHoriz = frontWallZ + 0.17 * S;
    const vBarGeo = makeRoundedBox(0.045 * S, L.gateH - 0.32 * S, 0.036 * S, 0.01 * S, 1, 2.5);
    for (let i = -2; i <= 2; i++) {
        const vb = makeMesh(`portcullis_vbar_${i + 3}`, vBarGeo, matIron);
        vb.position.set(i * 0.24 * S, wallBaseY + L.gateH * 0.5, portZVert);
        animGroup.add(vb);
    }
    vBarGeo.dispose();

    const hBarGeo = makeRoundedBox(L.gateW - 0.30 * S, 0.045 * S, 0.032 * S, 0.01 * S, 1, 2.5);
    for (const [hi, hy] of [0.55 * S, 1.05 * S, 1.52 * S].entries()) {
        const hb = makeMesh(`portcullis_hbar_${hi + 1}`, hBarGeo, matIron);
        hb.position.set(0, wallBaseY + hy, portZHoriz);
        animGroup.add(hb);
    }
    hBarGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_barracks_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.timber, primaryColor: pal.brass, accentColor: pal.banner
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('barracks_lintel_crest', gateLintel, heraldryMat, [0.42 * S, 0.36 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 5. Recessed Armored Windows on All 4 Facades
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.44 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const frontWinX = Math.max(L.gateW * 0.5 + 0.58 * S, L.wallW * 0.32);

    const windowSpecs = [
        [1, -frontWinX, L.hallCenterZ + L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, frontWinX, L.hallCenterZ + L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [3, -L.wallW * 0.26, L.hallCenterZ - L.wallD * 0.5 * taperAtWin - 0.02 * S, Math.PI, -slopeZ],
        [4, L.wallW * 0.26, L.hallCenterZ - L.wallD * 0.5 * taperAtWin - 0.02 * S, Math.PI, -slopeZ],
        [5, -L.wallW * 0.5 * taperAtWin - 0.02 * S, L.hallCenterZ, -Math.PI * 0.5, -slopeX],
        [6, L.wallW * 0.5 * taperAtWin + 0.02 * S, L.hallCenterZ + 0.24 * S, Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of windowSpecs) {
        const wf = makeMesh(`barracks_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`barracks_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`barracks_win_sill_${wi}`, sillGeo, matStone);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // 6. Rear Supply Annex & Crates (-Z Back-3/4 Polish)
    const rearWallZ = L.hallCenterZ - L.wallD * 0.5;
    const annexBody = makeMesh(
        'rear_supply_annex',
        makeRoundedBox(1.75 * S, 1.05 * S, 0.72 * S, 0.04 * S, 2, 2.5),
        matTimber
    );
    annexBody.position.set(-L.wallW * 0.14, wallBaseY + 0.525 * S, rearWallZ - 0.30 * S);
    const annexRoof = makeMesh(
        'rear_annex_roof',
        makeRoundedBox(1.92 * S, 0.12 * S, 0.92 * S, 0.03 * S, 2, 2.4),
        matRoof
    );
    annexRoof.position.set(-L.wallW * 0.14, wallBaseY + 1.12 * S, rearWallZ - 0.34 * S);
    annexRoof.rotation.x = -0.26;
    animGroup.add(annexBody, annexRoof);

    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.40 * S, 0.42 * S, 0.03 * S, 1, 2.5));
    const crateZ = Math.max(-(L.plinthTopD * 0.5 - 0.32 * S), rearWallZ - 0.42 * S);
    const crate1 = makeMesh('rear_supply_crate_1', crateGeo, matTimber);
    crate1.position.set(L.wallW * 0.20, L.plinthTopY + 0.18 * S, crateZ);
    crate1.rotation.y = 0.22;
    const crate2 = makeMesh('rear_supply_crate_2', crateGeo, matTimber);
    crate2.position.set(L.wallW * 0.20 + 0.48 * S, L.plinthTopY + 0.18 * S, crateZ + 0.06 * S);
    crate2.rotation.y = -0.18;
    animGroup.add(crate1, crate2);
    crateGeo.dispose();

    // 7. Garrison Tier 2 Upgrades (Roof Dormers, Armored Roof Ribs & Flank Shields)
    if (L.isTier2) {
        const dormerBodyGeo = makeRoundedBox(1.18 * S, 0.72 * S, 0.82 * S, 0.04 * S, 2, 2.45);
        const dormerRoofGeo = makeRoundedBox(1.36 * S, 0.14 * S, 0.98 * S, 0.03 * S, 2, 2.4);
        const dormerGlassGeo = makeRoundedBox(0.74 * S, 0.34 * S, 0.05 * S, 0.01 * S, 1, 2.6);
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const dz = L.hallCenterZ + sz * (L.roofD * 0.21);
            const dy = roofBaseY + L.pitchH * 0.52;
            const db = makeMesh(`roof_dormer_body_${tag}`, dormerBodyGeo, matStone);
            db.position.set(0, dy, dz);
            const dr = makeMesh(`roof_dormer_roof_${tag}`, dormerRoofGeo, matIron);
            dr.position.set(0, dy + 0.38 * S, dz + sz * 0.04 * S);
            dr.rotation.x = sz * 0.16;
            const dg = makeMesh(`roof_dormer_glass_${tag}`, dormerGlassGeo, matGlow, false);
            dg.position.set(0, dy + 0.04 * S, dz + sz * 0.42 * S);
            animGroup.add(db, dr, dg);
        }
        dormerBodyGeo.dispose();
        dormerRoofGeo.dispose();
        dormerGlassGeo.dispose();

        // Iron Roof Armor Ribs (Top-Down RTS Readability)
        const ribGeo = makeRoundedBox(0.16 * S, 0.10 * S, L.roofD * 0.48, 0.02 * S, 1, 2.5);
        const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const rib = makeMesh(`roof_armor_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matIron);
                rib.position.set(sx * (L.roofW * 0.28), roofBaseY + L.pitchH * 0.54, L.hallCenterZ + sz * (L.roofD * 0.24));
                rib.rotation.x = sz * roofSlopeAng;
                animGroup.add(rib);
            }
        }
        ribGeo.dispose();

        // Decorative Flanking Iron/Brass Buckler Plaques
        const bucklerGeo = makeLatheProfile([
            [0, -0.03 * S], [0.24 * S, -0.03 * S], [0.26 * S, 0.02 * S],
            [0.14 * S, 0.06 * S], [0.06 * S, 0.09 * S], [0, 0.10 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            const bk = makeMesh(`front_buckler_${sx > 0 ? 'l' : 'r'}`, bucklerGeo, matBrass);
            bk.position.set(sx * (L.gateW * 0.5 + 0.30 * S), wallBaseY + 1.05 * S, frontWallZ + 0.04 * S);
            bk.rotation.x = Math.PI * 0.5;
            animGroup.add(bk);
        }
        bucklerGeo.dispose();
    }

    // 8. Hero Asymmetry: Watchtower, Skinned Faction Rally Banner, Weapon Rack & Target Yard
    let watchtowerShaft = null;
    if (L.hasTowerYard) {
        // 8A. Armored Corner Watchtower (+X, -Z)
        const towerX = L.wallW * 0.41;
        const towerZ = L.hallCenterZ - L.wallD * 0.24;
        watchtowerShaft = markNamedPart(makeMesh(
            'watchtower_shaft',
            makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.06 * S, 2, 2.45, 0.90),
            matStone
        ));
        watchtowerShaft.position.set(towerX, wallBaseY + L.towerH * 0.5, towerZ);
        animGroup.add(watchtowerShaft);

        const parapetY = wallBaseY + L.towerH;
        const parapet = makeMesh(
            'watchtower_parapet',
            bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.24 * S, 0.34 * S, L.towerD + 0.24 * S, 0.04 * S, 2, 2.5)),
            matStone
        );
        parapet.position.set(towerX, parapetY + 0.12 * S, towerZ);
        animGroup.add(parapet);

        const merlonGeo = makeRoundedBox(0.32 * S, 0.30 * S, 0.32 * S, 0.03 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const m = makeMesh(`watchtower_merlon_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, merlonGeo, matStone);
                m.position.set(towerX + sx * (L.towerW * 0.44), parapetY + 0.40 * S, towerZ + sz * (L.towerD * 0.44));
                animGroup.add(m);
            }
        }
        merlonGeo.dispose();

        // Watchtower Signal Brazier (RTS Training Status Beacon)
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.26 * S, 0.18 * S], [0.30 * S, 0.30 * S],
            [0.24 * S, 0.32 * S], [0.18 * S, 0.20 * S], [0, 0.16 * S]
        ], 12);
        const beaconBowl = makeMesh('watchtower_beacon_bowl', bowlGeo, matIron);
        beaconBowl.position.set(towerX, parapetY + 0.26 * S, towerZ);
        const beaconCore = markNamedPart(makeMesh(
            'beacon_core',
            makeLatheProfile([
                [0, 0], [0.17 * S, 0.05 * S], [0.20 * S, 0.18 * S], [0.12 * S, 0.34 * S], [0, 0.44 * S]
            ], 10),
            matGlow,
            false
        ));
        beaconCore.position.set(towerX, parapetY + 0.44 * S, towerZ);
        animGroup.add(beaconBowl, beaconCore);
        bowlGeo.dispose();

        // 8B. Front-Right Skinned Faction Rally Banner (+X, +Z Clamped Inside Plinth)
        const maxPropX = L.plinthTopW * 0.5 - 0.36 * S;
        const maxPropZ = L.plinthTopD * 0.5 - 0.36 * S;
        const poleX = Math.min(maxPropX, L.gateW * 0.5 + 1.05 * S);
        const poleZ = Math.min(maxPropZ, frontWallZ + 0.88 * S);
        const poleH = 2.85 * S;

        const poleBase = makeMesh('rally_pole_base', makeRoundedBox(0.32 * S, 0.18 * S, 0.32 * S, 0.03 * S, 1, 2.5), matStone);
        poleBase.position.set(poleX, L.plinthTopY + 0.07 * S, poleZ);
        const poleMesh = markNamedPart(makeMesh(
            'rally_flagpole',
            makeLatheProfile([[0, 0], [0.052 * S, 0], [0.038 * S, poleH], [0, poleH]], 8),
            matIron
        ));
        poleMesh.position.set(poleX, L.plinthTopY + 0.12 * S, poleZ);
        const poleFinial = makeMesh(
            'rally_pole_finial',
            makeLatheProfile([[0, 0], [0.08 * S, 0.08 * S], [0.02 * S, 0.24 * S], [0, 0.28 * S]], 8),
            matBrass
        );
        poleFinial.position.set(poleX, L.plinthTopY + 0.12 * S + poleH - 0.02 * S, poleZ);
        const crossBar = makeMesh('rally_pole_crossbar', makeRoundedBox(0.68 * S, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5), matBrass);
        crossBar.position.set(poleX, L.plinthTopY + poleH - 0.14 * S, poleZ);
        animGroup.add(poleBase, poleMesh, poleFinial, crossBar);

        const bannerGeo = makeSubdividedSheet(0.56 * S, 1.18 * S, 0.024 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.82,
            curveZ: 0.08 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('rally_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup
        });
        bannerRig.group.position.set(poleX, L.plinthTopY + poleH - 0.16 * S, poleZ + 0.05 * S);
        if (bannerRig.mesh) bannerRig.mesh.receiveShadow = false;

        // 8C. Front-Left Weapon Rack & Bullseye Training Target (-X, +Z Clamped Inside Plinth)
        const yardX = -Math.min(maxPropX, L.gateW * 0.5 + 1.05 * S);
        const rackZ = Math.min(maxPropZ, frontWallZ + 0.62 * S);

        const rackBase = makeMesh('weapon_rack_base', makeRoundedBox(0.96 * S, 0.10 * S, 0.36 * S, 0.02 * S, 1, 2.5), matTimber);
        rackBase.position.set(yardX, L.plinthTopY + 0.03 * S, rackZ);
        const rackBar = makeMesh('weapon_rack_bar', makeRoundedBox(0.92 * S, 0.08 * S, 0.10 * S, 0.02 * S, 1, 2.5), matTimber);
        rackBar.position.set(yardX, L.plinthTopY + 0.66 * S, rackZ);
        animGroup.add(rackBase, rackBar);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `weapon_rack_post_${sx > 0 ? 'l' : 'r'}`,
                [yardX + sx * 0.40 * S, L.plinthTopY + 0.04 * S, rackZ],
                [yardX + sx * 0.40 * S, L.plinthTopY + 0.72 * S, rackZ],
                0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
            );
        }

        const spearShaftGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 1.08 * S], [0, 1.08 * S]], 6);
        const spearTipGeo = makeLatheProfile([[0, 0], [0.045 * S, 0.06 * S], [0.015 * S, 0.24 * S], [0, 0.28 * S]], 6);
        for (const [si, dx] of [-0.24 * S, 0, 0.24 * S].entries()) {
            const sh = makeMesh(`rack_spear_shaft_${si + 1}`, spearShaftGeo, matTimber);
            sh.position.set(yardX + dx, L.plinthTopY + 0.06 * S, rackZ + 0.04 * S);
            sh.rotation.x = -0.10;
            const st = makeMesh(`rack_spear_tip_${si + 1}`, spearTipGeo, matIron);
            st.position.set(yardX + dx, L.plinthTopY + 1.12 * S, rackZ - 0.07 * S);
            st.rotation.x = -0.10;
            animGroup.add(sh, st);
        }
        spearShaftGeo.dispose();
        spearTipGeo.dispose();

        // Training Bullseye Target with Circular Decal
        const targetX = yardX + 0.72 * S;
        const targetZ = Math.min(maxPropZ, rackZ + 0.44 * S);
        const rTarget = 0.28 * S;
        makeStrutBetween(
            'training_target_post',
            [targetX, L.plinthTopY - 0.01 * S, targetZ],
            [targetX, L.plinthTopY + 0.96 * S, targetZ],
            0.045 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
        );
        const targetDiscGeo = makeLatheProfile([
            [0, -0.05 * S], [rTarget, -0.05 * S], [rTarget, 0.05 * S], [0, 0.05 * S]
        ], 14);
        const targetDisc = makeMesh('training_target_disc', targetDiscGeo, matTimber);
        targetDisc.position.set(targetX, L.plinthTopY + 0.78 * S, targetZ + 0.05 * S);
        targetDisc.rotation.x = Math.PI * 0.5;
        animGroup.add(targetDisc);

        const bullseyeMat = makeCanvasDecal('mat_training_bullseye', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5;
            const rings = [
                [0.48, '#EFE5D4'], [0.36, '#C93B4B'], [0.24, '#EFE5D4'], [0.12, '#D4A24C']
            ];
            for (const [ratio, col] of rings) {
                ctx2d.beginPath();
                ctx2d.arc(cx, cy, w * ratio, 0, Math.PI * 2);
                ctx2d.fillStyle = col;
                ctx2d.fill();
            }
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.65, metalness: 0.02 });
        mountSurfaceDecal('training_target_face', targetDisc, bullseyeMat, [rTarget * 1.76, rTarget * 1.76], {
            face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: targetDisc
        });
    }

    // 9. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, frontWallZ + 0.42 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.22 * S, L.hallCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [L.wallW * 0.28, wallBaseY + 1.50 * S, frontWallZ + 0.14 * S], [0, 0, 0], {
        accepts: ['shield', 'weapon_melee', 'prop_small']
    });

    addAutoCollider(plinthBase, { name: 'col_barracks_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_barracks_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_barracks_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (watchtowerShaft) {
        addAutoCollider(watchtowerShaft, { name: 'col_barracks_watchtower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}