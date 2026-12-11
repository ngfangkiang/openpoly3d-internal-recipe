// Asset: tactical_bunker_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m Grid-Locked Reinforced Concrete Bunker Embrasure with Twin Hinged Armored Blast Shutters

export const meta = {
    id: 'tactical_bunker_window',
    name: 'Tactical Bunker Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutter', 'firing_embrasure', 'tiling_wall'],
    sceneTags: ['bunker', 'tactical', 'military', 'fortification', 'window', 'modular', 'concrete', 'blast_shutter'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_fortress', options: ['olive_fortress', 'arctic_outpost', 'desert_bunker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasBlastGrille: { type: 'boolean', group: 'structure', default: true },
        hasTacticalRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.4, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Fortress Embrasure',
            values: { colorway: 'olive_fortress', accentColor: '', wallHeight: 3.0, hasBlastGrille: true, hasTacticalRig: true, openAmount: 0.4, nightMode: false }
        },
        compact_min: {
            label: 'Low Sealed Bunker',
            values: { colorway: 'olive_fortress', accentColor: '', wallHeight: 2.6, hasBlastGrille: false, hasTacticalRig: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Desert Bastion',
            values: { colorway: 'desert_bunker', accentColor: '', wallHeight: 3.4, hasBlastGrille: true, hasTacticalRig: true, openAmount: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Alert',
            values: { colorway: 'olive_fortress', accentColor: '#FF9E2C', wallHeight: 3.0, hasBlastGrille: false, hasTacticalRig: true, openAmount: 0.6, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arctic Grille Outpost',
            values: { colorway: 'arctic_outpost', accentColor: '#00E5FF', wallHeight: 3.2, hasBlastGrille: true, hasTacticalRig: false, openAmount: 0.8, nightMode: false }
        }
    },
    relatedAssets: ['tactical_bunker_blast_door', 'tactical_bunker_corner_wall', 'tactical_bunker_roof_hatch', 'tactical_sandbag_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_fortress', 'arctic_outpost', 'desert_bunker'], 'olive_fortress');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasBlastGrille = options.hasBlastGrille !== undefined ? Boolean(options.hasBlastGrille) : true;
    const hasTacticalRig = options.hasTacticalRig !== undefined ? Boolean(options.hasTacticalRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasBlastGrille, hasTacticalRig, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_fortress: {
            concrete: '#787E82', concreteTrim: '#5B6166', armor: '#4E5B47',
            steel: '#373D45', hazard: '#D4A24C', glass: '#7FA8B8', lamp: '#FF9E2C', decalText: '#E6D8B5'
        },
        arctic_outpost: {
            concrete: '#B8C2CC', concreteTrim: '#8996A3', armor: '#526478',
            steel: '#323B45', hazard: '#D97B29', glass: '#9CD6EE', lamp: '#00E5FF', decalText: '#2A343E'
        },
        desert_bunker: {
            concrete: '#B9A68B', concreteTrim: '#948269', armor: '#7D6A52',
            steel: '#3D3A36', hazard: '#C98A32', glass: '#89A8A8', lamp: '#FF9E2C', decalText: '#3A3126'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_fortress;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.42,
        dadoH: 0.36,
        corniceH: 0.22,
        winW: 1.12,
        winH: 0.72,
        sillY: 1.08,
        winTopY: 1.80,
        frameThick: 0.075,
        shutterThick: 0.056,
        sidePierW: 0.44,
        headerH: wallHeight - 0.22 - 1.80,
        rHinge: 0.028,
        rBar: 0.018,
        rWheel: 0.105,
        rPipe: 0.018,
        rLens: 0.032,
        hasBlastGrille,
        hasTacticalRig
    });

    const smoothVal = roleProfile.smoothness || 2.55;
    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matConcreteTrim = makeMat('mat_bunker_trim', 'stone_mineral', {
        color: pal.concreteTrim, roughness: 0.85, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matArmor = makeMat('mat_bunker_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.55,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_bunker_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.08
    });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matLamp = makeMat('mat_bunker_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_bunker_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(14, 18, w - 28, 22);
        ctx.fillStyle = '#25292E';
        for (let sx = -20; sx < w + 20; sx += 34) {
            ctx.beginPath();
            ctx.moveTo(sx, 18);
            ctx.lineTo(sx + 16, 18);
            ctx.lineTo(sx + 4, 40);
            ctx.lineTo(sx - 12, 40);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.decalText;
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 52, w - 36, h - 72);
        ctx.fillStyle = pal.decalText;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.46, w - 56);
        ctx.font = 'bold 22px monospace';
        ctx.fillText('BLAST EMBRASURE', w * 0.5, h * 0.72, w - 56);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_fortress;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.concreteTrim);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_hazard) matByName.mat_bunker_hazard.color.set(p.hazard);
        if (matByName.mat_bunker_glass) matByName.mat_bunker_glass.color.set(p.glass);
        if (matByName.mat_bunker_lamp) {
            matByName.mat_bunker_lamp.color.set(lHex);
            setDayEmissive(matByName.mat_bunker_lamp, lHex, 0.30);
            setNightEmissive(matByName.mat_bunker_lamp, lHex, 1.55);
        }
    });

    // 1. Primary 2.0m Grid-Locked Concrete Masonry Shell (Flush X = ±1.000m, Zero Overlap)
    const bodyH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, bodyH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), bodyH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const breastwork = markNamedPart(makeMesh(
        'wall_breastwork',
        makeRoundedBox(L.winW, L.sillY, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matConcrete
    ));
    breastwork.position.set(0, L.sillY * 0.5, 0);
    animGroup.add(breastwork);

    const header = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.winW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matConcrete
    ));
    header.position.set(0, L.winTopY + L.headerH * 0.5, 0);
    animGroup.add(header);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matConcreteTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Protruding dado plinth strictly inset inside |x| <= 0.992m to prevent inter-tile Z-fighting
    const dadoPlinth = markNamedPart(makeMesh(
        'wall_dado_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, L.dadoH, L.wallD + 0.06, 0.014, 1, smoothVal)),
        matConcreteTrim
    ));
    dadoPlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoPlinth);

    // Front & back concrete buttress ribs (strictly inset inside |x| <= 0.96m)
    const frontRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.06, 0], [0.06, 0], [0.048, bodyH - L.dadoH - 0.06], [-0.048, bodyH - L.dadoH - 0.06]],
        0.07, 0.010, { axis: 'z', cornerRadius: 0.008 }
    ));
    const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, bodyH - L.dadoH - 0.06, 0.075, 0.010, 1, smoothVal));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fRib = makeMesh(`wall_buttress_front_${tag}`, frontRibGeo, matConcreteTrim);
        fRib.position.set(sgn * 0.84, L.dadoH + 0.02, L.wallD * 0.5 + 0.03);
        animGroup.add(fRib);

        const rRib = makeMesh(`wall_buttress_rear_${tag}`, rearRibGeo, matConcreteTrim);
        rRib.position.set(sgn * 0.84, L.dadoH + (bodyH - L.dadoH) * 0.5, -L.wallD * 0.5 - 0.032);
        animGroup.add(rRib);
    }
    frontRibGeo.dispose();
    rearRibGeo.dispose();

    // Top parapet lifting lugs for top-down silhouette detail
    const lugGeo = new THREE.TorusGeometry(0.055, 0.016, 8, 14, Math.PI);
    const lugPadGeo = makeRoundedBox(0.18, 0.026, 0.14, 0.006, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pad = makeMesh(`roof_anchor_pad_${tag}`, lugPadGeo, matSteel);
        pad.position.set(sgn * 0.62, L.wallH + 0.010, 0);
        const lug = makeMesh(`roof_lifting_lug_${tag}`, lugGeo, matSteel);
        lug.position.set(sgn * 0.62, L.wallH + 0.020, 0);
        animGroup.add(pad, lug);
    }
    lugGeo.dispose();
    lugPadGeo.dispose();

    // 2. Armored Steel Embrasure Window Frame, Sloped Firing Sill & Interior Bench
    const frameD = L.wallD + 0.055;
    const frameHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.04, L.frameThick, frameD, 0.010, 1, 2.6));
    const frameVGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.winH - L.frameThick * 2 + 0.02, frameD - 0.012, 0.008, 1, 2.6));
    const frameTop = markNamedPart(makeMesh('win_frame_top', frameHGeo, matArmor));
    frameTop.position.set(0, L.winTopY - L.frameThick * 0.5, 0);
    const frameBot = markNamedPart(makeMesh('win_frame_bot', frameHGeo, matArmor));
    frameBot.position.set(0, L.sillY + L.frameThick * 0.5, 0);
    animGroup.add(frameTop, frameBot);

    const winMidY = (L.sillY + L.winTopY) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fSide = makeMesh(`win_frame_${tag}`, frameVGeo, matArmor);
        fSide.position.set(sgn * (L.winW * 0.5 - L.frameThick * 0.5), winMidY, 0);
        animGroup.add(fSide);
    }
    frameHGeo.dispose();
    frameVGeo.dispose();

    // Sloped front blast-deflector sill apron (+Z)
    const sillProfile = [[0, 0.06], [0.13, -0.02], [0.13, -0.09], [0, -0.09]];
    const sillApronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sillProfile, L.winW + 0.12, 0.010, { axis: 'x', cornerRadius: 0.008 }));
    const sillApron = markNamedPart(makeMesh('win_sill_apron', sillApronGeo, matConcreteTrim));
    sillApron.position.set(0, L.sillY - 0.01, L.wallD * 0.5 + 0.005);
    animGroup.add(sillApron);
    sillApronGeo.dispose();

    // Interior (-Z) tactical firing shelf + support brackets + manual shutter crank wheel
    const benchW = L.winW + 0.18;
    const bench = markNamedPart(makeMesh('win_interior_bench', bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.065, 0.22, 0.010, 1, 2.6)), matArmor));
    bench.position.set(0, L.sillY - 0.04, -L.wallD * 0.5 - 0.10);
    animGroup.add(bench);

    const brkGeo = makeBeveledExtrude([[0, 0], [0.18, 0], [0, -0.20]], 0.04, 0.006, { axis: 'x', cornerRadius: 0.006 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brk = makeMesh(`interior_bench_bracket_${tag}`, brkGeo, matSteel);
        brk.position.set(sgn * (benchW * 0.36), L.sillY - 0.07, -L.wallD * 0.5 - 0.01);
        brk.rotation.y = Math.PI;
        animGroup.add(brk);
    }
    brkGeo.dispose();

    const wheelRim = makeMesh('interior_lock_wheel', new THREE.TorusGeometry(L.rWheel, 0.016, 8, 16), matSteel);
    wheelRim.position.set(-0.66, L.sillY + 0.34, -L.wallD * 0.5 - 0.075);
    const wheelHub = makeMesh('interior_lock_hub', makeLatheProfile([[0, 0], [0.032, 0], [0.032, 0.085], [0, 0.085]], 10), matSteel);
    wheelHub.rotation.x = -Math.PI * 0.5;
    wheelHub.position.set(-0.66, L.sillY + 0.34, -L.wallD * 0.5 + 0.01);
    animGroup.add(wheelRim, wheelHub);

    // Recessed armored ballistic glass pane inside embrasure
    const clearW = L.winW - L.frameThick * 2 + 0.02;
    const clearH = L.winH - L.frameThick * 2 + 0.02;
    const glassPane = markNamedPart(makeMesh('win_ballistic_glass', new THREE.BoxGeometry(clearW, clearH, 0.022), matGlass, false));
    glassPane.position.set(0, winMidY, -0.03);
    animGroup.add(glassPane);

    // 3. Optional Blast Grille & Armored Brow Visor (Structure Knob 1)
    if (L.hasBlastGrille) {
        const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(clearW + 0.03, L.rBar * 2.1, L.rBar * 1.8, 0.005, 1, 2.6));
        for (const [idx, yOff] of [[1, -0.14], [2, 0.14]]) {
            const hBar = makeMesh(`blast_grille_hbar_${idx}`, hBarGeo, matSteel);
            hBar.position.set(0, winMidY + yOff, 0.045);
            animGroup.add(hBar);
        }
        hBarGeo.dispose();

        const vBar = markNamedPart(makeMesh('blast_grille_vbar', bakeConvexEdgeHighlight(makeRoundedBox(L.rBar * 2.2, clearH + 0.03, L.rBar * 1.8, 0.005, 1, 2.6)), matSteel));
        vBar.position.set(0, winMidY, 0.082);
        animGroup.add(vBar);

        // Angled upper armored brow hood
        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.16, 0.052, 0.24, 0.010, 1, 2.6));
        const browHood = markNamedPart(makeMesh('win_brow_hood', browGeo, matArmor));
        browHood.position.set(0, L.winTopY + 0.075, L.wallD * 0.5 + 0.095);
        browHood.rotation.x = 0.28;
        animGroup.add(browHood);
        browGeo.dispose();

        const gussetGeo = makeBeveledExtrude([[0, 0.06], [0.18, 0.0], [0, -0.12]], 0.036, 0.006, { axis: 'x', cornerRadius: 0.006 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gus = makeMesh(`win_brow_gusset_${tag}`, gussetGeo, matSteel);
            gus.position.set(sgn * (L.winW * 0.5 + 0.02), L.winTopY + 0.02, L.wallD * 0.5 + 0.005);
            animGroup.add(gus);
        }
        gussetGeo.dispose();
    }

    // 4. Twin Articulated Armored Blast Shutters (hinge_mechanism: door_l_pivot & door_r_pivot)
    const shutterH = L.winH - 0.03;
    const shutterW = L.winW * 0.5 - 0.018;
    const hingeZ = L.wallD * 0.5 + 0.036;
    const maxOpenRad = (95 * Math.PI) / 180;
    const openRad = openAmount * maxOpenRad;

    const shutterConfigs = [
        { side: 'l', sgn: -1, pivotName: 'door_l_pivot', limits: [-95, 0], rotY: -openRad },
        { side: 'r', sgn: 1, pivotName: 'door_r_pivot', limits: [0, 95], rotY: openRad }
    ];

    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(shutterW, shutterH, L.shutterThick, 0.010, 2, 2.5));
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(shutterW * 0.84, 0.068, L.shutterThick + 0.024, 0.007, 1, 2.7));
    const barrelGeo = makeLatheProfile([[0, -0.055], [L.rHinge, -0.055], [L.rHinge, 0.055], [0, 0.055]], 10);
    const handleGeo = makeRoundedBox(0.034, 0.16, 0.052, 0.008, 1, 2.6);

    for (const cfg of shutterConfigs) {
        const pivot = markNamedPart(mountPivotAtLocal(cfg.pivotName, animGroup, [cfg.sgn * (L.winW * 0.5 + 0.004), winMidY, hingeZ], {
            role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: cfg.limits }, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `shutter_${cfg.side}_open_offset`, { rot: [0, cfg.rotY, 0] });

        const leafCenterX = -cfg.sgn * (shutterW * 0.5 + 0.010);
        const leaf = markNamedPart(makeMesh(`shutter_leaf_${cfg.side}`, leafGeo, matArmor));
        leaf.position.set(leafCenterX, 0, 0);
        off.add(leaf);

        for (const [ri, ry] of [[1, -0.19], [2, 0.19]]) {
            const rib = makeMesh(`shutter_rib_${cfg.side}_${ri}`, ribGeo, matSteel);
            rib.position.set(leafCenterX, ry, 0.004);
            off.add(rib);
        }

        const handle = makeMesh(`shutter_handle_${cfg.side}`, handleGeo, matHazard);
        handle.position.set(-cfg.sgn * (shutterW - 0.075), 0, L.shutterThick * 0.5 + 0.022);
        off.add(handle);

        for (const [hi, hy] of [[1, -0.22], [2, 0.22]]) {
            const barrel = makeMesh(`shutter_hinge_${cfg.side}_${hi}`, barrelGeo, matSteel);
            barrel.position.set(cfg.sgn * (L.winW * 0.5 + 0.004), winMidY + hy, hingeZ);
            animGroup.add(barrel);
        }
    }
    leafGeo.dispose();
    ribGeo.dispose();
    barrelGeo.dispose();
    handleGeo.dispose();

    // 5. Optional Tactical Rig: Bulkhead Lamp, Sensor Camera Pod, Exterior Conduit & Interior Comms Box (Structure Knob 2)
    if (L.hasTacticalRig) {
        const lampY = Math.min(L.wallH - L.corniceH - 0.22, L.winTopY + 0.34);
        const lampHousing = markNamedPart(makeMesh('tactical_lamp_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.14, 0.12, 0.014, 1, 2.5)), matSteel));
        lampHousing.position.set(0, lampY, L.wallD * 0.5 + 0.045);
        const lampLens = markNamedPart(makeMesh('tactical_lamp_lens', makeRoundedBox(0.24, 0.075, 0.045, 0.010, 1, 2.4), matLamp, false));
        lampLens.position.set(0, lampY, L.wallD * 0.5 + 0.095);
        animGroup.add(lampHousing, lampLens);

        const cageBarGeo = makeRoundedBox(0.014, 0.095, 0.022, 0.004, 1, 2.6);
        for (const [ci, cx] of [[1, -0.07], [2, 0.07]]) {
            const cBar = makeMesh(`tactical_lamp_guard_${ci}`, cageBarGeo, matSteel);
            cBar.position.set(cx, lampY, L.wallD * 0.5 + 0.118);
            animGroup.add(cBar);
        }
        cageBarGeo.dispose();

        // Asymmetric upper-left optical sensor pod (+X front pier)
        const camY = Math.min(L.wallH - L.corniceH - 0.26, L.winTopY + 0.24);
        const camMount = makeMesh('sensor_pod_mount', makeRoundedBox(0.11, 0.11, 0.06, 0.008, 1, 2.6), matSteel);
        camMount.position.set(0.68, camY, L.wallD * 0.5 + 0.02);
        const camBody = markNamedPart(makeMesh('sensor_pod_body', bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.11, 0.16, 0.012, 1, 2.5)), matArmor));
        camBody.position.set(0.68, camY - 0.02, L.wallD * 0.5 + 0.11);
        camBody.rotation.x = 0.22;
        const camLens = makeMesh('sensor_pod_lens', makeLatheProfile([[0, 0], [L.rLens, 0], [L.rLens, 0.032], [0, 0.032]], 12), matGlass, false);
        camLens.rotation.x = Math.PI * 0.5 + 0.22;
        camLens.position.set(0.68, camY - 0.038, L.wallD * 0.5 + 0.185);
        animGroup.add(camMount, camBody, camLens);

        // Conduit connecting sensor pod to lamp housing
        makeStrutBetween('sensor_conduit_pipe', [0.68, camY, L.wallD * 0.5 + 0.025], [0.16, lampY, L.wallD * 0.5 + 0.025], L.rPipe, matSteel, { embed: 0.02, radialSeg: 8, parent: animGroup });

        // Interior (-Z) tactical comms/power junction box with tiny status LED
        const commsBox = markNamedPart(makeMesh('interior_comms_box', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.30, 0.11, 0.010, 1, 2.6)), matArmor));
        commsBox.position.set(0.66, L.sillY + 0.34, -L.wallD * 0.5 - 0.048);
        const statusLed = makeMesh('interior_status_led', makeRoundedBox(0.06, 0.024, 0.02, 0.004, 1, 2.5), matLamp, false);
        statusLed.position.set(0.66, L.sillY + 0.43, -L.wallD * 0.5 - 0.102);
        animGroup.add(commsBox, statusLed);
    }

    // 6. Front Tactical Stencil Decal (Mounted on unobstructed breastwork center)
    mountSurfaceDecal('stencil_decal_front', breastwork, matStencilDecal, [0.64, 0.30], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.16]
    });

    // 7. Standard Modular Snap & Gameplay Sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + 0.06, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    // 8. Shoot-Through Embrasure Colliders (4 Analytical Architecture Boxes)
    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [L.wallW * 0.5 - L.sidePierW * 0.5, L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.04]
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-(L.wallW * 0.5 - L.sidePierW * 0.5), L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.04]
    });
    addCollider({
        name: 'col_breastwork', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.sillY * 0.5, 0],
        halfExtents: [L.winW * 0.5, L.sillY * 0.5, L.wallD * 0.5 + 0.04]
    });
    addCollider({
        name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.winTopY + (L.wallH - L.winTopY) * 0.5, 0],
        halfExtents: [L.winW * 0.5, (L.wallH - L.winTopY) * 0.5, L.wallD * 0.5 + 0.04]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}