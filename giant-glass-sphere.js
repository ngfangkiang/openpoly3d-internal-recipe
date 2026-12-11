// Asset: giant_glass_sphere | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 28m Monumental Glass Observatory Sphere
// Features: Stepped octagonal plinth, geodesic meridian/latitude rib cage, interior illuminated astrolabe core, helical spire

export const meta = {
    id: 'giant_glass_sphere',
    name: 'Giant Glass Sphere Conservatory',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'glass_observatory'],
    sceneTags: ['landmark', 'monument', 'sphere', 'glass', 'observatory', 'conservatory', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crystal_brass', options: ['crystal_brass', 'obsidian_cyan', 'emerald_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sphereRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        ribDensity: { type: 'select', group: 'structure', default: 'standard', options: ['minimal', 'standard', 'geodesic'] },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crystal Brass Observatory', values: { colorway: 'crystal_brass', accentColor: '', sphereRatio: 1.0, ribDensity: 'standard', hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Emerald Botanical Dome', values: { colorway: 'emerald_ivory', accentColor: '', sphereRatio: 0.9, ribDensity: 'minimal', hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Geodesic Biosphere', values: { colorway: 'crystal_brass', accentColor: '', sphereRatio: 1.15, ribDensity: 'geodesic', hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Astral Sphere', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', sphereRatio: 1.05, ribDensity: 'geodesic', hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Obsidian Orb', values: { colorway: 'obsidian_cyan', accentColor: '#FF9E2C', sphereRatio: 1.1, ribDensity: 'minimal', hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_plaza_fountain', 'glass_skybridge_span', 'solar_clock_tower', 'botanical_pavilion_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart, mountPivotAtLocal,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crystal_brass', 'obsidian_cyan', 'emerald_ivory'], 'crystal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sphereRatio = clamp(options.sphereRatio, 0.9, 1.15, 1.0);
    const ribDensity = pick(options.ribDensity, ['minimal', 'standard', 'geodesic'], 'standard');
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, sphereRatio, ribDensity, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crystal_brass: { stone: '#EAE4D8', dark: '#4A5260', trim: '#D4A24C', steel: '#B8C4D0', glass: '#8FD3F4', foliage: '#3B8C5A', glow: '#FF9E2C' },
        obsidian_cyan: { stone: '#363E4D', dark: '#20242C', trim: '#B8C4D0', steel: '#6D7A8A', glass: '#7CE4F8', foliage: '#2E6F64', glow: '#00E5FF' },
        emerald_ivory: { stone: '#EFE9DC', dark: '#3E4C47', trim: '#C89B54', steel: '#9BA8A2', glass: '#A2E4D4', foliage: '#479A56', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.crystal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const meridianCount = ribDensity === 'minimal' ? 4 : (ribDensity === 'geodesic' ? 8 : 6);
    const rSphereVal = 9.4 * S * sphereRatio;
    const stepHVal = 0.56 * S;
    const plinthHVal = 1.85 * S;
    const podiumHVal = 2.30 * S;
    const podiumTopYVal = stepHVal + plinthHVal + podiumHVal - 0.14 * S;
    const sphereYVal = podiumTopYVal + rSphereVal * 0.86;
    const crownYVal = sphereYVal + rSphereVal - 0.32 * S;
    const finialHVal = 4.4 * S * sphereRatio;

    const L = strictLayout({
        S,
        rStep: 9.2 * S,
        stepH: stepHVal,
        rPlinth: 8.3 * S,
        plinthH: plinthHVal,
        rPodium: 6.7 * S,
        podiumH: podiumHVal,
        podiumTopY: podiumTopYVal,
        rSphere: rSphereVal,
        sphereY: sphereYVal,
        crownY: crownYVal,
        finialH: finialHVal,
        rCore: 1.55 * S * sphereRatio,
        rBeacon: 0.36 * S,
        meridianCount,
        isGeodesic: ribDensity === 'geodesic'
    });

    const matStone = makeMat('mat_sphere_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
    const matDark = makeMat('mat_sphere_dark', 'stone_mineral', { color: pal.dark, roughness: 0.88, metalness: 0.04 });
    const matTrim = makeMat('mat_sphere_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_sphere_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matFoliage = makeMat('mat_sphere_terrace', 'primary_surface', { color: pal.foliage, roughness: 0.72, metalness: 0.02 });
    const matGlass = makeMat('mat_sphere_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, hdrClearcoat: 0.9, hdrClearcoatRoughness: 0.08,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer', renderOrder: 6
    });
    const matGlow = makeMat('mat_sphere_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crystal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sphere_stone) matByName.mat_sphere_stone.color.set(p.stone);
        if (matByName.mat_sphere_dark) matByName.mat_sphere_dark.color.set(p.dark);
        if (matByName.mat_sphere_trim) matByName.mat_sphere_trim.color.set(p.trim);
        if (matByName.mat_sphere_steel) matByName.mat_sphere_steel.color.set(p.steel);
        if (matByName.mat_sphere_terrace) matByName.mat_sphere_terrace.color.set(p.foliage);
        if (matByName.mat_sphere_glass) matByName.mat_sphere_glass.color.set(p.glass);
        if (matByName.mat_sphere_glow) {
            matByName.mat_sphere_glow.color.set(g);
            setDayEmissive(matByName.mat_sphere_glow, g, 0.42);
            setNightEmissive(matByName.mat_sphere_glow, g, 1.75);
        }
    });

    const latheSeg = lodSeg(24, 16);
    const stepGeo = makeLatheProfile([
        [0, 0], [L.rStep, 0], [L.rStep, L.stepH * 0.85], [L.rStep - 0.18 * S, L.stepH], [0, L.stepH]
    ], latheSeg);
    const baseStep = markNamedPart(makeMesh('sphere_base_step', stepGeo, matStone));
    animGroup.add(baseStep);
    stepGeo.dispose();

    const plinthY0 = L.stepH - 0.04 * S;
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.88], [L.rPlinth - 0.24 * S, L.plinthH], [0, L.plinthH]
    ], latheSeg);
    const plinth = markNamedPart(makeMesh('sphere_plinth_base', plinthGeo, matDark));
    plinth.position.set(0, plinthY0, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const podiumY0 = plinthY0 + L.plinthH - 0.06 * S;
    const podiumGeo = makeLatheProfile([
        [0, 0], [L.rPodium, 0], [L.rPodium * 0.96, L.podiumH * 0.82],
        [L.rPodium * 1.02, L.podiumH * 0.92], [L.rPodium * 0.94, L.podiumH], [0, L.podiumH]
    ], latheSeg);
    const podium = markNamedPart(makeMesh('sphere_cradle_podium', podiumGeo, matStone));
    podium.position.set(0, podiumY0, 0);
    animGroup.add(podium);
    podiumGeo.dispose();

    const cradleRingGeo = new THREE.TorusGeometry(L.rPodium * 0.84, 0.34 * S, 8, lodSeg(32, 18));
    cradleRingGeo.rotateX(Math.PI * 0.5);
    const cradleRing = markNamedPart(makeMesh('sphere_cradle_collar', cradleRingGeo, matTrim));
    cradleRing.position.set(0, L.podiumTopY + 0.16 * S, 0);
    animGroup.add(cradleRing);
    cradleRingGeo.dispose();

    const entryZ = L.rPodium * 0.96;
    const entryPortal = markNamedPart(makeMesh('sphere_entry_portal', makeRecessedPanel(3.4 * S, 2.5 * S, 0.95 * S, 0.34 * S, 0.55 * S, 0.06 * S), matDark));
    entryPortal.position.set(0, podiumY0 + 1.20 * S, entryZ);
    animGroup.add(entryPortal);

    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(4.4 * S, 0.36 * S, 1.65 * S, 0.08 * S, 2, 2.4));
    const entryCanopy = markNamedPart(makeMesh('sphere_entry_canopy', canopyGeo, matTrim));
    entryCanopy.position.set(0, podiumY0 + 2.56 * S, entryZ + 0.34 * S);
    animGroup.add(entryCanopy);
    canopyGeo.dispose();

    const pierGeo = makeRoundedBox(0.68 * S, 2.65 * S, 0.76 * S, 0.08 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const pier = makeMesh(`sphere_entry_pier_${sx > 0 ? 'l' : 'r'}`, pierGeo, matStone);
        pier.position.set(sx * 1.92 * S, podiumY0 + 1.24 * S, entryZ + 0.22 * S);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_sphere_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(74, h * 0.5, 34, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GLASS SPHERE', 132, h * 0.5, w - 160);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('sphere_entry_plaque', entryCanopy, matPlaque, [3.2 * S, 0.82 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.020 * S, parent: animGroup
    });

    const rearAlcove = markNamedPart(makeMesh('sphere_rear_terrace', makeRecessedPanel(3.2 * S, 2.1 * S, 0.85 * S, 0.30 * S, 0.46 * S, 0.06 * S, { face: '-z' }), matDark));
    rearAlcove.position.set(0, podiumY0 + 1.06 * S, -entryZ);
    animGroup.add(rearAlcove);

    const asymMastBase = makeMesh('sphere_asym_sensor_base', makeRoundedBox(1.1 * S, 1.45 * S, 1.1 * S, 0.12 * S, 1, 2.4), matDark);
    asymMastBase.position.set(L.rPodium * 0.92, podiumY0 + 0.72 * S, -L.rPodium * 0.42);
    const asymMast = makeMesh('sphere_asym_sensor_mast', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.14 * S, 5.2 * S], [0, 5.4 * S]], 10), matSteel);
    asymMast.position.set(L.rPodium * 0.92, podiumY0 + 1.38 * S, -L.rPodium * 0.42);
    const asymRing = makeMesh('sphere_asym_sensor_ring', new THREE.TorusGeometry(0.68 * S, 0.08 * S, 8, 18), matTrim);
    asymRing.position.set(L.rPodium * 0.92, podiumY0 + 5.8 * S, -L.rPodium * 0.42);
    asymRing.rotation.set(0.35, 0.5, 0);
    animGroup.add(asymMastBase, asymMast, asymRing);

    const glassGeo = new THREE.SphereGeometry(L.rSphere, lodSeg(32, 18), lodSeg(22, 12));
    const glassSphere = markNamedPart(makeMesh('sphere_glass_shell', glassGeo, matGlass, false));
    glassSphere.position.set(0, L.sphereY, 0);
    animGroup.add(glassSphere);
    glassGeo.dispose();

    const ribTubeR = 0.17 * S;
    const meridianGeo = new THREE.TorusGeometry(L.rSphere + 0.08 * S, ribTubeR, 8, lodSeg(36, 20));
    for (let mi = 0; mi < L.meridianCount; mi++) {
        const ang = (mi / L.meridianCount) * Math.PI;
        const rib = makeMesh(`sphere_meridian_rib_${mi + 1}`, meridianGeo, mi % 2 === 0 ? matTrim : matSteel);
        rib.position.set(0, L.sphereY, 0);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    meridianGeo.dispose();

    const latAnglesDeg = [-36, 0, 38];
    latAnglesDeg.forEach((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const rLat = L.rSphere * Math.cos(rad) + 0.11 * S;
        const yLat = L.sphereY + L.rSphere * Math.sin(rad);
        const tubeR = deg === 0 ? 0.28 * S : 0.18 * S;
        const latGeo = new THREE.TorusGeometry(rLat, tubeR, 8, lodSeg(36, 20));
        latGeo.rotateX(Math.PI * 0.5);
        const ring = markNamedPart(makeMesh(`sphere_latitude_ring_${idx + 1}`, latGeo, deg === 0 ? matTrim : matSteel));
        ring.position.set(0, yLat, 0);
        animGroup.add(ring);
        latGeo.dispose();
    });

    const eqDeckGeo = new THREE.TorusGeometry(L.rSphere + 0.36 * S, 0.14 * S, 8, lodSeg(36, 20));
    eqDeckGeo.rotateX(Math.PI * 0.5);
    const eqDeck = markNamedPart(makeMesh('sphere_equator_gallery', eqDeckGeo, matDark));
    eqDeck.position.set(0, L.sphereY - 0.14 * S, 0);
    animGroup.add(eqDeck);
    eqDeckGeo.dispose();

    if (L.isGeodesic) {
        const lowerRad = (-36 * Math.PI) / 180;
        const upperRad = (38 * Math.PI) / 180;
        const rLow = L.rSphere * Math.cos(lowerRad) + 0.08 * S;
        const yLow = L.sphereY + L.rSphere * Math.sin(lowerRad);
        const rMid = L.rSphere + 0.08 * S;
        const rHigh = L.rSphere * Math.cos(upperRad) + 0.08 * S;
        const yHigh = L.sphereY + L.rSphere * Math.sin(upperRad);
        for (let gi = 0; gi < 4; gi++) {
            const a0 = (gi * Math.PI) * 0.5 + Math.PI * 0.125;
            const a1 = a0 + Math.PI * 0.25;
            makeStrutBetween(
                `sphere_geo_brace_low_${gi + 1}`,
                [Math.cos(a0) * rLow, yLow, Math.sin(a0) * rLow],
                [Math.cos(a1) * rMid, L.sphereY, Math.sin(a1) * rMid],
                0.11 * S, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `sphere_geo_brace_high_${gi + 1}`,
                [Math.cos(a1) * rMid, L.sphereY, Math.sin(a1) * rMid],
                [Math.cos(a0) * rHigh, yHigh, Math.sin(a0) * rHigh],
                0.10 * S, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    const buttressPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.35 * S, 2.2 * S, 1.35 * S, 0.14 * S, 1, 2.4, 0.84));
    const lowerLatRad = (-36 * Math.PI) / 180;
    const rLowLat = L.rSphere * Math.cos(lowerLatRad) + 0.06 * S;
    const yLowLat = L.sphereY + L.rSphere * Math.sin(lowerLatRad);
    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
        const bx = Math.cos(ang) * (L.rPlinth * 0.86);
        const bz = Math.sin(ang) * (L.rPlinth * 0.86);
        const bp = makeMesh(`sphere_buttress_pier_${bi + 1}`, buttressPierGeo, matDark);
        bp.position.set(bx, plinthY0 + L.plinthH + 0.92 * S, bz);
        bp.rotation.y = -ang;
        animGroup.add(bp);
        makeStrutBetween(
            `sphere_buttress_strut_${bi + 1}`,
            [bx, plinthY0 + L.plinthH + 1.85 * S, bz],
            [Math.cos(ang) * rLowLat, yLowLat, Math.sin(ang) * rLowLat],
            [0.28 * S, 0.20 * S], matTrim, { embed: 0.14 * S, radialSeg: 8, parent: animGroup }
        );
    }
    buttressPierGeo.dispose();

    const innerColH = (L.sphereY - L.podiumTopY) - L.rCore * 1.15;
    const innerColGeo = makeLatheProfile([
        [0, 0], [1.65 * S, 0], [1.15 * S, innerColH * 0.45], [0.85 * S, innerColH * 0.88], [1.45 * S, innerColH], [0, innerColH]
    ], 16);
    const innerCol = markNamedPart(makeMesh('sphere_interior_column', innerColGeo, matStone));
    innerCol.position.set(0, L.podiumTopY - 0.12 * S, 0);
    animGroup.add(innerCol);
    innerColGeo.dispose();

    const terrace1Geo = makeLatheProfile([
        [0, 0], [L.rSphere * 0.62, 0], [L.rSphere * 0.60, 0.55 * S], [0, 0.55 * S]
    ], 20);
    const innerTerrace1 = makeMesh('sphere_interior_terrace_low', terrace1Geo, matFoliage);
    innerTerrace1.position.set(0, L.podiumTopY + 0.85 * S, 0);
    const terrace2Geo = makeLatheProfile([
        [0, 0], [L.rSphere * 0.46, 0], [L.rSphere * 0.44, 0.48 * S], [0, 0.48 * S]
    ], 20);
    const innerTerrace2 = makeMesh('sphere_interior_terrace_mid', terrace2Geo, matStone);
    innerTerrace2.position.set(0, L.podiumTopY + 3.2 * S, 0);
    animGroup.add(innerTerrace1, innerTerrace2);
    terrace1Geo.dispose();
    terrace2Geo.dispose();

    const innerRingGeo = new THREE.TorusGeometry(L.rSphere * 0.72, 0.22 * S, 8, lodSeg(28, 16));
    innerRingGeo.rotateX(Math.PI * 0.5);
    const innerRing = makeMesh('sphere_interior_walkway_ring', innerRingGeo, matSteel);
    innerRing.position.set(0, L.sphereY - 2.1 * S, 0);
    animGroup.add(innerRing);
    innerRingGeo.dispose();

    for (let wi = 0; wi < 4; wi++) {
        const ang = (wi * Math.PI) * 0.5;
        makeStrutBetween(
            `sphere_interior_bridge_${wi + 1}`,
            [Math.cos(ang) * 1.15 * S, L.sphereY - 2.1 * S, Math.sin(ang) * 1.15 * S],
            [Math.cos(ang) * (L.rSphere * 0.94), L.sphereY - 2.1 * S, Math.sin(ang) * (L.rSphere * 0.94)],
            0.22 * S, matTrim, { embed: 0.12 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.sphereY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 4, spinAxis: 'y' }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    const coreCrystal = markNamedPart(makeMesh('sphere_core_crystal', coreGeo, matGlow, false));
    corePivot.add(coreCrystal);
    coreGeo.dispose();

    const armRing1Geo = new THREE.TorusGeometry(L.rCore * 1.68, 0.13 * S, 8, 24);
    const armRing1 = makeMesh('sphere_armillary_ring_a', armRing1Geo, matTrim);
    armRing1.rotation.set(Math.PI * 0.28, 0, 0.22);
    const armRing2Geo = new THREE.TorusGeometry(L.rCore * 2.08, 0.11 * S, 8, 24);
    const armRing2 = makeMesh('sphere_armillary_ring_b', armRing2Geo, matSteel);
    armRing2.rotation.set(-Math.PI * 0.32, Math.PI * 0.25, 0);
    corePivot.add(armRing1, armRing2);
    armRing1Geo.dispose();
    armRing2Geo.dispose();

    const crownCollarGeo = makeLatheProfile([
        [0, 0], [2.45 * S, 0], [2.62 * S, 0.42 * S], [1.95 * S, 1.05 * S], [1.75 * S, 1.65 * S], [0, 1.65 * S]
    ], 18);
    const crownCollar = markNamedPart(makeMesh('sphere_crown_oculus', crownCollarGeo, matTrim));
    crownCollar.position.set(0, L.crownY, 0);
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    const finialMastGeo = makeLatheProfile([
        [0, 0], [0.58 * S, 0], [0.36 * S, L.finialH * 0.55], [0.14 * S, L.finialH], [0, L.finialH + 0.18 * S]
    ], 12);
    const finialMast = markNamedPart(makeMesh('sphere_crown_spire', finialMastGeo, matSteel));
    finialMast.position.set(0, L.crownY + 1.48 * S, 0);
    animGroup.add(finialMast);
    finialMastGeo.dispose();

    const helixGeo = wrapRibbonOnSurface((y, t) => (0.66 - 0.42 * t) * S, L.crownY + 1.62 * S, L.crownY + 1.48 * S + L.finialH * 0.82, {
        turns: 2.0, samples: 24, thickness: 0.08 * S, width: 0.18 * S, embed: 0.02 * S
    });
    animGroup.add(markNamedPart(makeMesh('sphere_spire_helix', helixGeo, matTrim)));
    helixGeo.dispose();

    const finGeo = makeRoundedBox(0.24 * S, 1.45 * S, 0.72 * S, 0.05 * S, 1, 2.4, 0.65);
    for (let fi = 0; fi < 4; fi++) {
        const ang = (fi * Math.PI) * 0.5;
        const fin = makeMesh(`sphere_crown_fin_${fi + 1}`, finGeo, matDark);
        fin.position.set(Math.cos(ang) * 1.75 * S, L.crownY + 1.25 * S, Math.sin(ang) * 1.75 * S);
        fin.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const beaconY = L.crownY + 1.48 * S + L.finialH + 0.24 * S;
    const beacon = markNamedPart(makeMesh('sphere_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(0, beaconY, 0);
    animGroup.add(beacon);

    const bollardGeo = makeRoundedBox(0.46 * S, 0.96 * S, 0.46 * S, 0.07 * S, 1, 2.5);
    for (let pi = 0; pi < 4; pi++) {
        const ang = (pi * Math.PI) * 0.5 + Math.PI * 0.125;
        const bol = makeMesh(`sphere_plinth_bollard_${pi + 1}`, bollardGeo, matTrim);
        bol.position.set(Math.cos(ang) * (L.rPlinth * 0.92), plinthY0 + L.plinthH + 0.44 * S, Math.sin(ang) * (L.rPlinth * 0.92));
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    const eqLightGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
    for (let ei = 0; ei < 4; ei++) {
        const ang = (ei * Math.PI) * 0.5;
        const eqLight = makeMesh(`sphere_equator_lamp_${ei + 1}`, eqLightGeo, matGlow, false);
        eqLight.position.set(Math.cos(ang) * (L.rSphere + 0.46 * S), L.sphereY, Math.sin(ang) * (L.rSphere + 0.46 * S));
        animGroup.add(eqLight);
    }
    eqLightGeo.dispose();

    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.62 * S, 0.92 * S, 0.62 * S, 0.08 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        for (const [idx, [fx, fz]] of [[-0.78, 0.78], [0.78, 0.78], [-0.78, -0.78], [0.78, -0.78]].entries()) {
            const post = makeMesh(`sphere_floodlight_${idx + 1}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.05 * S });
            animGroup.add(post);
            const lens = makeMesh(`sphere_flood_lens_${idx + 1}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.54 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, podiumY0, entryZ + 0.85 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, beaconY + L.rBeacon + 0.25 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([baseStep, plinth, podium], { name: 'col_sphere_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(glassSphere, { name: 'col_sphere_dome', type: 'sphere', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'auto-bottom', rigMetrics: {}
    });
}