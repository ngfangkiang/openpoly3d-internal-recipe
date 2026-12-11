// Asset: sleeping_pad | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'sleeping_pad',
    name: 'Sleeping Pad',
    pack: 'camping_outdoor',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['surface_placement'],
    sceneTags: ['camping', 'sleeping', 'bedroll', 'pad', 'outdoor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_green', options: ['forest_green', 'sunset_orange', 'midnight_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        thickness: { type: 'number', group: 'proportion', default: 0.05, min: 0.03, max: 0.08, step: 0.01 },
        ribCount: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 2 },
        hasValveNozzle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Sleeping Pad', values: { colorway: 'forest_green', accentColor: '', thickness: 0.05, ribCount: 12, hasValveNozzle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ultralight Minimal Pad', values: { colorway: 'sunset_orange', accentColor: '', thickness: 0.03, ribCount: 8, hasValveNozzle: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Expedition Premium Pad', values: { colorway: 'midnight_blue', accentColor: '', thickness: 0.08, ribCount: 16, hasValveNozzle: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Beacon Pad', values: { colorway: 'midnight_blue', accentColor: '#00E5FF', thickness: 0.06, ribCount: 12, hasValveNozzle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cozy Solstice Bedroll', values: { colorway: 'sunset_orange', accentColor: '#FF9E2C', thickness: 0.05, ribCount: 10, hasValveNozzle: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'stylized_treasure_chest', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_green', 'sunset_orange', 'midnight_blue'], 'forest_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const thickness = clamp(options.thickness, 0.03, 0.08, 0.05);
    const ribCount = clamp(options.ribCount, 8, 16, 12);
    const hasValveNozzle = options.hasValveNozzle !== undefined ? Boolean(options.hasValveNozzle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, thickness, ribCount, hasValveNozzle, nightMode, scale: S });

    const PALETTES = {
        forest_green: { base: '#2E6F40', ribs: '#3B8C5A', strap: '#5A3A22', hardware: '#B8C4D0', glow: '#FF9E2C' },
        sunset_orange: { base: '#C93B4B', ribs: '#E2C285', strap: '#2E333B', hardware: '#D4A24C', glow: '#FF3B6B' },
        midnight_blue: { base: '#2F6FD6', ribs: '#FFF6E5', strap: '#525964', hardware: '#B8C4D0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_green;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padW: 0.65 * S,
        padL: 1.55 * S,
        padH: thickness * S,
        pillowH: (thickness * 2.2) * S,
        pillowL: 0.28 * S,
        strapW: 0.035 * S,
        strapThick: 0.008 * S,
        nozzleR: 0.024 * S,
        nozzleH: 0.042 * S
    });

    const matBase = makeMat('mat_pad_base', 'primary_surface', { color: pal.base, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matRibs = makeMat('mat_pad_ribs', 'secondary_trim', { color: pal.ribs, roughness: 0.80, metalness: 0.04, microKind: 'cloth_fold' });
    const matStrap = makeMat('mat_pad_strap', 'cloth_accent', { color: pal.strap, roughness: 0.44, metalness: 0.02, microKind: 'leather' });
    const matHardware = makeMat('mat_pad_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_base) matByName.mat_pad_base.color.set(p.base);
        if (matByName.mat_pad_ribs) matByName.mat_pad_ribs.color.set(p.ribs);
        if (matByName.mat_pad_strap) matByName.mat_pad_strap.color.set(p.strap);
        if (matByName.mat_pad_hardware) matByName.mat_pad_hardware.color.set(p.hardware);
        if (matByName.mat_pad_glow) {
            matByName.mat_pad_glow.color.set(g);
            setDayEmissive(matByName.mat_pad_glow, g, 0.15);
            setNightEmissive(matByName.mat_pad_glow, g, 1.80);
        }
    });

    // 1. Base Pad Structure
    const padBaseGeo = makeRoundedBox(L.padW, L.padH, L.padL, 0.018 * S, 2, 2.5);
    const padBaseMesh = markNamedPart(makeMesh('pad_base', padBaseGeo, matBase));
    padBaseMesh.position.set(0, L.padH * 0.5, 0);
    animGroup.add(padBaseMesh);

    // 2. Ribs/Baffles (Procedural Air Chambers)
    const activeLength = L.padL - L.pillowL - 0.08 * S;
    const startZ = -L.padL * 0.5 + L.pillowL + 0.04 * S;
    const stepZ = activeLength / (ribCount - 1);
    const ribW = L.padW * 0.94;
    const ribH = L.padH * 1.15;
    const ribL = stepZ * 0.72;

    for (let i = 0; i < ribCount; i++) {
        const rz = startZ + i * stepZ;
        const ribGeo = makeRoundedBox(ribW, ribH, ribL, 0.008 * S, 2, 2.3);
        const ribMesh = makeMesh(`pad_rib_${i}`, ribGeo, matRibs);
        ribMesh.position.set(0, L.padH * 0.52, rz);
        animGroup.add(ribMesh);
    }

    // 3. Built-In Roll/Pillow section (at back end -Z)
    const pillowZ = -L.padL * 0.5 + L.pillowL * 0.46;
    const pillowGeo = makeRoundedBox(L.padW * 0.98, L.pillowH, L.pillowL * 0.92, 0.024 * S, 2, 2.6);
    const pillowMesh = markNamedPart(makeMesh('pad_pillow', pillowGeo, matBase));
    pillowMesh.position.set(0, L.pillowH * 0.48, pillowZ);
    animGroup.add(pillowMesh);

    // Minor decorative ribs on the pillow
    for (const pzOffset of [-0.04 * S, 0.04 * S]) {
        const pRibGeo = makeRoundedBox(L.padW * 0.88, L.pillowH * 1.05, 0.022 * S, 0.006 * S, 1, 2.5);
        const pRibMesh = makeMesh(`pad_pillow_rib_${pzOffset > 0 ? 'f' : 'b'}`, pRibGeo, matRibs);
        pRibMesh.position.set(0, L.pillowH * 0.48, pillowZ + pzOffset);
        animGroup.add(pRibMesh);
    }

    // 4. Heavy Utility Compression Straps and Buckles
    const strapZPositions = [L.padL * 0.22, L.padL * 0.42];
    for (const [idx, sz] of strapZPositions.entries()) {
        const strapTag = idx === 0 ? 'fwd' : 'aft';
        
        // Wrap strap around the pad
        const sW = L.padW + 0.008 * S;
        const sH = L.padH + 0.008 * S;
        const wrapGeo = makeRoundedBox(sW, sH, L.strapW, 0.012 * S, 1, 2.5);
        const strapMesh = makeMesh(`pad_strap_${strapTag}`, wrapGeo, matStrap);
        strapMesh.position.set(0, L.padH * 0.5, sz);
        animGroup.add(strapMesh);

        // Heavy visual quick-release buckle (placed off-center on top-right)
        const buckleW = L.strapW * 1.62;
        const buckleH = L.padH * 0.45;
        const buckleL = L.strapW * 1.35;
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(buckleW, buckleH, buckleL, 0.005 * S, 2, 2.5));
        const buckleMesh = makeMesh(`pad_buckle_${strapTag}`, buckleGeo, matHardware);
        buckleMesh.position.set(L.padW * 0.35, L.padH + buckleH * 0.35, sz);
        animGroup.add(buckleMesh);
    }

    // 5. High-Tech Inflatable Valve Nozzle
    if (hasValveNozzle) {
        const valvePivot = makeOffsetGroup(animGroup, 'pad_valve_nozzle_offset', {
            pos: [-L.padW * 0.38, L.padH * 0.72, pillowZ - L.pillowL * 0.22],
            rot: [0.38, 0, -0.42]
        });

        // Valve base/stem
        const stemGeo = makeLatheProfile([
            [0.008 * S, 0], [L.nozzleR * 0.8, 0.015 * S], [L.nozzleR * 0.62, L.nozzleH * 0.88], [0, L.nozzleH * 0.88]
        ], 12);
        const stemMesh = makeMesh('pad_valve_stem', stemGeo, matHardware);
        
        // Valve rotating cap / glowing core
        const capGeo = makeLatheProfile([
            [L.nozzleR * 0.6, 0], [L.nozzleR, 0.008 * S], [L.nozzleR * 0.82, 0.018 * S], [0, 0.018 * S]
        ], 12);
        const capMesh = makeMesh('pad_valve_cap', capGeo, matBase);
        capMesh.position.set(0, L.nozzleH * 0.85, 0);

        // Core optical glow element
        const glowSphere = makeMesh('pad_valve_glow', new THREE.SphereGeometry(L.nozzleR * 0.42, 8, 6), matGlow, false);
        glowSphere.position.set(0, L.nozzleH * 0.98, 0);

        valvePivot.add(stemMesh, capMesh, glowSphere);
        stemGeo.dispose();
        capGeo.dispose();
    }

    // Sockets and Colliders
    addSocket('surface_center', animGroup, [0, L.padH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_sleeping_pad_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}