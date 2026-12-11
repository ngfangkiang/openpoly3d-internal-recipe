// Asset: toy_puzzle_cube | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Articulated 2x2/3x3 Twisty Puzzle Cube

export const meta = {
    id: 'toy_puzzle_cube',
    name: 'Toy Puzzle Cube',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'interactive_puzzle', 'tabletop_toy'],
    sceneTags: ['puzzle', 'cube', 'toy', 'boardgame', 'tabletop', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic', options: ['classic', 'pastel_vinyl', 'cyber_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gridSize: { type: 'select', group: 'structure', default: '3x3', options: ['2x2', '3x3'] },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        twistDeg: { type: 'number', group: 'proportion', default: 18, min: 0, max: 45, step: 3 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic 3x3 Speedcube', values: { colorway: 'classic', accentColor: '', gridSize: '3x3', hasDisplayStand: true, twistDeg: 18, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket 2x2 Pastel', values: { colorway: 'pastel_vinyl', accentColor: '', gridSize: '2x2', hasDisplayStand: false, twistDeg: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Trophy Cube', values: { colorway: 'classic', accentColor: '#FF9E2C', gridSize: '3x3', hasDisplayStand: true, twistDeg: 30, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Cyber Neon Glow', values: { colorway: 'cyber_neon', accentColor: '#00E5FF', gridSize: '3x3', hasDisplayStand: true, twistDeg: 24, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare 3x3 Mid-Twist', values: { colorway: 'pastel_vinyl', accentColor: '#FF3B6B', gridSize: '3x3', hasDisplayStand: false, twistDeg: 36, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_chess_king', 'polyhedral_dice_set', 'brass_sand_hourglass', 'velvet_dice_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, inferPropVfxRoleProfile,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic', 'pastel_vinyl', 'cyber_neon'], 'classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gridSize = pick(options.gridSize, ['2x2', '3x3'], '3x3');
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const twistDeg = clamp(options.twistDeg, 0, 45, 18);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, gridSize, hasDisplayStand, twistDeg, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: colorway === 'cyber_neon' ? 'epic' : 'rare'
    });

    const PALETTES = {
        classic: {
            chassis: '#242933', wood: '#9C6B3F', velvet: '#3A4A6B', hardware: '#D4A24C', core: '#00E5FF',
            top: '#F7F4EC', bot: '#F2C94C', front: '#2E9E5B', back: '#246BCE', left: '#F0782C', right: '#D9383A'
        },
        pastel_vinyl: {
            chassis: '#EDE6D8', wood: '#C89B6E', velvet: '#8C6A96', hardware: '#E2C285', core: '#FF6B9D',
            top: '#FFFDF8', bot: '#FCE38A', front: '#6ED3A0', back: '#6FB1FC', left: '#FFAB76', right: '#F47C7C'
        },
        cyber_neon: {
            chassis: '#161A22', wood: '#3A414A', velvet: '#1F2A3C', hardware: '#B8C4D0', core: '#00E5FF',
            top: '#E6F7FF', bot: '#FFE600', front: '#2AF598', back: '#08AEEA', left: '#FF7A00', right: '#FF2E63'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic;
    const coreHex = resolveHex(accentColor, pal.core);

    const n = gridSize === '2x2' ? 2 : 3;
    const cubeSize = (n === 2 ? 0.25 : 0.30) * S;
    const cubieGap = 0.005 * S;
    const cubieStep = cubeSize / n;
    const cubieSize = cubieStep - cubieGap;
    const standPlinthH = hasDisplayStand ? 0.056 * S : 0;
    const standSeatY = hasDisplayStand ? 0.044 * S : 0;

    const L = strictLayout({
        S,
        n,
        cubeSize,
        cubieGap,
        cubieStep,
        cubieSize,
        rBevel: cubieSize * 0.14,
        tileW: cubieSize * 0.80,
        tileThick: 0.010 * S,
        tileProtrude: 0.006 * S,
        rTile: cubieSize * 0.09,
        rCore: cubeSize * 0.26,
        rSpindle: cubeSize * 0.11,
        rSpider: cubeSize * 0.38,
        spiderH: cubieSize * 0.42,
        standPlinthW: cubeSize * 1.18,
        standPlinthH,
        standPlinthD: cubeSize * 1.18,
        standSeatY,
        cubeBaseY: standSeatY,
        twistRad: (twistDeg * Math.PI) / 180
    });

    const matChassis = makeMat('mat_cube_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.76, metalness: 0.04, microKind: 'rubber', aoMode: 'warm'
    });
    const matTileTop = makeMat('mat_tile_top', 'secondary_trim', {
        color: pal.top, roughness: 0.14, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.12, hdrClearcoat: 0.85
    });
    const matTileBot = makeMat('mat_tile_bot', 'secondary_trim', {
        color: pal.bot, roughness: 0.14, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.12, hdrClearcoat: 0.85
    });
    const matTileFront = makeMat('mat_tile_front', 'secondary_trim', {
        color: pal.front, roughness: 0.14, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.12, hdrClearcoat: 0.85
    });
    const matTileBack = makeMat('mat_tile_back', 'secondary_trim', {
        color: pal.back, roughness: 0.14, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.12, hdrClearcoat: 0.85
    });
    const matTileLeft = makeMat('mat_tile_left', 'secondary_trim', {
        color: pal.left, roughness: 0.14, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.12, hdrClearcoat: 0.85
    });
    const matTileRight = makeMat('mat_tile_right', 'secondary_trim', {
        color: pal.right, roughness: 0.14, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.12, hdrClearcoat: 0.85
    });
    const matHardware = makeMat('mat_cube_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matStandVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCoreGlow = makeMat('mat_cube_core_glow', 'emissive_core', {
        color: coreHex, roughness: 0.16, metalness: 0.05,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.14,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matLogoDecal = makeCanvasDecal('mat_cube_logo_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = '#1E2430';
        ctx.fill();
        ctx.lineWidth = w * 0.05;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.46, cy - r * 0.24);
        ctx.lineTo(cx + r * 0.46, cy + r * 0.28);
        ctx.lineTo(cx, cy + r * 0.56);
        ctx.lineTo(cx - r * 0.46, cy + r * 0.28);
        ctx.lineTo(cx - r * 0.46, cy - r * 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx, cy + r * 0.56);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.46, cy - r * 0.24);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - r * 0.46, cy - r * 0.24);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#232832';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(n === 2 ? 'POCKET 2x2' : 'SPEEDCUBE 3x3', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 144, transparent: false, roughness: 0.30, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_cube_chassis) matByName.mat_cube_chassis.color.set(p.chassis);
        if (matByName.mat_tile_top) matByName.mat_tile_top.color.set(p.top);
        if (matByName.mat_tile_bot) matByName.mat_tile_bot.color.set(p.bot);
        if (matByName.mat_tile_front) matByName.mat_tile_front.color.set(p.front);
        if (matByName.mat_tile_back) matByName.mat_tile_back.color.set(p.back);
        if (matByName.mat_tile_left) matByName.mat_tile_left.color.set(p.left);
        if (matByName.mat_tile_right) matByName.mat_tile_right.color.set(p.right);
        if (matByName.mat_cube_hardware) matByName.mat_cube_hardware.color.set(p.hardware);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_cube_core_glow) {
            matByName.mat_cube_core_glow.color.set(cHex);
            setDayEmissive(matByName.mat_cube_core_glow, cHex, 0.14);
            setNightEmissive(matByName.mat_cube_core_glow, cHex, 1.55);
        }
    });

    const cubeBodyPivot = mountPivotAtLocal('cube_body_pivot', animGroup, [0, L.cubeBaseY, 0], {
        role: 'puzzle_cube_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });

    const corePivot = mountPivotAtLocal('core_pivot', cubeBodyPivot, [0, L.cubeSize * 0.5, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });

    const coreSphereGeo = makeLatheProfile([
        [0, -L.rCore], [L.rCore * 0.72, -L.rCore * 0.72], [L.rCore, 0],
        [L.rCore * 0.72, L.rCore * 0.72], [0, L.rCore]
    ], lodSeg(14, 10));
    corePivot.add(markNamedPart(makeMesh('cube_core_hub', coreSphereGeo, matChassis)));
    coreSphereGeo.dispose();

    const spindleHalfH = L.cubeSize * 0.40;
    const spindleGeo = makeLatheProfile([
        [0, -spindleHalfH], [L.rSpindle, -spindleHalfH], [L.rSpindle * 1.18, 0],
        [L.rSpindle, spindleHalfH], [0, spindleHalfH]
    ], lodSeg(12, 8));
    corePivot.add(markNamedPart(makeMesh('cube_spindle_y', spindleGeo, matHardware)));
    spindleGeo.dispose();

    const glowRingGeo = makeLatheProfile([
        [L.rSpider * 0.76, -0.008 * S], [L.rSpider * 0.96, -0.006 * S],
        [L.rSpider * 0.96, 0.006 * S], [L.rSpider * 0.76, 0.008 * S]
    ], lodSeg(18, 12));
    const upperGapY = (L.n === 3 ? L.cubieStep * 0.5 : 0);
    const upperGlowRing = makeMesh('cube_seam_glow_ring', glowRingGeo, matCoreGlow, false);
    upperGlowRing.position.set(0, upperGapY, 0);
    corePivot.add(markNamedPart(upperGlowRing));
    glowRingGeo.dispose();

    const cubieGeo = makeRoundedBox(L.cubieSize, L.cubieSize, L.cubieSize, L.rBevel, lodSeg(2, 1), 2.35);
    const tileXYGeo = makeRoundedBox(L.tileW, L.tileW, L.tileThick, L.rTile, 1, 2.3);
    const tileXZGeo = makeRoundedBox(L.tileW, L.tileThick, L.tileW, L.rTile, 1, 2.3);
    const tileYZGeo = makeRoundedBox(L.tileThick, L.tileW, L.tileW, L.rTile, 1, 2.3);
    const spiderGeo = makeLatheProfile([
        [0, -L.spiderH * 0.5], [L.rSpider, -L.spiderH * 0.5],
        [L.rSpider * 1.04, 0], [L.rSpider, L.spiderH * 0.5], [0, L.spiderH * 0.5]
    ], lodSeg(16, 10));

    const layerConfigs = L.n === 3
        ? [
            { iy: 0, name: 'bot_layer', isPivot: false, twist: 0 },
            { iy: 1, name: 'mid_layer', isPivot: true, twist: 0 },
            { iy: 2, name: 'top_layer', isPivot: true, twist: L.twistRad }
        ]
        : [
            { iy: 0, name: 'bot_layer', isPivot: false, twist: 0 },
            { iy: 1, name: 'top_layer', isPivot: true, twist: L.twistRad }
        ];

    let topLayerHost = cubeBodyPivot;
    let logoTargetTile = null;
    const halfOffset = (L.n - 1) * 0.5;
    const facePush = L.cubieSize * 0.5 - (L.tileThick - L.tileProtrude) + L.tileThick * 0.5;

    for (const cfg of layerConfigs) {
        const layerY = (cfg.iy + 0.5) * L.cubieStep;
        let host;
        if (cfg.isPivot) {
            const lp = mountPivotAtLocal(`${cfg.name}_pivot`, cubeBodyPivot, [0, layerY, 0], {
                role: `puzzle_${cfg.name}`, kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
            });
            host = cfg.twist !== 0 ? makeOffsetGroup(lp, `${cfg.name}_offset`, [0, cfg.twist, 0]) : lp;
            if (cfg.name === 'top_layer') topLayerHost = host;
        } else {
            host = makeGroup(`${cfg.name}_group`);
            host.position.set(0, layerY, 0);
            cubeBodyPivot.add(host);
        }

        host.add(markNamedPart(makeMesh(`${cfg.name}_spider_disc`, spiderGeo, matChassis)));

        for (let ix = 0; ix < L.n; ix++) {
            for (let iz = 0; iz < L.n; iz++) {
                if (L.n === 3 && ix === 1 && iz === 1 && cfg.iy === 1) continue;
                const cx = (ix - halfOffset) * L.cubieStep;
                const cz = (iz - halfOffset) * L.cubieStep;
                const cubie = makeMesh(`cubie_${ix}_${cfg.iy}_${iz}`, cubieGeo, matChassis);
                cubie.position.set(cx, 0, cz);
                host.add(cubie);

                if (cfg.iy === L.n - 1) {
                    const tTop = makeMesh(`tile_top_${ix}_${iz}`, tileXZGeo, matTileTop);
                    tTop.position.set(cx, facePush, cz);
                    host.add(tTop);
                    if ((L.n === 3 && ix === 1 && iz === 1) || (L.n === 2 && ix === 1 && iz === 1)) {
                        logoTargetTile = tTop;
                    }
                }
                if (cfg.iy === 0) {
                    const tBot = makeMesh(`tile_bot_${ix}_${iz}`, tileXZGeo, matTileBot);
                    tBot.position.set(cx, -facePush, cz);
                    host.add(tBot);
                }
                if (iz === L.n - 1) {
                    const tFwd = makeMesh(`tile_front_${ix}_${cfg.iy}`, tileXYGeo, matTileFront);
                    tFwd.position.set(cx, 0, cz + facePush);
                    host.add(tFwd);
                }
                if (iz === 0) {
                    const tBack = makeMesh(`tile_back_${ix}_${cfg.iy}`, tileXYGeo, matTileBack);
                    tBack.position.set(cx, 0, cz - facePush);
                    host.add(tBack);
                }
                if (ix === L.n - 1) {
                    const tLeft = makeMesh(`tile_left_${cfg.iy}_${iz}`, tileYZGeo, matTileLeft);
                    tLeft.position.set(cx + facePush, 0, cz);
                    host.add(tLeft);
                }
                if (ix === 0) {
                    const tRight = makeMesh(`tile_right_${cfg.iy}_${iz}`, tileYZGeo, matTileRight);
                    tRight.position.set(cx - facePush, 0, cz);
                    host.add(tRight);
                }
            }
        }
    }

    cubieGeo.dispose();
    tileXYGeo.dispose();
    tileXZGeo.dispose();
    tileYZGeo.dispose();
    spiderGeo.dispose();

    if (logoTargetTile) {
        const logoD = L.tileW * 0.68;
        mountSurfaceDecal('cube_center_logo_decal', logoTargetTile, matLogoDecal, [logoD, logoD], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: topLayerHost
        });
    }

    let standGroup = null;
    if (hasDisplayStand) {
        standGroup = makeGroup('display_stand_group');
        animGroup.add(standGroup);

        const footH = 0.012 * S;
        const plinthGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.standPlinthW, L.standPlinthH - footH, L.standPlinthD,
            0.024 * S, 0.014 * S, 0.008 * S, { upAxis: '+y' }
        ));
        const plinthMesh = markNamedPart(makeMesh('stand_base_plinth', plinthGeo, matStandWood));
        plinthMesh.position.set(0, footH + (L.standPlinthH - footH) * 0.5, 0);
        standGroup.add(plinthMesh);
        plinthGeo.dispose();

        const padW = L.cubeSize + 0.006 * S;
        const padGeo = makeRoundedBox(padW, 0.010 * S, padW, 0.004 * S, 1, 2.2);
        const padMesh = makeMesh('stand_velvet_pad', padGeo, matStandVelvet);
        padMesh.position.set(0, L.standSeatY - 0.002 * S, 0);
        standGroup.add(padMesh);
        padGeo.dispose();

        const footGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.024 * S, footH + 0.006 * S], [0, footH + 0.006 * S]
        ], 10);
        const footOff = L.standPlinthW * 0.40;
        for (const [fi, fx, fz] of [
            [1, footOff, footOff], [2, -footOff, footOff], [3, footOff, -footOff], [4, -footOff, -footOff]
        ]) {
            const foot = makeMesh(`stand_foot_${fi}`, footGeo, matHardware);
            foot.position.set(fx, 0, fz);
            standGroup.add(foot);
        }
        footGeo.dispose();

        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.3));
        const clipOff = L.cubeSize * 0.5 + 0.008 * S;
        for (const [ci, cx, cz] of [
            [1, clipOff, clipOff], [2, -clipOff, clipOff], [3, clipOff, -clipOff], [4, -clipOff, -clipOff]
        ]) {
            const clip = makeMesh(`stand_corner_clip_${ci}`, clipGeo, matHardware);
            clip.position.set(cx, L.standPlinthH + 0.004 * S, cz);
            standGroup.add(clip);
        }
        clipGeo.dispose();

        const plaqueW = L.standPlinthW * 0.58;
        const plaqueH = (L.standPlinthH - footH) * 0.64;
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.003 * S, 1, 2.4));
        const plaqueMesh = markNamedPart(makeMesh('stand_front_plaque', plaqueGeo, matHardware));
        plaqueMesh.position.set(0, footH + (L.standPlinthH - footH) * 0.48, L.standPlinthD * 0.5 + 0.003 * S);
        standGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('stand_nameplate_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], {
            face: '+z', surfaceOffset: 0.0045, parent: standGroup
        });

        const studGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
        for (const [si, sx] of [[1, -plaqueW * 0.44], [2, plaqueW * 0.44]]) {
            const stud = makeMesh(`stand_plaque_rivet_${si}`, studGeo, matHardware);
            stud.position.set(sx, plaqueMesh.position.y, L.standPlinthD * 0.5 + 0.009 * S);
            standGroup.add(stud);
        }
        studGeo.dispose();
    }

    addSocket('pickup_center', cubeBodyPivot, [0, L.cubeSize * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', topLayerHost, [0, L.cubieSize * 0.5 + L.tileProtrude, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(cubeBodyPivot, { name: 'col_cube_main', type: 'box', parentNode: cubeBodyPivot, layer: 'pickup' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}