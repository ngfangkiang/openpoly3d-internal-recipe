// Asset: medieval_castle_watchtower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Tapered ashlar stone shaft, corbelled machicolation deck, 3 roof silhouettes, asymmetric bartizan turret & skinned banner.

export const meta = {
    id: 'medieval_castle_watchtower',
    name: 'Medieval Castle Watchtower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'crenellated_parapet'],
    sceneTags: ['building', 'tower', 'watchtower', 'castle', 'medieval', 'fortress', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_royal', options: ['granite_royal', 'sandstone_crimson', 'obsidian_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        roofStyle: { type: 'select', group: 'structure', default: 'conical_spire', options: ['conical_spire', 'open_battlement', 'belfry_cap'] },
        hasSideTurretAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Spire Watchtower', values: { colorway: 'granite_royal', accentColor: '', floors: 3, roofStyle: 'conical_spire', hasSideTurretAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Battlement', values: { colorway: 'granite_royal', accentColor: '', floors: 2, roofStyle: 'open_battlement', hasSideTurretAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Keep', values: { colorway: 'sandstone_crimson', accentColor: '', floors: 4, roofStyle: 'conical_spire', hasSideTurretAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Belfry', values: { colorway: 'obsidian_emerald', accentColor: '#FF9E2C', floors: 3, roofStyle: 'belfry_cap', hasSideTurretAndBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Beacon Signal Tower', values: { colorway: 'sandstone_crimson', accentColor: '#FF9E2C', floors: 3, roofStyle: 'open_battlement', hasSideTurretAndBanner: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'medieval_stone_gatehouse', 'medieval_banner_stand', 'medieval_wooden_palisade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeBonePivot, registerJoint,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_royal', 'sandstone_crimson', 'obsidian_emerald'], 'granite_royal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 2, 4, 3);
    const roofStyle = pick(options.roofStyle, ['conical_spire', 'open_battlement', 'belfry_cap'], 'conical_spire');
    const hasSideTurretAndBanner = options.hasSideTurretAndBanner !== undefined ? Boolean(options.hasSideTurretAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, roofStyle, hasSideTurretAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_royal: { stone: '#7C8490', stoneTrim: '#5E6672', roof: '#2E548A', timber: '#7A5130', cloth: '#2F6FD6', brass: '#D8A648', glow: '#FF9E2C' },
        sandstone_crimson: { stone: '#B9A68B', stoneTrim: '#8E7C64', roof: '#96323E', timber: '#684124', cloth: '#C93B4B', brass: '#DFB054', glow: '#FF9E2C' },
        obsidian_emerald: { stone: '#545B66', stoneTrim: '#3C424C', roof: '#28664A', timber: '#5A3A22', cloth: '#3B8C5A', brass: '#D4A24C', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_royal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const floorH = 1.68 * S;
    const shaftH = floors * floorH + 0.36 * S;
    const wallTaper = 0.90;
    const shaftW = 2.65 * S;
    const shaftD = 2.65 * S;
    const shaftTopW = shaftW * wallTaper;
    const shaftTopD = shaftD * wallTaper;
    const plinthH = 0.28 * S;
    const collarH = 0.24 * S;
    const shaftBaseY = plinthH + collarH - 0.03 * S;
    const corbelH = 0.34 * S;
    const corbelW = shaftTopW + 0.64 * S;
    const corbelD = shaftTopD + 0.64 * S;
    const parapetDeckY = shaftBaseY + shaftH + corbelH - 0.04 * S;
    const merlonH = 0.54 * S;
    const spireH = 2.25 * S;
    const belfryPostH = 1.18 * S;
    const belfryPitchH = 1.05 * S;

    const L = strictLayout({
        S, floors, wallTaper,
        plinthW: 3.95 * S, plinthH, plinthD: 3.95 * S,
        collarW: 3.16 * S, collarH, collarD: 3.16 * S,
        shaftW, shaftD, shaftH, shaftTopW, shaftTopD, shaftBaseY, floorH,
        corbelW, corbelH, corbelD, parapetDeckY, merlonH,
        spireH, belfryPostH, belfryPitchH,
        rSpireBase: corbelW * 0.46,
        rTurret: 0.46 * S,
        rBrazier: 0.42 * S,
        rBell: 0.24 * S
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset });
    const matStoneTrim = makeMat('mat_tower_trim', 'secondary_trim', { color: pal.stoneTrim, roughness: 0.84, metalness: 0.03, microKind: 'stone' });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_tower_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGrass = makeMat('mat_tower_grass', 'primary_surface', { color: '#56A846', roughness: 0.85, metalness: 0.02 });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const heraldryMat = makeCanvasDecal('mat_tower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneTrim, primaryColor: pal.brass, accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_royal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.stoneTrim);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_cloth) matByName.mat_tower_cloth.color.set(p.cloth);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.20);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    const wallHalfAtY = (y, baseSize) => {
        const t = Math.max(0, Math.min(1, (y - L.shaftBaseY) / L.shaftH));
        return baseSize * 0.5 * (1 - (1 - L.wallTaper) * t);
    };
    const wallSlopeX = Math.atan2(L.shaftW * 0.5 * (1 - L.wallTaper), L.shaftH);
    const wallSlopeZ = Math.atan2(L.shaftD * 0.5 * (1 - L.wallTaper), L.shaftH);

    // 1. Stepped Plinth, Entry Steps & Corner Moss Bushes
    const plinth = markNamedPart(makeMesh('tower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStoneTrim));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const collar = markNamedPart(makeMesh('tower_plinth_collar', makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.07 * S, 2, 2.45, 0.96), matStone));
    collar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.02 * S, 0);
    animGroup.add(collar);

    const step1 = makeMesh('tower_entry_step_1', makeRoundedBox(1.26 * S, 0.13 * S, 0.42 * S, 0.03 * S, 1, 2.5), matStoneTrim);
    step1.position.set(0, L.plinthH + 0.055 * S, L.collarD * 0.5 + 0.16 * S);
    const step2 = makeMesh('tower_entry_step_2', makeRoundedBox(1.12 * S, 0.13 * S, 0.28 * S, 0.03 * S, 1, 2.5), matStone);
    step2.position.set(0, L.plinthH + 0.175 * S, L.collarD * 0.5 + 0.06 * S);
    animGroup.add(step1, step2);

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1 });
    for (const [bi, bx, bz, sc] of [
        [1, L.plinthW * 0.36, L.plinthD * 0.34, 1.0],
        [2, -L.plinthW * 0.37, L.plinthD * 0.32, 0.85],
        [3, -L.plinthW * 0.35, -L.plinthD * 0.35, 1.1]
    ]) {
        const bush = makeMesh(`tower_plinth_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.14 * S * sc, bz);
        bush.scale.setScalar(sc);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 2. Tapered Ashlar Stone Shaft, Dado Base, Stringcourses & Corner Quoins
    const shaft = markNamedPart(makeMesh('tower_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.12 * S, 2, 2.45, L.wallTaper), matStone));
    shaft.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const dadoH = 0.76 * S;
    const dado = makeMesh('tower_stone_dado', makeRoundedBox(L.shaftW + 0.16 * S, dadoH, L.shaftD + 0.16 * S, 0.08 * S, 2, 2.5, 0.90), matStoneTrim);
    dado.position.set(0, L.shaftBaseY + dadoH * 0.5, 0);
    animGroup.add(dado);

    for (let f = 1; f < L.floors; f++) {
        const bandY = L.shaftBaseY + f * L.floorH + 0.06 * S;
        const bw = wallHalfAtY(bandY, L.shaftW) * 2 + 0.16 * S;
        const bd = wallHalfAtY(bandY, L.shaftD) * 2 + 0.16 * S;
        const band = makeMesh(`tower_stringcourse_${f}`, bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.14 * S, bd, 0.03 * S, 1, 2.5)), matStoneTrim);
        band.position.set(0, bandY, 0);
        animGroup.add(band);
    }

    const quoinLongGeo = makeRoundedBox(0.42 * S, 0.24 * S, 0.26 * S, 0.03 * S, 1, 2.5);
    const quoinShortGeo = makeRoundedBox(0.26 * S, 0.24 * S, 0.42 * S, 0.03 * S, 1, 2.5);
    const quoinRows = L.floors * 2 + 1;
    for (let r = 0; r < quoinRows; r++) {
        const qy = L.shaftBaseY + 0.92 * S + r * ((L.shaftH - 1.15 * S) / Math.max(1, quoinRows - 1));
        const qhx = wallHalfAtY(qy, L.shaftW);
        const qhz = wallHalfAtY(qy, L.shaftD);
        const useLong = r % 2 === 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`quoin_${r}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, useLong ? quoinLongGeo : quoinShortGeo, matStoneTrim);
                q.position.set(sx * (qhx - 0.04 * S), qy, sz * (qhz - 0.04 * S));
                animGroup.add(q);
            }
        }
    }
    quoinLongGeo.dispose(); quoinShortGeo.dispose();

    // 3. Recessed Entry Doorway, Heraldic Lintel Plaque & Flanking Wall Sconce (+Z)
    const doorH = 1.48 * S;
    const doorW = 1.02 * S;
    const doorD = 0.28 * S;
    const doorRecess = 0.18 * S;
    const doorBotY = L.shaftBaseY + 0.04 * S;
    const zWallDoor = wallHalfAtY(doorBotY, L.shaftD);
    const doorCenterZ = zWallDoor + doorD * 0.5 - (doorD - doorRecess) + 0.04 * S;

    const doorFrame = markNamedPart(makeMesh('tower_door_frame', makeRecessedPanel(doorW, doorH, doorD, 0.11 * S, doorRecess, 0.025 * S), matStoneTrim));
    doorFrame.position.set(0, doorBotY + doorH * 0.5, doorCenterZ);
    animGroup.add(doorFrame);

    const doorPlank = makeMesh('tower_oak_door', makeRoundedBox(doorW - 0.24 * S, doorH - 0.20 * S, 0.07 * S, 0.02 * S, 1, 2.5), matTimber);
    doorPlank.position.set(0, doorBotY + doorH * 0.5, doorCenterZ - doorD * 0.5 + (doorD - doorRecess) + 0.03 * S);
    animGroup.add(doorPlank);

    const strapGeo = makeRoundedBox(doorW - 0.30 * S, 0.07 * S, 0.03 * S, 0.01 * S, 1, 2.6);
    for (const [si, sy] of [[1, doorBotY + 0.42 * S], [2, doorBotY + 1.06 * S]]) {
        const strap = makeMesh(`door_iron_strap_${si}`, strapGeo, matIron);
        strap.position.set(0, sy, doorPlank.position.z + 0.038 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const doorHandle = makeMesh('door_brass_pull', makeRoundedBox(0.08 * S, 0.12 * S, 0.06 * S, 0.02 * S, 1, 2.5), matBrass);
    doorHandle.position.set(-0.24 * S, doorBotY + 0.72 * S, doorPlank.position.z + 0.055 * S);
    animGroup.add(doorHandle);

    const lintelPlaque = markNamedPart(makeMesh('tower_lintel_plaque', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.34 * S, 0.26 * S, 0.03 * S, 2, 2.5)), matStoneTrim));
    lintelPlaque.position.set(0, doorBotY + doorH + 0.14 * S, doorCenterZ + 0.02 * S);
    animGroup.add(lintelPlaque);

    mountSurfaceDecal('tower_heraldry_crest', lintelPlaque, heraldryMat, [0.30 * S, 0.30 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Asymmetric Entrance Sconce Lantern (Left of Door)
    const sconceY = doorBotY + 1.18 * S;
    const sconceZ = wallHalfAtY(sconceY, L.shaftD);
    makeStrutBetween('entry_sconce_arm', [0.76 * S, sconceY, sconceZ - 0.04 * S], [0.76 * S, sconceY + 0.08 * S, sconceZ + 0.24 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const sconceCage = makeMesh('entry_sconce_cage', makeRoundedBox(0.18 * S, 0.26 * S, 0.18 * S, 0.03 * S, 1, 2.5), matIron);
    sconceCage.position.set(0.76 * S, sconceY + 0.16 * S, sconceZ + 0.24 * S);
    const sconceGlow = makeMesh('entry_sconce_glow', makeRoundedBox(0.12 * S, 0.18 * S, 0.12 * S, 0.03 * S, 1, 2.4), matGlow, false);
    sconceGlow.position.set(0.76 * S, sconceY + 0.16 * S, sconceZ + 0.24 * S);
    animGroup.add(sconceCage, sconceGlow);

    // 4. Recessed Arrow-Slit Embrasures on All 4 Faces (Upper Floors)
    const slitFrameGeo = makeRecessedPanel(0.46 * S, 0.86 * S, 0.20 * S, 0.09 * S, 0.12 * S, 0.018 * S);
    const slitGlassGeo = makeRoundedBox(0.22 * S, 0.62 * S, 0.05 * S, 0.01 * S, 1, 2.6);
    const slitSillGeo = makeRoundedBox(0.56 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    for (let f = 1; f < L.floors; f++) {
        const sy = L.shaftBaseY + f * L.floorH + 0.84 * S;
        const hx = wallHalfAtY(sy, L.shaftW);
        const hz = wallHalfAtY(sy, L.shaftD);
        const faces = [
            { tag: 'f', x: 0, z: hz + 0.04 * S, ry: 0, tilt: -wallSlopeZ, nx: 0, nz: 1 },
            { tag: 'b', x: 0, z: -(hz + 0.04 * S), ry: Math.PI, tilt: -wallSlopeZ, nx: 0, nz: -1 },
            { tag: 'l', x: hx + 0.04 * S, z: 0, ry: Math.PI * 0.5, tilt: -wallSlopeX, nx: 1, nz: 0 },
            { tag: 'r', x: -(hx + 0.04 * S), z: 0, ry: -Math.PI * 0.5, tilt: -wallSlopeX, nx: -1, nz: 0 }
        ];
        for (const fc of faces) {
            if (hasSideTurretAndBanner && fc.tag === 'l' && f === L.floors - 1) continue;
            const sf = makeMesh(`arrow_slit_frame_${f}_${fc.tag}`, slitFrameGeo, matStoneTrim);
            sf.position.set(fc.x, sy, fc.z);
            sf.rotation.set(0, fc.ry, 0);
            sf.rotateX(fc.tilt);
            const sg = makeMesh(`arrow_slit_glow_${f}_${fc.tag}`, slitGlassGeo, matGlow, false);
            sg.position.set(fc.x + fc.nx * 0.015 * S, sy, fc.z + fc.nz * 0.015 * S);
            sg.rotation.set(0, fc.ry, 0);
            sg.rotateX(fc.tilt);
            const ss = makeMesh(`arrow_slit_sill_${f}_${fc.tag}`, slitSillGeo, matStoneTrim);
            ss.position.set(fc.x + fc.nx * 0.04 * S, sy - 0.45 * S, fc.z + fc.nz * 0.04 * S);
            ss.rotation.y = fc.ry;
            animGroup.add(sf, sg, ss);
        }
    }
    slitFrameGeo.dispose(); slitGlassGeo.dispose(); slitSillGeo.dispose();

    // 5. Corbelled Machicolation Deck, Corbel Brackets & Crenellated Battlements
    const corbelDeck = markNamedPart(makeMesh('tower_corbel_deck', makeRoundedBox(L.corbelW, L.corbelH, L.corbelD, 0.07 * S, 2, 2.45, 1.12), matStone));
    corbelDeck.position.set(0, L.shaftBaseY + L.shaftH + L.corbelH * 0.5 - 0.04 * S, 0);
    animGroup.add(corbelDeck);

    const corbelGeo = makeRoundedBox(0.20 * S, 0.34 * S, 0.28 * S, 0.03 * S, 1, 2.5);
    const corbelY = L.shaftBaseY + L.shaftH - 0.14 * S;
    const cOffsets = [-0.82 * S, -0.28 * S, 0.28 * S, 0.82 * S];
    for (const [ci, co] of cOffsets.entries()) {
        for (const sgn of [-1, 1]) {
            const czMesh = makeMesh(`corbel_z_${sgn > 0 ? 'f' : 'b'}_${ci}`, corbelGeo, matStoneTrim);
            czMesh.position.set(co, corbelY, sgn * (L.shaftTopD * 0.5 + 0.08 * S));
            const cxMesh = makeMesh(`corbel_x_${sgn > 0 ? 'l' : 'r'}_${ci}`, corbelGeo, matStoneTrim);
            cxMesh.position.set(sgn * (L.shaftTopW * 0.5 + 0.08 * S), corbelY, co);
            cxMesh.rotation.y = Math.PI * 0.5;
            animGroup.add(czMesh, cxMesh);
        }
    }
    corbelGeo.dispose();

    const parapetFloor = makeMesh('tower_parapet_floor', makeRoundedBox(L.corbelW - 0.36 * S, 0.08 * S, L.corbelD - 0.36 * S, 0.02 * S, 1, 2.5), matStoneTrim);
    parapetFloor.position.set(0, L.parapetDeckY + 0.02 * S, 0);
    const hatchDeck = makeMesh('parapet_trapdoor', makeRoundedBox(0.66 * S, 0.07 * S, 0.66 * S, 0.02 * S, 1, 2.5), matTimber);
    hatchDeck.position.set(-0.54 * S, L.parapetDeckY + 0.08 * S, -0.52 * S);
    const hatchRing = makeMesh('parapet_trapdoor_ring', makeRoundedBox(0.14 * S, 0.04 * S, 0.14 * S, 0.01 * S, 1, 2.6), matIron);
    hatchRing.position.set(-0.54 * S, L.parapetDeckY + 0.125 * S, -0.34 * S);
    animGroup.add(parapetFloor, hatchDeck, hatchRing);

    const crownGroup = makeGroup('tower_crown_group');
    animGroup.add(crownGroup);

    const cornerMerlonGeo = makeRoundedBox(0.66 * S, L.merlonH, 0.66 * S, 0.04 * S, 1, 2.5);
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.11 * S, 0.74 * S, 0.03 * S, 1, 2.5));
    const midMerlonGeo = makeRoundedBox(0.62 * S, L.merlonH, 0.38 * S, 0.04 * S, 1, 2.5);
    const midCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.70 * S, 0.11 * S, 0.46 * S, 0.03 * S, 1, 2.5));
    const mHalfW = L.corbelW * 0.5 - 0.24 * S;
    const mHalfD = L.corbelD * 0.5 - 0.24 * S;
    const mY = L.parapetDeckY + L.merlonH * 0.5 - 0.02 * S;
    const capY = L.parapetDeckY + L.merlonH + 0.03 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cm = makeMesh(`merlon_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerMerlonGeo, matStone);
            cm.position.set(sx * mHalfW, mY, sz * mHalfD);
            const cc = makeMesh(`merlon_corner_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matStoneTrim);
            cc.position.set(sx * mHalfW, capY, sz * mHalfD);
            crownGroup.add(cm, cc);
        }
    }
    for (const [mi, mx, mz, ry] of [
        [1, 0, mHalfD + 0.06 * S, 0],
        [2, 0, -(mHalfD + 0.06 * S), 0],
        [3, mHalfW + 0.06 * S, 0, Math.PI * 0.5],
        [4, -(mHalfW + 0.06 * S), 0, Math.PI * 0.5]
    ]) {
        const mm = makeMesh(`merlon_mid_${mi}`, midMerlonGeo, matStone);
        mm.position.set(mx, mY, mz);
        mm.rotation.y = ry;
        const mc = makeMesh(`merlon_mid_cap_${mi}`, midCapGeo, matStoneTrim);
        mc.position.set(mx, capY, mz);
        mc.rotation.y = ry;
        crownGroup.add(mm, mc);
    }
    cornerMerlonGeo.dispose(); cornerCapGeo.dispose(); midMerlonGeo.dispose(); midCapGeo.dispose();

    // 6. Three Structural Roof / Crown Variants
    let roofMountY = L.parapetDeckY + L.merlonH + 0.12 * S;
    let emitterPos = [0, L.parapetDeckY + 0.72 * S, 0];

    if (roofStyle === 'conical_spire') {
        const postH = 0.72 * S;
        const postGeo = makeRoundedBox(0.20 * S, postH, 0.20 * S, 0.03 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const p = makeMesh(`spire_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
                p.position.set(sx * (L.corbelW * 0.30), L.parapetDeckY + postH * 0.5, sz * (L.corbelD * 0.30));
                crownGroup.add(p);
            }
        }
        postGeo.dispose();

        const spireBaseY = L.parapetDeckY + postH - 0.06 * S;
        const spirePts = [
            [0, 0],
            [L.rSpireBase * 1.08, 0],
            [L.rSpireBase * 1.02, 0.14 * S],
            [L.rSpireBase * 0.78, L.spireH * 0.34],
            [L.rSpireBase * 0.44, L.spireH * 0.68],
            [L.rSpireBase * 0.14, L.spireH * 0.94],
            [0, L.spireH]
        ];
        const spireMesh = markNamedPart(makeMesh('tower_conical_spire', makeLatheProfile(spirePts, 8, null, 28), matRoof));
        spireMesh.position.set(0, spireBaseY, 0);
        spireMesh.rotation.y = Math.PI / 8;
        crownGroup.add(spireMesh);

        const finialPts = [
            [0, 0], [0.14 * S, 0], [0.10 * S, 0.10 * S],
            [0.14 * S, 0.22 * S], [0.05 * S, 0.34 * S], [0.03 * S, 0.68 * S], [0, 0.74 * S]
        ];
        const finial = markNamedPart(makeMesh('tower_spire_finial', makeLatheProfile(finialPts, 10, null, 35), matBrass));
        finial.position.set(0, spireBaseY + L.spireH - 0.05 * S, 0);
        crownGroup.add(finial);

        const vanePts = [[0, 0], [0.46 * S, 0.06 * S], [0.34 * S, 0.14 * S], [0.46 * S, 0.22 * S], [0, 0.24 * S]];
        const vane = makeMesh('tower_weathervane', makeBeveledExtrude(vanePts, 0.04 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S }), matCloth);
        vane.position.set(0.02 * S, spireBaseY + L.spireH + 0.30 * S, 0);
        crownGroup.add(vane);

        const dormerBody = makeMesh('spire_dormer_body', makeRoundedBox(0.56 * S, 0.56 * S, 0.52 * S, 0.04 * S, 1, 2.5), matTimber);
        dormerBody.position.set(0, spireBaseY + 0.52 * S, L.rSpireBase * 0.62);
        const dormerGlass = makeMesh('spire_dormer_glow', makeRoundedBox(0.32 * S, 0.34 * S, 0.06 * S, 0.01 * S, 1, 2.6), matGlow, false);
        dormerGlass.position.set(0, spireBaseY + 0.52 * S, L.rSpireBase * 0.62 + 0.25 * S);
        const dormerRoof = makeMesh('spire_dormer_roof', makeFlaredRoof(0.72 * S, 0.32 * S, 0.68 * S, 0.08 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
        dormerRoof.position.set(0, spireBaseY + 0.76 * S, L.rSpireBase * 0.62 + 0.02 * S);
        crownGroup.add(dormerBody, dormerGlass, dormerRoof);

        roofMountY = spireBaseY + L.spireH + 0.68 * S;
        emitterPos = [0, spireBaseY + 0.52 * S, L.rSpireBase * 0.62 + 0.30 * S];
    } else if (roofStyle === 'belfry_cap') {
        const postGeo = makeRoundedBox(0.22 * S, L.belfryPostH, 0.22 * S, 0.03 * S, 1, 2.5);
        const pOffX = L.corbelW * 0.33;
        const pOffZ = L.corbelD * 0.33;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bp = makeMesh(`belfry_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
                bp.position.set(sx * pOffX, L.parapetDeckY + L.belfryPostH * 0.5, sz * pOffZ);
                crownGroup.add(bp);
                makeStrutBetween(`belfry_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * pOffX, L.parapetDeckY + L.belfryPostH * 0.55, sz * pOffZ],
                    [sx * (pOffX - 0.34 * S), L.parapetDeckY + L.belfryPostH - 0.06 * S, sz * pOffZ],
                    0.045 * S, matTimber, { parent: crownGroup, embed: 0.03 * S });
            }
        }
        postGeo.dispose();

        const belfryRoofY = L.parapetDeckY + L.belfryPostH - 0.06 * S;
        const belfryW = L.corbelW * 0.96;
        const belfryD = L.corbelD * 0.96;
        const belfryRoof = markNamedPart(makeMesh('tower_belfry_roof', makeFlaredRoof(belfryW, L.belfryPitchH, belfryD, 0.14 * S, 0.08 * S, { ridgeAxis: 'x' }), matRoof));
        belfryRoof.position.set(0, belfryRoofY, 0);
        crownGroup.add(belfryRoof);

        const gHalfD = belfryD * 0.36;
        const gPts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -gHalfD + (k / 6) * gHalfD * 2;
            const gy = evalFlaredRoofY(belfryW * 0.36, gz, belfryW, L.belfryPitchH, belfryD, 0.08 * S, 'x') + 0.03 * S;
            gPts.push([gz, gy]);
        }
        gPts.push([gHalfD, -0.02 * S]);
        const belfryGableGeo = makeBeveledExtrude(gPts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const bg = makeMesh(`belfry_gable_${sgn > 0 ? 'l' : 'r'}`, belfryGableGeo, matTimber);
            bg.position.set(sgn * (belfryW * 0.34), belfryRoofY, 0);
            crownGroup.add(bg);
        }
        belfryGableGeo.dispose();

        const ridgeBeam = makeMesh('belfry_ridge_beam', makeRoundedBox(belfryW + 0.14 * S, 0.18 * S, 0.20 * S, 0.03 * S, 1, 2.5), matTimber);
        ridgeBeam.position.set(0, belfryRoofY + L.belfryPitchH + 0.05 * S, 0);
        crownGroup.add(ridgeBeam);

        const bellPts = [
            [0, 0], [L.rBell * 1.15, 0], [L.rBell * 1.05, 0.10 * S],
            [L.rBell * 0.72, 0.32 * S], [L.rBell * 0.56, 0.44 * S], [0, 0.48 * S]
        ];
        const bell = markNamedPart(makeMesh('belfry_watch_bell', makeLatheProfile(bellPts, 12, null, 35), matBrass));
        bell.position.set(0, L.parapetDeckY + 0.46 * S, 0);
        crownGroup.add(bell);
        makeStrutBetween('belfry_bell_hanger', [0, L.parapetDeckY + 0.90 * S, 0], [0, belfryRoofY + L.belfryPitchH * 0.75, 0], 0.035 * S, matIron, { parent: crownGroup, embed: 0.04 * S });

        const belfryLantern = makeMesh('belfry_lantern_glow', makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.04 * S, 1, 2.4), matGlow, false);
        belfryLantern.position.set(0, L.parapetDeckY + 0.22 * S, L.corbelD * 0.22);
        crownGroup.add(belfryLantern);

        roofMountY = belfryRoofY + L.belfryPitchH + 0.16 * S;
        emitterPos = [0, L.parapetDeckY + 0.22 * S, L.corbelD * 0.22];
    } else {
        // Open Battlement with Signal Brazier & Supply Chest
        const brazierPts = [
            [0, 0], [L.rBrazier * 0.52, 0], [L.rBrazier * 0.96, 0.24 * S],
            [L.rBrazier * 1.05, 0.34 * S], [L.rBrazier * 0.85, 0.36 * S], [0, 0.26 * S]
        ];
        const brazier = markNamedPart(makeMesh('battlement_brazier_bowl', makeLatheProfile(brazierPts, 10, null, 30), matIron));
        brazier.position.set(0, L.parapetDeckY + 0.26 * S, 0);
        crownGroup.add(brazier);

        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
            makeStrutBetween(`brazier_leg_${k + 1}`,
                [Math.cos(ang) * L.rBrazier * 0.72, L.parapetDeckY + 0.02 * S, Math.sin(ang) * L.rBrazier * 0.72],
                [Math.cos(ang) * L.rBrazier * 0.42, L.parapetDeckY + 0.36 * S, Math.sin(ang) * L.rBrazier * 0.42],
                0.04 * S, matIron, { parent: crownGroup, embed: 0.03 * S });
        }

        const emberCore = markNamedPart(makeMesh('battlement_brazier_embers', makeSmoothBlob(L.rBrazier * 0.68, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0 }), matGlow, false));
        emberCore.position.set(0, L.parapetDeckY + 0.58 * S, 0);
        const flameTip = makeMesh('battlement_brazier_flame', makeSmoothBlob(L.rBrazier * 0.36, { wSeg: 8, hSeg: 8, amp: 0.18, scaleX: 0.75, scaleY: 1.35, scaleZ: 0.75 }), matGlow, false);
        flameTip.position.set(0, L.parapetDeckY + 0.84 * S, 0);
        crownGroup.add(emberCore, flameTip);

        const deckCrate = makeMesh('battlement_ammo_crate', makeRoundedBox(0.56 * S, 0.36 * S, 0.40 * S, 0.03 * S, 1, 2.5), matTimber);
        deckCrate.position.set(0.66 * S, L.parapetDeckY + 0.22 * S, -0.56 * S);
        deckCrate.rotation.y = 0.22;
        crownGroup.add(deckCrate);

        roofMountY = L.parapetDeckY + 1.08 * S;
        emitterPos = [0, L.parapetDeckY + 0.84 * S, 0];
    }

    // 7. Hero Asymmetry: Cantilevered Side Bartizan Turret (+X), Skinned Heraldic Banner (-X) & Rear Hoist (-Z)
    if (hasSideTurretAndBanner) {
        const turY = L.shaftBaseY + L.shaftH - 1.32 * S;
        const turX = wallHalfAtY(turY, L.shaftW) + L.rTurret * 0.52;

        const corbelConePts = [
            [0, 0], [0.08 * S, 0.04 * S], [L.rTurret * 0.56, 0.34 * S],
            [L.rTurret * 0.98, 0.68 * S], [L.rTurret * 1.04, 0.78 * S], [0, 0.78 * S]
        ];
        const turCorbel = makeMesh('bartizan_corbel_cone', makeLatheProfile(corbelConePts, 10, null, 30), matStoneTrim);
        turCorbel.position.set(turX, turY - 0.76 * S, 0);

        const turDrumPts = [
            [0, 0], [L.rTurret, 0], [L.rTurret * 1.03, 1.12 * S], [0, 1.12 * S]
        ];
        const turDrum = markNamedPart(makeMesh('bartizan_turret_drum', makeLatheProfile(turDrumPts, 10, null, 30), matStone));
        turDrum.position.set(turX, turY, 0);

        const turCapPts = [
            [0, 0], [L.rTurret * 1.24, 0], [L.rTurret * 0.85, 0.36 * S],
            [L.rTurret * 0.35, 0.82 * S], [0, 1.12 * S]
        ];
        const turCap = makeMesh('bartizan_turret_cap', makeLatheProfile(turCapPts, 8, null, 28), matRoof);
        turCap.position.set(turX, turY + 1.08 * S, 0);

        const turFinial = makeMesh('bartizan_finial', makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
        turFinial.position.set(turX, turY + 2.22 * S, 0);

        const turSlit = makeMesh('bartizan_slit_glow', makeRoundedBox(0.10 * S, 0.38 * S, 0.16 * S, 0.02 * S, 1, 2.5), matGlow, false);
        turSlit.position.set(turX + L.rTurret * 0.94, turY + 0.56 * S, 0);
        animGroup.add(turCorbel, turDrum, turCap, turFinial, turSlit);

        // Skinned Heraldic Banner on -X Wall
        const banY = L.shaftBaseY + L.shaftH - 0.54 * S;
        const banX = -(wallHalfAtY(banY, L.shaftW) + 0.18 * S);
        makeStrutBetween('banner_pole_rod', [banX + 0.24 * S, banY, -0.44 * S], [banX - 0.12 * S, banY, -0.44 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('banner_pole_cross', [banX - 0.06 * S, banY, -0.48 * S], [banX - 0.06 * S, banY, 0.48 * S], 0.024 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const flagPivot = makeBonePivot('flag_pivot', animGroup, [banX - 0.06 * S, banY - 0.02 * S, 0], {
            role: 'cloth_anchor', kind: 'skinned_bone', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
        });
        const bannerGeo = makeSubdividedSheet(0.76 * S, 1.38 * S, 0.03 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.05 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        bannerGeo.rotateY(-Math.PI * 0.5);
        const bannerRig = bindAutoSkinByAxis('tower_heraldic_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
        });
        for (const bone of bannerRig.bones) {
            registerJoint(bone, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-18, 18] } });
        }

        // Rear Supply Hoist & Ground Crate (-Z Back-3/4 Polish)
        const hoistY = L.shaftBaseY + L.shaftH - 0.42 * S;
        const hoistZ = -wallHalfAtY(hoistY, L.shaftD);
        makeStrutBetween('rear_hoist_beam', [0.58 * S, hoistY, hoistZ + 0.16 * S], [0.58 * S, hoistY, hoistZ - 0.68 * S], 0.065 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('rear_hoist_brace', [0.58 * S, hoistY - 0.52 * S, hoistZ + 0.04 * S], [0.58 * S, hoistY - 0.04 * S, hoistZ - 0.48 * S], 0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        const rearCrate = makeMesh('rear_supply_crate', makeRoundedBox(0.56 * S, 0.48 * S, 0.56 * S, 0.04 * S, 1, 2.5), matTimber);
        rearCrate.position.set(0.68 * S, L.plinthH + 0.22 * S, -(L.collarD * 0.5 + 0.14 * S));
        rearCrate.rotation.y = -0.18;
        animGroup.add(rearCrate);
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.collarD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, L.parapetDeckY + 0.06 * S, L.corbelD * 0.40], [0, 0, 0], { accepts: ['prop_small', 'vfx_muzzle'] });
    addSocket('vfx_emitter', animGroup, emitterPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(plinth, { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, corbelDeck], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(crownGroup, { name: 'col_tower_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}