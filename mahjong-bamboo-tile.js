// Asset: mahjong_bamboo_tile | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Collectible two-tone carved Mahjong Bamboo tile with 2/3/5-stalk relief & optional rosewood stand.
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'mahjong_bamboo_tile',
    name: 'Mahjong Bamboo Tile',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_tile'],
    sceneTags: ['mahjong', 'bamboo', 'tile', 'boardgame', 'tabletop', 'east_asian', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_ivory', options: ['jade_ivory', 'imperial_gold', 'bamboo_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bambooRank: { type: 'select', group: 'structure', default: 'three_bamboo', options: ['two_bamboo', 'three_bamboo', 'five_bamboo'] },
        tileThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jade 3-Bamboo Hero', values: { colorway: 'jade_ivory', accentColor: '', bambooRank: 'three_bamboo', tileThickness: 1.0, hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Loose 2-Bamboo Tile', values: { colorway: 'bamboo_emerald', accentColor: '', bambooRank: 'two_bamboo', tileThickness: 0.85, hasDisplayStand: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand 5-Bamboo Heirloom', values: { colorway: 'imperial_gold', accentColor: '', bambooRank: 'five_bamboo', tileThickness: 1.20, hasDisplayStand: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Jade Night', values: { colorway: 'jade_ivory', accentColor: '#00E5FF', bambooRank: 'three_bamboo', tileThickness: 1.05, hasDisplayStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Standalone 5-Bamboo', values: { colorway: 'imperial_gold', accentColor: '#FF3B6B', bambooRank: 'five_bamboo', tileThickness: 0.95, hasDisplayStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mahjong_character_tile', 'mahjong_dragon_tile', 'carved_wooden_dice_cup', 'lacquered_tile_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_ivory', 'imperial_gold', 'bamboo_emerald'], 'jade_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bambooRank = pick(options.bambooRank, ['two_bamboo', 'three_bamboo', 'five_bamboo'], 'three_bamboo');
    const tileThickness = clamp(options.tileThickness, 0.80, 1.25, 1.0);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bambooRank, tileThickness, hasDisplayStand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        jade_ivory: {
            ivory: '#F7EFE0',
            back: '#2E7D5B',
            bamboo: '#2A7A4B',
            crimson: '#C93B4B',
            brass: '#D4A24C',
            wood: '#6E4726',
            velvet: '#7E2634',
            glow: '#4EF2B8'
        },
        imperial_gold: {
            ivory: '#FFF6E5',
            back: '#9E2A3B',
            bamboo: '#2F7D4E',
            crimson: '#D4413E',
            brass: '#E2B44F',
            wood: '#52341D',
            velvet: '#274C77',
            glow: '#FFAE34'
        },
        bamboo_emerald: {
            ivory: '#F2EFE6',
            back: '#236647',
            bamboo: '#348A55',
            crimson: '#B83344',
            brass: '#C99B49',
            wood: '#7A502D',
            velvet: '#244A3D',
            glow: '#58F59C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tileW = 0.28 * S;
    const tileH = 0.38 * S;
    const tileD = 0.195 * tileThickness * S;
    const ivoryD = tileD * 0.62;
    const backD = tileD * 0.38;
    const standH = hasDisplayStand ? 0.050 * S : 0;
    const tileBotY = hasDisplayStand ? standH - 0.004 * S : 0;
    const frontZ = tileD * 0.5;
    const seamZ = frontZ - ivoryD;
    const backZ = -tileD * 0.5;
    const recessFrameD = 0.024 * S;
    const recessDepth = 0.008 * S;
    const recessFrameZ = frontZ + 0.002 * S;
    const recessFloorZ = recessFrameZ + recessFrameD * 0.5 - recessDepth;

    const L = strictLayout({
        S, tileW, tileH, tileD, ivoryD, backD,
        standH, tileBotY,
        tileCenterY: tileBotY + tileH * 0.5,
        tileTopY: tileBotY + tileH,
        frontZ, seamZ, backZ,
        recessFrameD, recessDepth, recessFrameZ, recessFloorZ,
        recessW: tileW * 0.84,
        recessH: tileH * 0.86,
        standW: tileW * 1.26,
        standD: tileD * 1.48,
        rStalk: 0.0155 * S,
        rNode: 0.019 * S,
        rMedallion: 0.072 * S,
        rStud: 0.0085 * S,
        rRivet: 0.0075 * S,
        weathering: roleProfile.weatheringPreset
    });

    const matIvory = makeMat('mat_tile_ivory', 'primary_surface', {
        color: pal.ivory, roughness: 0.24, metalness: 0.04,
        clearcoat: 0.45, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matJadeBack = makeMat('mat_tile_back', 'stone_mineral', {
        color: pal.back, roughness: 0.18, metalness: 0.08,
        clearcoat: 0.60, clearcoatRoughness: 0.12
    });
    const matBamboo = makeMat('mat_bamboo_paint', 'secondary_trim', {
        color: pal.bamboo, roughness: 0.38, metalness: 0.04
    });
    const matCrimson = makeMat('mat_bamboo_crimson', 'cloth_accent', {
        color: pal.crimson, roughness: 0.42, metalness: 0.04
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_tile_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tile_ivory) matByName.mat_tile_ivory.color.set(p.ivory);
        if (matByName.mat_tile_back) matByName.mat_tile_back.color.set(p.back);
        if (matByName.mat_bamboo_paint) matByName.mat_bamboo_paint.color.set(p.bamboo);
        if (matByName.mat_bamboo_crimson) matByName.mat_bamboo_crimson.color.set(p.crimson);
        if (matByName.mat_tile_brass) matByName.mat_tile_brass.color.set(p.brass);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_tile_glow) {
            matByName.mat_tile_glow.color.set(g);
            setDayEmissive(matByName.mat_tile_glow, g, 0.14);
            setNightEmissive(matByName.mat_tile_glow, g, 1.35);
        }
    });

    const tileGroup = makeGroup('tile_body_group');
    animGroup.add(tileGroup);

    const ivoryGeo = makeRoundedBox(L.tileW, L.tileH, L.ivoryD, 0.022 * S, 2, 2.35);
    const ivoryMesh = markNamedPart(makeMesh('tile_ivory_front', ivoryGeo, matIvory));
    ivoryMesh.position.set(0, L.tileCenterY, L.seamZ + L.ivoryD * 0.5);
    tileGroup.add(ivoryMesh);
    ivoryGeo.dispose();

    const backGeo = makeRoundedBox(L.tileW - 0.008 * S, L.tileH - 0.008 * S, L.backD, 0.020 * S, 2, 2.35);
    const backMesh = markNamedPart(makeMesh('tile_jade_back', backGeo, matJadeBack));
    backMesh.position.set(0, L.tileCenterY, L.backZ + L.backD * 0.5);
    tileGroup.add(backMesh);
    backGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW + 0.008 * S, L.tileH + 0.008 * S, 0.014 * S, 0.006 * S, 1, 2.45));
    const collarMesh = markNamedPart(makeMesh('tile_seam_collar', collarGeo, matBrass));
    collarMesh.position.set(0, L.tileCenterY, L.seamZ);
    tileGroup.add(collarMesh);
    collarGeo.dispose();

    const frameGeo = makeRecessedPanel(L.recessW, L.recessH, L.recessFrameD, 0.015 * S, L.recessDepth, 0.004 * S, { upAxis: '+z' });
    const frameMesh = markNamedPart(makeMesh('tile_face_recess_frame', frameGeo, matIvory));
    frameMesh.position.set(0, L.tileCenterY, L.recessFrameZ);
    tileGroup.add(frameMesh);
    frameGeo.dispose();

    const topTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW * 0.56, 0.010 * S, L.ivoryD * 0.34, 0.004 * S, 1, 2.4));
    const topTrimMesh = makeMesh('tile_top_crest_trim', topTrimGeo, matBrass);
    topTrimMesh.position.set(0, L.tileTopY + 0.002 * S, L.seamZ + L.ivoryD * 0.52);
    tileGroup.add(topTrimMesh);
    topTrimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    const cornerOffsets = [
        [-L.recessW * 0.44, L.recessH * 0.44],
        [L.recessW * 0.44, L.recessH * 0.44],
        [-L.recessW * 0.44, -L.recessH * 0.44],
        [L.recessW * 0.44, -L.recessH * 0.44]
    ];
    for (let i = 0; i < cornerOffsets.length; i++) {
        const [cx, cy] = cornerOffsets[i];
        const stud = makeMesh(`tile_corner_inlay_${i + 1}`, studGeo, matBrass);
        stud.position.set(cx, L.tileCenterY + cy, L.recessFrameZ + L.recessFrameD * 0.5 - 0.001 * S);
        tileGroup.add(stud);
    }
    studGeo.dispose();

    const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 0.96, 0.011 * S],
        [L.rMedallion * 0.84, 0.015 * S], [0, 0.015 * S]
    ], 18));
    medallionGeo.rotateX(-Math.PI * 0.5);
    const medallionMesh = markNamedPart(makeMesh('tile_back_medallion', medallionGeo, matBrass));
    medallionMesh.position.set(0, L.tileCenterY, L.backZ + 0.002 * S);
    tileGroup.add(medallionMesh);
    medallionGeo.dispose();

    const backMotifMat = makeCanvasDecal('decal_tile_back_motif', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.back,
            primaryColor: pal.brass,
            accentColor: pal.ivory
        });
    }, { size: 512, roughness: 0.30, metalness: 0.25, clipCircle: true });
    mountSurfaceDecal('tile_back_motif_decal', medallionMesh, backMotifMat, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tileGroup
    });

    const rankNum = bambooRank === 'two_bamboo' ? '2' : bambooRank === 'five_bamboo' ? '5' : '3';
    const faceDecalMat = makeCanvasDecal('decal_tile_face_index', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.bamboo;
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.crimson;
        ctx.font = 'bold 74px serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(rankNum, 42, 34, 96);
        ctx.fillStyle = pal.bamboo;
        ctx.font = 'bold 54px serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';
        ctx.fillText('索', w - 40, h - 32, 96);
    }, { width: 384, height: 512, roughness: 0.34, metalness: 0.05 });
    mountSurfaceDecal('tile_face_index_decal', frameMesh, faceDecalMat, [L.recessW * 0.86, L.recessH * 0.88], {
        face: '+z', insideRecess: true, recessDepth: L.recessDepth, surfaceOffset: 0.0045, parent: tileGroup
    });

    const stalkSpecs = bambooRank === 'two_bamboo'
        ? [
            { x: 0, y: 0.068 * S, len: 0.105 * S, isCenter: false, isRed: false },
            { x: 0, y: -0.068 * S, len: 0.105 * S, isCenter: true, isRed: false }
        ]
        : bambooRank === 'five_bamboo'
            ? [
                { x: -0.056 * S, y: 0.072 * S, len: 0.095 * S, isCenter: false, isRed: false },
                { x: 0.056 * S, y: 0.072 * S, len: 0.095 * S, isCenter: false, isRed: false },
                { x: 0, y: 0, len: 0.098 * S, isCenter: true, isRed: true },
                { x: -0.056 * S, y: -0.072 * S, len: 0.095 * S, isCenter: false, isRed: false },
                { x: 0.056 * S, y: -0.072 * S, len: 0.095 * S, isCenter: false, isRed: false }
            ]
            : [
                { x: 0, y: 0.070 * S, len: 0.102 * S, isCenter: true, isRed: false },
                { x: -0.052 * S, y: -0.064 * S, len: 0.102 * S, isCenter: false, isRed: false },
                { x: 0.052 * S, y: -0.064 * S, len: 0.102 * S, isCenter: false, isRed: false }
            ];

    for (let i = 0; i < stalkSpecs.length; i++) {
        const sp = stalkSpecs[i];
        const halfLen = sp.len * 0.5;
        const rB = L.rStalk;
        const rN = L.rNode;
        const stalkGeo = makeLatheProfile([
            [0, -halfLen],
            [rN * 0.96, -halfLen],
            [rN, -halfLen * 0.80],
            [rB * 0.84, -halfLen * 0.50],
            [rN * 0.92, -halfLen * 0.08],
            [rN * 0.92, halfLen * 0.08],
            [rB * 0.84, halfLen * 0.50],
            [rN, halfLen * 0.80],
            [rN * 0.96, halfLen],
            [0, halfLen]
        ], 12);
        const stalkMat = sp.isRed ? matCrimson : matBamboo;
        const stalkMesh = markNamedPart(makeMesh(`bamboo_stalk_${i + 1}`, stalkGeo, stalkMat));
        stalkMesh.position.set(sp.x, L.tileCenterY + sp.y, L.recessFloorZ + rB * 0.42);
        stalkMesh.scale.set(1.0, 1.0, 0.72);
        tileGroup.add(stalkMesh);
        stalkGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, -0.008 * S], [rN * 1.08, -0.008 * S], [rN * 1.14, 0],
            [rN * 1.08, 0.008 * S], [0, 0.008 * S]
        ], 12);
        const bandMat = sp.isCenter ? matGlow : matBrass;
        const bandMesh = makeMesh(`bamboo_node_band_${i + 1}`, bandGeo, bandMat);
        bandMesh.position.set(sp.x, L.tileCenterY + sp.y, L.recessFloorZ + rB * 0.48);
        bandMesh.scale.set(1.0, 1.0, 0.76);
        tileGroup.add(bandMesh);
        bandGeo.dispose();
    }

    if (hasDisplayStand) {
        const standGroup = makeGroup('display_stand_group');
        animGroup.add(standGroup);

        const baseGeo = makeRoundedBox(L.standW, L.standH, L.standD, 0.012 * S, 2, 2.35, 0.94);
        const baseMesh = markNamedPart(makeMesh('stand_plinth_base', baseGeo, matWood));
        baseMesh.position.set(0, L.standH * 0.5, 0);
        standGroup.add(baseMesh);
        baseGeo.dispose();

        const cradleH = 0.018 * S;
        const cradleGeo = makeRecessedPanel(L.tileW + 0.030 * S, cradleH, L.tileD + 0.030 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
        const cradleMesh = markNamedPart(makeMesh('stand_velvet_cradle', cradleGeo, matVelvet));
        cradleMesh.position.set(0, L.standH + cradleH * 0.5 - 0.006 * S, 0);
        standGroup.add(cradleMesh);
        cradleGeo.dispose();

        const bolsterGeo = makeRoundedBox(L.tileW * 0.88, 0.044 * S, 0.028 * S, 0.008 * S, 1, 2.3);
        const bolsterMesh = makeMesh('stand_rear_bolster', bolsterGeo, matWood);
        bolsterMesh.position.set(0, L.standH + 0.018 * S, L.backZ - 0.016 * S);
        standGroup.add(bolsterMesh);
        bolsterGeo.dispose();

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.standH * 0.72, 0.034 * S, 0.005 * S, 1, 2.5));
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        const standCorners = [
            [-L.standW * 0.45, L.standD * 0.44],
            [L.standW * 0.45, L.standD * 0.44],
            [-L.standW * 0.45, -L.standD * 0.44],
            [L.standW * 0.45, -L.standD * 0.44]
        ];
        for (let i = 0; i < standCorners.length; i++) {
            const [bx, bz] = standCorners[i];
            const brk = makeMesh(`stand_corner_bracket_${i + 1}`, bracketGeo, matBrass);
            brk.position.set(bx, L.standH * 0.44, bz);
            standGroup.add(brk);

            const riv = makeMesh(`stand_corner_rivet_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(bx * 1.03, L.standH * 0.52, bz * 1.03);
            standGroup.add(riv);
        }
        bracketGeo.dispose();
        rivetGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.44, L.standH * 0.56, 0.010 * S, 0.003 * S, 1, 2.4));
        const plaqueMesh = makeMesh('stand_front_plaque', plaqueGeo, matBrass);
        plaqueMesh.position.set(0, L.standH * 0.46, L.standD * 0.49);
        standGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        const plaqueDecalMat = makeCanvasDecal('decal_stand_plaque', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#3A2312';
            ctx.font = 'bold 42px serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`BAMBOO ${rankNum}`, w * 0.5, h * 0.52, w - 36);
        }, { width: 320, height: 96, roughness: 0.30, metalness: 0.20 });
        mountSurfaceDecal('stand_plaque_decal', plaqueMesh, plaqueDecalMat, [L.standW * 0.38, L.standH * 0.42], {
            face: '+z', surfaceOffset: 0.0045, parent: standGroup
        });

        addAutoCollider(standGroup, { name: 'col_display_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    addSocket('pickup_center', animGroup, [0, L.tileCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', animGroup, [0, L.tileTopY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(tileGroup, { name: 'col_mahjong_tile', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}