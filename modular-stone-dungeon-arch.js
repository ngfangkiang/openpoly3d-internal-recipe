// Asset: modular_stone_dungeon_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Modular Stone Dungeon Archway with Voussoir Ring, Keystone Crest, Optional Portcullis & Wall Sconces

export const meta = {
    id: 'modular_stone_dungeon_arch',
    name: 'Modular Stone Dungeon Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'arch_passage', 'tiling_wall'],
    sceneTags: ['dungeon', 'arch', 'stone', 'modular', 'medieval', 'fantasy', 'passage'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'battlement_dentil', options: ['flat_cornice', 'battlement_dentil', 'gothic_corbel'] },
        hasTorchSconces: { type: 'boolean', group: 'structure', default: true },
        hasIronPortcullis: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Dungeon Arch',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, topTrimStyle: 'battlement_dentil', hasTorchSconces: true, hasIronPortcullis: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Passage',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_cornice', hasTorchSconces: false, hasIronPortcullis: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Keep Portal',
            values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, topTrimStyle: 'gothic_corbel', hasTorchSconces: true, hasIronPortcullis: true, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Crypt Night',
            values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'gothic_corbel', hasTorchSconces: true, hasIronPortcullis: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Ruin Arch',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'battlement_dentil', hasTorchSconces: false, hasIronPortcullis: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_dungeon_solid_wall',
        'modular_dungeon_corner_pillar',
        'modular_dungeon_floor_tile',
        'iron_bound_dungeon_door'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_cornice', 'battlement_dentil', 'gothic_corbel'], 'battlement_dentil');
    const hasTorchSconces = options.hasTorchSconces !== undefined ? Boolean(options.hasTorchSconces) : true;
    const hasIronPortcullis = options.hasIronPortcullis !== undefined ? Boolean(options.hasIronPortcullis) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasTorchSconces, hasIronPortcullis, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6D7684', trim: '#4D5563', recess: '#3A414C', iron: '#333942', brass: '#CFA049', flame: '#FF9E2C' },
        sandstone_keep: { stone: '#C4A77D', trim: '#927855', recess: '#6E5A3E', iron: '#383C44', brass: '#D6A84E', flame: '#FF9E2C' },
        mossy_ruin: { stone: '#617066', trim: '#445249', recess: '#313C35', iron: '#2F353C', brass: '#B6934B', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        dadoH: 0.44,
        dadoCapH: 0.055,
        corniceH: 0.22,
        corniceCoreH: 0.136,
        corniceCapH: 0.084,
        archSpanW: 1.16,
        rArch: 0.58,
        archSpringY: 1.48,
        pierW: 0.42,
        spandrelTopY: wallHeight - 0.22,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matRecess = makeMat('mat_arch_recess', 'stone_mineral', {
        color: pal.recess, roughness: 0.91, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_arch_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matKeystoneDecal = makeCanvasDecal('mat_keystone_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: '#2E343D',
            primaryColor: pal.brass,
            accentColor: flameHex,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.38, metalness: 0.35, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_recess) matByName.mat_arch_recess.color.set(p.recess);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_flame) {
            matByName.mat_arch_flame.color.set(f);
            setDayEmissive(matByName.mat_arch_flame, f, 0.32);
            setNightEmissive(matByName.mat_arch_flame, f, 1.65);
        }
    });

    const pierGeo = makeRoundedBox(L.pierW, L.archSpringY, L.wallD, 0.010, {
        segments: 1, smoothness: L.smooth, flatAxes: ['x', 'y']
    });
    const dadoGeo = makeRoundedBox(L.pierW - 0.016, L.dadoH, L.wallD + 0.06, 0.014, 1, L.smooth);
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.020, L.dadoCapH, L.wallD + 0.092, 0.012, 1, L.smooth));
    const pilasterH = L.archSpringY - (L.dadoH + L.dadoCapH) - 0.10;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, pilasterH, L.wallD + 0.056, 0.012, 1, L.smooth));
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.10, L.wallD + 0.105, 0.014, 1, L.smooth));
    const backPlateGeo = makeRoundedBox(0.11, 0.13, 0.024, 0.008, 1, 2.6);
    const backRingGeo = new THREE.TorusGeometry(0.048, 0.011, 6, 14);

    let pierL = null;
    let pierR = null;
    let dadoL = null;
    let dadoR = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.archSpringY * 0.5, 0);
        animGroup.add(pier);

        const dadoX = sgn * (L.rArch + (L.pierW - 0.016) * 0.5 + 0.004);
        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(dadoX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        if (sgn > 0) { pierL = pier; dadoL = dado; } else { pierR = pier; dadoR = dado; }

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matTrim);
        dadoCap.position.set(dadoX, L.dadoH + L.dadoCapH * 0.5, 0);
        animGroup.add(dadoCap);

        const pilX = sgn * (L.rArch + 0.068);
        const pil = markNamedPart(makeMesh(`arch_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(pilX, L.dadoH + L.dadoCapH + pilasterH * 0.5, 0);
        animGroup.add(pil);

        const impost = markNamedPart(makeMesh(`arch_impost_${tag}`, impostGeo, matTrim));
        impost.position.set(sgn * (L.rArch + 0.088), L.archSpringY - 0.05, 0);
        animGroup.add(impost);

        const bPlate = makeMesh(`back_ring_plate_${tag}`, backPlateGeo, matIron);
        bPlate.position.set(sgn * 0.79, 1.32, -(L.wallD * 0.5 + 0.004));
        animGroup.add(bPlate);

        const bRing = makeMesh(`back_shackle_ring_${tag}`, backRingGeo, matIron);
        bRing.position.set(sgn * 0.79, 1.27, -(L.wallD * 0.5 + 0.026));
        bRing.rotation.x = 0.22;
        animGroup.add(bRing);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    pilasterGeo.dispose();
    impostGeo.dispose();
    backPlateGeo.dispose();
    backRingGeo.dispose();

    const spandrelPts = [[-1.0, L.archSpringY], [-L.rArch, L.archSpringY]];
    const archSegs = 16;
    for (let i = 1; i <= archSegs; i++) {
        const ang = Math.PI * (1 - i / archSegs);
        spandrelPts.push([Math.cos(ang) * L.rArch, L.archSpringY + Math.sin(ang) * L.rArch]);
    }
    spandrelPts.push([1.0, L.archSpringY], [1.0, L.spandrelTopY], [-1.0, L.spandrelTopY]);
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD, 0.0, { axis: 'z', creaseDeg: 45 });
    const spandrelMesh = markNamedPart(makeMesh('wall_arch_spandrel', spandrelGeo, matStone));
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    const corniceCore = markNamedPart(makeMesh(
        'wall_cornice_core',
        makeRoundedBox(L.wallW, L.corniceCoreH, L.wallD + 0.08, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceCore.position.set(0, L.spandrelTopY + L.corniceCoreH * 0.5, 0);
    animGroup.add(corniceCore);

    const corniceCap = markNamedPart(makeMesh(
        'wall_cornice_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, L.corniceCapH, L.wallD + 0.14, 0.014, 1, L.smooth)),
        matTrim
    ));
    corniceCap.position.set(0, L.spandrelTopY + L.corniceCoreH + L.corniceCapH * 0.5, 0);
    animGroup.add(corniceCap);

    const voussoirAnglesDeg = [12, 31, 50, 69, 111, 130, 149, 168];
    for (let i = 0; i < voussoirAnglesDeg.length; i++) {
        const midRad = (voussoirAnglesDeg[i] * Math.PI) / 180;
        const halfSpan = (8.6 * Math.PI) / 180;
        const rIn = L.rArch - 0.008;
        const rOut = L.rArch + 0.165 + (i % 2 === 0 ? 0.014 : -0.006);
        const pts = [
            [Math.cos(midRad - halfSpan) * rIn, L.archSpringY + Math.sin(midRad - halfSpan) * rIn],
            [Math.cos(midRad - halfSpan) * rOut, L.archSpringY + Math.sin(midRad - halfSpan) * rOut],
            [Math.cos(midRad + halfSpan) * rOut, L.archSpringY + Math.sin(midRad + halfSpan) * rOut],
            [Math.cos(midRad + halfSpan) * rIn, L.archSpringY + Math.sin(midRad + halfSpan) * rIn]
        ];
        const vDepth = L.wallD + 0.072 + (i % 2 === 0 ? 0.012 : 0.0);
        const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, vDepth, 0.008, { axis: 'z', cornerRadius: 0.008 }));
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, vGeo, i % 2 === 0 ? matTrim : matStone);
        animGroup.add(vMesh);
        vGeo.dispose();
    }

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.125, 0.135], [0.125, 0.135], [0.088, -0.125], [-0.088, -0.125]],
        L.wallD + 0.115, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archSpringY + L.rArch + 0.095, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_crest_decal', keystone, matKeystoneDecal, [0.135, 0.155], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const ashlarSpecs = [
        [-0.80, 0.88, 1, 0.22, 0.12],
        [0.80, 1.18, 1, 0.20, 0.13],
        [-0.78, 1.88, 1, 0.24, 0.12],
        [0.78, 2.08, 1, 0.22, 0.11],
        [-0.79, 0.96, -1, 0.21, 0.12],
        [0.79, 1.72, -1, 0.23, 0.13],
        [-0.76, 2.12, -1, 0.20, 0.11],
        [0.80, 0.78, -1, 0.22, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zSgn, aw, ah] = ashlarSpecs[i];
        const blockGeo = makeRoundedBox(aw, ah, 0.030, 0.008, 1, 2.4);
        const block = makeMesh(`wall_ashlar_${i + 1}`, blockGeo, i % 2 === 0 ? matTrim : matRecess);
        block.position.set(ax, ay, zSgn * (L.wallD * 0.5 + 0.005));
        block.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(block);
        blockGeo.dispose();
    }

    if (topTrimStyle === 'flat_cornice') {
        const frieze = markNamedPart(makeMesh(
            'wall_frieze_band',
            makeRoundedBox(L.wallW - 0.020, 0.065, L.wallD + 0.048, 0.010, 1, L.smooth),
            matRecess
        ));
        frieze.position.set(0, L.spandrelTopY - 0.045, 0);
        animGroup.add(frieze);
    } else if (topTrimStyle === 'battlement_dentil') {
        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.11, 0.075, 0.010, 1, 2.6));
        const xs = [-0.82, -0.49, -0.16, 0.16, 0.49, 0.82];
        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (let i = 0; i < xs.length; i++) {
                const dentil = makeMesh(`cornice_dentil_${zTag}_${i + 1}`, dentilGeo, matTrim);
                dentil.position.set(xs[i], L.spandrelTopY - 0.055, zSgn * (L.wallD * 0.5 + 0.022));
                animGroup.add(dentil);
            }
        }
        dentilGeo.dispose();
    } else if (topTrimStyle === 'gothic_corbel') {
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.06, 0.08], [0.06, 0.08], [0.04, -0.09], [-0.04, -0.09]],
            0.085, 0.008, { axis: 'z', cornerRadius: 0.008 }
        ));
        const xs = [-0.80, -0.40, 0.0, 0.40, 0.80];
        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (let i = 0; i < xs.length; i++) {
                const corbel = makeMesh(`gothic_corbel_${zTag}_${i + 1}`, corbelGeo, matTrim);
                corbel.position.set(xs[i], L.spandrelTopY - 0.085, zSgn * (L.wallD * 0.5 + 0.028));
                animGroup.add(corbel);
            }
        }
        corbelGeo.dispose();

        const lancetGeo = makeRecessedPanel(0.22, 0.34, 0.052, 0.036, 0.022, 0.008);
        for (const sgn of [-1, 1]) {
            const lancet = makeMesh(`spandrel_lancet_${sgn > 0 ? 'l' : 'r'}`, lancetGeo, matRecess);
            lancet.position.set(sgn * 0.77, L.spandrelTopY - 0.34, L.wallD * 0.5 + 0.016);
            animGroup.add(lancet);
        }
        lancetGeo.dispose();
    }

    if (hasIronPortcullis) {
        const portBaseY = L.archSpringY + 0.06;
        const barSpanW = L.archSpanW + 0.06;
        const botBeam = markNamedPart(makeMesh(
            'portcullis_crossbar_bot',
            bakeConvexEdgeHighlight(makeRoundedBox(barSpanW, 0.055, 0.052, 0.008, 1, 2.6)),
            matIron
        ));
        botBeam.position.set(0, portBaseY + 0.03, 0);
        animGroup.add(botBeam);

        const topBeamW = Math.sqrt(Math.max(0.05, L.rArch * L.rArch - 0.34 * 0.34)) * 2 + 0.06;
        const topBeam = makeMesh(
            'portcullis_crossbar_top',
            bakeConvexEdgeHighlight(makeRoundedBox(topBeamW, 0.048, 0.048, 0.008, 1, 2.6)),
            matIron
        );
        topBeam.position.set(0, L.archSpringY + 0.34, 0);
        animGroup.add(topBeam);

        const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.024, 0.13, 4));
        const rivetGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.064, 6);
        rivetGeo.rotateX(Math.PI * 0.5);
        const barXs = [-0.40, -0.20, 0.0, 0.20, 0.40];
        for (let i = 0; i < barXs.length; i++) {
            const bx = barXs[i];
            const arcTopY = L.archSpringY + Math.sqrt(Math.max(0.04, L.rArch * L.rArch - bx * bx)) + 0.03;
            const barH = Math.max(0.20, arcTopY - portBaseY);
            const barGeo = makeRoundedBox(0.032, barH, 0.032, 0.006, 1, 2.6);
            const bar = makeMesh(`portcullis_bar_${i + 1}`, barGeo, matIron);
            bar.position.set(bx, portBaseY + barH * 0.5, 0);
            animGroup.add(bar);
            barGeo.dispose();

            const spike = makeMesh(`portcullis_spike_${i + 1}`, spikeGeo, matIron);
            spike.position.set(bx, portBaseY - 0.055, 0);
            spike.rotation.x = Math.PI;
            animGroup.add(spike);

            const rivet = makeMesh(`portcullis_rivet_${i + 1}`, rivetGeo, matBrass);
            rivet.position.set(bx, portBaseY + 0.03, 0);
            animGroup.add(rivet);
        }
        spikeGeo.dispose();
        rivetGeo.dispose();
    }

    if (hasTorchSconces) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.22, 0.028, 0.010, 1, 2.6));
        const cupGeo = makeLatheProfile([
            [0.0, 0.0], [0.028, 0.01], [0.048, 0.06], [0.068, 0.13], [0.058, 0.145], [0.0, 0.11]
        ], 10);
        const ringGeo = new THREE.TorusGeometry(0.064, 0.009, 6, 12);
        ringGeo.rotateX(Math.PI * 0.5);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.054, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.79;
            const sy = 1.62;
            const frontZ = L.wallD * 0.5;

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, plateGeo, matIron));
            plate.position.set(sx, sy, frontZ + 0.004);
            animGroup.add(plate);

            makeStrutBetween(
                `sconce_arm_${tag}`,
                [sx, sy - 0.05, frontZ + 0.005],
                [sx, sy + 0.04, frontZ + 0.135],
                [0.015, 0.013], matIron, { embed: 0.015, parent: animGroup }
            );

            const cup = markNamedPart(makeMesh(`sconce_cup_${tag}`, cupGeo, matIron));
            cup.position.set(sx, sy + 0.02, frontZ + 0.14);
            animGroup.add(cup);

            const collar = makeMesh(`sconce_brass_ring_${tag}`, ringGeo, matBrass);
            collar.position.set(sx, sy + 0.135, frontZ + 0.14);
            animGroup.add(collar);

            const flame = markNamedPart(makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(sx, sy + 0.195, frontZ + 0.14);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(flame);
        }
        plateGeo.dispose();
        cupGeo.dispose();
        ringGeo.dispose();
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([pierL, dadoL], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pierR, dadoR], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([corniceCore, corniceCap], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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