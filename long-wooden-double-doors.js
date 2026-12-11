// Asset: long_wooden_double_doors | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Tall Sculpted Wooden Double Doors with Articulated Twin Leaves & Transom

export const meta = {
    id: 'long_wooden_double_doors',
    name: 'Long Wooden Double Doors',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_double_door', 'tiling_wall'],
    sceneTags: ['door', 'double_doors', 'wood', 'wooden', 'modular', 'architecture', 'grand_hall', 'interior'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'walnut_manor', 'aged_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        doorHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.4, step: 0.2 },
        panelTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasTransomAndLanterns: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Grand Oak Double Doors',
            values: { colorway: 'warm_oak', accentColor: '', doorHeight: 2.8, panelTiers: 3, hasTransomAndLanterns: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Oak Doors',
            values: { colorway: 'warm_oak', accentColor: '', doorHeight: 2.4, panelTiers: 2, hasTransomAndLanterns: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Manor Portal',
            values: { colorway: 'walnut_manor', accentColor: '', doorHeight: 3.4, panelTiers: 4, hasTransomAndLanterns: true, openAmount: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Night Entry',
            values: { colorway: 'walnut_manor', accentColor: '#FF9E2C', doorHeight: 2.8, panelTiers: 4, hasTransomAndLanterns: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Weathered Cedar Passage',
            values: { colorway: 'aged_cedar', accentColor: '#56D4E8', doorHeight: 3.0, panelTiers: 3, hasTransomAndLanterns: false, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['modular_timber_window_wall', 'modular_stone_arch_corridor', 'grand_hall_brass_chandelier', 'carved_oak_entry_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeTaperedTube, makeBeveledExtrude, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'walnut_manor', 'aged_cedar'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const doorHeight = clamp(options.doorHeight, 2.4, 3.4, 2.8);
    const panelTiers = clampInt(options.panelTiers, 2, 4, 3);
    const hasTransomAndLanterns = options.hasTransomAndLanterns !== undefined ? Boolean(options.hasTransomAndLanterns) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, doorHeight, panelTiers, hasTransomAndLanterns, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: {
            wall: '#D4CBB8',
            trim: '#9A9080',
            woodPrimary: '#9C6B3F',
            woodPanel: '#7D512B',
            brass: '#D4A24C',
            iron: '#3A414A',
            glass: '#9AD4EA',
            glow: '#FF9E2C'
        },
        walnut_manor: {
            wall: '#C2BCB2',
            trim: '#767068',
            woodPrimary: '#6E4726',
            woodPanel: '#52321A',
            brass: '#DFB054',
            iron: '#2E343C',
            glass: '#8FC8E6',
            glow: '#FFAE42'
        },
        aged_cedar: {
            wall: '#B8B2A4',
            trim: '#6D7278',
            woodPrimary: '#8C6248',
            woodPanel: '#694734',
            brass: '#C29552',
            iron: '#343B42',
            glass: '#92C7D6',
            glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const lintelH = 0.14;
    const transomH = 0.36;
    const corniceH = 0.18;
    const totalWallH = doorHeight + lintelH + transomH + corniceH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: totalWallH,
        wallD: 0.32,
        dadoH: 0.44,
        corniceH,
        lintelH,
        transomH,
        doorW: 1.44,
        doorH: doorHeight,
        sidePierW: 0.28,
        sillH: 0.036,
        leafW: 0.69,
        leafH: doorHeight - 0.052,
        leafD: 0.072,
        leafGapCenter: 0.012,
        hingeInsetX: 0.024,
        hingeZ: 0.105,
        rKnuckle: 0.016,
        rHandle: 0.014,
        rRivet: 0.011,
        panelTiers,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWall = makeMat('mat_door_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_door_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matWoodPrimary = makeMat('mat_wood_primary', 'wood_natural', {
        color: pal.woodPrimary, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matWoodPanel = makeMat('mat_wood_panel', 'wood_natural', {
        color: pal.woodPanel, roughness: 0.66, metalness: 0.04, microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_metal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_metal_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85
    });
    const matGlass = makeMat('mat_glass_transom', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_lintel_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#F2CF7E';
        ctx.lineWidth = 2;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#E8BD65';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 24);
        ctx.lineTo(w * 0.5 + 18, h * 0.5);
        ctx.lineTo(w * 0.5, h - 24);
        ctx.lineTo(w * 0.5 - 18, h * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F5DFAA';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ANNO  MDCC', w * 0.5, h * 0.5 + 1, w - 64);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_door_wall) matByName.mat_door_wall.color.set(p.wall);
        if (matByName.mat_door_trim) matByName.mat_door_trim.color.set(p.trim);
        if (matByName.mat_wood_primary) matByName.mat_wood_primary.color.set(p.woodPrimary);
        if (matByName.mat_wood_panel) matByName.mat_wood_panel.color.set(p.woodPanel);
        if (matByName.mat_metal_brass) matByName.mat_metal_brass.color.set(p.brass);
        if (matByName.mat_metal_iron) matByName.mat_metal_iron.color.set(p.iron);
        if (matByName.mat_glass_transom) matByName.mat_glass_transom.color.set(p.glass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.60);
        }
    });

    // ---- 1. Modular 2.000m Structural Wall Surround (Flat X Mating Faces) ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.010, L.dadoH, L.wallD + 0.044, 0.012, 1, L.smoothness);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.02, L.wallD + 0.056, 0.012, 1, L.smoothness));
    const jambBaseGeo = makeRoundedBox(0.128, 0.18, L.wallD + 0.072, 0.010, 1, L.smoothness);

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (L.doorW * 0.5 + (L.sidePierW - 0.010) * 0.5 + 0.002), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const jamb = markNamedPart(makeMesh(`door_jamb_${tag}`, jambGeo, matWoodPanel));
        jamb.position.set(sgn * (L.doorW * 0.5 + 0.055), (L.doorH + 0.02) * 0.5, 0);
        animGroup.add(jamb);

        const jambBase = makeMesh(`door_jamb_plinth_${tag}`, jambBaseGeo, matTrim);
        jambBase.position.set(sgn * (L.doorW * 0.5 + 0.058), 0.09, 0);
        animGroup.add(jambBase);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();
    jambBaseGeo.dispose();

    // Threshold sill seated flat on y = 0
    const sillMesh = markNamedPart(makeMesh('door_threshold_sill', makeRoundedBox(L.doorW + 0.04, L.sillH, L.wallD + 0.048, 0.008, 1, L.smoothness), matTrim));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    // Heavy wooden lintel beam over doorway
    const lintelY = L.doorH + L.lintelH * 0.5;
    const lintelMesh = markNamedPart(makeMesh('door_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.24, L.lintelH, L.wallD + 0.068, 0.012, 1, L.smoothness)), matWoodPanel));
    lintelMesh.position.set(0, lintelY, 0);
    animGroup.add(lintelMesh);

    // Embossed brass-and-wood header plaque decal on front of lintel
    mountSurfaceDecal('lintel_crest_decal', lintelMesh, matCrestDecal, [0.34, 0.11], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Stepped top cornice strictly locked to 2.000m width
    const corniceY = L.wallH - L.corniceH * 0.5;
    const corniceMesh = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matTrim));
    corniceMesh.position.set(0, corniceY, 0);
    animGroup.add(corniceMesh);

    const copingCap = makeMesh('wall_cornice_coping', makeRoundedBox(L.wallW - 0.024, 0.042, L.wallD + 0.036, 0.010, 1, L.smoothness), matWall);
    copingCap.position.set(0, L.wallH - 0.021, 0);
    animGroup.add(copingCap);

    // ---- 2. Upper Transom / Header Zone ----
    const transomBaseY = L.doorH + L.lintelH;
    const transomMidY = transomBaseY + L.transomH * 0.5;
    if (hasTransomAndLanterns) {
        const transTopRail = makeMesh('transom_top_rail', makeRoundedBox(L.doorW + 0.04, 0.044, L.wallD * 0.72, 0.008, 1, L.smoothness), matWoodPrimary);
        transTopRail.position.set(0, transomBaseY + L.transomH - 0.022, 0);
        animGroup.add(transTopRail);

        const transBotRail = makeMesh('transom_bot_rail', makeRoundedBox(L.doorW + 0.04, 0.044, L.wallD * 0.72, 0.008, 1, L.smoothness), matWoodPrimary);
        transBotRail.position.set(0, transomBaseY + 0.022, 0);
        animGroup.add(transBotRail);

        const mullionGeo = makeRoundedBox(0.036, L.transomH - 0.06, L.wallD * 0.56, 0.006, 1, L.smoothness);
        for (const [mi, mx] of [-0.46, 0, 0.46].entries()) {
            const mullion = makeMesh(`transom_mullion_${mi + 1}`, mullionGeo, matWoodPrimary);
            mullion.position.set(mx, transomMidY, 0);
            animGroup.add(mullion);
        }
        mullionGeo.dispose();

        const transGlass = markNamedPart(makeMesh('transom_glass_pane', makeRoundedBox(L.doorW - 0.04, L.transomH - 0.07, 0.018, 0.003, 1, 2.2), matGlass, false));
        transGlass.position.set(0, transomMidY, 0);
        animGroup.add(transGlass);
    } else {
        const solidHeader = markNamedPart(makeMesh('wall_header_solid', makeRoundedBox(L.doorW, L.transomH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matWall));
        solidHeader.position.set(0, transomMidY, 0);
        animGroup.add(solidHeader);

        const friezeGeo = makeRoundedBox(L.doorW - 0.08, 0.064, 0.026, 0.008, 1, L.smoothness);
        for (const fz of [1, -1]) {
            const frieze = makeMesh(`header_frieze_${fz > 0 ? 'front' : 'back'}`, friezeGeo, matWoodPanel);
            frieze.position.set(0, transomMidY, fz * (L.wallD * 0.5 + 0.013));
            animGroup.add(frieze);
        }
        friezeGeo.dispose();
    }

    // ---- 3. Twin Articulated Long Wooden Door Leaves (door_l_pivot & door_r_pivot) ----
    const leafBaseY = L.sillH + 0.008;
    const leafCenterY = leafBaseY + L.leafH * 0.5;
    const stileW = 0.105;
    const railBotH = 0.24;
    const railTopH = 0.14;
    const railMidH = 0.082;
    const panelInnerW = L.leafW - stileW * 2 - 0.024;
    const panelAreaH = L.leafH - railBotH - railTopH - railMidH * (L.panelTiers - 1);
    const singlePanelH = Math.max(0.18, panelAreaH / L.panelTiers);

    const slabGeo = makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.010, 2, L.smoothness);
    const stileGeo = makeRoundedBox(stileW, L.leafH - 0.02, 0.014, 0.004, 1, L.smoothness);
    const botRailGeo = makeRoundedBox(L.leafW - stileW * 2 + 0.01, railBotH, 0.014, 0.004, 1, L.smoothness);
    const topRailGeo = makeRoundedBox(L.leafW - stileW * 2 + 0.01, railTopH, 0.014, 0.004, 1, L.smoothness);
    const midRailGeo = makeRoundedBox(L.leafW - stileW * 2 + 0.01, railMidH, 0.014, 0.004, 1, L.smoothness);
    const panelFrameGeo = makeRoundedBox(panelInnerW + 0.026, singlePanelH - 0.022, 0.012, 0.004, 1, L.smoothness);
    const panelCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(panelInnerW - 0.012, singlePanelH - 0.062, 0.018, 0.006, 1, 2.5));
    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.024, 0.19, L.leafD + 0.022, 0.006, 1, 2.6));
    const strapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.028], [0.34, -0.022], [0.40, 0], [0.34, 0.022], [0, 0.028]
    ], 0.014, 0.004, { axis: 'z', cornerRadius: 0.006 }));
    const knuckleGeo = new THREE.CylinderGeometry(L.rKnuckle, L.rKnuckle, 0.11, lodSeg(8, 6));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, lodSeg(8, 6), lodSeg(6, 4));
    const escutcheonGeo = makeRoundedBox(0.056, 0.34, 0.014, 0.006, 1, 2.5);
    const handleCurveGeo = makeTaperedTube(
        [[0, -0.11, 0], [0, -0.08, 0.046], [0, 0.08, 0.046], [0, 0.11, 0]],
        L.rHandle,
        lodSeg(14, 8),
        lodSeg(8, 6),
        { profile: 'round' }
    );

    const doorOffsets = [];
    for (const side of ['l', 'r']) {
        const isLeft = side === 'l';
        const dirX = isLeft ? 1 : -1;
        const pivotX = isLeft ? (-L.doorW * 0.5 + L.hingeInsetX) : (L.doorW * 0.5 - L.hingeInsetX);
        const pivotName = `door_${side}_pivot`;
        const openRotY = isLeft ? (-openAmount * 1.48) : (openAmount * 1.48);

        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [pivotX, 0, L.hingeZ], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: isLeft ? { y: [-110, 0] } : { y: [0, 110] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, openRotY, 0] });
        doorOffsets.push({ side, host: doorOff });

        const midX = dirX * (L.leafW * 0.5);
        const leafSlab = markNamedPart(makeMesh(`door_leaf_${side}`, slabGeo, matWoodPrimary));
        leafSlab.position.set(midX, leafCenterY, 0);
        doorOff.add(leafSlab);

        // Kickplate wrapping lower door edge (front & back)
        const kick = makeMesh(`door_kickplate_${side}`, kickGeo, matBrass);
        kick.position.set(midX, leafBaseY + 0.105, 0);
        doorOff.add(kick);

        // Sculpted stiles, rails, and tiered raised wood panels on BOTH front (+Z) and back (-Z) faces
        for (const faceZ of [1, -1]) {
            const fTag = faceZ > 0 ? 'f' : 'b';
            const trimZ = faceZ * (L.leafD * 0.5 + 0.007);

            const stileOuter = makeMesh(`door_stile_out_${side}_${fTag}`, stileGeo, matWoodPrimary);
            stileOuter.position.set(dirX * (stileW * 0.5 + 0.004), leafCenterY, trimZ);
            const stileInner = makeMesh(`door_stile_in_${side}_${fTag}`, stileGeo, matWoodPrimary);
            stileInner.position.set(dirX * (L.leafW - stileW * 0.5 - 0.004), leafCenterY, trimZ);
            const botRail = makeMesh(`door_rail_bot_${side}_${fTag}`, botRailGeo, matWoodPrimary);
            botRail.position.set(midX, leafBaseY + railBotH * 0.5, trimZ);
            const topRail = makeMesh(`door_rail_top_${side}_${fTag}`, topRailGeo, matWoodPrimary);
            topRail.position.set(midX, leafBaseY + L.leafH - railTopH * 0.5, trimZ);
            doorOff.add(stileOuter, stileInner, botRail, topRail);

            for (let ti = 0; ti < L.panelTiers; ti++) {
                const py = leafBaseY + railBotH + ti * (singlePanelH + railMidH) + singlePanelH * 0.5;
                const pFrame = makeMesh(`door_panel_frame_${side}_${fTag}_${ti + 1}`, panelFrameGeo, matWoodPanel);
                pFrame.position.set(midX, py, faceZ * (L.leafD * 0.5 + 0.006));
                const pCore = makeMesh(`door_panel_core_${side}_${fTag}_${ti + 1}`, panelCoreGeo, matWoodPrimary);
                pCore.position.set(midX, py, faceZ * (L.leafD * 0.5 + 0.011));
                doorOff.add(pFrame, pCore);

                if (ti < L.panelTiers - 1) {
                    const mRail = makeMesh(`door_rail_mid_${side}_${fTag}_${ti + 1}`, midRailGeo, matWoodPrimary);
                    mRail.position.set(midX, leafBaseY + railBotH + (ti + 1) * singlePanelH + ti * railMidH + railMidH * 0.5, trimZ);
                    doorOff.add(mRail);
                }
            }

            // Tall brass pull handle + escutcheon plate on both front and back
            const handleX = dirX * (L.leafW - 0.088);
            const handleY = Math.min(1.08, L.doorH * 0.42);
            const esc = makeMesh(`door_escutcheon_${side}_${fTag}`, escutcheonGeo, matBrass);
            esc.position.set(handleX, handleY, faceZ * (L.leafD * 0.5 + 0.016));
            const handle = markNamedPart(makeMesh(`door_handle_${side}_${fTag}`, handleCurveGeo, matBrass));
            handle.position.set(handleX, handleY, faceZ * (L.leafD * 0.5 + 0.020));
            if (faceZ < 0) handle.rotation.y = Math.PI;
            doorOff.add(esc, handle);
        }

        // 3 heavy wrought-iron hinge knuckles + decorative strap bands with brass rivets
        const hingeYs = [leafBaseY + 0.34, leafCenterY, leafBaseY + L.leafH - 0.34];
        for (let hi = 0; hi < hingeYs.length; hi++) {
            const hy = hingeYs[hi];
            const knuckle = makeMesh(`door_hinge_knuckle_${side}_${hi + 1}`, knuckleGeo, matIron);
            knuckle.position.set(0, hy, L.leafD * 0.5 + 0.012);
            doorOff.add(knuckle);

            for (const sz of [1, -1]) {
                const strap = makeMesh(`door_iron_strap_${side}_${sz > 0 ? 'f' : 'b'}_${hi + 1}`, strapGeo, matIron);
                strap.position.set(dirX * 0.018, hy, sz * (L.leafD * 0.5 + 0.015));
                if (!isLeft) strap.rotation.y = Math.PI;
                doorOff.add(strap);

                for (const rx of [0.11, 0.25]) {
                    const rivet = makeMesh(`door_strap_rivet_${side}_${sz > 0 ? 'f' : 'b'}_${hi + 1}_${rx > 0.15 ? 2 : 1}`, rivetGeo, matBrass);
                    rivet.position.set(dirX * rx, hy, sz * (L.leafD * 0.5 + 0.022));
                    doorOff.add(rivet);
                }
            }
        }

        // Center overlapping brass-trimmed astragal strip on right leaf (proud on +Z)
        if (!isLeft) {
            const astragal = makeMesh('door_center_astragal', makeRoundedBox(0.032, L.leafH - 0.04, 0.014, 0.004, 1, 2.5), matWoodPanel);
            astragal.position.set(-L.leafW - 0.002, leafCenterY, L.leafD * 0.5 + 0.015);
            doorOff.add(astragal);
        }
    }

    slabGeo.dispose();
    stileGeo.dispose();
    botRailGeo.dispose();
    topRailGeo.dispose();
    midRailGeo.dispose();
    panelFrameGeo.dispose();
    panelCoreGeo.dispose();
    kickGeo.dispose();
    strapGeo.dispose();
    knuckleGeo.dispose();
    rivetGeo.dispose();
    escutcheonGeo.dispose();
    handleCurveGeo.dispose();

    // ---- 4. Optional Twin Front Brass Wall Lanterns ----
    if (hasTransomAndLanterns) {
        const bracketBackGeo = makeRoundedBox(0.068, 0.18, 0.022, 0.006, 1, 2.5);
        const bracketArmGeo = makeRoundedBox(0.030, 0.030, 0.11, 0.005, 1, 2.5);
        const lanternCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.068, -0.068], [0.068, -0.068], [0.068, 0.068], [-0.068, 0.068]
        ], 0.044, 0.012, { axis: 'y', cornerRadius: 0.012 }));
        const lanternBaseGeo = makeRoundedBox(0.11, 0.032, 0.11, 0.008, 1, 2.5);
        const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.048, 0));

        const lanternY = Math.min(L.doorH - 0.34, 2.28);
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const lx = sgn * 0.86;
            const lz = L.wallD * 0.5;

            const backPlate = makeMesh(`lantern_plate_${tag}`, bracketBackGeo, matIron);
            backPlate.position.set(lx, lanternY, lz + 0.011);
            const arm = makeMesh(`lantern_arm_${tag}`, bracketArmGeo, matIron);
            arm.position.set(lx, lanternY + 0.04, lz + 0.062);
            const cap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matBrass);
            cap.position.set(lx, lanternY + 0.065, lz + 0.115);
            const base = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matBrass);
            base.position.set(lx, lanternY - 0.085, lz + 0.115);
            const core = markNamedPart(makeMesh(`lantern_glow_${tag}`, lanternCoreGeo, matGlow, false));
            core.position.set(lx, lanternY - 0.01, lz + 0.115);
            animGroup.add(backPlate, arm, cap, base, core);
        }
        bracketBackGeo.dispose();
        bracketArmGeo.dispose();
        lanternCapGeo.dispose();
        lanternBaseGeo.dispose();
        lanternCoreGeo.dispose();
    }

    // ---- 5. Modular 2m Snap Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lintelMesh, corniceMesh], { name: 'col_header_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOffsets[0].host, { name: 'col_door_l', type: 'box', parentNode: doorOffsets[0].host, layer: 'architecture' });
    addAutoCollider(doorOffsets[1].host, { name: 'col_door_r', type: 'box', parentNode: doorOffsets[1].host, layer: 'architecture' });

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