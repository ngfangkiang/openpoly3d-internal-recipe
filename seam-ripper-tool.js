// Asset: seam_ripper_tool | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted tailor's seam ripper with ergonomic grip, brass ferrule, forked steel blade,
// glossy safety ball, fluted translucent cap, and companion thread spool on a display plinth.

export const meta = {
    id: 'seam_ripper_tool',
    name: 'Seam Ripper Tool',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'craft_tool', 'customizable_colorway'],
    sceneTags: ['sewing', 'tailor', 'craft', 'tool', 'seam_ripper', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    socketDescriptions: {
        label_anchor: 'Above the forked blade tip for product callout or status badges',
        grip: 'Center of the ergonomic handle for tool attachment or inspection'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'atelier_crimson',
            options: ['atelier_crimson', 'brass_walnut', 'mint_studio']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        handleThickness: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.20,
            step: 0.05
        },
        hasProtectiveCap: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasThreadSpool: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.20,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Atelier Crimson Kit',
            values: { colorway: 'atelier_crimson', accentColor: '', handleThickness: 1.0, hasProtectiveCap: true, hasThreadSpool: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Studio Ripper',
            values: { colorway: 'mint_studio', accentColor: '', handleThickness: 0.85, hasProtectiveCap: false, hasThreadSpool: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Artisan Walnut Deluxe',
            values: { colorway: 'brass_walnut', accentColor: '', handleThickness: 1.20, hasProtectiveCap: true, hasThreadSpool: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Atelier Showcase',
            values: { colorway: 'atelier_crimson', accentColor: '#FF3B6B', handleThickness: 1.05, hasProtectiveCap: true, hasThreadSpool: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tailor Spool Edition',
            values: { colorway: 'brass_walnut', accentColor: '#FF9E2C', handleThickness: 0.95, hasProtectiveCap: false, hasThreadSpool: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'tailor_fabric_shears',
        'wooden_pincushion_set',
        'brass_sewing_thimble',
        'measuring_tape_reel'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['atelier_crimson', 'brass_walnut', 'mint_studio'], 'atelier_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleThickness = clamp(options.handleThickness, 0.85, 1.20, 1.0);
    const hasProtectiveCap = options.hasProtectiveCap !== undefined ? Boolean(options.hasProtectiveCap) : true;
    const hasThreadSpool = options.hasThreadSpool !== undefined ? Boolean(options.hasThreadSpool) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({
        colorway, accentColor, handleThickness, hasProtectiveCap, hasThreadSpool, nightMode, scale: S
    });

    const PALETTES = {
        atelier_crimson: {
            handle: '#C93B4B', grip: '#2D313A', brass: '#D4A24C', steel: '#C2CDD8',
            plinth: '#262B34', felt: '#46333A', wood: '#9C6B3F', thread: '#E8B84B',
            ball: '#E62E3D', glow: '#FF9E2C'
        },
        brass_walnut: {
            handle: '#7A4B2A', grip: '#3A281E', brass: '#E0AE52', steel: '#BCC7D2',
            plinth: '#2B231E', felt: '#2E4C3B', wood: '#B07B4B', thread: '#C93B4B',
            ball: '#D92B3A', glow: '#FF9E2C'
        },
        mint_studio: {
            handle: '#4BA88A', grip: '#2B363C', brass: '#C8CFD8', steel: '#C8D3DE',
            plinth: '#252C34', felt: '#354852', wood: '#A87C52', thread: '#2F6FD6',
            ball: '#FF4757', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.atelier_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const ballHex = resolveHex(accentColor, pal.ball);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const T = handleThickness;
    const footH = 0.024 * S;
    const plinthW = 0.78 * S;
    const plinthH = 0.115 * S;
    const plinthD = 0.44 * S;
    const plinthTopY = footH + plinthH;
    const cradleH = 0.072 * S;
    const handleBaseY = plinthTopY + 0.022 * S;
    const handleH = 0.56 * S;
    const handleMidY = handleBaseY + handleH * 0.48;
    const ferruleBaseY = handleBaseY + handleH - 0.012 * S;
    const ferruleH = 0.088 * S;
    const shankBaseY = ferruleBaseY + ferruleH - 0.014 * S;
    const shankH = 0.095 * S;
    const forkBaseY = shankBaseY + shankH - 0.010 * S;
    const bladeTopY = forkBaseY + 0.268 * S;

    const L = strictLayout({
        S, T, footH, plinthW, plinthH, plinthD, plinthTopY, cradleH,
        handleBaseY, handleH, handleMidY, ferruleBaseY, ferruleH,
        shankBaseY, shankH, forkBaseY, bladeTopY,
        rCradle: 0.092 * S,
        rHandleBase: 0.064 * S * T,
        rHandleSwell: 0.076 * S * T,
        rHandleNeck: 0.044 * S * T,
        rFerrule: 0.042 * S * T,
        rBall: 0.026 * S,
        capDockX: 0.255 * S,
        spoolX: -0.255 * S
    });

    const matHandle = makeMat('mat_ripper_handle', 'primary_surface', {
        color: pal.handle, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.72
    });
    const matGrip = makeMat('mat_ripper_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_ripper_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_ripper_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_ripper_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matFelt = makeMat('mat_ripper_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_ripper_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matThread = makeMat('mat_ripper_thread', 'cloth_accent', {
        color: pal.thread, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_ripper_cap_glass', 'glass_clear', {
        color: '#E6F4FA', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matSafetyBall = makeMat('mat_ripper_ball', 'emissive_core', {
        color: ballHex, roughness: 0.10, metalness: 0.08, hdrClearcoat: 0.90,
        emissive: ballHex, emissiveIntensity: nightMode ? 1.25 : 0.14,
        dayEmissive: ballHex, dayEmissiveIntensity: 0.14,
        nightEmissive: ballHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matGlow = makeMat('mat_ripper_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.atelier_crimson;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.ball);
        if (matByName.mat_ripper_handle) matByName.mat_ripper_handle.color.set(p.handle);
        if (matByName.mat_ripper_grip) matByName.mat_ripper_grip.color.set(p.grip);
        if (matByName.mat_ripper_brass) matByName.mat_ripper_brass.color.set(p.brass);
        if (matByName.mat_ripper_steel) matByName.mat_ripper_steel.color.set(p.steel);
        if (matByName.mat_ripper_plinth) matByName.mat_ripper_plinth.color.set(p.plinth);
        if (matByName.mat_ripper_felt) matByName.mat_ripper_felt.color.set(p.felt);
        if (matByName.mat_ripper_wood) matByName.mat_ripper_wood.color.set(p.wood);
        if (matByName.mat_ripper_thread) matByName.mat_ripper_thread.color.set(p.thread);
        if (matByName.mat_ripper_ball) {
            matByName.mat_ripper_ball.color.set(bHex);
            setDayEmissive(matByName.mat_ripper_ball, bHex, 0.14);
            setNightEmissive(matByName.mat_ripper_ball, bHex, 1.25);
        }
        if (matByName.mat_ripper_glow) {
            matByName.mat_ripper_glow.color.set(gHex);
            setDayEmissive(matByName.mat_ripper_glow, gHex, 0.24);
            setNightEmissive(matByName.mat_ripper_glow, gHex, 1.45);
        }
    });

    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
    const plinth = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.095 * S, L.footH + 0.010 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.40), (L.footH + 0.010 * S) * 0.5, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const trayGeo = makeRecessedPanel(L.plinthW * 0.88, 0.030 * S, L.plinthD * 0.80, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('plinth_felt_tray', trayGeo, matFelt));
    trayMesh.position.set(0, L.plinthTopY - 0.005 * S, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const plaqueBezelGeo = makeRoundedBox(0.32 * S, 0.072 * S, 0.032 * S, 0.010 * S, 2, roleProfile.smoothness);
    const plaqueBezel = markNamedPart(makeMesh('plinth_plaque_bezel', plaqueBezelGeo, matBrass));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_ripper_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.setLineDash([12, 8]);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(32, h * 0.56);
        ctx2d.lineTo(w - 32, h * 0.56);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.fillStyle = '#F7F3EC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEAM RIPPER', w * 0.5, h * 0.34, w - 64);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('ATELIER PRECISION STEEL', w * 0.5, h * 0.78, w - 64);
    }, {
        width: 512, height: 144, transparent: false, roughness: 0.30, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('plinth_plaque_face', plaqueBezel, matPlaqueDecal, [0.28 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlateGeo = makeRecessedPanel(0.30 * S, 0.064 * S, 0.026 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
    const rearPlate = makeMesh('plinth_rear_plate', rearPlateGeo, matBrass);
    mountOnBounds(rearPlate, plinth, '-z', 0.008 * S, [0, 0, 0], animGroup);
    rearPlateGeo.dispose();

    const cradleGeo = makeLatheProfile([
        [0, 0], [L.rCradle, 0], [L.rCradle * 0.96, L.cradleH * 0.35],
        [L.rCradle * 0.84, L.cradleH * 0.85], [L.rCradle * 0.78, L.cradleH], [0, L.cradleH]
    ], 20);
    const cradleMesh = markNamedPart(makeMesh('ripper_cradle_cup', cradleGeo, matBrass));
    cradleMesh.position.set(0, L.plinthTopY - 0.012 * S, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const glowRingGeo = new THREE.TorusGeometry(L.rCradle * 0.83, 0.009 * S, 8, 24);
    const glowRing = markNamedPart(makeMesh('ripper_cradle_glow_ring', glowRingGeo, matGlow, false));
    glowRing.rotation.x = Math.PI * 0.5;
    glowRing.position.set(0, L.plinthTopY + L.cradleH - 0.016 * S, 0);
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    const handleGeo = makeLatheProfile([
        [0, 0],
        [L.rHandleBase * 0.92, 0],
        [L.rHandleBase, L.handleH * 0.08],
        [L.rHandleBase * 0.84, L.handleH * 0.24],
        [L.rHandleSwell, L.handleH * 0.54],
        [L.rHandleSwell * 0.92, L.handleH * 0.72],
        [L.rHandleNeck * 1.10, L.handleH * 0.88],
        [L.rHandleNeck, L.handleH],
        [0, L.handleH]
    ], 24, [1.0, 1.0, 0.78]);
    const handleMesh = markNamedPart(makeMesh('ripper_handle_body', handleGeo, matHandle));
    handleMesh.position.set(0, L.handleBaseY, 0);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const pommelRingGeo = new THREE.TorusGeometry(L.rHandleBase * 0.94, 0.010 * S, 8, 20);
    const pommelRing = makeMesh('ripper_pommel_collar', pommelRingGeo, matBrass);
    pommelRing.rotation.x = Math.PI * 0.5;
    pommelRing.scale.set(1.0, 0.78, 1.0);
    pommelRing.position.set(0, L.handleBaseY + L.handleH * 0.14, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const gripPadGeo = makeRoundedBox(L.rHandleSwell * 1.18, L.handleH * 0.38, 0.022 * S, 0.010 * S, 2, roleProfile.smoothness);
    const ribGeo = makeRoundedBox(L.rHandleSwell * 0.98, 0.013 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const padZ = sz * (L.rHandleSwell * 0.72);
        const pad = markNamedPart(makeMesh(`ripper_grip_pad_${tag}`, gripPadGeo, matGrip));
        pad.position.set(0, L.handleBaseY + L.handleH * 0.54, padZ);
        animGroup.add(pad);

        for (const [rIdx, ryOff] of [[1, -0.058 * S], [2, 0], [3, 0.058 * S]]) {
            const rib = makeMesh(`ripper_grip_rib_${tag}_${rIdx}`, ribGeo, matBrass);
            rib.position.set(0, L.handleBaseY + L.handleH * 0.54 + ryOff, padZ + sz * 0.009 * S);
            animGroup.add(rib);
        }
    }
    gripPadGeo.dispose();
    ribGeo.dispose();

    const matMedallion = makeCanvasDecal('mat_ripper_medallion', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#F7F3EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, h * 0.72);
        ctx2d.lineTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.66, h * 0.72);
        ctx2d.stroke();
    }, { size: 128, clipCircle: true, roughness: 0.28, metalness: 0.25 });
    mountSurfaceDecal('ripper_handle_medallion', handleMesh, matMedallion, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, -L.handleH * 0.25], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rFerrule * 1.12, 0],
        [L.rFerrule * 1.06, L.ferruleH * 0.25],
        [L.rFerrule * 0.92, L.ferruleH * 0.80],
        [L.rFerrule * 0.80, L.ferruleH],
        [0, L.ferruleH]
    ], 20);
    const ferruleMesh = markNamedPart(makeMesh('ripper_brass_ferrule', ferruleGeo, matBrass));
    ferruleMesh.position.set(0, L.ferruleBaseY, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const fRingGeo = new THREE.TorusGeometry(L.rFerrule * 1.02, 0.0075 * S, 8, 20);
    for (const [fIdx, fyFrac] of [[1, 0.26], [2, 0.68]]) {
        const fRing = makeMesh(`ripper_ferrule_ring_${fIdx}`, fRingGeo, matSteel);
        fRing.rotation.x = Math.PI * 0.5;
        fRing.position.set(0, L.ferruleBaseY + L.ferruleH * fyFrac, 0);
        animGroup.add(fRing);
    }
    fRingGeo.dispose();

    const shankGeo = makeLatheProfile([
        [0, 0],
        [0.025 * S, 0],
        [0.021 * S, L.shankH * 0.65],
        [0.022 * S, L.shankH],
        [0, L.shankH]
    ], 16);
    const shankMesh = markNamedPart(makeMesh('ripper_steel_shank', shankGeo, matSteel));
    shankMesh.position.set(0, L.shankBaseY, 0);
    animGroup.add(shankMesh);
    shankGeo.dispose();

    const bladePts = [
        [-0.024 * S, -0.022 * S],
        [0.024 * S, -0.022 * S],
        [0.044 * S, 0.030 * S],
        [0.068 * S, 0.088 * S],
        [0.062 * S, 0.132 * S],
        [0.040 * S, 0.122 * S],
        [0.022 * S, 0.072 * S],
        [0.002 * S, 0.052 * S],
        [-0.016 * S, 0.078 * S],
        [-0.024 * S, 0.168 * S],
        [-0.014 * S, 0.242 * S],
        [-0.024 * S, 0.268 * S],
        [-0.048 * S, 0.228 * S],
        [-0.056 * S, 0.132 * S],
        [-0.038 * S, 0.036 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.022 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('ripper_forked_blade', bladeGeo, matSteel));
    bladeMesh.position.set(0, L.forkBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.032 * S, 0.030 * S, 0.007 * S, 2, 2.5));
    const bolsterMesh = makeMesh('ripper_blade_bolster', bolsterGeo, matGrip);
    bolsterMesh.position.set(0, L.forkBaseY - 0.008 * S, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const ballGeo = new THREE.SphereGeometry(L.rBall, 16, 12);
    const safetyBall = markNamedPart(makeMesh('ripper_safety_ball', ballGeo, matSafetyBall, false));
    safetyBall.position.set(0.054 * S, L.forkBaseY + 0.132 * S, 0);
    animGroup.add(safetyBall);
    ballGeo.dispose();

    if (hasProtectiveCap) {
        const capDockGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.064 * S, 0.034 * S], [0.058 * S, 0.042 * S], [0, 0.042 * S]
        ], 18);
        const capDock = markNamedPart(makeMesh('ripper_cap_dock', capDockGeo, matBrass));
        capDock.position.set(L.capDockX, L.plinthTopY - 0.010 * S, 0);
        animGroup.add(capDock);
        capDockGeo.dispose();

        const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', animGroup, [L.capDockX, L.plinthTopY + 0.018 * S, 0], {
            role: 'cap_slide',
            kind: 'prismatic_slide',
            axes: ['y'],
            limitsMeters: { y: [0, 0.18 * S] },
            defaultOpenRatio: 0
        }));

        const capRimGeo = new THREE.TorusGeometry(0.054 * S, 0.008 * S, 8, 20);
        const capRim = makeMesh('ripper_cap_rim', capRimGeo, matBrass);
        capRim.rotation.x = Math.PI * 0.5;
        capRim.position.set(0, 0.008 * S, 0);
        capPivot.add(capRim);
        capRimGeo.dispose();

        const capH = 0.34 * S;
        const capGeo = makeLatheProfile([
            [0, 0],
            [0.054 * S, 0],
            [0.052 * S, capH * 0.55],
            [0.042 * S, capH * 0.88],
            [0.022 * S, capH * 0.97],
            [0, capH]
        ], 20);
        const capMesh = markNamedPart(makeMesh('ripper_cap_shell', capGeo, matGlass, false));
        capMesh.position.set(0, 0, 0);
        capPivot.add(capMesh);
        capGeo.dispose();

        const clipPts = [
            [0, capH * 0.82], [0.024 * S, capH * 0.80], [0.026 * S, capH * 0.22],
            [0.016 * S, capH * 0.16], [0.012 * S, capH * 0.24], [0.014 * S, capH * 0.72], [0, capH * 0.74]
        ];
        const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipPts, 0.016 * S, 0.003 * S, {
            axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
        }));
        const clipMesh = makeMesh('ripper_cap_clip', clipGeo, matBrass);
        clipMesh.position.set(0.044 * S, 0, 0);
        capPivot.add(clipMesh);
        clipGeo.dispose();
    }

    if (hasThreadSpool) {
        const spoolH = 0.21 * S;
        const spoolWoodGeo = makeLatheProfile([
            [0, 0],
            [0.066 * S, 0],
            [0.066 * S, 0.026 * S],
            [0.042 * S, 0.036 * S],
            [0.042 * S, spoolH - 0.036 * S],
            [0.066 * S, spoolH - 0.026 * S],
            [0.066 * S, spoolH],
            [0, spoolH]
        ], 20);
        const spoolWood = markNamedPart(makeMesh('tailor_spool_wood', spoolWoodGeo, matWood));
        spoolWood.position.set(L.spoolX, L.plinthTopY - 0.010 * S, 0.010 * S);
        animGroup.add(spoolWood);
        spoolWoodGeo.dispose();

        const threadCoreGeo = makeLatheProfile([
            [0, 0.026 * S],
            [0.056 * S, 0.028 * S],
            [0.059 * S, spoolH * 0.50],
            [0.056 * S, spoolH - 0.028 * S],
            [0, spoolH - 0.026 * S]
        ], 20);
        const threadCore = markNamedPart(makeMesh('tailor_spool_thread', threadCoreGeo, matThread));
        threadCore.position.set(L.spoolX, L.plinthTopY - 0.010 * S, 0.010 * S);
        animGroup.add(threadCore);
        threadCoreGeo.dispose();

        const wrapGeo = wrapRibbonOnSurface(0.059 * S, 0.040 * S, spoolH - 0.040 * S, {
            turns: 3.5, samples: 40, thickness: 0.005 * S, width: 0.010 * S, embed: 0.002 * S, profile: 'round'
        });
        const wrapMesh = makeMesh('tailor_spool_wrap', wrapGeo, matBrass);
        wrapMesh.position.set(L.spoolX, L.plinthTopY - 0.010 * S, 0.010 * S);
        animGroup.add(wrapMesh);
        wrapGeo.dispose();

        const pinBase = [L.spoolX - 0.020 * S, L.plinthTopY + spoolH * 0.52, 0.038 * S];
        const pinTip = [L.spoolX - 0.072 * S, L.plinthTopY + spoolH + 0.055 * S, 0.062 * S];
        makeStrutBetween('tailor_pin_shaft', pinBase, pinTip, [0.004 * S, 0.004 * S], matSteel, {
            embedA: 0.018 * S, embedB: 0.006 * S, radialSeg: 8, parent: animGroup
        });
        const pinHeadGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
        const pinHead = makeMesh('tailor_pin_head', pinHeadGeo, matSafetyBall, false);
        pinHead.position.set(pinTip[0], pinTip[1], pinTip[2]);
        animGroup.add(pinHead);
        pinHeadGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.bladeTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.handleMidY, 0], [0, 0, 0], { provides: 'tool' });

    addAutoCollider(animGroup, { name: 'col_seam_ripper_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}