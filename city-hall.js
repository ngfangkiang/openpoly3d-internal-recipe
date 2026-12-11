// Asset: city_hall | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental Neoclassical City Hall Landmark (16D_world_landmark · 26–33m · static_diorama)
// Features hexastyle portico, 4-sided illuminated clock tower, ribbed copper dome, flanking wings, and ceremonial plaza.

export const meta = {
    id: 'city_hall',
    name: 'Civic City Hall Landmark',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'civic_headquarters', 'night_beacon'],
    sceneTags: ['city_hall', 'civic', 'landmark', 'clock_tower', 'dome', 'neoclassical', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_copper', options: ['limestone_copper', 'granite_gold', 'sandstone_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        wingFloors: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Limestone & Copper Hall', values: { colorway: 'limestone_copper', accentColor: '', spireRatio: 1.0, wingFloors: 2, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Town Municipal Hall', values: { colorway: 'sandstone_slate', accentColor: '', spireRatio: 0.85, wingFloors: 2, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Metropolitan Capitol', values: { colorway: 'granite_gold', accentColor: '', spireRatio: 1.2, wingFloors: 3, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Illuminated Night Hall', values: { colorway: 'limestone_copper', accentColor: '#FF9E2C', spireRatio: 1.05, wingFloors: 2, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Three-Story Civic Annex', values: { colorway: 'granite_gold', accentColor: '#00E5FF', spireRatio: 1.15, wingFloors: 3, hasFloodlights: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['city_plaza_fountain', 'city_asphalt_avenue', 'civic_patrol_cruiser', 'grand_central_library'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_copper', 'granite_gold', 'sandstone_slate'], 'limestone_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.2, 1.0);
    const wingFloors = clampInt(options.wingFloors, 2, 3, 2);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, wingFloors, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_copper: {
            stone: '#E8E0D2', granite: '#6E747E', roof: '#4D9181',
            trim: '#D4A24C', wood: '#6E4726', banner: '#2F6FD6',
            winDay: '#7CA8C4', glow: '#FF9E2C'
        },
        granite_gold: {
            stone: '#D6D9DF', granite: '#4B525D', roof: '#3B4859',
            trim: '#D8A94E', wood: '#5A3A22', banner: '#C93B4B',
            winDay: '#8AB5D4', glow: '#FFBE42'
        },
        sandstone_slate: {
            stone: '#DEC298', granite: '#736557', roof: '#465362',
            trim: '#C49246', wood: '#6A4528', banner: '#3B8C5A',
            winDay: '#7DA2B8', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_copper;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.45;
    const bSeg = roleProfile.bevelSegments || 2;
    const wingHVal = (wingFloors === 3 ? 11.2 : 8.4) * S;
    const pavHVal = (wingFloors === 3 ? 12.2 : 10.6) * S;
    const plinth1HVal = 0.72 * S;
    const plinth2HVal = 1.28 * S;
    const plinthTopYVal = plinth1HVal + plinth2HVal - 0.04 * S;
    const towerBaseHVal = 6.2 * S * spireRatio;
    const drumHVal = 3.2 * S * spireRatio;
    const domeHVal = 3.8 * S * spireRatio;
    const spireHVal = 3.4 * S * spireRatio;

    const L = strictLayout({
        S, wingFloors, hasFloodlights, spireRatio,
        plinth1W: 22.8 * S, plinth1H: plinth1HVal, plinth1D: 15.2 * S,
        plinth2W: 20.8 * S, plinth2H: plinth2HVal, plinth2D: 13.2 * S,
        plinthTopY: plinthTopYVal,
        pavW: 10.6 * S, pavH: pavHVal, pavD: 10.2 * S,
        wingW: 5.2 * S, wingH: wingHVal, wingD: 8.2 * S,
        porticoD: 2.35 * S, porticoFrontZ: 10.2 * S * 0.5 + 2.35 * S,
        rCol: 0.34 * S,
        towerW: 5.6 * S, towerH: towerBaseHVal,
        rDrum: 2.35 * S, drumH: drumHVal,
        rDome: 2.28 * S, domeH: domeHVal,
        spireH: spireHVal,
        rClock: 1.48 * S,
        rBeacon: 0.30 * S
    });

    const matStone = makeMat('mat_ch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matGranite = makeMat('mat_ch_granite', 'stone_mineral', {
        color: pal.granite, roughness: 0.86, metalness: 0.04, weathering: 'subtle'
    });
    const matRoof = makeMat('mat_ch_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.68,
        microTexture: true, microKind: 'roof_tiles', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_ch_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_ch_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04
    });
    const matBanner = makeMat('mat_ch_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matWindow = makeMat('mat_ch_window', 'emissive_core', {
        color: nightMode ? glowHex : pal.winDay, roughness: 0.14, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
        dayEmissive: pal.winDay, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_ch_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_copper;
        const g = rHex(applied.accentColor, p.glow);
        const isNight = Boolean(applied.nightMode);
        if (matByName.mat_ch_stone) matByName.mat_ch_stone.color.set(p.stone);
        if (matByName.mat_ch_granite) matByName.mat_ch_granite.color.set(p.granite);
        if (matByName.mat_ch_roof) matByName.mat_ch_roof.color.set(p.roof);
        if (matByName.mat_ch_trim) matByName.mat_ch_trim.color.set(p.trim);
        if (matByName.mat_ch_wood) matByName.mat_ch_wood.color.set(p.wood);
        if (matByName.mat_ch_banner) matByName.mat_ch_banner.color.set(p.banner);
        if (matByName.mat_ch_window) {
            matByName.mat_ch_window.color.set(isNight ? g : p.winDay);
            setDayEmissive(matByName.mat_ch_window, p.winDay, 0.12);
            setNightEmissive(matByName.mat_ch_window, g, 1.25);
        }
        if (matByName.mat_ch_beacon) {
            matByName.mat_ch_beacon.color.set(g);
            setDayEmissive(matByName.mat_ch_beacon, g, 0.35);
            setNightEmissive(matByName.mat_ch_beacon, g, 1.75);
        }
    });

    const plinthGroup = makeGroup('city_hall_plinth_group');
    const hallGroup = makeGroup('city_hall_main_group');
    const towerGroup = makeGroup('city_hall_tower_group');
    animGroup.add(plinthGroup, hallGroup, towerGroup);

    // ---- 1. Monumental Stepped Plinth & Grand Civic Staircase ----
    const plinth1 = markNamedPart(makeMesh('plinth_lower_terrace', makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1D, 0.14 * S, bSeg, smooth), matGranite));
    plinth1.position.set(0, L.plinth1H * 0.5, 0);
    plinthGroup.add(plinth1);

    const plinth2 = markNamedPart(makeMesh('plinth_upper_podium', makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2D, 0.12 * S, bSeg, smooth), matStone));
    plinth2.position.set(0, L.plinth1H + L.plinth2H * 0.5 - 0.04 * S, 0);
    plinthGroup.add(plinth2);

    const stairCount = 5;
    const stairBaseW = 8.4 * S;
    const stairStartZ = L.plinth2D * 0.5 - 0.15 * S;
    const stepH = L.plinthTopY / stairCount;
    for (let i = 0; i < stairCount; i++) {
        const depth = (stairCount - i) * 0.52 * S + 0.30 * S;
        const w = stairBaseW + (stairCount - 1 - i) * 0.18 * S;
        const stepGeo = makeRoundedBox(w, stepH + 0.04 * S, depth, 0.04 * S, 1, smooth);
        const step = makeMesh(`grand_stair_step_${i + 1}`, stepGeo, matGranite);
        step.position.set(0, i * stepH + stepH * 0.5, stairStartZ + depth * 0.5 - 0.18 * S);
        plinthGroup.add(step);
        stepGeo.dispose();
    }

    const cheekGeo = makeRoundedBox(0.72 * S, L.plinthTopY + 0.36 * S, 2.75 * S, 0.08 * S, 1, smooth);
    const urnGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.24 * S, 0.16 * S], [0.16 * S, 0.30 * S],
        [0.34 * S, 0.56 * S], [0.30 * S, 0.72 * S], [0.18 * S, 0.84 * S], [0, 0.88 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = makeMesh(`stair_cheek_wall_${tag}`, cheekGeo, matStone);
        cheek.position.set(sx * (stairBaseW * 0.5 + 0.42 * S), (L.plinthTopY + 0.36 * S) * 0.5, stairStartZ + 1.18 * S);
        plinthGroup.add(cheek);
        const urn = makeMesh(`stair_bronze_urn_${tag}`, urnGeo, matTrim);
        urn.position.set(sx * (stairBaseW * 0.5 + 0.42 * S), L.plinthTopY + 0.30 * S, stairStartZ + 2.22 * S);
        plinthGroup.add(urn);
    }
    cheekGeo.dispose(); urnGeo.dispose();

    // ---- 2. Central Neoclassical Pavilion & Recessed Entrance ----
    const pavCenterY = L.plinthTopY + L.pavH * 0.5 - 0.04 * S;
    const centralHall = markNamedPart(makeMesh('central_pavilion_body', bakeConvexEdgeHighlight(makeRoundedBox(L.pavW, L.pavH, L.pavD, 0.14 * S, bSeg, smooth)), matStone));
    centralHall.position.set(0, pavCenterY, 0);
    hallGroup.add(centralHall);

    const pavBaseBand = makeMesh('central_pavilion_rustication', makeRoundedBox(L.pavW + 0.24 * S, 1.35 * S, L.pavD + 0.24 * S, 0.08 * S, 1, smooth), matGranite);
    pavBaseBand.position.set(0, L.plinthTopY + 0.65 * S, 0);
    const pavCornice = markNamedPart(makeMesh('central_pavilion_cornice', makeRoundedBox(L.pavW + 0.56 * S, 0.58 * S, L.pavD + 0.56 * S, 0.08 * S, 1, smooth), matStone));
    pavCornice.position.set(0, L.plinthTopY + L.pavH - 0.12 * S, 0);
    const pavParapet = makeMesh('central_pavilion_parapet', makeRoundedBox(L.pavW + 0.14 * S, 0.68 * S, L.pavD + 0.14 * S, 0.06 * S, 1, smooth), matGranite);
    pavParapet.position.set(0, L.plinthTopY + L.pavH + 0.44 * S, 0);
    hallGroup.add(pavBaseBand, pavCornice, pavParapet);

    const vestibule = markNamedPart(makeMesh('front_entry_vestibule', makeRecessedPanel(3.6 * S, 4.4 * S, 0.92 * S, 0.38 * S, 0.56 * S, 0.06 * S), matGranite));
    vestibule.position.set(0, L.plinthTopY + 2.18 * S, L.pavD * 0.5 + 0.16 * S);
    hallGroup.add(vestibule);

    const doorLeafGeo = makeRoundedBox(1.32 * S, 3.25 * S, 0.16 * S, 0.03 * S, 1, smooth);
    const handleGeo = makeRoundedBox(0.08 * S, 0.62 * S, 0.14 * S, 0.02 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const leaf = makeMesh(`entry_door_leaf_${tag}`, doorLeafGeo, matWood);
        leaf.position.set(sx * 0.70 * S, L.plinthTopY + 1.66 * S, L.pavD * 0.5 + 0.24 * S);
        hallGroup.add(leaf);
        const handle = makeMesh(`entry_door_handle_${tag}`, handleGeo, matTrim);
        handle.position.set(sx * 0.18 * S, L.plinthTopY + 1.55 * S, L.pavD * 0.5 + 0.36 * S);
        hallGroup.add(handle);
    }
    doorLeafGeo.dispose(); handleGeo.dispose();

    const transomWin = makeMesh('entry_transom_glass', makeRoundedBox(2.75 * S, 0.68 * S, 0.14 * S, 0.03 * S, 1, smooth), matWindow, false);
    transomWin.position.set(0, L.plinthTopY + 3.72 * S, L.pavD * 0.5 + 0.26 * S);
    hallGroup.add(transomWin);

    // ---- 3. Hexastyle Front Portico, Columns & Sculpted Pediment ----
    const porticoY = L.plinthTopY + 0.12 * S;
    const porticoFloor = makeMesh('portico_deck_slab', makeRoundedBox(L.pavW - 0.36 * S, 0.32 * S, L.porticoD + 0.45 * S, 0.06 * S, 1, smooth), matGranite);
    porticoFloor.position.set(0, L.plinthTopY + 0.08 * S, L.pavD * 0.5 + L.porticoD * 0.5 - 0.10 * S);
    hallGroup.add(porticoFloor);

    const colH = L.pavH - 2.35 * S;
    const colProfile = [
        [0, 0], [L.rCol * 1.48, 0], [L.rCol * 1.48, 0.28 * S], [L.rCol * 1.24, 0.44 * S],
        [L.rCol, 0.58 * S], [L.rCol * 0.88, colH - 0.58 * S], [L.rCol * 1.18, colH - 0.36 * S],
        [L.rCol * 1.44, colH - 0.14 * S], [L.rCol * 1.44, colH], [0, colH]
    ];
    const colGeo = makeLatheProfile(colProfile, 16);
    const colXs = [-4.25, -2.55, -0.95, 0.95, 2.55, 4.25];
    for (let ci = 0; ci < colXs.length; ci++) {
        const col = makeMesh(`portico_column_${ci + 1}`, colGeo, matStone);
        col.position.set(colXs[ci] * S, porticoY, L.porticoFrontZ - 0.42 * S);
        hallGroup.add(col);
    }
    colGeo.dispose();

    const entablatureY = porticoY + colH + 0.48 * S;
    const entablature = markNamedPart(makeMesh('portico_entablature', makeRoundedBox(L.pavW - 0.16 * S, 1.08 * S, L.porticoD + 0.72 * S, 0.08 * S, bSeg, smooth), matStone));
    entablature.position.set(0, entablatureY, L.pavD * 0.5 + L.porticoD * 0.5 - 0.04 * S);
    hallGroup.add(entablature);

    const matFrieze = makeCanvasDecal('mat_ch_frieze_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 64px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CITY HALL', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 128, dayEmissive: pal.trim, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 1.05 });
    mountSurfaceDecal('portico_frieze_plaque', entablature, matFrieze, [4.6 * S, 0.76 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.020 * S, parent: hallGroup
    });

    const pedW = L.pavW + 0.12 * S;
    const pedH = 2.45 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-pedW * 0.5, 0], [pedW * 0.5, 0], [0, pedH]
    ], L.porticoD + 0.58 * S, 0.10 * S, { axis: 'z', bevelSegments: 2 }));
    const pediment = markNamedPart(makeMesh('portico_pediment_gable', pedGeo, matStone));
    pediment.position.set(0, entablatureY + 0.48 * S, L.pavD * 0.5 + L.porticoD * 0.5 - 0.02 * S);
    hallGroup.add(pediment);
    pedGeo.dispose();

    const crestPlaque = makeMesh('pediment_crest_medallion', makeLatheProfile([
        [0, 0], [0.68 * S, 0], [0.68 * S, 0.16 * S], [0.58 * S, 0.22 * S], [0, 0.22 * S]
    ], 18), matTrim);
    crestPlaque.rotation.x = Math.PI * 0.5;
    crestPlaque.position.set(0, entablatureY + 1.32 * S, L.porticoFrontZ + 0.22 * S);
    hallGroup.add(crestPlaque);

    const matCrest = makeCanvasDecal('mat_ch_civic_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E293B';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const r = i % 2 === 0 ? w * 0.30 : w * 0.14;
            const px = w * 0.5 + Math.cos(ang) * r;
            const py = h * 0.5 + Math.sin(ang) * r;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { size: 256, clipCircle: true, dayEmissive: pal.trim, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('pediment_crest_decal', crestPlaque, matCrest, [1.08 * S, 1.08 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.018 * S, parent: hallGroup
    });

    // ---- 4. Rear Ceremonial Council Apse (Back-3/4 Polish) ----
    const apseGeo = makeLatheProfile([
        [0, 0], [3.35 * S, 0], [3.35 * S, L.pavH - 0.55 * S], [3.52 * S, L.pavH - 0.35 * S],
        [3.52 * S, L.pavH - 0.05 * S], [3.15 * S, L.pavH + 0.12 * S], [0, L.pavH + 0.12 * S]
    ], 16);
    const rearApse = markNamedPart(makeMesh('rear_council_apse', apseGeo, matStone));
    rearApse.position.set(0, L.plinthTopY - 0.04 * S, -L.pavD * 0.5 + 0.65 * S);
    hallGroup.add(rearApse);
    apseGeo.dispose();

    const apseRoofGeo = makeLatheProfile([
        [0, 0], [3.26 * S, 0], [2.95 * S, 0.72 * S], [2.10 * S, 1.38 * S], [0.85 * S, 1.78 * S], [0, 1.90 * S]
    ], 16);
    const rearApseRoof = makeMesh('rear_apse_cupola', apseRoofGeo, matRoof);
    rearApseRoof.position.set(0, L.plinthTopY + L.pavH + 0.02 * S, -L.pavD * 0.5 + 0.65 * S);
    hallGroup.add(rearApseRoof);
    apseRoofGeo.dispose();

    const apseWinGeo = makeRoundedBox(0.92 * S, 2.35 * S, 0.26 * S, 0.04 * S, 1, smooth);
    const apseFrameGeo = makeRoundedBox(1.16 * S, 2.65 * S, 0.20 * S, 0.04 * S, 1, smooth);
    for (const deg of [-42, 0, 42]) {
        const rad = (deg * Math.PI) / 180;
        const ax = Math.sin(rad) * 3.36 * S;
        const az = -L.pavD * 0.5 + 0.65 * S - Math.cos(rad) * 3.36 * S;
        const af = makeMesh(`rear_apse_frame_${deg}`, apseFrameGeo, matGranite);
        af.position.set(ax, L.plinthTopY + 4.4 * S, az);
        af.rotation.y = -rad;
        hallGroup.add(af);
        const aw = makeMesh(`rear_apse_window_${deg}`, apseWinGeo, matWindow, false);
        aw.position.set(ax - Math.sin(rad) * 0.06 * S, L.plinthTopY + 4.4 * S, az - Math.cos(rad) * 0.06 * S);
        aw.rotation.y = -rad;
        hallGroup.add(aw);
    }
    apseWinGeo.dispose(); apseFrameGeo.dispose();

    // ---- 5. Flanking East & West Civic Wings (2 or 3 Floors) ----
    const winFrameGeo = makeRoundedBox(1.18 * S, 1.92 * S, 0.22 * S, 0.04 * S, 1, smooth);
    const winGlassGeo = makeRoundedBox(0.88 * S, 1.56 * S, 0.14 * S, 0.03 * S, 1, smooth);
    const winSillGeo = makeRoundedBox(1.36 * S, 0.18 * S, 0.32 * S, 0.03 * S, 1, smooth);
    const sidePilGeo = makeRoundedBox(0.46 * S, L.wingH - 0.35 * S, 0.36 * S, 0.05 * S, 1, smooth);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'east' : 'west';
        const wx = sx * (L.pavW * 0.5 + L.wingW * 0.5 - 0.32 * S);
        const wing = markNamedPart(makeMesh(`civic_wing_${tag}`, makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.12 * S, bSeg, smooth), matStone));
        wing.position.set(wx, L.plinthTopY + L.wingH * 0.5 - 0.04 * S, 0);
        hallGroup.add(wing);

        const wBase = makeMesh(`wing_base_band_${tag}`, makeRoundedBox(L.wingW + 0.18 * S, 1.25 * S, L.wingD + 0.20 * S, 0.06 * S, 1, smooth), matGranite);
        wBase.position.set(wx, L.plinthTopY + 0.60 * S, 0);
        const wCornice = makeMesh(`wing_cornice_${tag}`, makeRoundedBox(L.wingW + 0.42 * S, 0.44 * S, L.wingD + 0.44 * S, 0.06 * S, 1, smooth), matStone);
        wCornice.position.set(wx, L.plinthTopY + L.wingH - 0.12 * S, 0);
        const wRoof = markNamedPart(makeMesh(`wing_mansard_roof_${tag}`, makeRoundedBox(L.wingW - 0.24 * S, 1.45 * S, L.wingD - 0.36 * S, 0.10 * S, bSeg, smooth, 0.72), matRoof));
        wRoof.position.set(wx, L.plinthTopY + L.wingH + 0.68 * S, 0);
        const wCrest = makeMesh(`wing_roof_ridge_${tag}`, makeRoundedBox(L.wingW * 0.64, 0.26 * S, 0.32 * S, 0.05 * S, 1, smooth), matTrim);
        wCrest.position.set(wx, L.plinthTopY + L.wingH + 1.48 * S, 0);
        hallGroup.add(wBase, wCornice, wRoof, wCrest);

        for (const sz of [-1, 1]) {
            const pil = makeMesh(`wing_corner_pilaster_${tag}_${sz > 0 ? 'f' : 'b'}`, sidePilGeo, matGranite);
            pil.position.set(wx + sx * (L.wingW * 0.46), L.plinthTopY + L.wingH * 0.5 - 0.06 * S, sz * (L.wingD * 0.46));
            hallGroup.add(pil);
        }

        const floorSpacing = (L.wingH - 1.65 * S) / L.wingFloors;
        for (let fi = 0; fi < L.wingFloors; fi++) {
            const fy = L.plinthTopY + 1.95 * S + fi * floorSpacing;
            for (const bx of [-1.25 * S, 1.25 * S]) {
                for (const sz of [-1, 1]) {
                    const wf = makeMesh(`wing_win_frame_${tag}_f${fi}_${bx > 0 ? 'a' : 'b'}_${sz > 0 ? 'f' : 'b'}`, winFrameGeo, matGranite);
                    wf.position.set(wx + bx, fy, sz * (L.wingD * 0.5 + 0.04 * S));
                    const wg = makeMesh(`wing_win_glass_${tag}_f${fi}_${bx > 0 ? 'a' : 'b'}_${sz > 0 ? 'f' : 'b'}`, winGlassGeo, matWindow, false);
                    wg.position.set(wx + bx, fy, sz * (L.wingD * 0.5 + 0.11 * S));
                    const ws = makeMesh(`wing_win_sill_${tag}_f${fi}_${bx > 0 ? 'a' : 'b'}_${sz > 0 ? 'f' : 'b'}`, winSillGeo, matStone);
                    ws.position.set(wx + bx, fy - 0.96 * S, sz * (L.wingD * 0.5 + 0.12 * S));
                    hallGroup.add(wf, wg, ws);
                }
            }
            const endFrame = makeMesh(`wing_end_win_frame_${tag}_f${fi}`, winFrameGeo, matGranite);
            endFrame.rotation.y = Math.PI * 0.5;
            endFrame.position.set(wx + sx * (L.wingW * 0.5 + 0.04 * S), fy, 0);
            const endGlass = makeMesh(`wing_end_win_glass_${tag}_f${fi}`, winGlassGeo, matWindow, false);
            endGlass.rotation.y = Math.PI * 0.5;
            endGlass.position.set(wx + sx * (L.wingW * 0.5 + 0.11 * S), fy, 0);
            hallGroup.add(endFrame, endGlass);
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose(); sidePilGeo.dispose();

    // ---- 6. Asymmetric Rooftop Accents (Top-Down & Hero Asymmetry) ----
    const eastRoofY = L.plinthTopY + L.wingH + 1.38 * S;
    const eastWx = L.pavW * 0.5 + L.wingW * 0.5 - 0.32 * S;
    const skylightBase = makeMesh('east_roof_skylight_curb', makeRoundedBox(2.4 * S, 0.55 * S, 1.65 * S, 0.06 * S, 1, smooth), matGranite);
    skylightBase.position.set(eastWx, eastRoofY + 0.12 * S, 0.35 * S);
    const skylightGlass = makeMesh('east_roof_skylight_glaze', makeRoundedBox(2.08 * S, 0.42 * S, 1.32 * S, 0.05 * S, 1, smooth, 0.78), matWindow, false);
    skylightGlass.position.set(eastWx, eastRoofY + 0.48 * S, 0.35 * S);
    hallGroup.add(skylightBase, skylightGlass);

    const westWx = -eastWx;
    const weatherBase = makeMesh('west_roof_weather_housing', makeRoundedBox(1.15 * S, 0.85 * S, 1.15 * S, 0.06 * S, 1, smooth), matGranite);
    weatherBase.position.set(westWx - 0.45 * S, eastRoofY + 0.25 * S, -0.85 * S);
    const weatherMast = makeStrutBetween('west_roof_weather_mast',
        [westWx - 0.45 * S, eastRoofY + 0.60 * S, -0.85 * S],
        [westWx - 0.45 * S, eastRoofY + 2.85 * S, -0.85 * S],
        [0.08 * S, 0.04 * S], matTrim, { embed: 0.05 * S, parent: hallGroup }
    );
    const weatherVane = makeMesh('west_roof_weather_vane', makeRoundedBox(0.95 * S, 0.12 * S, 0.08 * S, 0.02 * S, 1, smooth), matTrim);
    weatherVane.position.set(westWx - 0.45 * S, eastRoofY + 2.65 * S, -0.85 * S);
    hallGroup.add(weatherBase, weatherVane);
    void weatherMast;

    // ---- 7. Central Clock Tower, 4-Sided Illuminated Clocks, Drum & Ribbed Dome ----
    const towerBaseY = L.plinthTopY + L.pavH + 0.55 * S;
    const towerPedestal = makeMesh('clock_tower_plinth', makeRoundedBox(L.towerW + 0.85 * S, 1.25 * S, L.towerW + 0.85 * S, 0.10 * S, bSeg, smooth), matGranite);
    towerPedestal.position.set(0, towerBaseY + 0.42 * S, 0);
    towerGroup.add(towerPedestal);

    const towerShaftBaseY = towerBaseY + 0.96 * S;
    const towerShaft = markNamedPart(makeMesh('clock_tower_belfry', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerW, 0.12 * S, bSeg, smooth, 0.94)), matStone));
    towerShaft.position.set(0, towerShaftBaseY + L.towerH * 0.5, 0);
    towerGroup.add(towerShaft);

    const towerPilGeo = makeRoundedBox(0.58 * S, L.towerH - 0.35 * S, 0.58 * S, 0.06 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tp = makeMesh(`tower_corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, towerPilGeo, matGranite);
            tp.position.set(sx * (L.towerW * 0.46), towerShaftBaseY + L.towerH * 0.5 - 0.06 * S, sz * (L.towerW * 0.46));
            towerGroup.add(tp);
        }
    }
    towerPilGeo.dispose();

    const towerCorniceY = towerShaftBaseY + L.towerH;
    const towerCornice = markNamedPart(makeMesh('clock_tower_cornice', makeRoundedBox(L.towerW + 0.62 * S, 0.52 * S, L.towerW + 0.62 * S, 0.08 * S, 1, smooth), matTrim));
    towerCornice.position.set(0, towerCorniceY - 0.14 * S, 0);
    towerGroup.add(towerCornice);

    const matClockDial = makeCanvasDecal('mat_ch_clock_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#FFF7E6';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2A303A';
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i * Math.PI) / 6;
            const x1 = cx + Math.cos(a) * r * 0.68;
            const y1 = cy + Math.sin(a) * r * 0.68;
            const x2 = cx + Math.cos(a) * r * 0.84;
            const y2 = cy + Math.sin(a) * r * 0.84;
            ctx2d.strokeStyle = '#1E242E';
            ctx2d.lineWidth = i % 3 === 0 ? 12 : 7;
            ctx2d.beginPath();
            ctx2d.moveTo(x1, y1);
            ctx2d.lineTo(x2, y2);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#14181F';
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx - r * 0.36, cy - r * 0.34);
        ctx2d.stroke();
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.52, cy - r * 0.24);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        size: 512, clipCircle: true,
        dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rClock * 1.12, 0], [L.rClock * 1.12, 0.20 * S],
        [L.rClock * 0.98, 0.28 * S], [0, 0.28 * S]
    ], 20);
    const clockY = towerShaftBaseY + L.towerH * 0.56;
    const clockOffset = L.towerW * 0.485;
    const clockFaces = [
        ['f', 0, clockOffset, [Math.PI * 0.5, 0, 0]],
        ['b', 0, -clockOffset, [-Math.PI * 0.5, 0, 0]],
        ['l', clockOffset, 0, [0, 0, -Math.PI * 0.5]],
        ['r', -clockOffset, 0, [0, 0, Math.PI * 0.5]]
    ];
    for (const [ctag, cx, cz, crot] of clockFaces) {
        const bezel = markNamedPart(makeMesh(`clock_bezel_${ctag}`, bezelGeo, matTrim));
        bezel.position.set(cx, clockY, cz);
        bezel.rotation.set(crot[0], crot[1], crot[2]);
        towerGroup.add(bezel);
        mountSurfaceDecal(`clock_dial_${ctag}`, bezel, matClockDial, [L.rClock * 1.82, L.rClock * 1.82], {
            face: '+y', shape: 'circle', surfaceOffset: 0.018 * S, parent: towerGroup
        });
    }
    bezelGeo.dispose();

    // Octagonal Colonnaded Drum
    const drumBaseY = towerCorniceY + 0.06 * S;
    const drumCoreGeo = makeLatheProfile([
        [0, 0], [L.rDrum * 0.86, 0], [L.rDrum * 0.86, L.drumH], [0, L.drumH]
    ], 16);
    const drumCore = makeMesh('dome_drum_core', drumCoreGeo, matStone);
    drumCore.position.set(0, drumBaseY, 0);
    towerGroup.add(drumCore);
    drumCoreGeo.dispose();

    const drumGlowRing = makeMesh('dome_drum_lantern_band', makeLatheProfile([
        [0, 0], [L.rDrum * 0.89, 0], [L.rDrum * 0.89, L.drumH * 0.52], [0, L.drumH * 0.52]
    ], 16), matWindow, false);
    drumGlowRing.position.set(0, drumBaseY + L.drumH * 0.24, 0);
    towerGroup.add(drumGlowRing);

    const drumColGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.18 * S, 0.18 * S], [0.16 * S, L.drumH - 0.22 * S],
        [0.24 * S, L.drumH - 0.08 * S], [0.24 * S, L.drumH], [0, L.drumH]
    ], 10);
    for (let di = 0; di < 8; di++) {
        const ang = (di * Math.PI) / 4 + Math.PI * 0.125;
        const dc = makeMesh(`dome_drum_column_${di + 1}`, drumColGeo, matStone);
        dc.position.set(Math.cos(ang) * L.rDrum * 0.96, drumBaseY, Math.sin(ang) * L.rDrum * 0.96);
        towerGroup.add(dc);
    }
    drumColGeo.dispose();

    const drumCapGeo = makeLatheProfile([
        [0, 0], [L.rDrum * 1.12, 0], [L.rDrum * 1.12, 0.34 * S], [L.rDrum * 1.02, 0.48 * S], [0, 0.48 * S]
    ], 20);
    const drumCap = makeMesh('dome_drum_entablature', drumCapGeo, matTrim);
    drumCap.position.set(0, drumBaseY + L.drumH - 0.08 * S, 0);
    towerGroup.add(drumCap);
    drumCapGeo.dispose();

    // Ribbed Patinated Copper Dome + Helical Filigree Trim
    const domeBaseY = drumBaseY + L.drumH + 0.34 * S;
    const domePts = [[0, 0], [L.rDome, 0]];
    const domeSteps = 10;
    for (let s = 1; s <= domeSteps; s++) {
        const t = s / domeSteps;
        const theta = t * Math.PI * 0.5;
        const rx = Math.max(0.001, Math.cos(theta) * L.rDome);
        const ry = Math.sin(theta) * L.domeH;
        domePts.push([rx, ry]);
    }
    domePts.push([0, L.domeH + 0.02 * S]);
    const domeGeo = makeLatheProfile(domePts, 24);
    const dome = markNamedPart(makeMesh('city_hall_main_dome', domeGeo, matRoof));
    dome.position.set(0, domeBaseY, 0);
    towerGroup.add(dome);
    domeGeo.dispose();

    const domeBandGeo = wrapRibbonOnSurface(
        (y, t) => Math.cos(t * Math.PI * 0.46) * L.rDome + 0.04 * S,
        domeBaseY + 0.18 * S,
        domeBaseY + L.domeH * 0.86,
        { turns: 1.0, samples: 24, thickness: 0.09 * S, width: 0.20 * S, embed: 0.02 * S }
    );
    towerGroup.add(markNamedPart(makeMesh('dome_gilded_filigree', domeBandGeo, matTrim)));
    domeBandGeo.dispose();

    for (let ri = 0; ri < 8; ri++) {
        const ang = (ri * Math.PI) / 4;
        const ribPts = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const th = t * Math.PI * 0.48;
            const rr = Math.cos(th) * (L.rDome + 0.03 * S);
            ribPts.push([Math.cos(ang) * rr, domeBaseY + Math.sin(th) * L.domeH, Math.sin(ang) * rr]);
        }
        const rGeo = makeTaperedTube(ribPts, [0.09 * S, 0.07 * S, 0.05 * S], 10, 6);
        towerGroup.add(makeMesh(`dome_meridian_rib_${ri + 1}`, rGeo, matTrim));
        rGeo.dispose();
    }

    // Cupola Lantern, Spire & Aviation Beacon
    const cupolaBaseY = domeBaseY + L.domeH - 0.12 * S;
    const cupolaGeo = makeLatheProfile([
        [0, 0], [0.78 * S, 0], [0.78 * S, 0.34 * S], [0.64 * S, 0.44 * S],
        [0.64 * S, 1.38 * S], [0.84 * S, 1.54 * S], [0.46 * S, 1.98 * S], [0, 2.08 * S]
    ], 14);
    const cupola = markNamedPart(makeMesh('dome_cupola_lantern', cupolaGeo, matTrim));
    cupola.position.set(0, cupolaBaseY, 0);
    towerGroup.add(cupola);
    cupolaGeo.dispose();

    const cupolaGlow = makeMesh('dome_cupola_glow_core', makeLatheProfile([
        [0, 0], [0.56 * S, 0], [0.56 * S, 0.88 * S], [0, 0.88 * S]
    ], 12), matBeacon, false);
    cupolaGlow.position.set(0, cupolaBaseY + 0.46 * S, 0);
    towerGroup.add(cupolaGlow);

    const spireBaseY = cupolaBaseY + 1.96 * S;
    const spireGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.16 * S, L.spireH * 0.35], [0.08 * S, L.spireH * 0.85], [0, L.spireH]
    ], 12);
    const spire = markNamedPart(makeMesh('city_hall_finial_spire', spireGeo, matTrim));
    spire.position.set(0, spireBaseY, 0);
    towerGroup.add(spire);
    spireGeo.dispose();

    const beaconTopY = spireBaseY + L.spireH + 0.14 * S;
    const beacon = markNamedPart(makeMesh('city_hall_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeacon, false));
    beacon.position.set(0, beaconTopY, 0);
    towerGroup.add(beacon);

    // ---- 8. Plaza Floodlights & Ceremonial Skinned Flags (Structure Toggle) ----
    if (L.hasFloodlights) {
        const lampBaseGeo = makeRoundedBox(0.56 * S, 1.25 * S, 0.56 * S, 0.07 * S, 1, smooth);
        const lampHeadGeo = makeLatheProfile([
            [0, 0], [0.26 * S, 0], [0.34 * S, 0.42 * S], [0.18 * S, 0.56 * S], [0, 0.58 * S]
        ], 10);
        const lampCoords = [[-0.88, 0.86], [0.88, 0.86], [-0.88, -0.86], [0.88, -0.86]];
        for (let li = 0; li < lampCoords.length; li++) {
            const [fx, fz] = lampCoords[li];
            const post = makeMesh(`plaza_floodlight_post_${li + 1}`, lampBaseGeo, matGranite);
            placeOnPlinth(post, plinth1, { xRatio: fx, zRatio: fz, margin: 0.30 * S, embed: 0.05 * S });
            plinthGroup.add(post);
            const lens = makeMesh(`plaza_floodlight_lantern_${li + 1}`, lampHeadGeo, matBeacon, false);
            lens.position.set(post.position.x, post.position.y + 0.60 * S, post.position.z);
            plinthGroup.add(lens);
        }
        lampBaseGeo.dispose(); lampHeadGeo.dispose();

        const poleBaseGeo = makeLatheProfile([
            [0, 0], [0.44 * S, 0], [0.38 * S, 0.55 * S], [0.22 * S, 0.72 * S], [0, 0.72 * S]
        ], 12);
        const poleShaftGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.06 * S, 6.4 * S], [0.14 * S, 6.55 * S], [0, 6.68 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const px = sx * 6.8 * S;
            const pz = L.plinth1D * 0.5 - 1.15 * S;
            const pBase = makeMesh(`ceremonial_flagpole_base_${tag}`, poleBaseGeo, matGranite);
            pBase.position.set(px, L.plinth1H - 0.05 * S, pz);
            plinthGroup.add(pBase);

            const pShaft = makeMesh(`ceremonial_flagpole_shaft_${tag}`, poleShaftGeo, matTrim);
            pShaft.position.set(px, L.plinth1H + 0.62 * S, pz);
            plinthGroup.add(pShaft);

            const flagPivot = mountPivotAtLocal(`flag_${tag}_pivot`, plinthGroup, [px + sx * 0.06 * S, L.plinth1H + 6.45 * S, pz], {
                role: 'cloth_banner', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
            });
            const flagGeo = makeSubdividedSheet(2.15 * S, 1.25 * S, 0.03 * S, {
                segX: 8, segY: 4, pleatAmp: 0.08 * S, pleatCount: 2, centered: false
            });
            flagGeo.translate(sx > 0 ? 0 : -2.15 * S, -0.625 * S, 0);
            const flagSkin = bindAutoSkinByAxis(`civic_flag_${tag}`, flagGeo, matBanner, {
                boneCount: 3, bonePrefix: `flag_${tag}`, axis: 'x', invert: sx < 0, pinRoot: true, parent: flagPivot
            });
            flagSkin.mesh.receiveShadow = false;
            flagGeo.dispose();
        }
        poleBaseGeo.dispose(); poleShaftGeo.dispose();
    }

    // ---- 9. Mandatory Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.porticoFrontZ + 0.65 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, beaconTopY + 0.45 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [L.pavW * 0.34, L.plinthTopY + 3.4 * S, L.pavD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinthGroup, { name: 'col_city_hall_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(hallGroup, { name: 'col_city_hall_wings', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerGroup, { name: 'col_city_hall_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}