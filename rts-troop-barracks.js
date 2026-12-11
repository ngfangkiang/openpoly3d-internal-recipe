// Asset: rts_troop_barracks | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Tactical RTS Troop Barracks with Recessed Deployment Bay, Dual Roof Silhouettes & Skinned Rally Flag

export const meta = {
    id: 'rts_troop_barracks',
    name: 'RTS Troop Barracks',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'troop_production', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'barracks', 'military', 'base', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alliance_blue', options: ['alliance_blue', 'crimson_vanguard', 'olive_command'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'armored_gable', options: ['armored_gable', 'command_bunker'] },
        hasWatchtowerAndRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alliance Barracks',
            values: { colorway: 'alliance_blue', accentColor: '', footprintWidth: 4.8, roofStyle: 'armored_gable', hasWatchtowerAndRack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Outpost',
            values: { colorway: 'olive_command', accentColor: '', footprintWidth: 4.2, roofStyle: 'armored_gable', hasWatchtowerAndRack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Vanguard Citadel',
            values: { colorway: 'crimson_vanguard', accentColor: '', footprintWidth: 5.4, roofStyle: 'armored_gable', hasWatchtowerAndRack: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Bunker',
            values: { colorway: 'alliance_blue', accentColor: '#00E5FF', footprintWidth: 4.8, roofStyle: 'command_bunker', hasWatchtowerAndRack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heavy Bunker Hall',
            values: { colorway: 'olive_command', accentColor: '#FF9E2C', footprintWidth: 5.1, roofStyle: 'command_bunker', hasWatchtowerAndRack: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_supply_depot', 'rts_defense_turret', 'rts_trooper_infantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis, makeBonePivot,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alliance_blue', 'crimson_vanguard', 'olive_command'], 'alliance_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const roofStyle = pick(options.roofStyle, ['armored_gable', 'command_bunker'], 'armored_gable');
    const hasWatchtowerAndRack = options.hasWatchtowerAndRack !== undefined ? Boolean(options.hasWatchtowerAndRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasWatchtowerAndRack, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alliance_blue: { armor: '#C9D2DC', faction: '#2F6FD6', roof: '#465466', concrete: '#7D8590', glow: '#00E5FF', sandbag: '#C4A676' },
        crimson_vanguard: { armor: '#BEB8B2', faction: '#C93B4B', roof: '#4A4346', concrete: '#73777E', glow: '#FF9E2C', sandbag: '#B59B72' },
        olive_command: { armor: '#9CA68D', faction: '#3B7A4A', roof: '#4E5847', concrete: '#7A7E76', glow: '#FFBE42', sandbag: '#C7AE7E' }
    };
    const pal = PALETTES[colorway] || PALETTES.alliance_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH: 0.24 * S,
        plinthD: 5.0 * S,
        wallW: footprintWidth * S,
        wallH: 2.52 * S,
        wallD: 3.55 * S,
        wallTaper: 0.92,
        roofW: (footprintWidth + 0.72) * S,
        roofD: 4.25 * S,
        pitchH: 1.48 * S,
        roofThick: 0.18 * S,
        roofSag: 0.06 * S,
        bunkerDeckH: 0.34 * S,
        towerW: 1.06 * S,
        towerH: 4.15 * S,
        towerD: 1.06 * S
    });

    const matConcrete = makeMat('mat_rts_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_rts_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.54, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFaction = makeMat('mat_rts_faction', 'cloth_accent', {
        color: pal.faction, roughness: 0.62, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matRoof = makeMat('mat_rts_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.48, metalness: 0.22, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_rts_steel', 'metal_hardware', {
        color: '#3C4450', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_rts_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matSandbag = makeMat('mat_rts_sandbag', 'wood_natural', {
        color: pal.sandbag, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_rts_glass', 'glass_clear', {
        color: '#5AA9C9', roughness: 0.10, metalness: 0.18
    });
    const matGlow = makeMat('mat_rts_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alliance_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rts_armor) matByName.mat_rts_armor.color.set(p.armor);
        if (matByName.mat_rts_faction) matByName.mat_rts_faction.color.set(p.faction);
        if (matByName.mat_rts_roof) matByName.mat_rts_roof.color.set(p.roof);
        if (matByName.mat_rts_concrete) matByName.mat_rts_concrete.color.set(p.concrete);
        if (matByName.mat_rts_sandbag) matByName.mat_rts_sandbag.color.set(p.sandbag);
        if (matByName.mat_rts_glow) {
            matByName.mat_rts_glow.color.set(g);
            setDayEmissive(matByName.mat_rts_glow, g, 0.24);
            setNightEmissive(matByName.mat_rts_glow, g, 1.50);
        }
    });

    // 1. Reinforced Concrete Plinth & Muster Apron
    const plinth = markNamedPart(makeMesh('barracks_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apron = makeMesh('barracks_muster_apron', makeRoundedBox(2.35 * S, 0.08 * S, 0.86 * S, 0.025 * S, 2, 2.5), matSteel);
    apron.position.set(-0.18 * S, L.plinthH + 0.02 * S, L.wallD * 0.5 + 0.34 * S);
    animGroup.add(apron);

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.42 * S, 0.16 * S, 0.03 * S, 1, 2.5));
    const bollardCapGeo = makeRoundedBox(0.18 * S, 0.08 * S, 0.18 * S, 0.02 * S, 1, 2.5);
    for (const [bi, bx, bz] of [
        [1, -1.48 * S, L.plinthD * 0.5 - 0.22 * S],
        [2, 1.12 * S, L.plinthD * 0.5 - 0.22 * S],
        [3, -(L.plinthW * 0.5 - 0.24 * S), -L.plinthD * 0.5 + 0.26 * S],
        [4, L.plinthW * 0.5 - 0.24 * S, L.plinthD * 0.5 - 0.26 * S]
    ]) {
        const b = makeMesh(`plinth_bollard_${bi}`, bollardGeo, matSteel);
        b.position.set(bx, L.plinthH + 0.19 * S, bz);
        const bc = makeMesh(`plinth_bollard_cap_${bi}`, bollardCapGeo, matBrass);
        bc.position.set(bx, L.plinthH + 0.40 * S, bz);
        animGroup.add(b, bc);
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // 2. Main Tapered Armored Hall, Concrete Dado & Corner Buttresses
    const wallBaseY = L.plinthH - 0.02 * S;
    const hallMesh = markNamedPart(makeMesh('barracks_main_hall', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matArmor));
    hallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(hallMesh);

    const dadoMesh = makeMesh('barracks_concrete_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.62 * S, L.wallD + 0.12 * S, 0.05 * S, 2, 2.5, 0.96), matConcrete);
    dadoMesh.position.set(0, wallBaseY + 0.31 * S, 0);
    animGroup.add(dadoMesh);

    const factionBand = makeMesh('barracks_faction_band', makeRoundedBox(L.wallW * 0.96 + 0.08 * S, 0.26 * S, L.wallD * 0.96 + 0.08 * S, 0.03 * S, 2, 2.5), matFaction);
    factionBand.position.set(0, wallBaseY + L.wallH - 0.34 * S, 0);
    animGroup.add(factionBand);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.wallH + 0.06 * S, 0.32 * S, 0.04 * S, 2, 2.5, 0.86));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bt = makeMesh(`armor_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matSteel);
            bt.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(bt);
        }
    }
    buttressGeo.dispose();

    // 3. Front Recessed Deployment Vestibule, Blast Door & Armored Canopy (+Z)
    const entryX = -0.18 * S;
    const entryVestibule = markNamedPart(makeMesh('barracks_entry_vestibule', makeRecessedPanel(1.68 * S, 1.86 * S, 0.36 * S, 0.14 * S, 0.24 * S, 0.025 * S), matSteel));
    entryVestibule.position.set(entryX, wallBaseY + 0.93 * S, L.wallD * 0.5 + 0.08 * S);
    animGroup.add(entryVestibule);

    const blastDoor = markNamedPart(makeMesh('barracks_blast_door', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 1.56 * S, 0.10 * S, 0.025 * S, 2, 2.5)), matRoof));
    blastDoor.position.set(entryX, wallBaseY + 0.88 * S, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(blastDoor);

    const doorRibGeo = makeRoundedBox(1.24 * S, 0.09 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const [ri, ry] of [[1, 0.46 * S], [2, 0.92 * S], [3, 1.38 * S]]) {
        const rib = makeMesh(`blast_door_rib_${ri}`, doorRibGeo, matSteel);
        rib.position.set(entryX, wallBaseY + ry, L.wallD * 0.5 + 0.11 * S);
        animGroup.add(rib);
    }
    doorRibGeo.dispose();

    const statusBar = makeMesh('barracks_door_status_bar', makeRoundedBox(1.12 * S, 0.10 * S, 0.07 * S, 0.02 * S, 1, 2.5), matGlow, false);
    statusBar.position.set(entryX, wallBaseY + 1.80 * S, L.wallD * 0.5 + 0.25 * S);
    animGroup.add(statusBar);

    const canopyMesh = markNamedPart(makeMesh('barracks_entry_canopy', bakeConvexEdgeHighlight(makeRoundedBox(2.14 * S, 0.22 * S, 0.88 * S, 0.04 * S, 2, 2.4)), matRoof));
    canopyMesh.position.set(entryX, wallBaseY + 2.04 * S, L.wallD * 0.5 + 0.36 * S);
    animGroup.add(canopyMesh);

    const canopyStripe = makeMesh('barracks_canopy_stripe', makeRoundedBox(2.04 * S, 0.08 * S, 0.10 * S, 0.02 * S, 1, 2.5), matFaction);
    canopyStripe.position.set(entryX, wallBaseY + 2.04 * S, L.wallD * 0.5 + 0.78 * S);
    animGroup.add(canopyStripe);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `canopy_brace_${sgn > 0 ? 'l' : 'r'}`,
            [entryX + sgn * 0.88 * S, wallBaseY + 1.46 * S, L.wallD * 0.5 + 0.02 * S],
            [entryX + sgn * 0.88 * S, wallBaseY + 1.94 * S, L.wallD * 0.5 + 0.68 * S],
            0.048 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const insigniaMat = makeCanvasDecal('mat_barracks_insignia', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252C36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = pal.faction;
        ctx2d.fillRect(28, 28, w - 56, h * 0.34);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BARRACKS 01', w * 0.5, h * 0.22, w - 80);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 18;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        for (let c = 0; c < 2; c++) {
            const cy = h * (0.58 + c * 0.16);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.28, cy + 32);
            ctx2d.lineTo(w * 0.5, cy - 26);
            ctx2d.lineTo(w * 0.72, cy + 32);
            ctx2d.stroke();
        }
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.22, transparent: false });

    const plaqueBoard = makeMesh('barracks_insignia_plaque', makeRoundedBox(1.22 * S, 0.54 * S, 0.08 * S, 0.02 * S, 1, 2.5), matSteel);
    plaqueBoard.position.set(entryX, wallBaseY + 2.38 * S, L.wallD * 0.5 + 0.14 * S);
    animGroup.add(plaqueBoard);
    mountSurfaceDecal('barracks_unit_sign_decal', plaqueBoard, insigniaMat, [1.10 * S, 0.44 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 4. Tactical Slit Viewports (Front, Left, Right) & Rear HVAC / Maintenance Hatch (-Z Back-3/4 Polish)
    const slitFrameGeo = makeRecessedPanel(0.92 * S, 0.52 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S);
    const slitGlowGeo = makeRoundedBox(0.70 * S, 0.30 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const slitHoodGeo = makeRoundedBox(1.00 * S, 0.10 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.54 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, 1.38 * S, L.wallD * 0.5 * taperAtWin + 0.04 * S, 0, -slopeZ],
        [2, L.wallW * 0.5 * taperAtWin + 0.04 * S, 0.42 * S, Math.PI * 0.5, -slopeX],
        [3, -(L.wallW * 0.5 * taperAtWin + 0.04 * S), -0.25 * S, -Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.04 * S), 0.78 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`tactical_slit_frame_${wi}`, slitFrameGeo, matSteel);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tactical_slit_glow_${wi}`, slitGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wh = makeMesh(`tactical_slit_hood_${wi}`, slitHoodGeo, matRoof);
        wh.position.set(wx + Math.sin(ry) * 0.05 * S, winY + 0.28 * S, wz + Math.cos(ry) * 0.05 * S);
        wh.rotation.y = ry;
        animGroup.add(wf, wg, wh);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();
    slitHoodGeo.dispose();

    // Rear (-Z) HVAC units & recessed armored service hatch
    const rearHatch = makeMesh('barracks_rear_hatch', makeRecessedPanel(0.96 * S, 1.42 * S, 0.22 * S, 0.09 * S, 0.12 * S, 0.02 * S), matSteel);
    rearHatch.position.set(-0.85 * S, wallBaseY + 0.78 * S, -(L.wallD * 0.5 + 0.04 * S));
    rearHatch.rotation.y = Math.PI;
    animGroup.add(rearHatch);

    const hvacBodyGeo = makeRoundedBox(0.92 * S, 0.88 * S, 0.44 * S, 0.04 * S, 2, 2.5);
    const hvacGrilleGeo = makeRecessedPanel(0.72 * S, 0.56 * S, 0.10 * S, 0.06 * S, 0.06 * S, 0.012 * S);
    for (const [hi, hx] of [[1, 0.45 * S], [2, -1.85 * S]]) {
        if (Math.abs(hx) > L.wallW * 0.44) continue;
        const hb = makeMesh(`barracks_hvac_unit_${hi}`, hvacBodyGeo, matRoof);
        hb.position.set(hx, wallBaseY + 0.56 * S, -(L.wallD * 0.5 + 0.18 * S));
        const hg = makeMesh(`barracks_hvac_grille_${hi}`, hvacGrilleGeo, matSteel);
        hg.position.set(hx, wallBaseY + 0.58 * S, -(L.wallD * 0.5 + 0.40 * S));
        hg.rotation.y = Math.PI;
        animGroup.add(hb, hg);
    }
    hvacBodyGeo.dispose();
    hvacGrilleGeo.dispose();

    // 5. Roof Silhouette (Dual-Structure Knob: armored_gable vs command_bunker)
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    let roofTopY = roofBaseY + L.pitchH + 0.18 * S;

    if (roofStyle === 'armored_gable') {
        const roofMesh = markNamedPart(makeMesh('barracks_armored_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);

        const ridgeSpine = makeMesh('barracks_ridge_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.26 * S, 0.34 * S, 0.04 * S, 2, 2.5)), matSteel);
        ridgeSpine.position.set(0, roofBaseY + L.pitchH + 0.08 * S, 0);
        animGroup.add(ridgeSpine);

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
            const g = makeMesh(`barracks_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matArmor);
            g.position.set(sgn * (L.wallW * 0.44), roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        const ventGeo = makeRoundedBox(0.56 * S, 0.34 * S, 0.48 * S, 0.04 * S, 2, 2.5);
        for (const sgn of [-1, 1]) {
            const v = makeMesh(`roof_exhaust_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matSteel);
            v.position.set(sgn * (L.wallW * 0.24), roofBaseY + L.pitchH * 0.68, -0.68 * S);
            animGroup.add(v);
        }
        ventGeo.dispose();

        const beaconBase = makeMesh('roof_beacon_collar', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.20 * S, 0.12 * S], [0.16 * S, 0.16 * S], [0, 0.16 * S]], 12), matBrass);
        beaconBase.position.set(-0.22 * S, roofBaseY + L.pitchH + 0.18 * S, 0);
        const beaconLens = makeMesh('roof_beacon_lens', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.14 * S, 0.12 * S], [0.09 * S, 0.22 * S], [0, 0.24 * S]], 12), matGlow, false);
        beaconLens.position.set(-0.22 * S, roofBaseY + L.pitchH + 0.32 * S, 0);
        animGroup.add(beaconBase, beaconLens);

        roofTopY = roofBaseY + L.pitchH + 0.22 * S;
    } else {
        const bunkerDeck = markNamedPart(makeMesh('barracks_bunker_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW - 0.18 * S, L.bunkerDeckH, L.roofD - 0.22 * S, 0.06 * S, 2, 2.45)), matRoof));
        bunkerDeck.position.set(0, roofBaseY + L.bunkerDeckH * 0.5, 0);
        animGroup.add(bunkerDeck);

        const deckTopY = roofBaseY + L.bunkerDeckH;
        const pW = L.roofW - 0.34 * S;
        const pD = L.roofD - 0.38 * S;
        const pH = 0.38 * S;
        const pT = 0.20 * S;
        for (const [pi, pw, pd, px, pz] of [
            [1, pW, pT, 0, pD * 0.5 - pT * 0.5],
            [2, pW, pT, 0, -(pD * 0.5 - pT * 0.5)],
            [3, pT, pD - pT * 2 - 0.04 * S, pW * 0.5 - pT * 0.5, 0],
            [4, pT, pD - pT * 2 - 0.04 * S, -(pW * 0.5 - pT * 0.5), 0]
        ]) {
            const parapet = makeMesh(`bunker_parapet_${pi}`, makeRoundedBox(pw, pH, pd, 0.03 * S, 2, 2.5), matConcrete);
            parapet.position.set(px, deckTopY + pH * 0.5 - 0.02 * S, pz);
            animGroup.add(parapet);
        }

        const roofHatch = makeMesh('bunker_roof_hatch', makeRecessedPanel(1.10 * S, 0.22 * S, 1.10 * S, 0.10 * S, 0.10 * S, 0.02 * S, { upAxis: '+y' }), matSteel);
        roofHatch.position.set(-0.92 * S, deckTopY + 0.09 * S, -0.32 * S);
        animGroup.add(roofHatch);

        const padDecalMat = makeCanvasDecal('mat_bunker_helipad', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#38414C';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 22;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 210px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('B', w * 0.5, h * 0.52, w * 0.6);
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.52, metalness: 0.08 });
        mountSurfaceDecal('bunker_roof_emblem', bunkerDeck, padDecalMat, [1.45 * S, 1.45 * S], { face: '+y', shape: 'circle', offsetUV: [0.55 * S, -0.08 * S], surfaceOffset: 0.008 * S, parent: animGroup });

        const roofBagGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.45, scaleY: 0.65, scaleZ: 0.85 });
        for (const [bi, bx, bz, ry] of [
            [1, -1.25 * S, 1.18 * S, 0.12],
            [2, -0.78 * S, 1.24 * S, -0.08],
            [3, -1.02 * S, 1.22 * S, 0.04]
        ]) {
            const bag = makeMesh(`bunker_roof_sandbag_${bi}`, roofBagGeo, matSandbag);
            bag.position.set(bx, deckTopY + (bi === 3 ? 0.28 * S : 0.12 * S), bz);
            bag.rotation.y = ry;
            animGroup.add(bag);
        }
        roofBagGeo.dispose();

        const beaconBase = makeMesh('bunker_beacon_collar', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.20 * S, 0.14 * S], [0.16 * S, 0.18 * S], [0, 0.18 * S]], 12), matBrass);
        beaconBase.position.set(1.15 * S, deckTopY - 0.02 * S, 0.92 * S);
        const beaconLens = makeMesh('bunker_beacon_lens', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.14 * S, 0.12 * S], [0.09 * S, 0.22 * S], [0, 0.24 * S]], 12), matGlow, false);
        beaconLens.position.set(1.15 * S, deckTopY + 0.14 * S, 0.92 * S);
        animGroup.add(beaconBase, beaconLens);

        roofTopY = deckTopY + 0.04 * S;
    }

    // 6. Hero Asymmetric Watchtower, Comms Radar & Side Equipment / Skinned Rally Flag
    const watchtowerMeshes = [];
    if (hasWatchtowerAndRack) {
        const towX = Math.min(L.wallW * 0.42, L.plinthW * 0.5 - L.towerW * 0.5 - 0.12 * S);
        const towZ = Math.max(-L.wallD * 0.34, -(L.plinthD * 0.5 - L.towerD * 0.5 - 0.14 * S));

        const towShaft = markNamedPart(makeMesh('barracks_watchtower_shaft', makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.06 * S, 2, 2.5, 0.88), matConcrete));
        towShaft.position.set(towX, wallBaseY + L.towerH * 0.5, towZ);
        animGroup.add(towShaft);
        watchtowerMeshes.push(towShaft);

        const cabY = wallBaseY + L.towerH + 0.34 * S;
        const towCab = markNamedPart(makeMesh('barracks_watchtower_cab', bakeConvexEdgeHighlight(makeRoundedBox(1.32 * S, 0.78 * S, 1.32 * S, 0.06 * S, 2, 2.45)), matArmor));
        towCab.position.set(towX, cabY, towZ);
        const towVisor = makeMesh('barracks_watchtower_glass', makeRoundedBox(1.36 * S, 0.28 * S, 1.36 * S, 0.03 * S, 2, 2.5), matGlass);
        towVisor.position.set(towX, cabY + 0.04 * S, towZ);
        const towCap = makeMesh('barracks_watchtower_cap', makeRoundedBox(1.48 * S, 0.20 * S, 1.48 * S, 0.05 * S, 2, 2.45), matRoof);
        towCap.position.set(towX, cabY + 0.44 * S, towZ);
        const towStripe = makeMesh('barracks_watchtower_stripe', makeRoundedBox(1.38 * S, 0.12 * S, 1.38 * S, 0.02 * S, 2, 2.5), matFaction);
        towStripe.position.set(towX, cabY - 0.24 * S, towZ);
        animGroup.add(towCab, towVisor, towCap, towStripe);
        watchtowerMeshes.push(towCab, towCap);

        // Radar dish + feed horn + twin comms whip antennas
        const dishY = cabY + 0.94 * S;
        makeStrutBetween('radar_mast_post', [towX, cabY + 0.50 * S, towZ], [towX, dishY, towZ], 0.06 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        const dishGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.38 * S, 0.12 * S], [0.46 * S, 0.22 * S],
            [0.42 * S, 0.24 * S], [0.12 * S, 0.06 * S], [0, 0.06 * S]
        ], 16);
        const radarDish = markNamedPart(makeMesh('barracks_radar_dish', dishGeo, matArmor));
        radarDish.position.set(towX, dishY, towZ);
        radarDish.rotation.set(0.95, 0.35, 0);
        const feedHorn = makeMesh('radar_feed_horn', makeRoundedBox(0.08 * S, 0.08 * S, 0.28 * S, 0.02 * S, 1, 2.5), matBrass);
        feedHorn.position.set(towX + 0.08 * S, dishY + 0.14 * S, towZ + 0.18 * S);
        feedHorn.rotation.set(-0.62, 0.35, 0);
        animGroup.add(radarDish, feedHorn);

        const whipGeo = makeTaperedTube([[0, 0, 0], [0, 0.65 * S, 0], [0, 1.25 * S, 0]], [0.028 * S, 0.018 * S, 0.010 * S], 6, 8);
        const whip = makeMesh('barracks_comms_antenna', whipGeo, matSteel);
        whip.position.set(towX - 0.42 * S, cabY + 0.50 * S, towZ - 0.42 * S);
        animGroup.add(whip);

        // Front-Right Plinth Tactical Sandbags & Supply Crate (strictly clamped inside plinth bounds)
        const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.48, scaleY: 0.68, scaleZ: 0.88 });
        const bagZ = L.plinthD * 0.5 - 0.42 * S;
        const bagBaseX = Math.min(L.wallW * 0.34, L.plinthW * 0.5 - 0.72 * S);
        for (const [si, dx, dz, dy, ry] of [
            [1, -0.26 * S, 0, 0.14 * S, 0.14],
            [2, 0.26 * S, -0.08 * S, 0.14 * S, -0.22],
            [3, 0.02 * S, -0.04 * S, 0.34 * S, -0.05]
        ]) {
            const sb = makeMesh(`plinth_sandbag_${si}`, bagGeo, matSandbag);
            sb.position.set(bagBaseX + dx, L.plinthH + dy, bagZ + dz);
            sb.rotation.y = ry;
            animGroup.add(sb);
        }
        bagGeo.dispose();

        const crateX = -(L.plinthW * 0.5 - 0.54 * S);
        const crateZ = L.wallD * 0.5 + 0.22 * S;
        const supplyCrate = markNamedPart(makeMesh('barracks_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.54 * S, 0.52 * S, 0.04 * S, 2, 2.5)), matSandbag));
        supplyCrate.position.set(crateX, L.plinthH + 0.25 * S, crateZ);
        supplyCrate.rotation.y = 0.18;
        const crateStrap = makeMesh('barracks_crate_strap', makeRoundedBox(0.72 * S, 0.12 * S, 0.56 * S, 0.02 * S, 1, 2.5), matSteel);
        crateStrap.position.set(crateX, L.plinthH + 0.26 * S, crateZ);
        crateStrap.rotation.y = 0.18;
        animGroup.add(supplyCrate, crateStrap);

        // Skinned Faction Rally Flag on Steel Flagpole (clamped inside plinth)
        const poleX = -(L.plinthW * 0.5 - 0.34 * S);
        const poleZ = L.plinthD * 0.5 - 0.38 * S;
        const poleH = 3.25 * S;
        makeStrutBetween('barracks_flagpole', [poleX, L.plinthH - 0.04 * S, poleZ], [poleX, L.plinthH + poleH, poleZ], [0.055 * S, 0.036 * S], matSteel, { parent: animGroup, embed: 0.02 * S });
        const poleFinial = makeMesh('barracks_flagpole_finial', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matBrass);
        poleFinial.position.set(poleX, L.plinthH + poleH + 0.06 * S, poleZ);
        animGroup.add(poleFinial);

        const flagPivot = makeBonePivot('flag_pivot', animGroup, [poleX + 0.04 * S, L.plinthH + poleH - 0.38 * S, poleZ], {
            role: 'cloth_flag', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-15, 15] }
        });
        const flagW = 0.92 * S;
        const flagH = 0.56 * S;
        const flagGeo = makeSubdividedSheet(flagW, flagH, 0.022 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.94, pleatAmp: 0.03 * S, pleatCount: 2, centered: true
        });
        flagGeo.translate(flagW * 0.5, 0, 0);
        const flagRig = bindAutoSkinByAxis('barracks_rally_flag', flagGeo, matFaction, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: true
        });
        if (flagRig && flagRig.mesh) {
            flagRig.mesh.receiveShadow = false;
            markNamedPart(flagRig.mesh);
        }
    }

    // 7. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [entryX, L.plinthH, L.wallD * 0.5 + 0.44 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, roofTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [-(L.wallW * 0.5 + 0.06 * S), wallBaseY + 1.48 * S, 0.25 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([plinth, hallMesh, dadoMesh], { name: 'col_barracks_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (watchtowerMeshes.length > 0) {
        addAutoCollider(watchtowerMeshes, { name: 'col_barracks_watchtower', type: 'box', parentNode: animGroup, layer: 'architecture' });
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