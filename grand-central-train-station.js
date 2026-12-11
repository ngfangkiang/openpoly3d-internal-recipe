// Asset: grand_central_train_station | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental civic railway terminal with arched concourse, asymmetric clock tower & optional vaulted train shed.
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama | Alignment: bottom-only

export const meta = {
    id: 'grand_central_train_station',
    name: 'Grand Central Train Station',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'building_exterior'],
    sceneTags: ['train_station', 'railway', 'landmark', 'clock_tower', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_brick', options: ['heritage_brick', 'limestone_brass', 'slate_modern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasTrainShed: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.94, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Heritage Grand Terminal', values: { colorway: 'heritage_brick', accentColor: '', spireRatio: 1.0, hasTrainShed: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Limestone Civic Depot', values: { colorway: 'limestone_brass', accentColor: '', spireRatio: 0.9, hasTrainShed: false, hasFloodlights: false, nightMode: false, scale: 0.94 } },
        grand_max: { label: 'Imperial Central Hub', values: { colorway: 'heritage_brick', accentColor: '', spireRatio: 1.15, hasTrainShed: true, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Midnight Express Terminal', values: { colorway: 'slate_modern', accentColor: '#FF9E2C', spireRatio: 1.05, hasTrainShed: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Concise Clockhead Station', values: { colorway: 'limestone_brass', accentColor: '#FF9E2C', spireRatio: 1.0, hasTrainShed: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steam_locomotive_hero', 'railway_signal_gantry', 'city_metro_platform_6m', 'vintage_station_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, makeFaceted, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_brick', 'limestone_brass', 'slate_modern'], 'heritage_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const hasTrainShed = options.hasTrainShed !== undefined ? Boolean(options.hasTrainShed) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.94, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasTrainShed, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_brick: {
            wall: '#A44A3F', trim: '#EAE0CE', stone: '#6E747E', roof: '#3B6A64',
            iron: '#323842', brass: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C'
        },
        limestone_brass: {
            wall: '#E2D8C4', trim: '#F4EDE0', stone: '#7C828B', roof: '#46586C',
            iron: '#39404A', brass: '#D8A84E', glass: '#9AD7F5', glow: '#FFB84D'
        },
        slate_modern: {
            wall: '#4D5664', trim: '#CBD3DC', stone: '#363C46', roof: '#2E3D4F',
            iron: '#242932', brass: '#C8A252', glass: '#7CC6EE', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_brick;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        plinthW: 17.6 * S,
        plinthH: 1.2 * S,
        plinthD: (hasTrainShed ? 14.2 : 10.2) * S,
        hallW: 8.6 * S,
        hallH: 7.4 * S,
        hallD: 7.2 * S,
        hallZ: (hasTrainShed ? 2.1 : 0.4) * S,
        wingW: 4.4 * S,
        wingH: 5.4 * S,
        wingD: 5.8 * S,
        towerX: 5.6 * S,
        towerZ: (hasTrainShed ? 2.2 : 0.5) * S,
        towerW: 3.7 * S,
        towerShaftH: 12.4 * S * spireRatio,
        belfryH: 3.1 * S * spireRatio,
        spireH: 5.8 * S * spireRatio,
        rClock: 1.08 * S,
        shedW: 13.6 * S,
        shedD: 5.4 * S,
        shedSpringY: 4.9 * S,
        rShedOuter: 4.4 * S,
        rShedInner: 4.02 * S
    });

    const matStone = makeMat('mat_ts_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matWall = makeMat('mat_ts_wall', 'primary_surface', { color: pal.wall, roughness: 0.82, metalness: 0.02, microKind: 'stone' });
    const matTrim = makeMat('mat_ts_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.02 });
    const matRoof = makeMat('mat_ts_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.14, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_ts_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_ts_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_ts_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.54, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ts_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_brick;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ts_stone) matByName.mat_ts_stone.color.set(p.stone);
        if (matByName.mat_ts_wall) matByName.mat_ts_wall.color.set(p.wall);
        if (matByName.mat_ts_trim) matByName.mat_ts_trim.color.set(p.trim);
        if (matByName.mat_ts_roof) matByName.mat_ts_roof.color.set(p.roof);
        if (matByName.mat_ts_iron) matByName.mat_ts_iron.color.set(p.iron);
        if (matByName.mat_ts_brass) matByName.mat_ts_brass.color.set(p.brass);
        if (matByName.mat_ts_glass) matByName.mat_ts_glass.color.set(p.glass);
        if (matByName.mat_ts_glow) {
            matByName.mat_ts_glow.color.set(g);
            setDayEmissive(matByName.mat_ts_glow, g, 0.24);
            setNightEmissive(matByName.mat_ts_glow, g, 1.55);
        }
    });

    const plinthStep = makeMesh('station_plinth_step', makeRoundedBox(L.plinthW + 0.9 * S, 0.42 * S, L.plinthD + 0.9 * S, 0.10 * S, 2, 2.5), matStone);
    plinthStep.position.set(0, 0.21 * S, 0);
    animGroup.add(plinthStep);

    const plinth = markNamedPart(makeMesh('station_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.5), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTopY = L.plinthH;
    const frontPlinthZ = L.plinthD * 0.5;

    for (let si = 0; si < 3; si++) {
        const sw = (5.6 - si * 0.48) * S;
        const sh = 0.34 * S;
        const sd = 0.52 * S;
        const step = makeMesh(`station_front_stair_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.05 * S, 1, 2.5), matTrim);
        step.position.set(0, sh * 0.5 + si * 0.32 * S, frontPlinthZ + (0.98 - si * 0.34) * S);
        animGroup.add(step);
    }

    const hallBaseY = plinthTopY - 0.04 * S;
    const hall = markNamedPart(makeMesh('station_concourse_hall', makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.14 * S, 2, 2.5, 0.96), matWall));
    hall.position.set(0, hallBaseY + L.hallH * 0.5, L.hallZ);
    animGroup.add(hall);

    const hallDado = makeMesh('station_hall_dado', makeRoundedBox(L.hallW + 0.18 * S, 1.35 * S, L.hallD + 0.18 * S, 0.08 * S, 2, 2.5), matTrim);
    hallDado.position.set(0, hallBaseY + 0.675 * S, L.hallZ);
    animGroup.add(hallDado);

    const hallCornice = markNamedPart(makeMesh('station_hall_cornice', makeRoundedBox(L.hallW + 0.46 * S, 0.46 * S, L.hallD + 0.46 * S, 0.08 * S, 2, 2.5), matTrim));
    hallCornice.position.set(0, hallBaseY + L.hallH - 0.14 * S, L.hallZ);
    animGroup.add(hallCornice);

    const hallRoofY = hallBaseY + L.hallH + 0.02 * S;
    const hallRoof = markNamedPart(makeMesh('station_hall_roof', makeFlaredRoof(L.hallW + 0.72 * S, 2.45 * S, L.hallD + 0.72 * S, 0.24 * S, 0.14 * S, { ridgeAxis: 'x' }), matRoof));
    hallRoof.position.set(0, hallRoofY, L.hallZ);
    animGroup.add(hallRoof);

    const hallRidge = makeMesh('station_hall_ridge_crest', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW + 0.88 * S, 0.32 * S, 0.34 * S, 0.06 * S, 2, 2.5)), matBrass);
    hallRidge.position.set(0, hallRoofY + 2.52 * S, L.hallZ);
    animGroup.add(hallRidge);

    const hallFrontZ = L.hallZ + L.hallD * 0.5;
    const entryPortal = markNamedPart(makeMesh('station_entry_vestibule', makeRecessedPanel(3.8 * S, 3.8 * S, 0.92 * S, 0.38 * S, 0.62 * S, 0.06 * S), matTrim));
    entryPortal.position.set(0, hallBaseY + 1.90 * S, hallFrontZ + 0.22 * S);
    animGroup.add(entryPortal);

    const entryGlow = makeMesh('station_entry_glass', makeRoundedBox(2.92 * S, 2.95 * S, 0.10 * S, 0.03 * S, 1, 2.6), matGlow, false);
    entryGlow.position.set(0, hallBaseY + 1.88 * S, hallFrontZ + 0.24 * S);
    animGroup.add(entryGlow);

    for (const sx of [-1, 1]) {
        const mullion = makeMesh(`station_entry_mullion_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 2.95 * S, 0.18 * S, 0.03 * S, 1, 2.5), matIron);
        mullion.position.set(sx * 0.68 * S, hallBaseY + 1.88 * S, hallFrontZ + 0.32 * S);
        animGroup.add(mullion);
    }

    const canopyY = hallBaseY + 4.18 * S;
    const entryCanopy = markNamedPart(makeMesh('station_portico_canopy', makeRoundedBox(4.8 * S, 0.26 * S, 1.65 * S, 0.06 * S, 2, 2.5), matIron));
    entryCanopy.position.set(0, canopyY, hallFrontZ + 0.86 * S);
    entryCanopy.rotation.x = 0.09;
    animGroup.add(entryCanopy);

    const canopyGlass = makeMesh('station_portico_skylight', makeRoundedBox(4.2 * S, 0.12 * S, 1.18 * S, 0.03 * S, 1, 2.5), matGlass, false);
    canopyGlass.position.set(0, canopyY + 0.12 * S, hallFrontZ + 0.86 * S);
    canopyGlass.rotation.x = 0.09;
    animGroup.add(canopyGlass);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `station_canopy_tie_${sx > 0 ? 'l' : 'r'}`,
            [sx * 2.05 * S, canopyY + 1.25 * S, hallFrontZ],
            [sx * 2.05 * S, canopyY + 0.04 * S, hallFrontZ + 1.48 * S],
            0.055 * S, matIron, { parent: animGroup, embed: 0.04 * S }
        );
        const col = makeMesh(`station_portico_col_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.42 * S, 4.10 * S, 0.42 * S, 0.08 * S, 2, 2.4), matTrim);
        col.position.set(sx * 2.15 * S, hallBaseY + 2.05 * S, hallFrontZ + 1.40 * S);
        animGroup.add(col);
    }

    const pedimentPts = [[-2.65 * S, 0], [2.65 * S, 0], [2.35 * S, 0.42 * S], [0, 1.75 * S], [-2.35 * S, 0.42 * S]];
    const pedimentGeo = makeBeveledExtrude(pedimentPts, 0.56 * S, 0.05 * S, { axis: 'z', cornerRadius: 0.04 * S });
    const pediment = markNamedPart(makeMesh('station_front_pediment', pedimentGeo, matTrim));
    pediment.position.set(0, hallBaseY + 5.75 * S, hallFrontZ + 0.14 * S);
    animGroup.add(pediment);
    pedimentGeo.dispose();

    const marqueeBoard = makeMesh('station_marquee_housing', makeRoundedBox(4.35 * S, 0.96 * S, 0.34 * S, 0.06 * S, 2, 2.5), matIron);
    marqueeBoard.position.set(0, hallBaseY + 5.18 * S, hallFrontZ + 0.24 * S);
    animGroup.add(marqueeBoard);

    const matMarquee = makeCanvasDecal('mat_ts_marquee', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFF5DC';
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRAND CENTRAL', w * 0.5, h * 0.53, w - 64);
    }, { width: 512, height: 144, dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('station_marquee_decal', marqueeBoard, matMarquee, [3.98 * S, 0.76 * S], { face: '+z', surfaceOffset: 0.018 * S, parent: animGroup });

    const wingOffsetX = L.hallW * 0.5 + L.wingW * 0.5 - 0.35 * S;
    const wingMeshes = [];
    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
        const wx = sx * wingOffsetX;
        const wing = markNamedPart(makeMesh(`station_wing_${sideTag}`, makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.12 * S, 2, 2.5, 0.96), matWall));
        wing.position.set(wx, hallBaseY + L.wingH * 0.5, L.hallZ);
        animGroup.add(wing);
        wingMeshes.push(wing);

        const wDado = makeMesh(`station_wing_dado_${sideTag}`, makeRoundedBox(L.wingW + 0.16 * S, 1.20 * S, L.wingD + 0.16 * S, 0.06 * S, 1, 2.5), matTrim);
        wDado.position.set(wx, hallBaseY + 0.60 * S, L.hallZ);
        animGroup.add(wDado);

        const wCornice = makeMesh(`station_wing_cornice_${sideTag}`, makeRoundedBox(L.wingW + 0.36 * S, 0.38 * S, L.wingD + 0.36 * S, 0.06 * S, 1, 2.5), matTrim);
        wCornice.position.set(wx, hallBaseY + L.wingH - 0.12 * S, L.hallZ);
        animGroup.add(wCornice);

        const wRoof = makeMesh(`station_wing_roof_${sideTag}`, makeRoundedBox(L.wingW + 0.14 * S, 0.65 * S, L.wingD + 0.14 * S, 0.10 * S, 2, 2.5, 0.82), matRoof);
        wRoof.position.set(wx, hallBaseY + L.wingH + 0.28 * S, L.hallZ);
        animGroup.add(wRoof);
    }

    const rDome = 1.65 * S;
    const hDome = 1.85 * S;
    const domeBase = makeMesh('station_west_pavilion_drum', makeRoundedBox(3.4 * S, 1.05 * S, 3.4 * S, 0.10 * S, 2, 2.5), matTrim);
    domeBase.position.set(-wingOffsetX, hallBaseY + L.wingH + 0.85 * S, L.hallZ);
    animGroup.add(domeBase);

    const domeGeo = makeLatheProfile([
        [0, 0], [rDome, 0], [rDome * 0.97, hDome * 0.38], [rDome * 0.72, hDome * 0.74], [rDome * 0.28, hDome * 0.95], [0, hDome]
    ], 16);
    const domeMesh = markNamedPart(makeMesh('station_west_pavilion_dome', domeGeo, matRoof));
    domeMesh.position.set(-wingOffsetX, hallBaseY + L.wingH + 1.32 * S, L.hallZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const domeFinial = makeMesh('station_west_dome_finial', new THREE.SphereGeometry(0.24 * S, 10, 8), matBrass);
    domeFinial.position.set(-wingOffsetX, hallBaseY + L.wingH + 1.32 * S + hDome + 0.14 * S, L.hallZ);
    animGroup.add(domeFinial);

    const winFrameGeo = makeRecessedPanel(1.32 * S, 2.45 * S, 0.32 * S, 0.16 * S, 0.18 * S, 0.03 * S);
    const winGlassGeo = makeRoundedBox(0.96 * S, 2.08 * S, 0.08 * S, 0.02 * S, 1, 2.6);
    const wingFrontZ = L.hallZ + L.wingD * 0.5 + 0.06 * S;
    const wingBackZ = L.hallZ - L.wingD * 0.5 - 0.06 * S;
    const winPlacements = [
        ['lf1', -wingOffsetX - 0.92 * S, wingFrontZ, 0],
        ['lf2', -wingOffsetX + 0.78 * S, wingFrontZ, 0],
        ['rf1', wingOffsetX - 0.78 * S, wingFrontZ, 0],
        ['lb1', -wingOffsetX - 0.75 * S, wingBackZ, Math.PI],
        ['lb2', -wingOffsetX + 0.85 * S, wingBackZ, Math.PI],
        ['rb1', wingOffsetX - 0.85 * S, wingBackZ, Math.PI],
        ['hf1', -2.85 * S, hallFrontZ + 0.05 * S, 0],
        ['hf2', 2.85 * S, hallFrontZ + 0.05 * S, 0]
    ];
    for (const [tag, wx, wz, ry] of winPlacements) {
        const wf = makeMesh(`station_win_frame_${tag}`, winFrameGeo, matTrim);
        wf.position.set(wx, hallBaseY + 2.85 * S, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`station_win_glow_${tag}`, winGlassGeo, matGlow, false);
        wg.position.set(wx, hallBaseY + 2.85 * S, wz + (ry === 0 ? 0.02 * S : -0.02 * S));
        wg.rotation.y = ry;
        animGroup.add(wf, wg);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose();

    const towerBaseY = hallBaseY + L.wingH - 0.35 * S;
    const towerBase = makeMesh('station_tower_plinth', makeRoundedBox(L.towerW + 0.54 * S, 1.35 * S, L.towerW + 0.54 * S, 0.12 * S, 2, 2.5), matTrim);
    towerBase.position.set(L.towerX, towerBaseY + 0.675 * S, L.towerZ);
    animGroup.add(towerBase);

    const towerShaft = markNamedPart(makeMesh('station_clock_tower_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerShaftH, L.towerW, 0.14 * S, 2, 2.5, 0.92)), matWall));
    towerShaft.position.set(L.towerX, towerBaseY + L.towerShaftH * 0.5, L.towerZ);
    animGroup.add(towerShaft);

    const pilGeo = makeRoundedBox(0.46 * S, L.towerShaftH - 0.6 * S, 0.46 * S, 0.06 * S, 1, 2.5, 0.94);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`station_tower_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matTrim);
            pil.position.set(L.towerX + sx * (L.towerW * 0.46), towerBaseY + L.towerShaftH * 0.5, L.towerZ + sz * (L.towerW * 0.46));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    for (const [bi, frac] of [[1, 0.36], [2, 0.72]]) {
        const bw = L.towerW * (1 - 0.08 * frac) + 0.36 * S;
        const band = makeMesh(`station_tower_band_${bi}`, makeRoundedBox(bw, 0.34 * S, bw, 0.06 * S, 1, 2.5), matTrim);
        band.position.set(L.towerX, towerBaseY + L.towerShaftH * frac, L.towerZ);
        animGroup.add(band);
    }

    const slitGeo = makeRoundedBox(0.52 * S, 1.65 * S, 0.18 * S, 0.04 * S, 1, 2.5);
    for (const [si, rotY, ox, oz] of [[1, 0, 0, L.towerW * 0.48], [2, Math.PI, 0, -L.towerW * 0.48], [3, Math.PI * 0.5, L.towerW * 0.48, 0]]) {
        const slit = makeMesh(`station_tower_slit_${si}`, slitGeo, matGlow, false);
        slit.position.set(L.towerX + ox, towerBaseY + L.towerShaftH * 0.54, L.towerZ + oz);
        slit.rotation.y = rotY;
        animGroup.add(slit);
    }
    slitGeo.dispose();

    const belfryBaseY = towerBaseY + L.towerShaftH - 0.06 * S;
    const belfryW = L.towerW * 0.98;
    const towerBelfry = markNamedPart(makeMesh('station_clock_belfry', makeRoundedBox(belfryW, L.belfryH, belfryW, 0.12 * S, 2, 2.5), matTrim));
    towerBelfry.position.set(L.towerX, belfryBaseY + L.belfryH * 0.5, L.towerZ);
    animGroup.add(towerBelfry);

    const belfryCornice = makeMesh('station_belfry_cornice', makeRoundedBox(belfryW + 0.52 * S, 0.42 * S, belfryW + 0.52 * S, 0.08 * S, 2, 2.5), matBrass);
    belfryCornice.position.set(L.towerX, belfryBaseY + L.belfryH - 0.10 * S, L.towerZ);
    animGroup.add(belfryCornice);

    const matClock = makeCanvasDecal('mat_ts_clock_face', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = '#FFF8E8';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#2B2F38';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2); ctx2d.stroke();
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            const r0 = k % 3 === 0 ? r * 0.68 : r * 0.76;
            ctx2d.lineWidth = k % 3 === 0 ? 12 : 7;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * (r * 0.88), cy + Math.sin(a) * (r * 0.88));
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#1E222A';
        ctx2d.lineCap = 'round';
        ctx2d.lineWidth = 16;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx - r * 0.44, cy - r * 0.28); ctx2d.stroke();
        ctx2d.lineWidth = 11;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.56, cy - r * 0.36); ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 20, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, dayEmissive: '#FFF5DC', dayEmissiveIntensity: 0.18, nightEmissive: '#FFE4A8', nightEmissiveIntensity: 1.35 });

    const clockPts = [];
    for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        clockPts.push([Math.cos(a) * L.rClock * 1.12, Math.sin(a) * L.rClock * 1.12]);
    }
    const clockBezelZGeo = makeBeveledExtrude(clockPts, 0.24 * S, 0.04 * S, { axis: 'z', cornerRadius: 0.02 * S });
    const clockBezelXGeo = makeBeveledExtrude(clockPts, 0.24 * S, 0.04 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const clockY = belfryBaseY + L.belfryH * 0.5;
    const clockFaces = [
        ['f', '+z', 0, belfryW * 0.5 + 0.06 * S, clockBezelZGeo],
        ['b', '-z', 0, -(belfryW * 0.5 + 0.06 * S), clockBezelZGeo],
        ['l', '+x', belfryW * 0.5 + 0.06 * S, 0, clockBezelXGeo],
        ['r', '-x', -(belfryW * 0.5 + 0.06 * S), 0, clockBezelXGeo]
    ];
    for (const [tag, face, ox, oz, bezelGeo] of clockFaces) {
        const bezel = makeMesh(`station_clock_bezel_${tag}`, bezelGeo, matBrass);
        bezel.position.set(L.towerX + ox, clockY, L.towerZ + oz);
        animGroup.add(bezel);
        mountSurfaceDecal(`station_clock_dial_${tag}`, bezel, matClock, [L.rClock * 1.88, L.rClock * 1.88], {
            face, shape: 'circle', surfaceOffset: 0.016 * S, parent: animGroup
        });
    }
    clockBezelZGeo.dispose(); clockBezelXGeo.dispose();

    const spireBaseY = belfryBaseY + L.belfryH;
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(belfryW * 0.68, L.spireH, 4)));
    spireGeo.rotateY(Math.PI * 0.25);
    const towerSpire = markNamedPart(makeMesh('station_clock_spire', spireGeo, matRoof));
    towerSpire.position.set(L.towerX, spireBaseY + L.spireH * 0.5 - 0.06 * S, L.towerZ);
    animGroup.add(towerSpire);
    spireGeo.dispose();

    const spireTopY = spireBaseY + L.spireH;
    makeStrutBetween('station_spire_finial_mast', [L.towerX, spireTopY - 0.35 * S, L.towerZ], [L.towerX, spireTopY + 1.15 * S, L.towerZ], [0.10 * S, 0.04 * S], matBrass, { parent: animGroup, embed: 0.05 * S });
    const beacon = markNamedPart(makeMesh('station_spire_beacon', new THREE.SphereGeometry(0.26 * S, 10, 8), matGlow, false));
    beacon.position.set(L.towerX, spireTopY + 1.24 * S, L.towerZ);
    animGroup.add(beacon);

    const shedMeshes = [];
    if (hasTrainShed) {
        const shedCenterZ = L.hallZ - L.hallD * 0.5 - L.shedD * 0.5 + 0.16 * S;
        const platformDeck = markNamedPart(makeMesh('station_platform_deck', makeRoundedBox(L.shedW + 1.2 * S, 0.52 * S, L.shedD + 0.4 * S, 0.08 * S, 2, 2.5), matTrim));
        platformDeck.position.set(0, plinthTopY + 0.24 * S, shedCenterZ);
        animGroup.add(platformDeck);
        shedMeshes.push(platformDeck);

        const railTrackY = plinthTopY + 0.54 * S;
        for (const [ti, tz] of [[1, shedCenterZ - 1.35 * S], [2, shedCenterZ - 0.45 * S]]) {
            const rail = makeMesh(`station_track_rail_${ti}`, makeRoundedBox(L.shedW + 1.4 * S, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.5), matIron);
            rail.position.set(0, railTrackY, tz);
            animGroup.add(rail);
        }

        const archPts = [];
        const segs = 14;
        for (let k = 0; k <= segs; k++) {
            const a = (k / segs) * Math.PI;
            archPts.push([Math.cos(a) * L.rShedOuter, Math.sin(a) * L.rShedOuter]);
        }
        for (let k = segs; k >= 0; k--) {
            const a = (k / segs) * Math.PI;
            archPts.push([Math.cos(a) * L.rShedInner, Math.sin(a) * L.rShedInner]);
        }
        const ribGeo = makeBeveledExtrude(archPts, 0.34 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.02 * S });
        for (let ri = 0; ri < 4; ri++) {
            const rz = shedCenterZ - L.shedD * 0.44 + (ri / 3) * (L.shedD * 0.88);
            const rib = makeMesh(`station_shed_arch_rib_${ri + 1}`, ribGeo, matIron);
            rib.position.set(0, L.shedSpringY, rz);
            animGroup.add(rib);
            shedMeshes.push(rib);
        }
        ribGeo.dispose();

        const glassPts = [];
        const rGOut = L.rShedOuter - 0.06 * S;
        const rGIn = L.rShedOuter - 0.18 * S;
        for (let k = 0; k <= segs; k++) {
            const a = (k / segs) * Math.PI;
            glassPts.push([Math.cos(a) * rGOut, Math.sin(a) * rGOut]);
        }
        for (let k = segs; k >= 0; k--) {
            const a = (k / segs) * Math.PI;
            glassPts.push([Math.cos(a) * rGIn, Math.sin(a) * rGIn]);
        }
        const vaultGeo = makeBeveledExtrude(glassPts, L.shedD - 0.24 * S, 0.02 * S, { axis: 'z' });
        const shedVault = markNamedPart(makeMesh('station_shed_glass_vault', vaultGeo, matGlass, false));
        shedVault.position.set(0, L.shedSpringY, shedCenterZ);
        animGroup.add(shedVault);
        shedMeshes.push(shedVault);
        vaultGeo.dispose();

        const pierGeo = makeRoundedBox(0.68 * S, L.shedSpringY - plinthTopY + 0.24 * S, 0.68 * S, 0.08 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pier = makeMesh(`station_shed_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matStone);
                pier.position.set(sx * (L.rShedOuter - 0.18 * S), plinthTopY + (L.shedSpringY - plinthTopY) * 0.5, shedCenterZ + sz * (L.shedD * 0.42));
                animGroup.add(pier);
            }
        }
        pierGeo.dispose();
    }

    if (hasFloodlights) {
        const bollardGeo = makeRoundedBox(0.46 * S, 0.96 * S, 0.46 * S, 0.07 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        for (const [fx, fz] of [[-0.86, 0.86], [0.86, 0.86], [-0.86, -0.86], [0.86, -0.86]]) {
            const post = makeMesh(`station_flood_bollard_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, bollardGeo, matIron);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.32 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`station_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.54 * S, post.position.z);
            animGroup.add(lens);
        }
        bollardGeo.dispose(); lensGeo.dispose();

        const lampGlobeGeo = new THREE.SphereGeometry(0.24 * S, 10, 8);
        for (const sx of [-1, 1]) {
            const lx = sx * 3.35 * S;
            const lz = frontPlinthZ - 0.48 * S;
            makeStrutBetween(`station_heritage_lamp_${sx > 0 ? 'l' : 'r'}`, [lx, plinthTopY, lz], [lx, plinthTopY + 2.65 * S, lz], [0.10 * S, 0.06 * S], matIron, { parent: animGroup, embed: 0.04 * S });
            const globe = makeMesh(`station_heritage_globe_${sx > 0 ? 'l' : 'r'}`, lampGlobeGeo, matGlow, false);
            globe.position.set(lx, plinthTopY + 2.82 * S, lz);
            animGroup.add(globe);
        }
        lampGlobeGeo.dispose();

        const kioskX = -5.85 * S;
        const kioskZ = frontPlinthZ - 0.72 * S;
        const kioskBody = markNamedPart(makeMesh('station_departure_kiosk', makeRoundedBox(1.85 * S, 2.25 * S, 0.42 * S, 0.06 * S, 2, 2.5), matIron));
        kioskBody.position.set(kioskX, plinthTopY + 1.12 * S, kioskZ);
        animGroup.add(kioskBody);

        const matBoard = makeCanvasDecal('mat_ts_departure_board', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('DEPARTURES', 38, 66, w - 76);
            ctx2d.fillStyle = '#EAF2FF';
            ctx2d.font = '26px monospace';
            ctx2d.fillText('01 EXPRESS  10:15', 38, 128, w - 76);
            ctx2d.fillText('02 NORTH    10:30', 38, 178, w - 76);
            ctx2d.fillText('03 HARBOR   10:45', 38, 228, w - 76);
        }, { width: 384, height: 320, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.30 });
        mountSurfaceDecal('station_departure_decal', kioskBody, matBoard, [1.56 * S, 1.32 * S], { face: '+z', offsetUV: [0, 0.20 * S], surfaceOffset: 0.016 * S, parent: animGroup });
    }

    addSocket('front_entry', animGroup, [0, plinthTopY, frontPlinthZ + 1.25 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.towerX, spireTopY + 1.55 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('wall_mount', animGroup, [-2.85 * S, hallBaseY + 4.45 * S, hallFrontZ + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, hall, ...wingMeshes, domeMesh], { name: 'col_station_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerShaft, towerBelfry, towerSpire], { name: 'col_station_clock_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (hasTrainShed && shedMeshes.length > 0) {
        addAutoCollider(shedMeshes, { name: 'col_station_train_shed', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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