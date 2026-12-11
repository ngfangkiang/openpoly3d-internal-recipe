// Asset: dungeon_reinforced_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m dungeon reinforced oak-and-iron doorway with recessed vestibule, peephole grille & torch sconces.

export const meta = {
    id: 'dungeon_reinforced_door',
    name: 'Dungeon Reinforced Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['dungeon', 'door', 'reinforced', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironclad_crypt', options: ['ironclad_crypt', 'obsidian_vault', 'mossy_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        reinforcementBands: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasTorchSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Ironclad Crypt Door',
            values: { colorway: 'ironclad_crypt', accentColor: '', wallHeight: 3.0, reinforcementBands: 3, hasTorchSconces: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Cell Door',
            values: { colorway: 'ironclad_crypt', accentColor: '', wallHeight: 2.6, reinforcementBands: 2, hasTorchSconces: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Obsidian Vault',
            values: { colorway: 'obsidian_vault', accentColor: '#FF9E2C', wallHeight: 3.4, reinforcementBands: 4, hasTorchSconces: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Crypt Night',
            values: { colorway: 'ironclad_crypt', accentColor: '#FF9E2C', wallHeight: 3.0, reinforcementBands: 4, hasTorchSconces: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Bastion Gate',
            values: { colorway: 'mossy_bastion', accentColor: '#3FB950', wallHeight: 3.2, reinforcementBands: 2, hasTorchSconces: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_stone_wall', 'dungeon_portcullis_gate', 'dungeon_torch_pillar', 'dungeon_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironclad_crypt', 'obsidian_vault', 'mossy_bastion'], 'ironclad_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const reinforcementBands = clampInt(options.reinforcementBands, 2, 4, 3);
    const hasTorchSconces = options.hasTorchSconces !== undefined ? Boolean(options.hasTorchSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, reinforcementBands, hasTorchSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironclad_crypt: { stone: '#6A7380', trim: '#4B525F', wood: '#6E4726', woodDark: '#52341C', iron: '#353C46', brass: '#D4A24C', flame: '#FF9E2C' },
        obsidian_vault: { stone: '#464C58', trim: '#313640', wood: '#533520', woodDark: '#3B2415', iron: '#2B3038', brass: '#D8A955', flame: '#FF6B35' },
        mossy_bastion: { stone: '#637167', trim: '#47544B', wood: '#634329', woodDark: '#48301D', iron: '#343A40', brass: '#C49A48', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.ironclad_crypt;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.20,
        copingH: 0.024,
        doorW: 1.12,
        doorH: 2.00,
        sillH: 0.052,
        leafThick: 0.072,
        bandH: 0.072,
        bandThick: 0.094,
        rRivet: 0.015,
        rCrestBoss: 0.115
    });

    const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.65, 2.55);
    const matStone = makeMat('mat_door_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_door_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matWood = makeMat('mat_door_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_door_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03
    });
    const matIron = makeMat('mat_door_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_door_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_door_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_door_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#2B313B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.048;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#9EA8B6';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.46, cy - r * 0.24);
        ctx.lineTo(cx + r * 0.34, cy + r * 0.44);
        ctx.lineTo(cx, cy + r * 0.64);
        ctx.lineTo(cx - r * 0.34, cy + r * 0.44);
        ctx.lineTo(cx - r * 0.46, cy - r * 0.24);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.36);
        ctx.lineTo(cx + r * 0.16, cy);
        ctx.lineTo(cx, cy + r * 0.36);
        ctx.lineTo(cx - r * 0.16, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F5DFB0';
        ctx.font = `bold ${Math.round(w * 0.13)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IX', cx, cy + r * 0.02, w * 0.45);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironclad_crypt;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_door_stone) matByName.mat_door_stone.color.set(p.stone);
        if (matByName.mat_door_trim) matByName.mat_door_trim.color.set(p.trim);
        if (matByName.mat_door_wood) matByName.mat_door_wood.color.set(p.wood);
        if (matByName.mat_door_wood_dark) matByName.mat_door_wood_dark.color.set(p.woodDark);
        if (matByName.mat_door_iron) matByName.mat_door_iron.color.set(p.iron);
        if (matByName.mat_door_brass) matByName.mat_door_brass.color.set(p.brass);
        if (matByName.mat_door_flame) {
            matByName.mat_door_flame.color.set(f);
            setDayEmissive(matByName.mat_door_flame, f, 0.35);
            setNightEmissive(matByName.mat_door_flame, f, 1.55);
        }
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH - L.copingH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const leftWallNodes = [];
    const rightWallNodes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(
            `wall_dado_${tag}`,
            makeRoundedBox(sidePierW - 0.012, L.dadoH, L.wallD + 0.044, 0.012, 1, smoothVal),
            matTrim
        );
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = markNamedPart(makeMesh(
            `wall_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.15, L.doorH + 0.14, L.wallD + 0.064, 0.014, 1, smoothVal)),
            matTrim
        ));
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.075), (L.doorH + 0.14) * 0.5, 0);
        animGroup.add(pilaster);

        if (sgn > 0) leftWallNodes.push(pier, pilaster);
        else rightWallNodes.push(pier, pilaster);
    }
    pierGeo.dispose();

    const headerH = pierH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, pierH + L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const copingGeo = makeRoundedBox(0.56, L.copingH, L.wallD + 0.04, 0.008, 1, smoothVal);
    for (const [ci, cx] of [[1, -0.64], [2, 0.0], [3, 0.64]]) {
        const cap = makeMesh(`wall_coping_${ci}`, copingGeo, matStone);
        cap.position.set(cx, pierH + L.corniceH + L.copingH * 0.5, 0);
        animGroup.add(cap);
    }
    copingGeo.dispose();

    const lintel = markNamedPart(makeMesh(
        'wall_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.32, 0.18, L.wallD + 0.078, 0.014, 1, smoothVal)),
        matTrim
    ));
    lintel.position.set(0, L.doorH + 0.09, 0);
    animGroup.add(lintel);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.15], [0.13, 0.15], [0.085, -0.15], [-0.085, -0.15]],
        L.wallD + 0.108, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.10, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const sill = markNamedPart(makeMesh(
        'wall_threshold_sill',
        makeRoundedBox(L.doorW - 0.008, L.sillH, L.wallD + 0.06, 0.010, 1, smoothVal),
        matTrim
    ));
    sill.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sill);

    const ashlarSpecs = [
        [-0.80, 0.88, L.wallD * 0.5 + 0.006],
        [0.79, 1.32, L.wallD * 0.5 + 0.006],
        [-0.78, 2.22, L.wallD * 0.5 + 0.006],
        [0.80, 0.96, -(L.wallD * 0.5 + 0.006)],
        [-0.79, 1.56, -(L.wallD * 0.5 + 0.006)],
        [0.77, 2.18, -(L.wallD * 0.5 + 0.006)]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.026, 0.008, 1, 2.45);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        block.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const vestibule = markNamedPart(makeMesh(
        'door_vestibule',
        makeRecessedPanel(L.doorW - 0.02, L.doorH - L.sillH, 0.24, 0.06, 0.20, 0.010),
        matTrim
    ));
    vestibule.position.set(0, L.sillH + (L.doorH - L.sillH) * 0.5, -0.05);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.045, 0, L.wallD * 0.5 - 0.035], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const leafW = L.doorW - 0.09;
    const leafH = L.doorH - L.sillH - 0.028;
    const leafCenterY = L.sillH + 0.014 + leafH * 0.5;
    const doorLeaf = markNamedPart(makeMesh(
        'door_leaf_core',
        makeRoundedBox(leafW, leafH, L.leafThick, 0.012, 2, 2.45),
        matWood
    ));
    doorLeaf.position.set(leafW * 0.5, leafCenterY, 0);
    doorOff.add(doorLeaf);

    const plankW = (leafW - 0.08) * 0.22;
    const plankGeo = makeRoundedBox(plankW, leafH - 0.08, L.leafThick + 0.010, 0.008, 1, 2.5);
    for (let pi = 0; pi < 4; pi++) {
        const px = 0.14 + pi * ((leafW - 0.28) / 3);
        const plank = makeMesh(`door_plank_${pi + 1}`, plankGeo, pi % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(px, leafCenterY, 0);
        doorOff.add(plank);
    }
    plankGeo.dispose();

    const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, L.leafThick + 0.024, 0.008, 1, 2.7));
    const cornerCoords = [
        [0.08, L.sillH + 0.09],
        [leafW - 0.08, L.sillH + 0.09],
        [0.08, L.doorH - 0.09],
        [leafW - 0.08, L.doorH - 0.09]
    ];
    for (let ci = 0; ci < cornerCoords.length; ci++) {
        const cg = makeMesh(`door_corner_guard_${ci + 1}`, cornerGuardGeo, matIron);
        cg.position.set(cornerCoords[ci][0], cornerCoords[ci][1], 0);
        doorOff.add(cg);
    }
    cornerGuardGeo.dispose();

    const bandYTable = {
        2: [0.30, 1.80],
        3: [0.26, 0.76, 1.80],
        4: [0.24, 0.68, 1.26, 1.82]
    };
    const bandYs = bandYTable[reinforcementBands] || bandYTable[3];
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.03, L.bandH, L.bandThick, 0.008, 1, 2.75));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let bi = 0; bi < bandYs.length; bi++) {
        const by = bandYs[bi];
        const strap = markNamedPart(makeMesh(`door_iron_band_${bi + 1}`, strapGeo, matIron));
        strap.position.set(leafW * 0.5, by, 0);
        doorOff.add(strap);

        for (let ri = 0; ri < 4; ri++) {
            const rx = 0.12 + ri * ((leafW - 0.24) / 3);
            const rFront = makeMesh(`door_rivet_f_${bi + 1}_${ri + 1}`, rivetGeo, matBrass);
            rFront.position.set(rx, by, L.bandThick * 0.5 + 0.002);
            rFront.scale.set(1, 1, 0.58);
            const rBack = makeMesh(`door_rivet_b_${bi + 1}_${ri + 1}`, rivetGeo, matIron);
            rBack.position.set(rx, by, -(L.bandThick * 0.5 + 0.002));
            rBack.scale.set(1, 1, 0.58);
            doorOff.add(rFront, rBack);
        }
    }
    strapGeo.dispose();
    rivetGeo.dispose();

    const knuckleGeo = makeLatheProfile([
        [0, -0.072], [0.022, -0.072], [0.028, -0.058], [0.026, 0.058], [0.022, 0.072], [0, 0.072]
    ], 10);
    for (const [ki, ky] of [[1, 0.44], [2, 1.62]]) {
        const knuckle = markNamedPart(makeMesh(`door_hinge_knuckle_${ki}`, knuckleGeo, matIron));
        knuckle.position.set(0.0, ky, 0.018);
        doorOff.add(knuckle);
    }
    knuckleGeo.dispose();

    const peepFrame = markNamedPart(makeMesh(
        'door_peephole_frame',
        makeRecessedPanel(0.24, 0.22, L.leafThick + 0.032, 0.036, 0.034, 0.008),
        matIron
    ));
    peepFrame.position.set(leafW * 0.5, 1.54, 0.0);
    doorOff.add(peepFrame);

    const barGeo = makeRoundedBox(0.016, 0.17, 0.018, 0.004, 1, 2.6);
    for (const [gi, gx] of [[1, -0.055], [2, 0.0], [3, 0.055]]) {
        const bar = makeMesh(`door_peephole_bar_${gi}`, barGeo, matBrass);
        bar.position.set(leafW * 0.5 + gx, 1.54, L.leafThick * 0.5 - 0.004);
        doorOff.add(bar);
    }
    barGeo.dispose();

    const crestBossGeo = makeLatheProfile([
        [0, 0], [L.rCrestBoss, 0], [L.rCrestBoss, 0.016], [L.rCrestBoss * 0.92, 0.026], [0, 0.026]
    ], 16);
    crestBossGeo.rotateX(Math.PI * 0.5);
    const crestBoss = markNamedPart(makeMesh('door_crest_boss', crestBossGeo, matIron));
    crestBoss.position.set(leafW * 0.5, 1.02, L.leafThick * 0.5 - 0.004);
    doorOff.add(crestBoss);
    crestBossGeo.dispose();

    mountSurfaceDecal('door_crest_decal', crestBoss, matCrestDecal, [L.rCrestBoss * 1.68, L.rCrestBoss * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: doorOff
    });

    const escutcheon = markNamedPart(makeMesh(
        'door_lock_escutcheon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.22, 0.026, 0.010, 1, 2.6)),
        matBrass
    ));
    escutcheon.position.set(leafW * 0.84, 0.98, L.leafThick * 0.5 + 0.010);
    doorOff.add(escutcheon);

    const ringGeo = new THREE.TorusGeometry(0.056, 0.012, 6, 14);
    const handleRing = markNamedPart(makeMesh('door_handle_ring', ringGeo, matIron));
    handleRing.position.set(leafW * 0.84, 0.94, L.leafThick * 0.5 + 0.032);
    doorOff.add(handleRing);
    ringGeo.dispose();

    const wardGem = markNamedPart(makeMesh('door_ward_gem', makeFaceted(new THREE.OctahedronGeometry(0.028, 0)), matFlame, false));
    wardGem.position.set(leafW * 0.84, 1.04, L.leafThick * 0.5 + 0.026);
    wardGem.scale.set(0.85, 1.25, 0.65);
    doorOff.add(wardGem);

    const rearBolt = markNamedPart(makeMesh(
        'door_rear_bolt_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.56, 0.044, 0.032, 0.006, 1, 2.7)),
        matIron
    ));
    rearBolt.position.set(leafW * 0.62, 1.02, -(L.leafThick * 0.5 + 0.018));
    doorOff.add(rearBolt);

    const stapleGeo = makeRoundedBox(0.046, 0.088, 0.046, 0.006, 1, 2.6);
    for (const [si, sx] of [[1, leafW * 0.44], [2, leafW * 0.80]]) {
        const staple = makeMesh(`door_rear_staple_${si}`, stapleGeo, matBrass);
        staple.position.set(sx, 1.02, -(L.leafThick * 0.5 + 0.016));
        doorOff.add(staple);
    }
    stapleGeo.dispose();

    if (hasTorchSconces) {
        const cupGeo = makeLatheProfile([
            [0, 0], [0.028, 0], [0.034, 0.04], [0.056, 0.11], [0.062, 0.13], [0, 0.13]
        ], 10);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.80;
            const plate = makeMesh(`sconce_plate_${tag}`, makeRoundedBox(0.078, 0.18, 0.032, 0.008, 1, 2.6), matIron);
            plate.position.set(sx, 1.72, L.wallD * 0.5 + 0.006);
            animGroup.add(plate);

            makeStrutBetween(
                `sconce_arm_${tag}`,
                [sx, 1.68, L.wallD * 0.5 + 0.012],
                [sx, 1.74, L.wallD * 0.5 + 0.125],
                [0.014, 0.012], matIron, { embed: 0.014, radialSeg: 8, parent: animGroup }
            );

            const cup = markNamedPart(makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass));
            cup.position.set(sx, 1.72, L.wallD * 0.5 + 0.125);
            animGroup.add(cup);

            const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
            flame.position.set(sx, 1.88, L.wallD * 0.5 + 0.125);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(flame);
        }
        cupGeo.dispose();
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.36, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(leftWallNodes, { name: 'col_wall_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rightWallNodes, { name: 'col_wall_right', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLeaf, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}