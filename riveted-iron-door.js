// Asset: riveted_iron_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m riveted iron fortress door with stone archway, articulated hinge rig,
// recessed vestibule, forged cross-straps, viewport grate, and caged wall lanterns.

export const meta = {
    id: 'riveted_iron_door',
    name: 'Riveted Iron Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_2m_snap', 'openable_door', 'tiling_wall'],
    sceneTags: ['dungeon', 'door', 'iron', 'riveted', 'modular', 'fortress'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'forged_iron',
            options: ['forged_iron', 'gunmetal_vault', 'rusted_citadel']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasViewportGrate: { type: 'boolean', group: 'structure', default: true },
        hasWallLanterns: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Forged Iron Fortress Door',
            values: {
                colorway: 'forged_iron',
                accentColor: '',
                wallHeight: 3.0,
                hasViewportGrate: true,
                hasWallLanterns: true,
                openAmount: 0.0,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Low Sealed Bulkhead',
            values: {
                colorway: 'forged_iron',
                accentColor: '',
                wallHeight: 2.6,
                hasViewportGrate: false,
                hasWallLanterns: false,
                openAmount: 0.0,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Tall Open Vault Door',
            values: {
                colorway: 'gunmetal_vault',
                accentColor: '',
                wallHeight: 3.4,
                hasViewportGrate: true,
                hasWallLanterns: true,
                openAmount: 0.8,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Lit Night Watch',
            values: {
                colorway: 'forged_iron',
                accentColor: '#FF9E2C',
                wallHeight: 3.0,
                hasViewportGrate: false,
                hasWallLanterns: true,
                openAmount: 0.4,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Rusted Citadel Grate',
            values: {
                colorway: 'rusted_citadel',
                accentColor: '#3FB950',
                wallHeight: 3.2,
                hasViewportGrate: true,
                hasWallLanterns: false,
                openAmount: 0.6,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'iron_portcullis_gate',
        'stone_dungeon_wall',
        'chained_prison_bars',
        'dungeon_torch_sconce'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_iron', 'gunmetal_vault', 'rusted_citadel'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasViewportGrate = options.hasViewportGrate !== undefined ? Boolean(options.hasViewportGrate) : true;
    const hasWallLanterns = options.hasWallLanterns !== undefined ? Boolean(options.hasWallLanterns) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway, accentColor, wallHeight, hasViewportGrate, hasWallLanterns, openAmount, nightMode
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        forged_iron: {
            stone: '#6B7380',
            stoneTrim: '#4E5562',
            ironMain: '#3B424D',
            ironTrim: '#525B69',
            brass: '#C99848',
            glow: '#FF9E2C'
        },
        gunmetal_vault: {
            stone: '#5E6876',
            stoneTrim: '#424A56',
            ironMain: '#2E3642',
            ironTrim: '#637082',
            brass: '#D4AF5A',
            glow: '#00E5FF'
        },
        rusted_citadel: {
            stone: '#776D65',
            stoneTrim: '#564E48',
            ironMain: '#4A3D39',
            ironTrim: '#6C5347',
            brass: '#B87B43',
            glow: '#FF7B29'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.42,
        corniceH: 0.22,
        corniceCapH: 0.036,
        doorW: 1.12,
        doorH: 2.04,
        frameThick: 0.088,
        thresholdH: 0.044,
        doorThick: 0.084,
        vestibuleD: 0.24,
        rRivet: 0.017,
        rBarrel: 0.026,
        rRing: 0.062,
        hasViewportGrate,
        hasWallLanterns,
        openAmount
    });

    const matStone = makeMat('mat_door_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matStoneTrim = makeMat('mat_door_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim,
        roughness: 0.82,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matIronMain = makeMat('mat_door_iron_main', 'primary_surface', {
        color: pal.ironMain,
        roughness: 0.36,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matIronTrim = makeMat('mat_door_iron_trim', 'secondary_trim', {
        color: pal.ironTrim,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.90,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_door_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_door_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_door_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A32';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#C99848';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#D4A24C';
        for (const [rx, ry] of [[34, 34], [w - 34, 34], [34, h - 34], [w - 34, h - 34]]) {
            ctx.beginPath();
            ctx.arc(rx, ry, 10, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#E6EEF8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WARD IV', w * 0.5, h * 0.52, w - 96);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_door_stone) matByName.mat_door_stone.color.set(p.stone);
        if (matByName.mat_door_stone_trim) matByName.mat_door_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_door_iron_main) matByName.mat_door_iron_main.color.set(p.ironMain);
        if (matByName.mat_door_iron_trim) matByName.mat_door_iron_trim.color.set(p.ironTrim);
        if (matByName.mat_door_brass) matByName.mat_door_brass.color.set(p.brass);
        if (matByName.mat_door_glow) {
            matByName.mat_door_glow.color.set(g);
            setDayEmissive(matByName.mat_door_glow, g, 0.28);
            setNightEmissive(matByName.mat_door_glow, g, 1.6);
        }
    });

    // --- 1. Modular 2.000m Stone Archway Shell ---
    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.012, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.06, L.wallD + 0.046, 0.012, 1, 2.6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matStoneTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matStoneTrim);
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.055), (L.doorH + 0.06) * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();

    const headerH = pierH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const corniceBaseH = L.corniceH - L.corniceCapH;
    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, corniceBaseH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStoneTrim
    ));
    cornice.position.set(0, pierH + corniceBaseH * 0.5, 0);
    animGroup.add(cornice);

    const copingGeo = makeRoundedBox(0.62, L.corniceCapH, L.wallD + 0.11, 0.010, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const cx = (i - 1) * 0.65;
        const coping = makeMesh(`wall_cornice_coping_${i + 1}`, copingGeo, matStone);
        coping.position.set(cx, L.wallH - L.corniceCapH * 0.5, 0);
        animGroup.add(coping);
    }
    copingGeo.dispose();

    const ashlarSpecs = [
        [-0.80, 0.92, L.wallD * 0.5 + 0.008],
        [0.79, 1.38, L.wallD * 0.5 + 0.008],
        [-0.78, 2.24, L.wallD * 0.5 + 0.008],
        [0.80, 0.88, -(L.wallD * 0.5 + 0.008)],
        [-0.79, 1.56, -(L.wallD * 0.5 + 0.008)],
        [0.0, L.doorH + headerH * 0.56, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.14, 0.024, 0.008, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matStoneTrim);
        block.position.set(ax, ay, az);
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // --- 2. Heavy Riveted Iron Frame Surround & Recessed Vestibule ---
    const frameD = L.wallD + 0.056;
    const innerW = L.doorW - L.frameThick * 2;
    const innerH = L.doorH - L.frameThick - L.thresholdH;

    const threshold = markNamedPart(makeMesh(
        'door_threshold_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.008, L.thresholdH, frameD + 0.024, 0.008, 1, 2.6)),
        matIronTrim
    ));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, innerH, frameD, 0.010, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = markNamedPart(makeMesh(`door_frame_jamb_${tag}`, jambGeo, matIronTrim));
        jamb.position.set(sgn * (L.doorW * 0.5 - L.frameThick * 0.5), L.thresholdH + innerH * 0.5, 0);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const lintel = markNamedPart(makeMesh(
        'door_frame_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.12, L.frameThick + 0.04, frameD + 0.018, 0.012, 1, 2.6)),
        matIronTrim
    ));
    lintel.position.set(0, L.doorH - L.frameThick * 0.5 + 0.02, 0);
    animGroup.add(lintel);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.13], [0.12, 0.13], [0.08, -0.12], [-0.08, -0.12]],
        frameD + 0.042,
        0.012,
        { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('door_arch_keystone', keystoneGeo, matIronMain));
    keystone.position.set(0, L.doorH + 0.03, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const vestibule = markNamedPart(makeMesh(
        'door_vestibule',
        makeRecessedPanel(innerW - 0.008, innerH, L.vestibuleD, 0.048, 0.20, 0.008),
        matIronMain
    ));
    vestibule.position.set(0, L.thresholdH + innerH * 0.5, -0.05);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // --- 3. Articulated Riveted Iron Door Leaf (Hinge Pivot) ---
    const hingeX = -innerW * 0.5 + 0.010;
    const hingeZ = L.wallD * 0.5 - 0.012;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.thresholdH, hingeZ], {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-105, 0] },
        defaultOpenRatio: L.openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', {
        rot: [0, -L.openAmount * 1.48, 0]
    });

    const leafW = innerW - 0.022;
    const leafH = innerH - 0.016;
    const doorSlab = markNamedPart(makeMesh(
        'door_iron_slab',
        makeRoundedBox(leafW, leafH, L.doorThick, 0.012, 2, 2.5),
        matIronMain
    ));
    doorSlab.position.set(leafW * 0.5, leafH * 0.5, 0);
    doorOff.add(doorSlab);

    const railD = L.doorThick + 0.022;
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, leafH - 0.012, railD, 0.008, 1, 2.6));
    for (const [tag, sx] of [['hinge', 0.048], ['latch', leafW - 0.048]]) {
        const stile = makeMesh(`door_stile_${tag}`, stileGeo, matIronTrim);
        stile.position.set(sx, leafH * 0.5, 0);
        doorOff.add(stile);
    }
    stileGeo.dispose();

    const horizRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.16, 0.092, railD, 0.008, 1, 2.6));
    const railHeights = [
        ['bottom', 0.056],
        ['mid', leafH * 0.52],
        ['top', leafH - 0.056]
    ];
    let midRailMesh = null;
    for (const [tag, ry] of railHeights) {
        const rail = makeMesh(`door_rail_${tag}`, horizRailGeo, matIronTrim);
        rail.position.set(leafW * 0.5, ry, 0);
        doorOff.add(rail);
        if (tag === 'mid') midRailMesh = rail;
    }
    horizRailGeo.dispose();

    if (midRailMesh) {
        mountSurfaceDecal('door_foundry_plaque', midRailMesh, plaqueDecalMat, [0.34, 0.072], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.76, 0.076, L.doorThick + 0.036, 0.008, 1, 2.7));
    const barrelGeo = new THREE.CylinderGeometry(L.rBarrel, L.rBarrel, 0.12, 8);
    const strapYs = [0.28, leafH * 0.52, leafH - 0.28];
    for (let i = 0; i < strapYs.length; i++) {
        const sy = strapYs[i];
        const strap = markNamedPart(makeMesh(`door_hinge_strap_${i + 1}`, strapGeo, matIronTrim));
        strap.position.set(leafW * 0.39, sy, 0);
        doorOff.add(strap);

        const barrel = makeMesh(`door_hinge_barrel_${i + 1}`, barrelGeo, matBrass);
        barrel.position.set(0.0, sy, 0.022);
        doorOff.add(barrel);
    }
    strapGeo.dispose();
    barrelGeo.dispose();

    // Diagonal cross-bracing inside the lower bay (front & back)
    const lowerBotY = 0.12;
    const lowerTopY = leafH * 0.52 - 0.06;
    for (const zSgn of [-1, 1]) {
        const zFace = zSgn * (L.doorThick * 0.5 + 0.006);
        const tag = zSgn > 0 ? 'front' : 'back';
        makeStrutBetween(
            `door_cross_brace_a_${tag}`,
            [0.10, lowerBotY, zFace],
            [leafW - 0.10, lowerTopY, zFace],
            0.018,
            matIronTrim,
            { embed: 0.012, radialSeg: 6, parent: doorOff }
        );
        makeStrutBetween(
            `door_cross_brace_b_${tag}`,
            [leafW - 0.10, lowerBotY, zFace],
            [0.10, lowerTopY, zFace],
            0.018,
            matIronTrim,
            { embed: 0.012, radialSeg: 6, parent: doorOff }
        );
    }

    // Chunky 1.5x–2.0x dome rivets on both front (+Z) and back (-Z) faces
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const rivetCoords = [];
    for (const rx of [0.048, leafW - 0.048]) {
        for (const ry of [0.14, 0.48, 0.84, 1.18, 1.54, leafH - 0.14]) {
            rivetCoords.push([rx, ry, railD * 0.5 - 0.003]);
        }
    }
    for (const sy of [0.28, leafH - 0.28]) {
        for (const rx of [0.24, 0.44, 0.64]) {
            rivetCoords.push([rx, sy, (L.doorThick + 0.036) * 0.5 - 0.003]);
        }
    }
    let rivetIdx = 0;
    for (const [rx, ry, rz] of rivetCoords) {
        for (const zSgn of [1, -1]) {
            rivetIdx += 1;
            const rivet = makeMesh(`door_rivet_${rivetIdx}`, rivetGeo, matBrass, false);
            rivet.position.set(rx, ry, zSgn * rz);
            rivet.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            doorOff.add(rivet);
        }
    }
    rivetGeo.dispose();

    // Heavy Lock Escutcheon, Forged Ring Handle & Sliding Deadbolt
    const lockX = leafW - 0.14;
    const lockY = leafH * 0.48;
    const lockPlate = markNamedPart(makeMesh(
        'door_lock_escutcheon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, L.doorThick + 0.044, 0.010, 1, 2.6)),
        matIronTrim
    ));
    lockPlate.position.set(lockX, lockY, 0);
    doorOff.add(lockPlate);

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.014, 6, 14);
    const bossGeo = new THREE.CylinderGeometry(0.024, 0.028, 0.026, 8);
    for (const zSgn of [1, -1]) {
        const tag = zSgn > 0 ? 'front' : 'back';
        const boss = makeMesh(`door_handle_boss_${tag}`, bossGeo, matBrass);
        boss.rotation.x = Math.PI * 0.5;
        boss.position.set(lockX, lockY + 0.04, zSgn * (L.doorThick * 0.5 + 0.026));
        doorOff.add(boss);

        const ring = markNamedPart(makeMesh(`door_handle_ring_${tag}`, ringGeo, matBrass));
        ring.position.set(lockX, lockY - 0.02, zSgn * (L.doorThick * 0.5 + 0.042));
        ring.rotation.x = zSgn * 0.16;
        doorOff.add(ring);
    }
    ringGeo.dispose();
    bossGeo.dispose();

    const deadbolt = makeMesh(
        'door_deadbolt_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.036, 0.028, 0.006, 1, 2.5)),
        matBrass
    );
    deadbolt.position.set(lockX + 0.04, lockY + 0.15, L.doorThick * 0.5 + 0.028);
    doorOff.add(deadbolt);

    // --- 4. Structure Knob A: Barred Iron Viewport Grate ---
    if (L.hasViewportGrate) {
        const vpY = leafH * 0.74;
        const vpW = 0.28;
        const vpH = 0.22;
        const vpFrame = markNamedPart(makeMesh(
            'door_viewport_frame',
            makeRecessedPanel(vpW, vpH, L.doorThick + 0.046, 0.034, 0.032, 0.008),
            matIronTrim
        ));
        vpFrame.position.set(leafW * 0.5, vpY, 0);
        doorOff.add(vpFrame);

        const vpGlow = makeMesh(
            'door_viewport_backing',
            makeRoundedBox(vpW - 0.074, vpH - 0.074, 0.016, 0.004, 1, 2.2),
            matGlow,
            false
        );
        vpGlow.position.set(leafW * 0.5, vpY, L.doorThick * 0.5 - 0.012);
        doorOff.add(vpGlow);

        const barGeo = new THREE.CylinderGeometry(0.010, 0.010, vpH - 0.05, 6);
        for (let b = -1; b <= 1; b++) {
            const bar = makeMesh(`door_viewport_bar_${b + 2}`, barGeo, matIronMain);
            bar.position.set(leafW * 0.5 + b * 0.056, vpY, L.doorThick * 0.5 + 0.014);
            doorOff.add(bar);
        }
        barGeo.dispose();
    }

    // --- 5. Structure Knob B: Twin Caged Wall Lanterns ---
    if (L.hasWallLanterns) {
        const lanY = Math.min(L.doorH - 0.18, L.wallH - 0.82);
        const lanZ = L.wallD * 0.5 + 0.12;
        const capGeo = makeBeveledExtrude(
            [[-0.065, -0.04], [0.065, -0.04], [0.032, 0.04], [-0.032, 0.04]],
            0.13,
            0.008,
            { axis: 'z', cornerRadius: 0.008 }
        );
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * 0.78;

            const backplate = makeMesh(
                `lantern_backplate_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.22, 0.028, 0.008, 1, 2.5)),
                matIronMain
            );
            backplate.position.set(lx, lanY, L.wallD * 0.5 + 0.012);
            animGroup.add(backplate);

            makeStrutBetween(
                `lantern_arm_${tag}`,
                [lx, lanY + 0.06, L.wallD * 0.5],
                [lx, lanY + 0.06, lanZ],
                0.014,
                matIronTrim,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `lantern_brace_${tag}`,
                [lx, lanY - 0.07, L.wallD * 0.5],
                [lx, lanY + 0.05, lanZ - 0.02],
                0.011,
                matIronTrim,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );

            const cap = markNamedPart(makeMesh(`lantern_cap_${tag}`, capGeo, matIronMain));
            cap.position.set(lx, lanY + 0.03, lanZ);
            animGroup.add(cap);

            const base = makeMesh(
                `lantern_base_${tag}`,
                makeRoundedBox(0.11, 0.032, 0.11, 0.008, 1, 2.4),
                matIronMain
            );
            base.position.set(lx, lanY - 0.13, lanZ);
            animGroup.add(base);

            const core = markNamedPart(makeMesh(`lantern_core_${tag}`, coreGeo, matGlow, false));
            core.position.set(lx, lanY - 0.055, lanZ);
            animGroup.add(core);
        }
        capGeo.dispose();
        coreGeo.dispose();
    }

    // --- 6. Standard Sockets & Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.28, L.wallD * 0.5 + 0.05], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_door_leaf', type: 'box', parentNode: doorPivot, layer: 'mechanism' });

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