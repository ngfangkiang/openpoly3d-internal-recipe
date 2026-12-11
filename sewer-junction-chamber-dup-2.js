// Asset: sewer_junction_chamber | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m sewer T-junction chamber with recessed culvert arch, sliding iron sluice gate,
// hinged winch lever, scrolling caustics canal, flanged overhead pipes, and caged lantern.

export const meta = {
    id: 'sewer_junction_chamber',
    name: 'Sewer Junction Chamber',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_sluice_gate', 'water_channel', 'tiling_wall'],
    sceneTags: ['sewer', 'dungeon', 'junction', 'chamber', 'modular', 'water', 'sluice', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_brick', options: ['mossy_brick', 'industrial_slate', 'toxic_undercity'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasOverheadPipes: { type: 'boolean', group: 'structure', default: true },
        hasSafetyRailAndLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Mossy Sewer Junction',
            values: { colorway: 'mossy_brick', accentColor: '', wallHeight: 3.0, hasOverheadPipes: true, hasSafetyRailAndLantern: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Culvert',
            values: { colorway: 'industrial_slate', accentColor: '', wallHeight: 2.6, hasOverheadPipes: false, hasSafetyRailAndLantern: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Sluice Chamber',
            values: { colorway: 'industrial_slate', accentColor: '', wallHeight: 3.4, hasOverheadPipes: true, hasSafetyRailAndLantern: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Undercity Night',
            values: { colorway: 'toxic_undercity', accentColor: '#39FF88', wallHeight: 3.2, hasOverheadPipes: true, hasSafetyRailAndLantern: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Pipe Vault Cutaway',
            values: { colorway: 'mossy_brick', accentColor: '#FF9E2C', wallHeight: 2.8, hasOverheadPipes: true, hasSafetyRailAndLantern: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['sewer_tunnel_straight', 'sewer_grate_alcove', 'iron_sluice_valve_prop', 'dungeon_moss_lantern_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_brick', 'industrial_slate', 'toxic_undercity'], 'mossy_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasOverheadPipes = options.hasOverheadPipes !== undefined ? Boolean(options.hasOverheadPipes) : true;
    const hasSafetyRailAndLantern = options.hasSafetyRailAndLantern !== undefined ? Boolean(options.hasSafetyRailAndLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasOverheadPipes, hasSafetyRailAndLantern, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_brick: {
            stone: '#66716B', trim: '#4A544F', brick: '#7E5E4F', bed: '#363E3A',
            iron: '#343B43', brass: '#C99B48', wood: '#6A472B',
            water: '#2F6F66', glow: '#FF9E2C'
        },
        industrial_slate: {
            stone: '#656E7A', trim: '#474F5A', brick: '#565E68', bed: '#2E343C',
            iron: '#303740', brass: '#D4A24C', wood: '#704B2D',
            water: '#2B5B78', glow: '#FFB347'
        },
        toxic_undercity: {
            stone: '#525B63', trim: '#394048', brick: '#4B5550', bed: '#252E2B',
            iron: '#2A3138', brass: '#B89548', wood: '#573B26',
            water: '#2F8F5B', glow: '#39FF88'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_brick;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        wallCenterZ: -0.83,
        wallFrontZ: -0.66,
        wallBackZ: -1.0,
        baseH: 0.16,
        walkwayH: 0.26,
        walkwayY: 0.42,
        curbH: 0.045,
        waterY: 0.295,
        canalHalfW: 0.44,
        sideCanalHalfD: 0.36,
        archW: 1.04,
        archH: 1.56,
        corniceH: 0.22,
        dadoH: 0.46,
        gateH: 1.18,
        gateW: 0.94,
        gateZ: -0.615,
        rPipe: 0.095,
        rGauge: 0.082,
        rLantern: 0.078,
        rBar: 0.017,
        rRung: 0.014,
        smooth: roleProfile.smoothness || 2.4
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 19, colorRamp: [pal.bed, pal.water, '#8FD3F4', '#E6FFF9']
    });
    causticsTex.repeat.set(2, 2);

    const matStone = makeMat('mat_sewer_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_sewer_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matBrick = makeMat('mat_sewer_brick', 'primary_surface', {
        color: pal.brick, roughness: 0.82, metalness: 0.02, aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matBed = makeMat('mat_sewer_bed', 'stone_mineral', {
        color: pal.bed, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_sewer_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_sewer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_sewer_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matWater = makeMat('mat_sewer_water', 'glass_clear', {
        color: pal.water, map: causticsTex, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.28 : 0.04,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.26, nightUseAccent: true
    });
    registerMaterialEffect(matWater, { scrollUV: [0.0, 0.14] });

    const matGlass = makeMat('mat_sewer_glass', 'glass_clear', {
        color: '#9FD9EC', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sewer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_sewer_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3138';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#E8D5A8';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.36, w - 64);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('SLUICE JCT', w * 0.5, h * 0.68, w - 64);
    }, { width: 256, height: 160, roughness: 0.62, metalness: 0.12, transparent: true });

    const matGaugeDecal = makeCanvasDecal('mat_sewer_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#F3ECD8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2C323B';
        ctx.lineWidth = 8;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#C93B4B' : '#2C323B';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.86, cy + Math.sin(ang) * r * 0.86);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.54, cy - r * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#2C323B';
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.52, r * 0.9);
    }, { size: 256, roughness: 0.35, metalness: 0.05, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_brick;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sewer_stone) matByName.mat_sewer_stone.color.set(p.stone);
        if (matByName.mat_sewer_trim) matByName.mat_sewer_trim.color.set(p.trim);
        if (matByName.mat_sewer_brick) matByName.mat_sewer_brick.color.set(p.brick);
        if (matByName.mat_sewer_bed) matByName.mat_sewer_bed.color.set(p.bed);
        if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
        if (matByName.mat_sewer_brass) matByName.mat_sewer_brass.color.set(p.brass);
        if (matByName.mat_sewer_wood) matByName.mat_sewer_wood.color.set(p.wood);
        if (matByName.mat_sewer_water) {
            matByName.mat_sewer_water.color.set(p.water);
            setDayEmissive(matByName.mat_sewer_water, p.water, 0.04);
            setNightEmissive(matByName.mat_sewer_water, g, 0.26);
        }
        if (matByName.mat_sewer_glow) {
            matByName.mat_sewer_glow.color.set(g);
            setDayEmissive(matByName.mat_sewer_glow, g, 0.35);
            setNightEmissive(matByName.mat_sewer_glow, g, 1.65);
        }
    });

    // 1. Floor Base Slab & T-Junction Canal Bed (strictly locked x in [-1, +1])
    const baseSlab = markNamedPart(makeMesh(
        'chamber_base_slab',
        makeRoundedBox(L.tileW, L.baseH, L.tileD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matBed
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const drainRingGeo = makeLatheProfile([
        [0.14, 0.0], [0.22, 0.0], [0.22, 0.022], [0.16, 0.026], [0.14, 0.018], [0.14, 0.0]
    ], 16);
    const centerDrain = markNamedPart(makeMesh('canal_center_drain', drainRingGeo, matBrass));
    centerDrain.position.set(0, L.baseH - 0.004, 0.02);
    animGroup.add(centerDrain);
    drainRingGeo.dispose();

    const drainBarGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.30, 6);
    for (const bx of [-0.08, 0.0, 0.08]) {
        const dbar = makeMesh(`canal_drain_bar_${bx > 0 ? 'l' : bx < 0 ? 'r' : 'c'}`, drainBarGeo, matIron);
        dbar.rotation.x = Math.PI * 0.5;
        dbar.position.set(bx, L.baseH + 0.010, 0.02);
        animGroup.add(dbar);
    }
    drainBarGeo.dispose();

    const pebbleCoords = [
        [-0.24, 0.56, 0.055], [0.26, 0.72, 0.048], [-0.18, -0.32, 0.052],
        [0.24, -0.22, 0.044], [-0.68, 0.14, 0.050], [0.72, -0.10, 0.046]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, pz, pr] = pebbleCoords[i];
        const pebGeo = makeSmoothBlob(pr, { wSeg: 8, hSeg: 6, amp: 0.18, scaleY: 0.48, seed: 31 + i * 7 });
        const peb = makeMesh(`canal_pebble_${i + 1}`, pebGeo, matTrim);
        peb.position.set(px, L.baseH + pr * 0.28, pz);
        peb.rotation.y = rand() * Math.PI;
        animGroup.add(peb);
        pebGeo.dispose();
    }

    // 2. Four Raised Corner Walkways & Beveled Curbs (forming T/Cross Junction Canal)
    const walkW = L.tileW * 0.5 - L.canalHalfW;
    const frontWalkD = 1.0 - L.sideCanalHalfD;
    const rearWalkD = L.wallFrontZ - (-L.sideCanalHalfD); // -0.66 to -0.36 => 0.30
    const rearWalkLen = Math.abs(rearWalkD);

    const frontWalkGeo = makeRoundedBox(walkW, L.walkwayH, frontWalkD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const rearWalkGeo = makeRoundedBox(walkW, L.walkwayH, rearWalkLen, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const frontCurbGeo = bakeConvexEdgeHighlight(makeRoundedBox(walkW - 0.008, L.curbH, frontWalkD - 0.012, 0.010, 1, L.smooth));
    const rearCurbGeo = bakeConvexEdgeHighlight(makeRoundedBox(walkW - 0.008, L.curbH, rearWalkLen - 0.012, 0.010, 1, L.smooth));

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (L.canalHalfW + walkW * 0.5);

        const fw = markNamedPart(makeMesh(`walkway_front_${side}`, frontWalkGeo, matStone));
        fw.position.set(wx, L.baseH + L.walkwayH * 0.5, L.sideCanalHalfD + frontWalkD * 0.5);
        animGroup.add(fw);

        const fc = makeMesh(`walkway_curb_front_${side}`, frontCurbGeo, matTrim);
        fc.position.set(sgn * (L.canalHalfW + (walkW - 0.008) * 0.5 - 0.004), L.walkwayY + L.curbH * 0.5, L.sideCanalHalfD + frontWalkD * 0.5 - 0.004);
        animGroup.add(fc);

        const rw = markNamedPart(makeMesh(`walkway_rear_${side}`, rearWalkGeo, matStone));
        rw.position.set(wx, L.baseH + L.walkwayH * 0.5, L.wallFrontZ + rearWalkLen * 0.5);
        animGroup.add(rw);

        const rc = makeMesh(`walkway_curb_rear_${side}`, rearCurbGeo, matTrim);
        rc.position.set(sgn * (L.canalHalfW + (walkW - 0.008) * 0.5 - 0.004), L.walkwayY + L.curbH * 0.5, L.wallFrontZ + rearWalkLen * 0.5);
        animGroup.add(rc);

        // Iron grate footbridge spanning the X side-feeder channel
        const bridgeSpan = L.sideCanalHalfD * 2 + 0.06;
        const bridgeFrame = markNamedPart(makeMesh(`footbridge_frame_${side}`, makeRoundedBox(0.38, 0.036, bridgeSpan, 0.008, 1, 2.6), matIron));
        bridgeFrame.position.set(sgn * 0.72, L.walkwayY + L.curbH - 0.010, 0);
        animGroup.add(bridgeFrame);

        const slatGeo = new THREE.BoxGeometry(0.32, 0.016, 0.034);
        for (let si = -3; si <= 3; si++) {
            const slat = makeMesh(`footbridge_slat_${side}_${si + 4}`, slatGeo, matIron);
            slat.position.set(sgn * 0.72, L.walkwayY + L.curbH + 0.006, si * 0.098);
            animGroup.add(slat);
        }
        slatGeo.dispose();
    }
    frontWalkGeo.dispose();
    rearWalkGeo.dispose();
    frontCurbGeo.dispose();
    rearCurbGeo.dispose();

    // 3. Scrolling Caustics Water Surface (3 non-overlapping panes inside open T-junction channels)
    const waterMainGeo = new THREE.BoxGeometry(L.canalHalfW * 2 - 0.004, 0.010, 1.0 - L.wallFrontZ - 0.008);
    const waterMain = markNamedPart(makeMesh('water_surface_main', waterMainGeo, matWater, false));
    waterMain.position.set(0, L.waterY, (L.wallFrontZ + 1.0) * 0.5);
    animGroup.add(waterMain);
    waterMainGeo.dispose();

    const waterSideGeo = new THREE.BoxGeometry(walkW - 0.004, 0.010, L.sideCanalHalfD * 2 - 0.004);
    for (const sgn of [-1, 1]) {
        const ws = makeMesh(`water_surface_${sgn > 0 ? 'l' : 'r'}`, waterSideGeo, matWater, false);
        ws.position.set(sgn * (L.canalHalfW + walkW * 0.5), L.waterY, 0);
        animGroup.add(ws);
    }
    waterSideGeo.dispose();

    // 4. Three-Tier Vaulted Rear Junction Wall (x strictly flush at ±1.000, trims inset <= 0.996)
    const sidePierW = (L.tileW - L.archW) * 0.5;
    const pierH = L.wallH - L.baseH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.010, L.dadoH, L.wallD + 0.044, 0.012, 1, L.smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.archH + 0.16, L.wallD + 0.054, 0.014, 1, L.smooth));
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, pierH * 0.86, 0.08, 0.012, 1, L.smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.tileW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, L.baseH + pierH * 0.5, L.wallCenterZ);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (L.tileW * 0.5 - sidePierW * 0.5 - 0.005), L.baseH + L.dadoH * 0.5, L.wallCenterZ);
        animGroup.add(dado);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.archW * 0.5 + 0.07), L.baseH + (L.archH + 0.16) * 0.5, L.wallCenterZ);
        animGroup.add(pilaster);

        // Back-3/4 exterior buttress pilaster
        const buttress = makeMesh(`wall_back_buttress_${tag}`, buttressGeo, matTrim);
        buttress.position.set(sgn * 0.78, L.baseH + pierH * 0.43, L.wallBackZ + 0.04);
        animGroup.add(buttress);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    buttressGeo.dispose();

    const headerY0 = L.baseH + L.archH;
    const headerH = L.wallH - L.corniceH - headerY0;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.archW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matBrick
    ));
    headerMesh.position.set(0, headerY0 + headerH * 0.5, L.wallCenterZ);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.tileW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, L.wallCenterZ);
    animGroup.add(cornice);

    // Recessed Outflow Culvert Vestibule (hollow interior opening toward +Z)
    const culvertVestibule = markNamedPart(makeMesh(
        'culvert_vestibule',
        makeRecessedPanel(L.archW - 0.02, L.archH, 0.24, 0.06, 0.20, 0.010, { face: '+z' }),
        matBed
    ));
    culvertVestibule.position.set(0, L.baseH + L.archH * 0.5, L.wallCenterZ - 0.02);
    culvertVestibule.userData.aoOccluder = false;
    animGroup.add(culvertVestibule);

    // Arch Keystone & Voussoir Brick Course (front face)
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.14], [0.12, 0.14], [0.08, -0.14], [-0.08, -0.14]],
        0.072, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('culvert_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, headerY0 + 0.04, L.wallFrontZ + 0.024);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.12, 0.056, 0.008, 1, 2.5));
    for (const sgn of [-1, 1]) {
        for (let vi = 1; vi <= 2; vi++) {
            const vBlock = makeMesh(`culvert_voussoir_${sgn > 0 ? 'l' : 'r'}_${vi}`, voussoirGeo, matBrick);
            vBlock.position.set(sgn * (0.14 + vi * 0.17), headerY0 + 0.02 - vi * 0.045, L.wallFrontZ + 0.020);
            vBlock.rotation.z = -sgn * vi * 0.18;
            animGroup.add(vBlock);
        }
    }
    voussoirGeo.dispose();

    // Anti-tiling protruding ashlar stones (front & back faces, inboard of x = ±0.88)
    const ashlarSpecs = [
        [-0.78, 1.06, L.wallFrontZ + 0.012], [0.76, 1.54, L.wallFrontZ + 0.012],
        [-0.74, 2.02, L.wallFrontZ + 0.012], [0.76, 0.94, L.wallBackZ - 0.012],
        [-0.74, 1.88, L.wallBackZ - 0.012]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.13, 0.026, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const a = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matBrick);
        a.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    // Back-3/4 exterior maintenance hatch plate + sector stencil decal + outflow collar
    const backPlate = markNamedPart(makeMesh(
        'back_maintenance_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.36, 0.042, 0.008, 1, 2.6)),
        matIron
    ));
    backPlate.position.set(0, headerY0 + Math.min(headerH * 0.5, 0.36), L.wallBackZ - 0.018);
    animGroup.add(backPlate);
    mountSurfaceDecal('decal_sector_stencil', backPlate, matStencilDecal, [0.46, 0.28], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backCollarGeo = makeLatheProfile([
        [0.34, 0.0], [0.48, 0.0], [0.48, 0.06], [0.42, 0.08], [0.34, 0.08], [0.34, 0.0]
    ], 18);
    const backCollar = makeMesh('back_culvert_collar', backCollarGeo, matIron);
    backCollar.rotation.x = -Math.PI * 0.5;
    backCollar.position.set(0, L.baseH + 0.68, L.wallBackZ - 0.004);
    animGroup.add(backCollar);
    backCollarGeo.dispose();

    // 5. Articulated Vertical-Sliding Iron Sluice Gate (prismatic_slide) + Twin Guide Channels
    const guideGeo = makeRoundedBox(0.058, L.archH + 0.12, 0.072, 0.008, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const guide = makeMesh(`sluice_guide_${sgn > 0 ? 'l' : 'r'}`, guideGeo, matIron);
        guide.position.set(sgn * (L.gateW * 0.5 + 0.025), L.baseH + (L.archH + 0.12) * 0.5, L.gateZ);
        animGroup.add(guide);
    }
    guideGeo.dispose();

    const sluicePivot = markNamedPart(mountPivotAtLocal('sluice_gate_pivot', animGroup, [0, L.baseH, L.gateZ], {
        role: 'sluice_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.68] }, slideAxis: [0, 1, 0], defaultOpenRatio: openAmount
    }));
    const sluiceOff = makeOffsetGroup(sluicePivot, 'sluice_slide_offset', { rot: [0, 0, 0], pos: [0, openAmount * 0.65, 0] });

    const gateTopBeam = markNamedPart(makeMesh('sluice_frame_top', bakeConvexEdgeHighlight(makeRoundedBox(L.gateW, 0.085, 0.056, 0.008, 1, 2.6)), matIron));
    gateTopBeam.position.set(0, L.gateH - 0.042, 0);
    const gateBotBeam = makeMesh('sluice_frame_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.gateW, 0.075, 0.056, 0.008, 1, 2.6)), matIron);
    gateBotBeam.position.set(0, 0.045, 0);
    const gateMidBeam = makeMesh('sluice_frame_mid', makeRoundedBox(L.gateW - 0.04, 0.062, 0.048, 0.006, 1, 2.6), matBrass);
    gateMidBeam.position.set(0, L.gateH * 0.52, 0);
    sluiceOff.add(gateTopBeam, gateBotBeam, gateMidBeam);

    const gateBarGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, L.gateH - 0.08, 8);
    for (let bi = -2; bi <= 2; bi++) {
        const gbar = makeMesh(`sluice_bar_${bi + 3}`, gateBarGeo, matIron);
        gbar.position.set(bi * 0.18, L.gateH * 0.5, 0);
        sluiceOff.add(gbar);
    }
    gateBarGeo.dispose();

    const rackRod = makeMesh('sluice_rack_rod', makeRoundedBox(0.042, 0.42, 0.036, 0.005, 1, 2.6), matBrass);
    rackRod.position.set(0, L.gateH + 0.18, 0);
    sluiceOff.add(rackRod);

    // 6. Hinged Sluice-Winch Lever & Cast-Iron Gearbox Pedestal on Right Walkway (hinge_mechanism)
    const winchX = 0.72;
    const winchZ = 0.68;
    const winchBase = markNamedPart(makeMesh(
        'winch_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.34, 0.24, 0.014, 1, 2.5)),
        matIron
    ));
    winchBase.position.set(winchX, L.walkwayY + L.curbH + 0.16, winchZ);
    animGroup.add(winchBase);

    const winchCap = makeMesh('winch_cap_plate', makeRoundedBox(0.27, 0.042, 0.27, 0.008, 1, 2.6), matBrass);
    winchCap.position.set(winchX, L.walkwayY + L.curbH + 0.33, winchZ);
    animGroup.add(winchCap);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [winchX, L.walkwayY + L.curbH + 0.35, winchZ], {
        role: 'sluice_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.92, 0, 0] });

    const leverHubGeo = new THREE.CylinderGeometry(0.046, 0.046, 0.11, 12);
    const leverHub = makeMesh('winch_lever_hub', leverHubGeo, matBrass);
    leverHub.rotation.z = Math.PI * 0.5;
    leverOff.add(leverHub);
    leverHubGeo.dispose();

    const leverArm = markNamedPart(makeMesh('winch_lever_arm', makeRoundedBox(0.032, 0.40, 0.032, 0.006, 1, 2.6), matIron));
    leverArm.position.set(0, 0.20, 0);
    leverOff.add(leverArm);

    const gripGeo = makeLatheProfile([
        [0, -0.07], [0.022, -0.07], [0.028, -0.04], [0.028, 0.04], [0.022, 0.07], [0, 0.07]
    ], 12);
    const leverGrip = makeMesh('winch_lever_grip', gripGeo, matWood);
    leverGrip.rotation.z = Math.PI * 0.5;
    leverGrip.position.set(0, 0.40, 0);
    leverOff.add(leverGrip);
    gripGeo.dispose();

    // 7. Optional Structure A: Flanged Overhead Drainage Pipes, Pressure Gauge & Valve Wheel
    if (hasOverheadPipes) {
        const pipeY = Math.min(L.wallH - 0.56, 2.34);
        const mainPipeGeo = makeTaperedTube(
            [[-0.98, pipeY, L.wallFrontZ + 0.14], [-0.46, pipeY, L.wallFrontZ + 0.14], [-0.46, pipeY - 0.24, L.wallFrontZ + 0.14], [-0.46, pipeY - 0.24, L.wallFrontZ - 0.06]],
            L.rPipe, 18, 12
        );
        const mainPipe = markNamedPart(makeMesh('overhead_drain_pipe_l', mainPipeGeo, matIron));
        animGroup.add(mainPipe);
        mainPipeGeo.dispose();

        const flangeGeo = makeLatheProfile([
            [0, 0.0], [L.rPipe + 0.038, 0.0], [L.rPipe + 0.038, 0.036], [0, 0.036]
        ], 14);
        for (const fx of [-0.94, -0.58]) {
            const fl = makeMesh(`pipe_flange_${fx < -0.7 ? 'outer' : 'inner'}`, flangeGeo, matBrass);
            fl.rotation.z = -Math.PI * 0.5;
            fl.position.set(fx, pipeY, L.wallFrontZ + 0.14);
            animGroup.add(fl);
        }
        flangeGeo.dispose();

        // Pipe wall-mounting strut bracket
        makeStrutBetween('pipe_wall_strap', [-0.76, pipeY, L.wallFrontZ - 0.02], [-0.76, pipeY, L.wallFrontZ + 0.14], 0.026, matIron, { parent: animGroup });

        // Circular Pressure Gauge Housing + Clipped Dial Decal (strictly <= flatCapDiameter * 0.92)
        const gaugeGeo = makeLatheProfile([
            [0, -0.028], [L.rGauge, -0.028], [L.rGauge + 0.008, -0.012], [L.rGauge + 0.008, 0.024], [L.rGauge - 0.006, 0.028], [0, 0.028]
        ], 18);
        const gaugeMesh = markNamedPart(makeMesh('pipe_pressure_gauge', gaugeGeo, matBrass));
        gaugeMesh.rotation.x = Math.PI * 0.5;
        gaugeMesh.position.set(-0.76, pipeY + L.rPipe + 0.08, L.wallFrontZ + 0.15);
        animGroup.add(gaugeMesh);
        gaugeGeo.dispose();

        mountSurfaceDecal('decal_pipe_gauge', gaugeMesh, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Brass shutoff wheel on right upper wall pipe stub
        const rightPipeGeo = makeTaperedTube(
            [[0.98, pipeY - 0.12, L.wallFrontZ + 0.12], [0.58, pipeY - 0.12, L.wallFrontZ + 0.12], [0.58, pipeY - 0.12, L.wallFrontZ - 0.06]],
            L.rPipe * 0.82, 14, 12
        );
        const rightPipe = markNamedPart(makeMesh('overhead_drain_pipe_r', rightPipeGeo, matIron));
        animGroup.add(rightPipe);
        rightPipeGeo.dispose();

        const wheelRingGeo = new THREE.TorusGeometry(0.115, 0.016, 8, 16);
        const valveWheel = markNamedPart(makeMesh('pipe_valve_wheel', wheelRingGeo, matBrass));
        valveWheel.position.set(0.68, pipeY - 0.12, L.wallFrontZ + 0.24);
        animGroup.add(valveWheel);
        wheelRingGeo.dispose();
        makeStrutBetween('valve_wheel_stem', [0.68, pipeY - 0.12, L.wallFrontZ + 0.12], [0.68, pipeY - 0.12, L.wallFrontZ + 0.24], 0.016, matIron, { parent: animGroup });
    }

    // 8. Optional Structure B: Walkway Safety Railings, Caged Bulkhead Lantern & Access Ladder
    if (hasSafetyRailAndLantern) {
        const railY0 = L.walkwayY + L.curbH;
        const railH = 0.64;
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.canalHalfW + 0.08);
            const postGeo = new THREE.CylinderGeometry(0.018, 0.020, railH, 8);
            for (const [pi, pz] of [[1, 0.44], [2, 0.90]]) {
                const post = makeMesh(`rail_post_${side}_${pi}`, postGeo, matIron);
                post.position.set(rx, railY0 + railH * 0.5, pz);
                animGroup.add(post);
            }
            postGeo.dispose();
            makeStrutBetween(`rail_top_${side}`, [rx, railY0 + railH - 0.02, 0.42], [rx, railY0 + railH - 0.02, 0.92], 0.018, matBrass, { parent: animGroup });
            makeStrutBetween(`rail_mid_${side}`, [rx, railY0 + railH * 0.52, 0.44], [rx, railY0 + railH * 0.52, 0.90], 0.013, matIron, { parent: animGroup });
        }

        // Caged Bulkhead Wall Lantern on Left Pier (asymmetric hero focal light)
        const lanX = -0.74;
        const lanY = 1.66;
        const lanZ = L.wallFrontZ + 0.10;
        const lanBracket = markNamedPart(makeMesh('lantern_bracket', makeRoundedBox(0.11, 0.22, 0.12, 0.012, 1, 2.6), matIron));
        lanBracket.position.set(lanX, lanY, L.wallFrontZ + 0.04);
        const lanGlassGeo = makeLatheProfile([
            [0, -0.09], [L.rLantern * 0.72, -0.09], [L.rLantern, -0.02], [L.rLantern, 0.05], [L.rLantern * 0.68, 0.09], [0, 0.09]
        ], 14);
        const lanGlass = makeMesh('lantern_glass_globe', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanX, lanY, lanZ + 0.02);
        const lanCoreGeo = makeSmoothBlob(L.rLantern * 0.48, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 1.35, seed: 77 });
        const lanCore = markNamedPart(makeMesh('lantern_glow_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lanX, lanY, lanZ + 0.02);
        const lanCap = makeMesh('lantern_cap_hood', makeRoundedBox(0.15, 0.036, 0.16, 0.010, 1, 2.6), matBrass);
        lanCap.position.set(lanX, lanY + 0.10, lanZ);
        animGroup.add(lanBracket, lanGlass, lanCore, lanCap);
        lanGlassGeo.dispose();
        lanCoreGeo.dispose();

        // Vertical Iron Access Ladder on Right Pier
        const ladZ = L.wallFrontZ + 0.065;
        const ladTopY = Math.min(L.wallH - 0.34, 2.38);
        const ladBotY = L.walkwayY + L.curbH;
        for (const lx of [0.64, 0.88]) {
            makeStrutBetween(`ladder_rail_${lx > 0.75 ? 'outer' : 'inner'}`, [lx, ladBotY, ladZ], [lx, ladTopY, ladZ], 0.016, matIron, { parent: animGroup });
        }
        const rungCount = Math.max(4, Math.floor((ladTopY - ladBotY) / 0.32));
        for (let ri = 0; ri < rungCount; ri++) {
            const ry = ladBotY + 0.18 + ri * ((ladTopY - ladBotY - 0.28) / Math.max(1, rungCount - 1));
            makeStrutBetween(`ladder_rung_${ri + 1}`, [0.64, ry, ladZ], [0.88, ry, ladZ], L.rRung, matBrass, { parent: animGroup });
        }
    }

    // 9. Sockets & Analytical Physics Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('interior_socket', animGroup, [0, L.baseH, 0.12], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('pipe_inlet_l', animGroup, [-0.74, 1.98, L.wallFrontZ + 0.04], [0, 0, 0], { accepts: ['pipe_port', 'vfx_status'] });

    addCollider({
        name: 'col_chamber_floor', type: 'box', parentNode: animGroup,
        center: [0, L.walkwayY * 0.5, 0], halfExtents: [L.tileW * 0.5, L.walkwayY * 0.5, L.tileD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_rear_wall', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.5, L.wallCenterZ], halfExtents: [L.tileW * 0.5, L.wallH * 0.5, L.wallD * 0.5], layer: 'architecture'
    });
    addAutoCollider(sluiceOff, { name: 'col_sluice_gate', type: 'box', parentNode: sluiceOff, layer: 'mechanism' });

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