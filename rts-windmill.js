// Asset: rts_windmill | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Direction: vinyl_chibi miniature RTS diorama
// Blueprint: Stepped stone/turf plinth -> tapered octagonal stone-plaster tower -> gallery & conical roof -> 4-blade rotor_pivot -> optional grain annex & faction banner.

export const meta = {
    id: 'rts_windmill',
    name: 'RTS Grain Windmill',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_blades', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'windmill', 'building', 'economy', 'resource', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_faction', options: ['azure_faction', 'crimson_keep', 'emerald_vale'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.8, step: 0.3 },
        bladeSpan: { type: 'number', group: 'proportion', default: 2.35, min: 1.9, max: 2.8, step: 0.15 },
        hasGrainAnnex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure RTS Mill', values: { colorway: 'azure_faction', accentColor: '', towerHeight: 4.8, bladeSpan: 2.35, hasGrainAnnex: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Mill', values: { colorway: 'emerald_vale', accentColor: '', towerHeight: 4.0, bladeSpan: 1.9, hasGrainAnnex: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Grand Mill', values: { colorway: 'crimson_keep', accentColor: '', towerHeight: 5.8, bladeSpan: 2.8, hasGrainAnnex: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Mill', values: { colorway: 'azure_faction', accentColor: '#FF9E2C', towerHeight: 4.8, bladeSpan: 2.5, hasGrainAnnex: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Frontier Mill', values: { colorway: 'crimson_keep', accentColor: '#00E5FF', towerHeight: 5.2, bladeSpan: 2.65, hasGrainAnnex: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_barracks', 'rts_watchtower', 'rts_grain_silo', 'rts_lumber_mill'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
        makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, inferWorldTerrainRoleProfile,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_faction', 'crimson_keep', 'emerald_vale'], 'azure_faction');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.0, 5.8, 4.8);
    const bladeSpan = clamp(options.bladeSpan, 1.9, 2.8, 2.35);
    const hasGrainAnnex = options.hasGrainAnnex !== undefined ? Boolean(options.hasGrainAnnex) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, bladeSpan, hasGrainAnnex, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_faction: { faction: '#2F6FD6', roof: '#2D4E7E', plaster: '#F0E6D6', timber: '#6E4726', stone: '#78808C', sail: '#FAF2E1', glow: '#FF9E2C' },
        crimson_keep: { faction: '#C93B4B', roof: '#8B303A', plaster: '#F2E8DC', timber: '#5C3820', stone: '#6E737D', sail: '#F8EFE0', glow: '#FF9E2C' },
        emerald_vale: { faction: '#3B8C5A', roof: '#2E6648', plaster: '#EDE8D8', timber: '#644225', stone: '#707A74', sail: '#F7F2E2', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_faction;
    const glowHex = resolveHex(accentColor, pal.glow);

    const towerH = towerHeight * S;
    const plinthH = 0.28 * S;
    const baseY = plinthH + 0.04 * S;
    const dadoH = towerH * 0.28;
    const shaftH = towerH * 0.56;
    const roofBaseY = baseY + dadoH + shaftH;
    const capH = 1.68 * S;
    const rotorY = roofBaseY + capH * 0.40;
    const rBot = 1.36 * S;
    const rMid = 1.24 * S;
    const rTop = 0.94 * S;
    const rRoof = 1.38 * S;

    const L = strictLayout({
        S,
        plinthW: (hasGrainAnnex ? 5.25 : 4.25) * S,
        plinthH,
        plinthD: 4.35 * S,
        turfH: 0.06 * S,
        baseY,
        towerH,
        dadoH,
        shaftH,
        roofBaseY,
        capH,
        rBot,
        rMid,
        rTop,
        rRoof,
        rotorY,
        rotorZ: rRoof + 0.36 * S,
        bladeSpan: bladeSpan * S,
        rHub: 0.24 * S,
        hasGrainAnnex: hasGrainAnnex ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_mill_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matPlaster = makeMat('mat_mill_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matTimber = makeMat('mat_mill_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02 });
    const matRoof = makeMat('mat_mill_roof', 'primary_surface', { color: pal.roof, roughness: 0.54, metalness: 0.06, microKind: 'roof_tiles' });
    const matFaction = makeMat('mat_mill_faction', 'cloth_accent', { color: pal.faction, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matSail = makeMat('mat_mill_sail', 'cloth_accent', { color: pal.sail, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_mill_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_mill_iron', 'metal_hardware', { color: '#383F48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matGrass = makeMat('mat_mill_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matWheat = makeMat('mat_mill_wheat', 'secondary_trim', { color: '#E2C285', roughness: 0.80, metalness: 0.02, microKind: 'woven_basket' });
    const matGlow = makeMat('mat_mill_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_faction;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mill_roof) matByName.mat_mill_roof.color.set(p.roof);
        if (matByName.mat_mill_faction) matByName.mat_mill_faction.color.set(p.faction);
        if (matByName.mat_mill_plaster) matByName.mat_mill_plaster.color.set(p.plaster);
        if (matByName.mat_mill_timber) matByName.mat_mill_timber.color.set(p.timber);
        if (matByName.mat_mill_stone) matByName.mat_mill_stone.color.set(p.stone);
        if (matByName.mat_mill_glow) {
            matByName.mat_mill_glow.color.set(g);
            setDayEmissive(matByName.mat_mill_glow, g, 0.22);
            setNightEmissive(matByName.mat_mill_glow, g, 1.50);
        }
    });

    const towerGroup = makeGroup('mill_tower_group');
    animGroup.add(towerGroup);

    // 1. Stepped Stone & Turf Diorama Plinth
    const plinthShiftX = hasGrainAnnex ? 0.35 * S : 0;
    const plinth = markNamedPart(makeMesh('mill_stone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, L.smoothness), matStone));
    plinth.position.set(plinthShiftX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfPad = makeMesh('mill_turf_pad', makeRoundedBox(L.plinthW - 0.28 * S, L.turfH, L.plinthD - 0.28 * S, 0.03 * S, 2, 2.5), matGrass);
    turfPad.position.set(plinthShiftX, L.plinthH + L.turfH * 0.5 - 0.01 * S, 0);
    animGroup.add(turfPad);

    const stepSlab = makeMesh('mill_entry_step', makeRoundedBox(1.22 * S, 0.14 * S, 0.56 * S, 0.03 * S, 2, 2.5), matStone);
    stepSlab.position.set(0, L.baseY + 0.05 * S, L.rBot + 0.20 * S);
    animGroup.add(stepSlab);

    // 2. Octagonal Stone Foundation + Tapered Plaster Mill Tower
    const segOct = 8;
    const dadoGeo = makeLatheProfile([
        [0, 0],
        [L.rBot + 0.08 * S, 0],
        [L.rBot + 0.06 * S, L.dadoH * 0.16],
        [L.rBot, L.dadoH * 0.22],
        [L.rMid, L.dadoH - 0.08 * S],
        [L.rMid + 0.09 * S, L.dadoH - 0.04 * S],
        [L.rMid + 0.09 * S, L.dadoH + 0.04 * S],
        [L.rMid - 0.02 * S, L.dadoH + 0.06 * S],
        [0, L.dadoH + 0.06 * S]
    ], segOct, null, 35);
    const dadoMesh = markNamedPart(makeMesh('mill_stone_dado', dadoGeo, matStone));
    dadoMesh.position.set(0, L.baseY - 0.02 * S, 0);
    dadoMesh.rotation.y = Math.PI / 8;
    towerGroup.add(dadoMesh);

    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rMid - 0.01 * S, 0],
        [L.rMid * 0.89 + L.rTop * 0.11, L.shaftH * 0.48],
        [L.rTop, L.shaftH],
        [0, L.shaftH]
    ], segOct, null, 35);
    const shaftMesh = markNamedPart(makeMesh('mill_plaster_shaft', shaftGeo, matPlaster));
    shaftMesh.position.set(0, L.baseY + L.dadoH, 0);
    shaftMesh.rotation.y = Math.PI / 8;
    towerGroup.add(shaftMesh);

    const midBandY = L.baseY + L.dadoH + L.shaftH * 0.48;
    const rMidBand = L.rMid * 0.89 + L.rTop * 0.11 + 0.045 * S;
    const midBandGeo = makeLatheProfile([
        [0, 0], [rMidBand, 0], [rMidBand + 0.03 * S, 0.04 * S], [rMidBand + 0.03 * S, 0.14 * S], [rMidBand, 0.18 * S], [0, 0.18 * S]
    ], segOct, null, 35);
    const midBandMesh = makeMesh('mill_timber_midband', midBandGeo, matTimber);
    midBandMesh.position.set(0, midBandY - 0.09 * S, 0);
    midBandMesh.rotation.y = Math.PI / 8;
    towerGroup.add(midBandMesh);

    // 8 Corner Timber Pilasters hugging the octagonal vertices
    const shaftTilt = Math.atan2(L.rMid - L.rTop, L.shaftH);
    const pilasterLen = Math.hypot(L.shaftH, L.rMid - L.rTop) + 0.08 * S;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, pilasterLen, 0.15 * S, 0.025 * S, 1, 2.6));
    for (let i = 0; i < 8; i++) {
        const ang = Math.PI / 8 + (i * Math.PI) / 4;
        const rAvg = (L.rMid + L.rTop) * 0.5 - 0.02 * S;
        const p = makeMesh(`mill_pilaster_${i + 1}`, pilasterGeo, matTimber);
        p.position.set(Math.sin(ang) * rAvg, L.baseY + L.dadoH + L.shaftH * 0.5, Math.cos(ang) * rAvg);
        p.rotation.y = ang;
        p.rotateX(-shaftTilt);
        towerGroup.add(p);
    }
    pilasterGeo.dispose();

    // 3. Upper Overhanging Timber Gallery Deck, Corbels & Balustrade
    const rGallery = L.rTop + 0.34 * S;
    const galleryGeo = makeLatheProfile([
        [0, 0],
        [L.rTop - 0.02 * S, 0],
        [rGallery, 0.14 * S],
        [rGallery + 0.04 * S, 0.22 * S],
        [rGallery + 0.04 * S, 0.32 * S],
        [0, 0.32 * S]
    ], segOct, null, 35);
    const galleryMesh = markNamedPart(makeMesh('mill_gallery_deck', galleryGeo, matTimber));
    galleryMesh.position.set(0, L.roofBaseY - 0.22 * S, 0);
    galleryMesh.rotation.y = Math.PI / 8;
    towerGroup.add(galleryMesh);

    const railPostGeo = makeRoundedBox(0.09 * S, 0.42 * S, 0.09 * S, 0.018 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = Math.PI / 8 + (i * Math.PI) / 4;
        const sinA = Math.sin(ang), cosA = Math.cos(ang);
        makeStrutBetween(
            `mill_corbel_${i + 1}`,
            [sinA * (L.rTop - 0.02 * S), L.roofBaseY - 0.56 * S, cosA * (L.rTop - 0.02 * S)],
            [sinA * (rGallery - 0.08 * S), L.roofBaseY - 0.12 * S, cosA * (rGallery - 0.08 * S)],
            0.048 * S, matTimber, { parent: towerGroup, embed: 0.03 * S }
        );
        const rp = makeMesh(`mill_rail_post_${i + 1}`, railPostGeo, matTimber);
        rp.position.set(sinA * (rGallery - 0.06 * S), L.roofBaseY + 0.26 * S, cosA * (rGallery - 0.06 * S));
        rp.rotation.y = ang;
        towerGroup.add(rp);

        const nextAng = Math.PI / 8 + ((i + 1) * Math.PI) / 4;
        const rRail = rGallery - 0.06 * S;
        makeStrutBetween(
            `mill_rail_top_${i + 1}`,
            [sinA * rRail, L.roofBaseY + 0.43 * S, cosA * rRail],
            [Math.sin(nextAng) * rRail, L.roofBaseY + 0.43 * S, Math.cos(nextAng) * rRail],
            0.032 * S, matTimber, { parent: towerGroup, embed: 0.02 * S }
        );
    }
    railPostGeo.dispose();

    // 4. Conical Flared Faction-Colored Cap Roof + Finial + Weathervane Pivot
    const capGeo = makeLatheProfile([
        [0, 0],
        [L.rRoof, 0],
        [L.rRoof + 0.05 * S, 0.06 * S],
        [L.rRoof * 0.94, 0.14 * S],
        [L.rRoof * 0.72, L.capH * 0.42],
        [L.rRoof * 0.44, L.capH * 0.74],
        [L.rRoof * 0.16, L.capH * 0.96],
        [0, L.capH]
    ], lodSeg(16, 12), null, 45);
    const capMesh = markNamedPart(makeMesh('mill_conical_roof', capGeo, matRoof));
    capMesh.position.set(0, L.roofBaseY + 0.06 * S, 0);
    towerGroup.add(capMesh);

    const finialBaseY = L.roofBaseY + 0.06 * S + L.capH;
    const finialGeo = makeLatheProfile([
        [0, -0.06 * S], [0.16 * S, -0.06 * S], [0.18 * S, 0.04 * S], [0.09 * S, 0.16 * S],
        [0.13 * S, 0.24 * S], [0.05 * S, 0.36 * S], [0, 0.42 * S]
    ], lodSeg(12, 8), null, 40);
    const finialMesh = makeMesh('mill_roof_finial', finialGeo, matBrass);
    finialMesh.position.set(0, finialBaseY, 0);
    towerGroup.add(finialMesh);

    const vanePivot = mountPivotAtLocal('weathervane_pivot', animGroup, [0, finialBaseY + 0.36 * S, 0], {
        role: 'wind_vane', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 0, spinAxis: 'y', swayAmpDeg: 14, swayHz: 0.35 }
    });
    const vaneBar = makeMesh('mill_vane_bar', makeRoundedBox(0.03 * S, 0.035 * S, 0.72 * S, 0.008 * S, 1, 2.5), matBrass);
    const vaneFlag = makeMesh('mill_vane_flag', makeRoundedBox(0.025 * S, 0.18 * S, 0.26 * S, 0.008 * S, 1, 2.5), matFaction);
    vaneFlag.position.set(0, 0.06 * S, -0.24 * S);
    const vaneTip = makeMesh('mill_vane_tip', makeRoundedBox(0.045 * S, 0.09 * S, 0.14 * S, 0.01 * S, 1, 2.5), matBrass);
    vaneTip.position.set(0, 0, 0.32 * S);
    vanePivot.add(vaneBar, vaneFlag, vaneTip);

    // 5. Front Nacelle Housing + Drive Shaft + Rotating 4-Blade Rotor Rig
    const nacelleMesh = markNamedPart(makeMesh('mill_rotor_nacelle', makeRoundedBox(0.68 * S, 0.62 * S, 1.05 * S, 0.06 * S, 2, 2.45), matTimber));
    nacelleMesh.position.set(0, L.rotorY, L.rRoof * 0.66);
    towerGroup.add(nacelleMesh);

    const nacelleHood = makeMesh('mill_nacelle_hood', makeRoundedBox(0.76 * S, 0.14 * S, 1.12 * S, 0.04 * S, 2, 2.4), matRoof);
    nacelleHood.position.set(0, L.rotorY + 0.32 * S, L.rRoof * 0.68);
    towerGroup.add(nacelleHood);

    const shaftAxleGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.18 * S], [0.11 * S, 0.22 * S], [0.11 * S, 0.56 * S], [0, 0.56 * S]
    ], lodSeg(12, 8), null, 40);
    const shaftAxle = makeMesh('mill_drive_axle', shaftAxleGeo, matIron);
    shaftAxle.position.set(0, L.rotorY, L.rotorZ - 0.52 * S);
    shaftAxle.rotation.x = Math.PI * 0.5;
    towerGroup.add(shaftAxle);

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.rotorZ], {
        role: 'windmill_rotor', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });

    const hubCapGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rHub, -0.14 * S], [L.rHub + 0.03 * S, 0.04 * S],
        [L.rHub * 0.88, 0.18 * S], [L.rHub * 0.52, 0.28 * S], [0, 0.30 * S]
    ], lodSeg(16, 10), null, 45);
    const hubCap = markNamedPart(makeMesh('mill_rotor_hub', hubCapGeo, matBrass));
    hubCap.rotation.x = Math.PI * 0.5;
    rotorPivot.add(hubCap);

    const hubSwirlMat = makeCanvasDecal('mat_mill_hub_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#383F48';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = w * 0.08;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.faction;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FAF2E1';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.38 });
    mountSurfaceDecal('mill_hub_medallion', hubCap, hubSwirlMat, [L.rHub * 1.15, L.rHub * 1.15], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: rotorPivot
    });

    const sparLen = L.bladeSpan;
    const sailLen = sparLen * 0.72;
    const sailW = 0.56 * S;
    const sparGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, sparLen, 0.10 * S, 0.02 * S, 1, 2.5));
    const clampGeo = makeRoundedBox(0.16 * S, 0.24 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    const rungGeo = makeRoundedBox(sailW + 0.10 * S, 0.055 * S, 0.045 * S, 0.01 * S, 1, 2.5);
    const sailGeo = makeSubdividedSheet(sailW, sailLen, 0.025 * S, {
        segX: 4, segY: 6, topWidthRatio: 1.06, bottomWidthRatio: 0.88,
        curveZ: 0.05 * S, pleatAmp: 0.012 * S, pleatCount: 3, centered: true
    });
    const sailTrimGeo = makeRoundedBox(sailW * 0.96, 0.16 * S, 0.042 * S, 0.01 * S, 1, 2.5);

    for (let b = 0; b < 4; b++) {
        const bladeArm = makeGroup(`mill_blade_arm_${b + 1}`);
        bladeArm.rotation.z = (b * Math.PI) / 2 + Math.PI / 4;
        rotorPivot.add(bladeArm);

        const spar = markNamedPart(makeMesh(`mill_blade_spar_${b + 1}`, sparGeo, matTimber));
        spar.position.set(0, sparLen * 0.5 + 0.06 * S, 0.02 * S);
        bladeArm.add(spar);

        const clampMesh = makeMesh(`mill_blade_clamp_${b + 1}`, clampGeo, matIron);
        clampMesh.position.set(0, 0.26 * S, 0.02 * S);
        bladeArm.add(clampMesh);

        const sailFrame = makeGroup(`mill_sail_frame_${b + 1}`);
        sailFrame.position.set(0.08 * S, sparLen * 0.58 + 0.06 * S, 0.03 * S);
        sailFrame.rotation.y = 0.24;
        bladeArm.add(sailFrame);

        const sail = markNamedPart(makeMesh(`mill_blade_sail_${b + 1}`, sailGeo, matSail));
        sail.position.set(sailW * 0.44, 0, -0.02 * S);
        sailFrame.add(sail);

        const trimStripe = makeMesh(`mill_sail_trim_${b + 1}`, sailTrimGeo, matFaction);
        trimStripe.position.set(sailW * 0.44, sailLen * 0.36, -0.01 * S);
        sailFrame.add(trimStripe);

        for (let r = 0; r < 3; r++) {
            const ry = -sailLen * 0.36 + r * (sailLen * 0.36);
            const rung = makeMesh(`mill_sail_rung_${b + 1}_${r + 1}`, rungGeo, matTimber);
            rung.position.set(sailW * 0.40, ry, 0.025 * S);
            sailFrame.add(rung);
        }
    }
    sparGeo.dispose(); clampGeo.dispose(); rungGeo.dispose(); sailGeo.dispose(); sailTrimGeo.dispose();

    // 6. Front Recessed Entry Door, Archway, Lantern & Heraldry Medallion
    const doorW = 1.02 * S, doorH = 1.56 * S, doorD = 0.26 * S;
    const doorFrame = markNamedPart(makeMesh('mill_front_door', makeRecessedPanel(doorW, doorH, doorD, 0.10 * S, 0.18 * S, 0.022 * S), matTimber));
    doorFrame.position.set(0, L.baseY + doorH * 0.5 + 0.02 * S, L.rBot - 0.04 * S);
    towerGroup.add(doorFrame);

    const doorLintel = makeMesh('mill_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.28 * S, 0.22 * S, 0.34 * S, 0.04 * S, 2, 2.5)), matStone);
    doorLintel.position.set(0, L.baseY + doorH + 0.10 * S, L.rBot - 0.02 * S);
    towerGroup.add(doorLintel);

    const doorRing = makeMesh('mill_door_handle', makeRoundedBox(0.11 * S, 0.14 * S, 0.06 * S, 0.02 * S, 1, 2.5), matBrass);
    doorRing.position.set(0.24 * S, L.baseY + doorH * 0.46, L.rBot + 0.04 * S);
    towerGroup.add(doorRing);

    const heraldryMat = makeCanvasDecal('mat_mill_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.faction });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('mill_lintel_crest', doorLintel, heraldryMat, [0.36 * S, 0.36 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.008 * S, parent: towerGroup
    });

    // Front Door Wall Lantern
    const lanX = -0.68 * S, lanY = L.baseY + 1.38 * S, lanZ = L.rBot - 0.08 * S;
    makeStrutBetween('mill_lantern_arm', [lanX, lanY + 0.14 * S, lanZ - 0.12 * S], [lanX, lanY + 0.14 * S, lanZ + 0.24 * S], 0.026 * S, matIron, { parent: towerGroup, embed: 0.03 * S });
    const lanCap = makeMesh('mill_lantern_cap', makeRoundedBox(0.22 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
    lanCap.position.set(lanX, lanY + 0.08 * S, lanZ + 0.20 * S);
    const lanCore = makeMesh('mill_lantern_glow', makeRoundedBox(0.15 * S, 0.22 * S, 0.15 * S, 0.02 * S, 1, 2.5), matGlow, false);
    lanCore.position.set(lanX, lanY - 0.05 * S, lanZ + 0.20 * S);
    const lanBase = makeMesh('mill_lantern_base', makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.02 * S, 1, 2.5), matIron);
    lanBase.position.set(lanX, lanY - 0.17 * S, lanZ + 0.20 * S);
    towerGroup.add(lanCap, lanCore, lanBase);

    // 7. Three Framed Glowing Windows (+X, -X, -Z for 4-view richness)
    const winY = L.baseY + L.dadoH + L.shaftH * 0.62;
    const winFrac = (winY - (L.baseY + L.dadoH)) / L.shaftH;
    const rAtWin = (L.rMid * (1 - winFrac) + L.rTop * winFrac) * Math.cos(Math.PI / 8);
    const winFrameGeo = makeRecessedPanel(0.68 * S, 0.80 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.50 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.78 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    for (const [wi, ang] of [[1, Math.PI * 0.5], [2, -Math.PI * 0.5], [3, Math.PI]]) {
        const sinA = Math.sin(ang), cosA = Math.cos(ang);
        const wf = makeMesh(`mill_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(sinA * (rAtWin + 0.02 * S), winY, cosA * (rAtWin + 0.02 * S));
        wf.rotation.set(0, ang, 0);
        wf.rotateX(-shaftTilt);
        const wg = makeMesh(`mill_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(sinA * (rAtWin + 0.04 * S), winY, cosA * (rAtWin + 0.04 * S));
        wg.rotation.set(0, ang, 0);
        wg.rotateX(-shaftTilt);
        const ws = makeMesh(`mill_win_sill_${wi}`, winSillGeo, matStone);
        ws.position.set(sinA * (rAtWin + 0.06 * S), winY - 0.40 * S, cosA * (rAtWin + 0.06 * S));
        ws.rotation.y = ang;
        towerGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose();

    // 8. Back (-Z) Architectural Detail: Rear Stone Buttress & Grain Chute
    const rearButtress = makeMesh('mill_rear_buttress', makeRoundedBox(0.74 * S, L.dadoH + 0.45 * S, 0.52 * S, 0.05 * S, 2, 2.45, 0.86), matStone);
    rearButtress.position.set(0, L.baseY + (L.dadoH + 0.45 * S) * 0.5 - 0.02 * S, -(L.rBot - 0.04 * S));
    const rearChute = makeMesh('mill_rear_chute', makeRoundedBox(0.46 * S, 0.34 * S, 0.62 * S, 0.03 * S, 2, 2.5), matTimber);
    rearChute.position.set(0, L.baseY + L.dadoH + 0.24 * S, -(L.rMid + 0.16 * S));
    rearChute.rotation.x = -0.32;
    towerGroup.add(rearButtress, rearChute);

    // 9. Plinth Foliage Accents (Strictly Clamped Inside Plinth)
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.82, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [[1, -1.32 * S, 1.18 * S], [2, 1.28 * S, -1.24 * S], [3, -1.26 * S, -1.22 * S]]) {
        const bush = makeMesh(`mill_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.baseY + 0.16 * S, bz);
        bush.rotation.y = rand() * Math.PI;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 10. Optional Hero Asymmetric Grain Annex (+X) & Faction Banner (-X)
    let annexGroup = null;
    if (hasGrainAnnex) {
        annexGroup = makeGroup('mill_grain_annex');
        animGroup.add(annexGroup);

        const ax = L.rBot + 0.62 * S;
        const annexRoof = markNamedPart(makeMesh('mill_annex_roof', makeRoundedBox(1.48 * S, 0.14 * S, 1.82 * S, 0.04 * S, 2, 2.4), matRoof));
        annexRoof.position.set(ax, L.baseY + 1.56 * S, -0.10 * S);
        annexRoof.rotation.z = -0.26;
        annexGroup.add(annexRoof);

        for (const sz of [-0.74 * S, 0.54 * S]) {
            makeStrutBetween(`annex_post_${sz > 0 ? 'f' : 'b'}`, [ax + 0.54 * S, L.baseY - 0.02 * S, sz], [ax + 0.54 * S, L.baseY + 1.38 * S, sz], 0.062 * S, matTimber, { parent: annexGroup, embed: 0.02 * S });
            makeStrutBetween(`annex_brace_${sz > 0 ? 'f' : 'b'}`, [ax + 0.54 * S, L.baseY + 1.02 * S, sz], [ax + 0.18 * S, L.baseY + 1.44 * S, sz], 0.042 * S, matTimber, { parent: annexGroup, embed: 0.02 * S });
        }

        const sackGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 1.24, scaleZ: 0.96 });
        for (const [si, sx, sy, sz] of [
            [1, ax - 0.06 * S, L.baseY + 0.28 * S, 0.22 * S],
            [2, ax + 0.24 * S, L.baseY + 0.26 * S, 0.10 * S],
            [3, ax + 0.08 * S, L.baseY + 0.64 * S, 0.14 * S]
        ]) {
            const sack = makeMesh(`mill_grain_sack_${si}`, sackGeo, matWheat);
            sack.position.set(sx, sy, sz);
            sack.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.14);
            annexGroup.add(sack);
        }
        sackGeo.dispose();

        const barrelGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.28 * S, 0.28 * S], [0.28 * S, 0.42 * S], [0.22 * S, 0.68 * S], [0, 0.68 * S]
        ], lodSeg(12, 8), null, 45);
        const barrelMesh = markNamedPart(makeMesh('mill_flour_barrel', barrelGeo, matTimber));
        barrelMesh.position.set(ax + 0.06 * S, L.baseY - 0.01 * S, -0.44 * S);
        annexGroup.add(barrelMesh);

        const hoopGeo = makeLatheProfile([
            [0, 0], [0.295 * S, 0], [0.295 * S, 0.055 * S], [0, 0.055 * S]
        ], lodSeg(12, 8), null, 45);
        for (const hy of [0.16 * S, 0.48 * S]) {
            const hoop = makeMesh(`mill_barrel_hoop_${hy > 0.3 * S ? 'top' : 'bot'}`, hoopGeo, matIron);
            hoop.position.set(ax + 0.06 * S, L.baseY + hy, -0.44 * S);
            annexGroup.add(hoop);
        }
        hoopGeo.dispose();

        // Upper Hoist Beam over Grain Annex
        const hoistY = L.roofBaseY - 0.42 * S;
        makeStrutBetween('mill_hoist_beam', [L.rTop - 0.08 * S, hoistY, -0.10 * S], [ax + 0.28 * S, hoistY, -0.10 * S], 0.052 * S, matTimber, { parent: annexGroup, embed: 0.04 * S });
        makeStrutBetween('mill_hoist_rope', [ax + 0.16 * S, hoistY, -0.10 * S], [ax + 0.16 * S, hoistY - 0.85 * S, -0.10 * S], 0.018 * S, matWheat, { parent: annexGroup, embed: 0.02 * S });
        const pulleyWheel = makeMesh('mill_hoist_pulley', makeRoundedBox(0.14 * S, 0.14 * S, 0.08 * S, 0.03 * S, 1, 2.5), matBrass);
        pulleyWheel.position.set(ax + 0.16 * S, hoistY - 0.86 * S, -0.10 * S);
        annexGroup.add(pulleyWheel);

        // Asymmetric RTS Faction Banner on -X side
        const banX = -(L.rMid + 0.08 * S);
        const banTopY = L.baseY + L.dadoH + L.shaftH * 0.56;
        makeStrutBetween('mill_banner_rod', [banX + 0.14 * S, banTopY, 0.26 * S], [banX - 0.24 * S, banTopY, 0.26 * S], 0.028 * S, matIron, { parent: annexGroup, embed: 0.03 * S });
        const bannerGeo = makeSubdividedSheet(0.58 * S, 1.18 * S, 0.028 * S, {
            segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.82,
            curveZ: 0.04 * S, pleatAmp: 0.015 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('mill_faction_banner', bannerGeo, matFaction));
        bannerMesh.position.set(banX - 0.16 * S, banTopY, 0.26 * S);
        bannerMesh.rotation.y = -Math.PI * 0.5;
        annexGroup.add(bannerMesh);

        mountSurfaceDecal('mill_banner_crest', bannerMesh, heraldryMat, [0.38 * S, 0.38 * S], {
            face: '+z', offsetUV: [0, -0.44 * S], surfaceOffset: 0.008 * S, parent: annexGroup
        });
    }

    // 11. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.baseY, L.rBot + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, finialBaseY + 0.10 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.baseY + doorH + 0.28 * S, L.rBot + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(towerGroup, { name: 'col_mill_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotorPivot, { name: 'col_mill_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    if (annexGroup) {
        addAutoCollider(annexGroup, { name: 'col_mill_annex', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}