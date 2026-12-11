// Asset: rts_archery_range | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Vinyl-chibi RTS archery range diorama: fletcher workshop, flared roof, bullseye lanes, bow rack & optional watchtower.

export const meta = {
    id: 'rts_archery_range',
    name: 'RTS Archery Range',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'faction_banner'],
    sceneTags: ['rts', 'archery', 'range', 'barracks', 'building', 'military', 'targets', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'crimson_legion', 'emerald_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        targetLanes: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasWatchTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Range', values: { colorway: 'royal_oak', accentColor: '', footprintWidth: 5.2, targetLanes: 3, hasWatchTower: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Skirmish Yard', values: { colorway: 'royal_oak', accentColor: '', footprintWidth: 4.4, targetLanes: 2, hasWatchTower: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Legion Range', values: { colorway: 'crimson_legion', accentColor: '', footprintWidth: 6.0, targetLanes: 3, hasWatchTower: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Night Watch', values: { colorway: 'emerald_ranger', accentColor: '#FF9E2C', footprintWidth: 5.6, targetLanes: 3, hasWatchTower: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Field Range', values: { colorway: 'crimson_legion', accentColor: '#FF9E2C', footprintWidth: 5.2, targetLanes: 3, hasWatchTower: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_barracks_hall', 'rts_watch_tower', 'rts_blacksmith_forge', 'rts_resource_mill'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeTaperedTube,
        makeSubdividedSheet, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'crimson_legion', 'emerald_ranger'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.4, 6.0, 5.2);
    const targetLanes = clampInt(options.targetLanes, 2, 3, 3);
    const hasWatchTower = options.hasWatchTower !== undefined ? Boolean(options.hasWatchTower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, targetLanes, hasWatchTower, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { plaster: '#EFE5D4', timber: '#6E4726', lightWood: '#9C6B3F', stone: '#767F8B', roof: '#2F5C9E', cloth: '#2F6FD6', glow: '#FF9E2C', trim: '#D4A24C' },
        crimson_legion: { plaster: '#F1E6D8', timber: '#5A3620', lightWood: '#8E5D36', stone: '#6C717B', roof: '#8E323C', cloth: '#C93B4B', glow: '#FF9E2C', trim: '#E0B052' },
        emerald_ranger: { plaster: '#EBE6D7', timber: '#5B3E24', lightWood: '#8D653C', stone: '#68746F', roof: '#2E6A49', cloth: '#3B8C5A', glow: '#FFBE42', trim: '#D8AD54' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pavWFrac = 0.44;
    const L = strictLayout({
        S,
        targetLanes,
        hasWatchTower,
        plinthW: (footprintWidth + 0.96) * S,
        plinthH: 0.24 * S,
        plinthD: 5.1 * S,
        yardPadH: 0.06 * S,
        pavW: footprintWidth * pavWFrac * S,
        pavH: 2.35 * S,
        pavD: 2.75 * S,
        pavX: -footprintWidth * 0.27 * S,
        pavZ: -0.65 * S,
        roofOverhang: 0.36 * S,
        pitchH: 1.55 * S,
        roofThick: 0.14 * S,
        roofSag: (roleProfile.roofSag || 0.10) * S,
        wallTaper: 0.94,
        rangeXMin: footprintWidth * 0.02 * S,
        rangeXMax: footprintWidth * 0.48 * S,
        backstopZ: -1.62 * S,
        firingZ: 1.62 * S,
        rTarget: 0.42 * S,
        rBarrel: 0.24 * S,
        towerW: 1.18 * S,
        towerH: 4.15 * S
    });

    const matPlaster = makeMat('mat_range_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_range_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matWoodLight = makeMat('mat_range_wood_light', 'wood_natural', { color: pal.lightWood, roughness: 0.72, metalness: 0.03 });
    const matStone = makeMat('mat_range_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02 });
    const matSand = makeMat('mat_range_sand', 'stone_mineral', { color: '#D8B982', roughness: 0.91, metalness: 0.01 });
    const matStraw = makeMat('mat_range_straw', 'secondary_trim', { color: '#DFC070', roughness: 0.88, metalness: 0.01, microKind: 'woven_basket' });
    const matRoof = makeMat('mat_range_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_range_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_range_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_range_brass', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86 });
    const matGrass = makeMat('mat_range_grass', 'primary_surface', { color: '#56A846', roughness: 0.85, metalness: 0.02 });
    const matGlow = makeMat('mat_range_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_range_plaster) matByName.mat_range_plaster.color.set(p.plaster);
        if (matByName.mat_range_timber) matByName.mat_range_timber.color.set(p.timber);
        if (matByName.mat_range_wood_light) matByName.mat_range_wood_light.color.set(p.lightWood);
        if (matByName.mat_range_roof) matByName.mat_range_roof.color.set(p.roof);
        if (matByName.mat_range_cloth) matByName.mat_range_cloth.color.set(p.cloth);
        if (matByName.mat_range_brass) matByName.mat_range_brass.color.set(p.trim);
        if (matByName.mat_range_glow) {
            matByName.mat_range_glow.color.set(g);
            setDayEmissive(matByName.mat_range_glow, g, 0.22);
            setNightEmissive(matByName.mat_range_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Plinth & Packed-Sand Firing Yard
    const plinth = markNamedPart(makeMesh('range_stone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const yardPadW = L.plinthW - 0.36 * S;
    const yardPadD = L.plinthD - 0.36 * S;
    const yardPad = markNamedPart(makeMesh('range_sand_yard', makeRoundedBox(yardPadW, L.yardPadH, yardPadD, 0.04 * S, 2, 2.45), matSand));
    yardPad.position.set(0, L.plinthH + L.yardPadH * 0.5 - 0.015 * S, 0);
    animGroup.add(yardPad);

    const groundY = L.plinthH + L.yardPadH - 0.015 * S;

    // 2. Fletcher's Workshop Pavilion (Back-Left, facing +Z)
    const wallBaseY = groundY - 0.02 * S;
    const pavWalls = markNamedPart(makeMesh('fletcher_hall_walls', makeRoundedBox(L.pavW, L.pavH, L.pavD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    pavWalls.position.set(L.pavX, wallBaseY + L.pavH * 0.5, L.pavZ);
    animGroup.add(pavWalls);

    const pavDado = makeMesh('fletcher_stone_dado', makeRoundedBox(L.pavW + 0.08 * S, 0.52 * S, L.pavD + 0.08 * S, 0.05 * S, 2, 2.5), matStone);
    pavDado.position.set(L.pavX, wallBaseY + 0.26 * S, L.pavZ);
    animGroup.add(pavDado);

    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.pavH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`fletcher_post_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTimber);
            p.position.set(L.pavX + sx * (L.pavW * 0.47), wallBaseY + L.pavH * 0.5, L.pavZ + sz * (L.pavD * 0.47));
            animGroup.add(p);
        }
    }
    cornerPostGeo.dispose();

    const midBelt = makeMesh('fletcher_timber_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.pavW + 0.06 * S, 0.14 * S, L.pavD + 0.06 * S, 0.025 * S, 1, 2.5)), matTimber);
    midBelt.position.set(L.pavX, wallBaseY + L.pavH * 0.56, L.pavZ);
    animGroup.add(midBelt);

    // Flared Roof (ridgeAxis: 'x') + Matched Gable Walls
    const roofBaseY = wallBaseY + L.pavH - 0.05 * S;
    const roofW = L.pavW + L.roofOverhang * 2;
    const roofD = L.pavD + L.roofOverhang * 2;
    const roofMesh = markNamedPart(makeMesh('fletcher_flared_roof', makeFlaredRoof(roofW, L.pitchH, roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.pavX, roofBaseY, L.pavZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('fletcher_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(roofW + 0.14 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(L.pavX, roofBaseY + L.pitchH + 0.05 * S, L.pavZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.pavD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.pavW * 0.46, gz, roofW, L.pitchH, roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`fletcher_gable_${sgn > 0 ? 'r' : 'l'}`, gableGeo, matPlaster);
        g.position.set(L.pavX + sgn * (L.pavW * 0.44), roofBaseY, L.pavZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Recessed Workshop Doorway (+Z) & Porch Awning
    const doorW = 0.96 * S;
    const doorH = 1.56 * S;
    const doorFrame = markNamedPart(makeMesh('fletcher_front_door', makeRecessedPanel(doorW, doorH, 0.24 * S, 0.10 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.pavX, wallBaseY + doorH * 0.5 + 0.02 * S, L.pavZ + L.pavD * 0.5 + 0.06 * S);
    animGroup.add(doorFrame);

    const entryStep = makeMesh('fletcher_entry_step', makeRoundedBox(1.18 * S, 0.12 * S, 0.44 * S, 0.03 * S, 2, 2.5), matStone);
    entryStep.position.set(L.pavX, groundY + 0.05 * S, L.pavZ + L.pavD * 0.5 + 0.24 * S);
    animGroup.add(entryStep);

    const porchAwning = makeMesh('fletcher_porch_awning', makeRoundedBox(1.48 * S, 0.11 * S, 0.72 * S, 0.03 * S, 2, 2.4), matCloth);
    porchAwning.position.set(L.pavX, wallBaseY + 1.78 * S, L.pavZ + L.pavD * 0.5 + 0.34 * S);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_brace_${sgn > 0 ? 'r' : 'l'}`,
            [L.pavX + sgn * 0.58 * S, wallBaseY + 1.32 * S, L.pavZ + L.pavD * 0.5 - 0.02 * S],
            [L.pavX + sgn * 0.58 * S, wallBaseY + 1.72 * S, L.pavZ + L.pavD * 0.5 + 0.56 * S],
            0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Glowing Workshop Windows (Rear -Z & Left -X & Right +X)
    const winY = wallBaseY + 1.38 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.pavH);
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.78 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.58 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    for (const [wi, wx, wz, ry] of [
        [1, L.pavX, L.pavZ - L.pavD * 0.5 * taperWin - 0.05 * S, Math.PI],
        [2, L.pavX - L.pavW * 0.5 * taperWin - 0.05 * S, L.pavZ, -Math.PI * 0.5],
        [3, L.pavX + L.pavW * 0.5 * taperWin + 0.05 * S, L.pavZ + 0.25 * S, Math.PI * 0.5]
    ]) {
        const wf = makeMesh(`fletcher_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`fletcher_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.y = ry;
        const ws = makeMesh(`fletcher_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.39 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // Heraldic Guild Crest Decal over Workshop Doorway
    const heraldryMat = makeCanvasDecal('mat_range_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16 });
    mountSurfaceDecal('fletcher_lintel_crest', doorFrame, heraldryMat, [0.42 * S, 0.42 * S], {
        face: '+z', offsetUV: [0, 0.48 * S], surfaceOffset: 0.01 * S, parent: animGroup
    });

    // Hanging Archery Guild Signboard on Front-Left Corner (bridged with twin iron chains)
    const signX = L.pavX - L.pavW * 0.48 - 0.04 * S;
    const signZ = L.pavZ + L.pavD * 0.5 + 0.26 * S;
    makeStrutBetween('range_sign_arm', [signX, wallBaseY + 2.02 * S, L.pavZ + L.pavD * 0.46], [signX, wallBaseY + 2.02 * S, signZ + 0.36 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    const signBoard = markNamedPart(makeMesh('range_guild_sign', makeRoundedBox(0.09 * S, 0.44 * S, 0.56 * S, 0.02 * S, 2, 2.5), matWoodLight));
    signBoard.position.set(signX, wallBaseY + 1.58 * S, signZ + 0.10 * S);
    animGroup.add(signBoard);
    for (const dz of [-0.15 * S, 0.15 * S]) {
        makeStrutBetween(`range_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, wallBaseY + 2.02 * S, signZ + 0.10 * S + dz], [signX, wallBaseY + 1.79 * S, signZ + 0.10 * S + dz], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }

    // 3. Timber Backstop Wall & Bullseye Target Lanes (Right Side, facing +Z)
    const rangeSpanW = L.rangeXMax - L.rangeXMin;
    const rangeCenterX = (L.rangeXMin + L.rangeXMax) * 0.5;
    const backstopW = rangeSpanW + 0.34 * S;
    const backstopH = 1.62 * S;
    const backstopWall = markNamedPart(makeMesh('range_backstop_wall', makeRoundedBox(backstopW, backstopH, 0.24 * S, 0.04 * S, 2, 2.5), matTimber));
    backstopWall.position.set(rangeCenterX, groundY + backstopH * 0.5 - 0.02 * S, L.backstopZ);
    animGroup.add(backstopWall);

    const backstopCap = makeMesh('range_backstop_cap', makeRoundedBox(backstopW + 0.16 * S, 0.14 * S, 0.46 * S, 0.03 * S, 2, 2.45), matRoof);
    backstopCap.position.set(rangeCenterX, groundY + backstopH + 0.04 * S, L.backstopZ + 0.04 * S);
    backstopCap.rotation.x = 0.22;
    animGroup.add(backstopCap);

    // Backstop rear diagonal timber braces (for back_34 detail)
    for (const bx of [L.rangeXMin, rangeCenterX, L.rangeXMax]) {
        makeStrutBetween(`backstop_brace_${bx.toFixed(2)}`, [bx, groundY - 0.01 * S, L.backstopZ - 0.48 * S], [bx, groundY + backstopH * 0.78, L.backstopZ - 0.08 * S], 0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // Bullseye Canvas Decal (512px concentric circles, clipCircle: true)
    const bullseyeMat = makeCanvasDecal('mat_range_bullseye', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
        const rings = [
            { r: 1.00, col: '#F6EFE0' },
            { r: 0.80, col: '#2D343E' },
            { r: 0.60, col: '#2F6FD6' },
            { r: 0.40, col: '#C93B4B' },
            { r: 0.20, col: '#F2C14E' }
        ];
        for (const ring of rings) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rMax * ring.r, 0, Math.PI * 2);
            ctx2d.fillStyle = ring.col;
            ctx2d.fill();
            ctx2d.lineWidth = 5;
            ctx2d.strokeStyle = 'rgba(40,30,20,0.35)';
            ctx2d.stroke();
        }
    }, { width: 512, height: 512, roughness: 0.56, metalness: 0.04, clipCircle: true });

    // Circular Straw Target Geometry (extruded along Z so +Z face is native)
    const circlePts = [];
    for (let k = 0; k < 20; k++) {
        const ang = (k / 20) * Math.PI * 2;
        circlePts.push([Math.cos(ang) * L.rTarget, Math.sin(ang) * L.rTarget]);
    }
    const targetDiscGeo = makeBeveledExtrude(circlePts, 0.16 * S, 0.03 * S, { axis: 'z', bevelSegments: 2 });
    const laneStep = rangeSpanW / Math.max(1, L.targetLanes);
    const arrowShaftGeo = makeTaperedTube([[0, 0, 0], [0, 0, 0.52 * S]], [0.012 * S, 0.009 * S], 6, 6);
    const fletchGeo = makeRoundedBox(0.065 * S, 0.016 * S, 0.11 * S, 0.004 * S, 1, 2.5);

    for (let i = 0; i < L.targetLanes; i++) {
        const tx = L.rangeXMin + laneStep * (i + 0.5);
        const tz = L.backstopZ + 0.46 * S;
        const ty = groundY + 0.94 * S;

        // Straw Target Disc
        const disc = markNamedPart(makeMesh(`archery_target_${i + 1}`, targetDiscGeo, matStraw));
        disc.position.set(tx, ty, tz);
        disc.rotation.x = -0.14;
        animGroup.add(disc);

        // Concentric Bullseye Decal mounted flush on +Z face
        mountSurfaceDecal(`target_bullseye_${i + 1}`, disc, bullseyeMat, [L.rTarget * 1.82, L.rTarget * 1.82], {
            face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Wooden A-Frame Tripod Stand (embedded into ground & disc)
        makeStrutBetween(`target_leg_l_${i + 1}`, [tx - 0.28 * S, groundY - 0.01 * S, tz + 0.08 * S], [tx, ty + 0.16 * S, tz - 0.08 * S], 0.036 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`target_leg_r_${i + 1}`, [tx + 0.28 * S, groundY - 0.01 * S, tz + 0.08 * S], [tx, ty + 0.16 * S, tz - 0.08 * S], 0.036 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`target_leg_b_${i + 1}`, [tx, groundY - 0.01 * S, tz - 0.34 * S], [tx, ty + 0.12 * S, tz - 0.08 * S], 0.036 * S, matTimber, { parent: animGroup, embed: 0.03 * S });

        // 2 Stuck Arrows per Target
        for (let a = 0; a < 2; a++) {
            const ax = (a === 0 ? 0.04 : -0.11) * S + (rand() - 0.5) * 0.04 * S;
            const ay = (a === 0 ? 0.03 : -0.09) * S + (rand() - 0.5) * 0.04 * S;
            const shaft = makeMesh(`target_${i + 1}_arrow_${a + 1}`, arrowShaftGeo, matWoodLight);
            shaft.position.set(tx + ax, ty + ay, tz + 0.04 * S);
            shaft.rotation.set(-0.08 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.12, 0);
            animGroup.add(shaft);

            const fletch = makeMesh(`target_${i + 1}_fletch_${a + 1}`, fletchGeo, matCloth);
            fletch.position.set(tx + ax, ty + ay + 0.035 * S, tz + 0.48 * S);
            fletch.rotation.copy(shaft.rotation);
            animGroup.add(fletch);
        }

        // Low Ground Lane Divider Timber Rail (stepped clear of plinth edge)
        if (i < L.targetLanes - 1) {
            const lx = L.rangeXMin + laneStep * (i + 1);
            const laneRail = makeMesh(`lane_marker_${i + 1}`, makeRoundedBox(0.08 * S, 0.07 * S, 2.35 * S, 0.02 * S, 1, 2.5), matWoodLight);
            laneRail.position.set(lx, groundY + 0.03 * S, 0.05 * S);
            animGroup.add(laneRail);
        }
    }
    targetDiscGeo.dispose();
    arrowShaftGeo.dispose();
    fletchGeo.dispose();

    // 4. Firing Line Bench, Bow Rack, Quiver Barrel & Hanging Lantern Post (Front-Right +Z)
    const benchW = rangeSpanW + 0.18 * S;
    const firingBench = markNamedPart(makeMesh('firing_line_bench', makeRoundedBox(benchW, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.45), matWoodLight));
    firingBench.position.set(rangeCenterX, groundY + 0.72 * S, L.firingZ);
    animGroup.add(firingBench);

    for (const sx of [-1, 1]) {
        const bx = rangeCenterX + sx * (benchW * 0.42);
        const leg = makeMesh(`bench_leg_${sx > 0 ? 'r' : 'l'}`, makeRoundedBox(0.14 * S, 0.72 * S, 0.34 * S, 0.025 * S, 1, 2.5), matTimber);
        leg.position.set(bx, groundY + 0.35 * S, L.firingZ);
        animGroup.add(leg);
    }

    // 2 Sculpted Recurve Bows resting on the Firing Bench
    const bowGeo = makeTaperedTube([
        [-0.36 * S, 0, -0.06 * S],
        [-0.18 * S, 0, 0.10 * S],
        [0, 0, 0.06 * S],
        [0.18 * S, 0, 0.10 * S],
        [0.36 * S, 0, -0.06 * S]
    ], [0.018 * S, 0.028 * S, 0.034 * S, 0.028 * S, 0.018 * S], 14, 8);
    for (let b = 0; b < 2; b++) {
        const bow = makeMesh(`recurve_bow_${b + 1}`, bowGeo, matTimber);
        bow.position.set(rangeCenterX - 0.35 * S + b * 0.78 * S, groundY + 0.81 * S, L.firingZ + 0.02 * S);
        bow.rotation.y = (b === 0 ? 0.18 : -0.22);
        animGroup.add(bow);
    }
    bowGeo.dispose();

    // Quiver Barrel packed with Arrows at Left End of Firing Line
    const barrelX = L.rangeXMin - 0.24 * S;
    const barrelZ = L.firingZ - 0.08 * S;
    const barrelPts = [
        [0, 0], [L.rBarrel * 0.84, 0], [L.rBarrel, 0.34 * S],
        [L.rBarrel * 0.88, 0.68 * S], [0, 0.68 * S]
    ];
    const barrelMesh = markNamedPart(makeMesh('quiver_arrow_barrel', makeLatheProfile(barrelPts, 14), matWoodLight));
    barrelMesh.position.set(barrelX, groundY - 0.01 * S, barrelZ);
    animGroup.add(barrelMesh);

    const hoopGeo = makeLatheProfile([[L.rBarrel * 0.96, -0.03 * S], [L.rBarrel * 1.03, -0.03 * S], [L.rBarrel * 1.03, 0.03 * S], [L.rBarrel * 0.96, 0.03 * S], [L.rBarrel * 0.96, -0.03 * S]], 14);
    for (const hy of [0.16 * S, 0.50 * S]) {
        const hoop = makeMesh(`barrel_hoop_${hy.toFixed(2)}`, hoopGeo, matIron);
        hoop.position.set(barrelX, groundY + hy, barrelZ);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    for (let k = 0; k < 5; k++) {
        const ang = (k / 5) * Math.PI * 2;
        const px = barrelX + Math.cos(ang) * 0.09 * S;
        const pz = barrelZ + Math.sin(ang) * 0.09 * S;
        makeStrutBetween(`quiver_arrow_${k + 1}`, [px, groundY + 0.50 * S, pz], [px + Math.cos(ang) * 0.07 * S, groundY + 1.02 * S, pz + Math.sin(ang) * 0.07 * S], 0.014 * S, matStraw, { parent: animGroup, embed: 0.02 * S });
    }

    // Firing-Line Lantern Post (Clamped strictly inside plinth)
    const lampX = Math.min(L.plinthW * 0.5 - 0.38 * S, L.rangeXMax + 0.14 * S);
    const lampZ = Math.min(L.plinthD * 0.5 - 0.38 * S, L.firingZ + 0.04 * S);
    const lampPost = markNamedPart(makeMesh('range_lantern_post', makeRoundedBox(0.14 * S, 2.05 * S, 0.14 * S, 0.025 * S, 1, 2.5), matTimber));
    lampPost.position.set(lampX, groundY + 1.01 * S, lampZ);
    animGroup.add(lampPost);

    makeStrutBetween('range_lantern_arm', [lampX, groundY + 1.94 * S, lampZ], [lampX - 0.42 * S, groundY + 1.94 * S, lampZ], 0.03 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('range_lantern_chain', [lampX - 0.36 * S, groundY + 1.94 * S, lampZ], [lampX - 0.36 * S, groundY + 1.72 * S, lampZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const lampCap = makeMesh('range_lantern_cap', makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
    lampCap.position.set(lampX - 0.36 * S, groundY + 1.72 * S, lampZ);
    const lampCore = markNamedPart(makeMesh('range_lantern_glow', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 1, 2.5), matGlow, false));
    lampCore.position.set(lampX - 0.36 * S, groundY + 1.58 * S, lampZ);
    animGroup.add(lampCap, lampCore);

    // 5. Hero Asymmetric Watchtower & Skinned Faction Banner (Optional via hasWatchTower)
    const towerNodes = [];
    if (L.hasWatchTower) {
        const towX = L.pavX - L.pavW * 0.22;
        const towZ = L.pavZ - L.pavD * 0.36;
        const deckY = groundY + L.towerH * 0.72;

        // 4 Tall Timber Tower Stilts
        const stiltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.towerH * 0.74, 0.18 * S, 0.03 * S, 1, 2.55));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const stilt = makeMesh(`tower_stilt_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, stiltGeo, matTimber);
                stilt.position.set(towX + sx * L.towerW * 0.42, groundY + L.towerH * 0.36, towZ + sz * L.towerW * 0.42);
                animGroup.add(stilt);
                towerNodes.push(stilt);
            }
        }
        stiltGeo.dispose();

        // Tower Observation Platform & Parapet Walls
        const towDeck = markNamedPart(makeMesh('watchtower_deck', makeRoundedBox(L.towerW + 0.32 * S, 0.18 * S, L.towerW + 0.32 * S, 0.035 * S, 2, 2.5), matWoodLight));
        towDeck.position.set(towX, deckY, towZ);
        animGroup.add(towDeck);
        towerNodes.push(towDeck);

        const paraH = 0.56 * S;
        const paraY = deckY + 0.08 * S + paraH * 0.5;
        for (const [side, px, pz, pw, pd] of [
            ['f', towX, towZ + (L.towerW + 0.18 * S) * 0.5, L.towerW + 0.28 * S, 0.12 * S],
            ['b', towX, towZ - (L.towerW + 0.18 * S) * 0.5, L.towerW + 0.28 * S, 0.12 * S],
            ['l', towX - (L.towerW + 0.18 * S) * 0.5, towZ, 0.12 * S, L.towerW + 0.04 * S],
            ['r', towX + (L.towerW + 0.18 * S) * 0.5, towZ, 0.12 * S, L.towerW + 0.04 * S]
        ]) {
            const pWall = makeMesh(`watchtower_parapet_${side}`, makeRoundedBox(pw, paraH, pd, 0.025 * S, 1, 2.5), matTimber);
            pWall.position.set(px, paraY, pz);
            animGroup.add(pWall);
            towerNodes.push(pWall);
        }

        // Watchtower Canopy Posts & Pyramid Roof
        const capH = 1.05 * S;
        const capPostGeo = makeRoundedBox(0.12 * S, capH, 0.12 * S, 0.02 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cp = makeMesh(`tower_cap_post_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, capPostGeo, matTimber);
                cp.position.set(towX + sx * L.towerW * 0.44, deckY + capH * 0.5 + 0.06 * S, towZ + sz * L.towerW * 0.44);
                animGroup.add(cp);
                towerNodes.push(cp);
            }
        }
        capPostGeo.dispose();

        const towRoof = markNamedPart(makeMesh('watchtower_roof', makeFlaredRoof(L.towerW + 0.72 * S, 0.92 * S, L.towerW + 0.72 * S, 0.12 * S, 0.08 * S, { ridgeAxis: 'x' }), matRoof));
        towRoof.position.set(towX, deckY + capH + 0.02 * S, towZ);
        animGroup.add(towRoof);
        towerNodes.push(towRoof);

        // Tower Signal Lantern (Night Glow Accent)
        const towLantern = makeMesh('watchtower_beacon', makeRoundedBox(0.22 * S, 0.28 * S, 0.22 * S, 0.04 * S, 1, 2.5), matGlow, false);
        towLantern.position.set(towX, deckY + 0.76 * S, towZ + L.towerW * 0.46);
        animGroup.add(towLantern);

        // Flagpole & Skinned Faction Banner
        const poleX = towX + L.towerW * 0.46;
        const poleZ = towZ - L.towerW * 0.46;
        const poleTopY = deckY + capH + 1.55 * S;
        makeStrutBetween('range_flag_pole', [poleX, deckY + 0.1 * S, poleZ], [poleX, poleTopY, poleZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.04 * S });

        const finial = makeMesh('range_flag_finial', makeSmoothBlob(0.075 * S, { wSeg: 10, hSeg: 8, amp: 0.04 }), matBrass);
        finial.position.set(poleX, poleTopY + 0.05 * S, poleZ);
        animGroup.add(finial);

        const flagGeo = makeSubdividedSheet(0.88 * S, 0.44 * S, 0.02 * S, { segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.85, curveZ: 0.08 * S, pleatAmp: 0.02 * S, pleatCount: 2 });
        const flagRig = bindAutoSkinByAxis('range_faction_banner', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup, shadow: true
        });
        flagRig.group.position.set(poleX + 0.44 * S, poleTopY - 0.26 * S, poleZ);
        flagRig.mesh.receiveShadow = false;
    }

    // 6. Grounded Diorama Scatter: Crates & Cloud-Puff Bushes (strictly clamped inside plinth)
    const crateGeo = makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.03 * S, 2, 2.5);
    for (const [ci, cx, cz, ry] of [
        [1, L.pavX - L.pavW * 0.42, L.pavZ + L.pavD * 0.5 + 0.52 * S, 0.14],
        [2, L.pavX + L.pavW * 0.34, L.pavZ - L.pavD * 0.5 - 0.42 * S, -0.22]
    ]) {
        const clampedX = clamp(cx, -L.plinthW * 0.5 + 0.42 * S, L.plinthW * 0.5 - 0.42 * S, cx);
        const clampedZ = clamp(cz, -L.plinthD * 0.5 + 0.42 * S, L.plinthD * 0.5 - 0.42 * S, cz);
        const crate = makeMesh(`range_supply_crate_${ci}`, crateGeo, matWoodLight);
        crate.position.set(clampedX, groundY + 0.20 * S, clampedZ);
        crate.rotation.y = ry;
        animGroup.add(crate);
    }
    crateGeo.dispose();

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, -L.plinthW * 0.5 + 0.48 * S, L.plinthD * 0.5 - 0.46 * S],
        [2, L.plinthW * 0.5 - 0.48 * S, -L.plinthD * 0.5 + 0.46 * S],
        [3, -L.plinthW * 0.5 + 0.52 * S, -L.plinthD * 0.5 + 0.52 * S]
    ]) {
        const bush = makeMesh(`range_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, groundY + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.pavX, groundY, L.pavZ + L.pavD * 0.5 + 0.48 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.pavX, roofBaseY + L.pitchH + 0.16 * S, L.pavZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.pavX + 0.42 * S, wallBaseY + 1.45 * S, L.pavZ + L.pavD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'shield', 'prop_small'] });
    addSocket('quiver_slot', animGroup, [rangeCenterX, groundY + 0.80 * S, L.firingZ], [0, Math.PI, 0], { accepts: ['ammo_quiver', 'weapon_ranged'] });

    addAutoCollider(plinth, { name: 'col_range_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pavWalls, roofMesh], { name: 'col_range_pavilion', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([backstopWall, backstopCap], { name: 'col_range_backstop', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (L.hasWatchTower && towerNodes.length > 0) {
        addAutoCollider(towerNodes, { name: 'col_range_watchtower', type: 'box', parentNode: animGroup, layer: 'architecture' });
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