// Asset: accordion_bellows | Pack: steampunk | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'accordion_bellows',
    name: 'Accordion Pneumatic Bellows',
    pack: 'steampunk',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.55,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['pneumatic_bellows', 'pipe_ports', 'customizable_colorway', 'steam_power'],
    sceneTags: ['pneumatic', 'bellows', 'steampunk', 'factory', 'prop', 'machinery', 'air_pump'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    socketDescriptions: {
        port_outlet: 'Pneumatic output port at the front nozzle',
        top_stack: 'Stacking socket on the top wooden frame'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'steampunk_brass',
            options: ['steampunk_brass', 'industrial_steel', 'vintage_leather']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        bellowsLength: {
            type: 'number',
            group: 'proportion',
            default: 0.84,
            min: 0.65,
            max: 1.15,
            step: 0.05
        },
        foldCount: {
            type: 'number',
            group: 'structure',
            default: 8,
            min: 6,
            max: 12,
            step: 1
        },
        compressionAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 0.85,
            step: 0.05
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.75,
            max: 1.35,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Steampunk Brass Bellows',
            values: { colorway: 'steampunk_brass', accentColor: '', bellowsLength: 0.84, foldCount: 8, compressionAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Steel Air Pump',
            values: { colorway: 'industrial_steel', accentColor: '', bellowsLength: 0.65, foldCount: 6, compressionAmount: 0.50, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Triple-Chamber Bellows',
            values: { colorway: 'vintage_leather', accentColor: '', bellowsLength: 1.15, foldCount: 12, compressionAmount: 0.10, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Glowing Pressure Chamber',
            values: { colorway: 'steampunk_brass', accentColor: '#00E5FF', bellowsLength: 0.90, foldCount: 9, compressionAmount: 0.35, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Compressed Copper Intake',
            values: { colorway: 'steampunk_brass', accentColor: '#FF9E2C', bellowsLength: 0.80, foldCount: 7, compressionAmount: 0.75, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'golden_steam_turbine_gear',
        'wall_mounted_torch',
        'wooden_dungeon_crate',
        'dungeon_iron_key'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steampunk_brass', 'industrial_steel', 'vintage_leather'], 'steampunk_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellowsLength = clamp(options.bellowsLength, 0.65, 1.15, 0.84);
    const foldCount = clampInt(options.foldCount, 6, 12, 8);
    const compressionAmount = clamp(options.compressionAmount, 0.0, 0.85, 0.0);
    const nightMode = Boolean(options.nightMode);
    const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({
        colorway, accentColor, bellowsLength, foldCount, compressionAmount, nightMode, scale: scaleVal
    });

    const PALETTES = {
        steampunk_brass:  { wood: '#6E4726', leather: '#C93B4B', metal: '#D4A24C', trim: '#3A414A', glow: '#FF9E2C' },
        industrial_steel: { wood: '#5A3A22', leather: '#525964', metal: '#B8C4D0', trim: '#2E333B', glow: '#00E5FF' },
        vintage_leather:  { wood: '#9C6B3F', leather: '#5A3A22', metal: '#E6B84C', trim: '#4A3A2E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.steampunk_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = scaleVal;
    const endCapW = 0.52 * S;
    const endCapH = 0.52 * S;
    const endCapD = 0.06 * S;
    const maxBellowsLen = bellowsLength * S;
    const currentBellowsLen = maxBellowsLen * (1.0 - compressionAmount);
    const L = strictLayout({ S, endCapW, endCapH, endCapD, maxBellowsLen, currentBellowsLen });

    const matWood = makeMat('mat_bellows_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04 });
    const matLeather = makeMat('mat_bellows_leather', 'organic_skin', { color: pal.leather, roughness: 0.82, metalness: 0.01, microKind: 'leather' });
    const matMetal = makeMat('mat_bellows_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92 });
    const matTrim = makeMat('mat_bellows_trim', 'metal_hardware', { color: pal.trim, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_bellows_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steampunk_brass;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bellows_wood) matByName.mat_bellows_wood.color.set(p.wood);
        if (matByName.mat_bellows_leather) matByName.mat_bellows_leather.color.set(p.leather);
        if (matByName.mat_bellows_metal) matByName.mat_bellows_metal.color.set(p.metal);
        if (matByName.mat_bellows_trim) matByName.mat_bellows_trim.color.set(p.trim);
        if (matByName.mat_bellows_glow) {
            matByName.mat_bellows_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bellows_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_bellows_glow, gHex, 1.45);
        }
    });

    // 1. Base / Anchor Support Plinth
    const plinthW = L.endCapW * 1.15;
    const plinthH = 0.08 * S;
    const plinthD = L.maxBellowsLen + L.endCapD * 2.5;
    const basePlinth = markNamedPart(makeMesh('bellows_plinth', makeRoundedBox(plinthW, plinthH, plinthD, 0.02 * S, 2, 2.5), matWood));
    basePlinth.position.set(0, plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    // 2. Rigid Stationary Rear End-Cap Assembly
    const rearOffsetZ = -L.currentBellowsLen * 0.5;
    const rearCap = markNamedPart(makeMesh('bellows_rear_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.endCapW, L.endCapH, L.endCapD, 0.02 * S, 2, 2.2)), matWood));
    rearCap.position.set(0, plinthH + L.endCapH * 0.5, rearOffsetZ - L.endCapD * 0.5);
    animGroup.add(rearCap);

    // Rear metal reinforcing brackets
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, L.endCapH + 0.01 * S, 0.012 * S, 0.005 * S, 1, 2.2));
    for (const sx of [-1, 1]) {
        const br = makeMesh(`bellows_rear_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matMetal);
        br.position.set(sx * (L.endCapW * 0.42), L.endCapH * 0.5, -L.endCapD * 0.5 - 0.002 * S);
        rearCap.add(br);
    }
    bracketGeo.dispose();

    // 3. Moveable Front End-Cap Pivot & Offset (Dynamic Compression Hinge)
    const frontPivot = markNamedPart(mountPivotAtLocal('bellows_front_pivot', animGroup, [0, plinthH + L.endCapH * 0.5, L.currentBellowsLen * 0.5], {
        role: 'bellows_intake',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsMeters: { z: [-L.maxBellowsLen * 0.8, 0] },
        defaultOpenRatio: compressionAmount
    }));

    const frontOffset = makeOffsetGroup(frontPivot, 'front_compress_offset', { pos: [0, 0, L.endCapD * 0.5] });
    const frontCap = markNamedPart(makeMesh('bellows_front_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.endCapW, L.endCapH, L.endCapD, 0.02 * S, 2, 2.2)), matWood));
    frontOffset.add(frontCap);

    // Front structural handle
    const handleGeo = makeLatheProfile([[0.015 * S, 0], [0.035 * S, 0], [0.035 * S, 0.02 * S], [0.022 * S, 0.02 * S], [0.022 * S, 0.12 * S], [0.015 * S, 0.12 * S]], 12);
    handleGeo.rotateX(Math.PI * 0.5);
    const handleBar = makeMesh('bellows_handle', handleGeo, matMetal);
    handleBar.position.set(0, L.endCapH * 0.44, L.endCapD * 0.5 + 0.04 * S);
    frontCap.add(handleBar);
    handleGeo.dispose();

    // 4. Procedural Bellows Folds Construction
    const foldSegmentCount = foldCount * 2;
    const segmentLength = L.currentBellowsLen / foldSegmentCount;
    const maxFoldOuterSize = L.endCapW * 0.96;
    const minFoldInnerSize = L.endCapW * 0.74;

    for (let i = 0; i < foldSegmentCount; i++) {
        const zPos = -L.currentBellowsLen * 0.5 + (i + 0.5) * segmentLength;
        const isOuterEdge = (i % 2 === 0);
        
        const currentOuter = isOuterEdge ? maxFoldOuterSize : minFoldInnerSize;
        const currentInner = isOuterEdge ? minFoldInnerSize : maxFoldOuterSize;

        // Custom hollow pyramid transition fold
        const foldGeo = makeBeveledExtrude([
            [-currentOuter * 0.5, currentOuter * 0.5],
            [currentOuter * 0.5, currentOuter * 0.5],
            [currentInner * 0.5, -currentInner * 0.5],
            [-currentInner * 0.5, -currentInner * 0.5]
        ], segmentLength * 1.02, 0.008 * S, { axis: 'z', bevelSegments: 1 });

        const foldMesh = makeMesh(`bellows_fold_${i + 1}`, foldGeo, matLeather);
        foldMesh.position.set(0, plinthH + L.endCapH * 0.5, zPos);
        animGroup.add(foldMesh);
    }

    // 5. Pneumatic Nozzle and Air Outlet
    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.08 * S, 0], [0.06 * S, 0.08 * S], [0.04 * S, 0.16 * S], [0.03 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const nozzle = markNamedPart(makeMesh('bellows_nozzle', nozzleGeo, matMetal));
    nozzle.position.set(0, 0, L.endCapD * 0.5 + 0.09 * S);
    frontCap.add(nozzle);
    nozzleGeo.dispose();

    // 6. Steampunk Details (Gauges, Rivets, & Light indicators)
    const matSteampunkGauge = makeCanvasDecal('mat_bellows_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.32); ctx2d.stroke();
    }, { width: 128, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });

    mountSurfaceDecal('bellows_pressure_gauge', rearCap, matSteampunkGauge, [0.18 * S, 0.18 * S], {
        face: '+z', offsetUV: [-0.12 * S, 0.14 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const indicatorBeacon = makeMesh('bellows_indicator_light', new THREE.SphereGeometry(0.04 * S, 8, 6), matGlow, false);
    indicatorBeacon.position.set(0.14 * S, L.endCapH * 0.38, L.endCapD * 0.5 + 0.01 * S);
    rearCap.add(indicatorBeacon);

    // End-cap corner trim studs
    const studGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`bellows_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 'u' : 'd'}`, studGeo, matTrim);
            stud.position.set(sx * (L.endCapW * 0.40), sy * (L.endCapH * 0.40), L.endCapD * 0.5 + 0.005 * S);
            frontCap.add(stud);
        }
    }
    studGeo.dispose();

    // Sockets for layout attachments
    addSocket('port_outlet', frontOffset, [0, 0, L.endCapD * 0.5 + 0.19 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', rearCap, [0, L.endCapH * 0.5 + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Colliders
    addAutoCollider(animGroup, { name: 'col_bellows_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}