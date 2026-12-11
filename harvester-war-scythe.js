// Asset: harvester_war_scythe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// Two-handed chunky vinyl-chibi war scythe with sculpted crescent blade, soul core, and skinned tassel.

export const meta = {
    id: 'harvester_war_scythe',
    name: 'Harvester War Scythe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'scythe', 'polearm', 'harvester', 'reaper', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 1.95, step: 0.10 },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.68, min: 0.52, max: 0.86, step: 0.06 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'reaper_crest', options: ['clean_snath', 'back_spike', 'reaper_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sovereign Harvester', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.65, bladeSpan: 0.68, attachmentStyle: 'reaper_crest', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Sickle Polearm', values: { rarity: 'rare', accentColor: '', shaftLength: 1.35, bladeSpan: 0.52, attachmentStyle: 'clean_snath', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Dread Executioner', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.95, bladeSpan: 0.86, attachmentStyle: 'reaper_crest', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Soulfire Nightreaper', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.75, bladeSpan: 0.74, attachmentStyle: 'reaper_crest', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Siege War-Pick Scythe', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.55, bladeSpan: 0.78, attachmentStyle: 'back_spike', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['reaper_lantern_shield', 'harvest_moon_halberd', 'cursed_reaper_hood', 'soul_harvest_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeLatheProfile,
        makeRoundedBox, makeRecessedPanel, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.35, 1.95, 1.65);
    const bladeSpan = clamp(options.bladeSpan, 0.52, 0.86, 0.68);
    const attachmentStyle = pick(options.attachmentStyle, ['clean_snath', 'back_spike', 'reaper_crest'], 'reaper_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeSpan, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', trim: '#8E99A8', core: '#323842', wood: '#7C5332', grip: '#4A3222', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#BCC6D8', trim: '#6D5494', core: '#262A34', wood: '#5C3C28', grip: '#3A2838', cloth: '#8E44AD', glow: '#A371F7' },
        legendary: { blade: '#D8E2EC', trim: '#D4A24C', core: '#2D323C', wood: '#6E4726', grip: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLenS = shaftLength * S;
    const bladeSpanS = bladeSpan * S;
    const yBot = -shaftLenS * 0.42;
    const yTop = shaftLenS * 0.58;
    const offhandY = -Math.min(0.36 * S, shaftLenS * 0.22);

    const L = strictLayout({
        S,
        shaftLen: shaftLenS,
        yBot,
        yTop,
        offhandY,
        rShaft: 0.025 * S,
        rGrip: 0.030 * S,
        gripLen: 0.25 * S,
        offhandLen: 0.22 * S,
        rPommel: 0.050 * S,
        pommelH: 0.13 * S,
        collarH: 0.18 * S,
        collarThickX: 0.086 * S,
        collarDepthZ: 0.145 * S,
        bladeSpan: bladeSpanS,
        bladeThickX: 0.044 * S,
        spineThickX: 0.062 * S,
        coreY: yTop - 0.042 * S,
        tipFxY: yTop + 0.19 * S,
        tipFxZ: bladeSpanS * 0.88
    });

    const matBlade = makeMat('mat_scythe_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_scythe_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matCore = makeMat('mat_scythe_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_scythe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_scythe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_scythe_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scythe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scythe_blade) matByName.mat_scythe_blade.color.set(p.blade);
        if (matByName.mat_scythe_trim) matByName.mat_scythe_trim.color.set(p.trim);
        if (matByName.mat_scythe_wood) matByName.mat_scythe_wood.color.set(p.wood);
        if (matByName.mat_scythe_cloth) matByName.mat_scythe_cloth.color.set(p.cloth);
        if (matByName.mat_scythe_gem) {
            matByName.mat_scythe_gem.color.set(g);
            setDayEmissive(matByName.mat_scythe_gem, g, 0.35);
            setNightEmissive(matByName.mat_scythe_gem, g, 1.50);
        }
    });

    const shaftGroup = markNamedPart(makeGroup('scythe_shaft_assembly'));
    animGroup.add(shaftGroup);

    const shaftProfile = [
        [0, L.yBot],
        [L.rShaft * 0.92, L.yBot],
        [L.rShaft * 1.02, L.yBot + 0.12 * S],
        [L.rShaft * 1.08, L.offhandY],
        [L.rShaft * 0.96, -0.18 * S],
        [L.rShaft * 1.12, 0],
        [L.rShaft * 0.98, 0.18 * S],
        [L.rShaft * 1.06, L.yTop - 0.24 * S],
        [L.rShaft * 1.24, L.yTop - 0.10 * S],
        [L.rShaft * 1.28, L.yTop],
        [0, L.yTop]
    ];
    const shaftGeo = makeLatheProfile(shaftProfile, 14);
    shaftGroup.add(markNamedPart(makeMesh('scythe_wood_snath', shaftGeo, matWood)));
    shaftGeo.dispose();

    const buildGripSection = (prefix, centerY, len, turns) => {
        const y0 = centerY - len * 0.5;
        const y1 = centerY + len * 0.5;
        const wrapGeo = wrapRibbonOnSurface(
            (y, t) => L.rGrip + 0.0025 * S * Math.sin(t * Math.PI),
            y0, y1,
            { turns, samples: 40, thickness: 0.009 * S, width: 0.032 * S, embed: 0.003 * S, profile: 'strap' }
        );
        shaftGroup.add(makeMesh(`${prefix}_leather_wrap`, wrapGeo, matGrip));
        wrapGeo.dispose();

        for (const [idx, yCap] of [y0 - 0.006 * S, y1 + 0.006 * S].entries()) {
            const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, -0.018 * S], [L.rShaft * 1.08, -0.018 * S], [L.rGrip * 1.34, -0.008 * S],
                [L.rGrip * 1.38, 0.008 * S], [L.rShaft * 1.08, 0.018 * S], [0, 0.018 * S]
            ], 12), 0.12);
            const flange = makeMesh(`${prefix}_bolster_${idx === 0 ? 'bot' : 'top'}`, flangeGeo, matTrim);
            flange.position.set(0, yCap, 0);
            shaftGroup.add(flange);
            flangeGeo.dispose();
        }
    };

    buildGripSection('primary_grip', 0, L.gripLen, 6);
    buildGripSection('offhand_grip', L.offhandY, L.offhandLen, 5);

    for (const [idx, frac] of [0.28, 0.56, 0.80].entries()) {
        const bandY = 0.16 * S + (L.yTop - 0.28 * S) * frac;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.022 * S], [L.rShaft * 1.05, -0.022 * S], [L.rShaft * 1.30, -0.012 * S],
            [L.rShaft * 1.30, 0.012 * S], [L.rShaft * 1.05, 0.022 * S], [0, 0.022 * S]
        ], 12), 0.12);
        const band = makeMesh(`shaft_iron_band_${idx + 1}`, bandGeo, matCore);
        band.position.set(0, bandY, 0);
        shaftGroup.add(band);
        bandGeo.dispose();
    }

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.pommelH],
        [L.rPommel * 0.24, -L.pommelH * 0.82],
        [L.rPommel * 0.88, -L.pommelH * 0.45],
        [L.rPommel * 1.04, -L.pommelH * 0.22],
        [L.rPommel * 0.82, -L.pommelH * 0.05],
        [L.rShaft * 1.18, 0.018 * S],
        [0, 0.018 * S]
    ], 10), 0.14);
    const pommelMesh = markNamedPart(makeMesh('scythe_pommel_counterweight', pommelGeo, matTrim));
    pommelMesh.position.set(0, L.yBot, 0);
    shaftGroup.add(pommelMesh);
    pommelGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.095 * S], [0.024 * S, -0.028 * S], [0.032 * S, 0.012 * S], [0, 0.012 * S]
    ], 6)), 0.14);
    const buttSpike = makeMesh('scythe_butt_spike', buttSpikeGeo, matCore);
    buttSpike.position.set(0, L.yBot - L.pommelH + 0.012 * S, 0);
    shaftGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    const headGroup = markNamedPart(makeGroup('scythe_head_assembly'));
    animGroup.add(headGroup);

    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.collarThickX * 0.90, L.collarH * 1.08, L.collarDepthZ * 0.92, 0.018 * S, 2, 2.45
    ), 0.14);
    const socketMesh = markNamedPart(makeMesh('scythe_head_socket', socketGeo, matCore));
    socketMesh.position.set(0, L.yTop - 0.045 * S, 0.015 * S);
    headGroup.add(socketMesh);
    socketGeo.dispose();

    const collarPts = [
        [-0.085 * S, -0.095 * S],
        [0.055 * S, -0.105 * S],
        [0.125 * S, -0.035 * S],
        [0.145 * S, 0.055 * S],
        [0.065 * S, 0.105 * S],
        [-0.065 * S, 0.095 * S],
        [-0.115 * S, 0.035 * S],
        [-0.105 * S, -0.048 * S]
    ];
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        collarPts, L.collarThickX, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }
    ), 0.14);
    const collarMesh = markNamedPart(makeMesh('scythe_harvester_collar', collarGeo, matTrim));
    collarMesh.position.set(0, L.yTop - 0.042 * S, 0.012 * S);
    headGroup.add(collarMesh);
    collarGeo.dispose();

    const crownFinPts = [
        [-0.042 * S, -0.015 * S],
        [0.055 * S, -0.015 * S],
        [0.072 * S, 0.075 * S],
        [0.018 * S, 0.215 * S],
        [-0.022 * S, 0.155 * S],
        [-0.058 * S, 0.055 * S]
    ];
    const crownFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        crownFinPts, L.bladeThickX * 0.92, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
    ), 0.16);
    const crownFin = markNamedPart(makeMesh('scythe_crown_pike', crownFinGeo, matBlade));
    crownFin.position.set(0, L.yTop + 0.042 * S, 0.010 * S);
    headGroup.add(crownFin);
    crownFinGeo.dispose();

    const bs = L.bladeSpan;
    const bladePts = [
        [0.04 * S, -0.045 * S],
        [bs * 0.24, 0.025 * S],
        [bs * 0.50, 0.032 * S],
        [bs * 0.74, -0.035 * S],
        [bs * 0.92, -0.175 * S],
        [bs * 1.00, -0.345 * S],
        [bs * 0.95, -0.365 * S],
        [bs * 0.78, -0.225 * S],
        [bs * 0.56, -0.135 * S],
        [bs * 0.34, -0.115 * S],
        [0.06 * S, -0.135 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        bladePts, L.bladeThickX, 0.014 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 }
    ), 0.16);
    const bladeMesh = markNamedPart(makeMesh('scythe_crescent_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.yTop + 0.038 * S, 0.025 * S);
    headGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spinePts = [
        [0.02 * S, 0.012 * S],
        [bs * 0.26, 0.062 * S],
        [bs * 0.54, 0.068 * S],
        [bs * 0.78, -0.008 * S],
        [bs * 0.92, -0.135 * S],
        [bs * 0.85, -0.145 * S],
        [bs * 0.70, -0.045 * S],
        [bs * 0.48, 0.018 * S],
        [bs * 0.22, 0.014 * S],
        [0.02 * S, -0.032 * S]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        spinePts, L.spineThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
    ), 0.14);
    const spineMesh = markNamedPart(makeMesh('scythe_dorsal_spine', spineGeo, matCore));
    spineMesh.position.set(0, L.yTop + 0.046 * S, 0.025 * S);
    headGroup.add(spineMesh);
    spineGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fullerGeo = makeRecessedPanel(
            0.014 * S, 0.044 * S, bs * 0.34, 0.008 * S, 0.007 * S, 0.003 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        );
        const fuller = makeMesh(`scythe_blade_fuller_${tag}`, fullerGeo, matCore);
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.004 * S), L.yTop - 0.012 * S, bs * 0.34);
        fuller.rotation.x = 0.10;
        headGroup.add(fuller);
        fullerGeo.dispose();

        if (roleProfile.enableEnergyCore) {
            const runeGeo = makeRoundedBox(0.008 * S, 0.018 * S, bs * 0.24, 0.004 * S, 2, 2.4);
            const runeBar = makeMesh(`scythe_blade_rune_${tag}`, runeGeo, matGem, false);
            runeBar.position.set(sx * (L.bladeThickX * 0.5 + 0.008 * S), L.yTop - 0.012 * S, bs * 0.34);
            runeBar.rotation.x = 0.10;
            headGroup.add(runeBar);
            runeGeo.dispose();
        }
    }

    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const rivetCoords = [
        [L.yTop + 0.018 * S, 0.075 * S],
        [L.yTop - 0.088 * S, 0.068 * S],
        [L.yTop - 0.022 * S, -0.068 * S],
        [L.yTop + 0.056 * S, bs * 0.28]
    ];
    for (const [idx, [ry, rz]] of rivetCoords.entries()) {
        const xOff = idx === 3 ? L.spineThickX * 0.50 : L.collarThickX * 0.50;
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`collar_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
            riv.position.set(sx * xOff, ry, rz);
            headGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_scythe_sigil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.52, h * 0.5, w * 0.25, 0.35, Math.PI * 2 - 0.35);
        ctx2d.arc(w * 0.62, h * 0.5, w * 0.20, Math.PI * 2 - 0.55, 0.55, true);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32, clipCircle: true });

    mountSurfaceDecal('scythe_collar_sigil_l', collarMesh, sigilMat, [0.095 * S, 0.095 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: headGroup
    });
    mountSurfaceDecal('scythe_collar_sigil_r', collarMesh, sigilMat, [0.095 * S, 0.095 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: headGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0.148 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)), 0.12);
    corePivot.add(makeMesh('scythe_soul_crystal', gemGeo, matGem, false));
    gemGeo.dispose();

    for (const sy of [-1, 1]) {
        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.072 * S, 0.007 * S, 2, 2.4));
        const prong = makeMesh(`core_cage_prong_${sy > 0 ? 'top' : 'bot'}`, prongGeo, matTrim);
        prong.position.set(0, L.coreY + sy * 0.052 * S, 0.132 * S);
        prong.rotation.x = sy * 0.28;
        headGroup.add(prong);
        prongGeo.dispose();
    }

    if (attachmentStyle === 'back_spike' || attachmentStyle === 'reaper_crest') {
        const spikePts = [
            [0.015 * S, 0.036 * S],
            [-0.095 * S, 0.048 * S],
            [-0.245 * S, 0.012 * S],
            [-0.285 * S, -0.055 * S],
            [-0.175 * S, -0.028 * S],
            [-0.075 * S, -0.048 * S],
            [0.015 * S, -0.045 * S]
        ];
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            spikePts, L.bladeThickX * 0.88, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
        ), 0.15);
        const backSpike = markNamedPart(makeMesh('scythe_rear_warpick', spikeGeo, matBlade));
        backSpike.position.set(0, L.yTop - 0.028 * S, -0.068 * S);
        headGroup.add(backSpike);
        spikeGeo.dispose();
    }

    if (attachmentStyle === 'back_spike') {
        for (const [idx, zFrac] of [0.34, 0.52, 0.68].entries()) {
            const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.052 * S, 0.044 * S, 0.008 * S, 2, 2.4));
            const tooth = makeMesh(`blade_serration_tooth_${idx + 1}`, toothGeo, matTrim);
            tooth.position.set(0, L.yTop + (0.092 - idx * 0.018) * S, bs * zFrac);
            tooth.rotation.x = -0.35 - idx * 0.18;
            headGroup.add(tooth);
            toothGeo.dispose();
        }
    }

    if (attachmentStyle === 'reaper_crest') {
        const crestPts = [
            [-0.025 * S, -0.020 * S],
            [0.095 * S, 0.045 * S],
            [0.195 * S, 0.015 * S],
            [0.135 * S, -0.018 * S],
            [0.055 * S, -0.045 * S]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            crestPts, L.collarThickX * 0.72, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
        ), 0.14);
        const crest = markNamedPart(makeMesh('scythe_reaper_crest', crestGeo, matTrim));
        crest.position.set(0, L.yTop - 0.125 * S, 0.055 * S);
        headGroup.add(crest);
        crestGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);
        const pommelRing = makeMesh('scythe_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, L.yBot - L.pommelH - 0.068 * S, 0);
        shaftGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.yBot - L.pommelH - 0.076 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('scythe_soul_tassel', [
            [0, 0, 0],
            [0.010 * S, -0.068 * S, -0.012 * S],
            [0.016 * S, -0.142 * S, -0.018 * S]
        ], [0.018 * S, 0.028 * S, 0.010 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipFxY, L.tipFxZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(shaftGroup, { name: 'col_scythe_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_scythe_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}