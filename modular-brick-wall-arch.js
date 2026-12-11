// Asset: modular_brick_wall_arch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: static_diorama | 3-Tier Brick Archway
export const meta = {
    id: 'modular_brick_wall_arch',
    name: 'Modular Brick Wall Arch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['modular', 'brick', 'wall', 'arch', 'architecture', 'courtyard', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_terracotta', options: ['heritage_terracotta', 'london_ochre', 'weathered_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archSpan: { type: 'number', group: 'proportion', default: 1.16, min: 0.96, max: 1.32, step: 0.06 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'dentil_cornice', options: ['dentil_cornice', 'stepped_parapet', 'flat_coping'] },
        hasWallLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Heritage Brick Arch',
            values: { colorway: 'heritage_terracotta', accentColor: '', wallHeight: 3.0, archSpan: 1.16, topTrimStyle: 'dentil_cornice', hasWallLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Flat Arch',
            values: { colorway: 'heritage_terracotta', accentColor: '', wallHeight: 2.6, archSpan: 0.96, topTrimStyle: 'flat_coping', hasWallLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Ochre Parapet',
            values: { colorway: 'london_ochre', accentColor: '', wallHeight: 3.4, archSpan: 1.32, topTrimStyle: 'stepped_parapet', hasWallLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Courtyard',
            values: { colorway: 'heritage_terracotta', accentColor: '#FF9E2C', wallHeight: 3.0, archSpan: 1.22, topTrimStyle: 'dentil_cornice', hasWallLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Weathered Slate Parapet',
            values: { colorway: 'weathered_slate', accentColor: '#66D9FF', wallHeight: 3.2, archSpan: 1.08, topTrimStyle: 'stepped_parapet', hasWallLanterns: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_brick_wall_straight', 'modular_brick_wall_window', 'modular_brick_corner_pillar', 'wrought_iron_courtyard_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_terracotta', 'london_ochre', 'weathered_slate'], 'heritage_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archSpan = clamp(options.archSpan, 0.96, 1.32, 1.16);
    const topTrimStyle = pick(options.topTrimStyle, ['dentil_cornice', 'stepped_parapet', 'flat_coping'], 'dentil_cornice');
    const hasWallLanterns = options.hasWallLanterns !== undefined ? Boolean(options.hasWallLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archSpan, topTrimStyle, hasWallLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_terracotta: { brick: '#B2523B', brickDark: '#8A3B2A', trim: '#D6CCBC', iron: '#343A42', brass: '#D4A24C', glow: '#FF9E2C' },
        london_ochre: { brick: '#C29258', brickDark: '#9A6F3E', trim: '#DFD8CA', iron: '#2F353D', brass: '#D4A24C', glow: '#FFB14A' },
        weathered_slate: { brick: '#6B7480', brickDark: '#515964', trim: '#A8B0BA', iron: '#2C3138', brass: '#C49A52', glow: '#66D9FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rArch = archSpan * 0.5;
    const archRise = archSpan * 0.44;
    const archSpringY = Math.min(wallHeight - 0.88, 1.62);
    const corniceH = 0.20;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH,
        bodyTopY: wallHeight - corniceH,
        archW: archSpan,
        rArch,
        archRise,
        archSpringY,
        archCrownY: archSpringY + archRise,
        pierW: (2.0 - archSpan) * 0.5,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBrick = makeMat('mat_brick_primary', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matBrickDark = makeMat('mat_brick_accent', 'stone_mineral', {
        color: pal.brickDark, roughness: 0.86, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_stone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.03,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF4DC', roughness: 0.14, metalness: 0.12,
        transparent: true, opacity: 0.50, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_arch_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#333942';
        ctx.fillRect(10, 18, w - 20, h - 36);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 26, w - 36, h - 52);
        ctx.fillStyle = '#F5E9D3';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCH IV', w * 0.5, h * 0.52, w - 64);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brick_primary) matByName.mat_brick_primary.color.set(p.brick);
        if (matByName.mat_brick_accent) matByName.mat_brick_accent.color.set(p.brickDark);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.trim);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.35);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // 1. Primary Structural Piers (Flush 2.000m flat X mating faces)
    const pierGeo = makeRoundedBox(L.pierW, L.bodyTopY, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.008, L.dadoH, L.wallD + 0.044, 0.012, 1, L.smooth);
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.012, 0.056, L.wallD + 0.064, 0.010, 1, L.smooth));
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, L.archSpringY - 0.04, L.wallD + 0.024, 0.010, 1, L.smooth));
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.010, 0.105, L.wallD + 0.056, 0.012, 1, L.smooth));
    const backPilasterGeo = makeRoundedBox(0.11, L.bodyTopY - L.dadoH - 0.06, 0.036, 0.008, 1, L.smooth);

    const pierNodes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matBrick));
        pier.position.set(pierX, L.bodyTopY * 0.5, 0);
        animGroup.add(pier);
        pierNodes.push(pier);

        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matTrim);
        dadoCap.position.set(pierX, L.dadoH + 0.022, 0);
        animGroup.add(dadoCap);

        const jamb = makeMesh(`arch_jamb_${tag}`, jambGeo, matTrim);
        jamb.position.set(sgn * (L.rArch + 0.038), (L.archSpringY - 0.04) * 0.5, 0);
        animGroup.add(jamb);

        const impost = markNamedPart(makeMesh(`arch_impost_${tag}`, impostGeo, matTrim));
        impost.position.set(pierX, L.archSpringY + 0.01, 0);
        animGroup.add(impost);

        const backPilaster = makeMesh(`wall_back_pilaster_${tag}`, backPilasterGeo, matBrickDark);
        backPilaster.position.set(pierX, L.dadoH + (L.bodyTopY - L.dadoH - 0.06) * 0.5 + 0.03, -(L.wallD * 0.5 + 0.012));
        animGroup.add(backPilaster);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    jambGeo.dispose();
    impostGeo.dispose();
    backPilasterGeo.dispose();

    // 2. Curved Brick Arch Spandrel (True Walk-Through Semicircular Opening, Inset 6mm in Z vs Piers)
    const archSegs = 16;
    const spandrelPts = [];
    const spanHalfX = L.rArch + 0.014;
    spandrelPts.push([-spanHalfX, L.bodyTopY]);
    spandrelPts.push([spanHalfX, L.bodyTopY]);
    spandrelPts.push([spanHalfX, L.archSpringY]);
    for (let i = 0; i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        const ax = Math.cos(ang) * L.rArch;
        const ay = L.archSpringY + Math.sin(ang) * L.archRise;
        spandrelPts.push([ax, ay]);
    }
    spandrelPts.push([-spanHalfX, L.archSpringY]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.012, 0.008, { axis: 'z', bevelSegments: 1 });
    const spandrelMesh = markNamedPart(makeMesh('wall_arch_spandrel', spandrelGeo, matBrick));
    spandrelMesh.position.set(0, 0, 0);
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    // 3. Sculpted Voussoir Arch Ring & Hero Keystone (Front + Back Relief)
    const voussoirCount = 9;
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.145, L.wallD + 0.044, 0.010, 1, L.smooth));
    for (let i = 0; i < voussoirCount; i++) {
        if (i === Math.floor(voussoirCount * 0.5)) continue;
        const frac = (i + 0.5) / voussoirCount;
        const ang = frac * Math.PI;
        const vx = Math.cos(ang) * (L.rArch + 0.048);
        const vy = L.archSpringY + Math.sin(ang) * (L.archRise + 0.048);
        const vMat = i % 2 === 0 ? matBrickDark : matTrim;
        const voussoir = makeMesh(`arch_voussoir_${i + 1}`, voussoirGeo, vMat);
        voussoir.position.set(vx, vy, 0);
        voussoir.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(voussoir);
    }
    voussoirGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.105, 0.13], [0.105, 0.13], [0.068, -0.11], [-0.068, -0.11]],
        L.wallD + 0.072, 0.012, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archCrownY + 0.048, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // 4. Cornice & Top Trim Variations (Strictly within x in [-1.0, +1.0])
    const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }));
    const cornice = markNamedPart(makeMesh('wall_cornice', corniceGeo, matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);
    corniceGeo.dispose();

    const trimNodes = [spandrelMesh, cornice];
    if (topTrimStyle === 'dentil_cornice') {
        const dentilGeo = makeRoundedBox(0.088, 0.072, 0.042, 0.008, 1, L.smooth);
        const dentilCount = 9;
        for (let i = 0; i < dentilCount; i++) {
            const dx = -0.84 + (i / (dentilCount - 1)) * 1.68;
            for (const fz of [-1, 1]) {
                const dentil = makeMesh(`cornice_dentil_${fz > 0 ? 'f' : 'b'}_${i + 1}`, dentilGeo, matTrim);
                dentil.position.set(dx, L.bodyTopY - 0.028, fz * (L.wallD * 0.5 + 0.018));
                animGroup.add(dentil);
            }
        }
        dentilGeo.dispose();

        const capSlab = makeMesh('cornice_top_cap', makeRoundedBox(1.988, 0.044, L.wallD + 0.046, 0.008, 1, L.smooth), matBrickDark);
        capSlab.position.set(0, L.wallH + 0.016, 0);
        animGroup.add(capSlab);
        trimNodes.push(capSlab);
    } else if (topTrimStyle === 'stepped_parapet') {
        const merlonXs = [-0.66, 0.0, 0.66];
        const merlonGeo = makeRoundedBox(0.46, 0.22, L.wallD + 0.02, 0.012, 1, L.smooth);
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.056, L.wallD + 0.052, 0.010, 1, L.smooth));
        for (let i = 0; i < merlonXs.length; i++) {
            const merlon = markNamedPart(makeMesh(`parapet_merlon_${i + 1}`, merlonGeo, matBrick));
            merlon.position.set(merlonXs[i], L.wallH + 0.095, 0);
            const mCap = makeMesh(`parapet_cap_${i + 1}`, merlonCapGeo, matTrim);
            mCap.position.set(merlonXs[i], L.wallH + 0.215, 0);
            animGroup.add(merlon, mCap);
            trimNodes.push(merlon);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else {
        const copingGeo = makeRoundedBox(1.992, 0.038, L.wallD + 0.052, 0.008, 1, L.smooth);
        const coping = makeMesh('flat_coping_cap', copingGeo, matTrim);
        coping.position.set(0, L.wallH + 0.012, 0);
        animGroup.add(coping);
        copingGeo.dispose();
    }

    // 5. Anti-Tiling Tactile Brick Relief Courses (Front & Back, Inboard of x = ±0.88m)
    const brickGeo = makeRoundedBox(0.18, 0.072, 0.024, 0.006, 1, 2.4);
    const reliefSpecs = [
        [-L.rArch - L.pierW * 0.48, 0.72, 1],
        [L.rArch + L.pierW * 0.44, 0.96, 1],
        [-L.rArch - L.pierW * 0.42, 1.24, 1],
        [L.rArch + L.pierW * 0.48, 1.38, 1],
        [-0.48, L.bodyTopY - 0.22, 1],
        [0.46, L.bodyTopY - 0.18, 1],
        [-L.rArch - L.pierW * 0.44, 0.88, -1],
        [L.rArch + L.pierW * 0.46, 1.18, -1],
        [-0.44, L.bodyTopY - 0.20, -1],
        [0.44, L.bodyTopY - 0.24, -1]
    ];
    for (let i = 0; i < reliefSpecs.length; i++) {
        const [bxRaw, by, fz] = reliefSpecs[i];
        const bx = clamp(bxRaw, -0.84, 0.84, bxRaw);
        const brick = makeMesh(`wall_brick_relief_${i + 1}`, brickGeo, i % 2 === 0 ? matBrickDark : matBrick);
        brick.position.set(bx, by, fz * (L.wallD * 0.5 + 0.008));
        brick.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(brick);
    }
    brickGeo.dispose();

    // 6. Optional Wrought-Iron Wall Lanterns & Arch Fanlight Grille
    if (hasWallLanterns) {
        const tieBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archW + 0.06, 0.036, 0.036, 0.006, 1, 2.6));
        const tieBar = markNamedPart(makeMesh('arch_transom_bar', tieBarGeo, matIron));
        tieBar.position.set(0, L.archSpringY + 0.028, 0);
        animGroup.add(tieBar);
        tieBarGeo.dispose();

        const hubGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.044, 10);
        const hub = makeMesh('arch_fanlight_hub', hubGeo, matBrass);
        hub.rotation.x = Math.PI * 0.5;
        hub.position.set(0, L.archSpringY + 0.032, 0);
        animGroup.add(hub);
        hubGeo.dispose();

        const rayCount = 5;
        for (let i = 0; i < rayCount; i++) {
            const ang = (0.18 + (i / (rayCount - 1)) * 0.64) * Math.PI;
            const pA = [0, L.archSpringY + 0.032, 0];
            const pB = [Math.cos(ang) * (L.rArch - 0.015), L.archSpringY + Math.sin(ang) * (L.archRise - 0.015), 0];
            const rayGeo = makeTaperedTube([pA, pB], [0.012, 0.010], 4, 6);
            const ray = makeMesh(`arch_fanlight_ray_${i + 1}`, rayGeo, matIron);
            animGroup.add(ray);
            rayGeo.dispose();
        }

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.22, 0.024, 0.008, 1, 2.6));
        const capGeo = new THREE.ConeGeometry(0.088, 0.095, 6);
        const baseGeo = new THREE.CylinderGeometry(0.054, 0.038, 0.045, 6);
        const glassGeo = new THREE.CylinderGeometry(0.066, 0.052, 0.145, 6);
        const coreGeo = new THREE.OctahedronGeometry(0.034, 0);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = clamp(sgn * (L.rArch + L.pierW * 0.5), -0.82, 0.82, sgn * 0.76);
            const ly = L.archSpringY - 0.06;
            const lz = L.wallD * 0.5 + 0.008;

            const plate = markNamedPart(makeMesh(`lantern_plate_${tag}`, plateGeo, matIron));
            plate.position.set(lx, ly, lz);
            animGroup.add(plate);

            const armGeo = makeTaperedTube([
                [lx, ly - 0.04, lz],
                [lx, ly + 0.02, lz + 0.09],
                [lx, ly + 0.09, lz + 0.15]
            ], [0.014, 0.012, 0.011], 8, 6);
            const arm = makeMesh(`lantern_arm_${tag}`, armGeo, matIron);
            animGroup.add(arm);
            armGeo.dispose();

            const lanZ = lz + 0.15;
            const cap = makeMesh(`lantern_cap_${tag}`, capGeo, matIron);
            cap.position.set(lx, ly + 0.045, lanZ);
            const glass = makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false);
            glass.position.set(lx, ly - 0.062, lanZ);
            const core = makeMesh(`lantern_core_${tag}`, coreGeo, matGlow, false);
            core.position.set(lx, ly - 0.065, lanZ);
            const lBase = makeMesh(`lantern_base_${tag}`, baseGeo, matBrass);
            lBase.position.set(lx, ly - 0.148, lanZ);
            animGroup.add(cap, glass, core, lBase);
        }
        plateGeo.dispose();
        capGeo.dispose();
        baseGeo.dispose();
        glassGeo.dispose();
        coreGeo.dispose();
    }

    // 7. Masonry Archway Plaque Decal on Front Left Pier
    const plaqueHost = pierNodes[1];
    mountSurfaceDecal('arch_plaque_decal', plaqueHost, plaqueDecalMat, [Math.min(L.pierW * 0.72, 0.24), 0.12], {
        face: '+z', shape: 'rect', surfaceOffset: 0.005,
        offsetUV: [0, L.archSpringY - L.bodyTopY * 0.5 + 0.26]
    });

    // 8. Modular 2m Snap Sockets & Walkthrough-Safe Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.archCrownY + 0.05, L.wallD * 0.5 + 0.05], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierNodes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(trimNodes, { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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