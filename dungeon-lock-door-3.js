// Asset: dungeon_lock_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m dungeon vault door with articulated hinge, sliding deadbolt & swappable lock hardware

export const meta = {
    id: 'dungeon_lock_door',
    name: 'Dungeon Lock Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'locked_vault_door', 'tiling_wall'],
    sceneTags: ['dungeon', 'door', 'lock', 'vault', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_crypt', options: ['iron_crypt', 'gilded_vault', 'obsidian_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        lockStyle: { type: 'select', group: 'structure', default: 'heavy_padlock', options: ['heavy_padlock', 'rune_deadbolt', 'barred_seal'] },
        hasWallSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Iron Crypt Padlock Door',
            values: { colorway: 'iron_crypt', accentColor: '', wallHeight: 3.0, lockStyle: 'heavy_padlock', hasWallSconces: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Cell Door',
            values: { colorway: 'iron_crypt', accentColor: '', wallHeight: 2.6, lockStyle: 'heavy_padlock', hasWallSconces: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Barred Vault Gate',
            values: { colorway: 'gilded_vault', accentColor: '', wallHeight: 3.4, lockStyle: 'barred_seal', hasWallSconces: true, openAmount: 0.6, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Rune Seal Night',
            values: { colorway: 'obsidian_keep', accentColor: '#00E5FF', wallHeight: 3.0, lockStyle: 'rune_deadbolt', hasWallSconces: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Gilded Rune Chamber Door',
            values: { colorway: 'gilded_vault', accentColor: '#FF9E2C', wallHeight: 3.2, lockStyle: 'rune_deadbolt', hasWallSconces: false, openAmount: 0.2, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_iron_key', 'dungeon_stone_wall', 'dungeon_treasure_chest', 'dungeon_torch_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_crypt', 'gilded_vault', 'obsidian_keep'], 'iron_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const lockStyle = pick(options.lockStyle, ['heavy_padlock', 'rune_deadbolt', 'barred_seal'], 'heavy_padlock');
    const hasWallSconces = options.hasWallSconces !== undefined ? Boolean(options.hasWallSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, lockStyle, hasWallSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_crypt: { stone: '#6C7582', trim: '#4D5563', wood: '#6A4426', iron: '#353C46', brass: '#D4A24C', glow: '#FF9E2C' },
        gilded_vault: { stone: '#A9967B', trim: '#786650', wood: '#5A361E', iron: '#3A3E48', brass: '#E2B456', glow: '#FF9E2C' },
        obsidian_keep: { stone: '#444B58', trim: '#2E3440', wood: '#463125', iron: '#282E38', brass: '#B68B46', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_crypt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.22,
        sillH: 0.032,
        doorW: 1.12,
        doorH: 2.04,
        doorThick: 0.072,
        sidePierW: (2.0 - 1.12) * 0.5,
        leafW: 1.12 - 0.088,
        leafH: 2.04 - 0.056,
        rRivet: 0.015,
        rRing: 0.056,
        rBolt: 0.022
    });

    const sm = roleProfile.smoothness || 2.55;

    const matStone = makeMat('mat_dld_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_dld_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_dld_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_dld_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_dld_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_dld_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_dld_keystone_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.045);
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.16);
        ctx.lineTo(w * 0.80, h * 0.16);
        ctx.lineTo(w * 0.72, h * 0.84);
        ctx.lineTo(w * 0.28, h * 0.84);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.40, w * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.43, h * 0.48);
        ctx.lineTo(w * 0.57, h * 0.48);
        ctx.lineTo(w * 0.61, h * 0.72);
        ctx.lineTo(w * 0.39, h * 0.72);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#1E222A';
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.40, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.45 });

    const runeDialDecalMat = makeCanvasDecal('mat_dld_rune_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#232833';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.31, cy + Math.sin(a) * h * 0.31);
            ctx.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * h * 0.40);
            ctx.stroke();
        }
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_crypt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dld_stone) matByName.mat_dld_stone.color.set(p.stone);
        if (matByName.mat_dld_trim) matByName.mat_dld_trim.color.set(p.trim);
        if (matByName.mat_dld_wood) matByName.mat_dld_wood.color.set(p.wood);
        if (matByName.mat_dld_iron) matByName.mat_dld_iron.color.set(p.iron);
        if (matByName.mat_dld_brass) matByName.mat_dld_brass.color.set(p.brass);
        if (matByName.mat_dld_glow) {
            matByName.mat_dld_glow.color.set(g);
            setDayEmissive(matByName.mat_dld_glow, g, 0.40);
            setNightEmissive(matByName.mat_dld_glow, g, 1.65);
        }
        if (matByName.mat_dld_rune_dial) {
            setDayEmissive(matByName.mat_dld_rune_dial, g, 0.25);
            setNightEmissive(matByName.mat_dld_rune_dial, g, 1.25);
        }
    });

    // ---- 1. Primary 2m Modular Stone Architecture ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.010, L.dadoH, L.wallD + 0.044, 0.012, 1, sm);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.doorH + 0.10, L.wallD + 0.056, 0.014, 1, sm));

    const pierMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5 - 0.005), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.065), (L.doorH + 0.10) * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelBeam = makeMesh('wall_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.28, 0.13, L.wallD + 0.068, 0.014, 1, sm)), matTrim);
    lintelBeam.position.set(0, L.doorH + 0.065, 0);
    animGroup.add(lintelBeam);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.016, { segments: 1, smoothness: sm, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const dentilGeo = makeRoundedBox(0.11, 0.06, 0.04, 0.008, 1, sm);
    for (const [di, dx] of [[-0.82], [-0.32], [0.32], [0.82]].entries()) {
        for (const zSgn of [-1, 1]) {
            const dMesh = makeMesh(`cornice_dentil_${di + 1}_${zSgn > 0 ? 'f' : 'b'}`, dentilGeo, matStone);
            dMesh.position.set(dx[0], L.wallH - L.corniceH - 0.03, zSgn * (L.wallD * 0.5 + 0.022));
            animGroup.add(dMesh);
        }
    }
    dentilGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.15], [0.13, 0.15], [0.09, -0.15], [-0.09, -0.15]],
        L.wallD + 0.096, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.08, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_lock_crest', keystone, crestDecalMat, [0.18, 0.22], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const thresholdSill = makeMesh('door_threshold_sill', makeRoundedBox(L.doorW + 0.04, L.sillH, L.wallD + 0.06, 0.008, 1, sm), matTrim);
    thresholdSill.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(thresholdSill);

    const ashlarSpecs = [
        [-0.80, 0.86, 1], [0.78, 1.38, 1], [-0.76, 1.92, 1],
        [0.80, 0.92, -1], [-0.78, 1.44, -1], [0.76, 2.02, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.026, 0.008, 1, sm);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, azSgn] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ax, ay, azSgn * (L.wallD * 0.5 + 0.005));
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const vestibule = markNamedPart(makeMesh(
        'door_vestibule',
        makeRecessedPanel(L.doorW - 0.02, L.doorH - L.sillH, 0.24, 0.06, 0.20, 0.010),
        matTrim
    ));
    vestibule.position.set(0, L.sillH + (L.doorH - L.sillH) * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // ---- 2. Articulated Hinged Vault Door & Sliding Deadbolt ----
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.044, L.sillH, L.wallD * 0.5 - 0.046], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const doorLeaf = markNamedPart(makeMesh('vault_door_leaf', makeRoundedBox(L.leafW, L.leafH, L.doorThick, 0.012, 2, 2.45), matWood));
    doorLeaf.position.set(L.leafW * 0.5, L.leafH * 0.5 + 0.006, 0);
    doorOff.add(doorLeaf);

    const battenGeo = makeRoundedBox(0.036, L.leafH - 0.14, L.doorThick + 0.016, 0.006, 1, 2.5);
    for (let bi = 1; bi <= 3; bi++) {
        const bx = (L.leafW / 4) * bi;
        const batten = makeMesh(`door_plank_batten_${bi}`, battenGeo, matWood);
        batten.position.set(bx, L.leafH * 0.5 + 0.006, 0);
        doorOff.add(batten);
    }
    battenGeo.dispose();

    const frameTopBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW + 0.012, 0.065, L.doorThick + 0.022, 0.008, 1, 2.7));
    for (const [ti, ty] of [[1, 0.055], [2, L.leafH - 0.045]]) {
        const rim = makeMesh(`door_iron_rim_${ti}`, frameTopBotGeo, matIron);
        rim.position.set(L.leafW * 0.5, ty, 0);
        doorOff.add(rim);
    }
    frameTopBotGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.90, 0.082, L.doorThick + 0.026, 0.008, 1, 2.7));
    const knuckleGeo = makeLatheProfile([[0, -0.055], [0.024, -0.055], [0.026, 0.055], [0, 0.055]], 10);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const [si, sy] of [[1, 0.42], [2, 1.56]]) {
        const strap = makeMesh(`door_hinge_strap_${si}`, strapGeo, matIron);
        strap.position.set(L.leafW * 0.46, sy, 0);
        doorOff.add(strap);

        const knuckle = makeMesh(`door_hinge_knuckle_${si}`, knuckleGeo, matIron);
        knuckle.position.set(0.004, sy, 0.036);
        doorOff.add(knuckle);

        for (const [ri, rx] of [[1, 0.14], [2, 0.48], [3, 0.80]]) {
            for (const zSgn of [-1, 1]) {
                const rivet = makeMesh(`door_rivet_${si}_${ri}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                rivet.position.set(rx, sy, zSgn * (L.doorThick * 0.5 + 0.015));
                doorOff.add(rivet);
            }
        }
    }
    strapGeo.dispose();
    knuckleGeo.dispose();
    rivetGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.013, 8, 14);
    const rosetteGeo = makeLatheProfile([[0, -0.010], [0.038, -0.010], [0.032, 0.012], [0, 0.012]], 12);
    rosetteGeo.rotateX(Math.PI * 0.5);

    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'f' : 'b';
        const ros = makeMesh(`door_handle_rosette_${tag}`, rosetteGeo, matBrass);
        ros.position.set(L.leafW * 0.78, 0.82, zSgn * (L.doorThick * 0.5 + 0.008));
        doorOff.add(ros);

        const ring = makeMesh(`door_handle_ring_${tag}`, ringGeo, matIron);
        ring.position.set(L.leafW * 0.78, 0.77, zSgn * (L.doorThick * 0.5 + 0.026));
        doorOff.add(ring);
    }
    ringGeo.dispose();
    rosetteGeo.dispose();

    const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.068, 0.115], [0.068, 0.115], [0.082, 0.0], [0.056, -0.115], [-0.056, -0.115], [-0.082, 0.0]],
        0.022, 0.006, { axis: 'z', cornerRadius: 0.010 }
    ));
    const escutcheon = markNamedPart(makeMesh('lock_escutcheon_plate', escutcheonGeo, matBrass));
    escutcheon.position.set(L.leafW * 0.82, 1.02, L.doorThick * 0.5 + 0.008);
    doorOff.add(escutcheon);
    escutcheonGeo.dispose();

    const keyCore = markNamedPart(makeMesh('lock_keyhole_core', makeFaceted(new THREE.OctahedronGeometry(0.024, 0)), matGlow, false));
    keyCore.position.set(L.leafW * 0.82, 1.03, L.doorThick * 0.5 + 0.024);
    doorOff.add(keyCore);

    const boltPivot = markNamedPart(mountPivotAtLocal('lock_bolt_pivot', doorOff, [L.leafW - 0.04, 1.02, L.doorThick * 0.5 + 0.026], {
        role: 'lock_deadbolt', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-0.09, 0] }, defaultOpenRatio: openAmount
    }));
    const boltOff = makeOffsetGroup(boltPivot, 'lock_bolt_offset', { pos: [-openAmount * 0.08, 0, 0] });
    const boltBar = markNamedPart(makeMesh('lock_deadbolt_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.rBolt * 2, L.rBolt * 2, 0.006, 1, 2.6)), matIron));
    boltBar.position.set(0.02, 0, 0);
    boltOff.add(boltBar);

    // ---- 3. Swappable Structure Lock Hardware (`lockStyle`) ----
    if (lockStyle === 'heavy_padlock') {
        const haspBar = makeMesh('padlock_hasp_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.068, 0.022, 0.006, 1, 2.6)), matIron);
        haspBar.position.set(L.leafW * 0.82, 1.02, L.doorThick * 0.5 + 0.032);
        doorOff.add(haspBar);

        const shackleGeo = makeTaperedTube([
            [-0.042, 0.03, 0], [-0.042, 0.095, 0], [0, 0.128, 0], [0.042, 0.095, 0], [0.042, 0.03, 0]
        ], 0.015, 14, 8, { profile: 'round' });
        const shackle = makeMesh('padlock_shackle', shackleGeo, matIron);
        shackle.position.set(L.leafW * 0.88, 0.92, L.doorThick * 0.5 + 0.056);
        doorOff.add(shackle);
        shackleGeo.dispose();

        const padBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.082, 0.068], [0.082, 0.068], [0.092, -0.02], [0.068, -0.092], [-0.068, -0.092], [-0.092, -0.02]],
            0.056, 0.010, { axis: 'z', cornerRadius: 0.012 }
        ));
        const padBody = markNamedPart(makeMesh('padlock_body', padBodyGeo, matIron));
        padBody.position.set(L.leafW * 0.88, 0.86, L.doorThick * 0.5 + 0.056);
        doorOff.add(padBody);
        padBodyGeo.dispose();

        const padBezel = makeMesh('padlock_brass_bezel', makeRoundedBox(0.056, 0.088, 0.014, 0.006, 1, 2.5), matBrass);
        padBezel.position.set(L.leafW * 0.88, 0.86, L.doorThick * 0.5 + 0.086);
        doorOff.add(padBezel);

        const padGem = makeMesh('padlock_glow_core', makeFaceted(new THREE.OctahedronGeometry(0.020, 0)), matGlow, false);
        padGem.position.set(L.leafW * 0.88, 0.87, L.doorThick * 0.5 + 0.098);
        doorOff.add(padGem);
    } else if (lockStyle === 'rune_deadbolt') {
        const dialGeo = makeLatheProfile([
            [0, -0.024], [0.165, -0.024], [0.178, 0.008], [0.155, 0.026], [0, 0.026]
        ], 16);
        dialGeo.rotateX(Math.PI * 0.5);
        const dialMesh = markNamedPart(makeMesh('rune_lock_dial', dialGeo, matBrass));
        dialMesh.position.set(L.leafW * 0.50, 1.02, L.doorThick * 0.5 + 0.022);
        doorOff.add(dialMesh);
        dialGeo.dispose();

        mountSurfaceDecal('rune_lock_face', dialMesh, runeDialDecalMat, [0.27, 0.27], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: doorOff
        });

        const spokePts = [
            [L.leafW * 0.08, 1.02, L.doorThick * 0.5 + 0.026],
            [L.leafW * 0.92, 1.02, L.doorThick * 0.5 + 0.026],
            [L.leafW * 0.50, 1.54, L.doorThick * 0.5 + 0.026],
            [L.leafW * 0.50, 0.46, L.doorThick * 0.5 + 0.026]
        ];
        for (let si = 0; si < spokePts.length; si++) {
            makeStrutBetween(
                `rune_lock_bar_${si + 1}`,
                [L.leafW * 0.50, 1.02, L.doorThick * 0.5 + 0.026],
                spokePts[si],
                0.018, matIron, { embed: 0.012, radialSeg: 8, parent: doorOff }
            );
        }

        const runeCrystal = markNamedPart(makeMesh('rune_lock_crystal', makeFaceted(new THREE.OctahedronGeometry(0.044, 0)), matGlow, false));
        runeCrystal.position.set(L.leafW * 0.50, 1.02, L.doorThick * 0.5 + 0.056);
        doorOff.add(runeCrystal);
    } else {
        const crossbar = markNamedPart(makeMesh('seal_crossbar_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.92, 0.11, 0.062, 0.010, 1, 2.6)), matWood));
        crossbar.position.set(L.leafW * 0.50, 1.02, L.doorThick * 0.5 + 0.040);
        doorOff.add(crossbar);

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.16, 0.088, 0.008, 1, 2.6));
        for (const [bi, bx] of [[1, 0.14], [2, L.leafW - 0.14]]) {
            const br = makeMesh(`seal_crossbar_bracket_${bi}`, bracketGeo, matIron);
            br.position.set(bx, 1.02, L.doorThick * 0.5 + 0.042);
            doorOff.add(br);
        }
        bracketGeo.dispose();

        const centerCollar = makeMesh('seal_center_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.15, 0.084, 0.010, 1, 2.6)), matBrass);
        centerCollar.position.set(L.leafW * 0.50, 1.02, L.doorThick * 0.5 + 0.044);
        doorOff.add(centerCollar);

        makeStrutBetween('seal_brace_upper', [0.12, 1.54, L.doorThick * 0.5 + 0.016], [L.leafW - 0.12, 1.08, L.doorThick * 0.5 + 0.016], 0.016, matIron, { embed: 0.010, radialSeg: 8, parent: doorOff });
        makeStrutBetween('seal_brace_lower', [0.12, 0.44, L.doorThick * 0.5 + 0.016], [L.leafW - 0.12, 0.96, L.doorThick * 0.5 + 0.016], 0.016, matIron, { embed: 0.010, radialSeg: 8, parent: doorOff });
    }

    // ---- 4. Optional Wall Torch Sconces (`hasWallSconces`) ----
    if (hasWallSconces) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.18, 0.024, 0.008, 1, 2.6));
        const cupGeo = makeLatheProfile([[0, 0], [0.022, 0], [0.056, 0.09], [0.046, 0.10], [0, 0.08]], 10);
        const armGeo = makeTaperedTube([[0, 0, 0], [0, -0.02, 0.06], [0, 0.06, 0.11]], 0.012, 10, 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.054, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.80;
            const sy = 1.66;
            const sz = L.wallD * 0.5 + 0.012;

            const plate = makeMesh(`sconce_plate_${tag}`, plateGeo, matIron);
            plate.position.set(sx, sy, sz);
            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
            arm.position.set(sx, sy - 0.02, sz);
            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(sx, sy + 0.02, sz + 0.11);
            const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(sx, sy + 0.15, sz + 0.11);
            animGroup.add(plate, arm, cup, flame);
        }
        plateGeo.dispose();
        cupGeo.dispose();
        armGeo.dispose();
        flameGeo.dispose();
    }

    // ---- 5. Standard 2m Snap Sockets & Physics Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('lock_key_slot', doorOff, [L.leafW * 0.82, 1.02, L.doorThick * 0.5 + 0.04], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(pierMeshes.l, { name: 'col_pier_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_pier_right', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_wall_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLeaf, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'architecture' });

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