// Asset: harbor_lighthouse_tower | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama (+ beacon_rotor_pivot, entry_door_pivot)
export const meta = {
    id: 'harbor_lighthouse_tower',
    name: 'Harbor Lighthouse Tower',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'maritime_navigation'],
    sceneTags: ['landmark', 'lighthouse', 'harbor', 'tower', 'port', 'maritime', 'beacon', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_cream', options: ['crimson_cream', 'navy_stone', 'emerald_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.12, step: 0.02 },
        hasKeeperAnnex: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Harbor Beacon',
            values: { colorway: 'crimson_cream', accentColor: '', towerHeightRatio: 1.0, hasKeeperAnnex: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stone Watchtower',
            values: { colorway: 'navy_stone', accentColor: '', towerHeightRatio: 0.9, hasKeeperAnnex: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Port Lighthouse',
            values: { colorway: 'crimson_cream', accentColor: '', towerHeightRatio: 1.12, hasKeeperAnnex: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Storm Beacon',
            values: { colorway: 'navy_stone', accentColor: '#FF9E2C', towerHeightRatio: 1.04, hasKeeperAnnex: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emerald Brass Spire',
            values: { colorway: 'emerald_brass', accentColor: '#00E5FF', towerHeightRatio: 1.08, hasKeeperAnnex: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['harbor_gantry_crane', 'coastal_breakwater_pier', 'harbor_tugboat_vessel', 'maritime_buoy_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFlaredRoof, makeTaperedTube, makeStrutBetween, mountPivotAtLocal,
        makeOffsetGroup, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions,
        inferHeroMechVehicleRoleProfile, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_cream', 'navy_stone', 'emerald_brass'], 'crimson_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.9, 1.12, 1.0);
    const hasKeeperAnnex = options.hasKeeperAnnex !== undefined ? Boolean(options.hasKeeperAnnex) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, hasKeeperAnnex, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_cream: {
            primary: '#F2ECE1', stripe: '#C93B4B', stone: '#7A828E', darkStone: '#444B56',
            iron: '#2E343E', brass: '#D4A24C', wood: '#8C5B34', glass: '#8FD3F4',
            beacon: '#FF9E2C', winGlow: '#FFC86B'
        },
        navy_stone: {
            primary: '#E6E9EE', stripe: '#2B4E84', stone: '#6E7785', darkStone: '#383F4B',
            iron: '#262C36', brass: '#C9A45C', wood: '#6E4726', glass: '#9CDCF6',
            beacon: '#FFAE38', winGlow: '#FFD27A'
        },
        emerald_brass: {
            primary: '#ECE8DC', stripe: '#2D6E59', stone: '#757D7A', darkStone: '#3B4240',
            iron: '#2D3436', brass: '#D9A74A', wood: '#7D5330', glass: '#9CE8E2',
            beacon: '#00E5FF', winGlow: '#FFE08A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_cream;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const plinthH = 1.65 * S;
    const baseDrumH = 2.85 * S;
    const shaftH = 15.2 * S * towerHeightRatio;
    const galleryY = plinthH + baseDrumH + shaftH;
    const galleryH = 0.82 * S;
    const watchroomH = 1.18 * S;
    const lanternGlassH = 2.52 * S;
    const cupolaH = 2.25 * S;
    const finialH = 1.48 * S;

    const L = strictLayout({
        S,
        towerHeightRatio,
        hasKeeperAnnex,
        hasFloodlights,
        plinthStepW: 11.1 * S,
        plinthStepH: 0.52 * S,
        plinthW: 10.0 * S,
        plinthH,
        rBaseDrumBot: 3.65 * S,
        rBaseDrumTop: 3.22 * S,
        baseDrumH,
        rShaftBot: 3.04 * S,
        rShaftTop: 1.94 * S,
        shaftH,
        galleryY,
        galleryH,
        rGallery: 2.96 * S,
        railingH: 1.14 * S,
        rWatchroom: 1.82 * S,
        watchroomH,
        rLanternGlass: 1.66 * S,
        lanternGlassH,
        rCupolaBase: 1.88 * S,
        cupolaH,
        finialH,
        annexW: 3.85 * S,
        annexH: 3.35 * S,
        annexD: 4.35 * S,
        annexX: 3.55 * S,
        annexZ: -0.25 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const radSeg = lodSeg(24, 14);
    const smallSeg = lodSeg(10, 6);

    const matPrimary = makeMat('mat_lh_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.56, metalness: 0.03, weathering: 'subtle'
    });
    const matStripe = makeMat('mat_lh_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.46, metalness: 0.04, weathering: 'subtle'
    });
    const matStone = makeMat('mat_lh_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_lh_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.04
    });
    const matIron = makeMat('mat_lh_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_lh_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_lh_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matGlass = makeMat('mat_lh_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_lh_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matWinGlow = makeMat('mat_lh_win_glow', 'emissive_core', {
        color: pal.winGlow, roughness: 0.14, metalness: 0.10,
        emissive: pal.winGlow, emissiveIntensity: nightMode ? 1.25 : 0.20,
        dayEmissive: pal.winGlow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.winGlow, nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_cream;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_lh_primary) matByName.mat_lh_primary.color.set(p.primary);
        if (matByName.mat_lh_stripe) matByName.mat_lh_stripe.color.set(p.stripe);
        if (matByName.mat_lh_stone) matByName.mat_lh_stone.color.set(p.stone);
        if (matByName.mat_lh_dark_stone) matByName.mat_lh_dark_stone.color.set(p.darkStone);
        if (matByName.mat_lh_iron) matByName.mat_lh_iron.color.set(p.iron);
        if (matByName.mat_lh_brass) matByName.mat_lh_brass.color.set(p.brass);
        if (matByName.mat_lh_wood) matByName.mat_lh_wood.color.set(p.wood);
        if (matByName.mat_lh_beacon) {
            matByName.mat_lh_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_lh_beacon, bHex, 0.45);
            setNightEmissive(matByName.mat_lh_beacon, bHex, 1.85);
        }
        if (matByName.mat_lh_win_glow) {
            matByName.mat_lh_win_glow.color.set(p.winGlow);
            setDayEmissive(matByName.mat_lh_win_glow, p.winGlow, 0.20);
            setNightEmissive(matByName.mat_lh_win_glow, p.winGlow, 1.25);
        }
    });

    const evalShaftRadiusAt = (t) => L.rShaftBot + (L.rShaftTop - L.rShaftBot) * t;

    // 1. Stepped Harbor Breakwater Plinth & Foundation Drum
    const baseStepGeo = makeRoundedBox(L.plinthStepW, L.plinthStepH, L.plinthStepW, 0.12 * S, 2, L.smoothness);
    const baseStep = markNamedPart(makeMesh('lighthouse_seawall_apron', baseStepGeo, matDarkStone));
    baseStep.position.set(0, L.plinthStepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH - L.plinthStepH + 0.04 * S, L.plinthW, 0.16 * S, 2, L.smoothness, 0.96));
    const plinth = markNamedPart(makeMesh('lighthouse_plinth_base', plinthGeo, matStone));
    plinth.position.set(0, L.plinthStepH + (L.plinthH - L.plinthStepH) * 0.5 - 0.02 * S, 0);
    animGroup.add(plinth);

    const plinthCapGeo = makeRoundedBox(L.plinthW - 0.18 * S, 0.22 * S, L.plinthW - 0.18 * S, 0.06 * S, 1, L.smoothness);
    const plinthCap = makeMesh('lighthouse_plinth_coping', plinthCapGeo, matDarkStone);
    plinthCap.position.set(0, L.plinthH - 0.06 * S, 0);
    animGroup.add(plinthCap);

    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBaseDrumBot, 0],
        [L.rBaseDrumBot, 0.45 * S],
        [L.rBaseDrumBot - 0.12 * S, 0.62 * S],
        [L.rBaseDrumTop, L.baseDrumH - 0.22 * S],
        [L.rBaseDrumTop + 0.14 * S, L.baseDrumH - 0.12 * S],
        [L.rBaseDrumTop + 0.14 * S, L.baseDrumH],
        [0, L.baseDrumH]
    ], radSeg));
    const baseDrum = markNamedPart(makeMesh('lighthouse_foundation_drum', drumGeo, matStone));
    baseDrum.position.set(0, L.plinthH - 0.04 * S, 0);
    animGroup.add(baseDrum);

    // 2. Front Entrance Vestibule, Articulated Door, Steps & 512px Maritime Plaque
    const entryZ = L.rBaseDrumTop + 0.16 * S;
    const entryVestibuleGeo = makeRecessedPanel(2.15 * S, 2.55 * S, 0.92 * S, 0.28 * S, 0.56 * S, 0.06 * S);
    const entryVestibule = markNamedPart(makeMesh('lighthouse_entry_vestibule', entryVestibuleGeo, matDarkStone));
    entryVestibule.position.set(0, L.plinthH + 1.24 * S, entryZ);
    animGroup.add(entryVestibule);

    const entryPedimentGeo = makeRoundedBox(2.48 * S, 0.34 * S, 1.12 * S, 0.07 * S, 2, L.smoothness);
    const entryPediment = makeMesh('lighthouse_entry_pediment', entryPedimentGeo, matStone);
    entryPediment.position.set(0, L.plinthH + 2.62 * S, entryZ + 0.04 * S);
    animGroup.add(entryPediment);

    const stair1Geo = makeRoundedBox(2.65 * S, 0.26 * S, 1.05 * S, 0.05 * S, 1, L.smoothness);
    const stair1 = makeMesh('lighthouse_entry_step_lower', stair1Geo, matStone);
    stair1.position.set(0, L.plinthH + 0.11 * S, entryZ + 0.62 * S);
    const stair2Geo = makeRoundedBox(2.30 * S, 0.26 * S, 0.68 * S, 0.05 * S, 1, L.smoothness);
    const stair2 = makeMesh('lighthouse_entry_step_upper', stair2Geo, matDarkStone);
    stair2.position.set(0, L.plinthH + 0.35 * S, entryZ + 0.44 * S);
    animGroup.add(stair1, stair2);

    const doorW = 1.44 * S;
    const doorH = 2.02 * S;
    const entryDoorPivot = mountPivotAtLocal('entry_door_pivot', animGroup, [-doorW * 0.5, L.plinthH + 0.24 * S, entryZ + 0.08 * S], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-110, 0] }
    });
    const doorOffset = makeOffsetGroup(entryDoorPivot, 'entry_door_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    const doorLeafGeo = makeRoundedBox(doorW, doorH, 0.12 * S, 0.03 * S, 1, L.smoothness);
    const doorLeaf = markNamedPart(makeMesh('lighthouse_entry_door', doorLeafGeo, matWood));
    doorLeaf.position.set(doorW * 0.5, doorH * 0.5, 0);
    doorOffset.add(doorLeaf);

    const doorPortholeGeo = new THREE.CylinderGeometry(0.24 * S, 0.24 * S, 0.16 * S, 12);
    doorPortholeGeo.rotateX(Math.PI * 0.5);
    const doorPorthole = makeMesh('lighthouse_door_porthole', doorPortholeGeo, matBrass);
    doorPorthole.position.set(doorW * 0.5, doorH * 0.68, 0.02 * S);
    const doorGlassGeo = new THREE.CylinderGeometry(0.17 * S, 0.17 * S, 0.18 * S, 10);
    doorGlassGeo.rotateX(Math.PI * 0.5);
    const doorGlass = makeMesh('lighthouse_door_porthole_glass', doorGlassGeo, matWinGlow, false);
    doorGlass.position.set(doorW * 0.5, doorH * 0.68, 0.02 * S);
    const doorHandleGeo = makeRoundedBox(0.08 * S, 0.26 * S, 0.12 * S, 0.02 * S, 1, L.smoothness);
    const doorHandle = makeMesh('lighthouse_door_handle', doorHandleGeo, matBrass);
    doorHandle.position.set(doorW - 0.20 * S, doorH * 0.46, 0.08 * S);
    doorOffset.add(doorPorthole, doorGlass, doorHandle);

    const sconceArmGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.26 * S, 0.03 * S, 1, L.smoothness);
    const sconceBulbGeo = new THREE.SphereGeometry(0.14 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const arm = makeMesh(`lighthouse_entry_sconce_arm_${tag}`, sconceArmGeo, matBrass);
        arm.position.set(sx * 1.24 * S, L.plinthH + 1.98 * S, entryZ + 0.36 * S);
        const bulb = makeMesh(`lighthouse_entry_sconce_bulb_${tag}`, sconceBulbGeo, matWinGlow, false);
        bulb.position.set(sx * 1.24 * S, L.plinthH + 1.84 * S, entryZ + 0.44 * S);
        animGroup.add(arm, bulb);
    }
    sconceArmGeo.dispose();
    sconceBulbGeo.dispose();

    const plaqueBaseGeo = makeRoundedBox(2.22 * S, 0.72 * S, 0.16 * S, 0.05 * S, 1, L.smoothness);
    const plaqueBoard = markNamedPart(makeMesh('lighthouse_plaque_board', plaqueBaseGeo, matBrass));
    plaqueBoard.position.set(0, L.plinthH + L.baseDrumH + 0.48 * S, L.rShaftBot + 0.04 * S);
    animGroup.add(plaqueBoard);

    const matPlaque = makeCanvasDecal('mat_lh_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.save();
        ctx2d.translate(22, 20);
        ctx2d.scale(0.32, 0.78);
        drawCivilizationMotif(ctx2d, 256, 192, 'maritime_compass', {
            bgColor: '#1E242E', primaryColor: pal.brass, accentColor: beaconHex, transparentBg: true
        });
        ctx2d.restore();
        ctx2d.fillStyle = '#F5EFE2';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HARBOR LIGHT', w * 0.60, h * 0.42, w * 0.62);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('PORT AUTHORITY NO. 01', w * 0.60, h * 0.72, w * 0.62);
    }, {
        width: 512, height: 192,
        dayEmissive: pal.winGlow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.winGlow, nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('lighthouse_plaque_decal', plaqueBoard, matPlaque, [2.04 * S, 0.58 * S], {
        face: '+z', surfaceOffset: 0.016 * S, parent: animGroup
    });

    // 3. Tapered 5-Band Striped Masonry Shaft, Stringcourses, Stairwell Windows & Rear Conduit
    const shaftBaseY = L.plinthH + L.baseDrumH - 0.04 * S;
    const bandCount = 5;
    const bandH = L.shaftH / bandCount;
    const shaftMeshes = [];
    for (let bi = 0; bi < bandCount; bi++) {
        const t0 = bi / bandCount;
        const t1 = (bi + 1) / bandCount;
        const r0 = evalShaftRadiusAt(t0);
        const r1 = evalShaftRadiusAt(t1);
        const bandGeo = makeLatheProfile([
            [0, 0],
            [r0, 0],
            [r1, bandH + 0.02 * S],
            [0, bandH + 0.02 * S]
        ], radSeg);
        const matBand = bi % 2 === 1 ? matStripe : matPrimary;
        const bandMesh = markNamedPart(makeMesh(`lighthouse_shaft_band_${bi + 1}`, bandGeo, matBand));
        bandMesh.position.set(0, shaftBaseY + bi * bandH, 0);
        animGroup.add(bandMesh);
        shaftMeshes.push(bandMesh);

        if (bi > 0) {
            const ringGeo = makeLatheProfile([
                [0, -0.09 * S],
                [r0 + 0.09 * S, -0.09 * S],
                [r0 + 0.13 * S, 0],
                [r0 + 0.09 * S, 0.09 * S],
                [0, 0.09 * S]
            ], radSeg);
            const ringMesh = makeMesh(`lighthouse_stringcourse_${bi}`, ringGeo, matStone);
            ringMesh.position.set(0, shaftBaseY + bi * bandH, 0);
            animGroup.add(ringMesh);
        }
    }

    const winFrameGeo = makeRoundedBox(0.76 * S, 1.18 * S, 0.34 * S, 0.06 * S, 1, L.smoothness);
    const winPaneGeo = makeRoundedBox(0.50 * S, 0.88 * S, 0.12 * S, 0.03 * S, 1, L.smoothness);
    const winSillGeo = makeRoundedBox(0.92 * S, 0.14 * S, 0.44 * S, 0.04 * S, 1, L.smoothness);
    const winSpecs = [
        { t: 0.24, ang: 0, tag: 'f1' },
        { t: 0.44, ang: Math.PI * 0.5, tag: 'l2' },
        { t: 0.64, ang: Math.PI, tag: 'b3' },
        { t: 0.82, ang: -Math.PI * 0.5, tag: 'r4' }
    ];
    for (const ws of winSpecs) {
        const wy = shaftBaseY + L.shaftH * ws.t;
        const rWall = evalShaftRadiusAt(ws.t);
        const wx = Math.sin(ws.ang) * (rWall - 0.04 * S);
        const wz = Math.cos(ws.ang) * (rWall - 0.04 * S);
        const wFrame = makeMesh(`lighthouse_window_frame_${ws.tag}`, winFrameGeo, matIron);
        wFrame.position.set(wx, wy, wz);
        wFrame.rotation.y = ws.ang;
        const wPane = makeMesh(`lighthouse_window_pane_${ws.tag}`, winPaneGeo, matWinGlow, false);
        wPane.position.set(Math.sin(ws.ang) * (rWall + 0.11 * S), wy, Math.cos(ws.ang) * (rWall + 0.11 * S));
        wPane.rotation.y = ws.ang;
        const wSill = makeMesh(`lighthouse_window_sill_${ws.tag}`, winSillGeo, matStone);
        wSill.position.set(Math.sin(ws.ang) * (rWall + 0.02 * S), wy - 0.60 * S, Math.cos(ws.ang) * (rWall + 0.02 * S));
        wSill.rotation.y = ws.ang;
        animGroup.add(wFrame, wPane, wSill);
    }
    winFrameGeo.dispose();
    winPaneGeo.dispose();
    winSillGeo.dispose();

    const conduitPts = [
        [-0.36 * S, shaftBaseY + 0.25 * S, -(L.rShaftBot + 0.14 * S)],
        [-0.36 * S, shaftBaseY + L.shaftH * 0.5, -(evalShaftRadiusAt(0.5) + 0.14 * S)],
        [-0.36 * S, L.galleryY - 0.12 * S, -(L.rShaftTop + 0.14 * S)]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.075 * S, 12, 8);
    animGroup.add(makeMesh('lighthouse_rear_conduit', conduitGeo, matIron));
    const clampGeo = makeRoundedBox(0.28 * S, 0.12 * S, 0.36 * S, 0.03 * S, 1, L.smoothness);
    for (const ct of [0.20, 0.50, 0.80]) {
        const cr = evalShaftRadiusAt(ct);
        const cl = makeMesh(`lighthouse_conduit_clamp_${Math.round(ct * 100)}`, clampGeo, matBrass);
        cl.position.set(-0.36 * S, shaftBaseY + L.shaftH * ct, -(cr + 0.06 * S));
        animGroup.add(cl);
    }
    clampGeo.dispose();

    // 4. Corbeled Observation Gallery Deck & Balustrade Railing
    const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftTop + 0.08 * S, 0],
        [L.rGallery - 0.14 * S, L.galleryH * 0.58],
        [L.rGallery, L.galleryH * 0.72],
        [L.rGallery, L.galleryH],
        [0, L.galleryH]
    ], radSeg));
    const galleryDeck = markNamedPart(makeMesh('lighthouse_gallery_deck', galleryGeo, matStone));
    galleryDeck.position.set(0, L.galleryY - 0.08 * S, 0);
    animGroup.add(galleryDeck);

    const galleryTopY = L.galleryY + L.galleryH - 0.08 * S;
    const corbelCount = 12;
    for (let ci = 0; ci < corbelCount; ci++) {
        const ang = (ci / corbelCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const pBot = [sinA * (L.rShaftTop + 0.02 * S), L.galleryY - 0.95 * S, cosA * (L.rShaftTop + 0.02 * S)];
        const pTop = [sinA * (L.rGallery - 0.18 * S), L.galleryY + 0.24 * S, cosA * (L.rGallery - 0.18 * S)];
        makeStrutBetween(`lighthouse_gallery_corbel_${ci + 1}`, pBot, pTop, [0.11 * S, 0.09 * S], matIron, {
            embed: 0.12 * S, radialSeg: 6, parent: animGroup
        });
    }

    const rRail = L.rGallery - 0.16 * S;
    const postGeo = new THREE.CylinderGeometry(0.065 * S, 0.075 * S, L.railingH, smallSeg);
    for (let pi = 0; pi < corbelCount; pi++) {
        const ang = (pi / corbelCount) * Math.PI * 2;
        const post = makeMesh(`lighthouse_railing_post_${pi + 1}`, postGeo, matIron);
        post.position.set(Math.sin(ang) * rRail, galleryTopY + L.railingH * 0.5 - 0.04 * S, Math.cos(ang) * rRail);
        animGroup.add(post);
    }
    postGeo.dispose();

    const topRailGeo = new THREE.TorusGeometry(rRail, 0.068 * S, 8, radSeg);
    topRailGeo.rotateX(Math.PI * 0.5);
    const topRail = markNamedPart(makeMesh('lighthouse_railing_top', topRailGeo, matIron));
    topRail.position.set(0, galleryTopY + L.railingH - 0.04 * S, 0);
    const midRailGeo = new THREE.TorusGeometry(rRail, 0.045 * S, 6, radSeg);
    midRailGeo.rotateX(Math.PI * 0.5);
    const midRail = makeMesh('lighthouse_railing_mid', midRailGeo, matBrass);
    midRail.position.set(0, galleryTopY + L.railingH * 0.52, 0);
    animGroup.add(topRail, midRail);

    // 5. Watchroom Murette, Glazed Lantern Room & Rotating Fresnel Beacon
    const watchroomGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rWatchroom + 0.08 * S, 0],
        [L.rWatchroom + 0.08 * S, 0.18 * S],
        [L.rWatchroom, 0.22 * S],
        [L.rWatchroom, L.watchroomH - 0.14 * S],
        [L.rWatchroom + 0.10 * S, L.watchroomH],
        [0, L.watchroomH]
    ], radSeg));
    const watchroom = markNamedPart(makeMesh('lighthouse_watchroom_drum', watchroomGeo, matIron));
    watchroom.position.set(0, galleryTopY - 0.04 * S, 0);
    animGroup.add(watchroom);

    const lanternBotY = galleryTopY + L.watchroomH - 0.06 * S;
    const lanternGlassGeo = makeLatheProfile([
        [0, 0],
        [L.rLanternGlass, 0],
        [L.rLanternGlass, L.lanternGlassH],
        [0, L.lanternGlassH]
    ], radSeg);
    const lanternGlass = markNamedPart(makeMesh('lighthouse_lantern_glass', lanternGlassGeo, matGlass, false));
    lanternGlass.position.set(0, lanternBotY, 0);
    animGroup.add(lanternGlass);

    const mullionCount = 8;
    const mullionGeo = new THREE.CylinderGeometry(0.055 * S, 0.055 * S, L.lanternGlassH + 0.08 * S, 6);
    for (let mi = 0; mi < mullionCount; mi++) {
        const ang = (mi / mullionCount) * Math.PI * 2 + Math.PI / mullionCount;
        const mul = makeMesh(`lighthouse_lantern_mullion_${mi + 1}`, mullionGeo, matBrass);
        mul.position.set(Math.sin(ang) * (L.rLanternGlass + 0.03 * S), lanternBotY + L.lanternGlassH * 0.5, Math.cos(ang) * (L.rLanternGlass + 0.03 * S));
        animGroup.add(mul);
    }
    mullionGeo.dispose();

    const astragalGeo = new THREE.TorusGeometry(L.rLanternGlass + 0.04 * S, 0.045 * S, 6, radSeg);
    astragalGeo.rotateX(Math.PI * 0.5);
    const astragal = makeMesh('lighthouse_lantern_astragal', astragalGeo, matBrass);
    astragal.position.set(0, lanternBotY + L.lanternGlassH * 0.5, 0);
    animGroup.add(astragal);

    const lanternMidY = lanternBotY + L.lanternGlassH * 0.5;
    const beaconRotorPivot = mountPivotAtLocal('beacon_rotor_pivot', animGroup, [0, lanternMidY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y' }
    });
    const fresnelPedestalGeo = makeLatheProfile([
        [0, -L.lanternGlassH * 0.48],
        [0.62 * S, -L.lanternGlassH * 0.48],
        [0.44 * S, -0.45 * S],
        [0.52 * S, -0.34 * S],
        [0, -0.34 * S]
    ], 14);
    beaconRotorPivot.add(markNamedPart(makeMesh('lighthouse_fresnel_pedestal', fresnelPedestalGeo, matBrass)));

    const fresnelCoreGeo = new THREE.CylinderGeometry(0.56 * S, 0.56 * S, 1.15 * S, 14);
    beaconRotorPivot.add(markNamedPart(makeMesh('lighthouse_fresnel_core', fresnelCoreGeo, matBeacon, false)));

    const lensBezelGeo = new THREE.TorusGeometry(0.46 * S, 0.075 * S, 8, 16);
    const lensGlowGeo = new THREE.CylinderGeometry(0.40 * S, 0.40 * S, 0.14 * S, 14);
    lensGlowGeo.rotateX(Math.PI * 0.5);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const bezel = makeMesh(`lighthouse_fresnel_bezel_${tag}`, lensBezelGeo, matBrass);
        bezel.position.set(0, 0.12 * S, sz * 0.62 * S);
        const lens = makeMesh(`lighthouse_fresnel_lens_${tag}`, lensGlowGeo, matBeacon, false);
        lens.position.set(0, 0.12 * S, sz * 0.62 * S);
        beaconRotorPivot.add(bezel, lens);
    }
    lensBezelGeo.dispose();
    lensGlowGeo.dispose();

    const fresnelCapGeo = makeLatheProfile([
        [0, 0.58 * S],
        [0.62 * S, 0.58 * S],
        [0.42 * S, 0.88 * S],
        [0, 0.88 * S]
    ], 14);
    beaconRotorPivot.add(makeMesh('lighthouse_fresnel_cap', fresnelCapGeo, matBrass));

    // 6. Ribbed Cupola Dome, Ventilator Sphere, Lightning Finial & Seaward Foghorn
    const cupolaBotY = lanternBotY + L.lanternGlassH - 0.04 * S;
    const cupolaGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCupolaBase + 0.18 * S, 0],
        [L.rCupolaBase + 0.18 * S, 0.22 * S],
        [L.rCupolaBase, 0.36 * S],
        [L.rCupolaBase * 0.86, L.cupolaH * 0.42],
        [L.rCupolaBase * 0.54, L.cupolaH * 0.78],
        [L.rCupolaBase * 0.18, L.cupolaH],
        [0, L.cupolaH]
    ], radSeg));
    const cupolaDome = markNamedPart(makeMesh('lighthouse_cupola_dome', cupolaGeo, matStripe));
    cupolaDome.position.set(0, cupolaBotY, 0);
    animGroup.add(cupolaDome);

    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri / 4) * Math.PI * 2;
        const sA = Math.sin(ang);
        const cA = Math.cos(ang);
        const ribGeo = makeTaperedTube([
            [sA * L.rCupolaBase, cupolaBotY + 0.34 * S, cA * L.rCupolaBase],
            [sA * L.rCupolaBase * 0.86, cupolaBotY + L.cupolaH * 0.42, cA * L.rCupolaBase * 0.86],
            [sA * L.rCupolaBase * 0.54, cupolaBotY + L.cupolaH * 0.78, cA * L.rCupolaBase * 0.54],
            [sA * L.rCupolaBase * 0.18, cupolaBotY + L.cupolaH, cA * L.rCupolaBase * 0.18]
        ], [0.075 * S, 0.065 * S, 0.055 * S, 0.045 * S], 10, 6);
        animGroup.add(makeMesh(`lighthouse_cupola_rib_${ri + 1}`, ribGeo, matBrass));
    }

    const ventBallY = cupolaBotY + L.cupolaH + 0.24 * S;
    const ventBall = markNamedPart(makeMesh('lighthouse_ventilator_ball', new THREE.SphereGeometry(0.42 * S, 12, 10), matBrass));
    ventBall.position.set(0, ventBallY, 0);
    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.06 * S, L.finialH * 0.65],
        [0.025 * S, L.finialH],
        [0, L.finialH]
    ], 10);
    const finialRod = markNamedPart(makeMesh('lighthouse_lightning_finial', finialGeo, matIron));
    finialRod.position.set(0, ventBallY + 0.30 * S, 0);
    const tipBeaconY = ventBallY + 0.30 * S + L.finialH + 0.12 * S;
    const tipBeacon = makeMesh('lighthouse_spire_beacon', new THREE.SphereGeometry(0.18 * S, 10, 8), matBeacon, false);
    tipBeacon.position.set(0, tipBeaconY, 0);
    animGroup.add(ventBall, finialRod, tipBeacon);

    const hornBoxGeo = makeRoundedBox(0.58 * S, 0.64 * S, 0.64 * S, 0.06 * S, 1, L.smoothness);
    const hornBox = markNamedPart(makeMesh('lighthouse_foghorn_housing', hornBoxGeo, matIron));
    hornBox.position.set(-(L.rWatchroom + 0.12 * S), galleryTopY + 0.62 * S, 0);
    const hornConeGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.24 * S, 0.42 * S],
        [0.42 * S, 0.78 * S],
        [0, 0.78 * S]
    ], 12);
    hornConeGeo.rotateZ(Math.PI * 0.5);
    const hornCone = markNamedPart(makeMesh('lighthouse_foghorn_trumpet', hornConeGeo, matBrass));
    hornCone.position.set(-(L.rWatchroom + 0.34 * S), galleryTopY + 0.68 * S, 0);
    animGroup.add(hornBox, hornCone);

    // 7. Seawall Mooring Bollards & Dock Crates (Zero Overhang via placeOnPlinth)
    const bollardGeo = makeLatheProfile([
        [0, 0],
        [0.28 * S, 0],
        [0.22 * S, 0.14 * S],
        [0.18 * S, 0.66 * S],
        [0.26 * S, 0.74 * S],
        [0.24 * S, 0.86 * S],
        [0, 0.86 * S]
    ], smallSeg);
    for (const [bx, bz, tag] of [
        [-0.86, 0.86, 'fl'], [0.86, 0.86, 'fr'], [-0.86, -0.86, 'bl'], [0.86, -0.86, 'br']
    ]) {
        const bol = makeMesh(`lighthouse_mooring_bollard_${tag}`, bollardGeo, matIron);
        placeOnPlinth(bol, plinth, { xRatio: bx, zRatio: bz, margin: 0.28 * S, embed: 0.04 * S });
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    const crateGeo1 = makeRoundedBox(0.95 * S, 0.82 * S, 0.95 * S, 0.06 * S, 1, L.smoothness);
    const crate1 = makeMesh('lighthouse_supply_crate_a', crateGeo1, matWood);
    placeOnPlinth(crate1, plinth, { xRatio: -0.74, zRatio: 0.44, margin: 0.32 * S, embed: 0.03 * S });
    crate1.rotation.y = 0.14;
    const crateGeo2 = makeRoundedBox(0.72 * S, 0.64 * S, 0.72 * S, 0.05 * S, 1, L.smoothness);
    const crate2 = makeMesh('lighthouse_supply_crate_b', crateGeo2, matWood);
    placeOnPlinth(crate2, plinth, { xRatio: -0.68, zRatio: 0.18, margin: 0.32 * S, embed: 0.03 * S });
    crate2.rotation.y = -0.22;
    animGroup.add(crate1, crate2);

    // 8. Optional Asymmetric Keeper's Service Annex (hasKeeperAnnex)
    let annexWalls = null;
    if (hasKeeperAnnex) {
        const annexWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.10 * S, 2, L.smoothness));
        annexWalls = markNamedPart(makeMesh('lighthouse_keeper_annex', annexWallGeo, matPrimary));
        annexWalls.position.set(L.annexX, L.plinthH + L.annexH * 0.5 - 0.04 * S, L.annexZ);
        animGroup.add(annexWalls);

        const annexPlinthTrimGeo = makeRoundedBox(L.annexW + 0.16 * S, 0.56 * S, L.annexD + 0.16 * S, 0.06 * S, 1, L.smoothness);
        const annexTrim = makeMesh('lighthouse_annex_dado', annexPlinthTrimGeo, matStone);
        annexTrim.position.set(L.annexX, L.plinthH + 0.24 * S, L.annexZ);
        animGroup.add(annexTrim);

        const annexRoofGeo = bakeConvexEdgeHighlight(makeFlaredRoof(L.annexW + 0.56 * S, 1.38 * S, L.annexD + 0.56 * S, 0.18 * S, 0.08 * S, { ridgeAxis: 'z' }));
        const annexRoof = markNamedPart(makeMesh('lighthouse_annex_roof', annexRoofGeo, matStripe));
        annexRoof.position.set(L.annexX, L.plinthH + L.annexH - 0.06 * S, L.annexZ);
        animGroup.add(annexRoof);

        const chimneyGeo = makeRoundedBox(0.72 * S, 2.15 * S, 0.72 * S, 0.06 * S, 1, L.smoothness);
        const chimney = markNamedPart(makeMesh('lighthouse_annex_chimney', chimneyGeo, matDarkStone));
        chimney.position.set(L.annexX + L.annexW * 0.24, L.plinthH + L.annexH + 0.92 * S, L.annexZ - L.annexD * 0.24);
        const chimneyCapGeo = makeRoundedBox(0.88 * S, 0.20 * S, 0.88 * S, 0.04 * S, 1, L.smoothness);
        const chimneyCap = makeMesh('lighthouse_annex_chimney_cap', chimneyCapGeo, matBrass);
        chimneyCap.position.set(chimney.position.x, chimney.position.y + 1.12 * S, chimney.position.z);
        animGroup.add(chimney, chimneyCap);

        const aWinFrameGeo = makeRoundedBox(1.12 * S, 1.24 * S, 0.24 * S, 0.05 * S, 1, L.smoothness);
        const aWinGlassGeo = makeRoundedBox(0.84 * S, 0.96 * S, 0.12 * S, 0.03 * S, 1, L.smoothness);
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const fMesh = makeMesh(`lighthouse_annex_win_frame_${tag}`, aWinFrameGeo, matIron);
            fMesh.position.set(L.annexX + 0.36 * S, L.plinthH + 1.82 * S, L.annexZ + sz * (L.annexD * 0.5 + 0.02 * S));
            const gMesh = makeMesh(`lighthouse_annex_win_glow_${tag}`, aWinGlassGeo, matWinGlow, false);
            gMesh.position.set(L.annexX + 0.36 * S, L.plinthH + 1.82 * S, L.annexZ + sz * (L.annexD * 0.5 + 0.10 * S));
            animGroup.add(fMesh, gMesh);
        }
        aWinFrameGeo.dispose();
        aWinGlassGeo.dispose();

        const liferingGeo = new THREE.TorusGeometry(0.42 * S, 0.11 * S, 8, 16);
        liferingGeo.rotateY(Math.PI * 0.5);
        const lifering = makeMesh('lighthouse_annex_lifering', liferingGeo, matStripe);
        lifering.position.set(L.annexX + L.annexW * 0.5 + 0.10 * S, L.plinthH + 1.65 * S, L.annexZ + 0.55 * S);
        animGroup.add(lifering);
    }

    // 9. Optional Corner Harbor Floodlights & Gallery Anemometer Mast (hasFloodlights)
    if (hasFloodlights) {
        const lampBodyGeo = makeRoundedBox(0.56 * S, 0.78 * S, 0.56 * S, 0.07 * S, 1, L.smoothness);
        const lampLensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [fx, fz, tag] of [
            [-0.78, 0.68, 'fl'], [0.78, 0.68, 'fr'], [-0.78, -0.68, 'bl'], [0.78, -0.68, 'br']
        ]) {
            const housing = makeMesh(`lighthouse_floodlight_${tag}`, lampBodyGeo, matIron);
            placeOnPlinth(housing, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.04 * S });
            animGroup.add(housing);
            const lens = makeMesh(`lighthouse_flood_lens_${tag}`, lampLensGeo, matWinGlow, false);
            lens.position.set(housing.position.x, housing.position.y + 0.44 * S, housing.position.z);
            animGroup.add(lens);
        }
        lampBodyGeo.dispose();
        lampLensGeo.dispose();

        const mastGeo = new THREE.CylinderGeometry(0.055 * S, 0.075 * S, 2.35 * S, 8);
        const mast = makeMesh('lighthouse_wind_mast', mastGeo, matIron);
        mast.position.set(rRail - 0.10 * S, galleryTopY + 1.12 * S, -0.35 * S);
        const crossGeo = makeRoundedBox(0.95 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, L.smoothness);
        const cross = makeMesh('lighthouse_wind_crossbar', crossGeo, matBrass);
        cross.position.set(mast.position.x, mast.position.y + 0.96 * S, mast.position.z);
        animGroup.add(mast, cross);
    }

    // 10. Standard Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, entryZ + 1.25 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, tipBeaconY + 0.35 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('beacon_fx', beaconRotorPivot, [0, 0.12 * S, 0.72 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([baseStep, plinth], { name: 'col_lighthouse_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([baseDrum, ...shaftMeshes, galleryDeck, watchroom, cupolaDome, finialRod], {
        name: 'col_lighthouse_tower', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    if (annexWalls) {
        addAutoCollider([annexWalls], { name: 'col_lighthouse_annex', type: 'box', parentNode: animGroup, layer: 'architecture' });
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