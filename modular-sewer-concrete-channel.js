// Asset: modular_sewer_concrete_channel | Pack: water_river | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (water_floor_channel) | Rig: static_diorama | 2.0m Grid-Locked Top-Center
// Features: Seamless 2.0m concrete walkways, recessed U-channel, caustics scrollUV water, outflow valve, bulkhead lamp & optional grate bridge

export const meta = {
    id: 'modular_sewer_concrete_channel',
    name: 'Modular Sewer Concrete Channel',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'water_channel', 'tiling_floor', 'industrial_drainage'],
    sceneTags: ['sewer', 'concrete', 'channel', 'drain', 'water', 'modular', 'industrial', 'underground'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_concrete', options: ['metro_concrete', 'mossy_culvert', 'industrial_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelWidth: { type: 'number', group: 'proportion', default: 0.90, min: 0.72, max: 1.08, step: 0.09 },
        channelDepth: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.52, step: 0.05 },
        hasGrateBridge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Metro Drain Channel', values: { colorway: 'metro_concrete', accentColor: '', channelWidth: 0.90, channelDepth: 0.42, hasGrateBridge: true, nightMode: false } },
        compact_min: { label: 'Narrow Open Trench', values: { colorway: 'metro_concrete', accentColor: '', channelWidth: 0.72, channelDepth: 0.32, hasGrateBridge: false, nightMode: false } },
        grand_max: { label: 'Deep Industrial Culvert', values: { colorway: 'industrial_rust', accentColor: '', channelWidth: 1.08, channelDepth: 0.52, hasGrateBridge: true, nightMode: false } },
        night_or_state: { label: 'Lit Night Runoff', values: { colorway: 'mossy_culvert', accentColor: '#00E5FF', channelWidth: 0.90, channelDepth: 0.47, hasGrateBridge: true, nightMode: true } },
        alt_silhouette: { label: 'Wide Mossy Sluice', values: { colorway: 'mossy_culvert', accentColor: '#3FB950', channelWidth: 1.08, channelDepth: 0.37, hasGrateBridge: false, nightMode: false } }
    },
    relatedAssets: ['modular_sewer_corner_junction', 'modular_sewer_sluice_gate', 'modular_sewer_pipe_wall', 'industrial_manhole_ladder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_concrete', 'mossy_culvert', 'industrial_rust'], 'metro_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelWidth = clamp(options.channelWidth, 0.72, 1.08, 0.90);
    const channelDepth = clamp(options.channelDepth, 0.32, 0.52, 0.42);
    const hasGrateBridge = options.hasGrateBridge !== undefined ? Boolean(options.hasGrateBridge) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, channelWidth, channelDepth, hasGrateBridge, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        metro_concrete: {
            concrete: '#7D848C',
            wetConcrete: '#535B63',
            iron: '#3A414A',
            brass: '#C99A49',
            hazard: '#D49A2A',
            water: '#2E6F73',
            lamp: '#FF9E2C',
            pebble: '#606770'
        },
        mossy_culvert: {
            concrete: '#6F7A72',
            wetConcrete: '#46544B',
            iron: '#343C40',
            brass: '#B89548',
            hazard: '#8C9E42',
            water: '#2B6E5C',
            lamp: '#3FB950',
            pebble: '#525E55'
        },
        industrial_rust: {
            concrete: '#7A7570',
            wetConcrete: '#544D48',
            iron: '#443B38',
            brass: '#C4823E',
            hazard: '#D97B29',
            water: '#365F6B',
            lamp: '#FF9E2C',
            pebble: '#5E5650'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_concrete;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        channelW: channelWidth,
        channelHalfW: channelWidth * 0.5,
        bankD: (2.0 - channelWidth) * 0.5,
        channelDepth,
        bedThick: 0.12,
        slabH: channelDepth + 0.12,
        waterDrop: Math.min(channelDepth * 0.50, 0.19),
        curbH: 0.056,
        curbD: 0.10,
        curbZ: channelWidth * 0.5 + 0.085,
        guardZ: channelWidth * 0.5 + 0.010,
        pipeX: 0.54,
        pipeY: Math.min(-0.085, -Math.min(channelDepth * 0.50, 0.19) + 0.075),
        lampX: -0.68,
        bridgeHalfW: 0.28,
        rPipe: 0.056,
        rValve: 0.078,
        rLamp: 0.044,
        rBolt: 0.016
    });

    const aoRange = [-L.slabH, 0.24];
    const matConcrete = makeMat('mat_sewer_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: aoRange
    });
    const matWetConcrete = makeMat('mat_sewer_wet_concrete', 'secondary_trim', {
        color: pal.wetConcrete,
        roughness: 0.58,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: aoRange
    });
    const matIron = makeMat('mat_sewer_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_sewer_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_sewer_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.50,
        metalness: 0.06
    });
    const matPebble = makeMat('mat_sewer_pebble', 'stone_mineral', {
        color: pal.pebble,
        roughness: 0.86,
        metalness: 0.02
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256,
        wrap: 'repeat',
        steps: 4,
        seed: 42
    });
    causticsTex.wrapS = THREE.RepeatWrapping;
    causticsTex.wrapT = THREE.RepeatWrapping;
    causticsTex.repeat.set(2.0, 1.0);

    const matWater = makeMat('mat_sewer_water', 'glass_clear', {
        color: pal.water,
        map: causticsTex,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.80,
        depthWrite: false,
        emissive: pal.water,
        emissiveIntensity: nightMode ? 0.22 : 0.04,
        dayEmissive: pal.water,
        dayEmissiveIntensity: 0.04,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 0.22
    });
    registerMaterialEffect(matWater, {
        scrollUV: [0.18, 0.02],
        pulseHz: 0.45,
        pulseAmpRange: [0.92, 1.05]
    });

    const matBeacon = makeMat('mat_sewer_beacon', 'emissive_core', {
        color: lampHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: lampHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: lampHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_sewer_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(38, 43, 48, 0.86)';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.hazard;
        for (let sx = 16; sx < w - 24; sx += 28) {
            ctx.beginPath();
            ctx.moveTo(sx, 14);
            ctx.lineTo(sx + 14, 14);
            ctx.lineTo(sx + 6, 32);
            ctx.lineTo(sx - 8, 32);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E8EDF2';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // DRAIN', w * 0.5, h * 0.64, w - 36);
    }, {
        width: 256,
        height: 128,
        roughness: 0.72,
        metalness: 0.04,
        transparent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_concrete;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_sewer_concrete) matByName.mat_sewer_concrete.color.set(p.concrete);
        if (matByName.mat_sewer_wet_concrete) matByName.mat_sewer_wet_concrete.color.set(p.wetConcrete);
        if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
        if (matByName.mat_sewer_brass) matByName.mat_sewer_brass.color.set(p.brass);
        if (matByName.mat_sewer_hazard) matByName.mat_sewer_hazard.color.set(p.hazard);
        if (matByName.mat_sewer_pebble) matByName.mat_sewer_pebble.color.set(p.pebble);
        if (matByName.mat_sewer_water) {
            matByName.mat_sewer_water.color.set(p.water);
            setDayEmissive(matByName.mat_sewer_water, p.water, 0.04);
            setNightEmissive(matByName.mat_sewer_water, lHex, 0.22);
        }
        if (matByName.mat_sewer_beacon) {
            matByName.mat_sewer_beacon.color.set(lHex);
            setDayEmissive(matByName.mat_sewer_beacon, lHex, 0.30);
            setNightEmissive(matByName.mat_sewer_beacon, lHex, 1.65);
        }
    });

    // Primary 2.0m grid-locked concrete walkways (flat X mating faces, top at y = 0)
    const walkwayGeo = makeRoundedBox(L.tileW, L.slabH, L.bankD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const walkwayFront = markNamedPart(makeMesh('walkway_front', walkwayGeo, matConcrete));
    walkwayFront.position.set(0, -L.slabH * 0.5, L.channelHalfW + L.bankD * 0.5);
    animGroup.add(walkwayFront);

    const walkwayBack = markNamedPart(makeMesh('walkway_back', walkwayGeo, matConcrete));
    walkwayBack.position.set(0, -L.slabH * 0.5, -(L.channelHalfW + L.bankD * 0.5));
    animGroup.add(walkwayBack);
    walkwayGeo.dispose();

    // Recessed concrete channel bed slab (embeds into inner walkway walls, bottom offset 8mm above slabH)
    const bedH = L.bedThick - 0.008;
    const channelBedGeo = makeRoundedBox(L.tileW, bedH, L.channelW + 0.024, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const channelBed = markNamedPart(makeMesh('channel_bed_slab', channelBedGeo, matWetConcrete));
    channelBed.position.set(0, -L.channelDepth - bedH * 0.5, 0);
    animGroup.add(channelBed);
    channelBedGeo.dispose();

    // Damp waterline haunch fillets along both inner channel walls
    const haunchH = Math.min(0.14, L.channelDepth * 0.36);
    const haunchGeo = makeRoundedBox(L.tileW, haunchH, 0.075, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const haunch = markNamedPart(makeMesh(`channel_haunch_${tag}`, haunchGeo, matWetConcrete));
        haunch.position.set(0, -L.channelDepth + haunchH * 0.5 - 0.010, sgn * (L.channelHalfW - 0.022));
        animGroup.add(haunch);
    }
    haunchGeo.dispose();

    // Translucent scrolling caustics water sheet spanning full 2.0m channel
    const waterGeo = makeSubdividedSheet(L.tileW, L.channelW - 0.012, 0.008, { segX: 12, segY: 6, centered: true });
    const waterSurface = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterSurface.rotation.x = -Math.PI * 0.5;
    waterSurface.position.set(0, -L.waterDrop, 0);
    waterSurface.receiveShadow = false;
    animGroup.add(waterSurface);
    waterGeo.dispose();

    // Secondary raised concrete safety curbs & bolted iron channel brink guards
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.curbH, L.curbD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }));
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW - 0.016, 0.028, 0.036, 0.006, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const curb = markNamedPart(makeMesh(`curb_${tag}`, curbGeo, matConcrete));
        curb.position.set(0, L.curbH * 0.5 - 0.010, sgn * L.curbZ);
        animGroup.add(curb);

        const guard = markNamedPart(makeMesh(`curb_edge_guard_${tag}`, guardGeo, matIron));
        guard.position.set(0, 0.006, sgn * L.guardZ);
        animGroup.add(guard);
    }
    curbGeo.dispose();
    guardGeo.dispose();

    // Iron expansion joint cover strips on walkways to break tiling repetition
    const expGeo = makeRoundedBox(0.032, 0.014, L.bankD - 0.16, 0.004, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const stripZ = sgn * (L.channelHalfW + L.bankD * 0.5 + 0.06);
        for (const [idx, sx] of [[-0.56], [0.56]].map((v, i) => [i + 1, v[0]])) {
            const strip = makeMesh(`expansion_strip_${tag}_${idx}`, expGeo, matIron);
            strip.position.set(sx, 0.002, stripZ);
            animGroup.add(strip);
        }
    }
    expGeo.dispose();

    // Asymmetric recessed storm-inlet side drain grates on front & back walkways
    const drainFrameGeo = makeRecessedPanel(0.32, 0.028, 0.20, 0.032, 0.018, 0.006, { upAxis: '+y' });
    const drainBarGeo = makeRoundedBox(0.24, 0.012, 0.018, 0.003, 1, 2.4);
    const drainPlacements = [
        { tag: 'f', x: -0.58, z: L.channelHalfW + L.bankD * 0.5 + 0.06 },
        { tag: 'b', x: 0.58, z: -(L.channelHalfW + L.bankD * 0.5 + 0.06) }
    ];
    for (const dp of drainPlacements) {
        const frame = markNamedPart(makeMesh(`side_drain_frame_${dp.tag}`, drainFrameGeo, matIron));
        frame.position.set(dp.x, -0.002, dp.z);
        animGroup.add(frame);

        for (const [bi, bz] of [-0.032, 0.032].entries()) {
            const bar = makeMesh(`side_drain_bar_${dp.tag}_${bi + 1}`, drainBarGeo, matIron);
            bar.position.set(dp.x, 0.004, dp.z + bz);
            animGroup.add(bar);
        }
    }
    drainFrameGeo.dispose();
    drainBarGeo.dispose();

    // Side outflow pipe stub on rear channel inner wall + surface brass shutoff valve
    const pipeBarrelGeo = makeLatheProfile([
        [0, 0],
        [L.rPipe * 0.72, 0],
        [L.rPipe * 0.72, 0.09],
        [L.rPipe, 0.10],
        [L.rPipe, 0.14],
        [L.rPipe * 0.86, 0.14],
        [L.rPipe * 0.72, 0.12],
        [0, 0.12]
    ], 14);
    const pipeBarrel = markNamedPart(makeMesh('outflow_pipe_barrel', pipeBarrelGeo, matIron));
    pipeBarrel.rotation.x = Math.PI * 0.5;
    pipeBarrel.position.set(L.pipeX, L.pipeY, -(L.channelHalfW + 0.02));
    animGroup.add(pipeBarrel);
    pipeBarrelGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rPipe * 1.48, 0],
        [L.rPipe * 1.48, 0.028],
        [L.rPipe * 1.28, 0.036],
        [0, 0.036]
    ], 12);
    const pipeCollar = makeMesh('outflow_pipe_collar', collarGeo, matIron);
    pipeCollar.rotation.x = Math.PI * 0.5;
    pipeCollar.position.set(L.pipeX, L.pipeY, -(L.channelHalfW + 0.006));
    animGroup.add(pipeCollar);
    collarGeo.dispose();

    const valveZ = -(L.curbZ + 0.14);
    const stemGeo = makeLatheProfile([[0, 0], [0.022, 0], [0.020, 0.18], [0.014, 0.22], [0, 0.22]], 10);
    const valveStem = markNamedPart(makeMesh('outflow_valve_stem', stemGeo, matIron));
    valveStem.position.set(L.pipeX, -0.015, valveZ);
    animGroup.add(valveStem);
    stemGeo.dispose();

    const wheelRingGeo = new THREE.TorusGeometry(L.rValve, 0.013, 8, 16);
    const valveWheel = markNamedPart(makeMesh('outflow_valve_wheel', wheelRingGeo, matBrass));
    valveWheel.rotation.x = Math.PI * 0.5;
    valveWheel.position.set(L.pipeX, 0.195, valveZ);
    animGroup.add(valveWheel);
    wheelRingGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rValve * 1.85, 0.012, 0.012, 0.003, 1, 2.2);
    for (const [si, rotY] of [0, Math.PI * 0.5].entries()) {
        const spoke = makeMesh(`outflow_valve_spoke_${si + 1}`, spokeGeo, matBrass);
        spoke.position.set(L.pipeX, 0.195, valveZ);
        spoke.rotation.y = rotY;
        animGroup.add(spoke);
    }
    spokeGeo.dispose();

    // Industrial bulkhead warning lamp on rear-left curb plinth (localized nightMode emissive)
    const lampBaseY = L.curbH - 0.010;
    const lampPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.068, 0.11, 0.012, 1, 2.5));
    const lampPlinth = markNamedPart(makeMesh('bulkhead_lamp_plinth', lampPlinthGeo, matIron));
    lampPlinth.position.set(L.lampX, lampBaseY + 0.024, -L.curbZ);
    animGroup.add(lampPlinth);
    lampPlinthGeo.dispose();

    const lampLensGeo = makeLatheProfile([
        [0, 0],
        [L.rLamp, 0],
        [L.rLamp, 0.042],
        [L.rLamp * 0.72, 0.068],
        [0, 0.078]
    ], 12);
    const lampLens = markNamedPart(makeMesh('bulkhead_lamp_lens', lampLensGeo, matBeacon, false));
    lampLens.position.set(L.lampX, lampBaseY + 0.052, -L.curbZ);
    animGroup.add(lampLens);
    lampLensGeo.dispose();

    const cageGeo = new THREE.TorusGeometry(L.rLamp + 0.010, 0.007, 6, 12, Math.PI);
    for (const [ci, rotY] of [0, Math.PI * 0.5].entries()) {
        const cage = makeMesh(`bulkhead_lamp_cage_${ci + 1}`, cageGeo, matBrass);
        cage.position.set(L.lampX, lampBaseY + 0.054, -L.curbZ);
        cage.rotation.y = rotY;
        animGroup.add(cage);
    }
    cageGeo.dispose();

    // Tertiary riverbed/sewer concrete rubble pebbles seated into channel bed under water
    const pebbleCoords = [
        [-0.72, -0.18, 0.052],
        [-0.36, 0.22, 0.044],
        [-0.08, -0.14, 0.058],
        [0.24, 0.16, 0.046],
        [0.58, -0.20, 0.050],
        [0.78, 0.12, 0.042]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, pz, rPebble] = pebbleCoords[i];
        const pGeo = makeFaceted(makeSmoothBlob(rPebble, {
            wSeg: 6,
            hSeg: 5,
            amp: 0.22,
            scaleX: 1.25,
            scaleY: 0.58,
            scaleZ: 1.05,
            seed: 100 + i * 17
        }));
        const pebble = makeMesh(`bed_pebble_${i + 1}`, pGeo, matPebble);
        pebble.position.set(px, -L.channelDepth + rPebble * 0.24, pz * (L.channelW * 0.72));
        pebble.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(pebble);
        pGeo.dispose();
    }

    // Chunky anchor bolts securing the iron brink guards
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);
    const boltPositions = [
        [-0.82, L.guardZ],
        [0.82, L.guardZ],
        [-0.82, -L.guardZ],
        [0.82, -L.guardZ]
    ];
    for (let i = 0; i < boltPositions.length; i++) {
        const bolt = makeMesh(`walkway_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(boltPositions[i][0], 0.020, boltPositions[i][1]);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Front walkway sector stencil decal via mountSurfaceDecal
    mountSurfaceDecal('stencil_decal_front', walkwayFront, matStencil, [0.46, 0.23], {
        face: '+y',
        surfaceOffset: 0.0045,
        offsetUV: [0.46, 0.0],
        conformToSurface: 'auto'
    });

    // Optional bolted cast-iron inspection grate bridge spanning across the channel
    const bridgeNodes = [];
    if (hasGrateBridge) {
        const bridgeSpanD = L.channelW + 0.26;
        const bridgeY = lampBaseY + 0.014;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.044, bridgeSpanD, 0.008, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rail = markNamedPart(makeMesh(`grate_bridge_rail_${tag}`, railGeo, matIron));
            rail.position.set(sgn * L.bridgeHalfW, bridgeY, 0);
            animGroup.add(rail);
            bridgeNodes.push(rail);
        }
        railGeo.dispose();

        const slatCount = 5;
        const slatSpanZ = L.channelW + 0.06;
        const slatGeo = makeRoundedBox(L.bridgeHalfW * 2.0 - 0.036, 0.024, 0.068, 0.006, 1, 2.4);
        for (let i = 0; i < slatCount; i++) {
            const t = slatCount === 1 ? 0.5 : i / (slatCount - 1);
            const sz = -slatSpanZ * 0.5 + t * slatSpanZ;
            const slat = makeMesh(`grate_bridge_slat_${i + 1}`, slatGeo, matIron);
            slat.position.set(0, bridgeY + 0.004, sz);
            animGroup.add(slat);
            bridgeNodes.push(slat);
        }
        slatGeo.dispose();

        const hazardToeGeo = makeRoundedBox(L.bridgeHalfW * 2.0 + 0.04, 0.020, 0.036, 0.005, 1, 2.4);
        const rampGeo = makeRoundedBox(L.bridgeHalfW * 2.0 + 0.02, 0.026, 0.14, 0.006, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'f' : 'b';
            const toe = makeMesh(`grate_hazard_toe_${tag}`, hazardToeGeo, matHazard);
            toe.position.set(0, bridgeY + 0.018, sgn * (bridgeSpanD * 0.5 - 0.024));
            animGroup.add(toe);
            bridgeNodes.push(toe);

            const ramp = makeMesh(`grate_approach_ramp_${tag}`, rampGeo, matIron);
            ramp.position.set(0, bridgeY * 0.5 - 0.004, sgn * (bridgeSpanD * 0.5 + 0.048));
            ramp.rotation.x = sgn * 0.34;
            animGroup.add(ramp);
            bridgeNodes.push(ramp);
        }
        hazardToeGeo.dispose();
        rampGeo.dispose();

        const cleatGeo = makeRoundedBox(0.068, 0.032, 0.052, 0.006, 1, 2.4);
        const cleatOffsets = [
            [-L.bridgeHalfW - 0.024, L.curbZ],
            [L.bridgeHalfW + 0.024, L.curbZ],
            [-L.bridgeHalfW - 0.024, -L.curbZ],
            [L.bridgeHalfW + 0.024, -L.curbZ]
        ];
        for (let i = 0; i < cleatOffsets.length; i++) {
            const cleat = makeMesh(`grate_anchor_cleat_${i + 1}`, cleatGeo, matBrass);
            cleat.position.set(cleatOffsets[i][0], lampBaseY + 0.006, cleatOffsets[i][1]);
            animGroup.add(cleat);
            bridgeNodes.push(cleat);
        }
        cleatGeo.dispose();
    }

    // Standard 2m modular snap sockets + outflow pipe port
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('pipe_port', animGroup, [L.pipeX, L.pipeY, -(L.channelHalfW - 0.08)], [0, 0, 0], { accepts: ['pipe_port', 'vfx_trail'] });

    // Analytical colliders preserving the open channel trench
    addAutoCollider(walkwayFront, { name: 'col_walkway_front', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(walkwayBack, { name: 'col_walkway_back', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(channelBed, { name: 'col_channel_bed', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (bridgeNodes.length > 0) {
        addAutoCollider(bridgeNodes, { name: 'col_grate_bridge', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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