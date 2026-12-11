// Asset: fingerprint_dusting_kit | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'fingerprint_dusting_kit',
    name: 'Fingerprint Dusting Kit',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'investigation_tool'],
    sceneTags: ['detective', 'forensic', 'police', 'mystery', 'clue', 'kit', 'crimescene', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 28, fillRatio: 0.73 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        brushType: { type: 'select', group: 'structure', default: 'standard', options: ['standard', 'deluxe_feather'] },
        powderFill: { type: 'number', group: 'proportion', default: 0.80, min: 0.30, max: 1.0, step: 0.10 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forensic Investigator Kit', values: { rarity: 'rare', accentColor: '', brushType: 'standard', powderFill: 0.80, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Officer Pack', values: { rarity: 'rare', accentColor: '', brushType: 'standard', powderFill: 0.50, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Detective Toolkit', values: { rarity: 'legendary', accentColor: '', brushType: 'deluxe_feather', powderFill: 1.00, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Fluorescent Kit', values: { rarity: 'epic', accentColor: '#00E5FF', brushType: 'deluxe_feather', powderFill: 0.85, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Retro Brass Kit', values: { rarity: 'epic', accentColor: '#D4A24C', brushType: 'standard', powderFill: 0.60, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['magnifying_glass', 'detective_camera', 'police_evidence_marker', 'retro_fingerprint_file'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const brushType = pick(options.brushType, ['standard', 'deluxe_feather'], 'standard');
    const powderFill = clamp(options.powderFill, 0.30, 1.0, 0.80);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, brushType, powderFill, nightMode, scale: S });

    const PALETTES = {
        rare: { jar: '#2E333B', trim: '#2F6FD6', brushWood: '#9C6B3F', powder: '#7A828E' },
        epic: { jar: '#252930', trim: '#D4A24C', brushWood: '#6E4726', powder: '#00E5FF' }, // Fluorescent cyan
        legendary: { jar: '#1B1E22', trim: '#FF3B6B', brushWood: '#5A3A22', powder: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const accentHex = resolveHex(accentColor, pal.trim);
    const powderHex = resolveHex(accentColor, pal.powder);

    const L = strictLayout({
        S,
        jarR: 0.08 * S,
        jarH: 0.11 * S,
        capR: 0.082 * S,
        capH: 0.024 * S,
        brushHandleL: 0.16 * S,
        brushHandleR: 0.012 * S,
        bristleL: 0.046 * S,
        bristleR: 0.022 * S
    });

    // --- Materials ---
    const matJarBody = makeMat('mat_jar_body', 'glass_clear', { color: '#EEF5FB', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.45, side: THREE.FrontSide, depthWrite: false });
    const matJarCap = makeMat('mat_jar_cap', 'metal_hardware', { color: pal.jar, roughness: 0.32, metalness: 0.50 });
    const matBrushHandle = makeMat('mat_brush_handle', 'wood_natural', { color: pal.brushWood, roughness: 0.70, metalness: 0.05, microKind: 'leather' });
    const matFerrule = makeMat('mat_brush_ferrule', 'metal_hardware', { color: accentHex, roughness: 0.25, metalness: 0.55 });
    const matBristles = makeMat('mat_brush_bristles', 'organic_skin', { color: '#3A414A', roughness: 0.85, metalness: 0.0, microKind: 'rubber' });
    const matPowder = makeMat('mat_jar_powder', 'emissive_core', {
        color: powderHex, roughness: 0.90, metalness: 0.02,
        emissive: powderHex, emissiveIntensity: nightMode ? 1.50 : 0.08,
        dayEmissive: powderHex, dayEmissiveIntensity: 0.08, nightEmissive: powderHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const trimG = rHex(applied.accentColor, p.trim);
        const powderG = rHex(applied.accentColor, p.powder);
        if (matByName.mat_jar_cap) matByName.mat_jar_cap.color.set(p.jar);
        if (matByName.mat_brush_handle) matByName.mat_brush_handle.color.set(p.brushWood);
        if (matByName.mat_brush_ferrule) matByName.mat_brush_ferrule.color.set(trimG);
        if (matByName.mat_jar_powder) {
            matByName.mat_jar_powder.color.set(powderG);
            setDayEmissive(matByName.mat_jar_powder, powderG, 0.08);
            setNightEmissive(matByName.mat_jar_powder, powderG, 1.50);
        }
    });

    // --- Geometries & Meshes ---

    // 1. Powder Jar (Base & Body)
    const jarBaseY = 0.005 * S;
    const jarGeo = makeLatheProfile([
        [0, 0], [L.jarR * 0.80, 0], [L.jarR, jarBaseY], 
        [L.jarR, L.jarH * 0.85], [L.jarR * 0.88, L.jarH * 0.95],
        [L.jarR * 0.80, L.jarH], [L.jarR * 0.70, L.jarH],
        [L.jarR * 0.70, L.jarH * 0.92], [0, L.jarH * 0.92]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('powder_jar_body', jarGeo, matJarBody, false)));
    jarGeo.dispose();

    // 2. Dusting Powder (Inside the Jar)
    const powderTopY = jarBaseY + (L.jarH * 0.80 - jarBaseY) * powderFill;
    const powderGeo = makeLatheProfile([
        [0, jarBaseY + 0.002 * S], [L.jarR * 0.92, jarBaseY + 0.002 * S],
        [L.jarR * 0.94, powderTopY * 0.50], [L.jarR * 0.92, powderTopY],
        [0, powderTopY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('powder_jar_contents', powderGeo, matPowder, false)));
    powderGeo.dispose();

    // 3. Jar Cap (Placed directly on top, stylized ridge profile)
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.jarH], [L.capR, L.jarH], [L.capR, L.jarH + L.capH * 0.70],
        [L.capR * 0.92, L.jarH + L.capH], [0, L.jarH + L.capH]
    ], 16));
    animGroup.add(makeMesh('powder_jar_cap', capGeo, matJarCap));
    capGeo.dispose();

    // 4. Stylized Investigation Brush (Lying down next to the jar dynamically or assembled as one loot set)
    // We pivot the brush slightly on the floor next to the jar
    const brushOffset = L.jarR + 0.024 * S;
    const brushAngle = -0.15; // Gentle rotation matching high-level natural offsets

    // Brush Handle (Tapered structural wood)
    const handlePts = [];
    const steps = 6;
    for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const y = u * L.brushHandleL;
        const r = L.brushHandleR * (1.2 - u * 0.4);
        handlePts.push([0, y, 0]); // Created vertically, offset later via grouping or direct translation
    }
    
    // Ferrule (Metallic neck band)
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.brushHandleR * 0.72, 0], [L.brushHandleR * 1.15, 0.004 * S],
        [L.brushHandleR * 1.15, 0.022 * S], [L.brushHandleR * 0.72, 0.026 * S]
    ], 10));
    
    // Bristles (Fluffy or standard depending on brushType)
    const featherFactor = brushType === 'deluxe_feather' ? 1.55 : 1.0;
    const bristleGeo = makeLatheProfile([
        [0, 0], [L.bristleR * 0.45, 0], 
        [L.bristleR * 1.10 * featherFactor, L.bristleL * 0.35],
        [L.bristleR * 1.35 * featherFactor, L.bristleL * 0.75],
        [L.bristleR * 0.80 * featherFactor, L.bristleL * 0.92],
        [0, L.bristleL]
    ], 14);

    // Assembly using Offset Grouping to lay the brush beside the jar
    const brushGroup = new THREE.Group();
    brushGroup.name = 'brush_offset_assembly';
    
    // Layout nodes
    const hMesh = makeMesh('brush_wood_handle', makeLatheProfile([
        [0, 0], [L.brushHandleR * 0.80, 0], [L.brushHandleR, L.brushHandleL * 0.85], [0, L.brushHandleL]
    ], 10), matBrushHandle);
    hMesh.position.y = L.bristleL + 0.02 * S;
    brushGroup.add(hMesh);

    const fMesh = makeMesh('brush_metal_ferrule', ferruleGeo, matFerrule);
    fMesh.position.y = L.bristleL;
    brushGroup.add(fMesh);

    const bMesh = makeMesh('brush_fibers_head', bristleGeo, matBristles);
    brushGroup.add(bMesh);

    // Apply resting tilt and position beside the jar
    brushGroup.position.set(brushOffset, 0.015 * S, 0.01 * S);
    brushGroup.rotation.set(Math.PI * 0.5, 0, brushAngle);
    animGroup.add(brushGroup);

    // Cleanup local geometries
    ferruleGeo.dispose();
    bristleGeo.dispose();

    // 5. Ambient Powdery Spills/Dust Flecks on the ground (Visual storytelling, low vertex count)
    const dustDecalMat = makeMat('mat_dust_spill', 'decal_ui', { color: powderHex, roughness: 0.95, metalness: 0.0, transparent: true, opacity: 0.82 });
    const dustSplatGeo = makeLatheProfile([
        [0, 0.001 * S], [L.jarR * 1.48, 0.001 * S], [L.jarR * 1.50, 0], [0, 0]
    ], 8);
    const dustSplat = makeMesh('ground_powder_dusting', dustSplatGeo, dustDecalMat, false);
    dustSplat.position.set(0.01 * S, 0, 0.01 * S);
    animGroup.add(dustSplat);
    dustSplatGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.jarH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_kit_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}