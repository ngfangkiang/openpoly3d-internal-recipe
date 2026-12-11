// Asset: dungeon_barred_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m dungeon stone doorway with articulated forged-iron barred cell door, hollow pass-through jamb, sconce cage & cell plaque.
export const meta = {
    id: 'dungeon_barred_door',
    name: 'Dungeon Barred Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'prison_cell_door'],
    sceneTags: ['dungeon', 'door', 'barred', 'prison', 'gate', 'modular', 'iron', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_crypt', options: ['iron_crypt', 'mossy_gaol', 'obsidian_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasSconceAndPlaque: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Iron Crypt Cell Door',
            values: { colorway: 'iron_crypt', accentColor: '', wallHeight: 3.0, barCount: 5, hasSconceAndPlaque: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Cell Grate',
            values: { colorway: 'iron_crypt', accentColor: '', wallHeight: 2.6, barCount: 3, hasSconceAndPlaque: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Vault Grate',
            values: { colorway: 'obsidian_vault', accentColor: '', wallHeight: 3.4, barCount: 7, hasSconceAndPlaque: true, openAmount: 0.75, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Crypt Night',
            values: { colorway: 'iron_crypt', accentColor: '#FF9E2C', wallHeight: 3.0, barCount: 6, hasSconceAndPlaque: true, openAmount: 0.35, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Gaol Ajar',
            values: { colorway: 'mossy_gaol', accentColor: '#3FB950', wallHeight: 3.2, barCount: 4, hasSconceAndPlaque: false, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_arch_wall', 'dungeon_spike_trap', 'dungeon_wall_torch', 'dungeon_stone_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_crypt', 'mossy_gaol', 'obsidian_vault'], 'iron_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 3, 7, 5);
    const hasSconceAndPlaque = options.hasSconceAndPlaque !== undefined ? Boolean(options.hasSconceAndPlaque) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasSconceAndPlaque, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        iron_crypt: { stone: '#68717E', trim: '#4A515E', iron: '#343B45', brass: '#D4A24C', wood: '#6E4726', flame: '#FF9E2C' },
        mossy_gaol: { stone: '#5F6E64', trim: '#434F47', iron: '#2F363D', brass: '#B89A58', wood: '#5A3E28', flame: '#3FB950' },
        obsidian_vault: { stone: '#454954', trim: '#2E323B', iron: '#252A33', brass: '#D9A74A', wood: '#4E3220', flame: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_crypt;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.42,
        corniceH: 0.22,
        doorW: 1.08,
        doorH: 2.02,
        thresholdH: 0.064,
        jambThick: 0.052,
        barCount,
        hasSconceAndPlaque,
        rBar: 0.017,
        rPin: 0.022,
        rRing: 0.056
    });

    const matStone = makeMat('mat_door_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_door_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_door_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.32,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_door_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_door_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood'
    });
    const matFlame = makeMat('mat_door_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cell_plaque_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#3B424D';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#E8DFC8';
        ctx2d.font = 'bold 54px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CELL', w * 0.5, h * 0.36, w - 64);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 72px serif';
        ctx2d.fillText('IV', w * 0.5, h * 0.68, w - 64);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_crypt;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_door_stone) matByName.mat_door_stone.color.set(p.stone);
        if (matByName.mat_door_trim) matByName.mat_door_trim.color.set(p.trim);
        if (matByName.mat_door_iron) matByName.mat_door_iron.color.set(p.iron);
        if (matByName.mat_door_brass) matByName.mat_door_brass.color.set(p.brass);
        if (matByName.mat_door_wood) matByName.mat_door_wood.color.set(p.wood);
        if (matByName.mat_door_flame) {
            matByName.mat_door_flame.color.set(f);
            setDayEmissive(matByName.mat_door_flame, f, 0.35);
            setNightEmissive(matByName.mat_door_flame, f, 1.55);
        }
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.016, L.dadoH, L.wallD + 0.04, 0.012, 1, 2.5);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.doorH + 0.04, L.wallD + 0.056, 0.014, 1, 2.5));

    let pierL = null;
    let pierR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) pierL = pier;
        else pierR = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.008, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.075), (L.doorH + 0.04) * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelMesh = markNamedPart(makeMesh('wall_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.28, 0.14, L.wallD + 0.072, 0.014, 1, 2.5)), matTrim));
    lintelMesh.position.set(0, L.doorH + 0.07, 0);
    animGroup.add(lintelMesh);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.14], [0.12, 0.14], [0.085, -0.14], [-0.085, -0.14]],
        L.wallD + 0.096,
        0.012,
        { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.08, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const copingCap = makeMesh('wall_top_coping', makeRoundedBox(L.wallW - 0.04, 0.036, L.wallD + 0.02, 0.008, 1, 2.5), matStone);
    copingCap.position.set(0, L.wallH + 0.004, 0);
    animGroup.add(copingCap);

    const threshold = markNamedPart(makeMesh('door_threshold', makeRoundedBox(L.doorW - 0.008, L.thresholdH, L.wallD + 0.048, 0.010, 1, 2.5), matTrim));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    const jambH = L.doorH - L.thresholdH;
    const jambSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambThick, jambH, L.wallD - 0.04, 0.008, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = makeMesh(`door_jamb_${tag}`, jambSideGeo, matIron);
        jamb.position.set(sgn * (L.doorW * 0.5 - L.jambThick * 0.5), L.thresholdH + jambH * 0.5, 0);
        animGroup.add(jamb);
    }
    jambSideGeo.dispose();

    const jambTop = makeMesh('door_jamb_top', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - L.jambThick * 2, L.jambThick, L.wallD - 0.06, 0.008, 1, 2.5)), matIron);
    jambTop.position.set(0, L.doorH - L.jambThick * 0.5, 0);
    animGroup.add(jambTop);

    const ashlarSpecs = [
        [-0.78, 0.92, L.wallD * 0.5 + 0.006],
        [0.79, 1.38, L.wallD * 0.5 + 0.006],
        [-0.76, 2.14, L.wallD * 0.5 + 0.006],
        [0.77, 0.86, -(L.wallD * 0.5 + 0.006)],
        [-0.79, 1.56, -(L.wallD * 0.5 + 0.006)],
        [0.76, 2.08, -(L.wallD * 0.5 + 0.006)]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.022, 0.006, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const a = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    const rearPlate = makeMesh('rear_shackle_plate', makeRoundedBox(0.11, 0.11, 0.024, 0.006, 1, 2.6), matIron);
    rearPlate.position.set(-0.76, 1.24, -(L.wallD * 0.5 + 0.006));
    animGroup.add(rearPlate);
    const rearShackle = makeMesh('rear_shackle_ring', new THREE.TorusGeometry(0.052, 0.011, 6, lodSeg(12, 8)), matIron);
    rearShackle.position.set(-0.76, 1.18, -(L.wallD * 0.5 + 0.028));
    rearShackle.rotation.x = 0.22;
    animGroup.add(rearShackle);

    const hingeX = -L.doorW * 0.5 + L.jambThick + 0.012;
    const hingeZ = L.wallD * 0.5 - 0.052;
    const leafW = L.doorW - L.jambThick * 2 - 0.028;
    const leafH = jambH - L.jambThick - 0.022;

    const knuckleGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.11, lodSeg(10, 8));
    for (const [hi, hy] of [[1, 0.34], [2, leafH - 0.32]]) {
        const knuckle = makeMesh(`door_hinge_knuckle_${hi}`, knuckleGeo, matIron);
        knuckle.position.set(hingeX, L.thresholdH + hy, hingeZ);
        animGroup.add(knuckle);
    }
    knuckleGeo.dispose();

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.thresholdH, hingeZ], {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-105, 0] },
        defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const stileW = 0.058;
    const stileD = 0.056;
    const railH = 0.072;
    const railD = 0.044;
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, leafH, stileD, 0.008, 1, 2.6));
    const stileL = markNamedPart(makeMesh('door_frame_stile_l', stileGeo, matIron));
    stileL.position.set(stileW * 0.5, leafH * 0.5, 0);
    const stileR = markNamedPart(makeMesh('door_frame_stile_r', stileGeo, matIron));
    stileR.position.set(leafW - stileW * 0.5, leafH * 0.5, 0);
    doorOff.add(stileL, stileR);
    stileGeo.dispose();

    const innerSpanW = leafW - stileW * 2 + 0.012;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, railH, railD, 0.008, 1, 2.6));
    const midRailY = leafH * 0.52;
    for (const [ri, ry] of [['bot', railH * 0.5 + 0.012], ['mid', midRailY], ['top', leafH - railH * 0.5 - 0.012]]) {
        const rail = makeMesh(`door_frame_rail_${ri}`, railGeo, matIron);
        rail.position.set(leafW * 0.5, ry, 0);
        doorOff.add(rail);
    }
    railGeo.dispose();

    const barLen = leafH - railH * 1.4;
    const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, barLen, lodSeg(8, 6));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBar * 2.8, 0.092, railD + 0.018, 0.006, 1, 2.5));
    const barStartX = stileW + 0.075;
    const barEndX = leafW - stileW - 0.075;
    for (let i = 0; i < L.barCount; i++) {
        const t = L.barCount === 1 ? 0.5 : i / (L.barCount - 1);
        const bx = barStartX + (barEndX - barStartX) * t;
        const bar = makeMesh(`door_iron_bar_${i + 1}`, barGeo, matIron);
        bar.position.set(bx, leafH * 0.5, 0);
        doorOff.add(bar);

        const collar = makeMesh(`door_bar_collar_${i + 1}`, collarGeo, matBrass);
        collar.position.set(bx, midRailY, 0);
        doorOff.add(collar);
    }
    barGeo.dispose();
    collarGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.068, stileD + 0.016, 0.008, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.013, 6, 6);
    for (const [si, sy] of [[1, 0.34], [2, leafH - 0.32]]) {
        const strap = makeMesh(`door_hinge_strap_${si}`, strapGeo, matIron);
        strap.position.set(0.11, sy, 0);
        doorOff.add(strap);
        for (const zSgn of [-1, 1]) {
            const riv = makeMesh(`door_hinge_rivet_${si}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(0.16, sy, zSgn * (stileD * 0.5 + 0.008));
            doorOff.add(riv);
        }
    }
    strapGeo.dispose();
    rivetGeo.dispose();

    const lockBox = markNamedPart(makeMesh('door_lock_box', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.21, 0.078, 0.010, 1, 2.5)), matIron));
    lockBox.position.set(leafW - stileW - 0.055, midRailY, 0);
    doorOff.add(lockBox);

    const escutcheonGeo = makeRoundedBox(0.058, 0.095, 0.012, 0.005, 1, 2.5);
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012, 6, lodSeg(12, 8));
    for (const zSgn of [-1, 1]) {
        const fTag = zSgn > 0 ? 'front' : 'back';
        const esc = makeMesh(`door_keyhole_plate_${fTag}`, escutcheonGeo, matBrass);
        esc.position.set(leafW - stileW - 0.055, midRailY + 0.032, zSgn * 0.042);
        doorOff.add(esc);

        const ring = markNamedPart(makeMesh(`door_pull_ring_${fTag}`, ringGeo, matBrass));
        ring.position.set(leafW - stileW - 0.055, midRailY - 0.068, zSgn * 0.052);
        ring.rotation.x = zSgn * 0.18;
        doorOff.add(ring);
    }
    escutcheonGeo.dispose();
    ringGeo.dispose();

    if (L.hasSconceAndPlaque) {
        const sconceX = 0.77;
        const sconceZ = L.wallD * 0.5 + 0.05;
        const bracket = markNamedPart(makeMesh('sconce_bracket_l', bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.18, 0.11, 0.010, 1, 2.5)), matIron));
        bracket.position.set(sconceX, 1.72, sconceZ);
        animGroup.add(bracket);

        const torchStick = makeMesh('sconce_torch_handle', new THREE.CylinderGeometry(0.022, 0.016, 0.22, 8), matWood);
        torchStick.position.set(sconceX, 1.76, sconceZ + 0.045);
        torchStick.rotation.x = 0.24;
        animGroup.add(torchStick);

        const brazierCup = makeMesh('sconce_brazier_cup', new THREE.CylinderGeometry(0.062, 0.036, 0.068, 8), matIron);
        brazierCup.position.set(sconceX, 1.87, sconceZ + 0.072);
        animGroup.add(brazierCup);

        const flame = markNamedPart(makeMesh('sconce_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.054, 0)), matFlame, false));
        flame.position.set(sconceX, 1.94, sconceZ + 0.072);
        animGroup.add(flame);

        const plaqueHost = markNamedPart(makeMesh('cell_plaque_stone', makeRoundedBox(0.24, 0.24, 0.034, 0.008, 1, 2.5), matTrim));
        plaqueHost.position.set(-0.77, 1.72, L.wallD * 0.5 + 0.014);
        animGroup.add(plaqueHost);
        mountSurfaceDecal('cell_plaque_decal', plaqueHost, matPlaqueDecal, [0.21, 0.21], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.thresholdH, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(pierL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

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