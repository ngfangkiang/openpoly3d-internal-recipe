// Asset: cracked_destructible_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular dungeon wall with sculpted fracture blocks, recessed breach cavity, timber shoring & fallen rubble.

export const meta = {
    id: 'cracked_destructible_wall',
    name: 'Cracked Destructible Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'destructible_barrier', 'tiling_wall'],
    sceneTags: ['dungeon', 'wall', 'modular', 'cracked', 'destructible', 'secret', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_ruin', 'mossy_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasRubblePile: { type: 'boolean', group: 'structure', default: true },
        hasTimberBrace: { type: 'boolean', group: 'structure', default: true },
        damageLevel: { type: 'number', group: 'state', default: 0.5, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Braced Fractured Wall',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, hasRubblePile: true, hasTimberBrace: true, damageLevel: 0.5, nightMode: false }
        },
        compact_min: {
            label: 'Low Hairline Crack Wall',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, hasRubblePile: false, hasTimberBrace: false, damageLevel: 0.25, nightMode: false }
        },
        grand_max: {
            label: 'Tall Breaching Bastion',
            values: { colorway: 'sandstone_ruin', accentColor: '#FF9E2C', wallHeight: 3.4, hasRubblePile: true, hasTimberBrace: true, damageLevel: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Glowing Crypt Fissure',
            values: { colorway: 'crypt_slate', accentColor: '#00E5FF', wallHeight: 3.0, hasRubblePile: true, hasTimberBrace: false, damageLevel: 0.75, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Shored Ruin',
            values: { colorway: 'mossy_bastion', accentColor: '#3FB950', wallHeight: 3.2, hasRubblePile: false, hasTimberBrace: true, damageLevel: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_secret_door_wall', 'explosive_powder_keg', 'broken_stone_barricade', 'dungeon_torch_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_ruin', 'mossy_bastion'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasRubblePile = options.hasRubblePile !== undefined ? Boolean(options.hasRubblePile) : true;
    const hasTimberBrace = options.hasTimberBrace !== undefined ? Boolean(options.hasTimberBrace) : true;
    const damageLevel = clamp(options.damageLevel, 0.0, 1.0, 0.5);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasRubblePile, hasTimberBrace, damageLevel, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: {
            stone: '#6B7482',
            trim: '#4A525F',
            cavity: '#242933',
            timber: '#6E4726',
            iron: '#363D47',
            fissure: '#00E5FF',
            rune: '#D4A24C'
        },
        sandstone_ruin: {
            stone: '#C4A67C',
            trim: '#8D7250',
            cavity: '#3B2E22',
            timber: '#7A4F2B',
            iron: '#3E424A',
            fissure: '#FF9E2C',
            rune: '#E8C678'
        },
        mossy_bastion: {
            stone: '#5E6E63',
            trim: '#404E45',
            cavity: '#202924',
            timber: '#5B3E26',
            iron: '#2F363D',
            fissure: '#3FB950',
            rune: '#A6D68B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const fissureHex = resolveHex(accentColor, pal.fissure);
    const rough = roleProfile.roughnessLadder || { primary: 0.88, trim: 0.84, fabricOrWood: 0.74, metal: 0.30, glass: 0.14 };

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.40,
        corniceH: 0.20,
        breachW: 1.08,
        breachTopY: Math.min(wallHeight - 0.68, 2.18),
        sidePierW: 0.46,
        cavityD: 0.20,
        shiftMaxZ: 0.045
    });

    const matStone = makeMat('mat_wall_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: Math.max(0.86, rough.primary),
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_wall_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: Math.max(0.82, rough.trim),
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCavity = makeMat('mat_wall_cavity', 'stone_mineral', {
        color: pal.cavity,
        roughness: 0.92,
        metalness: 0.0,
        aoYRange: [0, L.wallH]
    });
    const matTimber = makeMat('mat_wall_timber', 'wood_natural', {
        color: pal.timber,
        roughness: 0.74,
        metalness: 0.02,
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_wall_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const dayGlow = 0.18 + damageLevel * 0.24;
    const nightGlow = 0.95 + damageLevel * 0.65;
    const matFissure = makeMat('mat_fissure_glow', 'emissive_core', {
        color: fissureHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: fissureHex,
        emissiveIntensity: nightMode ? nightGlow : dayGlow,
        dayEmissive: fissureHex,
        dayEmissiveIntensity: dayGlow,
        nightEmissive: fissureHex,
        nightEmissiveIntensity: nightGlow,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_wall_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.rune;
        ctx2d.lineWidth = 7;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';

        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.82, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.18, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();

        ctx2d.strokeStyle = fissureHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.43, h * 0.46);
        ctx2d.lineTo(w * 0.57, h * 0.54);
        ctx2d.lineTo(w * 0.48, h * 0.76);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.rune;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.29, h * 0.50, 7, 0, Math.PI * 2);
        ctx2d.arc(w * 0.71, h * 0.50, 7, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        roughness: 0.65,
        metalness: 0.12,
        alphaTest: 0.35,
        transparent: false,
        dayEmissive: fissureHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: fissureHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.fissure);
        const dmg = clamp(applied.damageLevel, 0.0, 1.0, 0.5);
        if (matByName.mat_wall_stone) matByName.mat_wall_stone.color.set(p.stone);
        if (matByName.mat_wall_trim) matByName.mat_wall_trim.color.set(p.trim);
        if (matByName.mat_wall_cavity) matByName.mat_wall_cavity.color.set(p.cavity);
        if (matByName.mat_wall_timber) matByName.mat_wall_timber.color.set(p.timber);
        if (matByName.mat_fissure_glow) {
            matByName.mat_fissure_glow.color.set(f);
            setDayEmissive(matByName.mat_fissure_glow, f, 0.18 + dmg * 0.24);
            setNightEmissive(matByName.mat_fissure_glow, f, 0.95 + dmg * 0.65);
        }
        if (matByName.mat_wall_rune_decal) {
            setDayEmissive(matByName.mat_wall_rune_decal, f, 0.12);
            setNightEmissive(matByName.mat_wall_rune_decal, f, 0.55);
        }
    });

    // Primary structure: 2.000m flush-mating side piers, dado plinths, pilasters, header & cornice
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.6);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.breachTopY + 0.08, L.wallD + 0.048, 0.014, 1, 2.6));
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.075, L.wallD + 0.068, 0.008, 1, 2.8));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.006, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * (L.breachW * 0.5 + 0.065), (L.breachTopY + 0.08) * 0.5, 0);
        animGroup.add(pilaster);

        const tiePlate = makeMesh(`wall_tie_plate_${tag}`, tiePlateGeo, matIron);
        tiePlate.position.set(sgn * 0.78, L.breachTopY + 0.14, 0);
        animGroup.add(tiePlate);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    tiePlateGeo.dispose();

    const headerH = pierH - L.breachTopY;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.breachW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.breachTopY + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top-down coping cap stones (strictly inset within |x| <= 0.96m) with central hairline crack gap
    const copingGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.44, -0.17], [0.40, -0.17], [0.44, 0.02], [0.36, 0.17], [-0.44, 0.17]],
        0.048,
        0.008,
        { axis: 'y', cornerRadius: 0.010 }
    ));
    const copingL = makeMesh('wall_coping_l', copingGeoL, matStone);
    copingL.position.set(-0.48, L.wallH + 0.018, 0);
    animGroup.add(copingL);
    copingGeoL.dispose();

    const copingGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.38, -0.17], [0.44, -0.17], [0.44, 0.17], [-0.42, 0.17], [-0.34, -0.02]],
        0.048,
        0.008,
        { axis: 'y', cornerRadius: 0.010 }
    ));
    const copingR = makeMesh('wall_coping_r', copingGeoR, matStone);
    copingR.position.set(0.48, L.wallH + 0.018, 0);
    animGroup.add(copingR);
    copingGeoR.dispose();

    // Recessed dark fracture cavity core spanning central breach bay
    const cavityCore = markNamedPart(makeMesh(
        'breach_cavity_core',
        makeRoundedBox(L.breachW - 0.016, L.breachTopY - 0.012, L.cavityD, 0.008, 1, 2.4),
        matCavity
    ));
    cavityCore.position.set(0, L.breachTopY * 0.5, 0);
    animGroup.add(cavityCore);

    // Sculpted jagged fractured masonry blocks around spiderweb crack network (front + deep through-chunks)
    const blockDepth = (L.wallD - L.cavityD) * 0.5 + 0.068;
    const baseFrontZ = L.cavityD * 0.5 + 0.012;
    const frontBlocks = [
        {
            name: 'breach_block_top_l',
            pts: [[-0.25, 0.24], [0.22, 0.24], [0.26, 0.02], [0.06, -0.18], [-0.25, -0.22]],
            pos: [-0.27, L.breachTopY * 0.80, baseFrontZ],
            shiftZ: 0.35, tiltZ: 0.05, tiltX: -0.03, mat: matStone
        },
        {
            name: 'breach_block_top_r',
            pts: [[-0.20, 0.24], [0.26, 0.24], [0.26, -0.18], [-0.08, -0.22], [-0.24, -0.02]],
            pos: [0.27, L.breachTopY * 0.79, baseFrontZ],
            shiftZ: 0.55, tiltZ: -0.06, tiltX: 0.04, mat: matTrim
        },
        {
            name: 'breach_block_mid_l',
            pts: [[-0.26, 0.22], [0.16, 0.24], [0.24, -0.04], [0.12, -0.24], [-0.26, -0.22]],
            pos: [-0.28, L.breachTopY * 0.52, baseFrontZ],
            shiftZ: 0.85, tiltZ: 0.08, tiltX: 0.05, mat: matTrim
        },
        {
            name: 'breach_block_center_key',
            pts: [[-0.14, 0.16], [0.14, 0.18], [0.18, -0.04], [0.06, -0.18], [-0.16, -0.14]],
            pos: [0.02, L.breachTopY * 0.50, baseFrontZ + 0.008],
            shiftZ: 1.0, tiltZ: -0.09, tiltX: 0.07, mat: matStone
        },
        {
            name: 'breach_block_mid_r',
            pts: [[-0.18, 0.22], [0.26, 0.22], [0.26, -0.22], [-0.12, -0.20], [-0.22, 0.02]],
            pos: [0.28, L.breachTopY * 0.51, baseFrontZ],
            shiftZ: 0.65, tiltZ: -0.05, tiltX: -0.04, mat: matStone
        },
        {
            name: 'breach_block_low_l',
            pts: [[-0.26, 0.24], [0.18, 0.20], [0.24, -0.22], [-0.26, -0.22]],
            pos: [-0.28, L.breachTopY * 0.23, baseFrontZ],
            shiftZ: 0.45, tiltZ: 0.04, tiltX: 0.03, mat: matStone
        },
        {
            name: 'breach_block_low_r',
            pts: [[-0.20, 0.20], [0.26, 0.24], [0.26, -0.22], [-0.22, -0.22]],
            pos: [0.28, L.breachTopY * 0.22, baseFrontZ],
            shiftZ: 0.50, tiltZ: -0.04, tiltX: -0.03, mat: matTrim
        },
        {
            name: 'breach_block_sill_mid',
            pts: [[-0.16, 0.14], [0.16, 0.16], [0.18, -0.12], [-0.18, -0.12]],
            pos: [0.0, 0.15, baseFrontZ],
            shiftZ: 0.30, tiltZ: 0.03, tiltX: 0.02, mat: matTrim
        }
    ];

    for (const blk of frontBlocks) {
        const geo = bakeConvexEdgeHighlight(makeBeveledExtrude(blk.pts, blockDepth, 0.012, {
            axis: 'z',
            cornerRadius: 0.012,
            bevelSegments: 2
        }));
        const mesh = markNamedPart(makeMesh(blk.name, geo, blk.mat));
        mesh.position.set(blk.pos[0], blk.pos[1], blk.pos[2] + damageLevel * L.shiftMaxZ * blk.shiftZ);
        mesh.rotation.set(blk.tiltX * damageLevel, (rand() - 0.5) * 0.04, blk.tiltZ * damageLevel);
        animGroup.add(mesh);
        geo.dispose();
    }

    // Back-3/4 fractured masonry slabs so the rear face has equal sculptural quality
    const rearBlocks = [
        { name: 'breach_rear_top_l', w: 0.48, h: L.breachTopY * 0.44, x: -0.26, y: L.breachTopY * 0.74, mat: matTrim, tiltZ: -0.03 },
        { name: 'breach_rear_top_r', w: 0.48, h: L.breachTopY * 0.44, x: 0.26, y: L.breachTopY * 0.74, mat: matStone, tiltZ: 0.04 },
        { name: 'breach_rear_bot_l', w: 0.48, h: L.breachTopY * 0.44, x: -0.26, y: L.breachTopY * 0.25, mat: matStone, tiltZ: 0.03 },
        { name: 'breach_rear_bot_r', w: 0.48, h: L.breachTopY * 0.44, x: 0.26, y: L.breachTopY * 0.25, mat: matTrim, tiltZ: -0.04 }
    ];
    for (const rb of rearBlocks) {
        const rGeo = bakeConvexEdgeHighlight(makeRoundedBox(rb.w, rb.h, blockDepth * 0.92, 0.014, 1, 2.5));
        const rMesh = makeMesh(rb.name, rGeo, rb.mat);
        rMesh.position.set(rb.x, rb.y, -baseFrontZ - damageLevel * 0.022);
        rMesh.rotation.z = rb.tiltZ * damageLevel;
        animGroup.add(rMesh);
        rGeo.dispose();
    }

    // Localized crack fissure veins tucked inside central fracture seams (<= 10% emissive accent rule)
    const fissureSpecs = [
        { name: 'fissure_vein_main', pA: [-0.04, L.breachTopY * 0.26, L.cavityD * 0.5 + 0.008], pB: [0.06, L.breachTopY * 0.78, L.cavityD * 0.5 + 0.008], r: 0.014 },
        { name: 'fissure_vein_branch_l', pA: [0.01, L.breachTopY * 0.52, L.cavityD * 0.5 + 0.008], pB: [-0.34, L.breachTopY * 0.66, L.cavityD * 0.5 + 0.008], r: 0.011 },
        { name: 'fissure_vein_branch_r', pA: [0.02, L.breachTopY * 0.48, L.cavityD * 0.5 + 0.008], pB: [0.34, L.breachTopY * 0.34, L.cavityD * 0.5 + 0.008], r: 0.011 }
    ];
    for (const fv of fissureSpecs) {
        makeStrutBetween(fv.name, fv.pA, fv.pB, fv.r, matFissure, { embed: 0.01, radialSeg: 6, shadow: false, parent: animGroup });
    }

    // Protruding ashlar relief stones on front and back side piers for anti-tiling rhythm (strictly |x| <= 0.88m)
    const ashlarSpecs = [
        [-0.76, 1.02, L.wallD * 0.5 + 0.006],
        [0.76, 1.54, L.wallD * 0.5 + 0.006],
        [-0.75, 1.98, -L.wallD * 0.5 - 0.006],
        [0.75, 0.84, -L.wallD * 0.5 - 0.006]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.14, 0.026, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const a = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    // Carved mason's fracture rune decal on upper header (+Z unobstructed face)
    mountSurfaceDecal('wall_header_rune_decal', headerMesh, matRuneDecal, [0.30, 0.30], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // Optional structural timber shoring & iron clamp brackets bracing the cracked section
    if (hasTimberBrace) {
        const braceZ = L.wallD * 0.5 + 0.072;
        const beamH = 0.12;
        const crossBeam = markNamedPart(makeMesh(
            'shoring_cross_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(1.52, beamH, 0.095, 0.012, 1, 2.5)),
            matTimber
        ));
        crossBeam.position.set(0, L.breachTopY * 0.58, braceZ);
        crossBeam.rotation.z = -0.04;
        animGroup.add(crossBeam);

        makeStrutBetween(
            'shoring_strut_l',
            [-0.72, 0.08, braceZ + 0.14],
            [-0.44, L.breachTopY * 0.58, braceZ],
            [0.048, 0.044],
            matTimber,
            { embed: 0.03, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            'shoring_strut_r',
            [0.72, 0.08, braceZ + 0.14],
            [0.44, L.breachTopY * 0.58, braceZ],
            [0.048, 0.044],
            matTimber,
            { embed: 0.03, radialSeg: 8, parent: animGroup }
        );

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.17, 0.125, 0.008, 1, 2.8));
        const boltGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.03, 6);
        boltGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const clampMesh = makeMesh(`shoring_iron_clamp_${tag}`, clampGeo, matIron);
            clampMesh.position.set(sgn * 0.64, L.breachTopY * 0.58 - sgn * 0.024, braceZ - 0.01);
            animGroup.add(clampMesh);

            const bolt = makeMesh(`shoring_iron_bolt_${tag}`, boltGeo, matIron);
            bolt.position.set(sgn * 0.64, L.breachTopY * 0.58 - sgn * 0.024, braceZ + 0.056);
            animGroup.add(bolt);
        }
        clampGeo.dispose();
        boltGeo.dispose();
    }

    // Optional fallen stone rubble pile embedded cleanly into floor at front & back base (strictly |x| <= 0.86m)
    if (hasRubblePile) {
        const rubbleSpecs = [
            { x: -0.42, z: L.wallD * 0.5 + 0.14, r: 0.12, sy: 0.68, mat: matStone },
            { x: -0.14, z: L.wallD * 0.5 + 0.22, r: 0.10, sy: 0.62, mat: matTrim },
            { x: 0.18, z: L.wallD * 0.5 + 0.18, r: 0.135, sy: 0.72, mat: matStone },
            { x: 0.48, z: L.wallD * 0.5 + 0.13, r: 0.095, sy: 0.65, mat: matTrim },
            { x: 0.02, z: L.wallD * 0.5 + 0.32, r: 0.075, sy: 0.58, mat: matStone },
            { x: -0.28, z: -L.wallD * 0.5 - 0.14, r: 0.11, sy: 0.66, mat: matTrim },
            { x: 0.24, z: -L.wallD * 0.5 - 0.16, r: 0.10, sy: 0.64, mat: matStone }
        ];
        for (let i = 0; i < rubbleSpecs.length; i++) {
            const rs = rubbleSpecs[i];
            const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rs.r, {
                wSeg: 7,
                hSeg: 5,
                amp: 0.24,
                freq: 2.3,
                scaleX: 1.15,
                scaleY: rs.sy,
                scaleZ: 0.92,
                seed: 410 + i * 37
            })));
            const rChunk = makeMesh(`rubble_chunk_${i + 1}`, rGeo, rs.mat);
            rChunk.position.set(rs.x, rs.r * rs.sy * 0.55, rs.z);
            rChunk.rotation.set((rand() - 0.5) * 0.24, rand() * Math.PI * 2, (rand() - 0.5) * 0.24);
            animGroup.add(rChunk);
            rGeo.dispose();
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.breachTopY * 0.52, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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