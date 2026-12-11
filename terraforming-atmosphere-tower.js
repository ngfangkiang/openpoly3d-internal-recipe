// Asset: terraforming_atmosphere_tower | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama
// Monumental 24–34m sci-fi terraforming atmosphere processor with asymmetric cryo-silo & telemetry mast

export const meta = {
    id: 'terraforming_atmosphere_tower',
    name: 'Terraforming Atmosphere Tower',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'atmosphere_processor'],
    sceneTags: ['scifi', 'space', 'terraforming', 'tower', 'landmark', 'colony', 'reactor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'colony_white', options: ['colony_white', 'orbital_slate', 'martian_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Colony White O2 Spire',
            values: { colorway: 'colony_white', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Condenser',
            values: { colorway: 'martian_ochre', accentColor: '', spireRatio: 0.88, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Prime Terraforming Citadel',
            values: { colorway: 'colony_white', accentColor: '#00E5FF', spireRatio: 1.16, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Ionizer Active',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', spireRatio: 1.04, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amber Deep-Core Tower',
            values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', spireRatio: 1.08, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['colony_habitat_dome', 'orbital_landing_pad', 'cryo_coolant_pipeline', 'solar_collector_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeFaceted,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['colony_white', 'orbital_slate', 'martian_ochre'], 'colony_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.16, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        colony_white: { hull: '#E6ECF2', concrete: '#6A727E', dark: '#353D48', metal: '#B8C4D0', glow: '#00E5FF' },
        orbital_slate: { hull: '#465264', concrete: '#39404A', dark: '#232830', metal: '#C4CDD8', glow: '#00E5FF' },
        martian_ochre: { hull: '#D28B54', concrete: '#6B584B', dark: '#38302C', metal: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.colony_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        apronW: 11.6 * S,
        apronH: 0.54 * S,
        plinthW: 10.0 * S,
        plinthH: 1.56 * S,
        tier2W: 7.8 * S,
        tier2H: 3.4 * S,
        shaftH: 15.8 * S * spireRatio,
        rShaftBot: 2.38 * S,
        rShaftMid: 1.78 * S,
        rShaftTop: 1.38 * S,
        crownH: 4.8 * S * spireRatio,
        spireH: 3.6 * S * spireRatio,
        rSilo: 1.08 * S,
        siloH: 4.8 * S,
        rCore: 0.72 * S,
        rBeacon: 0.30 * S
    });

    const matHull = makeMat('mat_atmo_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.44,
        metalness: 0.08,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_atmo_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone'
    });
    const matDark = makeMat('mat_atmo_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.62,
        metalness: 0.36
    });
    const matMetal = makeMat('mat_atmo_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_atmo_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.62,
        depthWrite: false
    });
    const matGlow = makeMat('mat_atmo_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.70 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.70,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.colony_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_atmo_hull) matByName.mat_atmo_hull.color.set(p.hull);
        if (matByName.mat_atmo_concrete) matByName.mat_atmo_concrete.color.set(p.concrete);
        if (matByName.mat_atmo_dark) matByName.mat_atmo_dark.color.set(p.dark);
        if (matByName.mat_atmo_metal) matByName.mat_atmo_metal.color.set(p.metal);
        if (matByName.mat_atmo_glow) {
            matByName.mat_atmo_glow.color.set(g);
            setDayEmissive(matByName.mat_atmo_glow, g, 0.35);
            setNightEmissive(matByName.mat_atmo_glow, g, 1.70);
        }
        if (matByName.mat_atmo_plaque) {
            setDayEmissive(matByName.mat_atmo_plaque, g, 0.22);
            setNightEmissive(matByName.mat_atmo_plaque, g, 1.15);
        }
    });

    // 1. Monumental Stepped Foundation & Reactor Podium (steps >= 0.025m to prevent distant Z-fighting)
    const apron = markNamedPart(makeMesh('tower_foundation_apron', makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.12 * S, 2, 2.5), matConcrete));
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinthY = L.apronH - 0.04 * S;
    const plinth = markNamedPart(makeMesh('tower_anchor_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, 2.5, 0.96), matDark));
    plinth.position.set(0, plinthY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const tier2BaseY = plinthY + L.plinthH - 0.04 * S;
    const tier2 = markNamedPart(makeMesh('tower_reactor_podium', bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.18 * S, 2, 2.5, 0.94)), matHull));
    tier2.position.set(0, tier2BaseY + L.tier2H * 0.5, 0);
    animGroup.add(tier2);

    const tier2TopY = tier2BaseY + L.tier2H;
    const podiumCornice = markNamedPart(makeMesh('tower_podium_cornice', makeRoundedBox(L.tier2W + 0.32 * S, 0.38 * S, L.tier2W + 0.32 * S, 0.08 * S, 1, 2.5), matMetal));
    podiumCornice.position.set(0, tier2TopY - 0.12 * S, 0);
    animGroup.add(podiumCornice);

    // Recessed front blast airlock (+Z) and rear maintenance exhaust louver (-Z)
    const entryPortal = markNamedPart(makeMesh('tower_front_airlock', makeRecessedPanel(2.6 * S, 2.15 * S, 0.85 * S, 0.30 * S, 0.42 * S, 0.06 * S), matDark));
    entryPortal.position.set(0, tier2BaseY + 1.10 * S, L.tier2W * 0.5 + 0.10 * S);
    animGroup.add(entryPortal);

    const airlockDoor = makeMesh('tower_airlock_bulkhead', makeRoundedBox(1.85 * S, 1.55 * S, 0.14 * S, 0.04 * S, 1, 2.5), matMetal);
    airlockDoor.position.set(0, tier2BaseY + 1.05 * S, L.tier2W * 0.5 + 0.18 * S);
    animGroup.add(airlockDoor);

    const airlockVisor = makeMesh('tower_airlock_glass', makeRoundedBox(0.95 * S, 0.32 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlass, false);
    airlockVisor.position.set(0, tier2BaseY + 1.38 * S, L.tier2W * 0.5 + 0.25 * S);
    animGroup.add(airlockVisor);

    const rearBay = markNamedPart(makeMesh('tower_rear_intake_bay', makeRecessedPanel(3.1 * S, 1.9 * S, 0.72 * S, 0.28 * S, 0.32 * S, 0.05 * S, { upAxis: '-z' }), matDark));
    rearBay.position.set(0, tier2BaseY + 1.25 * S, -(L.tier2W * 0.5 + 0.08 * S));
    animGroup.add(rearBay);

    const louverGeo = makeRoundedBox(2.35 * S, 0.14 * S, 0.18 * S, 0.03 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const lv = makeMesh(`tower_rear_louver_${li + 1}`, louverGeo, matMetal);
        lv.position.set(0, tier2BaseY + 0.72 * S + li * 0.34 * S, -(L.tier2W * 0.5 + 0.24 * S));
        lv.rotation.x = 0.28;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    // 512px Colony Identification Plaque on +Z podium face
    const matPlaque = makeCanvasDecal('mat_atmo_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 28, 16, h - 56);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('ATMO-07', 64, 96, w - 92);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('O2 SYNTHESIS // SEC-4', 64, 146, w - 92);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('tower_designation_plaque', tier2, matPlaque, [2.75 * S, 0.86 * S], {
        face: '+z',
        offsetUV: [0, 0.96 * S],
        surfaceOffset: 0.022 * S,
        parent: animGroup
    });

    // Corner pilasters, bollards & flying buttress legs
    const pilGeo = makeRoundedBox(0.72 * S, L.tier2H - 0.24 * S, 0.72 * S, 0.10 * S, 1, 2.5);
    const footPadGeo = makeRoundedBox(0.95 * S, 0.42 * S, 0.95 * S, 0.08 * S, 1, 2.5);
    const shaftBaseY = tier2TopY - 0.08 * S;
    const buttressTopY = shaftBaseY + L.shaftH * 0.26;
    const rButtressTop = L.rShaftBot * 0.88;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`tower_corner_pilaster_${tag}`, pilGeo, matDark);
            pil.position.set(sx * (L.tier2W * 0.45), tier2BaseY + L.tier2H * 0.5 - 0.06 * S, sz * (L.tier2W * 0.45));
            animGroup.add(pil);

            const fx = sx * (L.plinthW * 0.41);
            const fz = sz * (L.plinthW * 0.41);
            const pad = makeMesh(`tower_buttress_pad_${tag}`, footPadGeo, matMetal);
            pad.position.set(fx, plinthY + L.plinthH + 0.14 * S, fz);
            animGroup.add(pad);

            const strut = makeStrutBetween(
                `tower_flying_buttress_${tag}`,
                [fx, plinthY + L.plinthH + 0.24 * S, fz],
                [sx * rButtressTop * 0.68, buttressTopY, sz * rButtressTop * 0.68],
                [0.34 * S, 0.24 * S],
                matDark,
                { embed: 0.12 * S, radialSeg: 8, parent: animGroup }
            );
            markNamedPart(strut);
        }
    }
    pilGeo.dispose();
    footPadGeo.dispose();

    // 2. Central Tapered Atmospheric Processor Shaft (watertight closed LatheProfile)
    const shaftPts = [
        [0, 0],
        [L.rShaftBot, 0],
        [L.rShaftBot * 0.98, L.shaftH * 0.18],
        [L.rShaftMid * 1.06, L.shaftH * 0.48],
        [L.rShaftMid * 0.94, L.shaftH * 0.72],
        [L.rShaftTop * 1.04, L.shaftH * 0.92],
        [L.rShaftTop, L.shaftH],
        [0, L.shaftH]
    ];
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(shaftPts, 16, null, 34));
    const shaft = markNamedPart(makeMesh('tower_central_shaft', shaftGeo, matHull));
    shaft.position.set(0, shaftBaseY, 0);
    animGroup.add(shaft);
    shaftGeo.dispose();

    const evalShaftRadius = (t) => {
        const u = clamp(t, 0, 1, 0);
        return L.rShaftBot * (1 - u) + L.rShaftTop * u;
    };

    // Helical cryo-conduit wrapping the central shaft
    const helixGeo = wrapRibbonOnSurface((y, t) => evalShaftRadius(t) + 0.16 * S, shaftBaseY + 1.0 * S, shaftBaseY + L.shaftH - 0.9 * S, {
        turns: 1.75,
        samples: 32,
        thickness: 0.16 * S,
        width: 0.34 * S,
        embed: 0.03 * S
    });
    animGroup.add(markNamedPart(makeMesh('tower_helical_conduit', helixGeo, matMetal)));
    helixGeo.dispose();

    // 4 vertical structural spine ribs hugging the tapered shaft
    const ribGeo = makeRoundedBox(0.36 * S, L.shaftH * 0.88, 0.34 * S, 0.06 * S, 1, 2.5, 0.64);
    for (const [ri, rx, rz, ry] of [
        [1, 0, 1, 0],
        [2, 0, -1, Math.PI],
        [3, 1, 0, Math.PI * 0.5],
        [4, -1, 0, -Math.PI * 0.5]
    ]) {
        const rMid = evalShaftRadius(0.46);
        const rib = makeMesh(`tower_shaft_spine_${ri}`, ribGeo, matDark);
        rib.position.set(rx * (rMid + 0.04 * S), shaftBaseY + L.shaftH * 0.46, rz * (rMid + 0.04 * S));
        rib.rotation.y = ry;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Dynamic tierSegments (2..4) Atmospheric Scrubber Condenser Rings & Intake Pods
    const intakePodGeo = makeRoundedBox(0.68 * S, 1.15 * S, 0.56 * S, 0.09 * S, 1, 2.5);
    const statusSlitGeo = makeRoundedBox(0.24 * S, 0.82 * S, 0.12 * S, 0.03 * S, 1, 2.5);
    for (let ti = 0; ti < L.tierSegments; ti++) {
        const t = (ti + 1) / (L.tierSegments + 1);
        const ty = shaftBaseY + L.shaftH * t;
        const rRing = evalShaftRadius(t) + 0.46 * S;
        const ringGeo = makeLatheProfile([
            [0, -0.34 * S],
            [rRing * 0.92, -0.34 * S],
            [rRing, -0.18 * S],
            [rRing, 0.18 * S],
            [rRing * 0.92, 0.34 * S],
            [0, 0.34 * S]
        ], 16, null, 32);
        const ringMesh = markNamedPart(makeMesh(`tower_scrubber_ring_${ti + 1}`, ringGeo, matDark));
        ringMesh.position.set(0, ty, 0);
        animGroup.add(ringMesh);
        ringGeo.dispose();

        for (const [pi, px, pz, pyRot] of [
            [1, 0, 1, 0],
            [2, 0, -1, Math.PI],
            [3, 1, 0, Math.PI * 0.5],
            [4, -1, 0, -Math.PI * 0.5]
        ]) {
            const pod = makeMesh(`tower_intake_pod_${ti + 1}_${pi}`, intakePodGeo, matHull);
            pod.position.set(px * (rRing - 0.08 * S), ty, pz * (rRing - 0.08 * S));
            pod.rotation.y = pyRot;
            animGroup.add(pod);
        }

        for (const sz of [-1, 1]) {
            const slit = makeMesh(`tower_status_slit_${ti + 1}_${sz > 0 ? 'f' : 'b'}`, statusSlitGeo, matGlow, false);
            slit.position.set(0, ty, sz * (rRing + 0.18 * S));
            animGroup.add(slit);
        }
    }
    intakePodGeo.dispose();
    statusSlitGeo.dispose();

    // 3. Upper Atmospheric Ionizer Crown, Rotating Impeller Ring & Plasma Core
    const crownBaseY = shaftBaseY + L.shaftH - 0.08 * S;
    const rCrown = L.rShaftTop * 1.48;
    const crownCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 1.08, 0],
        [rCrown, L.crownH * 0.34],
        [rCrown * 1.04, L.crownH * 0.48],
        [L.rShaftTop * 0.92, L.crownH * 0.56],
        [0, L.crownH * 0.56]
    ], 16, null, 32));
    const crownCup = markNamedPart(makeMesh('tower_diffuser_crown', crownCupGeo, matMetal));
    crownCup.position.set(0, crownBaseY, 0);
    animGroup.add(crownCup);
    crownCupGeo.dispose();

    // Rotating atmospheric impeller turbine ring (zeroed pivot, centered at [0,0,0])
    const turbineY = crownBaseY + L.crownH * 0.42;
    const turbinePivot = mountPivotAtLocal('turbine_ring_pivot', animGroup, [0, turbineY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const turbineShroudGeo = new THREE.TorusGeometry(rCrown * 1.18, 0.16 * S, 8, 20);
    turbineShroudGeo.rotateX(Math.PI * 0.5);
    turbinePivot.add(markNamedPart(makeMesh('tower_turbine_shroud', turbineShroudGeo, matHull)));
    turbineShroudGeo.dispose();

    const vaneGeo = makeRoundedBox(0.88 * S, 0.24 * S, 0.14 * S, 0.03 * S, 1, 2.5);
    for (let vi = 0; vi < 6; vi++) {
        const ang = (vi / 6) * Math.PI * 2;
        const vane = makeMesh(`tower_turbine_vane_${vi + 1}`, vaneGeo, matMetal);
        vane.position.set(Math.cos(ang) * (rCrown * 0.98), 0, Math.sin(ang) * (rCrown * 0.98));
        vane.rotation.y = -ang;
        vane.rotation.x = 0.42;
        turbinePivot.add(vane);
    }
    vaneGeo.dispose();

    // Standard Energy Core Node (`core_pivot`) suspended inside emitter prongs
    const coreY = crownBaseY + L.crownH * 0.84;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.08 * S, bobHz: 0.5 }
    });
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    const coreMesh = markNamedPart(makeMesh('tower_plasma_core', coreGeo, matGlow, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const haloRingGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.08 * S, 8, 18);
    haloRingGeo.rotateX(Math.PI * 0.5);
    const haloRing = makeMesh('tower_core_containment_ring', haloRingGeo, matMetal);
    haloRing.userData.allowFloat = true;
    corePivot.add(haloRing);
    haloRingGeo.dispose();

    // 4 arched emitter prongs bridging crown cup to upper spire collar
    const spireBaseY = crownBaseY + L.crownH * 1.12;
    for (let ei = 0; ei < 4; ei++) {
        const ang = (ei / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const prongGeo = makeTaperedTube([
            [ca * (rCrown * 0.82), crownBaseY + L.crownH * 0.36, sa * (rCrown * 0.82)],
            [ca * (rCrown * 1.12), coreY, sa * (rCrown * 1.12)],
            [ca * (L.rShaftTop * 0.52), spireBaseY + 0.22 * S, sa * (L.rShaftTop * 0.52)]
        ], [0.24 * S, 0.20 * S, 0.14 * S], 10, 8);
        animGroup.add(markNamedPart(makeMesh(`tower_emitter_prong_${ei + 1}`, prongGeo, matDark)));
        prongGeo.dispose();
    }

    const spireCollar = makeMesh('tower_spire_collar', makeRoundedBox(L.rShaftTop * 1.12, 0.62 * S, L.rShaftTop * 1.12, 0.10 * S, 1, 2.5), matMetal);
    spireCollar.position.set(0, spireBaseY + 0.18 * S, 0);
    animGroup.add(spireCollar);

    const spireGeo = makeLatheProfile([
        [0, 0],
        [0.42 * S, 0],
        [0.22 * S, L.spireH * 0.55],
        [0.08 * S, L.spireH],
        [0, L.spireH]
    ], 12, null, 30);
    const spire = markNamedPart(makeMesh('tower_ion_spire', spireGeo, matMetal));
    spire.position.set(0, spireBaseY + 0.36 * S, 0);
    animGroup.add(spire);
    spireGeo.dispose();

    const spireTopY = spireBaseY + 0.36 * S + L.spireH;
    const beacon = markNamedPart(makeMesh('tower_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(0, spireTopY + L.rBeacon * 0.65, 0);
    animGroup.add(beacon);

    // 4. Hero Asymmetry: +X Cryo-Condenser Silo Tank & -X Weather Telemetry Mast
    const siloX = L.plinthW * 0.36 + L.rSilo * 0.65;
    const siloZ = -0.55 * S;
    const siloPad = makeMesh('tower_cryo_silo_pad', makeRoundedBox(L.rSilo * 2.45, 0.45 * S, L.rSilo * 2.45, 0.08 * S, 1, 2.5), matConcrete);
    siloPad.position.set(siloX, plinthY + L.plinthH + 0.14 * S, siloZ);
    animGroup.add(siloPad);

    const siloGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSilo * 0.92, 0],
        [L.rSilo, 0.35 * S],
        [L.rSilo, L.siloH - 0.55 * S],
        [L.rSilo * 0.72, L.siloH - 0.12 * S],
        [0, L.siloH]
    ], 16, null, 32));
    const cryoSilo = markNamedPart(makeMesh('tower_cryo_silo', siloGeo, matHull));
    cryoSilo.position.set(siloX, plinthY + L.plinthH + 0.28 * S, siloZ);
    animGroup.add(cryoSilo);
    siloGeo.dispose();

    const siloBandGeo = new THREE.TorusGeometry(L.rSilo + 0.04 * S, 0.09 * S, 8, 18);
    siloBandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, by] of [[1, 1.45 * S], [2, 3.25 * S]]) {
        const band = makeMesh(`tower_cryo_band_${bi}`, siloBandGeo, matDark);
        band.position.set(siloX, plinthY + L.plinthH + 0.28 * S + by, siloZ);
        animGroup.add(band);
    }
    siloBandGeo.dispose();

    // Feed conduits bridging asymmetric cryo-silo into main podium & shaft
    makeStrutBetween(
        'tower_cryo_pipe_lower',
        [siloX - L.rSilo * 0.75, tier2BaseY + 1.45 * S, siloZ],
        [L.tier2W * 0.42, tier2BaseY + 1.45 * S, siloZ],
        [0.24 * S, 0.24 * S],
        matMetal,
        { embed: 0.14 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'tower_cryo_pipe_upper',
        [siloX, plinthY + L.plinthH + 0.28 * S + L.siloH - 0.35 * S, siloZ],
        [L.rShaftBot * 0.78, shaftBaseY + 2.8 * S, siloZ * 0.4],
        [0.22 * S, 0.20 * S],
        matMetal,
        { embed: 0.14 * S, radialSeg: 8, parent: animGroup }
    );

    // Circular pressure gauge decal on cryo-silo
    const matGauge = makeCanvasDecal('mat_atmo_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, Math.PI * 0.8, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.stroke();
    }, { size: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.1 });
    mountSurfaceDecal('tower_silo_pressure_gauge', cryoSilo, matGauge, [0.92 * S, 0.92 * S], {
        face: '+z',
        shape: 'circle',
        offsetUV: [0, -0.35 * S],
        surfaceOffset: 0.018 * S,
        parent: animGroup
    });

    // Asymmetric -X Weather Telemetry Mast & Sensor Dish
    const mastX = -(L.tier2W * 0.42);
    const mastZ = -L.tier2W * 0.28;
    const mastBaseY = tier2TopY - 0.06 * S;
    const mastH = 6.2 * S;
    const mastPole = markNamedPart(makeMesh('tower_telemetry_mast', makeRoundedBox(0.28 * S, mastH, 0.28 * S, 0.05 * S, 1, 2.5, 0.58), matDark));
    mastPole.position.set(mastX, mastBaseY + mastH * 0.5, mastZ);
    animGroup.add(mastPole);

    const dishGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.82 * S, 0.32 * S],
        [0.76 * S, 0.38 * S],
        [0, 0.10 * S]
    ], 14, null, 30);
    const sensorDish = markNamedPart(makeMesh('tower_weather_dish', dishGeo, matHull));
    sensorDish.position.set(mastX - 0.16 * S, mastBaseY + mastH * 0.72, mastZ + 0.18 * S);
    sensorDish.rotation.set(0.65, -0.45, 0.35);
    animGroup.add(sensorDish);
    dishGeo.dispose();

    const mastTip = makeMesh('tower_mast_beacon', new THREE.SphereGeometry(0.18 * S, 8, 6), matGlow, false);
    mastTip.position.set(mastX, mastBaseY + mastH + 0.10 * S, mastZ);
    animGroup.add(mastTip);

    // 5. Optional Perimeter Floodlight Pylons (`hasFloodlights`)
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.56 * S, 0.96 * S, 0.56 * S, 0.08 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`tower_floodlight_${fx}_${fz}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(post);

            const lens = makeMesh(`tower_flood_lens_${fx}_${fz}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.56 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, tier2BaseY, L.tier2W * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, spireTopY + L.rBeacon * 1.4, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    addSocket('intake_port_l', animGroup, [siloX + L.rSilo + 0.12 * S, plinthY + L.plinthH + 1.2 * S, siloZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('emitter_fx', corePivot, [0, L.rCore * 1.2, 0], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([apron, plinth, tier2], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, crownCup, spire], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cryoSilo], { name: 'col_cryo_silo', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}