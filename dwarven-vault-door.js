// Asset: dwarven_vault_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Monumental 2m modular dwarven double-leaf vault door with interlocking gear/crest seals, runic lintel decal, and twin wall braziers.

export const meta = {
    id: 'dwarven_vault_door',
    name: 'Dwarven Vault Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'double_vault_door'],
    sceneTags: ['dwarven', 'dungeon', 'door', 'vault', 'modular', 'fantasy', 'stone', 'runes'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'khazad_granite', options: ['khazad_granite', 'obsidian_forge', 'gilded_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        sealStyle: { type: 'select', group: 'structure', default: 'runic_gear', options: ['runic_gear', 'anvil_crest', 'plain_bolted'] },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Khazad Runic Vault',
            values: { colorway: 'khazad_granite', accentColor: '', wallHeight: 3.0, sealStyle: 'runic_gear', hasBraziers: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bolted Passage',
            values: { colorway: 'khazad_granite', accentColor: '', wallHeight: 2.6, sealStyle: 'plain_bolted', hasBraziers: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Open Greatgate',
            values: { colorway: 'gilded_marble', accentColor: '', wallHeight: 3.4, sealStyle: 'runic_gear', hasBraziers: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Forge Night',
            values: { colorway: 'obsidian_forge', accentColor: '#FF7B29', wallHeight: 3.0, sealStyle: 'anvil_crest', hasBraziers: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tall Iron Bastion',
            values: { colorway: 'obsidian_forge', accentColor: '#00E5FF', wallHeight: 3.2, sealStyle: 'plain_bolted', hasBraziers: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['dwarven_runic_pillar', 'dwarven_forge_brazier', 'dwarven_stone_arch_wall', 'dwarven_treasure_coffer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['khazad_granite', 'obsidian_forge', 'gilded_marble'], 'khazad_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const sealStyle = pick(options.sealStyle, ['runic_gear', 'anvil_crest', 'plain_bolted'], 'runic_gear');
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, sealStyle, hasBraziers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        khazad_granite: {
            stone: '#6B737E',
            trim: '#4A515C',
            doorSlab: '#555C66',
            iron: '#333942',
            brass: '#D4A24C',
            rune: '#00E5FF',
            ember: '#FF9E2C'
        },
        obsidian_forge: {
            stone: '#3D424B',
            trim: '#282C33',
            doorSlab: '#2F343D',
            iron: '#242930',
            brass: '#C9893B',
            rune: '#FF7B29',
            ember: '#FF5E1A'
        },
        gilded_marble: {
            stone: '#B8B0A0',
            trim: '#8A8172',
            doorSlab: '#6E675C',
            iron: '#3E434C',
            brass: '#E2B454',
            rune: '#38D9FF',
            ember: '#FFB340'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.khazad_granite;
    const runeHex = resolveHex(accentColor, pal.rune);
    const emberHex = pal.ember;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.28,
        doorW: 1.16,
        doorH: 2.02,
        leafGap: 0.014,
        sideGap: 0.016,
        leafD: 0.078,
        smooth: roleProfile.smoothness || 2.55
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const headerH = L.wallH - L.corniceH - L.doorH;
    const leafW = (L.doorW - L.sideGap * 2 - L.leafGap) * 0.5;
    const leafH = L.doorH - 0.036;
    const openRad = openAmount * 1.48;

    const matStone = makeMat('mat_dwarf_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_dwarf_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matDoorSlab = makeMat('mat_dwarf_door_slab', 'stone_mineral', {
        color: pal.doorSlab,
        roughness: 0.78,
        metalness: 0.06
    });
    const matIron = makeMat('mat_dwarf_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_dwarf_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matRune = makeMat('mat_dwarf_rune', 'emissive_core', {
        color: runeHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.3,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });
    const matEmber = makeMat('mat_dwarf_ember', 'emissive_core', {
        color: emberHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.75
    });

    const matLintelDecal = makeCanvasDecal('mat_dwarf_lintel_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 2.5;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        ctx.strokeStyle = runeHex;
        ctx.lineWidth = 5;
        ctx.lineCap = 'square';
        const glyphCount = 7;
        const spanW = w - 110;
        const stepX = spanW / (glyphCount - 1);
        for (let i = 0; i < glyphCount; i++) {
            const gx = 55 + i * stepX;
            const gy = h * 0.5;
            ctx.beginPath();
            ctx.moveTo(gx, gy - 26);
            ctx.lineTo(gx, gy + 26);
            if (i % 3 === 0) {
                ctx.moveTo(gx - 14, gy - 14);
                ctx.lineTo(gx, gy - 26);
                ctx.lineTo(gx + 14, gy - 14);
                ctx.moveTo(gx - 12, gy + 6);
                ctx.lineTo(gx + 12, gy + 18);
            } else if (i % 3 === 1) {
                ctx.moveTo(gx - 14, gy);
                ctx.lineTo(gx, gy - 22);
                ctx.lineTo(gx + 14, gy);
                ctx.lineTo(gx, gy + 22);
                ctx.closePath();
            } else {
                ctx.moveTo(gx - 14, gy - 20);
                ctx.lineTo(gx + 14, gy);
                ctx.lineTo(gx - 14, gy + 20);
            }
            ctx.stroke();
        }
    }, {
        width: 512,
        height: 128,
        roughness: 0.42,
        metalness: 0.25,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.khazad_granite;
        const rColor = rHex(applied.accentColor, p.rune);
        if (matByName.mat_dwarf_stone) matByName.mat_dwarf_stone.color.set(p.stone);
        if (matByName.mat_dwarf_trim) matByName.mat_dwarf_trim.color.set(p.trim);
        if (matByName.mat_dwarf_door_slab) matByName.mat_dwarf_door_slab.color.set(p.doorSlab);
        if (matByName.mat_dwarf_iron) matByName.mat_dwarf_iron.color.set(p.iron);
        if (matByName.mat_dwarf_brass) matByName.mat_dwarf_brass.color.set(p.brass);
        if (matByName.mat_dwarf_rune) {
            matByName.mat_dwarf_rune.color.set(rColor);
            setDayEmissive(matByName.mat_dwarf_rune, rColor, 0.3);
            setNightEmissive(matByName.mat_dwarf_rune, rColor, 1.6);
        }
        if (matByName.mat_dwarf_ember) {
            matByName.mat_dwarf_ember.color.set(p.ember);
            setDayEmissive(matByName.mat_dwarf_ember, p.ember, 0.45);
            setNightEmissive(matByName.mat_dwarf_ember, p.ember, 1.75);
        }
        if (matByName.mat_dwarf_lintel_decal) {
            setDayEmissive(matByName.mat_dwarf_lintel_decal, rColor, 0.12);
            setNightEmissive(matByName.mat_dwarf_lintel_decal, rColor, 0.65);
        }
    });

    const pierGeo = makeRoundedBox(sidePierW, L.wallH - L.corniceH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(sidePierW - 0.016, L.dadoH, L.wallD + 0.048, 0.014, 1, 2.6));
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, L.doorH + 0.16, L.wallD + 0.074, 0.014, 1, 2.6));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.095, 0.07], [0.095, 0.07], [0.075, -0.07], [-0.075, -0.07]],
        L.wallD + 0.096, 0.010, { axis: 'z', cornerRadius: 0.008 }
    ));
    const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.052, 0.04], [0, 0.085], [0.052, 0.04], [0.052, -0.01], [0, 0.035], [-0.052, -0.01]],
        0.022, 0.005, { axis: 'z', cornerRadius: 0.004 }
    ));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilasterX = sgn * (L.doorW * 0.5 + 0.085);
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, (L.doorH + 0.16) * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, pilasterCapGeo, matBrass);
        cap.position.set(pilasterX, L.doorH + 0.16, 0);
        animGroup.add(cap);

        for (const [ci, cy] of [[1, 0.72], [2, 1.36]]) {
            const chev = makeMesh(`pilaster_chevron_${tag}_${ci}`, chevronGeo, matBrass);
            chev.position.set(pilasterX, cy, L.wallD * 0.5 + 0.042);
            animGroup.add(chev);
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();
    chevronGeo.dispose();

    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelH = Math.min(0.24, headerH * 0.62);
    const lintelBeam = markNamedPart(makeMesh('wall_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.32, lintelH, L.wallD + 0.088, 0.012, 1, 2.6)), matTrim));
    lintelBeam.position.set(0, L.doorH + lintelH * 0.5 + 0.04, 0);
    animGroup.add(lintelBeam);

    mountSurfaceDecal('lintel_rune_plaque', lintelBeam, matLintelDecal, [0.96, lintelH * 0.76], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.15], [0.14, 0.15], [0.18, 0.02], [0.09, -0.14], [-0.09, -0.14], [-0.18, 0.02]],
        L.wallD + 0.116, 0.012, { axis: 'z', cornerRadius: 0.008 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + lintelH + 0.08, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const keystoneGem = makeMesh('keystone_rune_gem', makeFaceted(new THREE.OctahedronGeometry(0.056, 0)), matRune, false);
    keystoneGem.scale.set(1.0, 1.35, 0.55);
    keystoneGem.position.set(0, L.doorH + lintelH + 0.08, L.wallD * 0.5 + 0.068);
    animGroup.add(keystoneGem);

    const fasciaH = L.corniceH * 0.54;
    const crownH = L.corniceH - fasciaH;
    const corniceFascia = markNamedPart(makeMesh('wall_cornice_fascia', makeRoundedBox(L.wallW, fasciaH, L.wallD + 0.064, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matTrim));
    corniceFascia.position.set(0, L.wallH - L.corniceH + fasciaH * 0.5, 0);
    animGroup.add(corniceFascia);

    const corniceCrown = markNamedPart(makeMesh('wall_cornice_crown', makeRoundedBox(L.wallW, crownH, L.wallD + 0.116, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matTrim));
    corniceCrown.position.set(0, L.wallH - crownH * 0.5, 0);
    animGroup.add(corniceCrown);

    const dentilGeo = makeRoundedBox(0.11, fasciaH * 0.72, 0.036, 0.006, 1, 2.6);
    for (let i = -3; i <= 3; i++) {
        const dx = i * 0.26;
        const dentF = makeMesh(`cornice_dentil_f_${i + 4}`, dentilGeo, matBrass);
        dentF.position.set(dx, L.wallH - L.corniceH + fasciaH * 0.5, L.wallD * 0.5 + 0.044);
        const dentB = makeMesh(`cornice_dentil_b_${i + 4}`, dentilGeo, matTrim);
        dentB.position.set(dx, L.wallH - L.corniceH + fasciaH * 0.5, -(L.wallD * 0.5 + 0.044));
        animGroup.add(dentF, dentB);
    }
    dentilGeo.dispose();

    const ashlarSpecs = [
        [-0.84, 0.94, L.wallD * 0.5 + 0.012],
        [0.84, 1.42, L.wallD * 0.5 + 0.012],
        [-0.83, 2.18, L.wallD * 0.5 + 0.012],
        [0.83, 0.86, -(L.wallD * 0.5 + 0.012)],
        [-0.84, 1.56, -(L.wallD * 0.5 + 0.012)],
        [0.82, 2.12, -(L.wallD * 0.5 + 0.012)]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.14, 0.026, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const vestibule = markNamedPart(makeMesh('gate_vestibule', makeRecessedPanel(L.doorW - 0.016, L.doorH - 0.016, 0.24, 0.055, 0.20, 0.008), matTrim));
    vestibule.position.set(0, L.doorH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const doorPivotL = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + L.sideGap, 0, L.wallD * 0.5 - 0.045], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorPivotR = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.doorW * 0.5 - L.sideGap, 0, L.wallD * 0.5 - 0.045], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));

    const doorOffL = makeOffsetGroup(doorPivotL, 'door_l_open_offset', { rot: [0, -openRad, 0] });
    const doorOffR = makeOffsetGroup(doorPivotR, 'door_r_open_offset', { rot: [0, openRad, 0] });

    const leafCoreGeo = makeRoundedBox(leafW, leafH, L.leafD, 0.012, 2, 2.5);
    const strapHGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.94, 0.072, L.leafD + 0.022, 0.008, 1, 2.7));
    const frameStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, leafH - 0.04, L.leafD + 0.018, 0.008, 1, 2.7));
    const brassInsetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.24], [0, 0.34], [0.14, 0.24], [0.14, -0.24], [0, -0.34], [-0.14, -0.24]],
        0.022, 0.006, { axis: 'z', cornerRadius: 0.006 }
    ));
    const runeStripGeo = makeRoundedBox(0.026, 0.44, 0.016, 0.004, 1, 2.4);
    const rRivet = 0.018;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const hingeKnuckleGeo = makeLatheProfile([[0, -0.07], [0.028, -0.07], [0.032, -0.05], [0.032, 0.05], [0.028, 0.07], [0, 0.07]], 10);
    const ringEscGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.048, 0.056], [0.048, 0.056], [0.062, 0], [0.048, -0.056], [-0.048, -0.056], [-0.062, 0]],
        0.024, 0.005, { axis: 'z', cornerRadius: 0.005 }
    ));
    const rRing = 0.056;
    const knockerRingGeo = new THREE.TorusGeometry(rRing, 0.012, 7, 14);
    const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.78, 0.064, 0.036, 0.008, 1, 2.6));

    const doorConfigs = [
        { tag: 'l', dir: 1, host: doorOffL },
        { tag: 'r', dir: -1, host: doorOffR }
    ];

    for (const cfg of doorConfigs) {
        const cx = cfg.dir * (leafW * 0.5);
        const leafMesh = markNamedPart(makeMesh(`vault_leaf_${cfg.tag}`, leafCoreGeo, matDoorSlab));
        leafMesh.position.set(cx, leafH * 0.5 + 0.016, 0);
        cfg.host.add(leafMesh);

        const outerStile = makeMesh(`leaf_stile_outer_${cfg.tag}`, frameStileGeo, matIron);
        outerStile.position.set(cfg.dir * 0.032, leafH * 0.5 + 0.016, 0);
        const innerStile = makeMesh(`leaf_stile_inner_${cfg.tag}`, frameStileGeo, matIron);
        innerStile.position.set(cfg.dir * (leafW - 0.032), leafH * 0.5 + 0.016, 0);
        cfg.host.add(outerStile, innerStile);

        for (const [bi, by] of [[1, 0.28], [2, 1.01], [3, 1.74]]) {
            const strap = makeMesh(`leaf_strap_${cfg.tag}_${bi}`, strapHGeo, matIron);
            strap.position.set(cx, by, 0);
            cfg.host.add(strap);

            for (const [ri, rxFrac] of [[1, 0.16], [2, 0.5], [3, 0.84]]) {
                const rivF = makeMesh(`leaf_rivet_f_${cfg.tag}_${bi}_${ri}`, rivetGeo, matBrass);
                rivF.scale.set(1.0, 1.0, 0.65);
                rivF.position.set(cfg.dir * (leafW * rxFrac), by, L.leafD * 0.5 + 0.012);
                const rivB = makeMesh(`leaf_rivet_b_${cfg.tag}_${bi}_${ri}`, rivetGeo, matIron);
                rivB.scale.set(1.0, 1.0, 0.65);
                rivB.position.set(cfg.dir * (leafW * rxFrac), by, -(L.leafD * 0.5 + 0.012));
                cfg.host.add(rivF, rivB);
            }
        }

        for (const [pi, py] of [[1, 0.64], [2, 1.38]]) {
            const panel = makeMesh(`leaf_brass_panel_${cfg.tag}_${pi}`, brassInsetGeo, matBrass);
            panel.position.set(cx, py, L.leafD * 0.5 + 0.008);
            const runeStrip = makeMesh(`leaf_rune_strip_${cfg.tag}_${pi}`, runeStripGeo, matRune, false);
            runeStrip.position.set(cx, py, L.leafD * 0.5 + 0.018);
            cfg.host.add(panel, runeStrip);
        }

        for (const [hi, hy] of [[1, 0.42], [2, 1.58]]) {
            const knuckle = makeMesh(`leaf_hinge_${cfg.tag}_${hi}`, hingeKnuckleGeo, matBrass);
            knuckle.position.set(0, hy, L.leafD * 0.5 + 0.008);
            cfg.host.add(knuckle);
        }

        const handleX = cfg.dir * (leafW * 0.72);
        const esc = makeMesh(`leaf_knocker_esc_${cfg.tag}`, ringEscGeo, matBrass);
        esc.position.set(handleX, 1.01, L.leafD * 0.5 + 0.016);
        const ring = makeMesh(`leaf_knocker_ring_${cfg.tag}`, knockerRingGeo, matBrass);
        ring.position.set(handleX, 0.96, L.leafD * 0.5 + 0.036);
        cfg.host.add(esc, ring);

        const rearBar = makeMesh(`leaf_rear_lockbar_${cfg.tag}`, rearBarGeo, matIron);
        rearBar.position.set(cx, 1.01, -(L.leafD * 0.5 + 0.022));
        cfg.host.add(rearBar);
    }

    leafCoreGeo.dispose();
    strapHGeo.dispose();
    frameStileGeo.dispose();
    brassInsetGeo.dispose();
    runeStripGeo.dispose();
    rivetGeo.dispose();
    hingeKnuckleGeo.dispose();
    ringEscGeo.dispose();
    knockerRingGeo.dispose();
    rearBarGeo.dispose();

    if (sealStyle === 'runic_gear') {
        const rCogOuter = 0.21;
        const rCogInner = 0.165;
        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, rCogOuter, rCogInner, 0.46), 0.038, 0.007, { axis: 'z', cornerRadius: 0.004 }));
        const cogMesh = markNamedPart(makeMesh('vault_lock_cog', cogGeo, matBrass));
        cogMesh.position.set(-leafW - L.leafGap * 0.5, 1.01, L.leafD * 0.5 + 0.034);
        doorOffR.add(cogMesh);
        cogGeo.dispose();

        const hubGeo = makeLatheProfile([[0, -0.024], [0.095, -0.024], [0.105, 0], [0.085, 0.026], [0, 0.026]], 12);
        const hubMesh = makeMesh('vault_lock_hub', hubGeo, matIron);
        hubMesh.rotation.x = Math.PI * 0.5;
        hubMesh.position.set(-leafW - L.leafGap * 0.5, 1.01, L.leafD * 0.5 + 0.056);
        doorOffR.add(hubMesh);
        hubGeo.dispose();

        const coreGem = makeMesh('vault_lock_rune_core', makeFaceted(new THREE.OctahedronGeometry(0.058, 0)), matRune, false);
        coreGem.scale.set(1.0, 1.0, 0.55);
        coreGem.position.set(-leafW - L.leafGap * 0.5, 1.01, L.leafD * 0.5 + 0.084);
        doorOffR.add(coreGem);
    } else if (sealStyle === 'anvil_crest') {
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.16, 0.18], [0.16, 0.18], [0.18, -0.04], [0, -0.22], [-0.18, -0.04]],
            0.036, 0.008, { axis: 'z', cornerRadius: 0.008 }
        ));
        const shieldMesh = markNamedPart(makeMesh('vault_anvil_shield', shieldGeo, matIron));
        shieldMesh.position.set(-leafW - L.leafGap * 0.5, 1.01, L.leafD * 0.5 + 0.034);
        doorOffR.add(shieldMesh);
        shieldGeo.dispose();

        const anvilGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.11, 0.075], [0.12, 0.075], [0.06, 0.015], [0.045, -0.05], [0.09, -0.085], [-0.09, -0.085], [-0.045, -0.05], [-0.06, 0.015]],
            0.024, 0.005, { axis: 'z', cornerRadius: 0.004 }
        ));
        const anvilMesh = makeMesh('vault_anvil_emblem', anvilGeo, matBrass);
        anvilMesh.position.set(-leafW - L.leafGap * 0.5, 1.01, L.leafD * 0.5 + 0.062);
        doorOffR.add(anvilMesh);
        anvilGeo.dispose();

        const crestGem = makeMesh('vault_crest_gem', makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matRune, false);
        crestGem.position.set(-leafW - L.leafGap * 0.5, 1.13, L.leafD * 0.5 + 0.064);
        doorOffR.add(crestGem);
    } else {
        const lockBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.92, 0.042, 0.008, 1, 2.7));
        const lockBar = markNamedPart(makeMesh('vault_bolted_seam_bar', lockBarGeo, matIron));
        lockBar.position.set(-leafW - L.leafGap * 0.5, 1.01, L.leafD * 0.5 + 0.028);
        doorOffR.add(lockBar);
        lockBarGeo.dispose();

        const boltGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.028, 6);
        for (const [bi, by] of [[1, 0.68], [2, 1.01], [3, 1.34]]) {
            const bolt = makeMesh(`vault_seam_bolt_${bi}`, boltGeo, matBrass);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(-leafW - L.leafGap * 0.5, by, L.leafD * 0.5 + 0.052);
            doorOffR.add(bolt);
        }
        boltGeo.dispose();
    }

    if (hasBraziers) {
        const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.16, 0.15, 0.008, 1, 2.6));
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.036, 0.01], [0.064, 0.06], [0.084, 0.12], [0.092, 0.14], [0.072, 0.14], [0.056, 0.075], [0, 0.065]
        ], 8);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.064, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.81;
            const by = 1.72;
            const bz = L.wallD * 0.5 + 0.082;

            const arm = markNamedPart(makeMesh(`brazier_arm_${tag}`, armGeo, matIron));
            arm.position.set(bx, by, L.wallD * 0.5 + 0.048);
            const bowl = makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBrass);
            bowl.position.set(bx, by + 0.04, bz);
            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false);
            ember.scale.set(0.95, 1.25, 0.95);
            ember.position.set(bx, by + 0.185, bz);
            animGroup.add(arm, bowl, ember);
        }
        armGeo.dispose();
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + lintelH + 0.12, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_dwarven_door_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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