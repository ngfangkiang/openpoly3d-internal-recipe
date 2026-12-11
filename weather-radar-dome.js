// Asset: weather_radar_dome | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'weather_radar_dome',
    name: 'Weather Radar Dome',
    pack: 'weather_sky_vfx_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['weather_station', 'scientific_landmark', 'radar_array'],
    sceneTags: ['radar', 'weather', 'dome', 'meteorology', 'landmark', 'station'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clean_white', options: ['clean_white', 'safety_orange', 'desert_beige'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeDiameter: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        towerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        hasGantryRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meteorological Radar Dome', values: { colorway: 'clean_white', accentColor: '', domeDiameter: 1.0, towerHeight: 1.0, hasGantryRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mobile Radar', values: { colorway: 'safety_orange', accentColor: '', domeDiameter: 0.85, towerHeight: 0.8, hasGantryRig: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Strategic Weather Observatory', values: { colorway: 'clean_white', accentColor: '', domeDiameter: 1.2, towerHeight: 1.3, hasGantryRig: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Active Storm Beacon', values: { colorway: 'safety_orange', accentColor: '#FF3B6B', domeDiameter: 1.0, towerHeight: 1.1, hasGantryRig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Research Station', values: { colorway: 'desert_beige', accentColor: '#FF9E2C', domeDiameter: 1.05, towerHeight: 1.0, hasGantryRig: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['weather_satellite_dish', 'storm_vfx_emitter', 'lightning_lightning_rod', 'cozy_observatory_cabin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clean_white', 'safety_orange', 'desert_beige'], 'clean_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeDiameter = clamp(options.domeDiameter, 0.85, 1.2, 1.0);
    const towerHeight = clamp(options.towerHeight, 0.8, 1.3, 1.0);
    const hasGantryRig = options.hasGantryRig !== undefined ? Boolean(options.hasGantryRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, domeDiameter, towerHeight, hasGantryRig, nightMode, scale: S });

    const PALETTES = {
        clean_white: { structure: '#EEEEEE', trim: '#2F6FD6', base: '#525964', glow: '#00E5FF' },
        safety_orange: { structure: '#C93B4B', trim: '#FFF6E5', base: '#3A414A', glow: '#FF3B6B' },
        desert_beige: { structure: '#E2C285', trim: '#8E6B3E', base: '#4A3A2E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clean_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 8.4 * S, baseH: 1.2 * S,
        towerW: 4.8 * S, towerH: 14.5 * S * towerHeight,
        gantryW: 6.8 * S, gantryH: 0.6 * S,
        domeR: 3.2 * S * domeDiameter, domeH: 5.6 * S * domeDiameter
    });

    // Materials setup with 5-Tier PBR Ladder Compliance
    const matStruct = makeMat('mat_radar_structure', 'stone_mineral', { color: pal.structure, roughness: 0.46, metalness: 0.04 });
    const matTrim = makeMat('mat_radar_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matBase = makeMat('mat_radar_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.05 });
    const matGlow = makeMat('mat_radar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clean_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_structure) matByName.mat_radar_structure.color.set(p.structure);
        if (matByName.mat_radar_trim) matByName.mat_radar_trim.color.set(p.trim);
        if (matByName.mat_radar_base) matByName.mat_radar_base.color.set(p.base);
        if (matByName.mat_radar_glow) {
            matByName.mat_radar_glow.color.set(g);
            setDayEmissive(matByName.mat_radar_glow, g, 0.25);
            setNightEmissive(matByName.mat_radar_glow, g, 1.85);
        }
    });

    // Bottom Support / Foundation Step
    const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseW, 0.18 * S, 2, 2.5);
    const plinth = markNamedPart(makeMesh('radar_foundation_base', plinthGeo, matBase));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    // Central Pillar / Tower Shaft
    const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerW, 0.24 * S, 3, 2.5));
    const tower = markNamedPart(makeMesh('radar_observation_tower', towerGeo, matStruct));
    tower.position.set(0, L.baseH + L.towerH * 0.5 - 0.02 * S, 0);
    animGroup.add(tower);
    towerGeo.dispose();

    // Tower Recessed Server Bays / Panels
    for (const [pi, px, pz, ry] of [
        [1, 0, L.towerW * 0.5 - 0.02 * S, 0],
        [2, 0, -L.towerW * 0.5 + 0.02 * S, Math.PI],
        [3, L.towerW * 0.5 - 0.02 * S, 0, Math.PI * 0.5],
        [4, -L.towerW * 0.5 + 0.02 * S, 0, -Math.PI * 0.5]
    ]) {
        const pnlGeo = makeRecessedPanel(L.towerW * 0.44, L.towerH * 0.65, 0.12 * S, 0.06 * S, 0.08 * S, 0.02 * S);
        const pnl = makeMesh(`radar_panel_recessed_${pi}`, pnlGeo, matBase);
        pnl.position.set(px, L.baseH + L.towerH * 0.46, pz);
        pnl.rotation.y = ry;
        animGroup.add(pnl);
        pnlGeo.dispose();
    }

    // Top Platform / Gantry Scaffold Deck
    const gantryGeo = makeRoundedBox(L.gantryW, L.gantryH, L.gantryW, 0.12 * S, 2, 2.5);
    const gantry = markNamedPart(makeMesh('radar_gantry_platform', gantryGeo, matBase));
    gantry.position.set(0, L.baseH + L.towerH - 0.04 * S + L.gantryH * 0.5, 0);
    animGroup.add(gantry);
    gantryGeo.dispose();

    if (hasGantryRig) {
        // Gantry Safety Railings
        const railH = 0.85 * S;
        const rPostGeo = makeRoundedBox(0.12 * S, railH, 0.12 * S, 0.02 * S, 1, 1.5);
        const railLength = L.gantryW - 0.28 * S;

        for (const [rx, rz] of [
            [-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]
        ]) {
            const rxVal = rx * L.gantryW;
            const rzVal = rz * L.gantryW;

            const post = makeMesh(`radar_gantry_post_${rx}_${rz}`, rPostGeo, matTrim);
            post.position.set(rxVal, L.baseH + L.towerH + L.gantryH + railH * 0.5, rzVal);
            animGroup.add(post);
        }
        rPostGeo.dispose();
    }

    // Geodesic Dome Shell (Faceted to represent a Radome structural design)
    const domeBaseY = L.baseH + L.towerH + L.gantryH - 0.06 * S;
    const domeSegmentGeo = makeFaceted(new THREE.SphereGeometry(L.domeR, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55));
    const dome = markNamedPart(makeMesh('radar_dome_shell', domeSegmentGeo, matStruct));
    dome.position.set(0, domeBaseY, 0);
    animGroup.add(dome);
    domeSegmentGeo.dispose();

    // External Radome Seams & Support Rings
    const ringGeo = makeRoundedBox(L.domeR * 2.05, 0.14 * S, L.domeR * 2.05, 0.04 * S, 1, 2.5);
    const ringY = domeBaseY + L.domeR * 0.32;
    const ring = makeMesh('radar_dome_seam_ring', ringGeo, matTrim);
    ring.position.set(0, ringY, 0);
    animGroup.add(ring);
    ringGeo.dispose();

    // Red Aviation Warning Lights (Top of Dome)
    const warningLightGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
    const warnLight = makeMesh('radar_aviation_warning_light', warningLightGeo, matGlow, false);
    warnLight.position.set(0, domeBaseY + L.domeR + 0.12 * S, 0);
    animGroup.add(warnLight);
    warningLightGeo.dispose();

    // Auxiliary Weather Sensors & Antennas (Mounted on side of Gantry Deck)
    const antStemGeo = makeRoundedBox(0.08 * S, 1.45 * S, 0.08 * S, 0.02 * S, 1, 1.5);
    const antBaseGeo = makeRoundedBox(0.35 * S, 0.42 * S, 0.35 * S, 0.04 * S, 1, 2.0);

    for (const [ax, az, rx, rz] of [
        [-L.gantryW * 0.42, L.gantryW * 0.42, -0.42, 0.42],
        [L.gantryW * 0.42, -L.gantryW * 0.42, 0.42, -0.42]
    ]) {
        const abase = makeMesh(`radar_antenna_base_${rx}_${rz}`, antBaseGeo, matTrim);
        abase.position.set(ax, L.baseH + L.towerH + L.gantryH + 0.21 * S, az);
        animGroup.add(abase);

        const astem = makeMesh(`radar_antenna_stem_${rx}_${rz}`, antStemGeo, matTrim);
        astem.position.set(ax, L.baseH + L.towerH + L.gantryH + 0.42 * S + 0.725 * S, az);
        animGroup.add(astem);

        const capIndicator = makeMesh(`radar_antenna_indicator_${rx}_${rz}`, new THREE.SphereGeometry(0.12 * S, 6, 6), matGlow, false);
        capIndicator.position.set(ax, L.baseH + L.towerH + L.gantryH + 0.42 * S + 1.45 * S, az);
        animGroup.add(capIndicator);
    }
    antStemGeo.dispose(); antBaseGeo.dispose();

    // Standard Sockets and Colliders for Interactive/Dynamic Use cases
    addSocket('maintenance_access', animGroup, [0, L.baseH, L.towerW * 0.5 + 0.45 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('weather_vfx_anchor', animGroup, [0, domeBaseY + L.domeR + 0.42 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_radar_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}