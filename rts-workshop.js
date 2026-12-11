// Asset: rts_workshop | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RTS Siege Workshop with spinning side drive gears, rooftop exhaust turbine, wide recessed siege bay, and asymmetric forge smokestack + jib crane.

export const meta = {
    id: 'rts_workshop',
    name: 'RTS Siege Workshop',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_gears', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'workshop', 'building', 'siege', 'forge', 'factory', 'base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'steel_cobalt', options: ['steel_cobalt', 'crimson_forge', 'emerald_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasGantryCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Siege Works', values: { colorway: 'steel_cobalt', accentColor: '', footprintWidth: 4.6, hasGantryCrane: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Repair Shed', values: { colorway: 'steel_cobalt', accentColor: '', footprintWidth: 4.0, hasGantryCrane: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crimson Foundry', values: { colorway: 'crimson_forge', accentColor: '', footprintWidth: 5.2, hasGantryCrane: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Forge', values: { colorway: 'emerald_foundry', accentColor: '#FF9E2C', footprintWidth: 4.3, hasGantryCrane: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Heavy Hangar', values: { colorway: 'crimson_forge', accentColor: '#00E5FF', footprintWidth: 4.9, hasGantryCrane: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_barracks', 'rts_watch_tower', 'rts_resource_depot', 'rts_siege_catapult'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCogPoints, makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steel_cobalt', 'crimson_forge', 'emerald_foundry'], 'steel_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const hasGantryCrane = options.hasGantryCrane !== undefined ? Boolean(options.hasGantryCrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasGantryCrane, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        steel_cobalt: { plaster: '#E6E1D6', timber: '#7A5230', stone: '#6E7785', roof: '#2E5B9A', iron: '#3A424E', brass: '#D4A24C', glow: '#FF9E2C' },
        crimson_forge: { plaster: '#EAE0D5', timber: '#633C22', stone: '#666B75', roof: '#98323E', iron: '#353B45', brass: '#DCA84A', glow: '#FF8C24' },
        emerald_foundry: { plaster: '#E5E4D7', timber: '#6B492A', stone: '#63706B', roof: '#2D6E52', iron: '#384344', brass: '#CFA04A', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.steel_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.26 * S;
    const padH = 0.06 * S;
    const wallBaseY = plinthH + padH - 0.02 * S;
    const wallH = 2.65 * S;
    const roofBaseY = wallBaseY + wallH - 0.06 * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH,
        plinthD: 4.85 * S,
        padH,
        wallW: footprintWidth * S,
        wallH,
        wallD: 3.55 * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        wallBaseY,
        roofBaseY,
        roofW: (footprintWidth + 0.88) * S,
        roofD: 4.40 * S,
        pitchH: 1.78 * S,
        roofThick: 0.17 * S,
        roofSag: 0.09 * S,
        bayW: 1.76 * S,
        bayH: 1.82 * S,
        bayX: -0.32 * S,
        rGearMain: 0.62 * S,
        rGearIdler: 0.38 * S,
        rRotor: 0.44 * S,
        hasGantryCrane
    });

    const matStone = makeMat('mat_ws_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matPlaster = makeMat('mat_ws_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matTimber = makeMat('mat_ws_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03 });
    const matRoof = makeMat('mat_ws_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_ws_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_ws_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_ws_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steel_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ws_plaster) matByName.mat_ws_plaster.color.set(p.plaster);
        if (matByName.mat_ws_timber) matByName.mat_ws_timber.color.set(p.timber);
        if (matByName.mat_ws_stone) matByName.mat_ws_stone.color.set(p.stone);
        if (matByName.mat_ws_roof) matByName.mat_ws_roof.color.set(p.roof);
        if (matByName.mat_ws_iron) matByName.mat_ws_iron.color.set(p.iron);
        if (matByName.mat_ws_brass) matByName.mat_ws_brass.color.set(p.brass);
        if (matByName.mat_ws_glow) {
            matByName.mat_ws_glow.color.set(g);
            setDayEmissive(matByName.mat_ws_glow, g, 0.24);
            setNightEmissive(matByName.mat_ws_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('workshop_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pad = makeMesh('workshop_plinth_pad', makeRoundedBox(L.plinthW - 0.26 * S, L.padH, L.plinthD - 0.26 * S, 0.04 * S, 2, 2.45), matPlaster);
    pad.position.set(0, L.plinthH + L.padH * 0.5 - 0.008 * S, 0);
    animGroup.add(pad);

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.085 * S, 0.24 * S], [0.065 * S, 0.30 * S], [0, 0.31 * S]
    ], 10);
    for (const [bi, bx, bz] of [
        [1, L.plinthW * 0.5 - 0.24 * S, L.plinthD * 0.5 - 0.24 * S],
        [2, -(L.plinthW * 0.5 - 0.24 * S), L.plinthD * 0.5 - 0.24 * S],
        [3, L.plinthW * 0.5 - 0.24 * S, -(L.plinthD * 0.5 - 0.24 * S)],
        [4, -(L.plinthW * 0.5 - 0.24 * S), -(L.plinthD * 0.5 - 0.24 * S)]
    ]) {
        const b = makeMesh(`plinth_bollard_${bi}`, bollardGeo, matIron);
        b.position.set(bx, L.plinthH + L.padH - 0.02 * S, bz);
        animGroup.add(b);
    }
    bollardGeo.dispose();

    const wallMesh = markNamedPart(makeMesh('workshop_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneBase = makeMesh('workshop_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.64 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneBase.position.set(0, L.wallBaseY + 0.32 * S, 0);
    animGroup.add(stoneBase);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.wallH + 0.04 * S, 0.28 * S, 0.04 * S, 2, 2.55, 0.94));
    const bandGeo = makeRoundedBox(0.32 * S, 0.10 * S, 0.32 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.wallW * 0.485);
            const pz = sz * (L.wallD * 0.485);
            const p = makeMesh(`corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStone);
            p.position.set(px, L.wallBaseY + L.wallH * 0.5, pz);
            const band = makeMesh(`pilaster_band_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bandGeo, matIron);
            band.position.set(px, L.wallBaseY + L.wallH * 0.72, pz);
            animGroup.add(p, band);
        }
    }
    pilasterGeo.dispose();
    bandGeo.dispose();

    const roofMesh = markNamedPart(makeMesh('workshop_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('workshop_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.24 * S, 0.28 * S, 0.04 * S, 2, 2.5)), matIron);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`workshop_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.45), L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Front Wide Recessed Siege Bay (+Z)
    const bayFrame = markNamedPart(makeMesh('workshop_bay_frame', makeRecessedPanel(L.bayW, L.bayH, 0.28 * S, 0.14 * S, 0.20 * S, 0.025 * S), matTimber));
    bayFrame.position.set(L.bayX, L.wallBaseY + L.bayH * 0.5, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(bayFrame);

    const slatGeo = makeRoundedBox(L.bayW - 0.30 * S, 0.19 * S, 0.05 * S, 0.012 * S, 1, 2.5);
    for (let si = 0; si < 4; si++) {
        const slat = makeMesh(`bay_shutter_slat_${si + 1}`, slatGeo, matIron);
        slat.position.set(L.bayX, L.wallBaseY + 1.06 * S + si * 0.20 * S, L.wallD * 0.5 + 0.07 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const bayGlowStrip = makeMesh('bay_hearth_glow', makeRoundedBox(L.bayW - 0.34 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    bayGlowStrip.position.set(L.bayX, L.wallBaseY + 0.42 * S, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(bayGlowStrip);

    const bayLintel = makeMesh('bay_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.22 * S, 0.26 * S, 0.30 * S, 0.03 * S, 2, 2.5)), matIron);
    bayLintel.position.set(L.bayX, L.wallBaseY + L.bayH + 0.10 * S, L.wallD * 0.5 + 0.08 * S);
    animGroup.add(bayLintel);

    const bayCanopy = makeMesh('bay_awning_canopy', makeRoundedBox(L.bayW + 0.36 * S, 0.12 * S, 0.82 * S, 0.03 * S, 2, 2.4), matRoof);
    bayCanopy.position.set(L.bayX, L.wallBaseY + L.bayH + 0.26 * S, L.wallD * 0.5 + 0.38 * S);
    bayCanopy.rotation.x = 0.26;
    animGroup.add(bayCanopy);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `bay_canopy_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.bayX + sgn * (L.bayW * 0.46), L.wallBaseY + L.bayH - 0.36 * S, L.wallD * 0.5 + 0.02 * S],
            [L.bayX + sgn * (L.bayW * 0.46), L.wallBaseY + L.bayH + 0.16 * S, L.wallD * 0.5 + 0.64 * S],
            0.042 * S, matIron, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const rampMesh = makeMesh('bay_entry_ramp', makeRoundedBox(L.bayW + 0.12 * S, 0.10 * S, 0.54 * S, 0.025 * S, 2, 2.4), matStone);
    rampMesh.position.set(L.bayX, L.plinthH + L.padH + 0.02 * S, L.wallD * 0.5 + 0.28 * S);
    rampMesh.rotation.x = 0.14;
    animGroup.add(rampMesh);

    // 512px Faction Workshop Emblem Decal mounted on Bay Lintel
    const emblemMat = makeCanvasDecal('mat_ws_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.iron, primaryColor: pal.brass, accentColor: pal.roof });
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = Math.round(w * 0.035);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('workshop_emblem_decal', bayLintel, emblemMat, [0.44 * S, 0.22 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Front-Left Lantern & Clerestory Windows (Front + Back)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = L.wallBaseY + 1.54 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry] of [
        [1, L.wallW * 0.28, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0],
        [2, 0, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI]
    ]) {
        const wf = makeMesh(`ws_win_frame_${wi}`, winFrameGeo, matIron);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(-slopeZ);
        const wg = makeMesh(`ws_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(-slopeZ);
        const ws = makeMesh(`ws_win_sill_${wi}`, sillGeo, matStone);
        ws.position.set(wx, winY - 0.44 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // Front Wall Lantern
    const lanX = L.bayX + L.bayW * 0.5 + 0.24 * S;
    const lanZ = L.wallD * 0.5 + 0.28 * S;
    makeStrutBetween('front_lantern_arm', [lanX, L.wallBaseY + 1.92 * S, L.wallD * 0.5 - 0.02 * S], [lanX, L.wallBaseY + 1.92 * S, lanZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanCap = makeMesh('front_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.08 * S, 0.08 * S], [0, 0.12 * S]], 8), matIron);
    lanCap.position.set(lanX, L.wallBaseY + 1.84 * S, lanZ);
    const lanGlass = makeMesh('front_lantern_glass', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.5), matGlow, false);
    lanGlass.position.set(lanX, L.wallBaseY + 1.72 * S, lanZ);
    animGroup.add(lanCap, lanGlass);

    // Back Wall Supply Hopper & Twin Exhaust Pipes (-Z detail)
    const hopper = markNamedPart(makeMesh('back_supply_hopper', makeRoundedBox(1.16 * S, 0.92 * S, 0.54 * S, 0.04 * S, 2, 2.5, 0.88), matIron));
    hopper.position.set(L.wallW * 0.24, L.wallBaseY + 0.48 * S, -(L.wallD * 0.5 + 0.22 * S));
    const hopperLid = makeMesh('back_hopper_lid', makeRoundedBox(1.24 * S, 0.10 * S, 0.62 * S, 0.02 * S, 2, 2.5), matTimber);
    hopperLid.position.set(L.wallW * 0.24, L.wallBaseY + 0.96 * S, -(L.wallD * 0.5 + 0.22 * S));
    hopperLid.rotation.x = -0.18;
    animGroup.add(hopper, hopperLid);

    for (const [pi, px] of [[1, -L.wallW * 0.26], [2, -L.wallW * 0.16]]) {
        const pipeZ = -(L.wallD * 0.5 + 0.14 * S);
        makeStrutBetween(`back_exhaust_pipe_${pi}`, [px, L.wallBaseY + 0.20 * S, pipeZ], [px, L.wallBaseY + L.wallH - 0.12 * S, pipeZ], 0.065 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`back_pipe_clamp_${pi}`, [px, L.wallBaseY + 1.35 * S, -(L.wallD * 0.5 - 0.04 * S)], [px, L.wallBaseY + 1.35 * S, pipeZ], 0.03 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    }

    // Left Side (+X) Animated Rotary Drive Cogwheels (gear_pivot + gear_idler_pivot)
    const gearY = L.wallBaseY + 1.36 * S;
    const taperAtGear = 1 - (1 - L.wallTaper) * ((gearY - L.wallBaseY) / L.wallH);
    const leftWallX = L.wallW * 0.5 * taperAtGear;
    const gearHostX = leftWallX + 0.16 * S;

    const gearHousing = makeMesh('gear_axle_housing', makeRoundedBox(0.24 * S, 0.46 * S, 0.46 * S, 0.04 * S, 2, 2.5), matIron);
    gearHousing.position.set(leftWallX + 0.02 * S, gearY, 0.24 * S);
    animGroup.add(gearHousing);
    makeStrutBetween('gear_drive_axle', [leftWallX - 0.06 * S, gearY, 0.24 * S], [gearHostX + 0.08 * S, gearY, 0.24 * S], 0.095 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const gearPivot = mountPivotAtLocal('gear_pivot', animGroup, [gearHostX, gearY, 0.24 * S], {
        role: 'gear_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'x' }
    });
    markNamedPart(gearPivot);

    const cogPtsMain = makeCogPoints(10, L.rGearMain, L.rGearMain * 0.72, 0.48);
    const cogGeoMain = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPtsMain, 0.14 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.012 * S }));
    const cogMainMesh = makeMesh('drive_cog_main', cogGeoMain, matBrass);
    const cogHubMain = makeMesh('drive_cog_hub', makeRoundedBox(0.20 * S, 0.26 * S, 0.26 * S, 0.05 * S, 2, 2.5), matIron);
    gearPivot.add(cogMainMesh, cogHubMain);

    const idlerY = gearY - 0.62 * S;
    const idlerZ = -0.52 * S;
    makeStrutBetween('gear_idler_axle', [leftWallX - 0.06 * S, idlerY, idlerZ], [gearHostX + 0.06 * S, idlerY, idlerZ], 0.07 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const gearIdlerPivot = mountPivotAtLocal('gear_idler_pivot', animGroup, [gearHostX, idlerY, idlerZ], {
        role: 'gear_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: -26, spinAxis: 'x' }
    });
    markNamedPart(gearIdlerPivot);

    const cogPtsIdler = makeCogPoints(8, L.rGearIdler, L.rGearIdler * 0.68, 0.48);
    const cogGeoIdler = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPtsIdler, 0.12 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.01 * S }));
    const cogIdlerMesh = makeMesh('drive_cog_idler', cogGeoIdler, matIron);
    const cogHubIdler = makeMesh('drive_cog_idler_hub', makeRoundedBox(0.17 * S, 0.18 * S, 0.18 * S, 0.04 * S, 2, 2.5), matBrass);
    gearIdlerPivot.add(cogIdlerMesh, cogHubIdler);

    // Rooftop Exhaust Cupola & Spinning Ventilator Turbine (rotor_pivot)
    const cupolaX = L.wallW * 0.18;
    const cupolaBaseY = L.roofBaseY + L.pitchH - 0.04 * S;
    const cupola = markNamedPart(makeMesh('roof_vent_cupola', makeRoundedBox(0.92 * S, 0.42 * S, 0.92 * S, 0.06 * S, 2, 2.5, 0.90), matIron));
    cupola.position.set(cupolaX, cupolaBaseY + 0.18 * S, 0);
    animGroup.add(cupola);

    const rotorY = cupolaBaseY + 0.46 * S;
    makeStrutBetween('rotor_mast_shaft', [cupolaX, cupolaBaseY + 0.24 * S, 0], [cupolaX, rotorY + 0.08 * S, 0], 0.075 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [cupolaX, rotorY, 0], {
        role: 'rotor_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 28, spinAxis: 'y' }
    });
    markNamedPart(rotorPivot);

    const rotorHub = makeMesh('rotor_spinner_hub', makeLatheProfile([[0, -0.06 * S], [0.16 * S, -0.06 * S], [0.15 * S, 0.08 * S], [0.06 * S, 0.18 * S], [0, 0.20 * S]], 12), matBrass);
    rotorPivot.add(rotorHub);

    const vaneGeo = makeRoundedBox(L.rRotor, 0.14 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    for (let vi = 0; vi < 4; vi++) {
        const ang = (vi * Math.PI) * 0.5;
        const vane = makeMesh(`rotor_vane_${vi + 1}`, vaneGeo, matIron);
        vane.position.set(Math.cos(ang) * (L.rRotor * 0.55), 0.02 * S, Math.sin(ang) * (L.rRotor * 0.55));
        vane.rotation.set(0.32, -ang, 0);
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // Right Side (-X) Forge Hearth Alcove & Grounded Anvil
    const rightWallX = -(L.wallW * 0.5);
    const forgeAlcove = markNamedPart(makeMesh('side_forge_alcove', makeRecessedPanel(0.28 * S, 1.06 * S, 1.12 * S, 0.12 * S, 0.18 * S, 0.02 * S, { upAxis: '-x' }), matStone));
    forgeAlcove.position.set(rightWallX - 0.06 * S, L.wallBaseY + 0.56 * S, 0.25 * S);
    animGroup.add(forgeAlcove);

    const forgeGlow = makeMesh('forge_ember_bed', makeRoundedBox(0.06 * S, 0.68 * S, 0.78 * S, 0.015 * S, 1, 2.5), matGlow, false);
    forgeGlow.position.set(rightWallX - 0.07 * S, L.wallBaseY + 0.54 * S, 0.25 * S);
    animGroup.add(forgeGlow);

    for (let gi = -1; gi <= 1; gi++) {
        makeStrutBetween(
            `forge_grate_bar_${gi + 2}`,
            [rightWallX - 0.14 * S, L.wallBaseY + 0.12 * S, 0.25 * S + gi * 0.22 * S],
            [rightWallX - 0.14 * S, L.wallBaseY + 1.00 * S, 0.25 * S + gi * 0.22 * S],
            0.02 * S, matIron, { parent: animGroup, embed: 0.025 * S }
        );
    }

    const anvilX = Math.max(-(L.plinthW * 0.5 - 0.34 * S), rightWallX - 0.34 * S);
    const anvilZ = 0.25 * S;
    const stump = makeMesh('anvil_stump', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.19 * S, 0.42 * S], [0, 0.42 * S]], 10), matTimber);
    stump.position.set(anvilX, L.plinthH + L.padH - 0.02 * S, anvilZ);
    const anvilBody = markNamedPart(makeMesh('forge_anvil', makeRoundedBox(0.24 * S, 0.22 * S, 0.48 * S, 0.03 * S, 2, 2.5), matIron));
    anvilBody.position.set(anvilX, L.plinthH + L.padH + 0.48 * S, anvilZ);
    animGroup.add(stump, anvilBody);

    // Optional Asymmetric Forge Smokestack & Front-Right Jib Crane (hasGantryCrane)
    let chimney = null;
    if (L.hasGantryCrane) {
        const chimX = -L.wallW * 0.30;
        const chimZ = -L.wallD * 0.24;
        const chimH = L.wallH + L.pitchH + 0.65 * S;
        chimney = markNamedPart(makeMesh('forge_chimney', makeRoundedBox(0.76 * S, chimH, 0.76 * S, 0.06 * S, 2, 2.5, 0.84), matStone));
        chimney.position.set(chimX, L.wallBaseY + chimH * 0.5, chimZ);
        animGroup.add(chimney);

        for (const [bi, frac] of [[1, 0.68], [2, 0.90]]) {
            const bw = (0.76 * (1 - 0.16 * frac) + 0.08) * S;
            const band = makeMesh(`chimney_band_${bi}`, makeRoundedBox(bw, 0.12 * S, bw, 0.02 * S, 1, 2.5), matIron);
            band.position.set(chimX, L.wallBaseY + chimH * frac, chimZ);
            animGroup.add(band);
        }

        const chimTopY = L.wallBaseY + chimH;
        const chimEmber = makeMesh('chimney_ember_core', makeRoundedBox(0.46 * S, 0.08 * S, 0.46 * S, 0.02 * S, 1, 2.5), matGlow, false);
        chimEmber.position.set(chimX, chimTopY - 0.02 * S, chimZ);
        const chimCap = makeMesh('chimney_rain_cap', makeRoundedBox(0.84 * S, 0.12 * S, 0.84 * S, 0.03 * S, 2, 2.4), matIron);
        chimCap.position.set(chimX, chimTopY + 0.34 * S, chimZ);
        animGroup.add(chimEmber, chimCap);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `chim_cap_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [chimX + sx * 0.26 * S, chimTopY - 0.04 * S, chimZ + sz * 0.26 * S],
                    [chimX + sx * 0.30 * S, chimTopY + 0.32 * S, chimZ + sz * 0.30 * S],
                    0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S }
                );
            }
        }

        // Front-Right Jib Crane & Grounded Cargo Crate (clamped strictly inside plinth)
        const craneX = Math.max(-(L.plinthW * 0.5 - 0.36 * S), -(L.wallW * 0.5 + 0.20 * S));
        const craneZ = Math.min(L.plinthD * 0.5 - 0.46 * S, L.wallD * 0.5 - 0.10 * S);
        const craneH = 2.65 * S;
        const craneMast = markNamedPart(makeMesh('crane_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, craneH, 0.24 * S, 0.03 * S, 2, 2.5)), matTimber));
        craneMast.position.set(craneX, L.plinthH + L.padH + craneH * 0.5 - 0.04 * S, craneZ);
        const craneFoot = makeMesh('crane_foot_plate', makeRoundedBox(0.40 * S, 0.14 * S, 0.40 * S, 0.03 * S, 1, 2.5), matIron);
        craneFoot.position.set(craneX, L.plinthH + L.padH + 0.05 * S, craneZ);
        animGroup.add(craneMast, craneFoot);

        const boomTipZ = Math.min(L.plinthD * 0.5 - 0.40 * S, craneZ + 0.88 * S);
        const boomY = L.plinthH + L.padH + craneH - 0.24 * S;
        makeStrutBetween('crane_jib_boom', [craneX, boomY, craneZ - 0.12 * S], [craneX, boomY + 0.14 * S, boomTipZ], 0.08 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('crane_jib_brace', [craneX, boomY - 0.72 * S, craneZ], [craneX, boomY + 0.06 * S, boomTipZ - 0.18 * S], 0.05 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('crane_wall_tie', [craneX, boomY - 0.42 * S, craneZ], [rightWallX + 0.06 * S, boomY - 0.42 * S, craneZ], 0.045 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const crateH = 0.56 * S;
        const crateMesh = markNamedPart(makeMesh('crane_cargo_crate', makeRoundedBox(0.56 * S, crateH, 0.56 * S, 0.04 * S, 2, 2.5), matTimber));
        crateMesh.position.set(craneX, L.plinthH + L.padH + crateH * 0.5 - 0.015 * S, boomTipZ);
        const crateStrap = makeMesh('crane_crate_strap', makeRoundedBox(0.60 * S, 0.09 * S, 0.60 * S, 0.02 * S, 1, 2.5), matIron);
        crateStrap.position.set(craneX, L.plinthH + L.padH + crateH * 0.5 - 0.015 * S, boomTipZ);
        animGroup.add(crateMesh, crateStrap);

        makeStrutBetween('crane_hoist_chain', [craneX, boomY + 0.12 * S, boomTipZ], [craneX, L.plinthH + L.padH + crateH - 0.02 * S, boomTipZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        addSocket('vfx_exhaust', animGroup, [chimX, chimTopY + 0.14 * S, chimZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    }

    // Standard Building Bounded-Autonomy Sockets
    addSocket('front_entry', animGroup, [L.bayX, L.plinthH + L.padH, L.wallD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [-L.wallW * 0.14, L.roofBaseY + L.pitchH + 0.20 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.28, L.wallBaseY + 2.15 * S, L.wallD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    // Low-Poly Analytical Colliders (1-6 max)
    addAutoCollider([plinth, wallMesh, stoneBase], { name: 'col_workshop_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_workshop_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (chimney) {
        addAutoCollider(chimney, { name: 'col_workshop_chimney', type: 'box', parentNode: animGroup, layer: 'architecture' });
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