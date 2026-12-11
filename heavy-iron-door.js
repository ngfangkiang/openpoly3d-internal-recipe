// Asset: heavy_iron_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Modular Heavy Iron Fortress Door with Recessed Vestibule & Zeroed Hinge Rig

export const meta = {
    id: 'heavy_iron_door',
    name: 'Heavy Iron Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['dungeon', 'iron', 'door', 'modular', 'fortress', 'gate', 'heavy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forged_crypt', options: ['forged_crypt', 'rusted_vault', 'obsidian_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasSpyGrate: { type: 'boolean', group: 'structure', default: true },
        hasWallBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Forged Crypt Door', values: { colorway: 'forged_crypt', accentColor: '', wallHeight: 3.0, hasSpyGrate: true, hasWallBraziers: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Sealed Slab', values: { colorway: 'forged_crypt', accentColor: '', wallHeight: 2.6, hasSpyGrate: false, hasWallBraziers: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Vault', values: { colorway: 'rusted_vault', accentColor: '', wallHeight: 3.4, hasSpyGrate: true, hasWallBraziers: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Obsidian Night Ward', values: { colorway: 'obsidian_keep', accentColor: '#FF9E2C', wallHeight: 2.8, hasSpyGrate: true, hasWallBraziers: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Blind Keep Gate', values: { colorway: 'obsidian_keep', accentColor: '#00E5FF', wallHeight: 3.2, hasSpyGrate: false, hasWallBraziers: true, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['dungeon_stone_wall', 'dungeon_portcullis_gate', 'dungeon_wall_lever', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_crypt', 'rusted_vault', 'obsidian_keep'], 'forged_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasSpyGrate = options.hasSpyGrate !== undefined ? Boolean(options.hasSpyGrate) : true;
    const hasWallBraziers = options.hasWallBraziers !== undefined ? Boolean(options.hasWallBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasSpyGrate, hasWallBraziers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        forged_crypt: { stone: '#68717E', trim: '#4B525E', iron: '#3A414A', ironTrim: '#555F6D', brass: '#D4A24C', glow: '#FF9E2C' },
        rusted_vault: { stone: '#7C746B', trim: '#595149', iron: '#4B3E38', ironTrim: '#63534A', brass: '#C98A3E', glow: '#FF7A29' },
        obsidian_keep: { stone: '#464C57', trim: '#313640', iron: '#292E36', ironTrim: '#444C59', brass: '#B8C4D0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_crypt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.22,
        doorW: 1.12,
        doorH: 2.02,
        doorThick: 0.088,
        frameThick: 0.068,
        hingeX: -0.515,
        hingeZ: 0.142,
        leafW: 1.02,
        rBoss: 0.125,
        rRing: 0.064,
        rRivet: 0.017
    });

    const matStone = makeMat('mat_door_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_door_stone_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_door_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matIronTrim = makeMat('mat_door_iron_trim', 'metal_hardware', {
        color: pal.ironTrim, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_door_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matEmissive = makeMat('mat_door_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_door_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#252A32';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rad - 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#8A96A6';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.58);
        ctx.lineTo(cx + rad * 0.44, cy);
        ctx.lineTo(cx, cy + rad * 0.58);
        ctx.lineTo(cx - rad * 0.44, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#DCE4EE';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IV', cx, cy + rad * 0.72, w * 0.5);
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.42, alphaTest: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_crypt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_door_stone) matByName.mat_door_stone.color.set(p.stone);
        if (matByName.mat_door_stone_trim) matByName.mat_door_stone_trim.color.set(p.trim);
        if (matByName.mat_door_iron) matByName.mat_door_iron.color.set(p.iron);
        if (matByName.mat_door_iron_trim) matByName.mat_door_iron_trim.color.set(p.ironTrim);
        if (matByName.mat_door_brass) matByName.mat_door_brass.color.set(p.brass);
        if (matByName.mat_door_glow) {
            matByName.mat_door_glow.color.set(g);
            setDayEmissive(matByName.mat_door_glow, g, 0.30);
            setNightEmissive(matByName.mat_door_glow, g, 1.55);
        }
    });

    // ---- 1. 2.000m Grid-Locked Stone Fortress Wall Frame ----
    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.016, L.dadoH, L.wallD + 0.044, 0.014, 1, 2.5);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135, L.doorH + 0.14, L.wallD + 0.056, 0.014, 1, 2.6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.068), (L.doorH + 0.14) * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const capStrip = makeMesh('wall_top_cap', makeRoundedBox(L.wallW - 0.032, 0.036, L.wallD + 0.024, 0.008, 1, 2.5), matStone);
    capStrip.position.set(0, L.wallH - 0.018, 0);
    animGroup.add(capStrip);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.135, 0.145], [0.135, 0.145], [0.088, -0.145], [-0.088, -0.145]],
        L.wallD + 0.092, 0.014, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.08, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const ashlarSpecs = [
        [-0.78, 0.96, L.wallD * 0.5 + 0.008],
        [0.76, 1.48, L.wallD * 0.5 + 0.008],
        [-0.74, 2.16, L.wallD * 0.5 + 0.008],
        [0.77, 0.86, -(L.wallD * 0.5 + 0.008)],
        [-0.76, 1.54, -(L.wallD * 0.5 + 0.008)],
        [0.74, 2.12, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.14, 0.024, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const ashlar = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        ashlar.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(ashlar);
    }
    ashlarGeo.dispose();

    // ---- 2. Recessed Vestibule & Bolted Heavy Iron Door Frame ----
    const vestibule = markNamedPart(makeMesh('gate_vestibule', makeRecessedPanel(L.doorW - 0.02, L.doorH, 0.24, 0.06, 0.20, 0.010), matTrim));
    vestibule.position.set(0, L.doorH * 0.5, -0.05);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.doorH, L.wallD + 0.028, 0.010, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = markNamedPart(makeMesh(`iron_frame_${tag}`, jambGeo, matIronTrim));
        jamb.position.set(sgn * (L.doorW * 0.5 - L.frameThick * 0.5), L.doorH * 0.5, 0);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const frameLintel = markNamedPart(makeMesh('iron_frame_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.02, 0.084, L.wallD + 0.036, 0.010, 1, 2.6)), matIronTrim));
    frameLintel.position.set(0, L.doorH - 0.042, 0);
    animGroup.add(frameLintel);

    const threshold = markNamedPart(makeMesh('iron_threshold', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.02, 0.046, L.wallD + 0.068, 0.008, 1, 2.6)), matIronTrim));
    threshold.position.set(0, 0.023, 0);
    animGroup.add(threshold);

    const knuckleGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.13, 10);
    for (const [ki, ky] of [[1, 0.38], [2, 1.02], [3, 1.66]]) {
        const knuckle = makeMesh(`hinge_knuckle_${ki}`, knuckleGeo, matBrass);
        knuckle.position.set(L.hingeX, ky, L.hingeZ + 0.042);
        animGroup.add(knuckle);
    }
    knuckleGeo.dispose();

    // ---- 3. Articulated Heavy Iron Door Leaf (Zeroed Hinge Pivot) ----
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, 0, L.hingeZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const leafH = L.doorH - 0.095;
    const leafCenterX = L.leafW * 0.5;
    const leafCenterY = 0.046 + leafH * 0.5;

    const doorLeaf = markNamedPart(makeMesh('iron_door_leaf', makeRoundedBox(L.leafW, leafH, L.doorThick, 0.012, 2, 2.5), matIron));
    doorLeaf.position.set(leafCenterX, leafCenterY, 0);
    doorOff.add(doorLeaf);

    const panelFront = makeMesh('door_armor_panel_front', makeRecessedPanel(L.leafW - 0.12, leafH - 0.14, 0.026, 0.065, 0.014, 0.006), matIronTrim);
    panelFront.position.set(leafCenterX, leafCenterY, L.doorThick * 0.5 + 0.008);
    doorOff.add(panelFront);

    const panelBack = makeMesh('door_armor_panel_back', makeRecessedPanel(L.leafW - 0.12, leafH - 0.14, 0.026, 0.065, 0.014, 0.006, { upAxis: '-z' }), matIronTrim);
    panelBack.position.set(leafCenterX, leafCenterY, -(L.doorThick * 0.5 + 0.008));
    doorOff.add(panelBack);

    const spineMesh = makeMesh('door_center_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.086, leafH - 0.08, L.doorThick + 0.036, 0.008, 1, 2.7)), matIronTrim);
    spineMesh.position.set(leafCenterX, leafCenterY, 0);
    doorOff.add(spineMesh);

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.03, 0.086, L.doorThick + 0.044, 0.010, 1, 2.7));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const bandYs = [0.38, 1.02, 1.66];
    const rivetXs = [0.14, 0.36, 0.66, 0.88];
    let rivetIdx = 0;

    for (let bi = 0; bi < bandYs.length; bi++) {
        const by = bandYs[bi];
        const band = markNamedPart(makeMesh(`door_iron_band_${bi + 1}`, bandGeo, matIronTrim));
        band.position.set(leafCenterX, by, 0);
        doorOff.add(band);

        for (let ri = 0; ri < rivetXs.length; ri++) {
            rivetIdx += 1;
            const rv = makeMesh(`door_rivet_${rivetIdx}`, rivetGeo, matBrass);
            rv.scale.set(1, 1, 0.65);
            rv.position.set(rivetXs[ri], by, L.doorThick * 0.5 + 0.022);
            doorOff.add(rv);
        }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    // Heavy Deadbolt Lockbox, Arcane Keyhole Rune & Pull Ring
    const lockbox = markNamedPart(makeMesh('door_lockbox', bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.21, 0.056, 0.010, 1, 2.6)), matBrass));
    lockbox.position.set(L.leafW - 0.135, 1.02, L.doorThick * 0.5 + 0.028);
    doorOff.add(lockbox);

    const lockRune = markNamedPart(makeMesh('door_lock_rune', makeFaceted(new THREE.OctahedronGeometry(0.026, 0)), matEmissive, false));
    lockRune.scale.set(0.85, 1.25, 0.45);
    lockRune.position.set(L.leafW - 0.135, 1.02, L.doorThick * 0.5 + 0.058);
    doorOff.add(lockRune);

    const escutcheon = makeMesh('door_pull_escutcheon', new THREE.CylinderGeometry(0.044, 0.048, 0.024, 10), matBrass);
    escutcheon.rotation.x = Math.PI * 0.5;
    escutcheon.position.set(L.leafW - 0.135, 0.78, L.doorThick * 0.5 + 0.024);
    doorOff.add(escutcheon);

    const pullRing = markNamedPart(makeMesh('door_pull_ring', new THREE.TorusGeometry(L.rRing, 0.015, 8, 16), matIronTrim));
    pullRing.position.set(L.leafW - 0.135, 0.73, L.doorThick * 0.5 + 0.046);
    doorOff.add(pullRing);

    const backBar = markNamedPart(makeMesh('door_rear_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.82, 0.068, 0.048, 0.008, 1, 2.6)), matBrass));
    backBar.position.set(leafCenterX, 1.02, -(L.doorThick * 0.5 + 0.032));
    doorOff.add(backBar);

    // Circular Forged Medallion Boss + Ward Seal Decal
    const bossY = hasSpyGrate ? 0.68 : 1.36;
    const crestBoss = markNamedPart(makeMesh('door_crest_boss', new THREE.CylinderGeometry(L.rBoss, L.rBoss * 1.06, 0.030, 16), matBrass));
    crestBoss.rotation.x = Math.PI * 0.5;
    crestBoss.position.set(leafCenterX, bossY, L.doorThick * 0.5 + 0.022);
    doorOff.add(crestBoss);

    mountSurfaceDecal('door_crest_seal', crestBoss, matCrestDecal, [L.rBoss * 1.80, L.rBoss * 1.80], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: doorOff
    });

    // ---- 4. Optional Spy-Grate Window & Sliding Shutter ----
    if (hasSpyGrate) {
        const grateY = 1.40;
        const grateFrame = markNamedPart(makeMesh('door_grate_frame', makeRecessedPanel(0.32, 0.24, 0.056, 0.036, 0.040, 0.006), matIronTrim));
        grateFrame.position.set(leafCenterX, grateY, L.doorThick * 0.5 + 0.022);
        doorOff.add(grateFrame);

        const barGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.20, 8);
        for (let i = -1; i <= 1; i++) {
            const bar = makeMesh(`door_grate_bar_${i + 2}`, barGeo, matBrass);
            bar.position.set(leafCenterX + i * 0.068, grateY, L.doorThick * 0.5 + 0.032);
            doorOff.add(bar);
        }
        barGeo.dispose();

        const shutter = makeMesh('door_grate_shutter', makeRoundedBox(0.11, 0.19, 0.022, 0.005, 1, 2.5), matIron);
        shutter.position.set(leafCenterX + 0.125, grateY, L.doorThick * 0.5 + 0.052);
        doorOff.add(shutter);
    }

    // ---- 5. Optional Flanking Wrought-Iron Wall Braziers ----
    if (hasWallBraziers) {
        const cupGeo = makeLatheProfile([
            [0, 0], [0.032, 0.005], [0.044, 0.045], [0.095, 0.105], [0.105, 0.145], [0.072, 0.145], [0, 0.095]
        ], 12);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.77;
            const bz = L.wallD * 0.5 + 0.11;

            const plate = makeMesh(`brazier_plate_${tag}`, makeRoundedBox(0.085, 0.22, 0.028, 0.008, 1, 2.5), matIronTrim);
            plate.position.set(bx, 1.66, L.wallD * 0.5 + 0.012);
            animGroup.add(plate);

            const arm = makeMesh(`brazier_arm_${tag}`, makeRoundedBox(0.038, 0.042, 0.13, 0.006, 1, 2.5), matIronTrim);
            arm.position.set(bx, 1.64, L.wallD * 0.5 + 0.068);
            animGroup.add(arm);

            const cup = markNamedPart(makeMesh(`brazier_cup_${tag}`, cupGeo, matIron));
            cup.position.set(bx, 1.64, bz);
            animGroup.add(cup);

            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmissive, false);
            ember.scale.set(1.0, 1.25, 1.0);
            ember.position.set(bx, 1.81, bz);
            animGroup.add(ember);
        }
        cupGeo.dispose();
        emberGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.28, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLeaf, { name: 'col_iron_door', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}