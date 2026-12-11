// Asset: garden_hand_trowel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Vinyl-Chibi Sculpt: Turned Wood Handle, Leather Wrap, Brass Bolster, Gooseneck Tang & Dished Scoop

export const meta = {
    id: 'garden_hand_trowel',
    name: 'Garden Hand Trowel',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_tool', 'gardening_dig', 'lanyard_hang'],
    sceneTags: ['tool', 'garden', 'trowel', 'farming', 'botanical', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'heirloom_brass', options: ['heirloom_brass', 'forged_steel', 'botanical_enamel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scoopLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.02 },
        scoopWidth: { type: 'number', group: 'proportion', default: 0.13, min: 0.09, max: 0.17, step: 0.02 },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heirloom Brass Trowel', values: { finish: 'heirloom_brass', accentColor: '', scoopLength: 0.24, scoopWidth: 0.13, hasLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Narrow Transplanter', values: { finish: 'forged_steel', accentColor: '', scoopLength: 0.18, scoopWidth: 0.09, hasLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Broad Planting Scoop', values: { finish: 'heirloom_brass', accentColor: '', scoopLength: 0.30, scoopWidth: 0.17, hasLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlight Herb Trowel', values: { finish: 'botanical_enamel', accentColor: '#00E5FF', scoopLength: 0.26, scoopWidth: 0.13, hasLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stubby Bonsai Spade', values: { finish: 'botanical_enamel', accentColor: '#FF9E2C', scoopLength: 0.22, scoopWidth: 0.15, hasLanyard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['garden_watering_can', 'pruning_shears_tool', 'terracotta_herb_planter', 'woven_harvest_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeTaperedTube, makeLoftSurface, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['heirloom_brass', 'forged_steel', 'botanical_enamel'], 'heirloom_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scoopLength = clamp(options.scoopLength, 0.18, 0.30, 0.24);
    const scoopWidth = clamp(options.scoopWidth, 0.09, 0.17, 0.13);
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, scoopLength, scoopWidth, hasLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        heirloom_brass: { blade: '#C6D2DE', hardware: '#D4A24C', tang: '#3A414A', wood: '#9C6B3F', leather: '#5A3A22', glow: '#56A846' },
        forged_steel: { blade: '#B8C4D0', hardware: '#8A94A2', tang: '#2E333B', wood: '#6E4726', leather: '#422C1E', glow: '#FF9E2C' },
        botanical_enamel: { blade: '#3B8C5A', hardware: '#D4A24C', tang: '#2A4A38', wood: '#E2C285', leather: '#6E4726', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.heirloom_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        handleBotY: -0.115 * S,
        handleTopY: 0.105 * S,
        rGrip: 0.029 * S,
        rPommel: 0.032 * S,
        pommelBotY: -0.142 * S,
        collarY: 0.118 * S,
        collarW: 0.056 * S,
        collarH: 0.048 * S,
        collarD: 0.054 * S,
        guardY: 0.138 * S,
        scoopStartY: 0.188 * S,
        scoopLen: scoopLength * S,
        scoopHalfW: scoopWidth * 0.5 * S,
        scoopDish: 0.024 * S,
        scoopThick: 0.012 * S,
        rRivet: 0.008 * S,
        hasLanyard
    });

    const matBlade = makeMat('mat_trowel_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matHardware = makeMat('mat_trowel_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTang = makeMat('mat_trowel_tang', 'metal_hardware', {
        color: pal.tang, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_trowel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_trowel_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matGem = makeMat('mat_trowel_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.heirloom_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trowel_blade) matByName.mat_trowel_blade.color.set(p.blade);
        if (matByName.mat_trowel_hardware) matByName.mat_trowel_hardware.color.set(p.hardware);
        if (matByName.mat_trowel_tang) matByName.mat_trowel_tang.color.set(p.tang);
        if (matByName.mat_trowel_wood) matByName.mat_trowel_wood.color.set(p.wood);
        if (matByName.mat_trowel_leather) matByName.mat_trowel_leather.color.set(p.leather);
        if (matByName.mat_trowel_gem) {
            matByName.mat_trowel_gem.color.set(g);
            setDayEmissive(matByName.mat_trowel_gem, g, 0.28);
            setNightEmissive(matByName.mat_trowel_gem, g, 1.40);
        }
    });

    const evalHandleRadius = (y) => {
        const t = clamp((y - L.handleBotY) / (L.handleTopY - L.handleBotY), 0, 1, 0.5);
        const swell = Math.sin(t * Math.PI) * 0.009 * S;
        const pinch = Math.exp(-Math.pow((t - 0.84) / 0.14, 2)) * -0.005 * S;
        return L.rGrip * (0.86 + 0.14 * Math.sin(t * Math.PI)) + swell + pinch;
    };

    const handleProfile = [[0, L.handleBotY]];
    for (let i = 0; i <= 14; i++) {
        const y = L.handleBotY + (L.handleTopY - L.handleBotY) * (i / 14);
        handleProfile.push([evalHandleRadius(y), y]);
    }
    handleProfile.push([0, L.handleTopY]);
    const handleGeo = makeLatheProfile(handleProfile, 20);
    const handleMesh = markNamedPart(makeMesh('trowel_handle_wood', handleGeo, matWood));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface((y) => evalHandleRadius(y), L.handleBotY + 0.032 * S, L.handleTopY - 0.036 * S, {
        turns: 4.5, samples: 64, thickness: 0.005 * S, width: 0.015 * S, embed: 0.0015 * S, profile: 'strap'
    });
    const wrapMesh = markNamedPart(makeMesh('trowel_handle_wrap', wrapGeo, matLeather));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const trimRingProfile = (yCenter, rOuter, hHalf) => [
        [0, yCenter - hHalf],
        [rOuter * 0.94, yCenter - hHalf],
        [rOuter, yCenter - hHalf * 0.45],
        [rOuter, yCenter + hHalf * 0.45],
        [rOuter * 0.94, yCenter + hHalf],
        [0, yCenter + hHalf]
    ];
    const botRingGeo = makeLatheProfile(trimRingProfile(L.handleBotY + 0.016 * S, L.rGrip * 1.08, 0.009 * S), 18);
    animGroup.add(makeMesh('trowel_grip_ring_bot', botRingGeo, matHardware));
    botRingGeo.dispose();

    const topRingGeo = makeLatheProfile(trimRingProfile(L.handleTopY - 0.016 * S, L.rGrip * 1.04, 0.009 * S), 18);
    animGroup.add(makeMesh('trowel_grip_ring_top', topRingGeo, matHardware));
    topRingGeo.dispose();

    const pommelGeo = makeLatheProfile([
        [0, L.pommelBotY],
        [L.rPommel * 0.56, L.pommelBotY + 0.003 * S],
        [L.rPommel * 0.92, L.pommelBotY + 0.012 * S],
        [L.rPommel, L.handleBotY - 0.006 * S],
        [L.rGrip * 0.98, L.handleBotY + 0.008 * S],
        [0, L.handleBotY + 0.008 * S]
    ], 18);
    const pommelMesh = markNamedPart(makeMesh('trowel_pommel_cap', pommelGeo, matHardware));
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, L.pommelBotY - 0.005 * S],
        [0.017 * S, L.pommelBotY - 0.005 * S],
        [0.020 * S, L.pommelBotY + 0.002 * S],
        [0.018 * S, L.pommelBotY + 0.008 * S],
        [0, L.pommelBotY + 0.008 * S]
    ], 16);
    animGroup.add(makeMesh('trowel_pommel_bezel', bezelGeo, matTang));
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pommelBotY - 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    corePivot.add(makeMesh('trowel_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.012 * S, 2, 2.45));
    const collarMesh = markNamedPart(makeMesh('trowel_ferrule_collar', collarGeo, matHardware));
    collarMesh.position.set(0, L.collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const guardPts = [
        [-0.044 * S, -0.010 * S], [-0.030 * S, -0.016 * S], [0, -0.018 * S],
        [0.030 * S, -0.016 * S], [0.044 * S, -0.010 * S], [0.048 * S, 0.008 * S],
        [0.024 * S, 0.016 * S], [0, 0.020 * S], [-0.024 * S, 0.016 * S], [-0.048 * S, 0.008 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.056 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const guardMesh = markNamedPart(makeMesh('trowel_thumb_guard', guardGeo, matTang));
    guardMesh.position.set(0, L.guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const badgeMat = makeCanvasDecal('mat_trowel_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.tang;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.quadraticCurveTo(w * 0.78, h * 0.48, w * 0.5, h * 0.80);
        ctx2d.quadraticCurveTo(w * 0.22, h * 0.48, w * 0.5, h * 0.18);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.28 });
    mountSurfaceDecal('trowel_collar_decal', collarMesh, badgeMat, [0.032 * S, 0.032 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const riv = makeMesh(`trowel_ferrule_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
        riv.position.set(sx * (L.collarW * 0.49), L.collarY, 0);
        animGroup.add(riv);
    }
    const backRiv = makeMesh('trowel_ferrule_rivet_b', rivetGeo, matBlade);
    backRiv.position.set(0, L.collarY, -(L.collarD * 0.49));
    animGroup.add(backRiv);

    const tangPts = [
        [0, L.collarY + 0.010 * S, 0],
        [0, L.collarY + 0.042 * S, -0.018 * S],
        [0, L.scoopStartY - 0.012 * S, -0.025 * S],
        [0, L.scoopStartY + 0.028 * S, -0.018 * S]
    ];
    const tangGeo = bakeConvexEdgeHighlight(makeTaperedTube(tangPts, [0.018 * S, 0.015 * S, 0.014 * S, 0.016 * S], 18, 10, {
        profile: 'rect', aspect: 0.72, normalHint: [0, 0, 1]
    }), 0.12);
    const tangMesh = markNamedPart(makeMesh('trowel_gooseneck_tang', tangGeo, matTang));
    animGroup.add(tangMesh);
    tangGeo.dispose();

    for (const sx of [-1, 1]) {
        const gusPts = [
            [sx * 0.016 * S, L.guardY + 0.002 * S, -0.006 * S],
            [sx * 0.014 * S, L.scoopStartY - 0.014 * S, -0.020 * S],
            [sx * 0.018 * S, L.scoopStartY + 0.018 * S, -0.017 * S]
        ];
        const gusGeo = makeTaperedTube(gusPts, [0.007 * S, 0.006 * S, 0.007 * S], 12, 6, { profile: 'round' });
        animGroup.add(makeMesh(`trowel_tang_gusset_${sx > 0 ? 'l' : 'r'}`, gusGeo, matHardware));
        gusGeo.dispose();
    }

    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.scoopHalfW * 0.86, 0.056 * S, 0.024 * S, 0.007 * S, 2, 2.5));
    const saddleMesh = markNamedPart(makeMesh('trowel_heel_saddle', saddleGeo, matTang));
    saddleMesh.position.set(0, L.scoopStartY + 0.022 * S, -0.020 * S);
    animGroup.add(saddleMesh);
    saddleGeo.dispose();

    const makeScoopSection = (halfW, dish, thick) => {
        const pts = [];
        const n = 7;
        for (let i = 0; i <= n; i++) {
            const u = -1 + (2 * i) / n;
            const zCurve = -dish * (1 - u * u);
            pts.push([u * halfW, zCurve - thick * 0.5]);
        }
        for (let i = n; i >= 0; i--) {
            const u = -1 + (2 * i) / n;
            const zCurve = -dish * (1 - u * u);
            pts.push([u * (halfW - thick * 0.28), zCurve + thick * 0.5]);
        }
        return pts;
    };

    const scoopPath = [
        [0, L.scoopStartY, 0.004 * S],
        [0, L.scoopStartY + L.scoopLen * 0.16, 0.002 * S],
        [0, L.scoopStartY + L.scoopLen * 0.42, 0.0],
        [0, L.scoopStartY + L.scoopLen * 0.72, 0.004 * S],
        [0, L.scoopStartY + L.scoopLen * 0.92, 0.010 * S],
        [0, L.scoopStartY + L.scoopLen, 0.014 * S]
    ];
    const scoopStations = [
        { t: 0.00, profile: makeScoopSection(L.scoopHalfW * 0.52, L.scoopDish * 0.65, L.scoopThick * 1.15) },
        { t: 0.18, profile: makeScoopSection(L.scoopHalfW * 0.96, L.scoopDish * 1.00, L.scoopThick * 1.05) },
        { t: 0.45, profile: makeScoopSection(L.scoopHalfW * 1.00, L.scoopDish * 1.02, L.scoopThick * 0.96) },
        { t: 0.74, profile: makeScoopSection(L.scoopHalfW * 0.74, L.scoopDish * 0.78, L.scoopThick * 0.88) },
        { t: 0.92, profile: makeScoopSection(L.scoopHalfW * 0.34, L.scoopDish * 0.40, L.scoopThick * 0.78) },
        { t: 1.00, profile: makeScoopSection(L.scoopHalfW * 0.14, L.scoopDish * 0.16, L.scoopThick * 0.68) }
    ];
    const scoopGeo = bakeConvexEdgeHighlight(makeLoftSurface(scoopPath, scoopStations, {
        tubularSeg: 20, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }), 0.16);
    const scoopMesh = markNamedPart(makeMesh('trowel_scoop_blade', scoopGeo, matBlade));
    animGroup.add(scoopMesh);
    scoopGeo.dispose();

    const spinePts = [
        [0, L.scoopStartY + 0.008 * S, -L.scoopDish * 0.72 - 0.008 * S],
        [0, L.scoopStartY + L.scoopLen * 0.25, -L.scoopDish * 1.04 - 0.007 * S],
        [0, L.scoopStartY + L.scoopLen * 0.55, -L.scoopDish * 0.96 - 0.004 * S],
        [0, L.scoopStartY + L.scoopLen * 0.76, -L.scoopDish * 0.64]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, [0.013 * S, 0.011 * S, 0.008 * S, 0.003 * S], 16, 8, {
        profile: 'd_trim', aspect: 1.1, normalHint: [0, 0, -1]
    }), 0.12);
    const spineMesh = markNamedPart(makeMesh('trowel_dorsal_spine', spineGeo, matTang));
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const heelRivOffsets = [[0, 0.036 * S], [-L.scoopHalfW * 0.26, 0.018 * S], [L.scoopHalfW * 0.26, 0.018 * S]];
    for (const [idx, [rx, ryOff]] of heelRivOffsets.entries()) {
        const hr = makeMesh(`trowel_heel_rivet_${idx + 1}`, rivetGeo, matHardware);
        hr.position.set(rx, L.scoopStartY + ryOff, -L.scoopDish * 0.62 + 0.005 * S);
        animGroup.add(hr);
    }
    rivetGeo.dispose();

    for (const sx of [-1, 1]) {
        const rimGeo = makeRoundedBox(0.010 * S, L.scoopLen * 0.24, 0.016 * S, 0.004 * S, 2, 2.4);
        const rim = makeMesh(`trowel_rim_bezel_${sx > 0 ? 'l' : 'r'}`, rimGeo, matHardware);
        rim.position.set(sx * (L.scoopHalfW * 0.88), L.scoopStartY + L.scoopLen * 0.20, 0.002 * S);
        rim.rotation.z = sx * -0.14;
        animGroup.add(rim);
        rimGeo.dispose();
    }

    const tickFracs = [0.28, 0.44, 0.60, 0.76];
    for (const [idx, frac] of tickFracs.entries()) {
        const tickW = (idx % 2 === 0 ? 0.036 : 0.024) * S;
        const tickGeo = makeRoundedBox(tickW, 0.006 * S, 0.007 * S, 0.002 * S, 1, 2.2);
        const tick = makeMesh(`trowel_depth_tick_${idx + 1}`, tickGeo, matHardware);
        const zBase = -L.scoopDish * (1 - Math.pow((frac - 0.35) * 0.85, 2)) + 0.006 * S;
        tick.position.set(0, L.scoopStartY + L.scoopLen * frac, zBase);
        animGroup.add(tick);
        tickGeo.dispose();

        const pipGeo = new THREE.SphereGeometry(0.0045 * S, 6, 5);
        const pip = makeMesh(`trowel_depth_pip_${idx + 1}`, pipGeo, matGem, false);
        pip.position.set(tickW * 0.5 + 0.005 * S, L.scoopStartY + L.scoopLen * frac, zBase + 0.001 * S);
        animGroup.add(pip);
        pipGeo.dispose();
    }

    const toothPts = [[-0.006 * S, -0.011 * S], [0.013 * S, 0], [-0.006 * S, 0.011 * S]];
    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toothPts, 0.010 * S, 0.002 * S, {
        axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
    }), 0.14);
    for (const [idx, frac] of [0.34, 0.46, 0.58].entries()) {
        const tooth = makeMesh(`trowel_root_tooth_${idx + 1}`, toothGeo, matBlade);
        const xEdge = L.scoopHalfW * (frac < 0.5 ? 0.96 : 0.86);
        tooth.position.set(xEdge, L.scoopStartY + L.scoopLen * frac, 0.001 * S);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    if (L.hasLanyard) {
        const eyeGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
        const eyelet = markNamedPart(makeMesh('trowel_hang_eyelet', eyeGeo, matHardware));
        eyelet.position.set(0, L.pommelBotY - 0.012 * S, -0.010 * S);
        eyelet.rotation.y = Math.PI * 0.5;
        animGroup.add(eyelet);
        eyeGeo.dispose();

        const beadGeo = makeLatheProfile([
            [0, -0.009 * S], [0.011 * S, -0.006 * S], [0.013 * S, 0], [0.011 * S, 0.006 * S], [0, 0.009 * S]
        ], 12);
        const bead = makeMesh('trowel_lanyard_bead', beadGeo, matWood);
        bead.position.set(0, L.pommelBotY - 0.032 * S, -0.014 * S);
        animGroup.add(bead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelBotY - 0.022 * S, -0.012 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('trowel_lanyard_strap', [
            [0, 0, 0],
            [0.006 * S, -0.056 * S, -0.008 * S],
            [0.010 * S, -0.118 * S, -0.012 * S]
        ], [0.009 * S, 0.012 * S, 0.006 * S], matLeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.36
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('tip_fx', animGroup, [0, L.scoopStartY + L.scoopLen, 0.014 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_trowel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}