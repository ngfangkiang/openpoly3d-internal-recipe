// Asset: repeating_crossbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi repeating crossbow with recurve prod, prismatic string-latch slide,
// swappable top-box / rotary-drum magazine, reflex optic sight, and arcane tension core.

export const meta = {
    id: 'repeating_crossbow',
    name: 'Repeating Crossbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'reloading_magazine', 'prismatic_slide'],
    sceneTags: ['weapon', 'crossbow', 'repeating_crossbow', 'ranged', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        prodSpan: { type: 'number', group: 'proportion', default: 0.64, min: 0.48, max: 0.80, step: 0.08 },
        magazineStyle: { type: 'select', group: 'structure', default: 'top_box', options: ['top_box', 'drum_rotary'] },
        hasOpticSight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Repeater', values: { rarity: 'epic', accentColor: '', prodSpan: 0.64, magazineStyle: 'top_box', hasOpticSight: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Lightbow', values: { rarity: 'rare', accentColor: '', prodSpan: 0.48, magazineStyle: 'top_box', hasOpticSight: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Drum Arbalest', values: { rarity: 'legendary', accentColor: '', prodSpan: 0.80, magazineStyle: 'drum_rotary', hasOpticSight: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Nightstalker', values: { rarity: 'epic', accentColor: '#00E5FF', prodSpan: 0.64, magazineStyle: 'drum_rotary', hasOpticSight: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Rotary Heavy', values: { rarity: 'legendary', accentColor: '#FF9E2C', prodSpan: 0.72, magazineStyle: 'drum_rotary', hasOpticSight: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crossbow_bolt_quiver', 'ranger_hooded_cloak', 'heavy_siege_arbalest', 'stylized_archer_target'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const prodSpan = clamp(options.prodSpan, 0.48, 0.80, 0.64);
    const magazineStyle = pick(options.magazineStyle, ['top_box', 'drum_rotary'], 'top_box');
    const hasOpticSight = options.hasOpticSight !== undefined ? Boolean(options.hasOpticSight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, prodSpan, magazineStyle, hasOpticSight, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#8F623B', leather: '#4B3221', steel: '#BFCBD6', brass: '#9AA4B2', core: '#323842', accent: '#2F6FD6', glow: '#2F81F7' },
        epic: { wood: '#7B4E2D', leather: '#432B24', steel: '#B8C4D4', brass: '#C9974A', core: '#2C313C', accent: '#3B8C5A', glow: '#00E5FF' },
        legendary: { wood: '#6B3F22', leather: '#4A2B1B', steel: '#D8E1EA', brass: '#DFAA4E', core: '#2A2E36', accent: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        halfSpan: prodSpan * 0.5 * S,
        railY: 0.132 * S,
        tillerY: 0.088 * S,
        tillerW: 0.064 * S,
        tillerH: 0.072 * S,
        tillerMinZ: -0.05 * S,
        tillerMaxZ: 0.45 * S,
        stockRearZ: -0.30 * S,
        forendY: 0.048 * S,
        forendZ: 0.25 * S,
        yokeZ: 0.43 * S,
        tipZ: 0.27 * S,
        muzzleZ: 0.485 * S,
        stringLatchZ: 0.045 * S,
        slideStroke: 0.13 * S,
        magZ: 0.165 * S,
        sightZ: 0.315 * S,
        rGrip: 0.023 * S,
        rCam: 0.028 * S,
        rDrum: 0.068 * S,
        rBolt: 0.0085 * S,
        rLens: 0.020 * S
    });

    const matWood = makeMat('mat_xbow_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_xbow_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matSteel = makeMat('mat_xbow_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_xbow_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_xbow_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matCord = makeMat('mat_xbow_cord', 'cloth_accent', {
        color: pal.accent, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matGlass = makeMat('mat_xbow_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGem = makeMat('mat_xbow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_xbow_wood) matByName.mat_xbow_wood.color.set(p.wood);
        if (matByName.mat_xbow_leather) matByName.mat_xbow_leather.color.set(p.leather);
        if (matByName.mat_xbow_steel) matByName.mat_xbow_steel.color.set(p.steel);
        if (matByName.mat_xbow_brass) matByName.mat_xbow_brass.color.set(p.brass);
        if (matByName.mat_xbow_cord) matByName.mat_xbow_cord.color.set(p.accent);
        if (matByName.mat_xbow_gem) {
            matByName.mat_xbow_gem.color.set(g);
            setDayEmissive(matByName.mat_xbow_gem, g, 0.35);
            setNightEmissive(matByName.mat_xbow_gem, g, 1.50);
        }
    });

    const gripGroup = markNamedPart(makeGroup('xbow_grip_assembly'));
    const gripOffset = makeOffsetGroup(gripGroup, 'xbow_grip_offset', { rot: [-0.26, 0, 0], pos: [0, 0, 0] });
    const gripLatheGeo = makeLatheProfile([
        [0, -0.072 * S],
        [L.rGrip * 1.18, -0.068 * S],
        [L.rGrip * 1.24, -0.048 * S],
        [L.rGrip * 1.02, -0.012 * S],
        [L.rGrip * 1.08, 0.025 * S],
        [L.rGrip * 0.96, 0.068 * S],
        [L.rGrip * 1.14, 0.088 * S],
        [0, 0.092 * S]
    ], 14, [0.92, 1.0, 1.16]);
    gripOffset.add(makeMesh('xbow_pistol_grip', gripLatheGeo, matLeather));
    gripLatheGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface((y) => {
        const t = (y + 0.055 * S) / (0.115 * S);
        return L.rGrip * (1.06 + 0.08 * Math.sin(t * Math.PI));
    }, -0.055 * S, 0.060 * S, { turns: 4.5, width: 0.015 * S, thickness: 0.0045 * S, embed: 0.0015 * S, profile: 'strap' });
    const wrapMesh = makeMesh('xbow_grip_wrap', wrapGeo, matCord);
    wrapMesh.scale.set(0.92, 1.0, 1.16);
    gripOffset.add(wrapMesh);
    wrapGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.094 * S],
        [L.rGrip * 0.92, -0.090 * S],
        [L.rGrip * 1.38, -0.074 * S],
        [L.rGrip * 1.34, -0.060 * S],
        [0, -0.058 * S]
    ], 12, [0.95, 1.0, 1.18]), 0.14);
    gripOffset.add(makeMesh('xbow_grip_pommel', pommelGeo, matBrass));
    pommelGeo.dispose();
    animGroup.add(gripGroup);

    const guardPts = [
        [0.012 * S, 0.058 * S], [0.095 * S, 0.058 * S], [0.105 * S, 0.008 * S],
        [0.078 * S, -0.016 * S], [0.020 * S, -0.012 * S], [0.018 * S, 0.002 * S],
        [0.072 * S, 0.000 * S], [0.088 * S, 0.014 * S], [0.082 * S, 0.044 * S], [0.012 * S, 0.044 * S]
    ];
    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    animGroup.add(markNamedPart(makeMesh('xbow_trigger_guard', trigGuardGeo, matBrass)));
    trigGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.042 * S, 0.054 * S], [0.058 * S, 0.054 * S], [0.052 * S, 0.016 * S], [0.036 * S, 0.014 * S]
    ], 0.011 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S }), 0.12);
    animGroup.add(makeMesh('xbow_trigger_blade', triggerGeo, matSteel));
    triggerGeo.dispose();

    const stockPts = [
        [L.stockRearZ, 0.005 * S],
        [L.stockRearZ + 0.012 * S, 0.120 * S],
        [-0.14 * S, 0.118 * S],
        [-0.03 * S, 0.116 * S],
        [-0.01 * S, 0.062 * S],
        [-0.07 * S, 0.048 * S],
        [-0.18 * S, 0.026 * S],
        [L.stockRearZ + 0.012 * S, 0.000 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, 0.054 * S, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.10);
    const stockMesh = markNamedPart(makeMesh('xbow_buttstock', stockGeo, matWood));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const buttPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.128 * S, 0.024 * S, 0.009 * S, 2, 2.45), 0.14);
    const buttPlate = makeMesh('xbow_buttplate', buttPlateGeo, matBrass);
    buttPlate.position.set(0, 0.060 * S, L.stockRearZ - 0.006 * S);
    animGroup.add(buttPlate);
    buttPlateGeo.dispose();

    const recoilPadGeo = makeRoundedBox(0.048 * S, 0.108 * S, 0.014 * S, 0.006 * S, 2, 2.35);
    const recoilPad = makeMesh('xbow_recoil_pad', recoilPadGeo, matLeather);
    recoilPad.position.set(0, 0.060 * S, L.stockRearZ - 0.019 * S);
    animGroup.add(recoilPad);
    recoilPadGeo.dispose();

    const cheekPadGeo = makeRoundedBox(0.062 * S, 0.032 * S, 0.115 * S, 0.010 * S, 2, 2.4);
    const cheekPad = makeMesh('xbow_cheek_rest', cheekPadGeo, matLeather);
    cheekPad.position.set(0, 0.116 * S, -0.175 * S);
    animGroup.add(cheekPad);
    cheekPadGeo.dispose();

    const tillerLen = L.tillerMaxZ - L.tillerMinZ;
    const tillerCenterZ = (L.tillerMinZ + L.tillerMaxZ) * 0.5;
    const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tillerW * 0.84, L.tillerH * 0.82, tillerLen * 0.96, 0.010 * S, 2, 2.55), 0.12);
    const coreMesh = markNamedPart(makeMesh('xbow_receiver_core', coreGeo, matCore));
    coreMesh.position.set(0, L.tillerY + 0.008 * S, tillerCenterZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tillerW, L.tillerH, tillerLen * 0.86, 0.014 * S, 2, 2.45), 0.10);
    const bodyMesh = markNamedPart(makeMesh('xbow_tiller_body', bodyGeo, matWood));
    bodyMesh.position.set(0, L.tillerY, tillerCenterZ - 0.012 * S);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, tillerLen * 0.96, 0.005 * S, 2, 2.5), 0.14);
    for (const [idx, sx] of [-1, 1].entries()) {
        const rail = makeMesh(`xbow_flight_rail_${idx === 0 ? 'r' : 'l'}`, railGeo, matSteel);
        rail.position.set(sx * 0.022 * S, L.railY - 0.004 * S, tillerCenterZ + 0.005 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const grooveGeo = makeRoundedBox(0.026 * S, 0.012 * S, tillerLen * 0.94, 0.003 * S, 2, 2.4);
    const grooveMesh = makeMesh('xbow_bolt_track', grooveGeo, matCore);
    grooveMesh.position.set(0, L.railY - 0.011 * S, tillerCenterZ + 0.005 * S);
    animGroup.add(grooveMesh);
    grooveGeo.dispose();

    const forendGeo = makeRoundedBox(L.tillerW * 1.12, 0.044 * S, 0.17 * S, 0.014 * S, 2, 2.35);
    const forendMesh = markNamedPart(makeMesh('xbow_forend_grip', forendGeo, matLeather));
    forendMesh.position.set(0, L.forendY, L.forendZ);
    animGroup.add(forendMesh);
    forendGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tillerW * 1.18, L.tillerH * 1.06, 0.020 * S, 0.006 * S, 2, 2.5), 0.14);
    for (const [idx, bz] of [0.165 * S, 0.345 * S].entries()) {
        const band = makeMesh(`xbow_barrel_band_${idx + 1}`, bandGeo, matBrass);
        band.position.set(0, L.tillerY - 0.006 * S, bz);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const panelGeoL = makeRecessedPanel(0.014 * S, 0.044 * S, 0.155 * S, 0.008 * S, 0.005 * S, 0.002 * S, { upAxis: '+x' });
    const panelL = makeMesh('xbow_side_plate_l', panelGeoL, matBrass);
    panelL.position.set(L.tillerW * 0.5 + 0.003 * S, L.tillerY + 0.004 * S, 0.065 * S);
    animGroup.add(panelL);
    panelGeoL.dispose();

    const panelGeoR = makeRecessedPanel(0.014 * S, 0.044 * S, 0.155 * S, 0.008 * S, 0.005 * S, 0.002 * S, { upAxis: '-x' });
    const panelR = makeMesh('xbow_side_plate_r', panelGeoR, matBrass);
    panelR.position.set(-(L.tillerW * 0.5 + 0.003 * S), L.tillerY + 0.004 * S, 0.065 * S);
    animGroup.add(panelR);
    panelGeoR.dispose();

    const emblemMat = makeCanvasDecal('mat_xbow_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.50);
        ctx2d.lineTo(w * 0.78, h * 0.24);
        ctx2d.lineTo(w * 0.66, h * 0.50);
        ctx2d.lineTo(w * 0.78, h * 0.76);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV', w * 0.34, h * 0.62, w * 0.36);
    }, { width: 512, height: 192, roughness: 0.30, metalness: 0.34 });
    mountSurfaceDecal('xbow_side_decal_l', panelL, emblemMat, [0.12 * S, 0.026 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('xbow_side_decal_r', panelR, emblemMat, [0.12 * S, 0.026 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const yokePts = [
        [-0.072 * S, -0.026 * S], [0.072 * S, -0.026 * S],
        [0.088 * S, 0.012 * S], [0.056 * S, 0.036 * S],
        [0.028 * S, 0.036 * S], [0.024 * S, 0.016 * S],
        [-0.024 * S, 0.016 * S], [-0.028 * S, 0.036 * S],
        [-0.056 * S, 0.036 * S], [-0.088 * S, 0.012 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.068 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const yokeMesh = markNamedPart(makeMesh('xbow_prod_yoke', yokeGeo, matBrass));
    yokeMesh.position.set(0, L.tillerY + 0.022 * S, L.yokeZ);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tillerY + 0.008 * S, L.yokeZ + 0.038 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [0.024 * S, -0.010 * S], [0.028 * S, 0.004 * S], [0.018 * S, 0.010 * S], [0, 0.006 * S]
    ], 8), 0.14);
    const coreBezel = makeMesh('xbow_core_bezel', coreBezelGeo, matCore);
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(0, L.tillerY + 0.008 * S, L.yokeZ + 0.032 * S);
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.14);
    corePivot.add(makeMesh('xbow_tension_crystal', gemGeo, matGem, false));
    gemGeo.dispose();

    const stirrupPts = [
        [-0.032 * S, L.tillerY - 0.008 * S, L.yokeZ + 0.018 * S],
        [-0.046 * S, L.tillerY - 0.036 * S, L.yokeZ + 0.072 * S],
        [-0.032 * S, L.tillerY - 0.088 * S, L.yokeZ + 0.092 * S],
        [0, L.tillerY - 0.098 * S, L.yokeZ + 0.096 * S],
        [0.032 * S, L.tillerY - 0.088 * S, L.yokeZ + 0.092 * S],
        [0.046 * S, L.tillerY - 0.036 * S, L.yokeZ + 0.072 * S],
        [0.032 * S, L.tillerY - 0.008 * S, L.yokeZ + 0.018 * S]
    ];
    const stirrupGeo = bakeConvexEdgeHighlight(makeTaperedTube(stirrupPts, 0.0095 * S, 18, 8, { profile: 'round' }), 0.12);
    animGroup.add(markNamedPart(makeMesh('xbow_foot_stirrup', stirrupGeo, matCore)));
    stirrupGeo.dispose();

    const camGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S], [L.rCam, -0.015 * S], [L.rCam, -0.006 * S],
        [L.rCam * 0.72, -0.003 * S], [L.rCam * 0.72, 0.003 * S],
        [L.rCam, 0.006 * S], [L.rCam, 0.015 * S], [0, 0.015 * S]
    ], 12), 0.14);
    const camAxleGeo = makeLatheProfile([
        [0, -0.022 * S], [0.008 * S, -0.022 * S], [0.008 * S, 0.022 * S], [0, 0.022 * S]
    ], 8);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.048 * S, 0.032 * S, 0.005 * S, 2, 2.5), 0.14);

    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const limbPts = [
            [sx * 0.045 * S, L.railY - 0.002 * S, L.yokeZ],
            [sx * (L.halfSpan * 0.36), L.railY - 0.002 * S, L.yokeZ - 0.022 * S],
            [sx * (L.halfSpan * 0.72), L.railY - 0.002 * S, L.yokeZ - 0.088 * S],
            [sx * (L.halfSpan * 0.96), L.railY - 0.002 * S, L.tipZ + 0.018 * S],
            [sx * L.halfSpan, L.railY - 0.002 * S, L.tipZ]
        ];
        const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            limbPts,
            [0.024 * S, 0.021 * S, 0.016 * S, 0.012 * S, 0.010 * S],
            16, 8, { profile: 'rect', aspect: 0.58, normalHint: [0, 1, 0] }
        ), 0.12);
        animGroup.add(markNamedPart(makeMesh(`xbow_prod_limb_${tag}`, limbGeo, matSteel)));
        limbGeo.dispose();

        const limbClamp = makeMesh(`xbow_limb_clamp_${tag}`, clampGeo, matCore);
        limbClamp.position.set(sx * (L.halfSpan * 0.36), L.railY - 0.002 * S, L.yokeZ - 0.022 * S);
        limbClamp.rotation.y = sx * -0.26;
        animGroup.add(limbClamp);

        const cam = makeMesh(`xbow_limb_cam_${tag}`, camGeo, matBrass);
        cam.position.set(sx * L.halfSpan, L.railY - 0.002 * S, L.tipZ);
        animGroup.add(cam);

        const axle = makeMesh(`xbow_cam_axle_${tag}`, camAxleGeo, matCore);
        axle.position.set(sx * L.halfSpan, L.railY - 0.002 * S, L.tipZ);
        animGroup.add(axle);

        makeStrutBetween(
            `xbow_bowstring_${tag}`,
            [sx * L.halfSpan, L.railY, L.tipZ],
            [0, L.railY, L.stringLatchZ],
            0.0038 * S, matCord, { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
        );
    }
    camGeo.dispose();
    camAxleGeo.dispose();
    clampGeo.dispose();

    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.railY, L.stringLatchZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.slideStroke, 0] }
    }));
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.044 * S, 0.006 * S, 2, 2.5), 0.14);
    recoilSlidePivot.add(makeMesh('xbow_string_latch', latchGeo, matBrass));
    latchGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [0.009 * S, -0.014 * S], [0.011 * S, 0.008 * S], [0.007 * S, 0.014 * S], [0, 0.014 * S]
    ], 8), 0.12);
    for (const [idx, sx] of [-1, 1].entries()) {
        const lug = makeMesh(`xbow_charging_lug_${idx === 0 ? 'r' : 'l'}`, lugGeo, matSteel);
        lug.rotation.z = sx * -Math.PI * 0.5;
        lug.position.set(sx * 0.032 * S, 0, 0);
        recoilSlidePivot.add(lug);
    }
    lugGeo.dispose();

    const boltLen = L.muzzleZ - L.stringLatchZ - 0.018 * S;
    const boltShaftGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, boltLen * 0.84], [0, boltLen * 0.84]
    ], 8);
    const boltShaft = markNamedPart(makeMesh('xbow_chambered_bolt_shaft', boltShaftGeo, matWood));
    boltShaft.rotation.x = Math.PI * 0.5;
    boltShaft.position.set(0, L.railY + 0.002 * S, L.stringLatchZ + 0.012 * S);
    animGroup.add(boltShaft);
    boltShaftGeo.dispose();

    const broadheadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.024 * S, -0.015 * S], [0.072 * S, 0], [0.024 * S, 0.015 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.002 * S }), 0.16);
    const broadhead = makeMesh('xbow_chambered_broadhead', broadheadGeo, matSteel);
    broadhead.rotation.y = -Math.PI * 0.5;
    broadhead.position.set(0, L.railY + 0.002 * S, L.stringLatchZ + 0.012 * S + boltLen * 0.82);
    animGroup.add(broadhead);
    broadheadGeo.dispose();

    const vaneGeo = makeBeveledExtrude([
        [0, 0], [0.048 * S, 0], [0.038 * S, 0.016 * S], [0.008 * S, 0.014 * S]
    ], 0.003 * S, 0.001 * S, { axis: 'x' });
    for (const [idx, sx] of [-1, 1].entries()) {
        const vane = makeMesh(`xbow_bolt_vane_${idx === 0 ? 'r' : 'l'}`, vaneGeo, matCord);
        vane.position.set(sx * 0.008 * S, L.railY + 0.004 * S, L.stringLatchZ + 0.016 * S);
        vane.rotation.z = sx * -0.52;
        animGroup.add(vane);
    }
    vaneGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('cocking_lever_pivot', animGroup, [0, L.railY + 0.028 * S, L.magZ - 0.075 * S], {
        role: 'mechanism_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 0] }
    }));
    const leverArmGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, 0, 0], [0, 0.034 * S, -0.055 * S], [0, 0.042 * S, -0.145 * S]
    ], [0.011 * S, 0.009 * S, 0.010 * S], 10, 8, { profile: 'rect', aspect: 0.72 }), 0.14);
    leverPivot.add(makeMesh('xbow_cocking_lever', leverArmGeo, matBrass));
    leverArmGeo.dispose();

    const leverKnobGeo = makeLatheProfile([
        [0, -0.028 * S], [0.012 * S, -0.024 * S], [0.014 * S, 0], [0.012 * S, 0.024 * S], [0, 0.028 * S]
    ], 10);
    const leverKnob = makeMesh('xbow_lever_handle', leverKnobGeo, matLeather);
    leverKnob.rotation.z = Math.PI * 0.5;
    leverKnob.position.set(0, 0.042 * S, -0.148 * S);
    leverPivot.add(leverKnob);
    leverKnobGeo.dispose();

    const feedThroatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.034 * S, 0.12 * S, 0.007 * S, 2, 2.5), 0.12);
    const feedThroat = makeMesh('xbow_mag_throat', feedThroatGeo, matCore);
    feedThroat.position.set(0, L.railY + 0.022 * S, L.magZ);
    animGroup.add(feedThroat);
    feedThroatGeo.dispose();

    if (magazineStyle === 'top_box') {
        const boxW = 0.068 * S;
        const boxH = 0.112 * S;
        const boxD = 0.165 * S;
        const boxY = L.railY + 0.082 * S;
        const hopperGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.010 * S, 2, 2.45), 0.10);
        const hopper = markNamedPart(makeMesh('xbow_box_magazine', hopperGeo, matWood));
        hopper.position.set(0, boxY, L.magZ);
        animGroup.add(hopper);
        hopperGeo.dispose();

        const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW * 1.08, 0.018 * S, boxD * 1.05, 0.006 * S, 2, 2.5), 0.14);
        const magLid = makeMesh('xbow_mag_top_lid', lidGeo, matBrass);
        magLid.position.set(0, boxY + boxH * 0.5 + 0.004 * S, L.magZ);
        animGroup.add(magLid);
        lidGeo.dispose();

        const winGeoL = makeRecessedPanel(0.012 * S, 0.072 * S, 0.118 * S, 0.009 * S, 0.005 * S, 0.002 * S, { upAxis: '+x' });
        const winL = makeMesh('xbow_mag_window_l', winGeoL, matBrass);
        winL.position.set(boxW * 0.5 + 0.002 * S, boxY, L.magZ);
        animGroup.add(winL);
        winGeoL.dispose();

        const winGeoR = makeRecessedPanel(0.012 * S, 0.072 * S, 0.118 * S, 0.009 * S, 0.005 * S, 0.002 * S, { upAxis: '-x' });
        const winR = makeMesh('xbow_mag_window_r', winGeoR, matBrass);
        winR.position.set(-(boxW * 0.5 + 0.002 * S), boxY, L.magZ);
        animGroup.add(winR);
        winGeoR.dispose();

        const stackBoltGeo = makeLatheProfile([
            [0, -0.052 * S], [0.0055 * S, -0.052 * S], [0.0055 * S, 0.052 * S], [0, 0.052 * S]
        ], 6);
        for (let i = 0; i < 4; i++) {
            const by = boxY - 0.024 * S + i * 0.016 * S;
            for (const [idx, sx] of [-1, 1].entries()) {
                const sb = makeMesh(`xbow_mag_bolt_${i}_${idx}`, stackBoltGeo, i === 3 ? matSteel : matCord);
                sb.rotation.x = Math.PI * 0.5;
                sb.position.set(sx * (boxW * 0.5 + 0.002 * S), by, L.magZ);
                animGroup.add(sb);
            }
        }
        stackBoltGeo.dispose();
    } else {
        const drumY = L.railY + 0.088 * S;
        const drumLen = 0.155 * S;
        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -drumLen * 0.5],
            [L.rDrum * 0.92, -drumLen * 0.5],
            [L.rDrum, -drumLen * 0.42],
            [L.rDrum, drumLen * 0.42],
            [L.rDrum * 0.92, drumLen * 0.5],
            [0, drumLen * 0.5]
        ], 16), 0.12);
        const drumMesh = markNamedPart(makeMesh('xbow_drum_magazine', drumGeo, matCore));
        drumMesh.rotation.x = Math.PI * 0.5;
        drumMesh.position.set(0, drumY, L.magZ);
        animGroup.add(drumMesh);
        drumGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.010 * S], [L.rDrum * 1.05, -0.010 * S], [L.rDrum * 1.05, 0.010 * S], [0, 0.010 * S]
        ], 16), 0.14);
        for (const [idx, sz] of [-1, 1].entries()) {
            const cap = makeMesh(`xbow_drum_cap_${idx === 0 ? 'rear' : 'front'}`, capGeo, matBrass);
            cap.rotation.x = Math.PI * 0.5;
            cap.position.set(0, drumY, L.magZ + sz * (drumLen * 0.5 - 0.004 * S));
            animGroup.add(cap);
        }
        capGeo.dispose();

        const tubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -drumLen * 0.46], [0.015 * S, -drumLen * 0.46], [0.015 * S, drumLen * 0.46], [0, drumLen * 0.46]
        ], 8), 0.12);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const tube = makeMesh(`xbow_drum_chamber_${i + 1}`, tubeGeo, i % 2 === 0 ? matSteel : matWood);
            tube.rotation.x = Math.PI * 0.5;
            tube.position.set(Math.cos(ang) * (L.rDrum * 0.78), drumY + Math.sin(ang) * (L.rDrum * 0.78), L.magZ);
            animGroup.add(tube);
        }
        tubeGeo.dispose();

        const dialMat = makeCanvasDecal('mat_xbow_drum_dial', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.fillStyle = pal.core;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            for (let i = 0; i < 6; i++) {
                const a = (i / 6) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.arc(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * h * 0.28, 12, 0, Math.PI * 2);
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('12', cx, cy + 18, w * 0.36);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.32 });
        mountSurfaceDecal('xbow_drum_dial_decal', drumMesh, dialMat, [L.rDrum * 1.68, L.rDrum * 1.68], {
            face: '-z', shape: 'circle', surfaceOffset: 0.011 * S, parent: animGroup
        });
    }

    if (hasOpticSight) {
        const sightY = L.railY + 0.072 * S;
        const archPts = [
            [-0.036 * S, -0.044 * S], [-0.026 * S, -0.044 * S], [-0.022 * S, -0.012 * S],
            [0.022 * S, -0.012 * S], [0.026 * S, -0.044 * S], [0.036 * S, -0.044 * S],
            [0.034 * S, 0.002 * S], [-0.034 * S, 0.002 * S]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.042 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S }), 0.14);
        const sightArch = markNamedPart(makeMesh('xbow_sight_bridge', archGeo, matCore));
        sightArch.position.set(0, sightY - 0.012 * S, L.sightZ);
        animGroup.add(sightArch);
        archGeo.dispose();

        const tubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.048 * S], [L.rLens * 1.24, -0.048 * S], [L.rLens * 1.28, -0.032 * S],
            [L.rLens * 1.06, -0.024 * S], [L.rLens * 1.06, 0.024 * S],
            [L.rLens * 1.28, 0.032 * S], [L.rLens * 1.24, 0.048 * S], [0, 0.048 * S]
        ], 14), 0.14);
        const sightTube = markNamedPart(makeMesh('xbow_optic_housing', tubeGeo, matBrass));
        sightTube.rotation.x = Math.PI * 0.5;
        sightTube.position.set(0, sightY + 0.006 * S, L.sightZ);
        animGroup.add(sightTube);
        tubeGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, -0.003 * S], [L.rLens * 0.96, -0.003 * S], [L.rLens * 0.96, 0.003 * S], [0, 0.003 * S]
        ], 12);
        for (const [idx, sz] of [-1, 1].entries()) {
            const lens = makeMesh(`xbow_optic_lens_${idx === 0 ? 'rear' : 'front'}`, lensGeo, matGlass, false);
            lens.rotation.x = Math.PI * 0.5;
            lens.position.set(0, sightY + 0.006 * S, L.sightZ + sz * 0.046 * S);
            animGroup.add(lens);
        }
        lensGeo.dispose();

        const pipGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        const pip = makeMesh('xbow_optic_reticle_pip', pipGeo, matGem, false);
        pip.position.set(0, sightY + 0.006 * S, L.sightZ + 0.050 * S);
        animGroup.add(pip);
        pipGeo.dispose();

        const turretGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.009 * S, 0.014 * S], [0, 0.014 * S]
        ], 8);
        const turretTop = makeMesh('xbow_optic_turret_top', turretGeo, matSteel);
        turretTop.position.set(0, sightY + 0.025 * S, L.sightZ);
        animGroup.add(turretTop);
        turretGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [si, sx] of [-1, 1].entries()) {
        for (const [zi, rz] of [-0.015 * S, 0.145 * S, 0.385 * S].entries()) {
            const riv = makeMesh(`xbow_rivet_${si === 0 ? 'r' : 'l'}_${zi + 1}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.tillerW * 0.52), L.tillerY + 0.004 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.forendY - 0.018 * S, L.forendZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.railY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railY + 0.058 * S, L.sightZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_xbow_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_xbow_prod', type: 'box', parentNode: animGroup,
        center: [0, L.railY, (L.yokeZ + L.tipZ) * 0.5],
        halfExtents: [L.halfSpan + 0.03 * S, 0.045 * S, (L.yokeZ - L.tipZ) * 0.55 + 0.02 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}