// Asset: modular_bunker_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: hinge_mechanism (twin blast shutters)

export const meta = {
    id: 'modular_bunker_wall',
    name: 'Modular Bunker Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutter', 'tiling_wall', 'cover_fortification'],
    sceneTags: ['bunker', 'military', 'wall', 'modular', 'fortification', 'concrete', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concrete_olive', options: ['concrete_olive', 'desert_fortress', 'arctic_bastion', 'obsidian_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'angled_blast_cap', 'sensor_rail'] },
        hasBulkheadLight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Fortified Concrete Wall', values: { colorway: 'concrete_olive', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenellated', hasBulkheadLight: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Blast Cap Wall', values: { colorway: 'concrete_olive', accentColor: '', wallHeight: 2.6, topTrimStyle: 'angled_blast_cap', hasBulkheadLight: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Embrasure', values: { colorway: 'desert_fortress', accentColor: '', wallHeight: 3.4, topTrimStyle: 'crenellated', hasBulkheadLight: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Obsidian Night Watch', values: { colorway: 'obsidian_citadel', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'sensor_rail', hasBulkheadLight: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Arctic Open Parapet', values: { colorway: 'arctic_bastion', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'angled_blast_cap', hasBulkheadLight: true, openAmount: 1.0, nightMode: false } }
    },
    relatedAssets: ['modular_bunker_corner', 'modular_bunker_blast_door', 'tactical_sandbag_barricade', 'bunker_watchtower_roof'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concrete_olive', 'desert_fortress', 'arctic_bastion', 'obsidian_citadel'], 'concrete_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'angled_blast_cap', 'sensor_rail'], 'crenellated');
    const hasBulkheadLight = options.hasBulkheadLight !== undefined ? Boolean(options.hasBulkheadLight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasBulkheadLight, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        concrete_olive: { concrete: '#7A807C', trim: '#535A56', armor: '#4B5748', iron: '#343A40', hazard: '#D4A24C', glass: '#7FAFC4', glow: '#FF9E2C' },
        desert_fortress: { concrete: '#B8A487', trim: '#8A7860', armor: '#695C4C', iron: '#3A3834', hazard: '#D98A32', glass: '#89B8C9', glow: '#FF9E2C' },
        arctic_bastion: { concrete: '#C8D3DC', trim: '#8F9EA9', armor: '#556878', iron: '#313C46', hazard: '#E07A38', glass: '#9CD8F2', glow: '#00E5FF' },
        obsidian_citadel: { concrete: '#4C525C', trim: '#353A42', armor: '#2A2F38', iron: '#1F2329', hazard: '#C9443B', glass: '#6A9AB0', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.concrete_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.42,
        dadoH: 0.64,
        dadoD: 0.48,
        corniceH: 0.30,
        corniceD: 0.50,
        portW: 1.04,
        portH: 0.70,
        portBotY: 1.18,
        portTopY: 1.88,
        buttressX: 0.76,
        buttressW: 0.16,
        buttressProtrude: 0.055,
        shutterThick: 0.056,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bunker_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_bunker_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bunker_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matHazard = makeMat('mat_bunker_hazard', 'primary_surface', {
        color: pal.hazard, roughness: 0.50, metalness: 0.08
    });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.54, depthWrite: false
    });
    const matGlow = makeMat('mat_bunker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_bunker_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(26, 30, 34, 0.88)';
        ctx.fillRect(12, 14, w - 24, h - 28);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 20, w - 36, h - 40);
        ctx.fillStyle = pal.hazard;
        for (let i = 0; i < 6; i++) {
            const x0 = 28 + i * 76;
            ctx.beginPath();
            ctx.moveTo(x0, h - 54);
            ctx.lineTo(x0 + 36, h - 54);
            ctx.lineTo(x0 + 52, h - 28);
            ctx.lineTo(x0 + 16, h - 28);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF2F5';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.40, w - 80);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('ARMORED BULKHEAD', w * 0.5, h * 0.65, w - 80);
    }, { width: 512, height: 256, roughness: 0.68, metalness: 0.05, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concrete_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_iron) matByName.mat_bunker_iron.color.set(p.iron);
        if (matByName.mat_bunker_hazard) matByName.mat_bunker_hazard.color.set(p.hazard);
        if (matByName.mat_bunker_glass) matByName.mat_bunker_glass.color.set(p.glass);
        if (matByName.mat_bunker_glow) {
            matByName.mat_bunker_glow.color.set(g);
            setDayEmissive(matByName.mat_bunker_glow, g, 0.25);
            setNightEmissive(matByName.mat_bunker_glow, g, 1.65);
        }
    });

    // 1. Primary 3-Tier Seamless 2.000m Concrete Structure (zero vertical overlap, flat X mating faces)
    const dadoBase = markNamedPart(makeMesh('wall_dado_plinth', makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const sillH = L.portBotY - L.dadoH;
    const lowerWall = markNamedPart(makeMesh('wall_lower_sill', makeRoundedBox(L.wallW, sillH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matConcrete));
    lowerWall.position.set(0, L.dadoH + sillH * 0.5, 0);
    animGroup.add(lowerWall);

    const pierW = (L.wallW - L.portW) * 0.5;
    const pierGeo = makeRoundedBox(pierW, L.portH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(sgn * (L.wallW * 0.5 - pierW * 0.5), L.portBotY + L.portH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const upperH = L.wallH - L.corniceH - L.portTopY;
    const upperWall = markNamedPart(makeMesh('wall_upper_lintel', makeRoundedBox(L.wallW, upperH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matConcrete));
    upperWall.position.set(0, L.portTopY + upperH * 0.5, 0);
    animGroup.add(upperWall);

    const cornice = markNamedPart(makeMesh('wall_cornice_cap', makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.016, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // 2. Secondary Structural Reinforcements (Front & Back Buttresses, Kickplates, Ledges)
    const shaftH = L.wallH - L.corniceH - L.dadoH;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW, shaftH - 0.016, L.wallD + L.buttressProtrude * 2, 0.014, 2, L.smooth));
    const ribCapGeo = makeRoundedBox(L.buttressW + 0.03, 0.08, L.wallD + L.buttressProtrude * 2 + 0.02, 0.010, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.buttressX;
        const buttress = markNamedPart(makeMesh(`wall_buttress_${tag}`, buttressGeo, matArmor));
        buttress.position.set(bx, L.dadoH + shaftH * 0.5, 0);
        animGroup.add(buttress);

        const capBot = makeMesh(`wall_buttress_foot_${tag}`, ribCapGeo, matIron);
        capBot.position.set(bx, L.dadoH + 0.04, 0);
        const capTop = makeMesh(`wall_buttress_head_${tag}`, ribCapGeo, matIron);
        capTop.position.set(bx, L.wallH - L.corniceH - 0.04, 0);
        animGroup.add(capBot, capTop);
    }
    buttressGeo.dispose();
    ribCapGeo.dispose();

    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.14, 0.032, 0.008, 1, 2.5));
    for (const zSgn of [1, -1]) {
        const sideTag = zSgn > 0 ? 'front' : 'back';
        const kick = makeMesh(`dado_bumper_${sideTag}`, kickGeo, matIron);
        kick.position.set(0, 0.11, zSgn * (L.dadoD * 0.5 + 0.012));
        animGroup.add(kick);
    }
    kickGeo.dispose();

    // 3. Recessed Firing Embrasure Bay (recessDepth = 0.22m >= 0.18m, aoOccluder = false)
    const portMidY = L.portBotY + L.portH * 0.5;
    const embrasureBay = markNamedPart(makeMesh('embrasure_recess_bay', makeRecessedPanel(L.portW - 0.008, L.portH - 0.008, L.wallD - 0.04, 0.064, 0.22, 0.010), matIron));
    embrasureBay.position.set(0, portMidY, 0);
    embrasureBay.userData.aoOccluder = false;
    animGroup.add(embrasureBay);

    const glassSlit = markNamedPart(makeMesh('embrasure_ballistic_glass', makeRoundedBox(L.portW - 0.16, L.portH - 0.18, 0.026, 0.004, 1, 2.4), matGlass, false));
    glassSlit.position.set(0, portMidY, -0.02);
    animGroup.add(glassSlit);

    const barGeo = new THREE.CylinderGeometry(0.014, 0.014, L.portH - 0.11, 8);
    for (const [bi, bx] of [-0.26, 0, 0.26].entries()) {
        const bar = makeMesh(`embrasure_blast_bar_${bi + 1}`, barGeo, matIron);
        bar.position.set(bx, portMidY, 0.028);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const bezelFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.portW + 0.10, L.portH + 0.10, 0.048, 0.068, 0.036, 0.008, { omitBack: true }));
    for (const zSgn of [1, -1]) {
        const bezel = makeMesh(`embrasure_frame_${zSgn > 0 ? 'front' : 'back'}`, bezelFrameGeo, matArmor);
        bezel.position.set(0, portMidY, zSgn * (L.wallD * 0.5 + 0.014));
        if (zSgn < 0) bezel.rotation.y = Math.PI;
        animGroup.add(bezel);
    }
    bezelFrameGeo.dispose();

    const frontSill = makeMesh('embrasure_sill_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.portW + 0.14, 0.068, 0.088, 0.010, 1, 2.5)), matTrim);
    frontSill.position.set(0, L.portBotY - 0.046, L.wallD * 0.5 + 0.034);
    animGroup.add(frontSill);

    // 4. Twin Articulated Armored Blast Shutters (hinge_mechanism: door_l_pivot & door_r_pivot)
    const leafW = (L.portW - 0.04) * 0.5;
    const leafH = L.portH - 0.036;
    const shutterZ = L.wallD * 0.5 + 0.042;
    const maxOpenRad = 1.62;
    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.008, leafH, L.shutterThick, 0.010, 2, 2.5));
    const ribGeo = makeRoundedBox(leafW - 0.07, 0.065, L.shutterThick + 0.022, 0.008, 1, 2.6);
    const knuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.085, 8);
    const slitTrimGeo = makeRoundedBox(leafW * 0.56, 0.054, 0.018, 0.005, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const isLeftViewer = sgn < 0;
        const pivotName = isLeftViewer ? 'door_l_pivot' : 'door_r_pivot';
        const tag = isLeftViewer ? 'l' : 'r';
        const hingeX = sgn * (L.portW * 0.5 - 0.01);
        const dirInward = -sgn;
        const limitsY = isLeftViewer ? [-100, 0] : [0, 100];
        const previewRotY = isLeftViewer ? -openAmount * maxOpenRad : openAmount * maxOpenRad;

        const shutterPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, portMidY, shutterZ], {
            role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const shutterOff = makeOffsetGroup(shutterPivot, `shutter_${tag}_open_offset`, { rot: [0, previewRotY, 0] });

        const leaf = markNamedPart(makeMesh(`blast_shutter_leaf_${tag}`, leafGeo, matArmor));
        leaf.position.set(dirInward * (leafW * 0.5), 0, 0);
        shutterOff.add(leaf);

        for (const [ri, ry] of [-0.19, 0.19].entries()) {
            const rib = makeMesh(`shutter_rib_${tag}_${ri + 1}`, ribGeo, matIron);
            rib.position.set(dirInward * (leafW * 0.5), ry, 0);
            shutterOff.add(rib);
        }

        const slitBezel = makeMesh(`shutter_slit_${tag}`, slitTrimGeo, matIron);
        slitBezel.position.set(dirInward * (leafW * 0.5), 0.02, L.shutterThick * 0.5 + 0.004);
        shutterOff.add(slitBezel);

        const latch = makeMesh(`shutter_latch_${tag}`, makeRoundedBox(0.044, 0.14, 0.032, 0.006, 1, 2.4), matHazard);
        latch.position.set(dirInward * (leafW - 0.055), 0, L.shutterThick * 0.5 + 0.012);
        shutterOff.add(latch);

        for (const [ki, ky] of [-0.21, 0.21].entries()) {
            const knuckle = makeMesh(`shutter_hinge_knuckle_${tag}_${ki + 1}`, knuckleGeo, matIron);
            knuckle.position.set(0, ky, -0.014);
            shutterOff.add(knuckle);
        }
    }
    leafGeo.dispose();
    ribGeo.dispose();
    knuckleGeo.dispose();
    slitTrimGeo.dispose();

    // 5. Back-Side Tactical Interior Detail (Ammo Shelf, Gusset Struts, Junction Box, Conduit)
    const shelfY = L.dadoH + 0.22;
    const shelfZ = -(L.wallD * 0.5 + 0.12);
    const ammoShelf = markNamedPart(makeMesh('interior_ammo_shelf', bakeConvexEdgeHighlight(makeRoundedBox(1.08, 0.052, 0.22, 0.008, 1, 2.5)), matArmor));
    ammoShelf.position.set(0, shelfY, shelfZ);
    animGroup.add(ammoShelf);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `interior_shelf_gusset_${tag}`,
            [sgn * 0.44, shelfY - 0.18, -(L.wallD * 0.5 - 0.01)],
            [sgn * 0.44, shelfY - 0.01, shelfZ - 0.06],
            0.018, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup }
        );
    }

    const jBox = markNamedPart(makeMesh('interior_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.28, 0.088, 0.010, 1, 2.5)), matArmor));
    jBox.position.set(-0.76, 1.46, -(L.wallD * 0.5 + L.buttressProtrude + 0.036));
    animGroup.add(jBox);

    const statusLed = makeMesh('interior_status_led', makeRoundedBox(0.056, 0.026, 0.018, 0.004, 1, 2.4), matGlow, false);
    statusLed.position.set(-0.76, 1.54, -(L.wallD * 0.5 + L.buttressProtrude + 0.082));
    animGroup.add(statusLed);

    const conduitH = L.wallH - L.corniceH - 1.60;
    const conduit = makeMesh('interior_power_conduit', new THREE.CylinderGeometry(0.016, 0.016, conduitH, 8), matIron);
    conduit.position.set(-0.76, 1.60 + conduitH * 0.5, -(L.wallD * 0.5 + L.buttressProtrude + 0.022));
    animGroup.add(conduit);

    // 6. Optional Bulkhead Tactical Light (Asymmetric Hero Accent + Night Emissive)
    if (hasBulkheadLight) {
        const lampX = 0.40;
        const lampY = L.portTopY + 0.26;
        const lampZ = L.wallD * 0.5 + 0.048;

        const lampPlate = markNamedPart(makeMesh('bulkhead_lamp_base', makeRoundedBox(0.24, 0.14, 0.052, 0.010, 1, 2.5), matIron));
        lampPlate.position.set(lampX, lampY, lampZ - 0.026);
        animGroup.add(lampPlate);

        const lampLens = markNamedPart(makeMesh('bulkhead_lamp_lens', makeRoundedBox(0.17, 0.078, 0.044, 0.012, 2, 2.4), matGlow, false));
        lampLens.position.set(lampX, lampY, lampZ + 0.008);
        animGroup.add(lampLens);

        const cageBarGeo = makeRoundedBox(0.014, 0.11, 0.054, 0.003, 1, 2.4);
        for (const [ci, cx] of [-0.055, 0, 0.055].entries()) {
            const cageBar = makeMesh(`bulkhead_lamp_cage_${ci + 1}`, cageBarGeo, matIron);
            cageBar.position.set(lampX + cx, lampY, lampZ + 0.014);
            animGroup.add(cageBar);
        }
        cageBarGeo.dispose();

        const lampConduitH = L.wallH - L.corniceH - (lampY + 0.06);
        if (lampConduitH > 0.05) {
            const lampPipe = makeMesh('bulkhead_lamp_conduit', new THREE.CylinderGeometry(0.014, 0.014, lampConduitH, 8), matIron);
            lampPipe.position.set(lampX, lampY + 0.06 + lampConduitH * 0.5, L.wallD * 0.5 + 0.018);
            animGroup.add(lampPipe);
        }
    }

    // 7. Structure Knob: Top Parapet Trim (Strictly clamped inside |x| <= 0.96 for 2.000m grid lock)
    const topY = L.wallH;
    if (topTrimStyle === 'crenellated') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.24, L.corniceD - 0.06, 0.014, 2, L.smooth));
        for (const [mi, mx] of [-0.68, 0, 0.68].entries()) {
            const merlon = markNamedPart(makeMesh(`parapet_merlon_${mi + 1}`, merlonGeo, matConcrete));
            merlon.position.set(mx, topY + 0.11, 0);
            animGroup.add(merlon);
        }
        merlonGeo.dispose();

        const lugGeo = new THREE.TorusGeometry(0.044, 0.012, 6, 12);
        for (const sgn of [-1, 1]) {
            const lug = makeMesh(`parapet_lift_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matIron);
            lug.position.set(sgn * 0.34, topY + 0.025, 0);
            animGroup.add(lug);
        }
        lugGeo.dispose();
    } else if (topTrimStyle === 'angled_blast_cap') {
        const capProfile = [
            [-L.corniceD * 0.44, 0.0],
            [L.corniceD * 0.44, 0.0],
            [L.corniceD * 0.28, 0.22],
            [-L.corniceD * 0.28, 0.22]
        ];
        const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capProfile, 1.92, 0.014, { axis: 'x', cornerRadius: 0.012 }));
        const blastCap = markNamedPart(makeMesh('parapet_blast_cap', capGeo, matArmor));
        blastCap.position.set(0, topY - 0.012, 0);
        animGroup.add(blastCap);
        capGeo.dispose();

        const capBoltGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.026, 6);
        for (const [bi, bx] of [-0.74, -0.25, 0.25, 0.74].entries()) {
            const bolt = makeMesh(`parapet_cap_bolt_${bi + 1}`, capBoltGeo, matIron);
            bolt.position.set(bx, topY + 0.214, 0);
            animGroup.add(bolt);
        }
        capBoltGeo.dispose();
    } else {
        const postGeo = makeRoundedBox(0.056, 0.34, 0.056, 0.008, 1, 2.5);
        for (const [pi, px] of [-0.76, 0, 0.76].entries()) {
            const post = markNamedPart(makeMesh(`parapet_sensor_post_${pi + 1}`, postGeo, matIron));
            post.position.set(px, topY + 0.16, 0.06);
            post.rotation.x = 0.22;
            animGroup.add(post);
        }
        postGeo.dispose();

        const railGeo = new THREE.CylinderGeometry(0.012, 0.012, 1.88, 8);
        railGeo.rotateZ(Math.PI * 0.5);
        for (const [ri, ry] of [0.14, 0.28].entries()) {
            const rail = makeMesh(`parapet_sensor_rail_${ri + 1}`, railGeo, matArmor);
            rail.position.set(0, topY + ry, 0.06 + ry * 0.22);
            animGroup.add(rail);
        }
        railGeo.dispose();

        const sensorPod = markNamedPart(makeMesh('parapet_sensor_beacon', makeRoundedBox(0.14, 0.09, 0.09, 0.012, 1, 2.5), matArmor));
        sensorPod.position.set(0, topY + 0.34, 0.12);
        const sensorEye = makeMesh('parapet_sensor_eye', makeRoundedBox(0.072, 0.036, 0.024, 0.006, 1, 2.4), matGlow, false);
        sensorEye.position.set(0, topY + 0.34, 0.165);
        animGroup.add(sensorPod, sensorEye);
    }

    // 8. Tertiary Formwork Tie Pads & Tactical Stencil Decal
    const tieGeo = new THREE.CylinderGeometry(0.028, 0.032, 0.018, 6);
    tieGeo.rotateX(Math.PI * 0.5);
    const tieCoords = [
        [-0.46, L.dadoH + 0.26, L.wallD * 0.5 + 0.005],
        [0.46, L.dadoH + 0.26, L.wallD * 0.5 + 0.005],
        [-0.46, L.portTopY + 0.24, L.wallD * 0.5 + 0.005],
        [0.46, L.portTopY + 0.24, -(L.wallD * 0.5 + 0.005)]
    ];
    for (let i = 0; i < tieCoords.length; i++) {
        const tie = makeMesh(`concrete_tie_pad_${i + 1}`, tieGeo, matIron);
        tie.position.set(tieCoords[i][0], tieCoords[i][1], tieCoords[i][2]);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    mountSurfaceDecal('bunker_stencil_decal', lowerWall, matStencil, [0.56, 0.28], {
        face: '+z', surfaceOffset: 0.005, offsetUV: [0, 0], conformToSurface: 'auto'
    });

    // 9. Standard 2m Snap Sockets, Tactical Wall Mount & Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.40, L.portTopY + 0.26, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_bunker_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}