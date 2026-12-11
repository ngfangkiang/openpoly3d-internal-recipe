// Asset: modular_concrete_wall_pillar | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked modular precast concrete wall with central reinforced structural pillar,
// stepped dado/coping cornice, recessed dual-face bays, selectable buttress/rib profiles, and optional conduit lamp.

export const meta = {
    id: 'modular_concrete_wall_pillar',
    name: 'Modular Concrete Wall Pillar',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'load_bearing_pillar'],
    sceneTags: ['concrete', 'wall', 'pillar', 'modular', 'industrial', 'brutalist', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'raw_brutalist', options: ['raw_brutalist', 'industrial_hazard', 'clean_civic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        pillarProfile: { type: 'select', group: 'structure', default: 'buttressed', options: ['standard', 'buttressed', 'ribbed'] },
        hasConduitAndLamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Brutalist Buttressed Pillar',
            values: { colorway: 'raw_brutalist', accentColor: '', wallHeight: 3.0, pillarProfile: 'buttressed', hasConduitAndLamp: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Clean Civic Wall',
            values: { colorway: 'clean_civic', accentColor: '', wallHeight: 2.6, pillarProfile: 'standard', hasConduitAndLamp: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Hazard Ribbed Pillar',
            values: { colorway: 'industrial_hazard', accentColor: '', wallHeight: 3.4, pillarProfile: 'ribbed', hasConduitAndLamp: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Bulkhead Pillar',
            values: { colorway: 'raw_brutalist', accentColor: '#FF9E2C', wallHeight: 3.0, pillarProfile: 'ribbed', hasConduitAndLamp: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Hazard Buttressed Bare',
            values: { colorway: 'industrial_hazard', accentColor: '#00E5FF', wallHeight: 3.2, pillarProfile: 'buttressed', hasConduitAndLamp: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_concrete_wall_blank', 'modular_concrete_wall_window', 'modular_concrete_corner_pillar', 'modular_industrial_blast_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['raw_brutalist', 'industrial_hazard', 'clean_civic'], 'raw_brutalist');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const pillarProfile = pick(options.pillarProfile, ['standard', 'buttressed', 'ribbed'], 'buttressed');
    const hasConduitAndLamp = options.hasConduitAndLamp !== undefined ? Boolean(options.hasConduitAndLamp) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, pillarProfile, hasConduitAndLamp, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        raw_brutalist: { concrete: '#8A9098', trim: '#5E656E', steel: '#3A414A', accent: '#D4A24C', glow: '#FF9E2C', badgeBg: '#2E333B', badgeFg: '#E6ECF2' },
        industrial_hazard: { concrete: '#7A8189', trim: '#4F565E', steel: '#333942', accent: '#E09F24', glow: '#FF9E2C', badgeBg: '#D89218', badgeFg: '#1D2126' },
        clean_civic: { concrete: '#B8BFC7', trim: '#828B96', steel: '#4B5563', accent: '#3B7DD8', glow: '#00E5FF', badgeBg: '#2B3A4E', badgeFg: '#F1F5F9' }
    };
    const pal = PALETTES[colorway] || PALETTES.raw_brutalist;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH: 0.44,
        corniceH: 0.22,
        pillarW: 0.44,
        pillarD: 0.48,
        plinthH: 0.52,
        plinthW: 0.54,
        plinthD: 0.56,
        capH: 0.28,
        capW: 0.54,
        capD: 0.56,
        bayCenterX: 0.61,
        bayPanelW: 0.56,
        bayPanelD: 0.07,
        bayRecessD: 0.036,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const coreH = L.wallH - L.dadoH - L.corniceH;
    const shaftH = L.wallH - L.plinthH - L.capH;
    const shaftMidY = L.plinthH + shaftH * 0.5;
    const rBolt = 0.018;
    const rPipe = 0.016;
    const rLamp = 0.068;

    const matConcrete = makeMat('mat_concrete_main', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.35,
        weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_concrete_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.83, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.3,
        weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', normalScale: 0.22
    });
    const matAccent = makeMat('mat_accent_band', 'secondary_trim', {
        color: pal.accent, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.65
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lamp_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_pillar_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        ctx.fillStyle = pal.accent;
        for (let i = 0; i < 6; i++) {
            const x0 = 28 + i * 76;
            ctx.beginPath();
            ctx.moveTo(x0, h - 54);
            ctx.lineTo(x0 + 34, h - 54);
            ctx.lineTo(x0 + 52, h - 26);
            ctx.lineTo(x0 + 18, h - 26);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = pal.badgeFg;
        ctx.font = 'bold 56px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // P-2M', w * 0.5, h * 0.36, w - 68);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('REINFORCED LOAD 40T', w * 0.5, h * 0.62, w - 68);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.raw_brutalist;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_concrete_main) matByName.mat_concrete_main.color.set(p.concrete);
        if (matByName.mat_concrete_trim) matByName.mat_concrete_trim.color.set(p.trim);
        if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
        if (matByName.mat_accent_band) matByName.mat_accent_band.color.set(p.accent);
        if (matByName.mat_lamp_core) {
            matByName.mat_lamp_core.color.set(g);
            setDayEmissive(matByName.mat_lamp_core, g, 0.25);
            setNightEmissive(matByName.mat_lamp_core, g, 1.65);
        }
    });

    // Primary 2.000m flush-mating wall structure (flatAxes: ['x'] guarantees zero V-groove seams)
    const wallDado = markNamedPart(makeMesh(
        'wall_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    wallDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(wallDado);

    const wallCore = markNamedPart(makeMesh(
        'wall_core',
        makeRoundedBox(L.wallW, coreH, L.wallD, 0.010, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    wallCore.position.set(0, L.dadoH + coreH * 0.5, 0);
    animGroup.add(wallCore);

    const wallCornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    wallCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(wallCornice);

    // Central Reinforced Concrete Pillar (Plinth -> Shaft -> Capital)
    const pillarBase = markNamedPart(makeMesh(
        'pillar_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018, 2, L.smooth)),
        matTrim
    ));
    pillarBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(pillarBase);

    const pillarShaft = markNamedPart(makeMesh(
        'pillar_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, shaftH, L.pillarD, 0.016, 2, L.smooth)),
        matConcrete
    ));
    pillarShaft.position.set(0, shaftMidY, 0);
    animGroup.add(pillarShaft);

    const pillarCap = markNamedPart(makeMesh(
        'pillar_capital',
        bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.018, 2, L.smooth)),
        matTrim
    ));
    pillarCap.position.set(0, L.wallH - L.capH * 0.5, 0);
    animGroup.add(pillarCap);

    // Steel structural seating collars at plinth-to-shaft and shaft-to-capital joints
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.044, 0.068, L.pillarD + 0.044, 0.010, 1, 2.6));
    const botCollar = markNamedPart(makeMesh('pillar_steel_collar_bot', collarGeo, matSteel));
    botCollar.position.set(0, L.plinthH + 0.034, 0);
    const topCollar = markNamedPart(makeMesh('pillar_steel_collar_top', collarGeo, matSteel));
    topCollar.position.set(0, L.wallH - L.capH - 0.034, 0);
    animGroup.add(botCollar, topCollar);
    collarGeo.dispose();

    // Vertical steel corner angle guards on all 4 corners of the pillar shaft
    const guardH = shaftH - 0.14;
    const guardGeo = makeRoundedBox(0.038, guardH, 0.038, 0.008, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const guard = makeMesh(`pillar_edge_guard_${tag}`, guardGeo, matSteel);
            guard.position.set(sx * (L.pillarW * 0.5 - 0.004), shaftMidY, sz * (L.pillarD * 0.5 - 0.004));
            animGroup.add(guard);
        }
    }
    guardGeo.dispose();

    // Recessed architectural concrete wall bays on BOTH front (+Z) and back (-Z)
    const bayH = Math.max(1.2, coreH - 0.34);
    const bayGeo = makeRecessedPanel(L.bayPanelW, bayH, L.bayPanelD, 0.055, L.bayRecessD, 0.008);
    const bayZOff = L.wallD * 0.5 + L.bayPanelD * 0.5 - 0.012;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const bay = markNamedPart(makeMesh(`bay_panel_${tag}`, bayGeo, matTrim));
            bay.position.set(sx * L.bayCenterX, L.dadoH + coreH * 0.5, sz * bayZOff);
            if (sz < 0) bay.rotation.y = Math.PI;
            animGroup.add(bay);
        }
    }
    bayGeo.dispose();

    // Formwork steel tie-rod medallions inset inside front & back wall bays
    const plugGeo = new THREE.CylinderGeometry(0.028, 0.032, 0.018, 8);
    plugGeo.rotateX(Math.PI * 0.5);
    const plugZ = L.wallD * 0.5 + L.bayPanelD - L.bayRecessD - 0.012;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const plug = makeMesh(`formwork_plug_${tag}`, plugGeo, matSteel);
            plug.position.set(sx * L.bayCenterX, L.dadoH + coreH * 0.5, sz * plugZ);
            animGroup.add(plug);
        }
    }
    plugGeo.dispose();

    // Chunky hex anchor bolts securing the pillar base plinth (front & back)
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.036, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const bolt = makeMesh(`anchor_bolt_${tag}`, boltGeo, matSteel);
            bolt.position.set(sx * 0.17, L.plinthH * 0.48, sz * (L.plinthD * 0.5 + 0.008));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Top-down crane lifting lugs + alignment blocks (strictly inboard of x = ±0.92)
    const lugGeo = makeRoundedBox(0.08, 0.048, 0.08, 0.012, 1, 2.4);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`top_lift_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matSteel);
        lug.position.set(sx * 0.64, L.wallH + 0.014, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Structural Profile Variations (adds/removes distinct silhouette meshes)
    if (pillarProfile === 'buttressed') {
        const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0.0, 0.0], [0.18, 0.0], [0.18, 0.14], [0.03, 0.56], [0.0, 0.56]],
            0.22, 0.012, { axis: 'x', cornerRadius: 0.012 }
        ));
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0.0, 0.0], [0.16, 0.0], [0.16, 0.24], [0.0, 0.34]],
            0.26, 0.010, { axis: 'x', cornerRadius: 0.010 }
        ));
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const buttress = markNamedPart(makeMesh(`pillar_buttress_${tag}`, buttressGeo, matTrim));
            buttress.position.set(0, L.plinthH - 0.04, sz * (L.pillarD * 0.5 - 0.01));
            if (sz < 0) buttress.rotation.y = Math.PI;
            animGroup.add(buttress);

            const corbel = markNamedPart(makeMesh(`pillar_corbel_${tag}`, corbelGeo, matTrim));
            corbel.position.set(0, L.wallH - L.capH - 0.32, sz * (L.pillarD * 0.5 - 0.01));
            if (sz < 0) corbel.rotation.y = Math.PI;
            animGroup.add(corbel);
        }
        buttressGeo.dispose();
        corbelGeo.dispose();
    } else if (pillarProfile === 'ribbed') {
        const ribH = shaftH - 0.18;
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, ribH, 0.068, 0.008, 1, 2.6));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
                const rib = makeMesh(`pillar_steel_rib_${tag}`, ribGeo, matSteel);
                rib.position.set(sx * 0.11, shaftMidY, sz * (L.pillarD * 0.5 + 0.022));
                animGroup.add(rib);
            }
        }
        ribGeo.dispose();

        const bandGeo = makeRoundedBox(L.pillarW + 0.06, 0.056, L.pillarD + 0.088, 0.008, 1, 2.6);
        for (const [bi, frac] of [[1, 0.28], [2, 0.72]]) {
            const band = markNamedPart(makeMesh(`pillar_seismic_band_${bi}`, bandGeo, matAccent));
            band.position.set(0, L.plinthH + shaftH * frac, 0);
            animGroup.add(band);
        }
        bandGeo.dispose();
    } else {
        const midBand = markNamedPart(makeMesh(
            'pillar_collar_mid',
            makeRoundedBox(L.pillarW + 0.036, 0.064, L.pillarD + 0.036, 0.010, 1, 2.6),
            matAccent
        ));
        midBand.position.set(0, L.plinthH + shaftH * 0.24, 0);
        animGroup.add(midBand);
    }

    // Optional Steel Electrical Conduit, Junction Boxes & Bulkhead Safety Lamp
    if (hasConduitAndLamp) {
        const lampY = L.wallH - L.capH - 0.36;
        const lampZ = L.pillarD * 0.5 + 0.024;

        const lampHousing = markNamedPart(makeMesh(
            'bulkhead_lamp_base',
            makeRoundedBox(0.16, 0.22, 0.068, 0.018, 2, 2.4),
            matSteel
        ));
        lampHousing.position.set(0, lampY, lampZ);
        animGroup.add(lampHousing);

        const lampCore = markNamedPart(makeMesh(
            'bulkhead_lamp_core',
            makeRoundedBox(0.086, 0.125, 0.042, 0.018, 2, 2.4),
            matGlow,
            false
        ));
        lampCore.position.set(0, lampY, lampZ + 0.024);
        animGroup.add(lampCore);

        const lampGlass = markNamedPart(makeMesh(
            'bulkhead_lamp_glass',
            makeRoundedBox(0.115, 0.165, 0.058, 0.024, 2, 2.3),
            matGlass,
            false
        ));
        lampGlass.position.set(0, lampY, lampZ + 0.032);
        animGroup.add(lampGlass);

        const cageBarGeo = makeRoundedBox(0.145, 0.016, 0.016, 0.004, 1, 2.4);
        for (const [ci, cy] of [[1, -0.048], [2, 0.0], [3, 0.048]]) {
            const bar = makeMesh(`bulkhead_cage_bar_${ci}`, cageBarGeo, matSteel);
            bar.position.set(0, lampY + cy, lampZ + 0.066);
            animGroup.add(bar);
        }
        cageBarGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'conduit_junction_box',
            makeRoundedBox(0.11, 0.14, 0.08, 0.012, 1, 2.5),
            matSteel
        ));
        jBox.position.set(L.pillarW * 0.5 + 0.036, L.plinthH + 0.42, 0.06);
        animGroup.add(jBox);

        const pipePts = [
            [L.pillarW * 0.5 + 0.036, L.plinthH + 0.48, 0.06],
            [L.pillarW * 0.5 + 0.036, lampY + 0.02, 0.06],
            [L.pillarW * 0.5 + 0.036, lampY + 0.02, lampZ],
            [0.06, lampY + 0.02, lampZ]
        ];
        const conduitPipe = markNamedPart(makeMesh(
            'conduit_pipe_run',
            makeTaperedTube(pipePts, rPipe, 18, 8, { capEnds: true }),
            matSteel
        ));
        animGroup.add(conduitPipe);

        const rearBox = makeMesh(
            'rear_service_box',
            makeRoundedBox(0.18, 0.24, 0.075, 0.014, 1, 2.5),
            matSteel
        );
        rearBox.position.set(0, L.plinthH + shaftH * 0.52, -(L.pillarD * 0.5 + 0.024));
        animGroup.add(rearBox);
    }

    // Surface Stencil Decal on unobstructed front pillar shaft face
    mountSurfaceDecal('pillar_stencil_decal', pillarShaft, matStencilDecal, [0.34, 0.17], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.06],
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Mandatory 2m Modular Kit Sockets & Stack Socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });

    // Analytical Physics Colliders (1–6 budget)
    addAutoCollider([wallDado, wallCore, wallCornice], { name: 'col_wall_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pillarBase, pillarShaft, pillarCap], { name: 'col_pillar_core', type: 'box', parentNode: animGroup, layer: 'architecture' });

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