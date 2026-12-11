// Asset: post_apocalyptic_shack | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi weathered wasteland salvage shack with corrugated gable/lean-to roof,
// boardwalk porch, recessed bolted door, boarded glowing windows, rooftop salvage rig & plinth props.

export const meta = {
    id: 'post_apocalyptic_shack',
    name: 'Post Apocalyptic Shack',
    pack: 'post_apocalyptic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'shack', 'post_apocalyptic', 'wasteland', 'salvage', 'shelter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_scrap', options: ['rust_scrap', 'toxic_olive', 'dust_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'corrugated_gable', options: ['corrugated_gable', 'lean_to_patch'] },
        hasRooftopSalvage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rust Scrap Outpost',
            values: { colorway: 'rust_scrap', accentColor: '', footprintWidth: 4.4, roofStyle: 'corrugated_gable', hasRooftopSalvage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Lean-To',
            values: { colorway: 'dust_ochre', accentColor: '', footprintWidth: 3.8, roofStyle: 'lean_to_patch', hasRooftopSalvage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Fortified Salvage Den',
            values: { colorway: 'toxic_olive', accentColor: '', footprintWidth: 5.0, roofStyle: 'corrugated_gable', hasRooftopSalvage: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shelter Beacon',
            values: { colorway: 'rust_scrap', accentColor: '#FF9E2C', footprintWidth: 4.4, roofStyle: 'lean_to_patch', hasRooftopSalvage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Bare Bunkhouse',
            values: { colorway: 'dust_ochre', accentColor: '#FF9E2C', footprintWidth: 4.7, roofStyle: 'corrugated_gable', hasRooftopSalvage: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wasteland_water_tower', 'scrap_barricade_gate', 'rust_barrel_campfire', 'wasteland_radio_mast'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_scrap', 'toxic_olive', 'dust_ochre'], 'rust_scrap');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const roofStyle = pick(options.roofStyle, ['corrugated_gable', 'lean_to_patch'], 'corrugated_gable');
    const hasRooftopSalvage = options.hasRooftopSalvage !== undefined ? Boolean(options.hasRooftopSalvage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasRooftopSalvage, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        rust_scrap: {
            sheet: '#6D767E',
            rust: '#9C5236',
            timber: '#7A583B',
            timberDark: '#4D3624',
            plinth: '#7C7469',
            tarp: '#B89B6A',
            steel: '#444B54',
            glow: '#FF9E2C'
        },
        toxic_olive: {
            sheet: '#5E6B58',
            rust: '#8C4D32',
            timber: '#6B5239',
            timberDark: '#3F2E1F',
            plinth: '#6E7166',
            tarp: '#9C8B5C',
            steel: '#3C434A',
            glow: '#B6FF4C'
        },
        dust_ochre: {
            sheet: '#8C7A63',
            rust: '#A85D3B',
            timber: '#876242',
            timberDark: '#573D28',
            plinth: '#99876E',
            tarp: '#C9B189',
            steel: '#4C5057',
            glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_scrap;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = roleProfile.wallTaper || 0.94;
    const plinthW = (footprintWidth + 1.28) * S;
    const plinthH = 0.24 * S;
    const plinthD = 4.96 * S;
    const wallW = footprintWidth * S;
    const wallH = 2.48 * S;
    const wallD = 3.28 * S;
    const wallCenterZ = -0.18 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const roofBaseY = wallBaseY + wallH - 0.06 * S;

    const L = strictLayout({
        S,
        plinthW,
        plinthH,
        plinthD,
        wallW,
        wallH,
        wallD,
        wallCenterZ,
        wallBaseY,
        roofBaseY,
        wallTaper,
        roofW: (footprintWidth + 0.86) * S,
        roofD: 4.18 * S,
        pitchH: 1.56 * S,
        roofThick: 0.14 * S,
        roofSag: 0.08 * S,
        doorX: -0.46 * S,
        frontWallZ: wallCenterZ + wallD * 0.5,
        backWallZ: wallCenterZ - wallD * 0.5
    });

    const matPlinth = makeMat('mat_shack_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matTimber = makeMat('mat_shack_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matTimberDark = makeMat('mat_shack_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matSheet = makeMat('mat_shack_sheet', 'primary_surface', {
        color: pal.sheet, roughness: 0.48, metalness: 0.36, hdrMetalness: 0.64, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matRust = makeMat('mat_shack_rust', 'secondary_trim', {
        color: pal.rust, roughness: 0.56, metalness: 0.30, hdrMetalness: 0.58, microKind: 'metal', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_shack_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matTarp = makeMat('mat_shack_tarp', 'cloth_accent', {
        color: pal.tarp, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matGlow = makeMat('mat_shack_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matDoorDecal = makeCanvasDecal('mat_shack_door_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#2B2F34';
        ctx2d.fillRect(28, 36, w - 56, h - 72);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(42, 50, w - 84, h - 100);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            const bx = 56 + i * 74;
            ctx2d.moveTo(bx, 62);
            ctx2d.lineTo(bx + 36, 62);
            ctx2d.lineTo(bx + 12, 118);
            ctx2d.lineTo(bx - 24, 118);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2E8D5';
        ctx2d.font = 'bold 84px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('07', w * 0.5, h * 0.54, w - 120);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('SHELTER', w * 0.5, h * 0.77, w - 120);
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.15 });

    const matSignDecal = makeCanvasDecal('mat_shack_sign_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#3A2D24';
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#E09F3E';
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#E09F3E';
        ctx2d.fillRect(36, 40, w - 72, 24);
        ctx2d.fillRect(36, h - 64, w - 72, 24);
        ctx2d.fillStyle = '#FFF3DC';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OUTPOST 07', w * 0.5, h * 0.48, w - 96);
        ctx2d.fillStyle = '#E09F3E';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('SALVAGE & WATER', w * 0.5, h * 0.72, w - 96);
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_scrap;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shack_sheet) matByName.mat_shack_sheet.color.set(p.sheet);
        if (matByName.mat_shack_rust) matByName.mat_shack_rust.color.set(p.rust);
        if (matByName.mat_shack_timber) matByName.mat_shack_timber.color.set(p.timber);
        if (matByName.mat_shack_timber_dark) matByName.mat_shack_timber_dark.color.set(p.timberDark);
        if (matByName.mat_shack_plinth) matByName.mat_shack_plinth.color.set(p.plinth);
        if (matByName.mat_shack_tarp) matByName.mat_shack_tarp.color.set(p.tarp);
        if (matByName.mat_shack_glow) {
            matByName.mat_shack_glow.color.set(g);
            setDayEmissive(matByName.mat_shack_glow, g, 0.22);
            setNightEmissive(matByName.mat_shack_glow, g, 1.45);
        }
    });

    const taperAtY = (y) => 1 - (1 - L.wallTaper) * Math.max(0, Math.min(1, (y - L.wallBaseY) / L.wallH));
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    // 1. Miniature Wasteland Diorama Plinth & Cracked Foundation Sill
    const plinth = markNamedPart(makeMesh(
        'shack_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const foundation = markNamedPart(makeMesh(
        'shack_foundation_sill',
        makeRoundedBox(L.wallW + 0.14 * S, 0.42 * S, L.wallD + 0.14 * S, 0.05 * S, 2, 2.5),
        matPlinth
    ));
    foundation.position.set(0, L.wallBaseY + 0.21 * S, L.wallCenterZ);
    animGroup.add(foundation);

    // 2. Main Tapered Scrap-Sheet Core Walls & Corner Timber Posts
    const wallMesh = markNamedPart(makeMesh(
        'shack_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper),
        matSheet
    ));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, L.wallCenterZ);
    animGroup.add(wallMesh);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.06 * S, 0.20 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`shack_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimberDark);
            p.position.set(sx * (L.wallW * 0.48), L.wallBaseY + L.wallH * 0.5, L.wallCenterZ + sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    // 3. Asymmetric Salvage Corrugated Cladding Patches & Chunky Rivets (All 4 Sides)
    const patchDefs = [
        { name: 'patch_front_rust', x: 1.08 * S, y: L.wallBaseY + 0.72 * S, side: '+z', w: 1.38 * S, h: 0.72 * S, mat: matRust, tiltZ: 0.03 },
        { name: 'patch_back_rust', x: -0.82 * S, y: L.wallBaseY + 1.62 * S, side: '-z', w: 1.64 * S, h: 0.92 * S, mat: matRust, tiltZ: -0.025 },
        { name: 'patch_left_rust', z: L.wallCenterZ - 0.55 * S, y: L.wallBaseY + 1.05 * S, side: '+x', w: 1.46 * S, h: 0.88 * S, mat: matRust, tiltZ: 0.035 },
        { name: 'patch_right_timber', z: L.wallCenterZ + 0.48 * S, y: L.wallBaseY + 1.72 * S, side: '-x', w: 1.42 * S, h: 0.76 * S, mat: matTimber, tiltZ: -0.03 }
    ];
    for (const pd of patchDefs) {
        const tap = taperAtY(pd.y);
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(pd.w, pd.h, 0.07 * S, 0.015 * S, 1, 2.5));
        const pm = makeMesh(pd.name, pGeo, pd.mat);
        if (pd.side === '+z') {
            pm.position.set(pd.x, pd.y, L.wallCenterZ + L.wallD * 0.5 * tap + 0.028 * S);
            pm.rotation.set(-slopeZ, 0, pd.tiltZ);
        } else if (pd.side === '-z') {
            pm.position.set(pd.x, pd.y, L.wallCenterZ - L.wallD * 0.5 * tap - 0.028 * S);
            pm.rotation.set(slopeZ, Math.PI, pd.tiltZ);
        } else if (pd.side === '+x') {
            pm.position.set(L.wallW * 0.5 * tap + 0.028 * S, pd.y, pd.z);
            pm.rotation.set(0, Math.PI * 0.5, pd.tiltZ);
            pm.rotateX(-slopeX);
        } else {
            pm.position.set(-(L.wallW * 0.5 * tap + 0.028 * S), pd.y, pd.z);
            pm.rotation.set(0, -Math.PI * 0.5, pd.tiltZ);
            pm.rotateX(-slopeX);
        }
        animGroup.add(pm);
        pGeo.dispose();
    }

    // 4. Front Boardwalk Porch Deck (Tilted Salvage Planks) & Entry Step
    const porchDepth = 0.78 * S;
    const stringerGeo = makeRoundedBox(0.14 * S, 0.09 * S, porchDepth, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 0, 1]) {
        const st = makeMesh(`porch_stringer_${sx + 2}`, stringerGeo, matTimberDark);
        st.position.set(sx * (L.wallW * 0.38), L.plinthH + 0.03 * S, L.frontWallZ + porchDepth * 0.46);
        animGroup.add(st);
    }
    stringerGeo.dispose();

    const plankCount = 5;
    const plankD = (porchDepth - 0.06 * S) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * 0.92, 0.065 * S, plankD * 0.86, 0.014 * S, 1, 2.5));
    for (let i = 0; i < plankCount; i++) {
        const pl = makeMesh(`porch_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matTimber : matTimberDark);
        const pz = L.frontWallZ + 0.05 * S + (i + 0.5) * plankD;
        pl.position.set((rand() - 0.5) * 0.05 * S, L.plinthH + 0.09 * S, pz);
        pl.rotation.set((rand() - 0.5) * 0.02, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.015);
        animGroup.add(pl);
    }
    plankGeo.dispose();

    // 5. Recessed Salvage Front Door, Handle & Stencil Decal
    const doorFrame = markNamedPart(makeMesh(
        'shack_front_door',
        makeRecessedPanel(1.04 * S, 1.72 * S, 0.22 * S, 0.10 * S, 0.12 * S, 0.02 * S),
        matTimberDark
    ));
    doorFrame.position.set(L.doorX, L.wallBaseY + 0.86 * S, L.frontWallZ + 0.04 * S);
    animGroup.add(doorFrame);

    const doorPanel = makeMesh(
        'shack_door_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.82 * S, 1.50 * S, 0.06 * S, 0.014 * S, 1, 2.5)),
        matRust
    );
    doorPanel.position.set(L.doorX, L.wallBaseY + 0.86 * S, L.frontWallZ + 0.05 * S);
    animGroup.add(doorPanel);

    const doorHandle = makeMesh(
        'shack_door_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.24 * S, 0.08 * S, 0.016 * S, 1, 2.5)),
        matSteel
    );
    doorHandle.position.set(L.doorX + 0.30 * S, L.wallBaseY + 0.84 * S, L.frontWallZ + 0.11 * S);
    animGroup.add(doorHandle);

    mountSurfaceDecal('shack_door_stencil_decal', doorPanel, matDoorDecal, [0.48 * S, 0.48 * S], {
        face: '+z', offsetUV: [0, 0.18 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 6. Porch Slanted Corrugated Awning, Ribs & Pipe Supports
    const awningW = 1.82 * S;
    const awningD = 0.88 * S;
    const awningY = L.wallBaseY + 1.94 * S;
    const awningZ = L.frontWallZ + 0.38 * S;
    const porchAwning = markNamedPart(makeMesh(
        'shack_porch_awning',
        bakeConvexEdgeHighlight(makeRoundedBox(awningW, 0.09 * S, awningD, 0.022 * S, 2, 2.45)),
        matRust
    ));
    porchAwning.position.set(L.doorX, awningY, awningZ);
    porchAwning.rotation.x = 0.24;
    animGroup.add(porchAwning);

    const awningRibGeo = makeRoundedBox(0.055 * S, 0.04 * S, awningD - 0.06 * S, 0.01 * S, 1, 2.5);
    for (let r = -2; r <= 2; r++) {
        const rib = makeMesh(`awning_rib_${r + 3}`, awningRibGeo, matSteel);
        rib.position.set(L.doorX + r * 0.36 * S, awningY + 0.055 * S, awningZ);
        rib.rotation.x = 0.24;
        animGroup.add(rib);
    }
    awningRibGeo.dispose();

    for (const sgn of [-1, 1]) {
        const px = L.doorX + sgn * (awningW * 0.42);
        makeStrutBetween(
            `porch_pipe_post_${sgn > 0 ? 'l' : 'r'}`,
            [px, L.plinthH + 0.06 * S, L.frontWallZ + 0.68 * S],
            [px, awningY - 0.08 * S, L.frontWallZ + 0.68 * S],
            0.038 * S,
            matSteel,
            { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            `porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [px, L.wallBaseY + 1.48 * S, L.frontWallZ],
            [px, awningY - 0.06 * S, L.frontWallZ + 0.64 * S],
            0.032 * S,
            matTimberDark,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 7. Boarded Glowing Windows (Front, Back, Left, Right)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.96 * S, 0.08 * S, 0.24 * S, 0.018 * S, 1, 2.5);
    const winBoardGeo = makeRoundedBox(0.92 * S, 0.11 * S, 0.045 * S, 0.01 * S, 1, 2.5);
    const winY = L.wallBaseY + 1.52 * S;
    const tapWin = taperAtY(winY);

    const winSpecs = [
        [1, 1.06 * S, L.wallCenterZ + L.wallD * 0.5 * tapWin + 0.03 * S, 0, -slopeZ],
        [2, 0.42 * S, L.wallCenterZ - L.wallD * 0.5 * tapWin - 0.03 * S, Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * tapWin + 0.03 * S, L.wallCenterZ + 0.36 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * tapWin + 0.03 * S), L.wallCenterZ - 0.28 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const sinY = Math.sin(ry), cosY = Math.cos(ry);
        const wf = makeMesh(`shack_win_frame_${wi}`, winFrameGeo, matTimberDark);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const wg = makeMesh(`shack_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + sinY * 0.02 * S, winY, wz + cosY * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const ws = makeMesh(`shack_win_sill_${wi}`, winSillGeo, matTimber);
        ws.position.set(wx + sinY * 0.05 * S, winY - 0.42 * S, wz + cosY * 0.05 * S);
        ws.rotation.y = ry;

        const wb1 = makeMesh(`shack_win_board_${wi}_a`, winBoardGeo, matTimber);
        wb1.position.set(wx + sinY * 0.11 * S, winY + 0.14 * S, wz + cosY * 0.11 * S);
        wb1.rotation.set(0, ry, 0);
        wb1.rotateX(tilt);
        wb1.rotateZ(0.09);

        const wb2 = makeMesh(`shack_win_board_${wi}_b`, winBoardGeo, matTimberDark);
        wb2.position.set(wx + sinY * 0.11 * S, winY - 0.16 * S, wz + cosY * 0.11 * S);
        wb2.rotation.set(0, ry, 0);
        wb2.rotateX(tilt);
        wb2.rotateZ(-0.07);

        animGroup.add(wf, wg, ws, wb1, wb2);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();
    winBoardGeo.dispose();

    // 8. Front Bulkhead Cage Lantern (Beside Door)
    const lanternX = L.doorX + 0.78 * S;
    const lanternY = L.wallBaseY + 1.56 * S;
    const lanternZ = L.wallCenterZ + L.wallD * 0.5 * taperAtY(lanternY) + 0.06 * S;
    const lanternBase = makeMesh('shack_lantern_mount', makeRoundedBox(0.16 * S, 0.24 * S, 0.10 * S, 0.02 * S, 1, 2.5), matSteel);
    lanternBase.position.set(lanternX, lanternY, lanternZ);
    const rLantern = 0.068 * S;
    const lanternBulbGeo = makeLatheProfile([
        [0, -0.09 * S], [rLantern * 0.8, -0.08 * S], [rLantern, 0], [rLantern * 0.85, 0.08 * S], [0, 0.095 * S]
    ], 12);
    const lanternBulb = makeMesh('shack_lantern_bulb', lanternBulbGeo, matGlow, false);
    lanternBulb.position.set(lanternX, lanternY, lanternZ + 0.07 * S);
    const lanternHood = makeMesh('shack_lantern_hood', makeRoundedBox(0.20 * S, 0.05 * S, 0.20 * S, 0.015 * S, 1, 2.5), matSteel);
    lanternHood.position.set(lanternX, lanternY + 0.11 * S, lanternZ + 0.06 * S);
    animGroup.add(lanternBase, lanternBulb, lanternHood);
    lanternBulbGeo.dispose();

    // 9. Roof Structure (Structure Knob: corrugated_gable vs lean_to_patch)
    let roofMesh;
    let roofPeakY = L.roofBaseY + L.pitchH + 0.16 * S;
    const evalRoofSurfaceY = (rx, rz) => {
        if (roofStyle === 'corrugated_gable') {
            return L.roofBaseY + evalFlaredRoofY(rx, rz - L.wallCenterZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.5;
        }
        const slopeTilt = 0.22;
        const midY = L.roofBaseY + 0.52 * S;
        return midY - (rz - L.wallCenterZ) * Math.tan(slopeTilt) + L.roofThick * 0.5;
    };

    if (roofStyle === 'corrugated_gable') {
        roofMesh = markNamedPart(makeMesh(
            'shack_flared_roof',
            makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
            matSheet
        ));
        roofMesh.position.set(0, L.roofBaseY, L.wallCenterZ);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh(
            'shack_ridge_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.035 * S, 2, 2.5)),
            matTimberDark
        );
        ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, L.wallCenterZ);
        animGroup.add(ridgeBeam);

        const gHalfD = L.wallD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`shack_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
            g.position.set(sgn * (L.wallW * 0.44), L.roofBaseY, L.wallCenterZ);
            animGroup.add(g);
        }
        gableGeo.dispose();

        // Asymmetric Salvage Metal Roof Patch Sheets
        const slopePitch = Math.atan2(L.pitchH, L.roofD * 0.5);
        const roofPatchF = makeMesh('shack_roof_patch_front', bakeConvexEdgeHighlight(makeRoundedBox(1.55 * S, 0.06 * S, 1.32 * S, 0.014 * S, 1, 2.5)), matRust);
        const rpfZ = L.wallCenterZ + L.roofD * 0.22;
        roofPatchF.position.set(0.62 * S, evalRoofSurfaceY(0.62 * S, rpfZ) + 0.04 * S, rpfZ);
        roofPatchF.rotation.x = slopePitch * 0.92;
        animGroup.add(roofPatchF);

        const roofPatchB = makeMesh('shack_roof_patch_back', bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.06 * S, 1.24 * S, 0.014 * S, 1, 2.5)), matTarp);
        const rpbZ = L.wallCenterZ - L.roofD * 0.22;
        roofPatchB.position.set(-0.68 * S, evalRoofSurfaceY(-0.68 * S, rpbZ) + 0.04 * S, rpbZ);
        roofPatchB.rotation.x = -slopePitch * 0.92;
        animGroup.add(roofPatchB);
    } else {
        // Lean-To Shed Roof with Clerestory Wedge Header & Side Gables
        const shedTilt = 0.22;
        const shedRise = L.wallD * Math.tan(shedTilt);
        const midRoofY = L.roofBaseY + 0.52 * S;
        roofPeakY = midRoofY + (L.roofD * 0.42) * Math.tan(shedTilt) + 0.14 * S;

        const wedgePts = [
            [-L.wallD * 0.46, -0.02 * S],
            [L.wallD * 0.46, -0.02 * S],
            [L.wallD * 0.46, 0.14 * S],
            [-L.wallD * 0.46, 0.14 * S + shedRise * 0.94]
        ];
        const wedgeGeo = makeBeveledExtrude(wedgePts, L.wallW * 0.92, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        const wedgeWall = makeMesh('shack_leanto_header', wedgeGeo, matTimber);
        wedgeWall.position.set(0, L.roofBaseY, L.wallCenterZ);
        animGroup.add(wedgeWall);
        wedgeGeo.dispose();

        roofMesh = markNamedPart(makeMesh(
            'shack_leanto_roof',
            bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofThick, L.roofD, 0.03 * S, 2, 2.45)),
            matSheet
        ));
        roofMesh.position.set(0, midRoofY, L.wallCenterZ);
        roofMesh.rotation.x = shedTilt;
        animGroup.add(roofMesh);

        const ribGeo = makeRoundedBox(0.08 * S, 0.06 * S, L.roofD - 0.08 * S, 0.015 * S, 1, 2.5);
        for (let r = -3; r <= 3; r++) {
            const rx = r * (L.roofW * 0.13);
            const rib = makeMesh(`leanto_rib_${r + 4}`, ribGeo, r % 2 === 0 ? matRust : matSteel);
            rib.position.set(rx, midRoofY + L.roofThick * 0.58, L.wallCenterZ);
            rib.rotation.x = shedTilt;
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const tarpPatch = makeMesh('shack_leanto_tarp', makeRoundedBox(1.65 * S, 0.05 * S, 1.72 * S, 0.015 * S, 1, 2.4), matTarp);
        tarpPatch.position.set(-0.78 * S, midRoofY + L.roofThick * 0.66, L.wallCenterZ + 0.18 * S);
        tarpPatch.rotation.set(shedTilt, 0.04, 0);
        animGroup.add(tarpPatch);
    }

    // 10. Optional Rooftop Salvage Rig & Twin-Chain Hanging Outpost Sign (Structure Knob)
    if (hasRooftopSalvage) {
        // Stovepipe Chimney (Left-Rear)
        const chimX = -L.wallW * 0.28;
        const chimZ = L.wallCenterZ - L.wallD * 0.22;
        const chimRoofY = evalRoofSurfaceY(chimX, chimZ);
        const rPipe = 0.14 * S;
        const chimH = 1.18 * S;
        const chimPipeGeo = makeLatheProfile([
            [0, 0], [rPipe * 1.38, 0], [rPipe * 1.38, 0.14 * S], [rPipe, 0.18 * S],
            [rPipe, chimH - 0.10 * S], [rPipe * 1.18, chimH - 0.06 * S], [rPipe * 1.18, chimH], [0, chimH]
        ], 14);
        const chimPipe = markNamedPart(makeMesh('shack_stovepipe_chimney', chimPipeGeo, matSteel));
        chimPipe.position.set(chimX, chimRoofY - 0.16 * S, chimZ);
        animGroup.add(chimPipe);
        chimPipeGeo.dispose();

        const chimCapGeo = makeLatheProfile([
            [0, 0], [rPipe * 1.75, 0], [rPipe * 1.75, 0.04 * S], [0.02 * S, 0.22 * S], [0, 0.22 * S]
        ], 14);
        const chimCap = makeMesh('shack_chimney_cap', chimCapGeo, matRust);
        chimCap.position.set(chimX, chimRoofY + chimH - 0.04 * S, chimZ);
        animGroup.add(chimCap);
        chimCapGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `chimney_cap_post_${sgn > 0 ? 'l' : 'r'}`,
                [chimX + sgn * rPipe * 0.82, chimRoofY + chimH - 0.18 * S, chimZ],
                [chimX + sgn * rPipe * 0.82, chimRoofY + chimH - 0.01 * S, chimZ],
                0.016 * S,
                matSteel,
                { parent: animGroup, embed: 0.015 * S }
            );
        }
        makeStrutBetween(
            'chimney_roof_brace',
            [chimX + 0.08 * S, chimRoofY + 0.56 * S, chimZ],
            [chimX + 0.54 * S, evalRoofSurfaceY(chimX + 0.54 * S, chimZ) - 0.06 * S, chimZ],
            0.024 * S,
            matSteel,
            { parent: animGroup, embed: 0.03 * S }
        );

        // Salvage Radio Mast & Satellite Dish (Right-Rear)
        const mastX = L.wallW * 0.28;
        const mastZ = L.wallCenterZ - L.wallD * 0.16;
        const mastRoofY = evalRoofSurfaceY(mastX, mastZ);
        const mastTopY = mastRoofY + 1.38 * S;
        makeStrutBetween(
            'shack_radio_mast',
            [mastX, mastRoofY - 0.16 * S, mastZ],
            [mastX, mastTopY, mastZ],
            0.036 * S,
            matSteel,
            { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            'shack_radio_crossbar',
            [mastX - 0.44 * S, mastTopY - 0.22 * S, mastZ],
            [mastX + 0.44 * S, mastTopY - 0.22 * S, mastZ],
            0.018 * S,
            matSteel,
            { parent: animGroup, embed: 0.01 * S }
        );

        const rDish = 0.34 * S;
        const dishGeo = makeLatheProfile([
            [0, 0], [rDish * 0.55, 0.04 * S], [rDish, 0.15 * S], [rDish, 0.12 * S], [rDish * 0.52, 0.01 * S], [0, -0.04 * S]
        ], 16);
        const dishMesh = markNamedPart(makeMesh('shack_salvage_dish', dishGeo, matRust));
        dishMesh.position.set(mastX + 0.08 * S, mastTopY - 0.52 * S, mastZ + 0.08 * S);
        dishMesh.rotation.set(0.85, 0.42, -0.25);
        animGroup.add(dishMesh);
        dishGeo.dispose();

        const beaconTip = makeMesh('shack_mast_beacon', makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 8, amp: 0.04 }), matGlow, false);
        beaconTip.position.set(mastX, mastTopY + 0.03 * S, mastZ);
        animGroup.add(beaconTip);

        // Twin-Chain Hanging Outpost Sign (Front-Right, Facing +Z)
        const signArmY = L.wallBaseY + 2.18 * S;
        const signX = L.wallW * 0.32;
        const signZ = L.frontWallZ + 0.44 * S;
        makeStrutBetween(
            'shack_sign_bracket_arm',
            [signX - 0.42 * S, signArmY, L.frontWallZ - 0.04 * S],
            [signX - 0.42 * S, signArmY, signZ + 0.06 * S],
            0.028 * S,
            matSteel,
            { parent: animGroup, embed: 0.025 * S }
        );
        makeStrutBetween(
            'shack_sign_bracket_bar',
            [signX - 0.44 * S, signArmY, signZ],
            [signX + 0.44 * S, signArmY, signZ],
            0.028 * S,
            matSteel,
            { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            'shack_sign_bracket_arm_r',
            [signX + 0.42 * S, signArmY, L.frontWallZ - 0.04 * S],
            [signX + 0.42 * S, signArmY, signZ + 0.06 * S],
            0.028 * S,
            matSteel,
            { parent: animGroup, embed: 0.025 * S }
        );

        const signBoard = markNamedPart(makeMesh(
            'shack_outpost_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, 0.42 * S, 0.08 * S, 0.018 * S, 2, 2.5)),
            matTimberDark
        ));
        signBoard.position.set(signX, signArmY - 0.40 * S, signZ);
        animGroup.add(signBoard);

        for (const dx of [-0.28 * S, 0.28 * S]) {
            makeStrutBetween(
                `shack_sign_chain_${dx > 0 ? 'l' : 'r'}`,
                [signX + dx, signArmY, signZ],
                [signX + dx, signArmY - 0.20 * S, signZ],
                0.012 * S,
                matSteel,
                { parent: animGroup, embed: 0.016 * S }
            );
        }

        mountSurfaceDecal('shack_sign_face_front', signBoard, matSignDecal, [0.80 * S, 0.36 * S], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });
        mountSurfaceDecal('shack_sign_face_back', signBoard, matSignDecal, [0.80 * S, 0.36 * S], {
            face: '-z', surfaceOffset: 0.008 * S, parent: animGroup
        });
    }

    // 11. Plinth-Clamped Wasteland Props (Side Oil Drum, Supply Crate, Rear Rain Cistern & Sandbags)
    const maxPropX = L.plinthW * 0.5 - 0.32 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.32 * S;

    // Right-side Rusted Oil Drum + Crate (clamped strictly inside plinth)
    const rBarrel = 0.23 * S;
    const barrelH = 0.76 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [rBarrel, 0], [rBarrel, 0.22 * S], [rBarrel * 1.07, 0.24 * S], [rBarrel * 1.07, 0.27 * S],
        [rBarrel, 0.29 * S], [rBarrel, 0.49 * S], [rBarrel * 1.07, 0.51 * S], [rBarrel * 1.07, 0.54 * S],
        [rBarrel, 0.56 * S], [rBarrel, barrelH], [0, barrelH]
    ], 16);
    const drumX = Math.min(L.wallW * 0.5 + 0.32 * S, maxPropX);
    const drumZ = Math.min(L.wallCenterZ + 0.72 * S, maxPropZ);
    const oilDrum = markNamedPart(makeMesh('shack_oil_drum', barrelGeo, matRust));
    oilDrum.position.set(drumX, L.plinthH - 0.015 * S, drumZ);
    animGroup.add(oilDrum);
    barrelGeo.dispose();

    const crateX = Math.max(-(L.wallW * 0.5 + 0.30 * S), -maxPropX);
    const crateZ = Math.min(L.wallCenterZ + 0.62 * S, maxPropZ);
    const supplyCrate = makeMesh(
        'shack_supply_crate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.48 * S, 0.52 * S, 0.03 * S, 2, 2.5)),
        matTimber
    );
    supplyCrate.position.set(crateX, L.plinthH + 0.22 * S, crateZ);
    supplyCrate.rotation.y = 0.14;
    animGroup.add(supplyCrate);

    // Rear Rainwater Cistern Drum + Stand + Eaves Downpipe (Back-3/4 Polish)
    const rCistern = 0.26 * S;
    const cisternH = 0.88 * S;
    const cisternX = -L.wallW * 0.24;
    const cisternZ = Math.max(L.backWallZ - 0.34 * S, -maxPropZ);
    const cisternStand = makeMesh('shack_cistern_stand', makeRoundedBox(0.58 * S, 0.32 * S, 0.58 * S, 0.03 * S, 1, 2.5), matTimberDark);
    cisternStand.position.set(cisternX, L.plinthH + 0.15 * S, cisternZ);
    const cisternGeo = makeLatheProfile([
        [0, 0], [rCistern, 0], [rCistern, cisternH * 0.88], [rCistern * 0.92, cisternH], [0, cisternH]
    ], 16);
    const cisternDrum = markNamedPart(makeMesh('shack_rain_cistern', cisternGeo, matSheet));
    cisternDrum.position.set(cisternX, L.plinthH + 0.30 * S, cisternZ);
    animGroup.add(cisternStand, cisternDrum);
    cisternGeo.dispose();

    makeStrutBetween(
        'shack_rain_downpipe',
        [cisternX, L.plinthH + 0.30 * S + cisternH - 0.04 * S, cisternZ],
        [cisternX, L.roofBaseY + 0.04 * S, L.backWallZ - 0.10 * S],
        0.034 * S,
        matSteel,
        { parent: animGroup, embed: 0.03 * S }
    );

    // Front-Left Sandbag Cluster (Clamped Inside Plinth)
    const bagGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.55, scaleY: 0.65, scaleZ: 0.95 });
    const bagBaseX = Math.max(-L.wallW * 0.42, -maxPropX + 0.12 * S);
    const bagBaseZ = Math.min(L.frontWallZ + 0.62 * S, maxPropZ);
    for (const [bi, dx, dy, dz, ry] of [
        [1, 0, 0.11 * S, 0, 0.18],
        [2, 0.34 * S, 0.11 * S, 0.04 * S, -0.12],
        [3, 0.16 * S, 0.25 * S, 0.01 * S, 0.05]
    ]) {
        const bag = makeMesh(`shack_sandbag_${bi}`, bagGeo, matTarp);
        bag.position.set(bagBaseX + dx, L.plinthH + dy, bagBaseZ + dz);
        bag.rotation.y = ry;
        animGroup.add(bag);
    }
    bagGeo.dispose();

    // 12. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH + 0.12 * S, L.frontWallZ + 0.78 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, roofPeakY, L.wallCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [1.06 * S, L.wallBaseY + 0.72 * S, L.frontWallZ + 0.10 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(plinth, { name: 'col_shack_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([wallMesh, roofMesh], { name: 'col_shack_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });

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