// Asset: sniper_nest_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Fortified 2m modular bunker wall with recessed firing embrasure, twin hinged blast shutters,
// interior bipod shelf, optional sandbag parapet, and tactical spotting rig.

export const meta = {
    id: 'sniper_nest_window',
    name: 'Sniper Nest Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutter', 'firing_port', 'tiling_wall'],
    sceneTags: ['bunker', 'sniper', 'window', 'fortification', 'modular', 'military', 'tactical', 'wall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bunker_concrete', options: ['bunker_concrete', 'desert_sandstone', 'forest_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        sandbagTier: { type: 'boolean', group: 'structure', default: true },
        hasTacticalRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Bunker Sniper Nest',
            values: { colorway: 'bunker_concrete', accentColor: '', wallHeight: 3.0, sandbagTier: true, hasTacticalRig: true, openAmount: 0.75, nightMode: false }
        },
        compact_min: {
            label: 'Sealed Low Bunker',
            values: { colorway: 'bunker_concrete', accentColor: '', wallHeight: 2.6, sandbagTier: false, hasTacticalRig: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Desert Watch Wall',
            values: { colorway: 'desert_sandstone', accentColor: '', wallHeight: 3.4, sandbagTier: true, hasTacticalRig: true, openAmount: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Post',
            values: { colorway: 'bunker_concrete', accentColor: '#FF9E2C', wallHeight: 3.0, sandbagTier: true, hasTacticalRig: false, openAmount: 0.5, nightMode: true }
        },
        alt_silhouette: {
            label: 'Forest Recon Post',
            values: { colorway: 'forest_outpost', accentColor: '#00E5FF', wallHeight: 3.2, sandbagTier: false, hasTacticalRig: true, openAmount: 0.85, nightMode: false }
        }
    },
    relatedAssets: ['fortified_bunker_wall', 'watchtower_hatch_floor', 'tactical_ammo_crate', 'barbed_wire_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bunker_concrete', 'desert_sandstone', 'forest_outpost'], 'bunker_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const sandbagTier = options.sandbagTier !== undefined ? Boolean(options.sandbagTier) : true;
    const hasTacticalRig = options.hasTacticalRig !== undefined ? Boolean(options.hasTacticalRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, sandbagTier, hasTacticalRig, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        bunker_concrete: {
            concrete: '#767E89',
            trim: '#525964',
            steel: '#3A414A',
            brass: '#D4A24C',
            sandbag: '#B9A37E',
            wood: '#7A5434',
            camo: '#4B5D45',
            accent: '#FF9E2C'
        },
        desert_sandstone: {
            concrete: '#C8B08A',
            trim: '#967E5C',
            steel: '#46433E',
            brass: '#D8A852',
            sandbag: '#D7C19A',
            wood: '#8A603B',
            camo: '#9E8C68',
            accent: '#FF9E2C'
        },
        forest_outpost: {
            concrete: '#667168',
            trim: '#465048',
            steel: '#323A36',
            brass: '#CFA04E',
            sandbag: '#9C8E6E',
            wood: '#6B482B',
            camo: '#355A3E',
            accent: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bunker_concrete;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        dadoH: 0.44,
        corniceH: 0.20,
        winW: 1.12,
        winH: 0.78,
        sillY: 1.16,
        frameThick: 0.055,
        shutterThick: 0.044,
        shelfD: 0.34,
        shelfThick: 0.052,
        sandbagTier: sandbagTier ? 1 : 0,
        hasTacticalRig: hasTacticalRig ? 1 : 0
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bunker_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bunker_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matSandbag = makeMat('mat_bunker_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
    });
    const matWood = makeMat('mat_bunker_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matCamo = makeMat('mat_bunker_camo', 'cloth_accent', {
        color: pal.camo, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matEmissive = makeMat('mat_tactical_glow', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.35,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencilFront = makeCanvasDecal('decal_sector_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(242, 232, 206, 0.86)';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = 'rgba(212, 162, 76, 0.92)';
        ctx.fillRect(26, 32, w - 52, 22);
        ctx.fillStyle = 'rgba(242, 232, 206, 0.94)';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NEST-04', w * 0.5, h * 0.50, w - 48);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('SEC-B // 200M', w * 0.5, h * 0.76, w - 48);
    }, { width: 256, height: 192, roughness: 0.85, alphaTest: 0.25 });

    const matRangeCard = makeCanvasDecal('decal_range_card', (ctx, w, h) => {
        ctx.fillStyle = '#EFE6D1';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2F3640';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#2F3640';
        ctx.fillRect(14, 14, w - 28, 34);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RANGE TABLE', w * 0.5, 31, w - 36);
        ctx.fillStyle = '#2B3038';
        ctx.font = 'bold 18px monospace';
        ctx.textAlign = 'left';
        const rows = ['100M  +0.0', '250M  +1.4', '400M  +3.2', '600M  +6.8'];
        for (let i = 0; i < rows.length; i++) {
            ctx.fillText(rows[i], 24, 76 + i * 36, w - 48);
        }
    }, { width: 256, height: 224, roughness: 0.82, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bunker_concrete;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
        if (matByName.mat_bunker_sandbag) matByName.mat_bunker_sandbag.color.set(p.sandbag);
        if (matByName.mat_bunker_wood) matByName.mat_bunker_wood.color.set(p.wood);
        if (matByName.mat_bunker_camo) matByName.mat_bunker_camo.color.set(p.camo);
        if (matByName.mat_tactical_glow) {
            matByName.mat_tactical_glow.color.set(aHex);
            setDayEmissive(matByName.mat_tactical_glow, aHex, 0.35);
            setNightEmissive(matByName.mat_tactical_glow, aHex, 1.65);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Fortified Concrete Wall Shell ----
    const sidePierW = (L.wallW - L.winW) * 0.5;
    const mainWallH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, mainWallH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(pierX, mainWallH * 0.5, 0);
        animGroup.add(pier);

        const dadoW = sidePierW - 0.012;
        const dado = makeMesh(`wall_dado_${tag}`, makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.036, 0.012, 1, smooth), matTrim);
        dado.position.set(sgn * (L.wallW * 0.5 - 0.010 - dadoW * 0.5), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(
            `wall_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.winH + 0.24, L.wallD + 0.042, 0.012, 1, smooth)),
            matTrim
        );
        pilaster.position.set(sgn * (L.winW * 0.5 + 0.065), L.sillY + L.winH * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();

    const lowerWall = markNamedPart(makeMesh(
        'wall_sill_body',
        makeRoundedBox(L.winW, L.sillY, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    lowerWall.position.set(0, L.sillY * 0.5, 0);
    animGroup.add(lowerWall);

    const centerDado = makeMesh('wall_dado_center', makeRoundedBox(L.winW - 0.012, L.dadoH, L.wallD + 0.036, 0.012, 1, smooth), matTrim);
    centerDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(centerDado);

    const winTopY = L.sillY + L.winH;
    const headerH = mainWallH - winTopY;
    const upperWall = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.winW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    upperWall.position.set(0, winTopY + headerH * 0.5, 0);
    animGroup.add(upperWall);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top-down coping blocks and drainage tie-downs (strictly inset within |x| <= 0.96)
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.042, L.wallD + 0.032, 0.010, 1, smooth));
    for (const [ci, cx] of [-0.66, 0.0, 0.66].entries()) {
        const cap = makeMesh(`cornice_coping_${ci + 1}`, copingGeo, matConcrete);
        cap.position.set(cx, L.wallH + 0.014, 0);
        animGroup.add(cap);
    }
    copingGeo.dispose();

    const tieGeo = new THREE.TorusGeometry(0.036, 0.010, 6, 12);
    for (const sgn of [-1, 1]) {
        const tie = makeMesh(`roof_tie_ring_${sgn > 0 ? 'l' : 'r'}`, tieGeo, matSteel);
        tie.position.set(sgn * 0.78, L.wallH + 0.022, -0.06);
        tie.rotation.x = Math.PI * 0.5;
        animGroup.add(tie);
    }
    tieGeo.dispose();

    // Concrete brow rain-hood & exterior sill ledge
    const browPts = [[-0.64, 0.0], [0.64, 0.0], [0.58, 0.14], [-0.58, 0.14]];
    const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.16, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    const browHood = markNamedPart(makeMesh('window_brow_hood', browGeo, matTrim));
    browHood.position.set(0, winTopY + 0.02, L.wallD * 0.5 + 0.06);
    animGroup.add(browHood);
    browGeo.dispose();

    const extSill = markNamedPart(makeMesh(
        'window_ext_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.14, 0.075, 0.16, 0.014, 2, smooth)),
        matTrim
    ));
    extSill.position.set(0, L.sillY - 0.02, L.wallD * 0.5 + 0.055);
    animGroup.add(extSill);

    // Subtle concrete relief blocks & tie-rod bolt recesses (inboard of |x| <= 0.85)
    const reliefSpecs = [
        [-0.78, 0.86, L.wallD * 0.5 + 0.005],
        [0.78, 1.88, L.wallD * 0.5 + 0.005],
        [-0.76, 2.24, -L.wallD * 0.5 - 0.005],
        [0.76, 0.84, -L.wallD * 0.5 - 0.005]
    ];
    const reliefGeo = makeRoundedBox(0.22, 0.11, 0.018, 0.006, 1, smooth);
    for (let i = 0; i < reliefSpecs.length; i++) {
        const blk = makeMesh(`concrete_relief_${i + 1}`, reliefGeo, matTrim);
        blk.position.set(reliefSpecs[i][0], reliefSpecs[i][1], reliefSpecs[i][2]);
        animGroup.add(blk);
    }
    reliefGeo.dispose();

    // ---- 2. Armored Steel Embrasure Frame & Blast Deflectors ----
    const embDepth = L.wallD + 0.032;
    const embBot = markNamedPart(makeMesh('embrasure_frame_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.winW, L.frameThick, embDepth, 0.008, 1, 2.6)), matSteel));
    embBot.position.set(0, L.sillY + L.frameThick * 0.5 - 0.006, 0);
    const embTop = markNamedPart(makeMesh('embrasure_frame_top', bakeConvexEdgeHighlight(makeRoundedBox(L.winW, L.frameThick, embDepth, 0.008, 1, 2.6)), matSteel));
    embTop.position.set(0, winTopY - L.frameThick * 0.5 + 0.006, 0);
    animGroup.add(embBot, embTop);

    const embSideH = L.winH - L.frameThick * 1.6;
    const embSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, embSideH, embDepth, 0.008, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.022, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = markNamedPart(makeMesh(`embrasure_frame_${tag}`, embSideGeo, matSteel));
        jamb.position.set(sgn * (L.winW * 0.5 - L.frameThick * 0.5 + 0.004), L.sillY + L.winH * 0.5, 0);
        animGroup.add(jamb);

        for (const [bi, by] of [L.sillY + 0.14, winTopY - 0.14].entries()) {
            const bolt = makeMesh(`embrasure_bolt_${tag}_${bi + 1}`, boltGeo, matBrass);
            bolt.position.set(sgn * (L.winW * 0.5 - 0.024), by, embDepth * 0.5 + 0.004);
            animGroup.add(bolt);
        }
    }
    embSideGeo.dispose();
    boltGeo.dispose();

    // ---- 3. Twin Hinged Armored Blast Shutters (door_l_pivot / door_r_pivot) ----
    const openRad = openAmount * 1.92;
    const leafW = (L.winW - L.frameThick * 1.6) * 0.5 - 0.008;
    const leafH = L.winH - L.frameThick * 1.5;
    const hingeY = L.sillY + L.winH * 0.5;
    const hingeZ = L.wallD * 0.5 + 0.032;

    const shutterSpecs = [
        { side: 'l', pivotName: 'door_l_pivot', xPivot: -(L.winW * 0.5 - L.frameThick * 0.6), dirX: 1, openRotY: -openRad, limits: [-125, 0] },
        { side: 'r', pivotName: 'door_r_pivot', xPivot: +(L.winW * 0.5 - L.frameThick * 0.6), dirX: -1, openRotY: +openRad, limits: [0, 125] }
    ];

    const knuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.085, 8);
    for (const s of shutterSpecs) {
        const pivot = markNamedPart(mountPivotAtLocal(s.pivotName, animGroup, [s.xPivot, hingeY, hingeZ], {
            role: 'shutter_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: s.limits },
            defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `shutter_${s.side}_offset`, { rot: [0, s.openRotY, 0] });

        const panel = markNamedPart(makeMesh(
            `shutter_panel_${s.side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, L.shutterThick, 0.008, 2, 2.5)),
            matSteel
        ));
        panel.position.set(s.dirX * (leafW * 0.5 + 0.006), 0, 0);
        off.add(panel);

        // Armor reinforcement bars + viewing slit frame on outer face
        for (const [ri, ry] of [-leafH * 0.30, leafH * 0.30].entries()) {
            const rib = makeMesh(`shutter_rib_${s.side}_${ri + 1}`, makeRoundedBox(leafW * 0.86, 0.056, 0.024, 0.006, 1, 2.6), matTrim);
            rib.position.set(s.dirX * (leafW * 0.5 + 0.006), ry, L.shutterThick * 0.5 + 0.006);
            off.add(rib);
        }

        const slitBezel = makeMesh(`shutter_slit_${s.side}`, makeRoundedBox(leafW * 0.52, 0.068, 0.026, 0.006, 1, 2.6), matBrass);
        slitBezel.position.set(s.dirX * (leafW * 0.52), 0.04, L.shutterThick * 0.5 + 0.008);
        off.add(slitBezel);

        const handle = makeMesh(`shutter_latch_${s.side}`, makeRoundedBox(0.036, 0.14, 0.048, 0.008, 1, 2.6), matBrass);
        handle.position.set(s.dirX * (leafW - 0.05), -0.02, -L.shutterThick * 0.5 - 0.014);
        off.add(handle);

        // Dual hinge knuckles bridging wall jamb to shutter leaf
        for (const [ki, ky] of [-leafH * 0.32, leafH * 0.32].entries()) {
            const knuckle = makeMesh(`shutter_knuckle_${s.side}_${ki + 1}`, knuckleGeo, matBrass);
            knuckle.position.set(0, ky, -0.006);
            pivot.add(knuckle);
        }
    }
    knuckleGeo.dispose();

    // ---- 4. Interior Sniper Station (-Z Back-3/4 Hero Polish) ----
    const shelfY = L.sillY - L.shelfThick * 0.5 + 0.012;
    const shelfZ = -L.wallD * 0.5 - L.shelfD * 0.5 + 0.02;
    const firingShelf = markNamedPart(makeMesh(
        'interior_firing_shelf',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.22, L.shelfThick, L.shelfD, 0.010, 2, smooth)),
        matWood
    ));
    firingShelf.position.set(0, shelfY, shelfZ);
    animGroup.add(firingShelf);

    const shelfEdgeTrim = makeMesh(
        'interior_shelf_trim',
        makeRoundedBox(L.winW + 0.23, L.shelfThick + 0.008, 0.028, 0.006, 1, 2.6),
        matSteel
    );
    shelfEdgeTrim.position.set(0, shelfY, shelfZ - L.shelfD * 0.5 + 0.008);
    animGroup.add(shelfEdgeTrim);

    // Diagonal steel gusset struts supporting the firing shelf
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.winW * 0.44);
        makeStrutBetween(
            `shelf_gusset_${tag}`,
            [sx, shelfY - 0.32, -L.wallD * 0.5 + 0.015],
            [sx, shelfY - 0.01, shelfZ - L.shelfD * 0.32],
            [0.022, 0.022],
            matSteel,
            { embed: 0.02, radialSeg: 8, parent: animGroup }
        );
    }

    // Heavy tactical ammo crate seated on right end of interior shelf
    const crateW = 0.28;
    const crateH = 0.16;
    const crateD = 0.16;
    const ammoCrate = markNamedPart(makeMesh(
        'interior_ammo_crate',
        bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.012, 2, 2.5)),
        matCamo
    ));
    ammoCrate.position.set(-0.40, L.sillY + crateH * 0.5 - 0.004, shelfZ + 0.02);
    ammoCrate.rotation.y = 0.14;
    animGroup.add(ammoCrate);

    const crateLid = makeMesh('ammo_crate_lid', makeRoundedBox(crateW + 0.016, 0.032, crateD + 0.016, 0.008, 1, 2.6), matSteel);
    crateLid.position.set(0, crateH * 0.5 + 0.006, 0);
    ammoCrate.add(crateLid);

    const crateClasp = makeMesh('ammo_crate_clasp', makeRoundedBox(0.044, 0.056, 0.024, 0.006, 1, 2.6), matBrass);
    crateClasp.position.set(0, crateH * 0.24, -crateD * 0.5 - 0.006);
    ammoCrate.add(crateClasp);

    // Interior recessed hooded bunker lamp above firing port
    const lampHood = markNamedPart(makeMesh(
        'interior_lamp_hood',
        makeRoundedBox(0.32, 0.085, 0.11, 0.012, 1, 2.6),
        matSteel
    ));
    lampHood.position.set(0, winTopY + 0.18, -L.wallD * 0.5 - 0.04);
    animGroup.add(lampHood);

    const lampBulb = makeMesh('interior_lamp_lens', makeRoundedBox(0.24, 0.034, 0.064, 0.010, 1, 2.4), matEmissive, false);
    lampBulb.position.set(0, winTopY + 0.135, -L.wallD * 0.5 - 0.042);
    animGroup.add(lampBulb);

    // ---- 5. Optional Sandbag Parapet (sandbagTier) ----
    if (sandbagTier) {
        const bagGeo = makeSmoothBlob(0.11, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 1.55, scaleY: 0.56, scaleZ: 0.92, seed: 41 });
        const row1X = [-0.36, 0.0, 0.36];
        for (let i = 0; i < row1X.length; i++) {
            const bag = makeMesh(`sandbag_ext_r1_${i + 1}`, bagGeo, matSandbag);
            bag.position.set(row1X[i], L.sillY + 0.052, L.wallD * 0.5 + 0.065);
            bag.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.06);
            animGroup.add(bag);
        }
        const row2X = [-0.22, 0.22];
        for (let i = 0; i < row2X.length; i++) {
            const bag = makeMesh(`sandbag_ext_r2_${i + 1}`, bagGeo, matSandbag);
            bag.position.set(row2X[i], L.sillY + 0.128, L.wallD * 0.5 + 0.052);
            bag.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.18, (rand() - 0.5) * 0.07);
            animGroup.add(bag);
        }
        // Interior rest sandbag cushion for rifle bipod
        const innerBag = markNamedPart(makeMesh('sandbag_bipod_rest', bagGeo, matSandbag));
        innerBag.position.set(0.06, L.sillY + 0.046, -0.10);
        innerBag.rotation.y = 0.08;
        animGroup.add(innerBag);
        bagGeo.dispose();
    }

    // ---- 6. Optional Tactical Spotting Rig, Camo Glint-Visor & Status Beacon (hasTacticalRig) ----
    if (hasTacticalRig) {
        // Exterior camo sunshade / glint-blocker frame above brow hood
        const visorZ = L.wallD * 0.5 + 0.19;
        const visorY = winTopY + 0.10;
        const camoCanopy = markNamedPart(makeMesh(
            'tactical_camo_visor',
            makeRoundedBox(L.winW + 0.12, 0.032, 0.24, 0.008, 1, 2.4),
            matCamo
        ));
        camoCanopy.position.set(0, visorY, visorZ);
        camoCanopy.rotation.x = 0.24;
        animGroup.add(camoCanopy);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `visor_strut_${tag}`,
                [sgn * 0.54, winTopY + 0.24, L.wallD * 0.5 - 0.01],
                [sgn * 0.54, visorY - 0.01, visorZ + 0.07],
                [0.015, 0.015],
                matSteel,
                { embed: 0.018, radialSeg: 8, parent: animGroup }
            );
        }

        // Exterior caged sector status beacon on upper-left pier
        const beaconBase = markNamedPart(makeMesh('tactical_beacon_base', makeRoundedBox(0.11, 0.12, 0.08, 0.012, 1, 2.6), matSteel));
        beaconBase.position.set(0.76, winTopY + 0.22, L.wallD * 0.5 + 0.03);
        animGroup.add(beaconBase);

        const beaconLensGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.036, 0.045], [0.022, 0.068], [0, 0.072]], 12);
        beaconLensGeo.rotateX(Math.PI * 0.5);
        const beaconLens = makeMesh('tactical_beacon_lens', beaconLensGeo, matEmissive, false);
        beaconLens.position.set(0.76, winTopY + 0.22, L.wallD * 0.5 + 0.062);
        animGroup.add(beaconLens);
        beaconLensGeo.dispose();

        // Interior spotting scope on mini tripod on left side of firing shelf
        const scopeBaseX = 0.42;
        const scopeBaseZ = shelfZ + 0.03;
        const scopeHubY = L.sillY + 0.18;
        const scopeHub = markNamedPart(makeMesh('spotting_scope_hub', makeRoundedBox(0.06, 0.04, 0.06, 0.010, 1, 2.6), matSteel));
        scopeHub.position.set(scopeBaseX, scopeHubY, scopeBaseZ);
        animGroup.add(scopeHub);

        const tripodFeet = [
            [scopeBaseX - 0.07, L.sillY + 0.005, scopeBaseZ - 0.05],
            [scopeBaseX + 0.07, L.sillY + 0.005, scopeBaseZ - 0.05],
            [scopeBaseX, L.sillY + 0.005, scopeBaseZ + 0.07]
        ];
        for (let i = 0; i < tripodFeet.length; i++) {
            makeStrutBetween(
                `scope_leg_${i + 1}`,
                [scopeBaseX, scopeHubY - 0.01, scopeBaseZ],
                tripodFeet[i],
                [0.010, 0.008],
                matSteel,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }

        const scopeTubeGeo = makeLatheProfile([
            [0, -0.14], [0.022, -0.14], [0.024, -0.06], [0.034, 0.08], [0.042, 0.15], [0, 0.15]
        ], 14);
        scopeTubeGeo.rotateX(Math.PI * 0.5);
        const scopeTube = markNamedPart(makeMesh('spotting_scope_body', scopeTubeGeo, matBrass));
        scopeTube.position.set(scopeBaseX, scopeHubY + 0.046, scopeBaseZ + 0.02);
        scopeTube.rotation.y = -0.18;
        animGroup.add(scopeTube);
        scopeTubeGeo.dispose();

        const rLens = 0.034;
        const lensGeo = new THREE.CylinderGeometry(rLens, rLens, 0.012, 12);
        lensGeo.rotateX(Math.PI * 0.5);
        const scopeLens = makeMesh('spotting_scope_lens', lensGeo, matGlass, false);
        scopeLens.position.set(0, 0, 0.148);
        scopeTube.add(scopeLens);
        lensGeo.dispose();
    }

    // ---- 7. Surface Decals (Unobstructed Outer & Interior Concrete Faces) ----
    mountSurfaceDecal('decal_nest_stencil', lowerWall, matStencilFront, [0.46, 0.32], {
        face: '+z',
        surfaceOffset: 0.005,
        offsetUV: [0, 0.14],
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_interior_range_card', lowerWall, matRangeCard, [0.34, 0.28], {
        face: '-z',
        surfaceOffset: 0.005,
        offsetUV: [0.32, 0.08],
        conformToSurface: 'auto'
    });

    // ---- 8. Standard Sockets & Open-Embrasure Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + (sandbagTier ? 0.11 : 0.02), -0.14], [0, 0, 0], {
        accepts: ['weapon_ranged', 'prop_small', 'tool']
    });
    addSocket('wall_mount', animGroup, [0, winTopY + 0.22, L.wallD * 0.5 + 0.04], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_pier_left',
        type: 'box',
        parentNode: animGroup,
        center: [L.wallW * 0.5 - sidePierW * 0.5, L.wallH * 0.5, 0],
        halfExtents: [sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_right',
        type: 'box',
        parentNode: animGroup,
        center: [-(L.wallW * 0.5 - sidePierW * 0.5), L.wallH * 0.5, 0],
        halfExtents: [sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_sill_lower',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.sillY * 0.5, 0],
        halfExtents: [L.winW * 0.5, L.sillY * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_header_upper',
        type: 'box',
        parentNode: animGroup,
        center: [0, winTopY + (L.wallH - winTopY) * 0.5, 0],
        halfExtents: [L.winW * 0.5, (L.wallH - winTopY) * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });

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