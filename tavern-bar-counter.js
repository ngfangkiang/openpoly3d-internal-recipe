// Asset: tavern_bar_counter | Pack: interior | OpenPoly3D V1.0 Recipe
// Hero vinyl-chibi medieval tavern bar counter with recessed wainscoting, brass footrail,
// outward-swinging rear service doors, sliding till drawer, ale keg tap tower, and lantern.

export const meta = {
    id: 'tavern_bar_counter',
    name: 'Tavern Bar Counter',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bar_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement', 'tavern_service'],
    sceneTags: ['tavern', 'bar', 'counter', 'inn', 'furniture', 'medieval', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_brass', options: ['oak_brass', 'dark_alehouse', 'hearth_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.70, max: 2.70, step: 0.25 },
        hasKegTaps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Oak Tavern Bar', values: { colorway: 'oak_brass', accentColor: '', widthSpan: 2.20, hasKegTaps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Inn Counter', values: { colorway: 'hearth_pine', accentColor: '', widthSpan: 1.70, hasKegTaps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Alehouse Bar', values: { colorway: 'dark_alehouse', accentColor: '', widthSpan: 2.70, hasKegTaps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Last Call Lantern Glow', values: { colorway: 'oak_brass', accentColor: '#FF9E2C', widthSpan: 2.20, hasKegTaps: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Hearth Service Bar', values: { colorway: 'hearth_pine', accentColor: '#00E5FF', widthSpan: 2.45, hasKegTaps: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tavern_bar_stool', 'oak_ale_barrel', 'tavern_hanging_sign', 'medieval_tavern_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_brass', 'dark_alehouse', 'hearth_pine'], 'oak_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.70, 2.70, 2.20);
    const hasKegTaps = options.hasKegTaps !== undefined ? Boolean(options.hasKegTaps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasKegTaps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_brass: {
            woodMain: '#8C5B32', woodDark: '#5B391E', woodTop: '#A46F3F',
            iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22',
            bottleA: '#2D6B45', bottleB: '#A65424', foam: '#FFF6E5',
            board: '#262C2A', glow: '#FF9E2C'
        },
        dark_alehouse: {
            woodMain: '#5C3D28', woodDark: '#3A2518', woodTop: '#734C32',
            iron: '#2C313A', brass: '#C8923E', leather: '#472B1C',
            bottleA: '#245848', bottleB: '#8E3826', foam: '#F8EED8',
            board: '#22262C', glow: '#FF8A2B'
        },
        hearth_pine: {
            woodMain: '#B37E4B', woodDark: '#7C522B', woodTop: '#C9955E',
            iron: '#454C56', brass: '#DEB25C', leather: '#6E4528',
            bottleA: '#3B8254', bottleB: '#C26C2C', foam: '#FFF9EC',
            board: '#2D3430', glow: '#FFD066'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const panelCount = widthSpan >= 2.40 ? 4 : 3;
    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.55, 2.38),
        counterW: widthSpan * S,
        counterH: 0.98 * S,
        counterD: 0.78 * S,
        topThick: 0.072 * S,
        bodyW: (widthSpan - 0.14) * S,
        bodyD: 0.60 * S,
        plinthH: 0.105 * S,
        wallT: 0.048 * S,
        frontOverhang: 0.11 * S,
        rearOverhang: 0.07 * S,
        panelCount,
        centerBayW: 0.48 * S,
        drawerH: 0.135 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.30 * S,
        footrailY: 0.175 * S,
        footrailZ: 0.43 * S,
        rFootrail: 0.020 * S,
        rKeg: 0.135 * S,
        kegLen: 0.34 * S,
        rTower: 0.036 * S,
        rTankard: 0.044 * S,
        rBottle: 0.038 * S,
        rBell: 0.042 * S,
        rLantern: 0.072 * S
    });

    const bodyTopY = L.counterH - L.topThick;
    const bodyH = bodyTopY - L.plinthH;
    const bodyCenterY = L.plinthH + bodyH * 0.5;
    const bodyCenterZ = (L.rearOverhang - L.frontOverhang) * 0.5;
    const bodyFrontZ = bodyCenterZ + L.bodyD * 0.5;
    const bodyRearZ = bodyCenterZ - L.bodyD * 0.5;

    const matWoodMain = makeMat('mat_bar_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bar_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodTop = makeMat('mat_bar_wood_top', 'primary_surface', {
        color: pal.woodTop, roughness: 0.50, metalness: 0.04, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bar_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_bar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_bar_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matFoam = makeMat('mat_bar_foam', 'cloth_accent', {
        color: pal.foam, roughness: 0.88, metalness: 0.0
    });
    const matBottleGreen = makeMat('mat_bar_bottle_green', 'secondary_trim', {
        color: pal.bottleA, roughness: 0.12, metalness: 0.14
    });
    const matBottleAmber = makeMat('mat_bar_bottle_amber', 'secondary_trim', {
        color: pal.bottleB, roughness: 0.12, metalness: 0.14
    });
    const matGlass = makeMat('mat_bar_glass', 'glass_clear', {
        color: '#C8E8F8', roughness: 0.09, metalness: 0.10,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matMenuDecal = makeCanvasDecal('mat_bar_menu_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.board;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = 'rgba(255,246,229,0.35)';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        ctx.fillStyle = '#F7DF9C';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('TAVERN MENU', w * 0.5, 80, w - 76);

        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(68, 96, w - 136, 4);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 30px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText('HONEY MEAD', 58, 146, w * 0.56);
        ctx.fillText('OAK STOUT', 58, 190, w * 0.56);
        ctx.fillText('HEARTH STEW', 58, 234, w * 0.56);

        ctx.fillStyle = '#F7DF9C';
        ctx.textAlign = 'right';
        ctx.fillText('2 CP', w - 58, 146, w * 0.25);
        ctx.fillText('3 CP', w - 58, 190, w * 0.25);
        ctx.fillText('5 CP', w - 58, 234, w * 0.25);
    }, { width: 512, height: 288, roughness: 0.86, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bar_wood_main) matByName.mat_bar_wood_main.color.set(p.woodMain);
        if (matByName.mat_bar_wood_dark) matByName.mat_bar_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bar_wood_top) matByName.mat_bar_wood_top.color.set(p.woodTop);
        if (matByName.mat_bar_iron) matByName.mat_bar_iron.color.set(p.iron);
        if (matByName.mat_bar_brass) matByName.mat_bar_brass.color.set(p.brass);
        if (matByName.mat_bar_leather) matByName.mat_bar_leather.color.set(p.leather);
        if (matByName.mat_bar_foam) matByName.mat_bar_foam.color.set(p.foam);
        if (matByName.mat_bar_bottle_green) matByName.mat_bar_bottle_green.color.set(p.bottleA);
        if (matByName.mat_bar_bottle_amber) matByName.mat_bar_bottle_amber.color.set(p.bottleB);
        if (matByName.mat_bar_glow) {
            matByName.mat_bar_glow.color.set(g);
            setDayEmissive(matByName.mat_bar_glow, g, 0.30);
            setNightEmissive(matByName.mat_bar_glow, g, 1.65);
        }
    });

    // ---- 1. Plinth Base & Hollow Rear-Accessible Carcass ----
    const plinth = markNamedPart(makeMesh(
        'bar_plinth_base',
        makeRoundedBox(L.bodyW + 0.04 * S, L.plinthH, L.bodyD + 0.04 * S, 0.014 * S, 2, L.smooth),
        matWoodDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, bodyCenterZ);
    animGroup.add(plinth);

    const kickPlate = makeMesh(
        'bar_front_kickplate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.04 * S, L.plinthH * 0.62, 0.014 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    kickPlate.position.set(0, L.plinthH * 0.44, bodyFrontZ + 0.022 * S);
    animGroup.add(kickPlate);

    const frontWallT = 0.056 * S;
    const frontWall = markNamedPart(makeMesh(
        'bar_front_core',
        makeRoundedBox(L.bodyW, bodyH + 0.016 * S, frontWallT, 0.010 * S, 2, L.smooth),
        matWoodMain
    ));
    frontWall.position.set(0, bodyCenterY, bodyFrontZ - frontWallT * 0.5);
    animGroup.add(frontWall);

    const sideInnerD = L.bodyD - frontWallT + 0.012 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(
            `bar_side_wall_${tag}`,
            makeRoundedBox(L.wallT, bodyH + 0.016 * S, sideInnerD, 0.010 * S, 2, L.smooth),
            matWoodMain
        ));
        sideWall.position.set(sgn * (L.bodyW * 0.5 - L.wallT * 0.5), bodyCenterY, bodyRearZ + sideInnerD * 0.5);
        animGroup.add(sideWall);

        const sidePanelD = 0.026 * S;
        const sideRecess = makeMesh(
            `bar_side_wainscot_${tag}`,
            makeRecessedPanel(sidePanelD, bodyH - 0.14 * S, L.bodyD - 0.14 * S, 0.045 * S, 0.015 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sideRecess.position.set(sgn * (L.bodyW * 0.5 + sidePanelD * 0.5 - 0.004 * S), bodyCenterY, bodyCenterZ);
        animGroup.add(sideRecess);

        const handleBar = makeMesh(
            `bar_side_handle_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.14 * S, 0.006 * S, 1, 2.5)),
            matIron
        );
        handleBar.position.set(sgn * (L.bodyW * 0.5 + 0.026 * S), bodyTopY - 0.14 * S, bodyCenterZ);
        animGroup.add(handleBar);
    }

    const innerSpanW = L.bodyW - L.wallT * 2 + 0.016 * S;
    const innerDepth = L.bodyD - frontWallT - 0.028 * S;
    const innerCenterZ = bodyRearZ + innerDepth * 0.5 + 0.016 * S;

    const innerFloor = makeMesh(
        'bar_inner_floor',
        makeRoundedBox(innerSpanW, 0.032 * S, innerDepth, 0.006 * S, 1, 2.5),
        matWoodDark
    );
    innerFloor.position.set(0, L.plinthH + 0.016 * S, innerCenterZ);

    const midShelfY = L.plinthH + bodyH * 0.48;
    const innerShelf = markNamedPart(makeMesh(
        'bar_inner_shelf',
        makeRoundedBox(innerSpanW, 0.028 * S, innerDepth - 0.02 * S, 0.006 * S, 1, 2.5),
        matWoodMain
    ));
    innerShelf.position.set(0, midShelfY, innerCenterZ + 0.01 * S);

    const drawerShelfY = bodyTopY - L.drawerH - 0.045 * S;
    const centerTillShelf = makeMesh(
        'bar_till_shelf',
        makeRoundedBox(L.centerBayW + 0.02 * S, 0.024 * S, innerDepth, 0.005 * S, 1, 2.5),
        matWoodDark
    );
    centerTillShelf.position.set(0, drawerShelfY, innerCenterZ);
    animGroup.add(innerFloor, innerShelf, centerTillShelf);

    const divX = L.centerBayW * 0.5 + 0.018 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const div = makeMesh(
            `bar_inner_divider_${tag}`,
            makeRoundedBox(0.036 * S, bodyH - 0.01 * S, innerDepth, 0.006 * S, 1, 2.5),
            matWoodDark
        );
        div.position.set(sgn * divX, bodyCenterY, innerCenterZ);
        animGroup.add(div);
    }

    // ---- 2. Thick Bar Countertop & Overhanging Arm Rail ----
    const topMesh = markNamedPart(makeMesh(
        'bar_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.topThick, L.counterD, 0.020 * S, 2, L.smooth)),
        matWoodTop
    ));
    topMesh.position.set(0, L.counterH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const armRail = makeMesh(
        'bar_front_arm_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW - 0.04 * S, 0.034 * S, 0.042 * S, 0.014 * S, 2, 2.3)),
        matWoodDark
    );
    armRail.position.set(0, L.counterH - 0.016 * S, L.counterD * 0.5 + 0.010 * S);
    animGroup.add(armRail);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cornerCap = makeMesh(
                `bar_top_bracket_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.topThick + 0.010 * S, 0.072 * S, 0.008 * S, 1, 2.5)),
                matBrass
            );
            cornerCap.position.set(
                sx * (L.counterW * 0.5 - 0.026 * S),
                L.counterH - L.topThick * 0.5,
                sz * (L.counterD * 0.5 - 0.026 * S)
            );
            animGroup.add(cornerCap);
        }
    }

    // ---- 3. Front Wainscoting, Timber Pilasters & Chalkboard Menu Plaque ----
    const baySpan = (L.bodyW - 0.10 * S) / L.panelCount;
    const panelW = baySpan - 0.088 * S;
    const panelH = bodyH - 0.14 * S;
    const panelD = 0.034 * S;
    const panelZ = bodyFrontZ + panelD * 0.5 - 0.004 * S;
    let centerFrontPanel = null;

    for (let i = 0; i < L.panelCount; i++) {
        const px = -L.bodyW * 0.5 + 0.05 * S + baySpan * (i + 0.5);
        const panel = markNamedPart(makeMesh(
            `bar_front_panel_${i + 1}`,
            makeRecessedPanel(panelW, panelH, panelD, 0.042 * S, 0.018 * S, 0.006 * S, { face: '+z' }),
            matWoodDark
        ));
        panel.position.set(px, bodyCenterY, panelZ);
        animGroup.add(panel);
        if (i === Math.floor(L.panelCount / 2)) centerFrontPanel = panel;
    }

    const pilasterW = 0.068 * S;
    const pilasterD = 0.052 * S;
    const rivetGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.014 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i <= L.panelCount; i++) {
        const px = -L.bodyW * 0.5 + 0.05 * S + baySpan * i;
        const pilaster = makeMesh(
            `bar_front_pilaster_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, bodyH + 0.012 * S, pilasterD, 0.010 * S, 2, L.smooth)),
            matWoodMain
        );
        pilaster.position.set(px, bodyCenterY, bodyFrontZ + pilasterD * 0.5 - 0.008 * S);
        animGroup.add(pilaster);

        for (const bandY of [L.plinthH + 0.11 * S, bodyTopY - 0.11 * S]) {
            const band = makeMesh(
                `bar_pilaster_strap_${i + 1}_${bandY > bodyCenterY ? 'top' : 'bot'}`,
                makeRoundedBox(pilasterW + 0.014 * S, 0.046 * S, pilasterD + 0.012 * S, 0.005 * S, 1, 2.5),
                matIron
            );
            band.position.set(px, bandY, bodyFrontZ + pilasterD * 0.5 - 0.006 * S);
            const rivet = makeMesh(`bar_pilaster_rivet_${i + 1}_${bandY > bodyCenterY ? 'top' : 'bot'}`, rivetGeo, matBrass);
            rivet.position.set(px, bandY, bodyFrontZ + pilasterD + 0.002 * S);
            animGroup.add(band, rivet);
        }

        const corbel = makeMesh(
            `bar_corbel_${i + 1}`,
            makeRoundedBox(pilasterW * 0.82, 0.085 * S, L.frontOverhang * 0.85, 0.010 * S, 2, 2.3),
            matWoodDark
        );
        corbel.position.set(px, bodyTopY - 0.036 * S, bodyFrontZ + L.frontOverhang * 0.40);
        animGroup.add(corbel);
    }
    rivetGeo.dispose();

    if (centerFrontPanel) {
        const plaqueW = Math.min(panelW * 0.86, 0.50 * S);
        const plaqueH = Math.min(panelH * 0.56, 0.29 * S);
        const plaqueFrame = markNamedPart(makeMesh(
            'bar_menu_plaque_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, 2.5)),
            matWoodDark
        ));
        mountOnBounds(plaqueFrame, centerFrontPanel, '+z', 0.002 * S, [0, 0.05 * S, 0], animGroup);
        mountSurfaceDecal('bar_menu_plaque_decal', plaqueFrame, matMenuDecal, [plaqueW * 0.88, plaqueH * 0.84], {
            face: '+z', surfaceOffset: 0.0045 * S
        });
    }

    // ---- 4. Patron-Side Brass Footrail & Floor Brackets ----
    const railSpan = L.bodyW - 0.14 * S;
    const footrail = markNamedPart(makeStrutBetween(
        'bar_brass_footrail',
        [-railSpan * 0.5, L.footrailY, L.footrailZ],
        [railSpan * 0.5, L.footrailY, L.footrailZ],
        L.rFootrail, matBrass, { parent: animGroup, embed: 0.010 * S, radialSeg: 10 }
    ));
    void footrail;

    const capGeo = makeLatheProfile([[0, 0], [L.rFootrail * 1.35, 0], [L.rFootrail * 1.35, 0.022 * S], [L.rFootrail * 0.9, 0.032 * S], [0, 0.032 * S]], 10);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`bar_footrail_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sgn * (railSpan * 0.5 + 0.006 * S), L.footrailY, L.footrailZ);
        animGroup.add(cap);
    }
    capGeo.dispose();

    const footBracketCount = L.panelCount >= 4 ? 4 : 3;
    const flangeGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.030 * S, 0.018 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 10);
    for (let i = 0; i < footBracketCount; i++) {
        const t = footBracketCount === 1 ? 0.5 : i / (footBracketCount - 1);
        const bx = (-railSpan * 0.44) + t * (railSpan * 0.88);
        makeStrutBetween(`bar_foot_post_${i + 1}`, [bx, 0.008 * S, L.footrailZ], [bx, L.footrailY, L.footrailZ], 0.013 * S, matBrass, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 });
        makeStrutBetween(`bar_foot_arm_${i + 1}`, [bx, L.footrailY, bodyFrontZ - 0.01 * S], [bx, L.footrailY, L.footrailZ], 0.013 * S, matBrass, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });
        const flange = makeMesh(`bar_foot_flange_${i + 1}`, flangeGeo, matIron);
        flange.position.set(bx, 0, L.footrailZ);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // ---- 5. Rear Outward-Swinging Service Doors (`-Z` Face) & Sliding Till Drawer ----
    const sideBayOuterX = L.bodyW * 0.5 - L.wallT;
    const sideBayInnerX = divX + 0.018 * S;
    const doorW = sideBayOuterX - sideBayInnerX - 0.010 * S;
    const doorH = bodyH - 0.044 * S;
    const doorD = 0.028 * S;
    const maxDoorRad = 100 * Math.PI / 180;

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const hingeX = sgn * (sideBayInnerX + 0.004 * S);
        const limitsY = sgn > 0 ? [0, 110] : [-110, 0];
        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, bodyCenterY, bodyRearZ + 0.008 * S], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const openAngleY = sgn > 0 ? openAmount * maxDoorRad : -openAmount * maxDoorRad;
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, openAngleY, 0] });

        const leaf = markNamedPart(makeMesh(
            `bar_rear_door_${tag}`,
            makeRecessedPanel(doorW, doorH, doorD, 0.036 * S, 0.014 * S, 0.005 * S, { face: '-z' }),
            matWoodMain
        ));
        leaf.position.set(sgn * (doorW * 0.5), 0, -doorD * 0.5);

        const knob = makeMesh(
            `bar_door_handle_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
            matBrass
        );
        knob.position.set(sgn * (doorW - 0.055 * S), 0.04 * S, -doorD - 0.012 * S);

        for (const hy of [-doorH * 0.30, doorH * 0.30]) {
            const strap = makeMesh(
                `bar_door_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`,
                makeRoundedBox(0.11 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.5),
                matIron
            );
            strap.position.set(sgn * 0.052 * S, hy, -doorD - 0.004 * S);
            doorOff.add(strap);
        }
        doorOff.add(leaf, knob);
    }

    const drawerW = L.centerBayW - 0.012 * S;
    const drawerCenterY = bodyTopY - L.drawerH * 0.5 - 0.018 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_till_pivot', animGroup, [0, drawerCenterY, bodyRearZ + 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_till_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'bar_till_drawer_box',
        makeRecessedPanel(drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);

    const drawerFace = makeMesh(
        'bar_till_drawer_face',
        bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.006 * S, 2, 2.5)),
        matWoodMain
    );
    drawerFace.position.set(0, 0, -0.008 * S);

    const drawerPull = makeMesh(
        'bar_till_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, -0.028 * S);
    drawerOff.add(drawerBox, drawerFace, drawerPull);

    const coinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.022 * S, 8);
    for (let c = 0; c < 3; c++) {
        const coinStack = makeMesh(`bar_till_coins_${c + 1}`, coinGeo, matBrass);
        coinStack.position.set((-0.08 + c * 0.055) * S, -L.drawerH * 0.24, 0.14 * S + (c % 2) * 0.03 * S);
        drawerOff.add(coinStack);
    }
    coinGeo.dispose();

    // ---- 6. Interior Rear Cubby & Shelf Bottles (Back 3/4 Storytelling) ----
    const bottleGeo = makeLatheProfile([
        [0, 0], [L.rBottle, 0], [L.rBottle, 0.13 * S], [L.rBottle * 0.88, 0.17 * S],
        [L.rBottle * 0.34, 0.20 * S], [L.rBottle * 0.32, 0.26 * S], [L.rBottle * 0.42, 0.275 * S], [0, 0.275 * S]
    ], 10);
    const corkGeo = makeLatheProfile([[0, 0], [L.rBottle * 0.28, 0], [L.rBottle * 0.30, 0.025 * S], [0, 0.025 * S]], 8);

    const bottleSpots = [
        [-0.12 * S, midShelfY + 0.014 * S, innerCenterZ - 0.04 * S, matBottleGreen],
        [0.01 * S, midShelfY + 0.014 * S, innerCenterZ + 0.03 * S, matBottleAmber],
        [0.13 * S, midShelfY + 0.014 * S, innerCenterZ - 0.03 * S, matBottleGreen],
        [-0.10 * S, L.plinthH + 0.032 * S, innerCenterZ, matBottleAmber],
        [0.09 * S, L.plinthH + 0.032 * S, innerCenterZ - 0.02 * S, matBottleGreen],
        [sideBayInnerX + doorW * 0.45, midShelfY + 0.014 * S, innerCenterZ, matBottleAmber],
        [-(sideBayInnerX + doorW * 0.45), midShelfY + 0.014 * S, innerCenterZ, matBottleGreen]
    ];
    for (let i = 0; i < bottleSpots.length; i++) {
        const [bx, by, bz, bMat] = bottleSpots[i];
        const bottle = makeMesh(`bar_bottle_${i + 1}`, bottleGeo, bMat);
        bottle.position.set(bx, by, bz);
        bottle.rotation.y = rand() * Math.PI * 2;
        const cork = makeMesh(`bar_bottle_cork_${i + 1}`, corkGeo, matLeather);
        cork.position.set(bx, by + 0.270 * S, bz);
        animGroup.add(bottle, cork);
    }
    bottleGeo.dispose();
    corkGeo.dispose();

    // ---- 7. Countertop Hero Props: Oak Ale Keg, Brass Tap Tower & Lantern (`hasKegTaps`) ----
    if (hasKegTaps) {
        const kegX = L.counterW * 0.30;
        const kegZ = -0.04 * S;
        const cradleH = 0.075 * S;
        const kegCenterY = L.counterH + cradleH + L.rKeg * 0.78;

        for (const dz of [-0.095 * S, 0.095 * S]) {
            const chock = makeMesh(
                `bar_keg_cradle_${dz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(L.rKeg * 1.75, cradleH, 0.034 * S, 0.008 * S, 2, 2.4),
                matWoodDark
            );
            chock.position.set(kegX, L.counterH + cradleH * 0.5 - 0.004 * S, kegZ + dz);
            animGroup.add(chock);
        }

        const kegGeo = makeLatheProfile([
            [0, -L.kegLen * 0.5],
            [L.rKeg * 0.80, -L.kegLen * 0.5],
            [L.rKeg * 0.96, -L.kegLen * 0.25],
            [L.rKeg, 0],
            [L.rKeg * 0.96, L.kegLen * 0.25],
            [L.rKeg * 0.80, L.kegLen * 0.5],
            [0, L.kegLen * 0.5]
        ], 14);
        kegGeo.rotateX(Math.PI * 0.5);
        const kegMesh = markNamedPart(makeMesh('bar_counter_keg', kegGeo, matWoodMain));
        kegMesh.position.set(kegX, kegCenterY, kegZ);
        animGroup.add(kegMesh);
        kegGeo.dispose();

        const hoopOffsets = [-0.135 * S, -0.055 * S, 0.055 * S, 0.135 * S];
        const hoopRadii = [L.rKeg * 0.89, L.rKeg * 0.995, L.rKeg * 0.995, L.rKeg * 0.89];
        for (let h = 0; h < hoopOffsets.length; h++) {
            const rHoop = hoopRadii[h] + 0.006 * S;
            const hoopGeo = new THREE.CylinderGeometry(rHoop, rHoop, 0.022 * S, 14);
            hoopGeo.rotateX(Math.PI * 0.5);
            const hoop = makeMesh(`bar_keg_hoop_${h + 1}`, hoopGeo, matIron);
            hoop.position.set(kegX, kegCenterY, kegZ + hoopOffsets[h]);
            animGroup.add(hoop);
            hoopGeo.dispose();
        }

        const spigotZ = kegZ + L.kegLen * 0.5;
        makeStrutBetween('bar_keg_spigot', [kegX, kegCenterY - 0.03 * S, spigotZ - 0.015 * S], [kegX, kegCenterY - 0.03 * S, spigotZ + 0.075 * S], 0.012 * S, matBrass, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
        makeStrutBetween('bar_keg_spigot_nozzle', [kegX, kegCenterY - 0.03 * S, spigotZ + 0.068 * S], [kegX, kegCenterY - 0.072 * S, spigotZ + 0.068 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.006 * S, radialSeg: 8 });
        makeStrutBetween('bar_keg_spigot_key', [kegX, kegCenterY - 0.025 * S, spigotZ + 0.055 * S], [kegX, kegCenterY + 0.025 * S, spigotZ + 0.055 * S], 0.008 * S, matBrass, { parent: animGroup, embed: 0.006 * S, radialSeg: 8 });

        // Dual Brass Ale Tap Tower & Drip Tray
        const towerX = -L.counterW * 0.05;
        const towerZ = -0.08 * S;
        const towerGeo = makeLatheProfile([
            [0, 0], [L.rTower * 1.9, 0], [L.rTower * 1.75, 0.030 * S],
            [L.rTower * 1.15, 0.060 * S], [L.rTower, 0.25 * S],
            [L.rTower * 1.35, 0.29 * S], [L.rTower * 1.45, 0.34 * S],
            [L.rTower * 1.15, 0.37 * S], [0, 0.38 * S]
        ], 12);
        const towerMesh = markNamedPart(makeMesh('bar_tap_tower', towerGeo, matBrass));
        towerMesh.position.set(towerX, L.counterH - 0.004 * S, towerZ);
        animGroup.add(towerMesh);
        towerGeo.dispose();

        const tapCross = makeMesh(
            'bar_tap_crossbar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.048 * S, 0.052 * S, 0.012 * S, 2, 2.4)),
            matBrass
        );
        tapCross.position.set(towerX, L.counterH + 0.31 * S, towerZ);
        animGroup.add(tapCross);

        const handleGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.015 * S, 0.065 * S], [0.019 * S, 0.105 * S], [0.012 * S, 0.125 * S], [0, 0.125 * S]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fx = towerX + sgn * 0.068 * S;
            makeStrutBetween(`bar_faucet_${tag}`, [fx, L.counterH + 0.305 * S, towerZ + 0.01 * S], [fx, L.counterH + 0.295 * S, towerZ + 0.088 * S], 0.010 * S, matBrass, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
            makeStrutBetween(`bar_faucet_spout_${tag}`, [fx, L.counterH + 0.295 * S, towerZ + 0.082 * S], [fx, L.counterH + 0.258 * S, towerZ + 0.086 * S], 0.008 * S, matBrass, { parent: animGroup, embed: 0.006 * S, radialSeg: 8 });
            const handle = makeMesh(`bar_tap_handle_${tag}`, handleGeo, matWoodDark);
            handle.position.set(fx, L.counterH + 0.32 * S, towerZ + 0.048 * S);
            handle.rotation.x = 0.22;
            animGroup.add(handle);
        }
        handleGeo.dispose();

        const dripTray = markNamedPart(makeMesh(
            'bar_drip_tray',
            makeRecessedPanel(0.28 * S, 0.026 * S, 0.14 * S, 0.016 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }),
            matIron
        ));
        dripTray.position.set(towerX, L.counterH + 0.011 * S, towerZ + 0.10 * S);
        animGroup.add(dripTray);

        // Countertop Warm Tavern Lantern (Right End `-X`)
        const lx = -L.counterW * 0.36;
        const lz = -0.06 * S;
        const lanternBase = makeMesh(
            'bar_lantern_base',
            makeRoundedBox(L.rLantern * 2.1, 0.036 * S, L.rLantern * 2.1, 0.010 * S, 2, 2.4),
            matIron
        );
        lanternBase.position.set(lx, L.counterH + 0.016 * S, lz);

        const lanternGlassGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.82, 0], [L.rLantern * 0.90, 0.08 * S],
            [L.rLantern * 0.84, 0.17 * S], [0, 0.17 * S]
        ], 10);
        const lanternGlass = makeMesh('bar_lantern_glass', lanternGlassGeo, matGlass, false);
        lanternGlass.position.set(lx, L.counterH + 0.032 * S, lz);
        lanternGlassGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.018 * S], [0.028 * S, 0.052 * S],
            [0.016 * S, 0.090 * S], [0, 0.115 * S]
        ], 10);
        const lanternFlame = markNamedPart(makeMesh('bar_lantern_flame', flameGeo, matGlow, false));
        lanternFlame.position.set(lx, L.counterH + 0.048 * S, lz);
        flameGeo.dispose();

        const lanternCapGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.92, 0.045 * S],
            [L.rLantern * 0.42, 0.082 * S], [0.022 * S, 0.105 * S], [0, 0.105 * S]
        ], 10);
        const lanternCap = makeMesh('bar_lantern_cap', lanternCapGeo, matBrass);
        lanternCap.position.set(lx, L.counterH + 0.198 * S, lz);
        lanternCapGeo.dispose();

        animGroup.add(lanternBase, lanternGlass, lanternFlame, lanternCap);

        for (let c = 0; c < 4; c++) {
            const ang = (c * Math.PI * 0.5) + Math.PI * 0.25;
            const px = lx + Math.cos(ang) * L.rLantern * 0.95;
            const pz = lz + Math.sin(ang) * L.rLantern * 0.95;
            makeStrutBetween(`bar_lantern_post_${c + 1}`, [px, L.counterH + 0.025 * S, pz], [px, L.counterH + 0.21 * S, pz], 0.006 * S, matIron, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });
        }
    }

    // ---- 8. Always-On Countertop Storytelling Props (Tankards, Service Bell & Ledger) ----
    const tankardGeo = makeLatheProfile([
        [0, 0], [L.rTankard * 1.05, 0], [L.rTankard * 1.10, 0.045 * S],
        [L.rTankard * 0.96, 0.118 * S], [L.rTankard * 0.88, 0.125 * S], [0, 0.125 * S]
    ], 12);
    const handleCurve = [
        [L.rTankard * 0.92, 0.098 * S, 0],
        [L.rTankard * 1.52, 0.092 * S, 0],
        [L.rTankard * 1.56, 0.056 * S, 0],
        [L.rTankard * 1.00, 0.026 * S, 0]
    ];
    const tankardHandleGeo = makeTaperedTube(handleCurve, 0.009 * S, 8, 6);

    const tankardSpecs = [
        { x: L.counterW * 0.09, z: 0.14 * S, rotY: 0.45, hasFoam: true },
        { x: -L.counterW * 0.22, z: 0.16 * S, rotY: -0.68, hasFoam: false }
    ];
    for (let i = 0; i < tankardSpecs.length; i++) {
        const ts = tankardSpecs[i];
        const mug = markNamedPart(makeMesh(`bar_tankard_${i + 1}`, tankardGeo, matWoodDark));
        mug.position.set(ts.x, L.counterH - 0.003 * S, ts.z);
        mug.rotation.y = ts.rotY;
        const mugHandle = makeMesh(`bar_tankard_handle_${i + 1}`, tankardHandleGeo, matIron);
        mug.add(mugHandle);

        const mugBand = makeMesh(
            `bar_tankard_band_${i + 1}`,
            new THREE.CylinderGeometry(L.rTankard * 1.09, L.rTankard * 1.11, 0.018 * S, 12),
            matBrass
        );
        mugBand.position.set(0, 0.042 * S, 0);
        mug.add(mugBand);

        if (ts.hasFoam) {
            const foam = makeMesh(
                `bar_tankard_foam_${i + 1}`,
                makeSmoothBlob(L.rTankard * 0.86, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleY: 0.58, seed: 11 + i }),
                matFoam
            );
            foam.position.set(0, 0.128 * S, 0);
            mug.add(foam);
        }
        animGroup.add(mug);
    }
    tankardGeo.dispose();
    tankardHandleGeo.dispose();

    const bellX = -L.counterW * 0.14;
    const bellZ = 0.02 * S;
    const bellGeo = makeLatheProfile([
        [0, 0], [L.rBell * 1.15, 0], [L.rBell * 1.10, 0.012 * S],
        [L.rBell * 0.96, 0.020 * S], [L.rBell * 0.82, 0.046 * S],
        [L.rBell * 0.42, 0.062 * S], [0.009 * S, 0.065 * S],
        [0.014 * S, 0.076 * S], [0, 0.078 * S]
    ], 12);
    const serviceBell = markNamedPart(makeMesh('bar_service_bell', bellGeo, matBrass));
    serviceBell.position.set(bellX, L.counterH - 0.003 * S, bellZ);
    animGroup.add(serviceBell);
    bellGeo.dispose();

    const ledgerX = L.counterW * 0.15;
    const ledgerZ = -0.14 * S;
    const ledger = makeMesh(
        'bar_tab_ledger',
        makeRoundedBox(0.22 * S, 0.026 * S, 0.16 * S, 0.006 * S, 2, 2.5),
        matLeather
    );
    ledger.position.set(ledgerX, L.counterH + 0.011 * S, ledgerZ);
    ledger.rotation.y = -0.18;
    const ledgerPages = makeMesh(
        'bar_tab_ledger_pages',
        makeRoundedBox(0.205 * S, 0.016 * S, 0.145 * S, 0.003 * S, 1, 2.5),
        matFoam
    );
    ledgerPages.position.set(0.006 * S, 0, 0);
    ledger.add(ledgerPages);
    animGroup.add(ledger);

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.counterW * 0.26, L.counterH, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.counterW * 0.24, L.counterH, 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_tavern_bar_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}