// Asset: dwarven_gate | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m modular dwarven fortress double-leaf rune gate with articulated hinges, recessed vestibule, and flank braziers.

export const meta = {
    id: 'dwarven_gate',
    name: 'Dwarven Gate',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'double_door', 'tiling_wall'],
    sceneTags: ['dwarven', 'gate', 'dungeon', 'modular', 'fortress', 'rune', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'khazad_basalt', options: ['khazad_basalt', 'ironforge_granite', 'gilded_mithril'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'stepped_crown', options: ['stepped_crown', 'battlement_merlons', 'flat_cornice'] },
        hasRuneBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Khazad Fortress Gate',
            values: { colorway: 'khazad_basalt', accentColor: '', wallHeight: 3.0, topTrimStyle: 'stepped_crown', hasRuneBraziers: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Vault Passage',
            values: { colorway: 'ironforge_granite', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_cornice', hasRuneBraziers: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Gilded Citadel Open',
            values: { colorway: 'gilded_mithril', accentColor: '', wallHeight: 3.4, topTrimStyle: 'battlement_merlons', hasRuneBraziers: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Forge Watch',
            values: { colorway: 'khazad_basalt', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'battlement_merlons', hasRuneBraziers: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arcane Deep Gate',
            values: { colorway: 'ironforge_granite', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'stepped_crown', hasRuneBraziers: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['dwarven_rune_wall', 'dwarven_forge_brazier', 'dwarven_vault_chest', 'dwarven_runic_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['khazad_basalt', 'ironforge_granite', 'gilded_mithril'], 'khazad_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['stepped_crown', 'battlement_merlons', 'flat_cornice'], 'stepped_crown');
    const hasRuneBraziers = options.hasRuneBraziers !== undefined ? Boolean(options.hasRuneBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasRuneBraziers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        khazad_basalt: { stone: '#58606C', trim: '#3D444E', doorWood: '#523622', bronze: '#C89646', iron: '#30363F', rune: '#FF9E2C' },
        ironforge_granite: { stone: '#757D88', trim: '#4F5763', doorWood: '#5E3D26', bronze: '#B88944', iron: '#383F49', rune: '#00E5FF' },
        gilded_mithril: { stone: '#8B929C', trim: '#5B6470', doorWood: '#48342A', bronze: '#DFB256', iron: '#8FA0B2', rune: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.khazad_basalt;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.22,
        doorW: 1.12,
        doorH: 1.98,
        sidePierW: 0.44,
        leafThick: 0.072,
        sillH: 0.048,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.5)
    });

    const matStone = makeMat('mat_dw_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_dw_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_dw_wood', 'wood_natural', {
        color: pal.doorWood, roughness: 0.74, metalness: 0.03
    });
    const matBronze = makeMat('mat_dw_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_dw_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matRune = makeMat('mat_dw_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.32,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_dw_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#2B3038';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DFB256';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.62);
        ctx.lineTo(cx + rOuter * 0.52, cy);
        ctx.lineTo(cx, cy + rOuter * 0.62);
        ctx.lineTo(cx - rOuter * 0.52, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#DFB256';
        ctx.beginPath();
        ctx.moveTo(cx - rOuter * 0.34, cy - rOuter * 0.08);
        ctx.lineTo(cx + rOuter * 0.34, cy - rOuter * 0.08);
        ctx.lineTo(cx + rOuter * 0.22, cy + rOuter * 0.10);
        ctx.lineTo(cx + rOuter * 0.28, cy + rOuter * 0.30);
        ctx.lineTo(cx - rOuter * 0.28, cy + rOuter * 0.30);
        ctx.lineTo(cx - rOuter * 0.22, cy + rOuter * 0.10);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.44);
        ctx.lineTo(cx + rOuter * 0.11, cy - rOuter * 0.22);
        ctx.lineTo(cx, cy - rOuter * 0.12);
        ctx.lineTo(cx - rOuter * 0.11, cy - rOuter * 0.22);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.08,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.khazad_basalt;
        const rCol = rHex(applied.accentColor, p.rune);
        if (matByName.mat_dw_stone) matByName.mat_dw_stone.color.set(p.stone);
        if (matByName.mat_dw_trim) matByName.mat_dw_trim.color.set(p.trim);
        if (matByName.mat_dw_wood) matByName.mat_dw_wood.color.set(p.doorWood);
        if (matByName.mat_dw_bronze) matByName.mat_dw_bronze.color.set(p.bronze);
        if (matByName.mat_dw_iron) matByName.mat_dw_iron.color.set(p.iron);
        if (matByName.mat_dw_rune) {
            matByName.mat_dw_rune.color.set(rCol);
            setDayEmissive(matByName.mat_dw_rune, rCol, 0.32);
            setNightEmissive(matByName.mat_dw_rune, rCol, 1.55);
        }
        if (matByName.mat_dw_crest_decal) {
            setDayEmissive(matByName.mat_dw_crest_decal, rCol, 0.08);
            setNightEmissive(matByName.mat_dw_crest_decal, rCol, 0.55);
        }
    });

    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.044, 0.014, 1, L.smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, L.doorH + 0.14, L.wallD + 0.064, 0.016, 1, L.smooth));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.10, L.wallD + 0.088, 0.014, 1, L.smooth));
    const pilasterBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.168, 0.055, L.wallD + 0.082, 0.010, 1, 2.7));
    const pierMeshes = { l: null, r: null };

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilX = sgn * (L.doorW * 0.5 + 0.085);
        const pilaster = markNamedPart(makeMesh(`gate_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilX, (L.doorH + 0.14) * 0.5, 0);
        animGroup.add(pilaster);

        const pilCap = makeMesh(`gate_pilaster_cap_${tag}`, pilasterCapGeo, matTrim);
        pilCap.position.set(pilX, L.doorH + 0.17, 0);
        animGroup.add(pilCap);

        for (const [bi, by] of [[1, 0.54], [2, 1.48]]) {
            const band = makeMesh(`gate_pilaster_band_${tag}_${bi}`, pilasterBandGeo, matBronze);
            band.position.set(pilX, by, 0);
            animGroup.add(band);
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();
    pilasterBandGeo.dispose();

    const headerH = pierH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const friezeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.024, 0.048, L.wallD + 0.098, 0.008, 1, 2.6));
    const corniceFrieze = makeMesh('wall_cornice_frieze', friezeGeo, matBronze);
    corniceFrieze.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceFrieze);
    friezeGeo.dispose();

    const lintelPts = [[-0.76, -0.10], [-0.66, 0.14], [0.66, 0.14], [0.76, -0.10], [0.54, -0.10], [0.46, -0.02], [-0.46, -0.02], [-0.54, -0.10]];
    const lintelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lintelPts, L.wallD + 0.072, 0.014, { axis: 'z', cornerRadius: 0.010 }));
    const lintel = markNamedPart(makeMesh('gate_lintel_arch', lintelGeo, matTrim));
    lintel.position.set(0, L.doorH + 0.12, 0);
    animGroup.add(lintel);
    lintelGeo.dispose();

    const keystonePts = [[-0.17, 0.18], [0.17, 0.18], [0.11, -0.16], [-0.11, -0.16]];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, L.wallD + 0.105, 0.014, { axis: 'z', cornerRadius: 0.012 }));
    const keystone = markNamedPart(makeMesh('gate_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.16, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const rMedallion = 0.115;
    const medallionGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(rMedallion, rMedallion * 1.08, 0.036, 12));
    medallionGeo.rotateX(Math.PI * 0.5);
    const frontMedallion = markNamedPart(makeMesh('gate_crest_medallion', medallionGeo, matBronze));
    frontMedallion.position.set(0, L.doorH + 0.18, (L.wallD + 0.105) * 0.5 + 0.010);
    animGroup.add(frontMedallion);

    mountSurfaceDecal('gate_crest_emblem_decal', frontMedallion, matCrestDecal, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rearMedallion = makeMesh('gate_rear_medallion', medallionGeo, matIron);
    rearMedallion.position.set(0, L.doorH + 0.18, -((L.wallD + 0.105) * 0.5 + 0.010));
    animGroup.add(rearMedallion);
    medallionGeo.dispose();

    if (topTrimStyle === 'stepped_crown') {
        const crownBase = markNamedPart(makeMesh('gate_crown_tier_1', bakeConvexEdgeHighlight(makeRoundedBox(1.52, 0.11, L.wallD + 0.04, 0.012, 1, L.smooth)), matTrim));
        crownBase.position.set(0, L.wallH + 0.055, 0);
        const crownMid = markNamedPart(makeMesh('gate_crown_tier_2', bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.10, L.wallD + 0.01, 0.012, 1, L.smooth)), matStone));
        crownMid.position.set(0, L.wallH + 0.16, 0);
        const crownCap = makeMesh('gate_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.07, L.wallD + 0.03, 0.010, 1, 2.6)), matBronze);
        crownCap.position.set(0, L.wallH + 0.245, 0);
        animGroup.add(crownBase, crownMid, crownCap);
    } else if (topTrimStyle === 'battlement_merlons') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.24, L.wallD + 0.03, 0.014, 1, L.smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.045, L.wallD + 0.05, 0.010, 1, 2.6));
        for (const [mi, mx] of [[1, -0.72], [2, 0.0], [3, 0.72]]) {
            const m = markNamedPart(makeMesh(`gate_merlon_${mi}`, merlonGeo, matStone));
            m.position.set(mx, L.wallH + 0.12, 0);
            const mc = makeMesh(`gate_merlon_cap_${mi}`, merlonCapGeo, matBronze);
            mc.position.set(mx, L.wallH + 0.255, 0);
            animGroup.add(m, mc);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else {
        const flatTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.76, 0.042, L.wallD + 0.02, 0.010, 1, 2.5));
        const flatTrim = markNamedPart(makeMesh('gate_flat_crown_trim', flatTrimGeo, matTrim));
        flatTrim.position.set(0, L.wallH + 0.021, 0);
        animGroup.add(flatTrim);
        flatTrimGeo.dispose();
    }

    const ashlarSpecs = [
        [-0.81, 0.92, L.wallD * 0.5 + 0.008],
        [0.81, 1.32, L.wallD * 0.5 + 0.008],
        [-0.80, 2.18, L.wallD * 0.5 + 0.008],
        [0.80, 2.04, -(L.wallD * 0.5 + 0.008)],
        [-0.81, 1.18, -(L.wallD * 0.5 + 0.008)],
        [0.81, 0.78, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.14, 0.024, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const st = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        st.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(st);
    }
    ashlarGeo.dispose();

    const rearTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.09, 0.026, 0.006, 1, 2.6));
    for (const [ti, tx] of [[1, -0.42], [2, 0.42]]) {
        const tie = makeMesh(`wall_rear_tieplate_${ti}`, rearTieGeo, matIron);
        tie.position.set(tx, L.doorH + headerH * 0.56, -(L.wallD * 0.5 + 0.010));
        animGroup.add(tie);
    }
    rearTieGeo.dispose();

    const vestibule = markNamedPart(makeMesh('gate_vestibule', makeRecessedPanel(L.doorW - 0.016, L.doorH, 0.24, 0.06, 0.19, 0.010), matTrim));
    vestibule.position.set(0, L.doorH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const thresholdSill = markNamedPart(makeMesh('gate_threshold_sill', makeRoundedBox(L.doorW + 0.06, L.sillH, L.wallD + 0.06, 0.010, 1, L.smooth), matTrim));
    thresholdSill.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(thresholdSill);

    const leafW = (L.doorW - 0.07) * 0.5 - 0.008;
    const leafH = L.doorH - L.sillH - 0.036;
    const leafGeo = makeRoundedBox(leafW, leafH, L.leafThick, 0.012, 2, 2.5);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.88, 0.076, L.leafThick + 0.020, 0.008, 1, 2.8));
    const borderGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.92, 0.065, L.leafThick + 0.014, 0.008, 1, 2.6));
    const bossPts = [[-0.085, 0], [0, 0.135], [0.085, 0], [0, -0.135]];
    const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bossPts, 0.026, 0.008, { axis: 'z', cornerRadius: 0.008 }));
    const runeInlayGeo = makeBeveledExtrude([[-0.036, 0], [0, 0.078], [0.036, 0], [0, -0.078]], 0.014, 0.003, { axis: 'z', cornerRadius: 0.004 });
    const rRing = 0.054;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.012, 6, 12);
    const rivetGeo = new THREE.SphereGeometry(0.014, 6, 5);
    const rearBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.82, 0.068, 0.026, 0.006, 1, 2.6));

    const doorHosts = { l: null, r: null };

    for (const sgn of [-1, 1]) {
        const isLeft = sgn < 0;
        const tag = isLeft ? 'l' : 'r';
        const dirX = isLeft ? 1 : -1;
        const hingeX = sgn * (L.doorW * 0.5 - 0.035);
        const openRad = isLeft ? -openAmount * 1.48 : openAmount * 1.48;

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.sillH, L.wallD * 0.5 - 0.045], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: isLeft ? { y: [-105, 0] } : { y: [0, 105] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openRad, 0] });
        doorHosts[tag] = doorOff;

        const leafCenterX = dirX * (leafW * 0.5);
        const leafCenterY = leafH * 0.5 + 0.012;

        const leaf = markNamedPart(makeMesh(`gate_leaf_${tag}`, leafGeo, matWood));
        leaf.position.set(leafCenterX, leafCenterY, 0);
        doorOff.add(leaf);

        for (const [si, sy] of [[1, 0.36], [2, leafH - 0.34]]) {
            const strap = makeMesh(`gate_strap_${tag}_${si}`, strapGeo, matIron);
            strap.position.set(leafCenterX, sy, 0);
            doorOff.add(strap);

            for (const [ri, rxFrac] of [[1, 0.22], [2, 0.78]]) {
                const rivet = makeMesh(`gate_rivet_${tag}_${si}_${ri}`, rivetGeo, matBronze);
                rivet.position.set(dirX * (leafW * rxFrac), sy, L.leafThick * 0.5 + 0.012);
                doorOff.add(rivet);
            }
        }

        for (const [bi, by] of [[1, 0.06], [2, leafH - 0.03]]) {
            const border = makeMesh(`gate_leaf_trim_${tag}_${bi}`, borderGeo, matBronze);
            border.position.set(leafCenterX, by, 0);
            doorOff.add(border);
        }

        const boss = makeMesh(`gate_rune_boss_${tag}`, bossGeo, matBronze);
        boss.position.set(leafCenterX, leafCenterY + 0.14, L.leafThick * 0.5 + 0.008);
        doorOff.add(boss);

        const runeInlay = makeMesh(`gate_rune_inlay_${tag}`, runeInlayGeo, matRune, false);
        runeInlay.position.set(leafCenterX, leafCenterY + 0.14, L.leafThick * 0.5 + 0.022);
        doorOff.add(runeInlay);

        const knocker = makeMesh(`gate_knocker_ring_${tag}`, ringGeo, matBronze);
        knocker.position.set(dirX * (leafW * 0.78), 0.88, L.leafThick * 0.5 + 0.020);
        doorOff.add(knocker);

        const rearBar = makeMesh(`gate_rear_bar_${tag}`, rearBraceGeo, matIron);
        rearBar.position.set(leafCenterX, 0.92, -(L.leafThick * 0.5 + 0.010));
        doorOff.add(rearBar);
    }

    leafGeo.dispose();
    strapGeo.dispose();
    borderGeo.dispose();
    bossGeo.dispose();
    runeInlayGeo.dispose();
    ringGeo.dispose();
    rivetGeo.dispose();
    rearBraceGeo.dispose();

    if (hasRuneBraziers) {
        const bowlProfile = [
            [0.0, 0.0], [0.042, 0.0], [0.056, 0.045], [0.098, 0.115],
            [0.106, 0.155], [0.088, 0.155], [0.072, 0.105], [0.0, 0.095]
        ];
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 8));
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.19, 0.13, 0.010, 1, 2.6));
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.064, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.79;
            const by = 1.56;
            const bz = L.wallD * 0.5 + 0.058;

            const bracket = markNamedPart(makeMesh(`brazier_bracket_${tag}`, bracketGeo, matIron));
            bracket.position.set(bx, by, bz);
            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBronze));
            bowl.position.set(bx, by + 0.06, bz + 0.052);
            const ember = makeMesh(`brazier_flame_${tag}`, emberGeo, matRune, false);
            ember.position.set(bx, by + 0.24, bz + 0.052);
            animGroup.add(bracket, bowl, ember);
        }
        bowlGeo.dispose();
        bracketGeo.dispose();
        emberGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.sillH, -0.02], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorHosts.l, { name: 'col_door_l', type: 'box', parentNode: doorHosts.l, layer: 'architecture' });
    addAutoCollider(doorHosts.r, { name: 'col_door_r', type: 'box', parentNode: doorHosts.r, layer: 'architecture' });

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