// Asset: goose_corner_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2m x 2m L-corner village garden wall with sculpted vinyl-chibi goose finial, recessed masonry panels, wrought-iron cresting, and carriage lantern.

export const meta = {
    id: 'goose_corner_wall',
    name: 'Goose Corner Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'corner_wall', 'tiling_wall', 'garden_boundary'],
    sceneTags: ['village', 'garden', 'wall', 'corner', 'goose', 'fence', 'modular', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cotswold_stone', options: ['cotswold_stone', 'red_brick_manor', 'mossy_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        hasGooseFinial: { type: 'boolean', group: 'structure', default: true },
        hasIronCresting: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cotswold Goose Corner',
            values: { colorway: 'cotswold_stone', accentColor: '', wallHeight: 1.8, hasGooseFinial: true, hasIronCresting: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Garden Stone Wall',
            values: { colorway: 'cotswold_stone', accentColor: '', wallHeight: 1.4, hasGooseFinial: false, hasIronCresting: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Manor Brick Corner',
            values: { colorway: 'red_brick_manor', accentColor: '', wallHeight: 2.2, hasGooseFinial: true, hasIronCresting: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Goose Corner',
            values: { colorway: 'cotswold_stone', accentColor: '#FF9E2C', wallHeight: 2.0, hasGooseFinial: true, hasIronCresting: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Cottage Goose Wall',
            values: { colorway: 'mossy_cottage', accentColor: '#E04F5F', wallHeight: 1.6, hasGooseFinial: true, hasIronCresting: false, nightMode: false }
        }
    },
    relatedAssets: ['goose_straight_wall', 'goose_garden_gate', 'village_goose_fountain', 'cotswold_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cotswold_stone', 'red_brick_manor', 'mossy_cottage'], 'cotswold_stone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.4, 2.2, 1.8);
    const hasGooseFinial = options.hasGooseFinial !== undefined ? Boolean(options.hasGooseFinial) : true;
    const hasIronCresting = options.hasIronCresting !== undefined ? Boolean(options.hasIronCresting) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasGooseFinial, hasIronCresting, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cotswold_stone: {
            stone: '#C9B99B',
            trim: '#9C8E75',
            dado: '#877B66',
            iron: '#2E343C',
            brass: '#D4A24C',
            goose: '#F6F2E8',
            beak: '#E8832A',
            ribbon: '#C93B4B',
            moss: '#557A46',
            lantern: '#FF9E2C'
        },
        red_brick_manor: {
            stone: '#A65644',
            trim: '#CFC4B0',
            dado: '#6F6860',
            iron: '#2A2F36',
            brass: '#D4A24C',
            goose: '#FAF6EE',
            beak: '#EA882C',
            ribbon: '#2F6FD6',
            moss: '#486B3E',
            lantern: '#FFB347'
        },
        mossy_cottage: {
            stone: '#8B9186',
            trim: '#697165',
            dado: '#565F54',
            iron: '#343B3E',
            brass: '#C59A4B',
            goose: '#F3EFE4',
            beak: '#E37E28',
            ribbon: '#C93B4B',
            moss: '#4C8444',
            lantern: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cotswold_stone;
    const ribbonHex = resolveHex(accentColor, pal.ribbon);
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const L = strictLayout({
        wallSpan: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH: 0.36,
        copingH: 0.14,
        pierCenter: -0.758,
        pierPlinthW: 0.484,
        pierShaftW: 0.420,
        pierNeckW: 0.448,
        pierCapW: 0.476,
        pierH: wallHeight + 0.16,
        armStart: -0.560,
        armEnd: 1.0,
        armLen: 1.560,
        armCenter: 0.220,
        crestH: 0.34,
        smoothness: roleProfile.smoothness || 2.45
    });

    const shaftH = L.wallH - L.dadoH - L.copingH;
    const pierPlinthH = L.dadoH + 0.04;
    const pierCapH = 0.10;
    const pierNeckH = 0.06;
    const pierShaftH = L.pierH - pierPlinthH - pierCapH - pierNeckH;

    const matStone = makeMat('mat_wall_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.pierH]
    });
    const matTrim = makeMat('mat_wall_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.pierH]
    });
    const matDado = makeMat('mat_wall_dado', 'stone_mineral', {
        color: pal.dado, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.pierH]
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_plaque_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGoose = makeMat('mat_goose_body', 'primary_surface', {
        color: pal.goose, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
    });
    const matBeak = makeMat('mat_goose_beak', 'secondary_trim', {
        color: pal.beak, roughness: 0.38, metalness: 0.04, surfaceFinish: 'satin'
    });
    const matRibbon = makeMat('mat_goose_ribbon', 'cloth_accent', {
        color: ribbonHex, roughness: 0.58, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matEye = makeMat('mat_goose_eye', 'glass_clear', {
        color: '#1A1D22', roughness: 0.10, metalness: 0.12
    });
    const matEyeSpec = makeMat('mat_goose_eye_spec', 'primary_surface', {
        color: '#FFFFFF', roughness: 0.08, metalness: 0.04
    });
    const matMoss = makeMat('mat_garden_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.90, metalness: 0.01
    });
    const matLantern = makeMat('mat_lantern_glow', 'emissive_core', {
        color: lanternHex, roughness: 0.14, metalness: 0.05,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.75 : 0.25,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_goose_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        ctx.fillStyle = '#F6F2E8';
        ctx.beginPath();
        ctx.ellipse(w * 0.28, h * 0.56, 36, 22, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.48);
        ctx.quadraticCurveTo(w * 0.41, h * 0.28, w * 0.36, h * 0.24);
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#F6F2E8';
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.36, h * 0.24, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E8832A';
        ctx.beginPath();
        ctx.moveTo(w * 0.39, h * 0.22);
        ctx.lineTo(w * 0.48, h * 0.25);
        ctx.lineTo(w * 0.39, h * 0.28);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#E8C57B';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GOOSE', w * 0.69, h * 0.38, w * 0.44);
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillText('CORNER', w * 0.69, h * 0.64, w * 0.44);
    }, { width: 512, height: 320, roughness: 0.42, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cotswold_stone;
        const rib = rHex(applied.accentColor, p.ribbon);
        const lan = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_wall_stone) matByName.mat_wall_stone.color.set(p.stone);
        if (matByName.mat_wall_trim) matByName.mat_wall_trim.color.set(p.trim);
        if (matByName.mat_wall_dado) matByName.mat_wall_dado.color.set(p.dado);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_goose_body) matByName.mat_goose_body.color.set(p.goose);
        if (matByName.mat_goose_beak) matByName.mat_goose_beak.color.set(p.beak);
        if (matByName.mat_goose_ribbon) matByName.mat_goose_ribbon.color.set(rib);
        if (matByName.mat_garden_moss) matByName.mat_garden_moss.color.set(p.moss);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(lan);
            setDayEmissive(matByName.mat_lantern_glow, lan, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, lan, 1.75);
        }
    });

    // 1. Primary Structure: Corner Pillar (4 stepped tiers strictly within [-1.000, -0.516])
    const cornerGroup = markNamedPart(makeGroup('corner_pillar_group'));
    animGroup.add(cornerGroup);

    const pierPlinth = markNamedPart(makeMesh(
        'corner_pier_plinth',
        makeRoundedBox(L.pierPlinthW, pierPlinthH, L.pierPlinthW, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matDado
    ));
    pierPlinth.position.set(L.pierCenter, pierPlinthH * 0.5, L.pierCenter);
    cornerGroup.add(pierPlinth);

    const pierShaft = markNamedPart(makeMesh(
        'corner_pier_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierShaftW, pierShaftH, L.pierShaftW, 0.014, 1, L.smoothness)),
        matStone
    ));
    pierShaft.position.set(L.pierCenter, pierPlinthH + pierShaftH * 0.5, L.pierCenter);
    cornerGroup.add(pierShaft);

    const pierNeck = makeMesh(
        'corner_pier_necking',
        makeRoundedBox(L.pierNeckW, pierNeckH, L.pierNeckW, 0.010, 1, L.smoothness),
        matTrim
    );
    pierNeck.position.set(L.pierCenter, pierPlinthH + pierShaftH + pierNeckH * 0.5, L.pierCenter);
    cornerGroup.add(pierNeck);

    const pierCap = markNamedPart(makeMesh(
        'corner_pier_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, pierCapH, L.pierCapW, 0.016, 2, L.smoothness)),
        matTrim
    ));
    pierCap.position.set(L.pierCenter, L.pierH - pierCapH * 0.5, L.pierCenter);
    cornerGroup.add(pierCap);

    // Corner quoins wrapping the outer-back corner (-X, -Z) and inner cheeks
    const quoinGeo = makeRoundedBox(0.11, 0.14, 0.022, 0.006, 1, 2.5);
    const quoinYs = [pierPlinthH + 0.18, pierPlinthH + pierShaftH * 0.5, L.pierH - pierCapH - pierNeckH - 0.18];
    for (let i = 0; i < quoinYs.length; i++) {
        const qz = makeMesh(`pier_quoin_back_${i + 1}`, quoinGeo, matTrim);
        qz.position.set(L.pierCenter - 0.14, quoinYs[i], L.pierCenter - L.pierShaftW * 0.5 - 0.008);
        cornerGroup.add(qz);

        const qx = makeMesh(`pier_quoin_side_${i + 1}`, quoinGeo, matTrim);
        qx.rotation.y = Math.PI * 0.5;
        qx.position.set(L.pierCenter - L.pierShaftW * 0.5 - 0.008, quoinYs[i], L.pierCenter - 0.14);
        cornerGroup.add(qx);
    }
    quoinGeo.dispose();

    // 2. Arm X (runs along +X to x = +1.000 flat mating face) & Arm Z (runs along +Z to z = +1.000 flat mating face)
    const armXGroup = markNamedPart(makeGroup('wall_arm_x_group'));
    const armZGroup = markNamedPart(makeGroup('wall_arm_z_group'));
    animGroup.add(armXGroup, armZGroup);

    const armDadoLen = L.armEnd - (L.pierCenter + L.pierPlinthW * 0.5) - 0.002;
    const armDadoCenter = (L.pierCenter + L.pierPlinthW * 0.5 + L.armEnd - 0.002) * 0.5;
    const armCopingLen = L.armEnd - (L.pierCenter + L.pierShaftW * 0.5) - 0.002;
    const armCopingCenter = (L.pierCenter + L.pierShaftW * 0.5 + L.armEnd - 0.002) * 0.5;

    // Arm X
    const armXDado = markNamedPart(makeMesh(
        'arm_x_dado',
        makeRoundedBox(armDadoLen, L.dadoH, L.wallD + 0.04, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matDado
    ));
    armXDado.position.set(armDadoCenter, L.dadoH * 0.5, L.pierCenter);
    armXGroup.add(armXDado);

    const armXShaft = markNamedPart(makeMesh(
        'arm_x_shaft',
        makeRoundedBox(L.armLen, shaftH, L.wallD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    armXShaft.position.set(L.armCenter, L.dadoH + shaftH * 0.5, L.pierCenter);
    armXGroup.add(armXShaft);

    const armXCoping = markNamedPart(makeMesh(
        'arm_x_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(armCopingLen, L.copingH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })),
        matTrim
    ));
    armXCoping.position.set(armCopingCenter, L.wallH - L.copingH * 0.5, L.pierCenter);
    armXGroup.add(armXCoping);

    // Arm Z
    const armZDado = markNamedPart(makeMesh(
        'arm_z_dado',
        makeRoundedBox(L.wallD + 0.04, L.dadoH, armDadoLen, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matDado
    ));
    armZDado.position.set(L.pierCenter, L.dadoH * 0.5, armDadoCenter);
    armZGroup.add(armZDado);

    const armZShaft = markNamedPart(makeMesh(
        'arm_z_shaft',
        makeRoundedBox(L.wallD, shaftH, L.armLen, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matStone
    ));
    armZShaft.position.set(L.pierCenter, L.dadoH + shaftH * 0.5, L.armCenter);
    armZGroup.add(armZShaft);

    const armZCoping = markNamedPart(makeMesh(
        'arm_z_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallD + 0.06, L.copingH, armCopingLen, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
        matTrim
    ));
    armZCoping.position.set(L.pierCenter, L.wallH - L.copingH * 0.5, armCopingCenter);
    armZGroup.add(armZCoping);

    // 3. Secondary Detail: Recessed Masonry Panels on Inner & Outer Faces (4-view polish, zero Z-fighting)
    const panelW = 1.12;
    const panelH = Math.max(0.46, shaftH * 0.68);
    const panelD = 0.056;
    const panelRecess = 0.028;
    const panelY = L.dadoH + shaftH * 0.5;
    const panelCenterAlong = 0.24;

    const panelXIn = markNamedPart(makeMesh(
        'arm_x_panel_inner',
        makeRecessedPanel(panelW, panelH, panelD, 0.07, panelRecess, 0.008, { face: '+z' }),
        matTrim
    ));
    panelXIn.position.set(panelCenterAlong, panelY, L.pierCenter + L.wallD * 0.5 + 0.008);
    armXGroup.add(panelXIn);

    const panelXOut = makeMesh(
        'arm_x_panel_outer',
        makeRecessedPanel(panelW, panelH, panelD, 0.07, panelRecess, 0.008, { face: '-z' }),
        matTrim
    );
    panelXOut.position.set(panelCenterAlong, panelY, L.pierCenter - L.wallD * 0.5 - 0.008);
    armXGroup.add(panelXOut);

    const panelZIn = markNamedPart(makeMesh(
        'arm_z_panel_inner',
        makeRecessedPanel(panelD, panelH, panelW, 0.07, panelRecess, 0.008, { face: '+x' }),
        matTrim
    ));
    panelZIn.position.set(L.pierCenter + L.wallD * 0.5 + 0.008, panelY, panelCenterAlong);
    armZGroup.add(panelZIn);

    const panelZOut = makeMesh(
        'arm_z_panel_outer',
        makeRecessedPanel(panelD, panelH, panelW, 0.07, panelRecess, 0.008, { face: '-x' }),
        matTrim
    );
    panelZOut.position.set(L.pierCenter - L.wallD * 0.5 - 0.008, panelY, panelCenterAlong);
    armZGroup.add(panelZOut);

    // Subtle ashlar relief blocks inboard of mating planes (anti-tiling rhythm)
    const ashlarGeo = makeRoundedBox(0.20, 0.11, 0.018, 0.006, 1, 2.5);
    const ashlarSpecsX = [
        [-0.36, L.dadoH + 0.22, L.pierCenter + L.wallD * 0.5 + 0.006],
        [0.82, L.dadoH + shaftH - 0.18, L.pierCenter + L.wallD * 0.5 + 0.006],
        [0.78, L.dadoH + 0.24, L.pierCenter - L.wallD * 0.5 - 0.006]
    ];
    for (let i = 0; i < ashlarSpecsX.length; i++) {
        const s = makeMesh(`arm_x_ashlar_${i + 1}`, ashlarGeo, matDado);
        s.position.set(ashlarSpecsX[i][0], ashlarSpecsX[i][1], ashlarSpecsX[i][2]);
        armXGroup.add(s);
    }
    const ashlarSpecsZ = [
        [L.pierCenter + L.wallD * 0.5 + 0.006, L.dadoH + 0.22, -0.36],
        [L.pierCenter + L.wallD * 0.5 + 0.006, L.dadoH + shaftH - 0.18, 0.82],
        [L.pierCenter - L.wallD * 0.5 - 0.006, L.dadoH + 0.24, 0.78]
    ];
    for (let i = 0; i < ashlarSpecsZ.length; i++) {
        const s = makeMesh(`arm_z_ashlar_${i + 1}`, ashlarGeo, matDado);
        s.rotation.y = Math.PI * 0.5;
        s.position.set(ashlarSpecsZ[i][0], ashlarSpecsZ[i][1], ashlarSpecsZ[i][2]);
        armZGroup.add(s);
    }
    ashlarGeo.dispose();

    // 4. Village Goose Heritage Plaque + Decal on Corner Pillar Inner +Z Face
    const plaqueY = pierPlinthH + pierShaftH * 0.54;
    const plaqueFrame = markNamedPart(makeMesh(
        'goose_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.19, 0.026, 0.008, 1, 2.6)),
        matBrass
    ));
    plaqueFrame.position.set(L.pierCenter, plaqueY, L.pierCenter + L.pierShaftW * 0.5 + 0.008);
    cornerGroup.add(plaqueFrame);

    mountSurfaceDecal('goose_plaque_decal', plaqueFrame, matPlaqueDecal, [0.24, 0.155], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // Cozy garden moss tufts tucked into the inner corner base
    const mossSpecs = [
        [L.pierCenter + 0.26, 0.045, L.pierCenter + 0.26, 0.11, 0.055, 0.11],
        [L.pierCenter + 0.36, 0.032, L.pierCenter + 0.20, 0.08, 0.042, 0.07],
        [L.pierCenter + 0.20, 0.035, L.pierCenter + 0.38, 0.075, 0.045, 0.085]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const [mx, my, mz, sx, sy, sz] = mossSpecs[i];
        const moss = makeMesh(`corner_moss_${i + 1}`, makeSmoothBlob(1.0, {
            wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 41 + i * 17
        }), matMoss);
        moss.position.set(mx, my, mz);
        cornerGroup.add(moss);
    }

    // 5. Hero Focal Finial on Corner Pillar: Sculpted Vinyl-Chibi Goose OR Classic Stone Ball Finial
    const finialBaseY = L.pierH;
    const finialGroup = markNamedPart(makeGroup('corner_finial_group'));
    finialGroup.position.set(L.pierCenter, finialBaseY, L.pierCenter);
    finialGroup.rotation.y = Math.PI * 0.25;
    cornerGroup.add(finialGroup);

    const statuePlinth = markNamedPart(makeMesh(
        'finial_plinth',
        makeRoundedBox(0.32, 0.065, 0.32, 0.012, 2, 2.4),
        matTrim
    ));
    statuePlinth.position.set(0, 0.025, 0);
    finialGroup.add(statuePlinth);

    if (hasGooseFinial) {
        const gooseGroup = markNamedPart(makeGroup('hero_goose_statue'));
        gooseGroup.position.set(0, 0.052, 0);
        finialGroup.add(gooseGroup);

        // Webbed feet + ankle legs seated into plinth
        const footShape = [
            [-0.024, -0.025], [0.024, -0.025],
            [0.044, 0.052], [0.014, 0.064], [0.0, 0.052], [-0.014, 0.064], [-0.044, 0.052]
        ];
        const footGeo = makeBeveledExtrude(footShape, 0.018, 0.004, { axis: 'y', cornerRadius: 0.006 });
        const legGeo = makeTaperedTube([[0, 0, 0], [0, 0.095, -0.008]], [0.015, 0.018], 8, 8);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const foot = makeMesh(`goose_foot_${tag}`, footGeo, matBeak);
            foot.position.set(sgn * 0.052, 0.006, 0.022);
            foot.rotation.y = sgn * 0.18;
            gooseGroup.add(foot);

            const leg = makeMesh(`goose_leg_${tag}`, legGeo, matBeak);
            leg.position.set(sgn * 0.048, 0.012, 0.004);
            gooseGroup.add(leg);
        }
        footGeo.dispose();
        legGeo.dispose();

        // Plump vinyl-chibi goose body (watertight lathe rotated along Z)
        const bodyGeo = makeLatheProfile([
            [0, -0.155], [0.048, -0.140], [0.096, -0.092], [0.118, -0.020],
            [0.114, 0.058], [0.088, 0.118], [0.048, 0.150], [0, 0.162]
        ], 20, [0.96, 1.0, 1.02]);
        const gooseBody = markNamedPart(makeMesh('goose_body', bodyGeo, matGoose));
        gooseBody.rotation.x = Math.PI * 0.5 - 0.16;
        gooseBody.position.set(0, 0.175, -0.01);
        gooseGroup.add(gooseBody);

        // Cheeky upturned tail tuft
        const tailGeo = makeLatheProfile([
            [0, 0], [0.042, 0.015], [0.032, 0.068], [0.012, 0.105], [0, 0.118]
        ], 12, [1.25, 1.0, 0.65]);
        const gooseTail = makeMesh('goose_tail_tuft', tailGeo, matGoose);
        gooseTail.position.set(0, 0.215, -0.135);
        gooseTail.rotation.x = -0.78;
        gooseGroup.add(gooseTail);

        // Folded sculpted wings on both flanks
        const wingGeo = makeSmoothBlob(1.0, {
            wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 0.038, scaleY: 0.082, scaleZ: 0.125, seed: 73
        });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = markNamedPart(makeMesh(`goose_wing_${tag}`, wingGeo, matGoose));
            wing.position.set(sgn * 0.102, 0.185, -0.025);
            wing.rotation.set(-0.18, sgn * 0.16, sgn * -0.12);
            gooseGroup.add(wing);
        }
        wingGeo.dispose();

        // Graceful S-curved goose neck
        const neckPts = [
            [0, 0.225, 0.082],
            [0, 0.305, 0.108],
            [0, 0.395, 0.095],
            [0, 0.458, 0.102]
        ];
        const neckGeo = makeTaperedTube(neckPts, [0.056, 0.044, 0.038, 0.042], 16, 14);
        const gooseNeck = markNamedPart(makeMesh('goose_neck', neckGeo, matGoose));
        gooseGroup.add(gooseNeck);

        // Sculpted vinyl-chibi head
        const headGeo = makeSmoothBlob(1.0, {
            wSeg: 16, hSeg: 12, amp: 0.025, freq: 2.0, scaleX: 0.058, scaleY: 0.056, scaleZ: 0.068, seed: 19
        });
        const gooseHead = markNamedPart(makeMesh('goose_head', headGeo, matGoose));
        gooseHead.position.set(0, 0.478, 0.112);
        gooseGroup.add(gooseHead);

        // Chunky sculpted orange beak (upper + lower bill)
        const beakUpperGeo = makeLatheProfile([
            [0, 0], [0.028, 0.006], [0.024, 0.042], [0.017, 0.072], [0.008, 0.086], [0, 0.090]
        ], 14, [1.15, 1.0, 0.68]);
        const beakUpper = markNamedPart(makeMesh('goose_beak_upper', beakUpperGeo, matBeak));
        beakUpper.rotation.x = Math.PI * 0.5 + 0.08;
        beakUpper.position.set(0, 0.474, 0.158);
        gooseGroup.add(beakUpper);

        const beakLowerGeo = makeRoundedBox(0.034, 0.014, 0.058, 0.005, 1, 2.4);
        const beakLower = makeMesh('goose_beak_lower', beakLowerGeo, matBeak);
        beakLower.position.set(0, 0.458, 0.184);
        beakLower.rotation.x = 0.14;
        gooseGroup.add(beakLower);

        // Glossy vinyl eyes + bright specular catchlights
        const eyeGeo = new THREE.SphereGeometry(0.0125, 10, 8);
        const specGeo = new THREE.SphereGeometry(0.0042, 6, 6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const eye = makeMesh(`goose_eye_${tag}`, eyeGeo, matEye);
            eye.position.set(sgn * 0.044, 0.490, 0.146);
            gooseGroup.add(eye);

            const spec = makeMesh(`goose_eye_spec_${tag}`, specGeo, matEyeSpec, false);
            spec.position.set(sgn * 0.048, 0.495, 0.154);
            gooseGroup.add(spec);
        }
        eyeGeo.dispose();
        specGeo.dispose();

        // Signature Red Satin Bow Ribbon around the goose's neck
        const collarGeo = new THREE.TorusGeometry(0.046, 0.011, 8, 18);
        const ribbonCollar = markNamedPart(makeMesh('goose_ribbon_collar', collarGeo, matRibbon));
        ribbonCollar.rotation.x = Math.PI * 0.5 - 0.12;
        ribbonCollar.position.set(0, 0.325, 0.104);
        gooseGroup.add(ribbonCollar);
        collarGeo.dispose();

        const bowKnot = makeMesh('goose_ribbon_knot', makeRoundedBox(0.026, 0.022, 0.022, 0.007, 1, 2.4), matRibbon);
        bowKnot.position.set(0, 0.318, 0.152);
        gooseGroup.add(bowKnot);

        const bowLoopGeo = makeBeveledExtrude([
            [0, -0.008], [0.042, -0.024], [0.052, 0.0], [0.042, 0.024], [0, 0.008]
        ], 0.014, 0.003, { axis: 'z', cornerRadius: 0.006 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const loop = makeMesh(`goose_bow_loop_${tag}`, bowLoopGeo, matRibbon);
            loop.position.set(sgn * 0.008, 0.318, 0.152);
            if (sgn < 0) loop.rotation.y = Math.PI;
            loop.rotation.z = sgn * -0.15;
            gooseGroup.add(loop);
        }
        bowLoopGeo.dispose();
    } else {
        // Classic stepped stone ball finial when hasGooseFinial is false
        const ballFinialGeo = makeLatheProfile([
            [0, 0], [0.095, 0.008], [0.088, 0.036], [0.054, 0.068],
            [0.092, 0.125], [0.112, 0.185], [0.092, 0.245], [0.048, 0.282], [0, 0.296]
        ], 18);
        const ballFinial = markNamedPart(makeMesh('corner_ball_finial', ballFinialGeo, matTrim));
        ballFinial.position.set(0, 0.048, 0);
        finialGroup.add(ballFinial);
    }

    // 6. Optional Wrought-Iron Cresting & Corner Carriage Lantern (hasIronCresting === true)
    if (hasIronCresting) {
        const crestGroup = markNamedPart(makeGroup('wrought_iron_cresting'));
        animGroup.add(crestGroup);

        const railBotY = L.wallH + 0.055;
        const railTopY = L.wallH + L.crestH - 0.045;
        const railStart = L.pierCenter + L.pierShaftW * 0.5 - 0.01;
        const railEnd = L.armEnd - 0.012;
        const railLen = railEnd - railStart;
        const railCenter = (railStart + railEnd) * 0.5;

        const railXGeo = makeRoundedBox(railLen, 0.024, 0.026, 0.004, 1, 2.6);
        const railZGeo = makeRoundedBox(0.026, 0.024, railLen, 0.004, 1, 2.6);
        for (const [ri, ry] of [[1, railBotY], [2, railTopY]]) {
            const rx = makeMesh(`crest_rail_x_${ri}`, railXGeo, matIron);
            rx.position.set(railCenter, ry, L.pierCenter);
            crestGroup.add(rx);

            const rz = makeMesh(`crest_rail_z_${ri}`, railZGeo, matIron);
            rz.position.set(L.pierCenter, ry, railCenter);
            crestGroup.add(rz);
        }
        railXGeo.dispose();
        railZGeo.dispose();

        const picketH = L.crestH + 0.02;
        const picketGeo = makeRoundedBox(0.020, picketH, 0.020, 0.004, 1, 2.6);
        const spearGeo = makeFaceted(new THREE.OctahedronGeometry(0.024, 0));
        const scrollGeo = new THREE.TorusGeometry(0.056, 0.009, 6, 12);
        const picketCount = 5;

        for (let i = 0; i < picketCount; i++) {
            const t = (i + 0.5) / picketCount;
            const coord = railStart + 0.08 + t * (railLen - 0.16);

            const px = makeMesh(`crest_picket_x_${i + 1}`, picketGeo, matIron);
            px.position.set(coord, L.wallH + picketH * 0.5 - 0.012, L.pierCenter);
            crestGroup.add(px);

            const spx = makeMesh(`crest_spear_x_${i + 1}`, spearGeo, matIron);
            spx.scale.set(0.85, 1.55, 0.85);
            spx.position.set(coord, L.wallH + picketH + 0.012, L.pierCenter);
            crestGroup.add(spx);

            const pz = makeMesh(`crest_picket_z_${i + 1}`, picketGeo, matIron);
            pz.position.set(L.pierCenter, L.wallH + picketH * 0.5 - 0.012, coord);
            crestGroup.add(pz);

            const spz = makeMesh(`crest_spear_z_${i + 1}`, spearGeo, matIron);
            spz.scale.set(0.85, 1.55, 0.85);
            spz.position.set(L.pierCenter, L.wallH + picketH + 0.012, coord);
            crestGroup.add(spz);

            if (i < picketCount - 1) {
                const nextCoord = railStart + 0.08 + ((i + 1.5) / picketCount) * (railLen - 0.16);
                const midCoord = (coord + nextCoord) * 0.5;
                const scX = makeMesh(`crest_scroll_x_${i + 1}`, scrollGeo, matIron);
                scX.position.set(midCoord, (railBotY + railTopY) * 0.5, L.pierCenter);
                crestGroup.add(scX);

                const scZ = makeMesh(`crest_scroll_z_${i + 1}`, scrollGeo, matIron);
                scZ.rotation.y = Math.PI * 0.5;
                scZ.position.set(L.pierCenter, (railBotY + railTopY) * 0.5, midCoord);
                crestGroup.add(scZ);
            }
        }
        picketGeo.dispose();
        spearGeo.dispose();
        scrollGeo.dispose();

        // Corner Wrought-Iron Carriage Lantern mounted on the inner +X face of the corner pillar
        const lanternGroup = markNamedPart(makeGroup('corner_carriage_lantern'));
        const lanY = pierPlinthH + pierShaftH * 0.68;
        lanternGroup.position.set(L.pierCenter + L.pierShaftW * 0.5, lanY, L.pierCenter);
        cornerGroup.add(lanternGroup);

        const wallPlate = makeMesh('lantern_wall_plate', makeRoundedBox(0.024, 0.16, 0.085, 0.006, 1, 2.5), matIron);
        wallPlate.position.set(0.004, 0, 0);
        lanternGroup.add(wallPlate);

        const armPts = [
            [-0.015, 0.045, 0],
            [0.095, 0.068, 0],
            [0.165, 0.042, 0]
        ];
        const bracketArm = makeMesh('lantern_bracket_arm', makeTaperedTube(armPts, [0.013, 0.011, 0.010], 10, 8), matIron);
        lanternGroup.add(bracketArm);

        const bracePts = [
            [-0.010, -0.048, 0],
            [0.068, -0.015, 0],
            [0.115, 0.052, 0]
        ];
        const bracketBrace = makeMesh('lantern_bracket_brace', makeTaperedTube(bracePts, [0.010, 0.009, 0.008], 10, 8), matIron);
        lanternGroup.add(bracketBrace);

        const lanRoof = makeMesh('lantern_roof', makeFaceted(new THREE.ConeGeometry(0.082, 0.075, 6)), matIron);
        lanRoof.position.set(0.165, 0.012, 0);
        lanternGroup.add(lanRoof);

        const lanCore = markNamedPart(makeMesh('lantern_glow_core', new THREE.CylinderGeometry(0.048, 0.036, 0.115, 6), matLantern, false));
        lanCore.position.set(0.165, -0.082, 0);
        lanternGroup.add(lanCore);

        const lanBase = makeMesh('lantern_base_cup', makeLatheProfile([
            [0, -0.036], [0.016, -0.028], [0.044, 0.0], [0.052, 0.018], [0, 0.018]
        ], 6), matIron);
        lanBase.position.set(0.165, -0.150, 0);
        lanternGroup.add(lanBase);
    }

    // 7. Standard 2m Modular Snap Sockets & Analytical Colliders (2 separate L-arm boxes preserve open courtyard)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });

    addAutoCollider([cornerGroup, armXGroup], { name: 'col_wall_arm_x', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(armZGroup, { name: 'col_wall_arm_z', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}