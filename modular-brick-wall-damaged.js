// Asset: modular_brick_wall_damaged | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked damaged brick wall with stepped breach masonry, exposed rebar, grounded rubble, and caged bulkhead sconce.
// Rig: static_diorama | Align: locked (2.000m seamless X mating)

export const meta = {
    id: 'modular_brick_wall_damaged',
    name: 'Damaged Modular Brick Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'damaged_cover'],
    sceneTags: ['modular', 'brick', 'wall', 'damaged', 'ruin', 'urban', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_clay', options: ['red_clay', 'weathered_ochre', 'soot_charcoal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        damageSeverity: { type: 'select', group: 'structure', default: 'breached', options: ['chipped', 'breached', 'collapsed_top'] },
        hasRebarAndRubble: { type: 'boolean', group: 'structure', default: true },
        hasWallSconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Breached Red Brick',
            values: { colorway: 'red_clay', accentColor: '', wallHeight: 3.0, damageSeverity: 'breached', hasRebarAndRubble: true, hasWallSconce: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Chipped Wall',
            values: { colorway: 'red_clay', accentColor: '', wallHeight: 2.6, damageSeverity: 'chipped', hasRebarAndRubble: false, hasWallSconce: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Ochre Breach',
            values: { colorway: 'weathered_ochre', accentColor: '', wallHeight: 3.4, damageSeverity: 'breached', hasRebarAndRubble: true, hasWallSconce: true, nightMode: false }
        },
        night_or_state: {
            label: 'Soot Alley Night',
            values: { colorway: 'soot_charcoal', accentColor: '#FF9E2C', wallHeight: 3.0, damageSeverity: 'chipped', hasRebarAndRubble: true, hasWallSconce: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Collapsed Ruin Crest',
            values: { colorway: 'weathered_ochre', accentColor: '#00E5FF', wallHeight: 3.2, damageSeverity: 'collapsed_top', hasRebarAndRubble: true, hasWallSconce: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_brick_wall_intact', 'modular_brick_corner_pillar', 'modular_brick_window_bay', 'urban_rubble_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_clay', 'weathered_ochre', 'soot_charcoal'], 'red_clay');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const damageSeverity = pick(options.damageSeverity, ['chipped', 'breached', 'collapsed_top'], 'breached');
    const hasRebarAndRubble = options.hasRebarAndRubble !== undefined ? Boolean(options.hasRebarAndRubble) : true;
    const hasWallSconce = options.hasWallSconce !== undefined ? Boolean(options.hasWallSconce) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, damageSeverity, hasRebarAndRubble, hasWallSconce, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_clay: {
            brick: '#A64B3C', brickDark: '#783329', concrete: '#8A877F',
            plaster: '#C9BEA8', iron: '#3A414A', lamp: '#FF9E2C', stencil: '#D4A24C'
        },
        weathered_ochre: {
            brick: '#B8844F', brickDark: '#855A32', concrete: '#969083',
            plaster: '#D4C8B0', iron: '#3C3F44', lamp: '#FFB347', stencil: '#C93B4B'
        },
        soot_charcoal: {
            brick: '#685955', brickDark: '#473D3B', concrete: '#6A7078',
            plaster: '#9B9891', iron: '#2E343D', lamp: '#FF9E2C', stencil: '#E6B84C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_clay;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const isBreached = damageSeverity === 'breached';
    const isCollapsed = damageSeverity === 'collapsed_top';
    const isChipped = damageSeverity === 'chipped';

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        dadoCapH: 0.055,
        corniceH: 0.18,
        pierW: 0.56,
        centerW: 0.88,
        breachBotY: isCollapsed ? 0.96 : 0.88,
        breachTopY: Math.min(wallHeight - 0.58, 2.28),
        sconceX: -0.74,
        sconceY: Math.min(wallHeight - 0.72, 1.98),
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const bodyStartY = L.dadoH + L.dadoCapH;
    const bodyTopY = L.wallH - L.corniceH;
    const bodyH = bodyTopY - bodyStartY;

    const matBrick = makeMat('mat_brick_primary', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matBrickDark = makeMat('mat_brick_dark', 'secondary_trim', {
        color: pal.brickDark, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matConcrete = makeMat('mat_concrete_trim', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matPlaster = makeMat('mat_plaster_patch', 'primary_surface', {
        color: pal.plaster, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal'
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLampCore = makeMat('mat_lamp_core', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_caution_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.stencil;
        ctx.fillRect(26, 26, w - 52, 42);
        ctx.fillStyle = '#23272E';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04', w * 0.5, 48, w - 68);
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('CAUTION', w * 0.5, 118, w - 56);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('UNSTABLE WALL', w * 0.5, 162, w - 56);
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(32 + i * 36, 200);
            ctx.lineTo(54 + i * 36, 200);
            ctx.lineTo(42 + i * 36, 224);
            ctx.lineTo(20 + i * 36, 224);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 256, height: 256, roughness: 0.78, alphaTest: 0.3 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_clay;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_brick_primary) matByName.mat_brick_primary.color.set(p.brick);
        if (matByName.mat_brick_dark) matByName.mat_brick_dark.color.set(p.brickDark);
        if (matByName.mat_concrete_trim) matByName.mat_concrete_trim.color.set(p.concrete);
        if (matByName.mat_plaster_patch) matByName.mat_plaster_patch.color.set(p.plaster);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_lamp_core) {
            matByName.mat_lamp_core.color.set(lHex);
            setDayEmissive(matByName.mat_lamp_core, lHex, 0.25);
            setNightEmissive(matByName.mat_lamp_core, lHex, 1.65);
        }
    });

    // 1. Continuous 2.000m Concrete Dado Plinth & Cap (flat X mating faces)
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matConcrete
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoCap = makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.dadoCapH, L.wallD + 0.056, 0.010, 1, 2.6)),
        matConcrete
    );
    dadoCap.position.set(0, L.dadoH + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoCap);

    // 2. Left & Right Intact Structural Brick Piers (strictly flush at x = +-1.000m)
    const pierGeo = makeRoundedBox(L.pierW, bodyH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const pierL = markNamedPart(makeMesh('wall_pier_l', pierGeo, matBrick));
    pierL.position.set(-L.wallW * 0.5 + L.pierW * 0.5, bodyStartY + bodyH * 0.5, 0);
    animGroup.add(pierL);

    const pierR = markNamedPart(makeMesh('wall_pier_r', pierGeo, matBrick));
    pierR.position.set(L.wallW * 0.5 - L.pierW * 0.5, bodyStartY + bodyH * 0.5, 0);
    animGroup.add(pierR);
    pierGeo.dispose();

    // 3. Center Masonry Zone (driven by damageSeverity)
    const centerGroup = makeGroup('wall_center_zone');
    animGroup.add(centerGroup);

    if (isChipped) {
        const centerSlab = markNamedPart(makeMesh(
            'wall_center_slab',
            makeRoundedBox(L.centerW, bodyH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matBrick
        ));
        centerSlab.position.set(0, bodyStartY + bodyH * 0.5, 0);
        centerGroup.add(centerSlab);

        const spallFront = markNamedPart(makeMesh(
            'wall_spall_cavity_front',
            makeRecessedPanel(0.68, 0.92, 0.055, 0.045, 0.036, 0.008, { upAxis: '+z' }),
            matBrickDark
        ));
        spallFront.position.set(0.02, bodyStartY + bodyH * 0.48, L.wallD * 0.5 + 0.014);
        centerGroup.add(spallFront);

        const spallBack = makeMesh(
            'wall_spall_cavity_back',
            makeRecessedPanel(0.58, 0.72, 0.050, 0.042, 0.032, 0.008, { upAxis: '-z' }),
            matBrickDark
        );
        spallBack.position.set(-0.04, bodyStartY + bodyH * 0.42, -(L.wallD * 0.5 + 0.012));
        centerGroup.add(spallBack);
    } else {
        // Lower sill below breach or collapsed opening
        const sillH = Math.max(0.24, L.breachBotY - bodyStartY);
        const sillMesh = markNamedPart(makeMesh(
            'wall_breach_sill',
            makeRoundedBox(L.centerW, sillH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matBrick
        ));
        sillMesh.position.set(0, bodyStartY + sillH * 0.5, 0);
        centerGroup.add(sillMesh);

        // Exposed inner mortar core ledge on sill top
        const sillMortar = makeMesh(
            'wall_sill_mortar_core',
            makeRoundedBox(L.centerW - 0.06, 0.065, L.wallD - 0.06, 0.014, 1, 2.3),
            matConcrete
        );
        sillMortar.position.set(0, bodyStartY + sillH + 0.02, 0);
        centerGroup.add(sillMortar);

        if (isBreached) {
            const lintelH = Math.max(0.26, bodyTopY - L.breachTopY);
            const lintelMesh = markNamedPart(makeMesh(
                'wall_breach_lintel',
                makeRoundedBox(L.centerW, lintelH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
                matBrick
            ));
            lintelMesh.position.set(0, L.breachTopY + lintelH * 0.5, 0);
            centerGroup.add(lintelMesh);

            const lintelBeam = makeMesh(
                'wall_lintel_beam',
                bakeConvexEdgeHighlight(makeRoundedBox(L.centerW + 0.14, 0.095, L.wallD + 0.032, 0.010, 1, 2.5)),
                matConcrete
            );
            lintelBeam.position.set(0, L.breachTopY + 0.048, 0);
            centerGroup.add(lintelBeam);
        }
    }

    // 4. Top Concrete Cornice / Coping (flush at x = +-1.000m on intact ends)
    if (isCollapsed) {
        const capW = L.pierW + 0.08;
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }));
        const capL = markNamedPart(makeMesh('wall_cornice_l', capGeo, matConcrete));
        capL.position.set(-L.wallW * 0.5 + capW * 0.5, L.wallH - L.corniceH * 0.5, 0);
        const capR = markNamedPart(makeMesh('wall_cornice_r', capGeo, matConcrete));
        capR.position.set(L.wallW * 0.5 - capW * 0.5, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(capL, capR);
        capGeo.dispose();
    } else {
        const cornice = markNamedPart(makeMesh(
            'wall_cornice',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })),
            matConcrete
        ));
        cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(cornice);
    }

    // 5. Stepped Jagged Brick Teeth around Breach / Collapsed Edge
    const toothBrickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.082, L.wallD - 0.018, 0.010, 1, 2.3));
    const halfToothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.082, L.wallD - 0.022, 0.010, 1, 2.3));

    if (!isChipped) {
        const toothRows = isCollapsed ? 8 : 6;
        const topLimitY = isCollapsed ? bodyTopY - 0.08 : L.breachTopY - 0.08;
        for (let i = 0; i < toothRows; i++) {
            const t = (i + 0.5) / toothRows;
            const ty = L.breachBotY + 0.06 + t * (topLimitY - L.breachBotY - 0.12);
            const leftStep = (i % 2 === 0 ? 0.08 : 0.02) + (isCollapsed && i > 4 ? 0.04 : 0);
            const rightStep = (i % 2 === 1 ? 0.09 : 0.02) + (isCollapsed && i > 5 ? 0.05 : 0);

            const bL = makeMesh(`breach_tooth_l_${i + 1}`, i % 2 === 0 ? toothBrickGeo : halfToothGeo, i % 3 === 0 ? matBrickDark : matBrick);
            bL.position.set(-L.centerW * 0.5 + leftStep, ty, (rand() - 0.5) * 0.012);
            bL.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.07);
            animGroup.add(bL);

            const bR = makeMesh(`breach_tooth_r_${i + 1}`, i % 2 === 1 ? toothBrickGeo : halfToothGeo, i % 3 === 1 ? matBrickDark : matBrick);
            bR.position.set(L.centerW * 0.5 - rightStep, ty, (rand() - 0.5) * 0.012);
            bR.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.07);
            animGroup.add(bR);
        }

        // Stepped rubble bricks perched along the broken sill
        const sillSteps = [
            [-0.28, L.breachBotY + 0.04, 0.02],
            [-0.08, L.breachBotY + 0.02, -0.01],
            [0.14, L.breachBotY + 0.04, 0.01],
            [0.31, L.breachBotY + 0.06, -0.02]
        ];
        for (let i = 0; i < sillSteps.length; i++) {
            const sb = makeMesh(`sill_brick_${i + 1}`, i % 2 === 0 ? toothBrickGeo : halfToothGeo, i % 2 === 0 ? matBrick : matBrickDark);
            sb.position.set(sillSteps[i][0], sillSteps[i][1], sillSteps[i][2]);
            sb.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08);
            animGroup.add(sb);
        }
    }
    toothBrickGeo.dispose();
    halfToothGeo.dispose();

    // 6. Front & Back Relief Brick Courses & Cracked Plaster Patches (anti-tiling + 4-view polish)
    const reliefGeo = makeRoundedBox(0.22, 0.082, 0.036, 0.008, 1, 2.35);
    const reliefSpecs = [
        [-0.78, 0.78, 1, true], [-0.66, 1.32, 1, false], [0.76, 0.88, 1, false],
        [0.68, 1.92, 1, true], [-0.72, 2.28, 1, false],
        [-0.76, 1.04, -1, false], [-0.68, 1.76, -1, true], [0.74, 1.18, -1, true],
        [0.72, 2.08, -1, false], [-0.74, 2.24, -1, true]
    ];
    for (let i = 0; i < reliefSpecs.length; i++) {
        const [rx, ry, zSgn, isDark] = reliefSpecs[i];
        if (ry > bodyTopY - 0.14) continue;
        const rb = makeMesh(`wall_relief_brick_${i + 1}`, reliefGeo, isDark ? matBrickDark : matBrick);
        rb.position.set(rx, ry, zSgn * (L.wallD * 0.5 + 0.006));
        rb.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(rb);
    }
    reliefGeo.dispose();

    // Chipped stucco/plaster patches on front and back piers (proud by 10mm, inset from x = +-1.0)
    const plasterF = makeMesh('wall_plaster_front', makeRoundedBox(0.32, 0.44, 0.022, 0.010, 1, 2.4), matPlaster);
    plasterF.position.set(0.74, 1.38, L.wallD * 0.5 + 0.004);
    animGroup.add(plasterF);

    const plasterB = makeMesh('wall_plaster_back', makeRoundedBox(0.34, 0.52, 0.022, 0.010, 1, 2.4), matPlaster);
    plasterB.position.set(-0.72, 1.44, -(L.wallD * 0.5 + 0.004));
    animGroup.add(plasterB);

    // Structural Iron Masonry Tie-Plates (front & back on both piers for roughness contrast)
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.026, 0.008, 1, 2.6));
    const tieBoltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.042, 6);
    tieBoltGeo.rotateX(Math.PI * 0.5);
    const tieY = Math.min(bodyTopY - 0.24, 2.42);
    for (const sgnX of [-1, 1]) {
        for (const sgnZ of [-1, 1]) {
            const tag = `${sgnX < 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'b'}`;
            const plate = makeMesh(`wall_tie_plate_${tag}`, tiePlateGeo, matIron);
            plate.position.set(sgnX * 0.76, tieY, sgnZ * (L.wallD * 0.5 + 0.006));
            plate.rotation.z = Math.PI * 0.25;
            const bolt = makeMesh(`wall_tie_bolt_${tag}`, tieBoltGeo, matIron);
            bolt.position.set(sgnX * 0.76, tieY, sgnZ * (L.wallD * 0.5 + 0.016));
            animGroup.add(plate, bolt);
        }
    }
    tiePlateGeo.dispose();
    tieBoltGeo.dispose();

    // 7. Exposed Bent Steel Rebar & Grounded Rubble Pile + Caution Stencil Decal
    if (hasRebarAndRubble) {
        const rRebar = 0.011;
        const rebarSpecs = isChipped
            ? [
                [[-0.36, 1.45, 0.14], [-0.14, 1.44, 0.21], [0.02, 1.38, 0.22]],
                [[0.36, 1.18, 0.14], [0.16, 1.19, 0.20], [0.04, 1.14, 0.22]]
            ]
            : [
                [[-0.50, L.breachBotY + 0.34, 0.02], [-0.26, L.breachBotY + 0.36, 0.05], [-0.10, L.breachBotY + 0.28, 0.09]],
                [[0.50, L.breachBotY + 0.58, -0.02], [0.24, L.breachBotY + 0.55, -0.04], [0.10, L.breachBotY + 0.44, -0.07]],
                [[-0.50, L.breachBotY + 0.92, -0.04], [-0.28, L.breachBotY + 0.88, -0.06], [-0.14, L.breachBotY + 0.78, -0.03]],
                [[0.16, L.breachBotY - 0.04, 0.03], [0.18, L.breachBotY + 0.16, 0.05], [0.12, L.breachBotY + 0.28, 0.09]]
            ];

        for (let i = 0; i < rebarSpecs.length; i++) {
            const bar = markNamedPart(makeMesh(
                `wall_rebar_${i + 1}`,
                makeTaperedTube(rebarSpecs[i], [rRebar, rRebar * 0.95, rRebar * 0.8], 8, 6),
                matIron
            ));
            animGroup.add(bar);
        }

        // Grounded rubble mounds (front and back, seated firmly at y = 0)
        const moundF = markNamedPart(makeMesh(
            'rubble_mound_front',
            makeSmoothBlob(0.32, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2, scaleX: 1.55, scaleY: 0.46, scaleZ: 0.92, seed: 41 }),
            matConcrete
        ));
        moundF.position.set(0.04, 0.08, L.wallD * 0.5 + 0.14);
        animGroup.add(moundF);

        const moundB = makeMesh(
            'rubble_mound_back',
            makeSmoothBlob(0.26, { wSeg: 10, hSeg: 8, amp: 0.15, freq: 2.4, scaleX: 1.35, scaleY: 0.42, scaleZ: 0.85, seed: 73 }),
            matConcrete
        );
        moundB.position.set(-0.08, 0.07, -(L.wallD * 0.5 + 0.12));
        animGroup.add(moundB);

        const fallenBrickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.076, 0.105, 0.008, 1, 2.3));
        const chunkGeo = makeFaceted(makeSmoothBlob(0.095, { wSeg: 6, hSeg: 5, amp: 0.24, freq: 2.6, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.0, seed: 19 }));
        const rubbleBricks = [
            [-0.36, 0.042, 0.34, 0.12, 0.55, 0.08, false],
            [-0.14, 0.095, 0.29, 0.24, -0.42, -0.18, true],
            [0.12, 0.112, 0.32, -0.18, 0.88, 0.22, false],
            [0.38, 0.044, 0.28, 0.08, -0.75, -0.06, true],
            [0.24, 0.042, 0.44, 0.04, 0.32, 0.05, false],
            [-0.22, 0.078, -0.28, -0.18, 0.65, 0.14, true],
            [0.16, 0.042, -0.32, 0.06, -0.52, -0.08, false]
        ];
        for (let i = 0; i < rubbleBricks.length; i++) {
            const [bx, by, bz, rx, ry, rz, isDark] = rubbleBricks[i];
            const fb = makeMesh(`rubble_brick_${i + 1}`, fallenBrickGeo, isDark ? matBrickDark : matBrick);
            fb.position.set(bx, by, bz);
            fb.rotation.set(rx, ry, rz);
            animGroup.add(fb);
        }
        const chunkCoords = [
            [-0.02, 0.13, 0.27], [0.46, 0.06, 0.24], [-0.44, 0.06, -0.24], [0.06, 0.09, -0.26]
        ];
        for (let i = 0; i < chunkCoords.length; i++) {
            const ch = makeMesh(`rubble_chunk_${i + 1}`, chunkGeo, matConcrete);
            ch.position.set(chunkCoords[i][0], chunkCoords[i][1], chunkCoords[i][2]);
            ch.rotation.set(rand() * 0.6, rand() * Math.PI, rand() * 0.5);
            animGroup.add(ch);
        }
        fallenBrickGeo.dispose();
        chunkGeo.dispose();

        // Mount caution stencil decal cleanly on unobstructed plaster patch
        mountSurfaceDecal('wall_caution_decal', plasterF, matStencil, [0.26, 0.26], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 8. Industrial Caged Bulkhead Wall Sconce + Steel Conduit Pipe
    if (hasWallSconce) {
        const sconceZ = L.wallD * 0.5;
        const sconceGroup = makeGroup('wall_sconce_assembly');
        sconceGroup.position.set(L.sconceX, L.sconceY, sconceZ);
        animGroup.add(sconceGroup);

        const backplate = markNamedPart(makeMesh(
            'sconce_backplate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.24, 0.042, 0.012, 1, 2.5)),
            matIron
        ));
        backplate.position.set(0, 0, 0.010);
        sconceGroup.add(backplate);

        const rLamp = 0.062;
        const bulbCore = markNamedPart(makeMesh(
            'sconce_bulb_core',
            makeLatheProfile([[0, -0.055], [0.032, -0.052], [0.044, -0.015], [0.038, 0.036], [0, 0.056]], 12),
            matLampCore,
            false
        ));
        bulbCore.rotation.x = Math.PI * 0.5;
        bulbCore.position.set(0, 0, 0.068);
        sconceGroup.add(bulbCore);

        const glassDome = makeMesh(
            'sconce_glass_dome',
            makeLatheProfile([[0, -0.01], [rLamp, -0.01], [rLamp * 0.96, 0.058], [rLamp * 0.72, 0.095], [0, 0.108]], 14),
            matGlass,
            false
        );
        glassDome.rotation.x = Math.PI * 0.5;
        glassDome.position.set(0, 0, 0.028);
        sconceGroup.add(glassDome);

        const cageRing = makeMesh('sconce_cage_ring', new THREE.TorusGeometry(rLamp + 0.010, 0.007, 6, 14), matIron);
        cageRing.position.set(0, 0, 0.096);
        sconceGroup.add(cageRing);

        const cageGuardV = makeMesh(
            'sconce_cage_guard_v',
            makeTaperedTube([[0, -0.09, 0.02], [0, -0.075, 0.115], [0, 0, 0.145], [0, 0.075, 0.115], [0, 0.09, 0.02]], 0.007, 10, 6),
            matIron
        );
        const cageGuardH = makeMesh(
            'sconce_cage_guard_h',
            makeTaperedTube([[-0.075, 0, 0.02], [-0.068, 0, 0.115], [0, 0, 0.145], [0.068, 0, 0.115], [0.075, 0, 0.02]], 0.007, 10, 6),
            matIron
        );
        sconceGroup.add(cageGuardV, cageGuardH);

        // Conduit pipe running from sconce down into the dado cap
        const conduit = makeMesh(
            'sconce_conduit_pipe',
            makeTaperedTube([
                [L.sconceX, L.sconceY - 0.10, sconceZ + 0.018],
                [L.sconceX, L.sconceY - 0.24, sconceZ + 0.018],
                [L.sconceX - 0.11, L.sconceY - 0.34, sconceZ + 0.018],
                [L.sconceX - 0.11, L.dadoH + 0.02, sconceZ + 0.018]
            ], 0.014, 12, 8),
            matIron
        );
        animGroup.add(conduit);

        const clampGeo = makeRoundedBox(0.048, 0.024, 0.036, 0.005, 1, 2.5);
        for (let i = 0; i < 2; i++) {
            const cy = L.dadoH + 0.36 + i * 0.56;
            const clampMesh = makeMesh(`sconce_conduit_clamp_${i + 1}`, clampGeo, matIron);
            clampMesh.position.set(L.sconceX - 0.11, cy, sconceZ + 0.014);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.74, Math.min(L.wallH - 0.95, 1.92), L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(pierL, { name: 'col_wall_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierR, { name: 'col_wall_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(dadoBase, { name: 'col_wall_dado', type: 'box', parentNode: animGroup, layer: 'architecture' });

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