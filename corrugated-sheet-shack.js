// Asset: corrugated_sheet_shack | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi corrugated sheet metal shack with overlapping ribbed panels,
// slanted/gabled salvage roof, weighted tires, recessed barred windows, stovepipe, and awning.

export const meta = {
    id: 'corrugated_sheet_shack',
    name: 'Corrugated Sheet Shack',
    pack: 'post_apocalyptic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'shack', 'corrugated', 'scrap', 'post_apocalyptic', 'shelter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_galvanized', options: ['rust_galvanized', 'desert_oxide', 'teal_salvage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.0, min: 3.4, max: 4.8, step: 0.2 },
        roofStyle: { type: 'select', group: 'structure', default: 'slanted_shed', options: ['slanted_shed', 'gabled_patch'] },
        hasStovepipeAndAwning: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Galvanized Scrap Shack',
            values: { colorway: 'rust_galvanized', accentColor: '', footprintWidth: 4.0, roofStyle: 'slanted_shed', hasStovepipeAndAwning: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tin Shed',
            values: { colorway: 'rust_galvanized', accentColor: '', footprintWidth: 3.4, roofStyle: 'slanted_shed', hasStovepipeAndAwning: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Fortified Salvage Outpost',
            values: { colorway: 'desert_oxide', accentColor: '', footprintWidth: 4.8, roofStyle: 'gabled_patch', hasStovepipeAndAwning: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Hideout',
            values: { colorway: 'teal_salvage', accentColor: '#FF9E2C', footprintWidth: 4.2, roofStyle: 'slanted_shed', hasStovepipeAndAwning: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gabled Bare Shelter',
            values: { colorway: 'desert_oxide', accentColor: '#FF9E2C', footprintWidth: 4.4, roofStyle: 'gabled_patch', hasStovepipeAndAwning: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['scrap_watchtower', 'rusted_fuel_drum_cluster', 'salvage_workbench', 'barricade_sheet_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_galvanized', 'desert_oxide', 'teal_salvage'], 'rust_galvanized');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.4, 4.8, 4.0);
    const roofStyle = pick(options.roofStyle, ['slanted_shed', 'gabled_patch'], 'slanted_shed');
    const hasStovepipeAndAwning = options.hasStovepipeAndAwning !== undefined ? Boolean(options.hasStovepipeAndAwning) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasStovepipeAndAwning, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_galvanized: {
            sheetMain: '#9BA6B2', sheetPatch: '#A8583B', sheetAlt: '#6D7A86',
            timber: '#7D5533', plinth: '#7B746A', iron: '#3A4048',
            cloth: '#C69E63', glow: '#FF9E2C', drum: '#3D6E7A'
        },
        desert_oxide: {
            sheetMain: '#B98C63', sheetPatch: '#8F4632', sheetAlt: '#8B7B6B',
            timber: '#6E4A2C', plinth: '#968268', iron: '#3F3B3A',
            cloth: '#D4B47C', glow: '#FFB03B', drum: '#6B7A4A'
        },
        teal_salvage: {
            sheetMain: '#638C8E', sheetPatch: '#B56242', sheetAlt: '#85969E',
            timber: '#6B482B', plinth: '#6B7073', iron: '#343B44',
            cloth: '#B87856', glow: '#00E5FF', drum: '#A3483A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_galvanized;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.24 * S,
        plinthD: 4.65 * S,
        padW: (footprintWidth + 0.32) * S,
        padH: 0.14 * S,
        padD: 3.42 * S,
        wallW: footprintWidth * S,
        wallH: 2.38 * S,
        wallD: 3.08 * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        roofW: (footprintWidth + 0.88) * S,
        roofD: 3.92 * S,
        shedDrop: 0.56 * S,
        pitchH: 1.38 * S,
        roofThick: 0.14 * S,
        roofSag: 0.06 * S,
        rTire: 0.28 * S,
        rTireTube: 0.10 * S,
        rDrum: 0.21 * S,
        rPipe: 0.095 * S,
        rBulb: 0.065 * S
    });

    const matPlinth = makeMat('mat_shack_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_shack_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
    });
    const matSheetMain = makeMat('mat_shack_sheet_main', 'primary_surface', {
        color: pal.sheetMain, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSheetPatch = makeMat('mat_shack_sheet_patch', 'secondary_trim', {
        color: pal.sheetPatch, roughness: 0.52, metalness: 0.38, hdrMetalness: 0.64,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSheetAlt = makeMat('mat_shack_sheet_alt', 'secondary_trim', {
        color: pal.sheetAlt, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.76,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matIron = makeMat('mat_shack_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCloth = makeMat('mat_shack_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_shack_rubber', 'secondary_trim', {
        color: '#2A2D32', roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matDrum = makeMat('mat_shack_drum', 'secondary_trim', {
        color: pal.drum, roughness: 0.42, metalness: 0.42, hdrMetalness: 0.72, weathering: 'subtle'
    });
    const matGlow = makeMat('mat_shack_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_galvanized;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shack_plinth) matByName.mat_shack_plinth.color.set(p.plinth);
        if (matByName.mat_shack_timber) matByName.mat_shack_timber.color.set(p.timber);
        if (matByName.mat_shack_sheet_main) matByName.mat_shack_sheet_main.color.set(p.sheetMain);
        if (matByName.mat_shack_sheet_patch) matByName.mat_shack_sheet_patch.color.set(p.sheetPatch);
        if (matByName.mat_shack_sheet_alt) matByName.mat_shack_sheet_alt.color.set(p.sheetAlt);
        if (matByName.mat_shack_cloth) matByName.mat_shack_cloth.color.set(p.cloth);
        if (matByName.mat_shack_drum) matByName.mat_shack_drum.color.set(p.drum);
        if (matByName.mat_shack_glow) {
            matByName.mat_shack_glow.color.set(g);
            setDayEmissive(matByName.mat_shack_glow, g, 0.20);
            setNightEmissive(matByName.mat_shack_glow, g, 1.50);
        }
    });

    const makeCorrugatedGeo = (w, h, waves, amp, thick) => {
        const pts = [];
        const steps = waves * 2;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const x = -w * 0.5 + u * w;
            const y = Math.sin(u * waves * Math.PI * 2) * amp + thick * 0.5;
            pts.push([x, y]);
        }
        for (let i = steps; i >= 0; i--) {
            const u = i / steps;
            const x = -w * 0.5 + u * w;
            const y = Math.sin(u * waves * Math.PI * 2) * amp - thick * 0.5;
            pts.push([x, y]);
        }
        const geo = makeBeveledExtrude(pts, h, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
        geo.rotateX(-Math.PI * 0.5);
        return geo;
    };

    const plinth = markNamedPart(makeMesh('shack_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pad = markNamedPart(makeMesh('shack_foundation_pad', makeRoundedBox(L.padW, L.padH, L.padD, 0.04 * S, 2, 2.5), matPlinth));
    pad.position.set(0, L.plinthH + L.padH * 0.5 - 0.02 * S, 0);
    animGroup.add(pad);

    const wallBaseY = L.plinthH + L.padH - 0.04 * S;
    const wallTopY = wallBaseY + L.wallH;
    const taperDrop = 1 - L.wallTaper;

    const wallMesh = markNamedPart(makeMesh('shack_core_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.05 * S, 2, 2.45, L.wallTaper), matSheetMain));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.wallH + 0.05 * S, 0.18 * S, 0.025 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`shack_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.485), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.485));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const slopeZ = Math.atan2(L.wallD * 0.5 * taperDrop, L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * taperDrop, L.wallH);
    const midTaper = 1 - taperDrop * 0.5;
    const wallPanelW = L.wallW * 0.42;
    const wallPanelH = L.wallH * 0.88;
    const sidePanelW = L.wallD * 0.42;

    const frontSheetGeo = makeCorrugatedGeo(wallPanelW, wallPanelH, 5, 0.026 * S, 0.028 * S);
    const sideSheetGeo = makeCorrugatedGeo(sidePanelW, wallPanelH, 4, 0.026 * S, 0.028 * S);

    const wallPanelDefs = [
        { name: 'corrugated_front_r', geo: frontSheetGeo, mat: matSheetMain, pos: [-L.wallW * 0.24, wallBaseY + L.wallH * 0.49, L.wallD * 0.5 * midTaper + 0.024 * S], ry: 0, tilt: -slopeZ, roll: (rand() - 0.5) * 0.03 },
        { name: 'corrugated_front_l', geo: frontSheetGeo, mat: matSheetPatch, pos: [L.wallW * 0.24, wallBaseY + L.wallH * 0.51, L.wallD * 0.5 * midTaper + 0.044 * S], ry: 0, tilt: -slopeZ, roll: (rand() - 0.5) * 0.03 },
        { name: 'corrugated_back_l', geo: frontSheetGeo, mat: matSheetAlt, pos: [L.wallW * 0.24, wallBaseY + L.wallH * 0.50, -(L.wallD * 0.5 * midTaper + 0.024 * S)], ry: Math.PI, tilt: -slopeZ, roll: (rand() - 0.5) * 0.035 },
        { name: 'corrugated_back_r', geo: frontSheetGeo, mat: matSheetPatch, pos: [-L.wallW * 0.24, wallBaseY + L.wallH * 0.49, -(L.wallD * 0.5 * midTaper + 0.044 * S)], ry: Math.PI, tilt: -slopeZ, roll: (rand() - 0.5) * 0.035 },
        { name: 'corrugated_left_f', geo: sideSheetGeo, mat: matSheetPatch, pos: [L.wallW * 0.5 * midTaper + 0.024 * S, wallBaseY + L.wallH * 0.50, L.wallD * 0.23], ry: Math.PI * 0.5, tilt: -slopeX, roll: (rand() - 0.5) * 0.03 },
        { name: 'corrugated_left_b', geo: sideSheetGeo, mat: matSheetMain, pos: [L.wallW * 0.5 * midTaper + 0.044 * S, wallBaseY + L.wallH * 0.49, -L.wallD * 0.23], ry: Math.PI * 0.5, tilt: -slopeX, roll: (rand() - 0.5) * 0.03 },
        { name: 'corrugated_right_f', geo: sideSheetGeo, mat: matSheetAlt, pos: [-(L.wallW * 0.5 * midTaper + 0.024 * S), wallBaseY + L.wallH * 0.49, L.wallD * 0.23], ry: -Math.PI * 0.5, tilt: -slopeX, roll: (rand() - 0.5) * 0.03 },
        { name: 'corrugated_right_b', geo: sideSheetGeo, mat: matSheetMain, pos: [-(L.wallW * 0.5 * midTaper + 0.044 * S), wallBaseY + L.wallH * 0.51, -L.wallD * 0.23], ry: -Math.PI * 0.5, tilt: -slopeX, roll: (rand() - 0.5) * 0.03 }
    ];
    for (const pd of wallPanelDefs) {
        const pm = makeMesh(pd.name, pd.geo, pd.mat);
        pm.position.set(pd.pos[0], pd.pos[1], pd.pos[2]);
        pm.rotation.set(0, pd.ry, 0);
        pm.rotateX(pd.tilt);
        pm.rotateZ(pd.roll);
        animGroup.add(pm);
    }
    frontSheetGeo.dispose();
    sideSheetGeo.dispose();

    const plankGeo = makeRoundedBox(1.18 * S, 0.06 * S, 0.24 * S, 0.015 * S, 1, 2.5);
    const doorX = -0.34 * S;
    for (let i = 0; i < 3; i++) {
        const pz = L.padD * 0.5 + 0.14 * S + i * 0.22 * S;
        const clampedZ = Math.min(pz, L.plinthD * 0.5 - 0.16 * S);
        const plank = makeMesh(`entry_boardwalk_plank_${i + 1}`, plankGeo, matTimber);
        plank.position.set(doorX + (rand() - 0.5) * 0.06 * S, L.plinthH + 0.025 * S, clampedZ);
        plank.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const doorFrame = markNamedPart(makeMesh('shack_front_door', makeRecessedPanel(1.04 * S, 1.74 * S, 0.24 * S, 0.09 * S, 0.14 * S, 0.018 * S), matTimber));
    doorFrame.position.set(doorX, wallBaseY + 0.87 * S, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(doorFrame);

    const doorPatch = makeMesh('shack_door_sheet_panel', makeRoundedBox(0.76 * S, 1.46 * S, 0.04 * S, 0.012 * S, 1, 2.5), matSheetAlt);
    doorPatch.position.set(doorX, wallBaseY + 0.87 * S, L.wallD * 0.5 + 0.065 * S);
    animGroup.add(doorPatch);

    makeStrutBetween('shack_door_brace', [doorX - 0.34 * S, wallBaseY + 0.24 * S, L.wallD * 0.5 + 0.095 * S], [doorX + 0.34 * S, wallBaseY + 1.50 * S, L.wallD * 0.5 + 0.095 * S], 0.032 * S, matTimber, { parent: animGroup, embed: 0.015 * S });
    const doorHandle = makeMesh('shack_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.22 * S, 0.08 * S, 0.02 * S, 1, 2.5)), matIron);
    doorHandle.position.set(doorX + 0.30 * S, wallBaseY + 0.88 * S, L.wallD * 0.5 + 0.12 * S);
    animGroup.add(doorHandle);

    const porchCanopy = markNamedPart(makeMesh('shack_porch_canopy', makeCorrugatedGeo(1.48 * S, 0.74 * S, 6, 0.024 * S, 0.026 * S), matSheetPatch));
    porchCanopy.position.set(doorX, wallBaseY + 1.92 * S, L.wallD * 0.5 + 0.34 * S);
    porchCanopy.rotation.x = Math.PI * 0.5 + 0.24;
    animGroup.add(porchCanopy);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`porch_strut_${sgn > 0 ? 'l' : 'r'}`, [doorX + sgn * 0.56 * S, wallBaseY + 1.42 * S, L.wallD * 0.5 + 0.02 * S], [doorX + sgn * 0.56 * S, wallBaseY + 1.82 * S, L.wallD * 0.5 + 0.56 * S], 0.034 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    }

    const lanternX = doorX + 0.68 * S;
    const lanternY = wallBaseY + 1.56 * S;
    const lanternZ = L.wallD * 0.5 + 0.10 * S;
    const lanternCap = makeMesh('shack_porch_lantern_housing', makeRoundedBox(0.20 * S, 0.26 * S, 0.16 * S, 0.03 * S, 2, 2.5), matIron);
    lanternCap.position.set(lanternX, lanternY, lanternZ);
    const lanternBulb = makeMesh('shack_porch_lantern_bulb', new THREE.SphereGeometry(L.rBulb, 10, 8), matGlow, false);
    lanternBulb.position.set(lanternX, lanternY - 0.02 * S, lanternZ + 0.06 * S);
    animGroup.add(lanternCap, lanternBulb);

    const winFrameGeo = makeRecessedPanel(0.80 * S, 0.78 * S, 0.18 * S, 0.075 * S, 0.10 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.60 * S, 0.58 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.92 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const barGeo = makeRoundedBox(0.68 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    const winY = wallBaseY + 1.38 * S;
    const taperAtWin = 1 - taperDrop * ((winY - wallBaseY) / L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.wallW * 0.25, L.wallD * 0.5 * taperAtWin + 0.055 * S, 0, -slopeZ],
        [2, -L.wallW * 0.18, -(L.wallD * 0.5 * taperAtWin + 0.055 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.055 * S, -0.18 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.055 * S), 0.12 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`shack_win_frame_${wi}`, winFrameGeo, matIron);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`shack_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.025 * S, winY, wz + nz * 0.025 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`shack_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + nx * 0.045 * S, winY - 0.40 * S, wz + nz * 0.045 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
        for (const [bi, dy] of [[-0.12 * S, 1], [0.12 * S, 2]]) {
            const wb = makeMesh(`shack_win_bar_${wi}_${dy}`, barGeo, matIron);
            wb.position.set(wx + nx * 0.085 * S, winY + bi, wz + nz * 0.085 * S);
            wb.rotation.set(0, ry, 0);
            wb.rotateX(tilt);
            animGroup.add(wb);
        }
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();
    barGeo.dispose();

    let roofPeakY = wallTopY + L.shedDrop;
    const roofGroup = new THREE.Group();
    roofGroup.name = 'shack_roof_assembly';
    animGroup.add(roofGroup);

    if (roofStyle === 'slanted_shed') {
        const yFront = wallTopY + L.shedDrop;
        const yBack = wallTopY - 0.04 * S;
        const shedAngle = Math.atan2(yFront - yBack, L.wallD * 0.94);
        const roofCenterY = 0.5 * (yFront + yBack) + L.roofThick * 0.45;
        roofPeakY = yFront + L.roofThick + 0.14 * S;

        const halfD = L.wallD * 0.47 * L.wallTaper;
        const wedgePts = [
            [-halfD, -0.06 * S],
            [halfD, -0.06 * S],
            [halfD, L.shedDrop + 0.04 * S],
            [-halfD, 0.02 * S]
        ];
        const wedgeGeo = makeBeveledExtrude(wedgePts, L.wallW * L.wallTaper * 0.98, 0.02 * S, { axis: 'x', cornerRadius: 0.015 * S });
        const wedge = makeMesh('shack_shed_infill_wedge', wedgeGeo, matTimber);
        wedge.position.set(0, wallTopY, 0);
        roofGroup.add(wedge);

        const roofDeck = markNamedPart(makeMesh('shack_shed_roof_deck', makeRoundedBox(L.roofW, L.roofThick, L.roofD, 0.03 * S, 2, 2.45), matTimber));
        roofDeck.position.set(0, roofCenterY, 0);
        roofDeck.rotation.x = -shedAngle;
        roofGroup.add(roofDeck);

        const rSheetW = L.roofW * 0.36;
        const rSheetGeo = makeCorrugatedGeo(rSheetW, L.roofD + 0.08 * S, 5, 0.030 * S, 0.030 * S);
        const roofMats = [matSheetMain, matSheetPatch, matSheetAlt];
        for (let i = 0; i < 3; i++) {
            const rx = (i - 1) * (L.roofW * 0.32);
            const yStep = 0.082 * S + (i === 1 ? 0.022 * S : 0);
            const rs = makeMesh(`shack_roof_sheet_${i + 1}`, rSheetGeo, roofMats[i]);
            rs.position.set(rx, roofCenterY + yStep * Math.cos(shedAngle), -yStep * Math.sin(shedAngle));
            rs.rotation.x = Math.PI * 0.5 - shedAngle;
            rs.rotation.z = (rand() - 0.5) * 0.02;
            roofGroup.add(rs);
        }
        rSheetGeo.dispose();

        const tireGeo = new THREE.TorusGeometry(L.rTire, L.rTireTube, 10, 18);
        for (const [ti, tx, tz] of [[1, -L.roofW * 0.24, -0.45 * S], [2, L.roofW * 0.26, 0.35 * S]]) {
            const localY = roofCenterY + tz * Math.tan(shedAngle) + L.roofThick * 0.5 + L.rTireTube * 1.05;
            const tire = makeMesh(`shack_roof_tire_${ti}`, tireGeo, matRubber);
            tire.position.set(tx, localY, tz);
            tire.rotation.x = Math.PI * 0.5 - shedAngle;
            roofGroup.add(tire);
        }
        tireGeo.dispose();

        const cinderZ = -0.15 * S;
        const cinderY = roofCenterY + cinderZ * Math.tan(shedAngle) + L.roofThick * 0.5 + 0.11 * S;
        const cinder = makeMesh('shack_roof_weight_block', makeRoundedBox(0.36 * S, 0.16 * S, 0.22 * S, 0.02 * S, 1, 2.5), matPlinth);
        cinder.position.set(0.08 * S, cinderY, cinderZ);
        cinder.rotation.set(-shedAngle, 0.22, 0);
        roofGroup.add(cinder);
    } else {
        const roofBaseY = wallTopY - 0.06 * S;
        roofPeakY = roofBaseY + L.pitchH + 0.20 * S;

        const roofMesh = markNamedPart(makeMesh('shack_gabled_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matSheetMain));
        roofMesh.position.set(0, roofBaseY, 0);
        roofGroup.add(roofMesh);

        const ridgeCap = makeMesh('shack_roof_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.18 * S, 0.26 * S, 0.03 * S, 2, 2.5)), matSheetPatch);
        ridgeCap.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
        roofGroup.add(ridgeCap);

        const gHalfD = L.wallD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.wallW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`shack_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matSheetAlt);
            g.position.set(sgn * (L.wallW * 0.44), roofBaseY, 0);
            roofGroup.add(g);
        }
        gableGeo.dispose();

        const patchSlope = Math.atan2(L.pitchH, L.roofD * 0.5);
        const patchGeo = makeCorrugatedGeo(L.roofW * 0.34, L.roofD * 0.44, 4, 0.025 * S, 0.028 * S);
        for (const [pi, px, pz, rx, matP] of [
            [1, -L.roofW * 0.22, L.roofD * 0.24, Math.PI * 0.5 + patchSlope, matSheetPatch],
            [2, L.roofW * 0.22, -L.roofD * 0.24, Math.PI * 0.5 - patchSlope, matSheetAlt]
        ]) {
            const py = roofBaseY + evalFlaredRoofY(px, pz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.095 * S;
            const rp = makeMesh(`shack_gable_patch_${pi}`, patchGeo, matP);
            rp.position.set(px, py, pz);
            rp.rotation.x = rx;
            roofGroup.add(rp);
        }
        patchGeo.dispose();
    }

    const sectorDecalMat = makeCanvasDecal('mat_shack_sector_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3036';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.fillRect(0, 0, w, h * 0.20);
        ctx2d.fillRect(0, h * 0.80, w, h * 0.20);
        ctx2d.fillStyle = '#1E2226';
        for (let sx = -h; sx < w + h; sx += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 26, 0);
            ctx2d.lineTo(sx - 10, h * 0.20); ctx2d.lineTo(sx - 36, h * 0.20);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h * 0.80); ctx2d.lineTo(sx + 26, h * 0.80);
            ctx2d.lineTo(sx - 10, h); ctx2d.lineTo(sx - 36, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2E8D5';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECTOR 07', w * 0.5, h * 0.44, w * 0.86);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('SALVAGE DEPOT', w * 0.5, h * 0.66, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.22 });

    const signPlate = makeMesh('shack_sector_plate', makeRoundedBox(0.92 * S, 0.44 * S, 0.04 * S, 0.01 * S, 1, 2.5), matIron);
    signPlate.position.set(L.wallW * 0.25, wallBaseY + 2.02 * S, L.wallD * 0.5 * L.wallTaper + 0.085 * S);
    animGroup.add(signPlate);
    mountSurfaceDecal('shack_sector_decal', signPlate, sectorDecalMat, [0.84 * S, 0.38 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const rearBox = makeMesh('shack_rear_junction_box', makeRecessedPanel(0.46 * S, 0.56 * S, 0.16 * S, 0.05 * S, 0.06 * S, 0.014 * S, { face: '-z' }), matIron);
    rearBox.position.set(L.wallW * 0.26, wallBaseY + 1.24 * S, -(L.wallD * 0.5 * midTaper + 0.075 * S));
    animGroup.add(rearBox);
    makeStrutBetween('shack_rear_conduit', [L.wallW * 0.26, wallBaseY + 0.10 * S, -(L.wallD * 0.5 * midTaper + 0.075 * S)], [L.wallW * 0.26, wallBaseY + 1.02 * S, -(L.wallD * 0.5 * midTaper + 0.075 * S)], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const rearCrateZ = -(L.wallD * 0.5 + 0.34 * S);
    const crate1 = makeMesh('shack_rear_crate_1', makeRoundedBox(0.56 * S, 0.46 * S, 0.48 * S, 0.025 * S, 1, 2.5), matTimber);
    crate1.position.set(-L.wallW * 0.26, L.plinthH + 0.21 * S, Math.max(rearCrateZ, -(L.plinthD * 0.5 - 0.28 * S)));
    crate1.rotation.y = 0.14;
    const crate2 = makeMesh('shack_rear_crate_2', makeRoundedBox(0.42 * S, 0.34 * S, 0.40 * S, 0.02 * S, 1, 2.5), matTimber);
    crate2.position.set(-L.wallW * 0.24, L.plinthH + 0.60 * S, Math.max(rearCrateZ, -(L.plinthD * 0.5 - 0.28 * S)));
    crate2.rotation.y = -0.18;
    animGroup.add(crate1, crate2);

    if (hasStovepipeAndAwning) {
        const pipeX = -(L.wallW * 0.5 + 0.18 * S);
        const pipeZ = -L.wallD * 0.24;
        const pipeBotY = wallBaseY + 1.38 * S;
        const pipeTopY = roofPeakY + 0.52 * S;

        makeStrutBetween('shack_stovepipe_elbow', [-(L.wallW * 0.46), pipeBotY, pipeZ], [pipeX, pipeBotY, pipeZ], L.rPipe * 0.92, matIron, { parent: animGroup, embed: 0.04 * S });
        const pipeVert = markNamedPart(makeMesh('shack_stovepipe_vert', new THREE.CylinderGeometry(L.rPipe, L.rPipe * 1.05, pipeTopY - pipeBotY, 12), matIron));
        pipeVert.position.set(pipeX, 0.5 * (pipeBotY + pipeTopY), pipeZ);
        animGroup.add(pipeVert);

        const capGeo = makeLatheProfile([
            [0, 0], [L.rPipe * 1.95, 0], [L.rPipe * 1.95, 0.03 * S], [0, 0.19 * S]
        ], 12);
        const pipeCap = makeMesh('shack_stovepipe_cap', capGeo, matIron);
        pipeCap.position.set(pipeX, pipeTopY + 0.08 * S, pipeZ);
        animGroup.add(pipeCap);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`stovepipe_cap_leg_${sgn > 0 ? 'f' : 'b'}`, [pipeX, pipeTopY - 0.02 * S, pipeZ + sgn * L.rPipe * 0.72], [pipeX, pipeTopY + 0.11 * S, pipeZ + sgn * L.rPipe * 0.72], 0.015 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        makeStrutBetween('stovepipe_wall_brace', [-(L.wallW * 0.46), wallTopY - 0.22 * S, pipeZ], [pipeX, wallTopY - 0.22 * S, pipeZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const awningX = L.wallW * 0.5 + 0.34 * S;
        const clampedAwningX = Math.min(awningX, L.plinthW * 0.5 - 0.38 * S);
        const awning = markNamedPart(makeMesh('shack_side_awning', makeRoundedBox(0.76 * S, 0.07 * S, 1.85 * S, 0.02 * S, 2, 2.4), matCloth));
        awning.position.set(clampedAwningX, wallBaseY + 1.76 * S, 0.12 * S);
        awning.rotation.z = -0.26;
        animGroup.add(awning);

        const poleX = Math.min(clampedAwningX + 0.28 * S, L.plinthW * 0.5 - 0.10 * S);
        for (const [pi, pz] of [[1, -0.68 * S], [2, 0.92 * S]]) {
            makeStrutBetween(`awning_pole_${pi}`, [poleX, L.plinthH - 0.02 * S, pz], [poleX, wallBaseY + 1.66 * S, pz], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        }

        const drumGeo = makeLatheProfile([
            [0, 0], [L.rDrum, 0], [L.rDrum * 1.04, 0.08 * S], [L.rDrum, 0.26 * S],
            [L.rDrum * 1.05, 0.30 * S], [L.rDrum, 0.34 * S], [L.rDrum, 0.62 * S],
            [L.rDrum * 1.05, 0.66 * S], [L.rDrum, 0.70 * S], [L.rDrum * 0.96, 0.78 * S], [0, 0.78 * S]
        ], 14);
        const drumX = Math.min(L.wallW * 0.5 + 0.36 * S, L.plinthW * 0.5 - L.rDrum - 0.08 * S);
        const drum = markNamedPart(makeMesh('shack_water_drum', drumGeo, matDrum));
        drum.position.set(drumX, L.plinthH - 0.015 * S, 0.56 * S);
        animGroup.add(drum);

        const sideCrate = makeMesh('shack_side_scrap_crate', makeRoundedBox(0.48 * S, 0.44 * S, 0.56 * S, 0.025 * S, 1, 2.5), matTimber);
        sideCrate.position.set(drumX, L.plinthH + 0.20 * S, -0.32 * S);
        sideCrate.rotation.y = 0.08;
        animGroup.add(sideCrate);

        const signBracketX = L.wallW * 0.5 + 0.42 * S;
        const signZ = L.wallD * 0.44;
        makeStrutBetween('shack_sign_bracket', [L.wallW * 0.46, wallBaseY + 2.12 * S, signZ], [signBracketX + 0.16 * S, wallBaseY + 2.12 * S, signZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const hangSign = markNamedPart(makeMesh('shack_hanging_sign', makeRoundedBox(0.54 * S, 0.38 * S, 0.07 * S, 0.015 * S, 1, 2.5), matSheetPatch));
        hangSign.position.set(signBracketX - 0.06 * S, wallBaseY + 1.72 * S, signZ);
        animGroup.add(hangSign);
        for (const dx of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`shack_sign_chain_${dx > 0 ? 'o' : 'i'}`, [signBracketX - 0.06 * S + dx, wallBaseY + 2.12 * S, signZ], [signBracketX - 0.06 * S + dx, wallBaseY + 1.90 * S, signZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const hangDecalMat = makeCanvasDecal('mat_shack_hang_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3B2C24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6A82E';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(16, 16, w - 32, h - 32);
            ctx2d.fillStyle = '#F2E8D5';
            ctx2d.font = 'bold 96px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SCRAP', w * 0.5, h * 0.52, w * 0.80);
        }, { width: 256, height: 192, roughness: 0.54, metalness: 0.15 });
        mountSurfaceDecal('shack_hang_sign_face', hangSign, hangDecalMat, [0.46 * S, 0.30 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

        addSocket('vfx_exhaust', animGroup, [pipeX, pipeTopY + 0.12 * S, pipeZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    }

    addSocket('front_entry', animGroup, [doorX, L.plinthH, L.wallD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofPeakY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.25, wallBaseY + 1.98 * S, L.wallD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(plinth, { name: 'col_shack_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wallMesh, { name: 'col_shack_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofGroup, { name: 'col_shack_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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