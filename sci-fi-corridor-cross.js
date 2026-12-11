// Asset: sci_fi_corridor_cross | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'sci_fi_corridor_cross',
    name: 'Modular Sci-Fi Corridor Cross',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'four_way_corridor', 'tiling_architecture'],
    sceneTags: ['scifi', 'corridor', 'cross', 'intersection', 'modular', 'station', 'interior'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_slate', 'deep_space_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        roofStyle: { type: 'select', group: 'structure', default: 'ribbed_arch', options: ['ribbed_arch', 'glass_skylight', 'open_frame'] },
        hasFloorGrate: { type: 'boolean', group: 'structure', default: true },
        hasWallConduits: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Cross Hub',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.8, roofStyle: 'ribbed_arch', hasFloorGrate: true, hasWallConduits: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open-Top Junction',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.4, roofStyle: 'open_frame', hasFloorGrate: false, hasWallConduits: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Skylight Atrium',
            values: { colorway: 'industrial_slate', accentColor: '', wallHeight: 3.2, roofStyle: 'glass_skylight', hasFloorGrate: true, hasWallConduits: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Emergency Deck',
            values: { colorway: 'deep_space_amber', accentColor: '#FF9E2C', wallHeight: 2.8, roofStyle: 'ribbed_arch', hasFloorGrate: true, hasWallConduits: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Industrial Open Rig',
            values: { colorway: 'industrial_slate', accentColor: '#00E5FF', wallHeight: 3.0, roofStyle: 'open_frame', hasFloorGrate: true, hasWallConduits: true, nightMode: false }
        }
    },
    relatedAssets: ['sci_fi_corridor_straight', 'sci_fi_corridor_corner', 'sci_fi_blast_door_wall', 'sci_fi_corridor_t_junction'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_slate', 'deep_space_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.2, 2.8);
    const roofStyle = pick(options.roofStyle, ['ribbed_arch', 'glass_skylight', 'open_frame'], 'ribbed_arch');
    const hasFloorGrate = options.hasFloorGrate !== undefined ? Boolean(options.hasFloorGrate) : true;
    const hasWallConduits = options.hasWallConduits !== undefined ? Boolean(options.hasWallConduits) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, roofStyle, hasFloorGrate, hasWallConduits, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#DCE4EC',
            deck: '#49525E',
            trim: '#353C46',
            metal: '#A6B4C2',
            hazard: '#E5A124',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        industrial_slate: {
            hull: '#687382',
            deck: '#3A414A',
            trim: '#2A3038',
            metal: '#96A4B2',
            hazard: '#E0911E',
            glass: '#7CC6E8',
            glow: '#38D6FF'
        },
        deep_space_amber: {
            hull: '#505662',
            deck: '#2E333B',
            trim: '#232830',
            metal: '#8A94A0',
            hazard: '#D97B29',
            glass: '#92C7DC',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        wallH: wallHeight,
        floorH: 0.14,
        ceilH: 0.22,
        cornerW: 0.36,
        passageW: 1.28,
        dadoH: 0.34,
        archDropH: 0.32,
        rHub: 0.34,
        rPipe: 0.024,
        rCollar: 0.036,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matHull = makeMat('mat_corridor_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.54,
        metalness: 0.08,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matDeck = makeMat('mat_corridor_deck', 'stone_mineral', {
        color: pal.deck,
        roughness: 0.86,
        metalness: 0.04,
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_corridor_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.50,
        metalness: 0.26,
        hdrMetalness: 0.55,
        aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_corridor_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        aoYRange: [0, L.wallH]
    });
    const matHazard = makeMat('mat_corridor_hazard', 'cloth_accent', {
        color: pal.hazard,
        roughness: 0.44,
        metalness: 0.10,
        aoYRange: [0, L.wallH]
    });
    const matGlass = makeMat('mat_corridor_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.18,
        transparent: true,
        opacity: 0.40,
        depthWrite: false
    });
    const matGlow = makeMat('mat_corridor_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecalPanel = makeCanvasDecal('mat_decal_sector_panel', (ctx, w, h) => {
        ctx.fillStyle = '#1E252E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(22, 22, w - 44, 24);
        ctx.fillStyle = '#1A1F26';
        ctx.font = 'bold 18px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04 // CROSS HUB', w * 0.5, 34, w - 60);
        ctx.fillStyle = '#E8F2FC';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('JUNCTION X-4', w * 0.5, 112, w - 56);
        ctx.fillStyle = glowHex;
        for (let i = 0; i < 6; i++) {
            const barH = 18 + ((i * 19) % 38);
            ctx.fillRect(46 + i * 28, 214 - barH, 18, barH);
        }
        ctx.fillStyle = '#9FB3C8';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('ATMOS: 101.3 kPa', 236, 180, w - 260);
        ctx.fillText('LOCK: STANDBY', 236, 210, w - 260);
    }, {
        width: 512,
        height: 256,
        roughness: 0.32,
        metalness: 0.08,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    const matDecalFloor = makeCanvasDecal('mat_decal_floor_hub', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B323C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(i * Math.PI * 0.5);
            ctx.fillStyle = pal.hazard;
            ctx.beginPath();
            ctx.moveTo(0, -w * 0.36);
            ctx.lineTo(22, -w * 0.25);
            ctx.lineTo(-22, -w * 0.25);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#DCE6F0';
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HUB-04', cx, cy, w * 0.48);
    }, {
        width: 512,
        height: 512,
        roughness: 0.62,
        metalness: 0.10,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.28,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_corridor_hull) matByName.mat_corridor_hull.color.set(p.hull);
        if (matByName.mat_corridor_deck) matByName.mat_corridor_deck.color.set(p.deck);
        if (matByName.mat_corridor_trim) matByName.mat_corridor_trim.color.set(p.trim);
        if (matByName.mat_corridor_metal) matByName.mat_corridor_metal.color.set(p.metal);
        if (matByName.mat_corridor_hazard) matByName.mat_corridor_hazard.color.set(p.hazard);
        if (matByName.mat_corridor_glass) matByName.mat_corridor_glass.color.set(p.glass);
        if (matByName.mat_corridor_glow) {
            matByName.mat_corridor_glow.color.set(g);
            setDayEmissive(matByName.mat_corridor_glow, g, 0.35);
            setNightEmissive(matByName.mat_corridor_glow, g, 1.55);
        }
        if (matByName.mat_decal_sector_panel) {
            setDayEmissive(matByName.mat_decal_sector_panel, g, 0.14);
            setNightEmissive(matByName.mat_decal_sector_panel, g, 0.45);
        }
        if (matByName.mat_decal_floor_hub) {
            setDayEmissive(matByName.mat_decal_floor_hub, g, 0.08);
            setNightEmissive(matByName.mat_decal_floor_hub, g, 0.28);
        }
    });

    // 1. Primary Floor Deck (Exact 2.000m x 2.000m flat mating faces)
    const floorBase = markNamedPart(makeMesh(
        'corridor_floor_base',
        makeRoundedBox(L.tileW, L.floorH, L.tileD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matDeck
    ));
    floorBase.position.set(0, L.floorH * 0.5, 0);
    animGroup.add(floorBase);

    // 4 Cardinal walkway deck plates + threshold trim strips
    const runnerLen = 0.62;
    const runnerW = 0.92;
    const runnerGeoX = makeRoundedBox(runnerLen, 0.016, runnerW, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const runnerGeoZ = makeRoundedBox(runnerW, 0.016, runnerLen, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const threshGeoX = makeRoundedBox(0.055, 0.022, L.passageW - 0.08, 0.006, 1, 2.5);
    const threshGeoZ = makeRoundedBox(L.passageW - 0.08, 0.022, 0.055, 0.006, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tagX = sgn > 0 ? 'pos_x' : 'neg_x';
        const rx = makeMesh(`floor_walkway_${tagX}`, runnerGeoX, matTrim);
        rx.position.set(sgn * (1.0 - runnerLen * 0.5), L.floorH + 0.008, 0);
        animGroup.add(rx);

        const tx = makeMesh(`floor_threshold_${tagX}`, threshGeoX, matHazard);
        tx.position.set(sgn * 0.94, L.floorH + 0.011, 0);
        animGroup.add(tx);

        const tagZ = sgn > 0 ? 'pos_z' : 'neg_z';
        const rz = makeMesh(`floor_walkway_${tagZ}`, runnerGeoZ, matTrim);
        rz.position.set(0, L.floorH + 0.008, sgn * (1.0 - runnerLen * 0.5));
        animGroup.add(rz);

        const tz = makeMesh(`floor_threshold_${tagZ}`, threshGeoZ, matHazard);
        tz.position.set(0, L.floorH + 0.011, sgn * 0.94);
        animGroup.add(tz);
    }
    runnerGeoX.dispose();
    runnerGeoZ.dispose();
    threshGeoX.dispose();
    threshGeoZ.dispose();

    // Central intersection hub plate or recessed grate assembly
    if (hasFloorGrate) {
        const grateFrame = markNamedPart(makeMesh(
            'floor_center_grate_frame',
            makeRecessedPanel(0.76, 0.036, 0.76, 0.075, 0.026, 0.008, { upAxis: '+y' }),
            matMetal
        ));
        grateFrame.position.set(0, L.floorH + 0.018, 0);
        animGroup.add(grateFrame);

        const coreGlow = markNamedPart(makeMesh(
            'floor_sub_conduit_glow',
            makeRoundedBox(0.54, 0.010, 0.54, 0.004, 1, 2.4),
            matGlow,
            false
        ));
        coreGlow.position.set(0, L.floorH + 0.015, 0);
        animGroup.add(coreGlow);

        const barGeo = makeRoundedBox(0.60, 0.012, 0.026, 0.004, 1, 2.4);
        for (let i = -2; i <= 2; i++) {
            const bar = makeMesh(`floor_grate_bar_${i + 3}`, barGeo, matMetal);
            bar.position.set(0, L.floorH + 0.028, i * 0.115);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const hubCapGeo = makeLatheProfile([
            [0, 0],
            [0.21, 0],
            [0.21, 0.016],
            [0.19, 0.024],
            [0, 0.024]
        ], 16);
        const hubCap = markNamedPart(makeMesh('floor_hub_medallion', hubCapGeo, matTrim));
        hubCap.position.set(0, L.floorH + 0.024, 0);
        animGroup.add(hubCap);
        hubCapGeo.dispose();

        mountSurfaceDecal('decal_floor_hub', hubCap, matDecalFloor, [0.34, 0.34], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045,
            parent: animGroup
        });
    } else {
        const hubPlateGeo = makeLatheProfile([
            [0, 0],
            [L.rHub, 0],
            [L.rHub, 0.016],
            [L.rHub - 0.024, 0.026],
            [0, 0.026]
        ], 16);
        const hubPlate = markNamedPart(makeMesh('floor_center_hub_plate', hubPlateGeo, matTrim));
        hubPlate.position.set(0, L.floorH, 0);
        animGroup.add(hubPlate);
        hubPlateGeo.dispose();

        mountSurfaceDecal('decal_floor_hub', hubPlate, matDecalFloor, [0.54, 0.54], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045,
            parent: animGroup
        });
    }

    // 2. Four Structural Corner Bulkheads (Shafts, Dado, 45-deg Chamfered Tech Faces, Haunches, Light Strips)
    const shaftH = L.wallH - L.floorH - L.ceilH;
    const shaftMidY = L.floorH + shaftH * 0.5;
    const cornerOffset = 1.0 - L.cornerW * 0.5;

    const pierGeo = makeRoundedBox(L.cornerW, shaftH, L.cornerW, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const dadoGeo = makeRoundedBox(L.cornerW + 0.016, L.dadoH, L.cornerW + 0.016, 0.010, 1, 2.5);
    const chamferGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, shaftH - 0.08, 0.08, 0.012, 2, 2.4));
    const recessGeo = makeRecessedPanel(0.28, 0.52, 0.048, 0.036, 0.030, 0.008, { upAxis: '+z' });
    const lightStripGeo = makeRoundedBox(0.028, shaftH - 0.44, 0.024, 0.006, 1, 2.4);
    const haunchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.14, 0.0],
        [0.14, 0.0],
        [0.14, -L.archDropH],
        [-0.04, -L.archDropH],
        [-0.14, -0.10]
    ], 0.14, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const collarGeo = makeLatheProfile([
        [0, -0.022],
        [L.rCollar, -0.022],
        [L.rCollar, 0.022],
        [0, 0.022]
    ], 10);

    const corners = [
        { tag: 'fl', sx: -1, sz: 1, rotY: Math.PI * 0.75 },
        { tag: 'fr', sx: 1, sz: 1, rotY: -Math.PI * 0.75 },
        { tag: 'bl', sx: -1, sz: -1, rotY: Math.PI * 0.25 },
        { tag: 'br', sx: 1, sz: -1, rotY: -Math.PI * 0.25 }
    ];

    for (const c of corners) {
        const px = c.sx * cornerOffset;
        const pz = c.sz * cornerOffset;

        const pier = markNamedPart(makeMesh(`corner_pier_${c.tag}`, pierGeo, matHull));
        pier.position.set(px, shaftMidY, pz);
        animGroup.add(pier);

        // Inset dado strictly inside |x| <= 0.996, |z| <= 0.996 so adjacent tiles never Z-fight
        const dado = makeMesh(`corner_dado_${c.tag}`, dadoGeo, matTrim);
        dado.position.set(c.sx * (1.0 - (L.cornerW + 0.016) * 0.5 - 0.004), L.floorH + L.dadoH * 0.5, c.sz * (1.0 - (L.cornerW + 0.016) * 0.5 - 0.004));
        animGroup.add(dado);

        const chamfer = markNamedPart(makeMesh(`corner_chamfer_${c.tag}`, chamferGeo, matHull));
        chamfer.position.set(c.sx * 0.65, shaftMidY, c.sz * 0.65);
        chamfer.rotation.y = c.rotY;
        animGroup.add(chamfer);

        const nx = Math.sin(c.rotY);
        const nz = Math.cos(c.rotY);

        const techBay = makeMesh(`corner_tech_bay_${c.tag}`, recessGeo, matTrim);
        techBay.position.set(c.sx * 0.65 + nx * 0.044, L.floorH + 0.76, c.sz * 0.65 + nz * 0.044);
        techBay.rotation.y = c.rotY;
        animGroup.add(techBay);

        mountSurfaceDecal(`decal_panel_${c.tag}`, chamfer, matDecalPanel, [0.28, 0.14], {
            face: '+z',
            surfaceOffset: 0.0045,
            offsetUV: [0, 0.34],
            parent: animGroup
        });

        const strip = makeMesh(`corner_light_strip_${c.tag}`, lightStripGeo, matGlow, false);
        strip.position.set(c.sx * 0.615, shaftMidY, c.sz * 0.615);
        strip.rotation.y = c.rotY;
        animGroup.add(strip);

        // Arch haunches on X and Z portals
        const haunchZ = makeMesh(`arch_haunch_z_${c.tag}`, haunchGeo, matTrim);
        haunchZ.position.set(c.sx * 0.58, L.wallH - L.ceilH, c.sz * 0.86);
        haunchZ.rotation.y = c.sx > 0 ? 0 : Math.PI;
        animGroup.add(haunchZ);

        const haunchX = makeMesh(`arch_haunch_x_${c.tag}`, haunchGeo, matTrim);
        haunchX.position.set(c.sx * 0.86, L.wallH - L.ceilH, c.sz * 0.58);
        haunchX.rotation.y = c.sz > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(haunchX);

        if (hasWallConduits) {
            const pX = c.sx * 0.58;
            const pZ = c.sz * 0.76;
            makeStrutBetween(
                `corner_conduit_${c.tag}`,
                [pX, L.floorH + 0.06, pZ],
                [pX, L.wallH - L.ceilH - 0.02, pZ],
                L.rPipe,
                matMetal,
                { embed: 0.02, radialSeg: 8, parent: animGroup }
            );
            for (const [ci, cyFrac] of [0.28, 0.72].entries()) {
                const collar = makeMesh(`conduit_collar_${c.tag}_${ci + 1}`, collarGeo, matTrim);
                collar.position.set(pX, L.floorH + shaftH * cyFrac, pZ);
                animGroup.add(collar);
            }
        }

        addAutoCollider([pier, chamfer], { name: `col_corner_${c.tag}`, type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    pierGeo.dispose();
    dadoGeo.dispose();
    chamferGeo.dispose();
    recessGeo.dispose();
    lightStripGeo.dispose();
    haunchGeo.dispose();
    collarGeo.dispose();

    // 3. Ceiling Frame, Portal Lintels & Roof Variants (ribbed_arch | glass_skylight | open_frame)
    const ceilMidY = L.wallH - L.ceilH * 0.5;
    const lintelGeoX = makeRoundedBox(L.tileW, L.ceilH, 0.28, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const lintelGeoZ = makeRoundedBox(0.28, L.ceilH, L.passageW + 0.16, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const hazardBarGeo = makeRoundedBox(0.96, 0.042, 0.026, 0.006, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tagZ = sgn > 0 ? 'front' : 'back';
        const lZ = markNamedPart(makeMesh(`ceiling_lintel_${tagZ}`, lintelGeoX, matTrim));
        lZ.position.set(0, ceilMidY, sgn * (1.0 - 0.14));
        animGroup.add(lZ);

        const hz = makeMesh(`portal_hazard_${tagZ}`, hazardBarGeo, matHazard);
        hz.position.set(0, L.wallH - L.ceilH + 0.055, sgn * 0.985);
        animGroup.add(hz);

        const tagX = sgn > 0 ? 'left' : 'right';
        const lX = markNamedPart(makeMesh(`ceiling_lintel_${tagX}`, lintelGeoZ, matTrim));
        lX.position.set(sgn * (1.0 - 0.14), ceilMidY, 0);
        animGroup.add(lX);

        const hx = makeMesh(`portal_hazard_${tagX}`, hazardBarGeo, matHazard);
        hx.position.set(sgn * 0.985, L.wallH - L.ceilH + 0.055, 0);
        hx.rotation.y = Math.PI * 0.5;
        animGroup.add(hx);
    }
    lintelGeoX.dispose();
    lintelGeoZ.dispose();
    hazardBarGeo.dispose();

    // Diagonal cross-ribs spanning the ceiling bay
    const diagBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(2.04, 0.14, 0.12, 0.010, 1, 2.5));
    for (const [di, ang] of [Math.PI * 0.25, -Math.PI * 0.25].entries()) {
        const beam = markNamedPart(makeMesh(`ceiling_diag_beam_${di + 1}`, diagBeamGeo, matTrim));
        beam.position.set(0, ceilMidY, 0);
        beam.rotation.y = ang;
        animGroup.add(beam);
    }
    diagBeamGeo.dispose();

    if (roofStyle === 'ribbed_arch') {
        const deckPlateGeo = makeRoundedBox(0.68, 0.06, 0.68, 0.010, 1, 2.5);
        for (const [sx, sz, tag] of [[-1, 1, 'fl'], [1, 1, 'fr'], [-1, -1, 'bl'], [1, -1, 'br']]) {
            const plate = makeMesh(`roof_deck_panel_${tag}`, deckPlateGeo, matHull);
            plate.position.set(sx * 0.52, L.wallH - 0.036, sz * 0.52);
            animGroup.add(plate);
        }
        deckPlateGeo.dispose();

        const hubRingGeo = makeLatheProfile([
            [0.32, 0],
            [0.48, 0],
            [0.48, 0.12],
            [0.42, 0.16],
            [0.32, 0.16],
            [0.32, 0]
        ], 16);
        const hubRing = markNamedPart(makeMesh('roof_center_hub_ring', hubRingGeo, matMetal));
        hubRing.position.set(0, L.wallH - 0.14, 0);
        animGroup.add(hubRing);
        hubRingGeo.dispose();

        const skyDomeGeo = makeLatheProfile([
            [0, 0.06],
            [0.24, 0.055],
            [0.33, 0.015],
            [0.33, 0.0],
            [0, 0.0]
        ], 16);
        const skyDome = markNamedPart(makeMesh('roof_center_skylight', skyDomeGeo, matGlass, false));
        skyDome.position.set(0, L.wallH - 0.02, 0);
        animGroup.add(skyDome);
        skyDomeGeo.dispose();

        const lampRing = makeMesh('ceiling_halo_lamp', new THREE.TorusGeometry(0.35, 0.018, 6, 16), matGlow, false);
        lampRing.rotation.x = Math.PI * 0.5;
        lampRing.position.set(0, L.wallH - L.ceilH + 0.012, 0);
        animGroup.add(lampRing);
    } else if (roofStyle === 'glass_skylight') {
        const frameOuter = markNamedPart(makeMesh(
            'roof_skylight_frame',
            makeRecessedPanel(1.48, 0.12, 1.48, 0.12, 0.08, 0.010, { upAxis: '+y', omitBack: true }),
            matMetal
        ));
        frameOuter.position.set(0, L.wallH - 0.05, 0);
        animGroup.add(frameOuter);

        const glassPane = markNamedPart(makeMesh(
            'roof_skylight_glazing',
            makeRoundedBox(1.26, 0.028, 1.26, 0.008, 1, 2.4),
            matGlass,
            false
        ));
        glassPane.position.set(0, L.wallH - 0.03, 0);
        animGroup.add(glassPane);

        const capFinial = makeMesh('roof_skylight_hub', makeRoundedBox(0.28, 0.09, 0.28, 0.016, 2, 2.4), matHull);
        capFinial.position.set(0, L.wallH + 0.015, 0);
        animGroup.add(capFinial);
    } else {
        // open_frame: exposed corner maintenance caps & central beacon puck
        const capGeo = makeRoundedBox(0.32, 0.045, 0.32, 0.010, 1, 2.4);
        for (const [sx, sz, tag] of [[-1, 1, 'fl'], [1, 1, 'fr'], [-1, -1, 'bl'], [1, -1, 'br']]) {
            const cap = makeMesh(`open_frame_cap_${tag}`, capGeo, matMetal);
            cap.position.set(sx * 0.80, L.wallH - 0.022, sz * 0.80);
            animGroup.add(cap);
        }
        capGeo.dispose();

        const centerNode = markNamedPart(makeMesh('ceiling_junction_node', makeRoundedBox(0.26, 0.16, 0.26, 0.016, 2, 2.4), matHull));
        centerNode.position.set(0, ceilMidY, 0);
        animGroup.add(centerNode);

        const downLight = makeMesh('ceiling_junction_lamp', makeRoundedBox(0.16, 0.024, 0.16, 0.006, 1, 2.4), matGlow, false);
        downLight.position.set(0, L.wallH - L.ceilH - 0.006, 0);
        animGroup.add(downLight);
    }

    if (hasWallConduits) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'pos' : 'neg';
            makeStrutBetween(
                `overhead_cable_x_${tag}`,
                [-0.86, L.wallH - L.ceilH - 0.03, sgn * 0.56],
                [0.86, L.wallH - L.ceilH - 0.03, sgn * 0.56],
                0.018,
                matMetal,
                { embed: 0.02, radialSeg: 8, parent: animGroup }
            );
        }
    }

    // 4. Standardized Modular 2m Sockets & Floor Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('exit_port', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, L.floorH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(floorBase, { name: 'col_floor_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });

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