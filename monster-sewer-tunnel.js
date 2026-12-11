// Asset: monster_sewer_tunnel | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.000m vaulted monster sewer tunnel with hinged iron sluice grate, fangs, eyes, scrolling slime & side valve pipe.
export const meta = {
    id: 'monster_sewer_tunnel',
    name: 'Monster Sewer Tunnel',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'sewer_drain', 'monster_lair'],
    sceneTags: ['sewer', 'tunnel', 'monster', 'dungeon', 'modular', 'grate', 'slime'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'toxic_sewer', options: ['toxic_sewer', 'mossy_brick', 'blood_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasMonsterFangs: { type: 'boolean', group: 'structure', default: true },
        hasSidePipe: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Toxic Monster Sewer', values: { colorway: 'toxic_sewer', accentColor: '', wallHeight: 3.0, hasMonsterFangs: true, hasSidePipe: true, openAmount: 0.2, nightMode: false } },
        compact_min: { label: 'Low Sealed Drain', values: { colorway: 'mossy_brick', accentColor: '', wallHeight: 2.6, hasMonsterFangs: false, hasSidePipe: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Lair', values: { colorway: 'toxic_sewer', accentColor: '', wallHeight: 3.4, hasMonsterFangs: true, hasSidePipe: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Glowing Night Sewer', values: { colorway: 'toxic_sewer', accentColor: '#39FF14', wallHeight: 3.0, hasMonsterFangs: true, hasSidePipe: false, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Catacomb Sluice Pipe', values: { colorway: 'blood_catacomb', accentColor: '#FF3B6B', wallHeight: 3.2, hasMonsterFangs: false, hasSidePipe: true, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['sewer_slime_ooze_trap', 'rusted_sewer_valve_wheel', 'crypt_drainage_floor_tile', 'dungeon_portcullis_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeVfxAlphaGradient, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['toxic_sewer', 'mossy_brick', 'blood_catacomb'], 'toxic_sewer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasMonsterFangs = options.hasMonsterFangs !== undefined ? Boolean(options.hasMonsterFangs) : true;
    const hasSidePipe = options.hasSidePipe !== undefined ? Boolean(options.hasSidePipe) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasMonsterFangs, hasSidePipe, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        toxic_sewer: { stone: '#586468', trim: '#3D484B', dark: '#232B2E', iron: '#343B42', brass: '#C49442', bone: '#DDD2B8', slime: '#4CD948', glow: '#6BFF3B', tentacle: '#4A3658' },
        mossy_brick: { stone: '#616E61', trim: '#434F43', dark: '#242C25', iron: '#3A3E40', brass: '#B88940', bone: '#E2DAC6', slime: '#3FB968', glow: '#52FF9A', tentacle: '#3B5446' },
        blood_catacomb: { stone: '#68595E', trim: '#4A3C41', dark: '#292024', iron: '#2F333B', brass: '#CC8A3A', bone: '#E6D8C8', slime: '#B8344D', glow: '#FF3B6B', tentacle: '#5C2C38' }
    };
    const pal = PALETTES[colorway] || PALETTES.toxic_sewer;
    const glowHex = resolveHex(accentColor, pal.glow);
    const slimeHex = resolveHex(accentColor, pal.slime);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.56,
        dadoH: 0.44,
        corniceH: 0.22,
        tunnelW: 1.12,
        tunnelH: 1.88,
        sillH: 0.14,
        pierW: 0.44,
        recessD: 0.36,
        rBar: 0.018,
        rPipe: 0.072,
        rWheel: 0.145,
        rEye: 0.056
    });

    const matStone = makeMat('mat_sewer_stone', 'stone_mineral', {
        color: pal.stone, roughness: roleProfile.roughnessLadder.primary || 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_sewer_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matDark = makeMat('mat_sewer_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_sewer_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_sewer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBone = makeMat('mat_monster_fang', 'organic_skin', {
        color: pal.bone, roughness: 0.46, metalness: 0.03, microKind: 'horn_bone'
    });
    const matTentacle = makeMat('mat_monster_tentacle', 'organic_skin', {
        color: pal.tentacle, roughness: 0.38, metalness: 0.04, microKind: 'hide_wrinkle'
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 128, wrap: 'repeat', seed: 42, colorRamp: ['#193A1E', slimeHex, '#D8FFB8']
    });
    const matSlime = makeMat('mat_sewer_slime', 'glass_clear', {
        color: slimeHex, map: causticsTex, roughness: 0.12, metalness: 0.06,
        emissive: slimeHex, emissiveIntensity: nightMode ? 0.42 : 0.16,
        dayEmissive: slimeHex, dayEmissiveIntensity: 0.16,
        nightEmissive: slimeHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    registerMaterialEffect(matSlime, { scrollUV: [0, -0.18], pulseHz: 0.5, pulseAmpRange: [0.18, 0.42] });

    const matGlow = makeMat('mat_monster_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_sewer_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B3136';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(22 + i * 82, 22);
            ctx.lineTo(60 + i * 82, 22);
            ctx.lineTo(36 + i * 82, 68);
            ctx.lineTo(-2 + i * 82, 68);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2EFE6';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-09', w * 0.5, h * 0.50, w - 64);
        ctx.fillStyle = '#E06040';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('DANGER DRAIN', w * 0.5, h * 0.78, w - 64);
    }, { width: 512, height: 320, roughness: 0.62, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.toxic_sewer;
        const gHex = rHex(applied.accentColor, p.glow);
        const sHex = rHex(applied.accentColor, p.slime);
        if (matByName.mat_sewer_stone) matByName.mat_sewer_stone.color.set(p.stone);
        if (matByName.mat_sewer_trim) matByName.mat_sewer_trim.color.set(p.trim);
        if (matByName.mat_sewer_dark) matByName.mat_sewer_dark.color.set(p.dark);
        if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
        if (matByName.mat_sewer_brass) matByName.mat_sewer_brass.color.set(p.brass);
        if (matByName.mat_monster_fang) matByName.mat_monster_fang.color.set(p.bone);
        if (matByName.mat_monster_tentacle) matByName.mat_monster_tentacle.color.set(p.tentacle);
        if (matByName.mat_sewer_slime) {
            matByName.mat_sewer_slime.color.set(sHex);
            setDayEmissive(matByName.mat_sewer_slime, sHex, 0.16);
            setNightEmissive(matByName.mat_sewer_slime, sHex, 0.42);
        }
        if (matByName.mat_monster_glow) {
            matByName.mat_monster_glow.color.set(gHex);
            setDayEmissive(matByName.mat_monster_glow, gHex, 0.38);
            setNightEmissive(matByName.mat_monster_glow, gHex, 1.55);
        }
    });

    // Primary 2.000m flat-X mating wall piers, sill channel, header & cornice
    const pierGeo = makeRoundedBox(L.pierW, L.wallH - L.corniceH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const pierRefs = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, (L.wallH - L.corniceH) * 0.5, 0);
        animGroup.add(pier);
        pierRefs[tag] = pier;

        const dado = makeMesh(`wall_dado_${tag}`, makeRoundedBox(L.pierW - 0.010, L.dadoH, L.wallD + 0.05, 0.014, 1, 2.5), matTrim);
        dado.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5 - 0.005), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`arch_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.tunnelH + 0.10, L.wallD + 0.07, 0.016, 1, 2.5)), matTrim);
        pilaster.position.set(sgn * (L.tunnelW * 0.5 + 0.06), (L.tunnelH + 0.10) * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.tunnelH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.tunnelW, headerH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.tunnelH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.09, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Cornice corbel brackets (inset cleanly inside |x| <= 0.94)
    const corbelGeo = makeBeveledExtrude([[-0.06, 0.08], [0.06, 0.08], [0.04, -0.09], [-0.04, -0.09]], 0.10, 0.010, { axis: 'z', cornerRadius: 0.008 });
    for (const cx of [-0.82, -0.36, 0.36, 0.82]) {
        const corbF = makeMesh(`cornice_corbel_f_${cx > 0 ? 'p' : 'n'}${Math.round(Math.abs(cx) * 100)}`, corbelGeo, matTrim);
        corbF.position.set(cx, L.wallH - L.corniceH - 0.06, L.wallD * 0.5 + 0.02);
        animGroup.add(corbF);
    }
    corbelGeo.dispose();

    // Sewer spillway base curb & glowing slime channel
    const curbBase = markNamedPart(makeMesh('sewer_channel_base', makeRoundedBox(L.tunnelW, L.sillH, L.wallD + 0.12, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    curbBase.position.set(0, L.sillH * 0.5, 0.03);
    animGroup.add(curbBase);

    const slimeStream = markNamedPart(makeMesh('sewer_slime_stream', makeRoundedBox(L.tunnelW - 0.16, 0.046, L.wallD + 0.16, 0.014, 2, 2.3), matSlime));
    slimeStream.position.set(0, L.sillH + 0.012, 0.05);
    animGroup.add(slimeStream);

    const bubbleGeo = makeSmoothBlob(0.055, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.15, seed: 11 });
    for (const [bi, bx, bz, bs] of [[1, -0.26, 0.24, 1.0], [2, 0.18, 0.31, 0.78], [3, -0.04, 0.16, 0.65]]) {
        const bub = makeMesh(`slime_bubble_${bi}`, bubbleGeo, matSlime);
        bub.position.set(bx, L.sillH + 0.036, bz);
        bub.scale.set(bs, bs, bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // Deep recessed tunnel bore (satisfies openable-aperture & blind-sealed-door contract)
    const tunnelRecess = markNamedPart(makeMesh('tunnel_recess', makeRecessedPanel(L.tunnelW - 0.02, L.tunnelH - L.sillH, 0.44, 0.07, L.recessD, 0.012), matDark));
    tunnelRecess.position.set(0, L.sillH + (L.tunnelH - L.sillH) * 0.5, -0.02);
    tunnelRecess.userData.aoOccluder = false;
    animGroup.add(tunnelRecess);

    // Sculpted arch voussoirs & monster keystone
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.15, 0.16], [0.15, 0.16], [0.10, -0.15], [-0.10, -0.15]], L.wallD + 0.11, 0.014, { axis: 'z', cornerRadius: 0.012 }));
    const keystone = markNamedPart(makeMesh('tunnel_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.tunnelH + 0.07, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const archBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.15, L.wallD + 0.08, 0.014, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const archShoulder = makeMesh(`arch_voussoir_${tag}`, archBlockGeo, matTrim);
        archShoulder.position.set(sgn * 0.38, L.tunnelH + 0.03, 0);
        archShoulder.rotation.z = -sgn * 0.24;
        animGroup.add(archShoulder);
    }
    archBlockGeo.dispose();

    // Anti-tiling protruding ashlar stones (front & back, strictly inboard of |x| <= 0.88)
    const ashlarCoords = [
        [-0.78, 0.96, L.wallD * 0.5 + 0.012], [0.76, 1.34, L.wallD * 0.5 + 0.012],
        [-0.74, 2.18, L.wallD * 0.5 + 0.012], [0.78, 2.26, L.wallD * 0.5 + 0.012],
        [-0.76, 1.18, -(L.wallD * 0.5 + 0.012)], [0.75, 1.76, -(L.wallD * 0.5 + 0.012)]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.032, 0.008, 1, 2.4);
    for (let i = 0; i < ashlarCoords.length; i++) {
        const a = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
        a.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    // Rear inspection ladder rungs & top-down cast-iron manhole hatch (4-view polish)
    const rungGeo = makeRoundedBox(0.28, 0.028, 0.08, 0.008, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const rung = makeMesh(`rear_ladder_rung_${i + 1}`, rungGeo, matIron);
        rung.position.set(0.76, 0.56 + i * 0.42, -(L.wallD * 0.5 + 0.03));
        animGroup.add(rung);
    }
    rungGeo.dispose();

    const manholeRimGeo = makeLatheProfile([[0.18, 0], [0.23, 0], [0.23, 0.045], [0.19, 0.052], [0.18, 0.045], [0.18, 0]], 16);
    const manholeRim = markNamedPart(makeMesh('top_manhole_rim', manholeRimGeo, matIron));
    manholeRim.position.set(-0.46, L.wallH - 0.006, 0);
    animGroup.add(manholeRim);
    manholeRimGeo.dispose();

    const manholeLidGeo = makeLatheProfile([[0, 0], [0.185, 0], [0.185, 0.032], [0.15, 0.044], [0, 0.048]], 16);
    const manholeLid = makeMesh('top_manhole_lid', manholeLidGeo, matBrass);
    manholeLid.position.set(-0.46, L.wallH - 0.004, 0);
    animGroup.add(manholeLid);
    manholeLidGeo.dispose();

    // Hinged Iron Sewer Grate Gate (door_l_pivot -> door_open_offset, zeroed rest pose)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.tunnelW * 0.5 + 0.04, L.sillH + 0.02, L.wallD * 0.5 - 0.05], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const gateW = L.tunnelW - 0.08;
    const gateH = L.tunnelH - L.sillH - 0.06;
    const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(gateW, 0.065, 0.056, 0.010, 1, 2.5));
    for (const [ri, ry] of [[1, 0.04], [2, gateH * 0.5], [3, gateH - 0.04]]) {
        const rail = makeMesh(`grate_rail_${ri}`, hRailGeo, matIron);
        rail.position.set(gateW * 0.5, ry, 0);
        doorOff.add(rail);
    }
    hRailGeo.dispose();

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, gateH, 0.058, 0.010, 1, 2.5));
    for (const [si, sx] of [[1, 0.031], [2, gateW - 0.031]]) {
        const stile = makeMesh(`grate_stile_${si}`, stileGeo, matIron);
        stile.position.set(sx, gateH * 0.5, 0);
        doorOff.add(stile);
    }
    stileGeo.dispose();

    const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, gateH - 0.08, 8);
    for (let i = 1; i <= 5; i++) {
        const bar = makeMesh(`grate_bar_${i}`, barGeo, matIron);
        bar.position.set((gateW / 6) * i, gateH * 0.5, 0);
        doorOff.add(bar);
    }
    barGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.020, 8, 6);
    for (const rx of [0.06, gateW * 0.5, gateW - 0.06]) {
        for (const ry of [0.04, gateH - 0.04]) {
            const riv = makeMesh(`grate_rivet_${Math.round(rx * 100)}_${Math.round(ry * 100)}`, rivetGeo, matBrass);
            riv.position.set(rx, ry, 0.032);
            doorOff.add(riv);
        }
    }
    rivetGeo.dispose();

    const handleRingGeo = new THREE.TorusGeometry(0.062, 0.014, 6, 12);
    const handleRing = markNamedPart(makeMesh('grate_handle_ring', handleRingGeo, matBrass));
    handleRing.position.set(gateW - 0.12, gateH * 0.5, 0.042);
    doorOff.add(handleRing);
    handleRingGeo.dispose();

    // Monster Lair Features (fangs around tunnel jaw, glowing eyes in shadow, creeping tentacle)
    if (hasMonsterFangs) {
        const fangGeo = makeLatheProfile([[0, 0], [0.058, 0.01], [0.046, 0.09], [0.022, 0.20], [0, 0.27]], 8);
        const topFangXs = [-0.40, -0.18, 0.18, 0.40];
        for (let i = 0; i < topFangXs.length; i++) {
            const fx = topFangXs[i];
            const isOuter = Math.abs(fx) > 0.3;
            const fMesh = makeMesh(`monster_fang_top_${i + 1}`, fangGeo, matBone);
            fMesh.position.set(fx, L.tunnelH + 0.02, L.wallD * 0.5 + 0.03);
            fMesh.rotation.set(0.18, 0, Math.PI + (fx > 0 ? -0.10 : 0.10));
            const sc = isOuter ? 1.05 : 0.82;
            fMesh.scale.set(sc, sc, sc);
            animGroup.add(fMesh);
        }
        for (const sgn of [-1, 1]) {
            const botFang = makeMesh(`monster_fang_bot_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matBone);
            botFang.position.set(sgn * 0.38, L.sillH - 0.01, L.wallD * 0.5 + 0.04);
            botFang.rotation.set(0.14, 0, -sgn * 0.14);
            botFang.scale.set(0.88, 0.88, 0.88);
            animGroup.add(botFang);
        }
        fangGeo.dispose();

        // Glowing monster eyes & angry brow ridges peering from deep recessed tunnel
        const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
        const browGeo = makeRoundedBox(0.16, 0.038, 0.05, 0.010, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const eye = markNamedPart(makeMesh(`monster_eye_${tag}`, eyeGeo, matGlow, false));
            eye.position.set(sgn * 0.19, L.sillH + 1.02, -0.06);
            eye.scale.set(1.25, 0.72, 0.75);
            animGroup.add(eye);

            const brow = makeMesh(`monster_brow_${tag}`, browGeo, matDark);
            brow.position.set(sgn * 0.19, L.sillH + 1.09, -0.03);
            brow.rotation.z = sgn * 0.24;
            animGroup.add(brow);
        }
        eyeGeo.dispose();
        browGeo.dispose();

        // Creeping sewer monster tentacle curling out of lower tunnel
        const tentGeo = makeTaperedTube(
            [[0.18, L.sillH + 0.06, -0.08], [0.28, L.sillH + 0.10, 0.12], [0.34, L.sillH + 0.18, 0.34], [0.26, L.sillH + 0.32, 0.44]],
            [0.062, 0.050, 0.036, 0.016], 14, 8
        );
        const tentacle = markNamedPart(makeMesh('monster_tentacle', tentGeo, matTentacle));
        animGroup.add(tentacle);
        tentGeo.dispose();

        // Dripping ooze icicles under arch lip
        const dripGeo = makeLatheProfile([[0, 0], [0.028, 0.01], [0.016, 0.14], [0.024, 0.22], [0, 0.26]], 8);
        for (const [di, dx, ds] of [[1, -0.02, 1.0], [2, 0.30, 0.76]]) {
            const drip = makeMesh(`slime_drip_${di}`, dripGeo, matSlime);
            drip.position.set(dx, L.tunnelH + 0.01, L.wallD * 0.5 + 0.01);
            drip.rotation.z = Math.PI;
            drip.scale.set(ds, ds, ds);
            animGroup.add(drip);
        }
        dripGeo.dispose();
    }

    // Asymmetrical Side Drainage Pipe + Brass Shutoff Valve + Sector Warning Decal (strictly |x| <= 0.96)
    if (hasSidePipe) {
        const pipeGeo = makeTaperedTube(
            [[-0.78, L.wallH - 0.54, L.wallD * 0.5 - 0.06], [-0.78, L.wallH - 0.54, L.wallD * 0.5 + 0.14], [-0.78, 1.18, L.wallD * 0.5 + 0.14], [-0.78, 0.62, L.wallD * 0.5 + 0.14], [-0.78, 0.62, L.wallD * 0.5 - 0.06]],
            L.rPipe, 16, 10
        );
        const sidePipe = markNamedPart(makeMesh('side_drain_pipe', pipeGeo, matIron));
        animGroup.add(sidePipe);
        pipeGeo.dispose();

        const flangeGeo = makeLatheProfile([[0, 0], [0.105, 0], [0.105, 0.042], [0, 0.042]], 12);
        for (const [fi, fy] of [[1, 1.72], [2, 0.96]]) {
            const fl = makeMesh(`pipe_flange_${fi}`, flangeGeo, matBrass);
            fl.position.set(-0.78, fy, L.wallD * 0.5 + 0.14);
            animGroup.add(fl);
        }
        flangeGeo.dispose();

        const valveStem = makeMesh('valve_stem', new THREE.CylinderGeometry(0.024, 0.024, 0.12, 8), matIron);
        valveStem.rotation.x = Math.PI * 0.5;
        valveStem.position.set(-0.78, 1.36, L.wallD * 0.5 + 0.21);
        animGroup.add(valveStem);

        const valveRimGeo = new THREE.TorusGeometry(L.rWheel, 0.022, 8, 16);
        const valveRim = markNamedPart(makeMesh('valve_wheel', valveRimGeo, matBrass));
        valveRim.position.set(-0.78, 1.36, L.wallD * 0.5 + 0.26);
        animGroup.add(valveRim);
        valveRimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rWheel * 1.9, 0.024, 0.022, 0.006, 1, 2.4);
        for (let si = 0; si < 2; si++) {
            const sp = makeMesh(`valve_spoke_${si + 1}`, spokeGeo, matBrass);
            sp.position.set(-0.78, 1.36, L.wallD * 0.5 + 0.26);
            sp.rotation.z = si * Math.PI * 0.5;
            animGroup.add(sp);
        }
        spokeGeo.dispose();
    }

    // Mount weathered sewer sector plate decal on right pier front face
    if (pierRefs.l) {
        mountSurfaceDecal('decal_sewer_sign', pierRefs.l, matSignDecal, [0.30, 0.19], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0.02, 0.28], conformToSurface: 'auto'
        });
    }

    // Standard modular 2m snap sockets + hinge_mechanism interior/top sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.sillH + 0.04, -0.04], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Analytical colliders (pass-through tunnel piers + header + articulated gate)
    addCollider({ name: 'col_pier_l', type: 'box', parentNode: animGroup, center: [L.wallW * 0.5 - L.pierW * 0.5, L.wallH * 0.5, 0], halfExtents: [L.pierW * 0.5, L.wallH * 0.5, L.wallD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_pier_r', type: 'box', parentNode: animGroup, center: [-(L.wallW * 0.5 - L.pierW * 0.5), L.wallH * 0.5, 0], halfExtents: [L.pierW * 0.5, L.wallH * 0.5, L.wallD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_header', type: 'box', parentNode: animGroup, center: [0, L.tunnelH + (L.wallH - L.tunnelH) * 0.5, 0], halfExtents: [L.tunnelW * 0.5, (L.wallH - L.tunnelH) * 0.5, L.wallD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_gate', type: 'box', parentNode: doorOff, center: [gateW * 0.5, gateH * 0.5, 0], halfExtents: [gateW * 0.5, gateH * 0.5, 0.04], layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}