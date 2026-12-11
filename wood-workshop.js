// Asset: wood_workshop | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Miniature Diorama: Half-Timbered Wood Workshop with Side Lumber Shed, Sawhorse & Guild Signage

export const meta = {
    id: 'wood_workshop',
    name: 'Wood Workshop',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'workshop', 'woodworking', 'carpenter', 'medieval', 'craft', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'nordic_pine', 'guild_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.5, min: 3.9, max: 5.1, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_shingle', options: ['flared_shingle', 'steep_barn'] },
        hasTimberShedAndSawhorse: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Warm Cedar Workshop',
            values: { colorway: 'warm_cedar', accentColor: '', footprintWidth: 4.5, roofStyle: 'flared_shingle', hasTimberShedAndSawhorse: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Joiner Shed',
            values: { colorway: 'warm_cedar', accentColor: '', footprintWidth: 3.9, roofStyle: 'flared_shingle', hasTimberShedAndSawhorse: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Master Carpentry',
            values: { colorway: 'guild_oak', accentColor: '', footprintWidth: 5.1, roofStyle: 'steep_barn', hasTimberShedAndSawhorse: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Woodshop',
            values: { colorway: 'nordic_pine', accentColor: '#FF9E2C', footprintWidth: 4.5, roofStyle: 'steep_barn', hasTimberShedAndSawhorse: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Bare Millhouse',
            values: { colorway: 'guild_oak', accentColor: '#FFBE42', footprintWidth: 4.8, roofStyle: 'flared_shingle', hasTimberShedAndSawhorse: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['carpenter_workbench', 'timber_log_cart', 'medieval_lumber_mill', 'woodworker_tool_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'nordic_pine', 'guild_oak'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.9, 5.1, 4.5);
    const roofStyle = pick(options.roofStyle, ['flared_shingle', 'steep_barn'], 'flared_shingle');
    const hasTimberShedAndSawhorse = options.hasTimberShedAndSawhorse !== undefined ? Boolean(options.hasTimberShedAndSawhorse) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasTimberShedAndSawhorse, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_cedar: { plaster: '#F2E7D5', timber: '#7A4C28', plank: '#B37B47', stone: '#78808C', roof: '#8E4133', glow: '#FF9E2C' },
        nordic_pine: { plaster: '#EDE6D8', timber: '#5C3B22', plank: '#C29058', stone: '#6E7782', roof: '#3B566E', glow: '#FFB340' },
        guild_oak: { plaster: '#EFE4D0', timber: '#633D20', plank: '#A46F3D', stone: '#71767E', roof: '#365E46', glow: '#FFAE38' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isSteep = roofStyle === 'steep_barn';
    const L = strictLayout({
        S,
        wallTaper: roleProfile ? clamp(roleProfile.wallTaper, 0.90, 0.96, 0.94) : 0.94,
        plinthW: (footprintWidth + (hasTimberShedAndSawhorse ? 2.5 : 1.2)) * S,
        plinthOffsetX: hasTimberShedAndSawhorse ? -0.55 * S : 0,
        plinthH: 0.24 * S,
        plinthD: 4.9 * S,
        wallW: footprintWidth * S,
        wallH: 2.58 * S,
        wallD: 3.35 * S,
        roofW: (footprintWidth + 0.90) * S,
        roofD: 4.25 * S,
        pitchH: (isSteep ? 2.18 : 1.78) * S,
        roofThick: 0.16 * S,
        roofSag: (isSteep ? 0.12 : 0.09) * S,
        shedSpanX: 1.24 * S,
        shedDepthZ: 2.35 * S,
        rBarrel: 0.24 * S,
        rStump: 0.22 * S,
        rLog: 0.085 * S,
        rFlue: 0.13 * S
    });

    const matPlaster = makeMat('mat_ws_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_ws_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matPlank = makeMat('mat_ws_plank', 'wood_natural', { color: pal.plank, roughness: 0.68, metalness: 0.03 });
    const matBark = makeMat('mat_ws_bark', 'wood_natural', { color: '#5A3A22', roughness: 0.86, metalness: 0.02, microKind: 'bark' });
    const matStone = makeMat('mat_ws_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_ws_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_ws_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matSteel = makeMat('mat_ws_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_ws_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_ws_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_ws_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ws_plaster) matByName.mat_ws_plaster.color.set(p.plaster);
        if (matByName.mat_ws_timber) matByName.mat_ws_timber.color.set(p.timber);
        if (matByName.mat_ws_plank) matByName.mat_ws_plank.color.set(p.plank);
        if (matByName.mat_ws_stone) matByName.mat_ws_stone.color.set(p.stone);
        if (matByName.mat_ws_roof) matByName.mat_ws_roof.color.set(p.roof);
        if (matByName.mat_ws_glow) {
            matByName.mat_ws_glow.color.set(g);
            setDayEmissive(matByName.mat_ws_glow, g, 0.20);
            setNightEmissive(matByName.mat_ws_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('workshop_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(L.plinthOffsetX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('workshop_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('workshop_stone_dado', makeRoundedBox(L.wallW + 0.08 * S, 0.56 * S, L.wallD + 0.08 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + 0.28 * S, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`timber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            post.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    const beltY = wallBaseY + L.wallH * 0.54;
    const beltTaper = 1 - (1 - L.wallTaper) * ((beltY - wallBaseY) / L.wallH);
    const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * beltTaper + 0.08 * S, 0.16 * S, 0.12 * S, 0.025 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const beam = makeMesh(`timber_belt_${sz > 0 ? 'f' : 'b'}`, beltGeo, matTimber);
        beam.position.set(0, beltY, sz * (L.wallD * 0.5 * beltTaper + 0.02 * S));
        animGroup.add(beam);
    }
    beltGeo.dispose();

    const topTaper = L.wallTaper;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pX = sx * (L.wallW * 0.47 * topTaper);
            const pZ = sz * (L.wallD * 0.49 * topTaper);
            makeStrutBetween(
                `timber_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [pX, wallBaseY + L.wallH - 0.58 * S, pZ],
                [pX - sx * 0.44 * S, wallBaseY + L.wallH - 0.10 * S, pZ],
                0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('workshop_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('workshop_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.14 * S, 0.12 * S], [0.06 * S, 0.22 * S], [0, 0.26 * S]], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matTimber);
        fin.position.set(sx * (L.roofW * 0.5 + 0.08 * S), roofBaseY + L.pitchH + 0.10 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`workshop_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    if (isSteep) {
        const dormY = roofBaseY + L.pitchH * 0.52;
        const dormZ = L.roofD * 0.24;
        const dormerBox = markNamedPart(makeMesh('workshop_roof_dormer', makeRoundedBox(1.12 * S, 0.84 * S, 0.88 * S, 0.04 * S, 2, 2.45), matPlaster));
        dormerBox.position.set(-0.22 * S, dormY, dormZ);
        const dormerRoof = makeMesh('workshop_dormer_roof', makeRoundedBox(1.36 * S, 0.14 * S, 1.06 * S, 0.03 * S, 2, 2.4), matRoof);
        dormerRoof.position.set(-0.22 * S, dormY + 0.46 * S, dormZ + 0.05 * S);
        dormerRoof.rotation.x = 0.14;
        const dormerWin = makeMesh('workshop_dormer_hatch', makeRecessedPanel(0.68 * S, 0.54 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.015 * S), matTimber);
        dormerWin.position.set(-0.22 * S, dormY - 0.02 * S, dormZ + 0.44 * S);
        const hoistBeam = makeMesh('workshop_hoist_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.72 * S, 0.025 * S, 1, 2.5)), matTimber);
        hoistBeam.position.set(-0.22 * S, dormY + 0.34 * S, dormZ + 0.58 * S);
        animGroup.add(dormerBox, dormerRoof, dormerWin, hoistBeam);
    }

    const doorX = -0.22 * S;
    const doorFrame = markNamedPart(makeMesh('workshop_front_door', makeRecessedPanel(1.24 * S, 1.76 * S, 0.24 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(doorX, wallBaseY + 0.88 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorStep = makeMesh('workshop_entry_step', makeRoundedBox(1.48 * S, 0.10 * S, 0.46 * S, 0.03 * S, 2, 2.45), matStone);
    doorStep.position.set(doorX, L.plinthH + 0.04 * S, L.wallD * 0.5 + 0.22 * S);
    animGroup.add(doorStep);

    const doorStile = makeMesh('door_center_stile', makeRoundedBox(0.06 * S, 1.50 * S, 0.05 * S, 0.012 * S, 1, 2.5), matPlank);
    doorStile.position.set(doorX, wallBaseY + 0.86 * S, L.wallD * 0.5 + 0.06 * S);
    animGroup.add(doorStile);

    const hingeGeo = makeRoundedBox(0.32 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const [hi, hy] of [[1, 0.46 * S], [2, 1.24 * S]]) {
            const hng = makeMesh(`door_hinge_${sx > 0 ? 'l' : 'r'}_${hi}`, hingeGeo, matIron);
            hng.position.set(doorX + sx * 0.36 * S, wallBaseY + hy, L.wallD * 0.5 + 0.07 * S);
            animGroup.add(hng);
        }
    }
    hingeGeo.dispose();

    const pullGeo = makeRoundedBox(0.06 * S, 0.14 * S, 0.06 * S, 0.018 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const pull = makeMesh(`door_pull_${sx > 0 ? 'l' : 'r'}`, pullGeo, matBrass);
        pull.position.set(doorX + sx * 0.11 * S, wallBaseY + 0.86 * S, L.wallD * 0.5 + 0.08 * S);
        animGroup.add(pull);
    }
    pullGeo.dispose();

    const porchRoof = markNamedPart(makeMesh('workshop_porch_awning', makeRoundedBox(1.68 * S, 0.12 * S, 0.78 * S, 0.03 * S, 2, 2.4), matRoof));
    porchRoof.position.set(doorX, wallBaseY + 1.92 * S, L.wallD * 0.5 + 0.36 * S);
    porchRoof.rotation.x = 0.26;
    animGroup.add(porchRoof);
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `porch_brace_${sx > 0 ? 'l' : 'r'}`,
            [doorX + sx * 0.66 * S, wallBaseY + 1.42 * S, L.wallD * 0.5],
            [doorX + sx * 0.66 * S, wallBaseY + 1.84 * S, L.wallD * 0.5 + 0.62 * S],
            0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const lanternX = doorX + 0.86 * S;
    const lanternY = wallBaseY + 1.58 * S;
    const lanternZ = L.wallD * 0.5 + 0.24 * S;
    makeStrutBetween('lantern_arm', [lanternX, lanternY + 0.16 * S, L.wallD * 0.48], [lanternX, lanternY + 0.16 * S, lanternZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    const lanternCap = makeMesh('workshop_lantern_cap', makeRoundedBox(0.20 * S, 0.07 * S, 0.20 * S, 0.02 * S, 1, 2.5), matIron);
    lanternCap.position.set(lanternX, lanternY + 0.12 * S, lanternZ);
    const lanternCore = makeMesh('workshop_lantern_glow', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.025 * S, 1, 2.5), matGlow, false);
    lanternCore.position.set(lanternX, lanternY, lanternZ);
    animGroup.add(lanternCap, lanternCore);

    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.88 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const mullionGeo = makeRoundedBox(0.64 * S, 0.045 * S, 0.045 * S, 0.01 * S, 1, 2.5);
    const winY = wallBaseY + 1.48 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.wallW * 0.26, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -L.wallW * 0.16, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0.10 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0.15 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`workshop_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`workshop_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wm = makeMesh(`workshop_win_mullion_${wi}`, mullionGeo, matTimber);
        wm.position.set(wx + Math.sin(ry) * 0.045 * S, winY, wz + Math.cos(ry) * 0.045 * S);
        wm.rotation.set(0, ry, 0);
        wm.rotateX(tilt);
        const ws = makeMesh(`workshop_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, wm, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();
    mullionGeo.dispose();

    const rearZ = -(L.wallD * 0.5 + 0.24 * S);
    const rearRackX = L.wallW * 0.20;
    const rearRoof = makeMesh('rear_woodpile_cap', makeRoundedBox(1.28 * S, 0.08 * S, 0.44 * S, 0.02 * S, 1, 2.5), matTimber);
    rearRoof.position.set(rearRackX, L.plinthH + 0.88 * S, rearZ);
    rearRoof.rotation.x = -0.18;
    animGroup.add(rearRoof);
    for (const sx of [-1, 1]) {
        const st = makeMesh(`rear_woodpile_side_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.88 * S, 0.36 * S, 0.02 * S, 1, 2.5), matTimber);
        st.position.set(rearRackX + sx * 0.56 * S, L.plinthH + 0.42 * S, rearZ);
        animGroup.add(st);
    }
    const logGeo = makeLatheProfile([[0, -0.16 * S], [L.rLog, -0.15 * S], [L.rLog * 0.96, 0.15 * S], [0, 0.16 * S]], 10);
    for (let li = 0; li < 5; li++) {
        const row = li < 3 ? 0 : 1;
        const col = row === 0 ? li - 1 : li - 3.5;
        const lg = makeMesh(`rear_log_${li + 1}`, logGeo, li % 2 === 0 ? matBark : matPlank);
        lg.rotation.x = Math.PI * 0.5 + (rand() - 0.5) * 0.06;
        lg.rotation.z = (rand() - 0.5) * 0.08;
        lg.position.set(rearRackX + col * (0.28 * S), L.plinthH + 0.14 * S + row * 0.20 * S, rearZ);
        animGroup.add(lg);
    }
    logGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.84, 0.02 * S], [L.rBarrel, 0.28 * S],
        [L.rBarrel * 0.96, 0.54 * S], [L.rBarrel * 0.84, 0.62 * S], [0, 0.62 * S]
    ], 14);
    const barrelX = L.wallW * 0.38;
    const barrelZ = L.wallD * 0.5 + 0.36 * S;
    const barrel = markNamedPart(makeMesh('workshop_tool_barrel', barrelGeo, matPlank));
    barrel.position.set(barrelX, L.plinthH - 0.01 * S, barrelZ);
    animGroup.add(barrel);
    barrelGeo.dispose();
    const hoopGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.01, 0], [L.rBarrel * 1.03, 0.04 * S], [L.rBarrel * 1.01, 0.05 * S], [0, 0.05 * S]
    ], 14);
    for (const [hi, hy] of [[1, 0.14 * S], [2, 0.44 * S]]) {
        const hp = makeMesh(`barrel_hoop_${hi}`, hoopGeo, matIron);
        hp.position.set(barrelX, L.plinthH + hy, barrelZ);
        animGroup.add(hp);
    }
    hoopGeo.dispose();

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, L.wallW * 0.44, -(L.wallD * 0.5 + 0.30 * S)],
        [2, L.wallW * 0.06, L.wallD * 0.5 + 0.32 * S]
    ]) {
        const bush = makeMesh(`workshop_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const crestMat = makeCanvasDecal('mat_ws_guild_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.roof });
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, h * 0.68);
        ctx2d.lineTo(w * 0.70, h * 0.32);
        ctx2d.moveTo(w * 0.30, h * 0.32);
        ctx2d.lineTo(w * 0.70, h * 0.68);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('workshop_lintel_crest', doorFrame, crestMat, [0.46 * S, 0.46 * S], { face: '+z', offsetUV: [0, 0.58 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    if (hasTimberShedAndSawhorse) {
        const chimX = L.wallW * 0.32;
        const chimZ = -L.wallD * 0.24;
        const chimH = L.wallH + L.pitchH + 0.34 * S;
        const chimney = markNamedPart(makeMesh('workshop_chimney', makeRoundedBox(0.66 * S, chimH, 0.66 * S, 0.05 * S, 2, 2.5, 0.88), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('workshop_chimney_cap', makeRoundedBox(0.82 * S, 0.16 * S, 0.82 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        const flueGeo = makeLatheProfile([[0, 0], [L.rFlue, 0.02 * S], [L.rFlue * 0.86, 0.26 * S], [L.rFlue * 1.05, 0.30 * S], [0, 0.30 * S]], 12);
        const flue = makeMesh('workshop_chimney_flue', flueGeo, matRoof);
        flue.position.set(chimX, wallBaseY + chimH + 0.10 * S, chimZ);
        flueGeo.dispose();
        animGroup.add(chimney, chimCap, flue);

        const signX = L.wallW * 0.36;
        const signPostZ = L.wallD * 0.5 + 0.36 * S;
        makeStrutBetween('sign_bracket_arm', [signX, wallBaseY + 2.18 * S, L.wallD * 0.48], [signX, wallBaseY + 2.18 * S, signPostZ + 0.44 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('workshop_sign_board', makeRoundedBox(0.10 * S, 0.48 * S, 0.66 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, wallBaseY + 1.72 * S, signPostZ + 0.16 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, wallBaseY + 2.18 * S, signPostZ + 0.16 * S + dz], [signX, wallBaseY + 1.94 * S, signPostZ + 0.16 * S + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        const signDecalMat = makeCanvasDecal('mat_ws_sign_face', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#5E3B1E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#B8C4D0';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.18, h * 0.56);
            ctx2d.lineTo(w * 0.78, h * 0.38);
            ctx2d.lineTo(w * 0.80, h * 0.54);
            ctx2d.lineTo(w * 0.22, h * 0.68);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('WOODSHOP', w * 0.5, h * 0.85, w * 0.82);
        }, { width: 512, height: 384, roughness: 0.44, metalness: 0.12 });
        mountSurfaceDecal('sign_decal_l', signBoard, signDecalMat, [0.56 * S, 0.38 * S], { face: '+x', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('sign_decal_r', signBoard, signDecalMat, [0.56 * S, 0.38 * S], { face: '-x', surfaceOffset: 0.008 * S, parent: animGroup });

        const shedWallX = -L.wallW * 0.5;
        const shedOuterX = shedWallX - L.shedSpanX;
        const shedCenterX = (shedWallX + shedOuterX) * 0.5;
        const shedCenterZ = -0.22 * S;
        const shedRoof = markNamedPart(makeMesh('shed_lean_roof', makeRoundedBox(L.shedSpanX + 0.34 * S, 0.12 * S, L.shedDepthZ + 0.30 * S, 0.03 * S, 2, 2.4), matRoof));
        shedRoof.position.set(shedCenterX - 0.04 * S, wallBaseY + 1.88 * S, shedCenterZ);
        shedRoof.rotation.z = 0.26;
        animGroup.add(shedRoof);

        const shedPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 1.72 * S, 0.14 * S, 0.025 * S, 1, 2.5));
        for (const sz of [-1, 1]) {
            const pz = shedCenterZ + sz * (L.shedDepthZ * 0.42);
            const sp = makeMesh(`shed_post_${sz > 0 ? 'f' : 'b'}`, shedPostGeo, matTimber);
            sp.position.set(shedOuterX + 0.08 * S, L.plinthH + 0.84 * S, pz);
            animGroup.add(sp);
            makeStrutBetween(`shed_brace_${sz > 0 ? 'f' : 'b'}`, [shedOuterX + 0.08 * S, L.plinthH + 1.32 * S, pz], [shedOuterX + 0.52 * S, L.plinthH + 1.66 * S, pz], 0.036 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }
        shedPostGeo.dispose();

        for (const sz of [-1, 1]) {
            const arm = makeMesh(`lumber_rack_arm_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.86 * S, 0.09 * S, 0.10 * S, 0.02 * S, 1, 2.5), matTimber);
            arm.position.set(shedWallX - 0.44 * S, L.plinthH + 0.46 * S, shedCenterZ + sz * 0.72 * S);
            animGroup.add(arm);
        }
        const plankGeo = makeRoundedBox(0.18 * S, 0.07 * S, 1.98 * S, 0.015 * S, 1, 2.5);
        for (let pi = 0; pi < 4; pi++) {
            const row = Math.floor(pi / 2);
            const col = pi % 2;
            const pl = makeMesh(`shed_lumber_plank_${pi + 1}`, plankGeo, pi % 2 === 0 ? matPlank : matTimber);
            pl.position.set(shedWallX - 0.30 * S - col * 0.24 * S, L.plinthH + 0.54 * S + row * 0.09 * S, shedCenterZ + (rand() - 0.5) * 0.08 * S);
            pl.rotation.y = (rand() - 0.5) * 0.05;
            animGroup.add(pl);
        }
        plankGeo.dispose();

        const shX = shedWallX - 0.62 * S;
        const shZ = L.wallD * 0.5 - 0.05 * S;
        const shY = L.plinthH + 0.66 * S;
        const shBeam = markNamedPart(makeMesh('sawhorse_beam', makeRoundedBox(0.92 * S, 0.11 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTimber));
        shBeam.position.set(shX, shY, shZ);
        animGroup.add(shBeam);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `sawhorse_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [shX + sx * 0.34 * S, shY - 0.02 * S, shZ + sz * 0.03 * S],
                    [shX + sx * 0.42 * S, L.plinthH - 0.01 * S, shZ + sz * 0.26 * S],
                    0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
                );
            }
        }
        const workLog = makeMesh('sawhorse_timber_beam', makeRoundedBox(1.18 * S, 0.15 * S, 0.16 * S, 0.03 * S, 1, 2.5), matPlank);
        workLog.position.set(shX + 0.04 * S, shY + 0.12 * S, shZ);
        workLog.rotation.y = 0.08;
        const sawBlade = makeMesh('handsaw_blade', makeRoundedBox(0.02 * S, 0.28 * S, 0.46 * S, 0.005 * S, 1, 2.5), matSteel);
        sawBlade.position.set(shX + 0.18 * S, shY + 0.24 * S, shZ + 0.08 * S);
        sawBlade.rotation.x = 0.34;
        const sawHandle = makeMesh('handsaw_handle', makeRoundedBox(0.05 * S, 0.14 * S, 0.16 * S, 0.018 * S, 1, 2.5), matTimber);
        sawHandle.position.set(shX + 0.18 * S, shY + 0.36 * S, shZ + 0.28 * S);
        sawHandle.rotation.x = 0.34;
        animGroup.add(workLog, sawBlade, sawHandle);

        const stumpGeo = makeLatheProfile([
            [0, 0], [L.rStump * 1.28, 0.02 * S], [L.rStump * 1.02, 0.18 * S],
            [L.rStump * 0.96, 0.50 * S], [0, 0.50 * S]
        ], 12);
        const stump = markNamedPart(makeMesh('chopping_stump', stumpGeo, matBark));
        stump.position.set(shX + 0.26 * S, L.plinthH - 0.01 * S, shZ + 0.62 * S);
        animGroup.add(stump);
        stumpGeo.dispose();
    }

    addSocket('front_entry', animGroup, [doorX, L.plinthH, L.wallD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.26, wallBaseY + 1.02 * S, L.wallD * 0.5 + 0.10 * S], [0, 0, 0], { accepts: ['tool', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_workshop_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_workshop_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_workshop_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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