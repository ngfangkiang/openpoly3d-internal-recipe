// Asset: industrial_factory_building | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama
// Silhouette: Sawtooth production hall + asymmetric smokestack + optional silo/gantry & floodlights

export const meta = {
    id: 'industrial_factory_building',
    name: 'Industrial Factory Building',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'building_exterior', 'night_windows', 'night_beacon'],
    sceneTags: ['factory', 'industrial', 'building', 'foundry', 'smokestack', 'warehouse', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brick_iron', options: ['brick_iron', 'steel_hazard', 'teal_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasSiloAndGantry: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Brick Iron Foundry',
            values: { colorway: 'brick_iron', accentColor: '', stackHeightRatio: 1.0, hasSiloAndGantry: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Workshop Hall',
            values: { colorway: 'steel_hazard', accentColor: '', stackHeightRatio: 0.85, hasSiloAndGantry: false, hasFloodlights: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Heavy Plant',
            values: { colorway: 'brick_iron', accentColor: '', stackHeightRatio: 1.15, hasSiloAndGantry: true, hasFloodlights: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Shift Foundry',
            values: { colorway: 'teal_foundry', accentColor: '#FF9E2C', stackHeightRatio: 1.05, hasSiloAndGantry: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Yard Steelworks',
            values: { colorway: 'steel_hazard', accentColor: '#00E5FF', stackHeightRatio: 0.95, hasSiloAndGantry: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['industrial_overhead_gantry_crane', 'factory_conveyor_sorter_line', 'industrial_forklift_loader', 'heavy_power_transformer_substation'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brick_iron', 'steel_hazard', 'teal_foundry'], 'brick_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeightRatio = clamp(options.stackHeightRatio, 0.85, 1.15, 1.0);
    const hasSiloAndGantry = options.hasSiloAndGantry !== undefined ? Boolean(options.hasSiloAndGantry) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, stackHeightRatio, hasSiloAndGantry, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brick_iron: { wall: '#A8523E', roof: '#46505C', concrete: '#7A828E', steel: '#3A414A', hazard: '#E5A938', glow: '#FF9E2C' },
        steel_hazard: { wall: '#636E7B', roof: '#343C46', concrete: '#707882', steel: '#2E343C', hazard: '#F2B830', glow: '#00E5FF' },
        teal_foundry: { wall: '#3C6E71', roof: '#2E3B46', concrete: '#757F86', steel: '#333A42', hazard: '#E88D38', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.brick_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = 20.4 * S;
    const plinthH = 0.92 * S;
    const plinthD = 16.0 * S;
    const apronH = 0.36 * S;
    const hallW = 13.6 * S;
    const hallH = 9.4 * S;
    const hallD = 11.0 * S;
    const stackPlinthH = 3.2 * S;
    const stackShaftH = 21.8 * S * stackHeightRatio;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD,
        apronW: 18.4 * S, apronH, apronD: 14.2 * S,
        hallW, hallH, hallD,
        hallX: -1.1 * S, hallZ: 0.4 * S,
        dadoH: 2.15 * S,
        parapetH: 0.62 * S,
        sawH: 2.35 * S,
        stackX: -6.8 * S, stackZ: -4.2 * S,
        stackPlinthW: 3.3 * S, stackPlinthH, stackShaftH,
        rStackBot: 1.24 * S, rStackTop: 0.68 * S,
        siloX: 7.4 * S, siloZ: -1.8 * S,
        rSilo: 2.05 * S, siloH: 10.6 * S,
        hasSiloAndGantry, hasFloodlights
    });

    const matConcrete = makeMat('mat_fac_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.90, metalness: 0.02 });
    const matWall = makeMat('mat_fac_wall', 'primary_surface', { color: pal.wall, roughness: 0.82, metalness: 0.04, microKind: 'stone' });
    const matRoof = makeMat('mat_fac_roof', 'secondary_trim', { color: pal.roof, roughness: 0.56, metalness: 0.16, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_fac_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrightSteel = makeMat('mat_fac_bright_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matHazard = makeMat('mat_fac_hazard', 'secondary_trim', { color: pal.hazard, roughness: 0.44, metalness: 0.08 });
    const matWindow = makeMat('mat_fac_window', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_fac_beacon', 'emissive_core', {
        color: '#FF3B30', roughness: 0.12, metalness: 0.08,
        emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brick_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fac_wall) matByName.mat_fac_wall.color.set(p.wall);
        if (matByName.mat_fac_roof) matByName.mat_fac_roof.color.set(p.roof);
        if (matByName.mat_fac_concrete) matByName.mat_fac_concrete.color.set(p.concrete);
        if (matByName.mat_fac_steel) matByName.mat_fac_steel.color.set(p.steel);
        if (matByName.mat_fac_hazard) matByName.mat_fac_hazard.color.set(p.hazard);
        if (matByName.mat_fac_window) {
            matByName.mat_fac_window.color.set(g);
            setDayEmissive(matByName.mat_fac_window, g, 0.22);
            setNightEmissive(matByName.mat_fac_window, g, 1.45);
        }
        if (matByName.mat_fac_beacon) {
            setDayEmissive(matByName.mat_fac_beacon, '#FF3B30', 0.45);
            setNightEmissive(matByName.mat_fac_beacon, '#FF3B30', 1.85);
        }
    });

    const plinth = markNamedPart(makeMesh('factory_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.18 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apron = makeMesh('factory_plinth_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.12 * S, 2, 2.45), matRoof);
    apron.position.set(0, L.plinthH + L.apronH * 0.5 - 0.03 * S, 0);
    animGroup.add(apron);

    const deckY = L.plinthH + L.apronH - 0.05 * S;

    const hallMesh = markNamedPart(makeMesh('factory_main_hall', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.16 * S, 2, 2.45, 0.96)), matWall));
    hallMesh.position.set(L.hallX, deckY + L.hallH * 0.5, L.hallZ);
    animGroup.add(hallMesh);

    const dadoMesh = makeMesh('factory_concrete_dado', makeRoundedBox(L.hallW + 0.34 * S, L.dadoH, L.hallD + 0.34 * S, 0.10 * S, 2, 2.5), matConcrete);
    dadoMesh.position.set(L.hallX, deckY + L.dadoH * 0.5, L.hallZ);
    animGroup.add(dadoMesh);

    const hallTopY = deckY + L.hallH;
    const parapetMesh = markNamedPart(makeMesh('factory_parapet_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW * 0.96 + 0.44 * S, L.parapetH, L.hallD * 0.96 + 0.44 * S, 0.08 * S, 2, 2.5)), matRoof));
    parapetMesh.position.set(L.hallX, hallTopY - L.parapetH * 0.35, L.hallZ);
    animGroup.add(parapetMesh);

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.hallH - L.dadoH - L.parapetH * 0.6, 0.56 * S, 0.06 * S, 1, 2.5));
    const pilY = deckY + L.dadoH + (L.hallH - L.dadoH - L.parapetH * 0.6) * 0.5 - 0.04 * S;
    const pilXOffsets = [-L.hallW * 0.48, -L.hallW * 0.16, L.hallW * 0.16, L.hallW * 0.48];
    for (let pi = 0; pi < pilXOffsets.length; pi++) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`factory_pilaster_${pi + 1}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matSteel);
            pil.position.set(L.hallX + pilXOffsets[pi], pilY, L.hallZ + sz * (L.hallD * 0.485));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    const sawCount = 3;
    const bayD = (L.hallD * 0.84) / sawCount;
    const sawPts = [
        [-bayD * 0.48, -0.06 * S],
        [bayD * 0.48, -0.06 * S],
        [bayD * 0.48, L.sawH],
        [bayD * 0.34, L.sawH]
    ];
    const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sawPts, L.hallW * 0.86, 0.08 * S, { axis: 'x', cornerRadius: 0.05 * S }));
    const sawGlassGeo = makeRoundedBox(L.hallW * 0.78, L.sawH * 0.58, 0.14 * S, 0.03 * S, 1, 2.5);
    for (let bi = 0; bi < sawCount; bi++) {
        const bz = L.hallZ - L.hallD * 0.42 + (bi + 0.5) * bayD;
        const bay = makeMesh(`factory_sawtooth_bay_${bi + 1}`, sawGeo, matRoof);
        bay.position.set(L.hallX, hallTopY + 0.08 * S, bz);
        animGroup.add(bay);
        const sGlass = makeMesh(`factory_sawtooth_glass_${bi + 1}`, sawGlassGeo, matWindow, false);
        sGlass.position.set(L.hallX, hallTopY + L.sawH * 0.52, bz + bayD * 0.48 + 0.04 * S);
        animGroup.add(sGlass);
    }
    sawGeo.dispose();
    sawGlassGeo.dispose();

    const frontWallZ = L.hallZ + L.hallD * 0.5;
    const bayX = L.hallX - 1.9 * S;
    const loadingBay = markNamedPart(makeMesh('factory_loading_bay', makeRecessedPanel(4.2 * S, 4.1 * S, 0.92 * S, 0.34 * S, 0.62 * S, 0.06 * S), matSteel));
    loadingBay.position.set(bayX, deckY + 2.05 * S, frontWallZ + 0.24 * S);
    animGroup.add(loadingBay);

    const shutterMesh = makeMesh('factory_shutter_door', makeRoundedBox(3.42 * S, 3.35 * S, 0.16 * S, 0.04 * S, 1, 2.5), matBrightSteel);
    shutterMesh.position.set(bayX, deckY + 1.98 * S, frontWallZ + 0.18 * S);
    animGroup.add(shutterMesh);

    const canopyMesh = markNamedPart(makeMesh('factory_loading_canopy', makeRoundedBox(5.1 * S, 0.32 * S, 2.05 * S, 0.06 * S, 2, 2.45), matHazard));
    canopyMesh.position.set(bayX, deckY + 4.42 * S, frontWallZ + 1.12 * S);
    canopyMesh.rotation.x = 0.12;
    animGroup.add(canopyMesh);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `factory_canopy_strut_${sgn > 0 ? 'l' : 'r'}`,
            [bayX + sgn * 2.15 * S, deckY + 5.75 * S, frontWallZ - 0.08 * S],
            [bayX + sgn * 2.15 * S, deckY + 4.35 * S, frontWallZ + 1.85 * S],
            0.09 * S, matSteel, { parent: animGroup, embed: 0.06 * S }
        );
        const bumper = makeMesh(`factory_dock_bumper_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.38 * S, 1.35 * S, 0.46 * S, 0.06 * S, 1, 2.5), matHazard);
        bumper.position.set(bayX + sgn * 2.28 * S, deckY + 0.68 * S, frontWallZ + 0.56 * S);
        animGroup.add(bumper);
    }

    const rampMesh = makeMesh('factory_loading_ramp', makeRoundedBox(4.4 * S, 0.28 * S, 1.55 * S, 0.06 * S, 1, 2.5), matConcrete);
    rampMesh.position.set(bayX, L.plinthH + 0.16 * S, frontWallZ + 1.25 * S);
    animGroup.add(rampMesh);

    const signFrame = markNamedPart(makeMesh('factory_brand_sign_frame', makeRoundedBox(5.6 * S, 1.65 * S, 0.34 * S, 0.07 * S, 2, 2.5), matSteel));
    signFrame.position.set(L.hallX + 1.6 * S, hallTopY - 1.35 * S, frontWallZ + 0.08 * S);
    animGroup.add(signFrame);

    const matSignDecal = makeCanvasDecal('mat_fac_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232931';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(36, 36, 18, h - 72);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECTOR 04', 76, h * 0.42, w - 112);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('HEAVY MANUFACTURING', 78, h * 0.74, w - 114);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.14, dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.75 });
    mountSurfaceDecal('factory_brand_sign_decal', signFrame, matSignDecal, [5.1 * S, 1.36 * S], { face: '+z', surfaceOffset: 0.018 * S, parent: animGroup });

    const matHazardDecal = makeCanvasDecal('mat_fac_hazard_stripe', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B830';
        for (let sx = -h; sx < w + h; sx += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h);
            ctx2d.lineTo(sx + 32, h);
            ctx2d.lineTo(sx + 32 + h, 0);
            ctx2d.lineTo(sx + h, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 96, roughness: 0.48, metalness: 0.08 });
    mountSurfaceDecal('factory_bay_hazard_decal', loadingBay, matHazardDecal, [3.85 * S, 0.34 * S], { face: '+z', offsetUV: [0, 1.82 * S], surfaceOffset: 0.018 * S, parent: animGroup });

    const winFrameGeo = makeRecessedPanel(2.35 * S, 1.85 * S, 0.34 * S, 0.18 * S, 0.20 * S, 0.035 * S);
    const winGlassGeo = makeRoundedBox(1.92 * S, 1.44 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const frontWinPositions = [
        [L.hallX + 3.4 * S, deckY + 3.45 * S],
        [L.hallX - 4.4 * S, deckY + 6.45 * S],
        [L.hallX + 3.4 * S, deckY + 6.45 * S]
    ];
    for (let wi = 0; wi < frontWinPositions.length; wi++) {
        const [wx, wy] = frontWinPositions[wi];
        const taperAtY = 1 - 0.04 * ((wy - deckY) / L.hallH);
        const wz = L.hallZ + L.hallD * 0.5 * taperAtY + 0.05 * S;
        const wf = makeMesh(`factory_front_win_frame_${wi + 1}`, winFrameGeo, matSteel);
        wf.position.set(wx, wy, wz);
        const wg = makeMesh(`factory_front_win_glass_${wi + 1}`, winGlassGeo, matWindow, false);
        wg.position.set(wx, wy, wz + 0.02 * S);
        animGroup.add(wf, wg);
    }

    const rearWallZ = L.hallZ - L.hallD * 0.5;
    const rearDoor = makeMesh('factory_rear_service_door', makeRecessedPanel(2.2 * S, 3.0 * S, 0.52 * S, 0.24 * S, 0.34 * S, 0.04 * S), matSteel);
    rearDoor.position.set(L.hallX + 2.4 * S, deckY + 1.50 * S, rearWallZ - 0.12 * S);
    rearDoor.rotation.y = Math.PI;
    animGroup.add(rearDoor);

    const rearWinXs = [L.hallX - 4.2 * S, L.hallX, L.hallX + 4.2 * S];
    for (let ri = 0; ri < rearWinXs.length; ri++) {
        const wy = deckY + 6.2 * S;
        const taperAtY = 1 - 0.04 * ((wy - deckY) / L.hallH);
        const wz = L.hallZ - L.hallD * 0.5 * taperAtY - 0.05 * S;
        const wf = makeMesh(`factory_rear_win_frame_${ri + 1}`, winFrameGeo, matSteel);
        wf.position.set(rearWinXs[ri], wy, wz);
        wf.rotation.y = Math.PI;
        const wg = makeMesh(`factory_rear_win_glass_${ri + 1}`, winGlassGeo, matWindow, false);
        wg.position.set(rearWinXs[ri], wy, wz - 0.02 * S);
        wg.rotation.y = Math.PI;
        animGroup.add(wf, wg);
    }

    const transformerBox = makeMesh('factory_rear_transformer', makeRoundedBox(2.8 * S, 2.6 * S, 1.65 * S, 0.08 * S, 2, 2.5), matRoof);
    transformerBox.position.set(L.hallX - 1.6 * S, deckY + 1.30 * S, rearWallZ - 0.96 * S);
    animGroup.add(transformerBox);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`factory_rear_conduit_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.32 * S, 3.8 * S, 0.32 * S, 0.06 * S, 1, 2.5), matBrightSteel);
        pipe.position.set(L.hallX - 1.6 * S + sgn * 0.82 * S, deckY + 3.2 * S, rearWallZ - 0.36 * S);
        animGroup.add(pipe);
    }

    for (let si = 0; si < 2; si++) {
        const sz = L.hallZ - 2.4 * S + si * 4.8 * S;
        const wy = deckY + 5.6 * S;
        const taperAtY = 1 - 0.04 * ((wy - deckY) / L.hallH);
        const wx = L.hallX - L.hallW * 0.5 * taperAtY - 0.05 * S;
        const wf = makeMesh(`factory_side_win_frame_${si + 1}`, winFrameGeo, matSteel);
        wf.position.set(wx, wy, sz);
        wf.rotation.y = -Math.PI * 0.5;
        const wg = makeMesh(`factory_side_win_glass_${si + 1}`, winGlassGeo, matWindow, false);
        wg.position.set(wx - 0.02 * S, wy, sz);
        wg.rotation.y = -Math.PI * 0.5;
        animGroup.add(wf, wg);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();

    const ventGeo = makeRecessedPanel(0.42 * S, 1.85 * S, 2.1 * S, 0.16 * S, 0.22 * S, 0.035 * S, { upAxis: '+x' });
    for (let vi = 0; vi < 2; vi++) {
        const vz = L.hallZ - 2.3 * S + vi * 4.6 * S;
        const vent = makeMesh(`factory_side_exhaust_${vi + 1}`, ventGeo, matSteel);
        vent.position.set(L.hallX + L.hallW * 0.5 + 0.06 * S, deckY + 4.8 * S, vz);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    const hvacGeo = makeRoundedBox(2.2 * S, 1.25 * S, 1.85 * S, 0.08 * S, 2, 2.5);
    const cowlGeo = makeRoundedBox(1.15 * S, 0.92 * S, 1.15 * S, 0.08 * S, 1, 2.5);
    for (let hi = 0; hi < 2; hi++) {
        const hx = L.hallX - 3.6 * S + hi * 7.2 * S;
        const hvac = makeMesh(`factory_roof_hvac_${hi + 1}`, hvacGeo, matBrightSteel);
        hvac.position.set(hx, hallTopY + 0.62 * S, L.hallZ + L.hallD * 0.36);
        const cowl = makeMesh(`factory_roof_vent_${hi + 1}`, cowlGeo, matSteel);
        cowl.position.set(hx, hallTopY + 1.38 * S, L.hallZ + L.hallD * 0.36);
        animGroup.add(hvac, cowl);
    }
    hvacGeo.dispose();
    cowlGeo.dispose();

    const stackPlinth = markNamedPart(makeMesh('factory_stack_plinth', makeRoundedBox(L.stackPlinthW, L.stackPlinthH, L.stackPlinthW, 0.14 * S, 2, 2.5, 0.90), matConcrete));
    stackPlinth.position.set(L.stackX, deckY + L.stackPlinthH * 0.5, L.stackZ);
    animGroup.add(stackPlinth);

    const stackBaseY = deckY + L.stackPlinthH - 0.08 * S;
    const stackPts = [
        [0, 0],
        [L.rStackBot, 0],
        [L.rStackBot * 0.94, L.stackShaftH * 0.25],
        [L.rStackTop * 1.12, L.stackShaftH * 0.85],
        [L.rStackTop, L.stackShaftH * 0.96],
        [L.rStackTop * 1.16, L.stackShaftH],
        [0, L.stackShaftH]
    ];
    const stackShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(stackPts, 16, null, 35));
    const stackShaft = markNamedPart(makeMesh('factory_smokestack_shaft', stackShaftGeo, matWall));
    stackShaft.position.set(L.stackX, stackBaseY, L.stackZ);
    animGroup.add(stackShaft);
    stackShaftGeo.dispose();

    const stackTopY = stackBaseY + L.stackShaftH;
    for (let ri = 1; ri <= 4; ri++) {
        const frac = ri * 0.21;
        const rAtFrac = L.rStackBot + (L.rStackTop - L.rStackBot) * frac + 0.10 * S;
        const ringGeo = new THREE.CylinderGeometry(rAtFrac, rAtFrac * 1.03, 0.34 * S, 16);
        const ring = makeMesh(`factory_stack_ring_${ri}`, ringGeo, ri === 4 ? matHazard : matSteel);
        ring.position.set(L.stackX, stackBaseY + L.stackShaftH * frac, L.stackZ);
        animGroup.add(ring);
        ringGeo.dispose();
    }

    const crownGeo = new THREE.CylinderGeometry(L.rStackTop * 1.24, L.rStackTop * 1.06, 0.68 * S, 16);
    const stackCrown = makeMesh('factory_stack_crown', crownGeo, matSteel);
    stackCrown.position.set(L.stackX, stackTopY - 0.16 * S, L.stackZ);
    animGroup.add(stackCrown);
    crownGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.32 * S, 10, 8);
    const stackBeacon = makeMesh('factory_stack_beacon', beaconGeo, matBeacon, false);
    stackBeacon.position.set(L.stackX + L.rStackTop * 0.92, stackTopY + 0.32 * S, L.stackZ);
    animGroup.add(stackBeacon);
    beaconGeo.dispose();

    makeStrutBetween(
        'factory_stack_flue_duct',
        [L.hallX - L.hallW * 0.42, deckY + L.hallH * 0.68, L.hallZ - L.hallD * 0.32],
        [L.stackX, stackBaseY + 2.8 * S, L.stackZ],
        0.58 * S, matSteel, { parent: animGroup, embed: 0.25 * S }
    );

    if (L.hasSiloAndGantry) {
        const siloBase = makeMesh('factory_silo_base', makeRoundedBox(L.rSilo * 2.15, 1.35 * S, L.rSilo * 2.15, 0.12 * S, 2, 2.5), matConcrete);
        siloBase.position.set(L.siloX, deckY + 0.675 * S, L.siloZ);
        animGroup.add(siloBase);

        const siloY0 = deckY + 1.28 * S;
        const siloPts = [
            [0, 0],
            [L.rSilo * 0.92, 0],
            [L.rSilo, 0.55 * S],
            [L.rSilo, L.siloH * 0.84],
            [L.rSilo * 0.86, L.siloH * 0.94],
            [L.rSilo * 0.38, L.siloH],
            [0, L.siloH]
        ];
        const siloGeo = bakeConvexEdgeHighlight(makeLatheProfile(siloPts, 18, null, 35));
        const siloTank = markNamedPart(makeMesh('factory_storage_silo', siloGeo, matBrightSteel));
        siloTank.position.set(L.siloX, siloY0, L.siloZ);
        animGroup.add(siloTank);
        siloGeo.dispose();

        for (let sb = 1; sb <= 2; sb++) {
            const bandGeo = new THREE.CylinderGeometry(L.rSilo + 0.12 * S, L.rSilo + 0.12 * S, 0.36 * S, 18);
            const band = makeMesh(`factory_silo_band_${sb}`, bandGeo, sb === 2 ? matHazard : matSteel);
            band.position.set(L.siloX, siloY0 + L.siloH * (0.28 * sb), L.siloZ);
            animGroup.add(band);
            bandGeo.dispose();
        }

        const capGeo = makeRoundedBox(1.15 * S, 0.72 * S, 1.15 * S, 0.08 * S, 1, 2.5);
        const siloCap = makeMesh('factory_silo_cap', capGeo, matSteel);
        siloCap.position.set(L.siloX, siloY0 + L.siloH + 0.24 * S, L.siloZ);
        animGroup.add(siloCap);
        capGeo.dispose();

        const hallRightX = L.hallX + L.hallW * 0.48;
        makeStrutBetween(
            'factory_gantry_pipe_upper',
            [hallRightX, deckY + L.hallH * 0.76, L.siloZ],
            [L.siloX, siloY0 + L.siloH * 0.72, L.siloZ],
            0.34 * S, matSteel, { parent: animGroup, embed: 0.22 * S }
        );
        makeStrutBetween(
            'factory_gantry_pipe_lower',
            [hallRightX, deckY + L.hallH * 0.56, L.siloZ],
            [L.siloX, siloY0 + L.siloH * 0.52, L.siloZ],
            0.26 * S, matHazard, { parent: animGroup, embed: 0.22 * S }
        );
        const gantryPost = makeMesh('factory_gantry_support', makeRoundedBox(0.46 * S, L.hallH * 0.72, 0.46 * S, 0.05 * S, 1, 2.5), matSteel);
        gantryPost.position.set((hallRightX + L.siloX) * 0.5, deckY + L.hallH * 0.36, L.siloZ);
        animGroup.add(gantryPost);
    }

    if (L.hasFloodlights) {
        const postGeo = makeRoundedBox(0.36 * S, 2.85 * S, 0.36 * S, 0.05 * S, 1, 2.5);
        const headGeo = makeRoundedBox(0.76 * S, 0.48 * S, 0.52 * S, 0.06 * S, 1, 2.5);
        const lensGeo = makeRoundedBox(0.58 * S, 0.32 * S, 0.14 * S, 0.03 * S, 1, 2.5);
        const corners = [
            ['fl', -0.88, 0.86],
            ['fr', 0.88, 0.86],
            ['bl', -0.88, -0.86],
            ['br', 0.88, -0.86]
        ];
        for (const [tag, xr, zr] of corners) {
            const post = makeMesh(`factory_floodlight_post_${tag}`, postGeo, matSteel);
            placeOnPlinth(post, plinth, { xRatio: xr, zRatio: zr, margin: 0.36 * S, embed: 0.06 * S });
            animGroup.add(post);
            const head = makeMesh(`factory_floodlight_head_${tag}`, headGeo, matRoof);
            head.position.set(post.position.x, post.position.y + 1.56 * S, post.position.z);
            animGroup.add(head);
            const lens = makeMesh(`factory_floodlight_lens_${tag}`, lensGeo, matWindow, false);
            lens.position.set(post.position.x, post.position.y + 1.56 * S, post.position.z + (zr > 0 ? -0.26 * S : 0.26 * S));
            animGroup.add(lens);
        }
        postGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [bayX, L.plinthH, frontWallZ + 1.95 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.hallX, hallTopY + L.sawH + 0.18 * S, L.hallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.hallX + 1.6 * S, hallTopY - 1.35 * S, frontWallZ + 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [L.stackX, stackTopY + 0.15 * S, L.stackZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });

    addAutoCollider(plinth, { name: 'col_factory_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(hallMesh, { name: 'col_factory_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([stackPlinth, stackShaft], { name: 'col_factory_smokestack', type: 'box', parentNode: animGroup, layer: 'architecture' });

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