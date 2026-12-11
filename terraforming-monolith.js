// Asset: terraforming_monolith | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Monumental 28m exoplanet terraforming monolith with stepped reactor plinth, flying buttresses,
// helical energy conduit, asymmetric telemetry array, and rotating atmospheric ionizer core.

export const meta = {
    id: 'terraforming_monolith',
    name: 'Terraforming Monolith',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'terraforming_emitter'],
    sceneTags: ['landmark', 'monolith', 'terraforming', 'scifi', 'space', 'tower', 'beacon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_cyan', options: ['basalt_cyan', 'titanium_amber', 'obsidian_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        tierSegments: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Basalt Ion Monolith', values: { colorway: 'basalt_cyan', accentColor: '', spireRatio: 1.0, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Relay Spire', values: { colorway: 'titanium_amber', accentColor: '', spireRatio: 0.85, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Prime Atmos Citadel', values: { colorway: 'basalt_cyan', accentColor: '', spireRatio: 1.15, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Terraforming Pulse', values: { colorway: 'obsidian_emerald', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 4, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Titanium Survey Pillar', values: { colorway: 'titanium_amber', accentColor: '#FF9E2C', spireRatio: 1.1, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_drop_pod', 'exoplanet_habitat_dome', 'atmospheric_scrubber_rig', 'colony_rover_mk2'],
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
        mountPivotAtLocal, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_cyan', 'titanium_amber', 'obsidian_emerald'], 'basalt_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 3, 5, 4);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        basalt_cyan: { monolith: '#363E4D', base: '#20252E', alloy: '#B8C4D0', trim: '#3A414A', glow: '#00E5FF', glass: '#8FD3F4' },
        titanium_amber: { monolith: '#C4CCD6', base: '#343B46', alloy: '#D4A24C', trim: '#4A525E', glow: '#FF9E2C', glass: '#A9DEF9' },
        obsidian_emerald: { monolith: '#262B34', base: '#181C22', alloy: '#8DA0B2', trim: '#354048', glow: '#2EFFA8', glass: '#7CE8D6' }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const apronH = 0.50 * S;
    const plinthH = 1.60 * S;
    const tier2H = 2.40 * S;
    const shaftBaseY = plinthH + tier2H - 0.06 * S;
    const shaftH = 18.2 * S * spireRatio;
    const spireY = shaftBaseY + shaftH;
    const crownH = 5.40 * S * spireRatio;

    const L = strictLayout({
        S,
        tierSegments,
        apronW: 11.4 * S,
        apronH,
        plinthW: 10.2 * S,
        plinthH,
        tier2W: 7.6 * S,
        tier2H,
        shaftW: 4.6 * S,
        shaftD: 3.9 * S,
        shaftBaseY,
        shaftH,
        shaftTaper: 0.54,
        spireY,
        crownH,
        coreY: spireY + 2.05 * S * spireRatio,
        rCore: 0.92 * S,
        rBeacon: 0.30 * S
    });

    const matMonolith = makeMat('mat_tm_monolith', 'stone_mineral', {
        color: pal.monolith, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBase = makeMat('mat_tm_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matAlloy = makeMat('mat_tm_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tm_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68,
        microTexture: true, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_tm_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_tm_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tm_monolith) matByName.mat_tm_monolith.color.set(p.monolith);
        if (matByName.mat_tm_base) matByName.mat_tm_base.color.set(p.base);
        if (matByName.mat_tm_alloy) matByName.mat_tm_alloy.color.set(p.alloy);
        if (matByName.mat_tm_trim) matByName.mat_tm_trim.color.set(p.trim);
        if (matByName.mat_tm_glass) matByName.mat_tm_glass.color.set(p.glass);
        if (matByName.mat_tm_core) {
            matByName.mat_tm_core.color.set(g);
            setDayEmissive(matByName.mat_tm_core, g, 0.38);
            setNightEmissive(matByName.mat_tm_core, g, 1.65);
        }
    });

    // 1. Stepped Foundation Plinths (strict >= 20mm non-coplanar tier insets)
    const apron = makeMesh('monolith_base_apron', makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.12 * S, 1, 2.45), matMonolith);
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh('monolith_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.18 * S, 2, 2.5), matBase));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const tier2 = markNamedPart(makeMesh('monolith_tier2_plinth', makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.16 * S, 2, 2.5, 0.90), matMonolith));
    tier2.position.set(0, L.plinthH + L.tier2H * 0.5 - 0.03 * S, 0);
    animGroup.add(tier2);

    const tier2Cornice = makeMesh('monolith_tier2_cornice', makeRoundedBox(L.tier2W * 0.92 + 0.42 * S, 0.34 * S, L.tier2W * 0.92 + 0.42 * S, 0.08 * S, 1, 2.5), matAlloy);
    tier2Cornice.position.set(0, L.plinthH + L.tier2H - 0.16 * S, 0);
    animGroup.add(tier2Cornice);

    // 2. Front Maintenance Vestibule (+Z) & 512px Telemetry Plaque
    const entryVestibule = markNamedPart(makeMesh('monolith_entry_vestibule', makeRecessedPanel(2.6 * S, 1.95 * S, 0.68 * S, 0.30 * S, 0.32 * S, 0.06 * S, { upAxis: '+z' }), matTrim));
    entryVestibule.position.set(0, L.plinthH + 0.96 * S, L.tier2W * 0.5 + 0.04 * S);
    animGroup.add(entryVestibule);

    const jambGeo = makeRoundedBox(0.36 * S, 2.15 * S, 0.52 * S, 0.06 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const jamb = makeMesh(`monolith_entry_jamb_${sx > 0 ? 'l' : 'r'}`, jambGeo, matAlloy);
        jamb.position.set(sx * 1.48 * S, L.plinthH + 1.05 * S, L.tier2W * 0.5 + 0.14 * S);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const entryHood = makeMesh('monolith_entry_lintel', makeRoundedBox(3.45 * S, 0.34 * S, 0.72 * S, 0.06 * S, 1, 2.5), matAlloy);
    entryHood.position.set(0, L.plinthH + 2.12 * S, L.tier2W * 0.5 + 0.16 * S);
    animGroup.add(entryHood);

    const matPlaque = makeCanvasDecal('mat_tm_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.alloy;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 36, 22, h - 72);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TERRA-09 // ATMO', 82, h * 0.38, w - 116);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('O2 GEN ACTIVE 98.4%', 82, h * 0.72, w - 116);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('monolith_telemetry_plaque', tier2, matPlaque, [2.7 * S, 0.78 * S], {
        face: '+z', offsetUV: [0, 0.86 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 3. Rear Thermal Exhaust Bay (-Z) & Twin Condenser Stacks (back_34 detail)
    const rearBay = markNamedPart(makeMesh('monolith_rear_exhaust_bay', makeRecessedPanel(2.8 * S, 1.85 * S, 0.68 * S, 0.30 * S, 0.32 * S, 0.06 * S, { upAxis: '-z' }), matTrim));
    rearBay.position.set(0, L.plinthH + 0.94 * S, -(L.tier2W * 0.5 + 0.04 * S));
    animGroup.add(rearBay);

    const stackGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.44 * S, 0.35 * S], [0.34 * S, 0.55 * S],
        [0.32 * S, 2.85 * S], [0.40 * S, 3.05 * S], [0.28 * S, 3.30 * S], [0, 3.30 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const stack = makeMesh(`monolith_rear_stack_${sx > 0 ? 'l' : 'r'}`, stackGeo, matTrim);
        stack.position.set(sx * 2.15 * S, L.plinthH - 0.05 * S, -(L.tier2W * 0.5 + 0.32 * S));
        animGroup.add(stack);
        makeStrutBetween(
            `monolith_rear_manifold_${sx > 0 ? 'l' : 'r'}`,
            [sx * 2.15 * S, L.plinthH + 2.35 * S, -(L.tier2W * 0.5 + 0.32 * S)],
            [sx * 1.45 * S, L.shaftBaseY + 1.1 * S, -(L.shaftD * 0.45)],
            [0.16 * S, 0.14 * S], matAlloy, { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        );
    }
    stackGeo.dispose();

    // 4. Corner Buttress Pylons & Flying Buttress Struts
    const buttressGeo = makeRoundedBox(1.15 * S, 2.55 * S, 1.15 * S, 0.10 * S, 1, 2.5, 0.78);
    const bollardGeo = makeRoundedBox(0.42 * S, 0.88 * S, 0.42 * S, 0.06 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.plinthW * 0.38);
            const bz = sz * (L.plinthW * 0.38);
            const pylon = makeMesh(`monolith_buttress_pylon_${tag}`, buttressGeo, matTrim);
            pylon.position.set(bx, L.plinthH + 1.18 * S, bz);
            animGroup.add(pylon);

            makeStrutBetween(
                `monolith_flying_buttress_${tag}`,
                [bx, L.plinthH + 2.10 * S, bz],
                [sx * (L.shaftW * 0.38), L.shaftBaseY + L.shaftH * 0.24, sz * (L.shaftD * 0.38)],
                [0.28 * S, 0.20 * S], matAlloy, { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
            );

            const bol = makeMesh(`monolith_plinth_bollard_${tag}`, bollardGeo, matAlloy);
            bol.position.set(sx * (L.plinthW * 0.45), L.plinthH + 0.38 * S, sz * (L.plinthW * 0.45));
            animGroup.add(bol);
        }
    }
    buttressGeo.dispose();
    bollardGeo.dispose();

    // 5. Main Tapered Monolith Shaft & Flank Armor Fins
    const shaft = markNamedPart(makeMesh(
        'monolith_main_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.18 * S, 2, 2.55, L.shaftTaper)),
        matMonolith
    ));
    shaft.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const evalShaftHalfW = (t) => (L.shaftW * 0.5) * (1 - (1 - L.shaftTaper) * t);
    const evalShaftHalfD = (t) => (L.shaftD * 0.5) * (1 - (1 - L.shaftTaper) * t);

    const finGeo = makeRoundedBox(0.58 * S, L.shaftH * 0.72, 0.92 * S, 0.08 * S, 1, 2.5, 0.56);
    for (const sx of [-1, 1]) {
        const fin = markNamedPart(makeMesh(`monolith_flank_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matTrim));
        fin.position.set(sx * (L.shaftW * 0.41), L.shaftBaseY + L.shaftH * 0.38, 0);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Vertical spine ribs (4 faces)
    const ribGeo = makeRoundedBox(0.32 * S, L.shaftH * 0.86, 0.26 * S, 0.05 * S, 1, 2.5, 0.58);
    for (const [ri, rx, rz, ry] of [
        [1, 0, L.shaftD * 0.42, 0],
        [2, 0, -L.shaftD * 0.42, Math.PI],
        [3, L.shaftW * 0.42, 0, Math.PI * 0.5],
        [4, -L.shaftW * 0.42, 0, -Math.PI * 0.5]
    ]) {
        const rib = makeMesh(`monolith_shaft_rib_${ri}`, ribGeo, matBase);
        rib.position.set(rx, L.shaftBaseY + L.shaftH * 0.46, rz);
        rib.rotation.y = ry;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Localized plasma core energy slits (front +Z and back -Z, <= 10% surface accent)
    const slitFrameGeo = makeRoundedBox(0.68 * S, 1.35 * S, 0.24 * S, 0.05 * S, 1, 2.5);
    const slitGlowGeo = makeRoundedBox(0.36 * S, 1.05 * S, 0.14 * S, 0.04 * S, 1, 2.5);
    for (let si = 0; si < 3; si++) {
        const t = 0.22 + si * 0.24;
        const wy = L.shaftBaseY + L.shaftH * t;
        const hd = evalShaftHalfD(t);
        for (const sz of [-1, 1]) {
            const side = sz > 0 ? 'f' : 'b';
            const frame = makeMesh(`monolith_slit_frame_${si + 1}_${side}`, slitFrameGeo, matTrim);
            frame.position.set(0, wy, sz * (hd + 0.04 * S));
            animGroup.add(frame);

            const slit = makeMesh(`monolith_plasma_slit_${si + 1}_${side}`, slitGlowGeo, matCore, false);
            slit.position.set(0, wy, sz * (hd + 0.13 * S));
            animGroup.add(slit);
        }
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // Dynamic Structural Stabilizer Collars (driven by tierSegments knob: 3..5)
    const collarUnitGeo = makeRoundedBox(1, 0.46 * S, 1, 0.07 * S, 1, 2.5);
    const radWingGeo = makeRoundedBox(0.85 * S, 0.26 * S, 1.15 * S, 0.05 * S, 1, 2.5);
    for (let bi = 1; bi <= L.tierSegments; bi++) {
        const t = bi / (L.tierSegments + 1);
        const cy = L.shaftBaseY + L.shaftH * t;
        const cw = evalShaftHalfW(t) * 2 + 0.44 * S;
        const cd = evalShaftHalfD(t) * 2 + 0.44 * S;
        const collar = makeMesh(`monolith_stabilizer_collar_${bi}`, collarUnitGeo, matAlloy);
        collar.scale.set(cw, 1, cd);
        collar.position.set(0, cy, 0);
        animGroup.add(collar);

        for (const sx of [-1, 1]) {
            const wing = makeMesh(`monolith_radiator_fin_${bi}_${sx > 0 ? 'l' : 'r'}`, radWingGeo, matTrim);
            wing.position.set(sx * (cw * 0.5 + 0.24 * S), cy, 0);
            animGroup.add(wing);
        }
    }
    collarUnitGeo.dispose();
    radWingGeo.dispose();

    // Helical Energy Conduit Ribbon hugging tapered shaft
    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => Math.max(evalShaftHalfW(t), evalShaftHalfD(t)) + 0.16 * S,
        L.shaftBaseY + 1.4 * S,
        L.shaftBaseY + L.shaftH - 1.4 * S,
        { turns: 1.5, samples: 28, thickness: 0.16 * S, width: 0.34 * S, embed: 0.03 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('monolith_helical_conduit', ribbonGeo, matAlloy)));
    ribbonGeo.dispose();

    // 6. Hero Asymmetry: +X Cantilevered Atmospheric Telemetry Dish & -X External Coolant Conduit
    const asymT = 0.68;
    const asymY = L.shaftBaseY + L.shaftH * asymT;
    const asymX = evalShaftHalfW(asymT);

    const sensorBoom = markNamedPart(makeMesh('monolith_asym_sensor_boom', makeRoundedBox(2.2 * S, 0.36 * S, 0.42 * S, 0.06 * S, 1, 2.5), matTrim));
    sensorBoom.position.set(asymX + 0.92 * S, asymY, 0.18 * S);
    animGroup.add(sensorBoom);

    makeStrutBetween(
        'monolith_asym_boom_brace',
        [asymX - 0.08 * S, asymY - 1.55 * S, 0.18 * S],
        [asymX + 1.65 * S, asymY - 0.10 * S, 0.18 * S],
        [0.14 * S, 0.11 * S], matAlloy, { embed: 0.05 * S, radialSeg: 8, parent: animGroup }
    );

    const dishGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.24 * S, 0.20 * S], [0.88 * S, 0.56 * S],
        [0.94 * S, 0.64 * S], [0.76 * S, 0.62 * S], [0.16 * S, 0.28 * S], [0, 0.24 * S]
    ], 14);
    dishGeo.rotateZ(-Math.PI * 0.36);
    const dish = markNamedPart(makeMesh('monolith_asym_sensor_dish', dishGeo, matAlloy));
    dish.position.set(asymX + 1.88 * S, asymY + 0.34 * S, 0.18 * S);
    animGroup.add(dish);
    dishGeo.dispose();

    const asymBeacon = makeMesh('monolith_asym_beacon', new THREE.SphereGeometry(0.18 * S, 8, 6), matCore, false);
    asymBeacon.position.set(asymX + 2.24 * S, asymY + 0.52 * S, 0.18 * S);
    animGroup.add(asymBeacon);

    const conduitGeo = makeTaperedTube([
        [-(L.tier2W * 0.42), L.plinthH + L.tier2H * 0.72, -0.35 * S],
        [-(L.shaftW * 0.56), L.shaftBaseY + L.shaftH * 0.14, -0.35 * S],
        [-(evalShaftHalfW(0.45) + 0.32 * S), L.shaftBaseY + L.shaftH * 0.45, -0.35 * S],
        [-(evalShaftHalfW(0.55) - 0.10 * S), L.shaftBaseY + L.shaftH * 0.55, -0.35 * S]
    ], [0.24 * S, 0.22 * S, 0.20 * S, 0.18 * S], 18, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('monolith_asym_coolant_pipe', conduitGeo, matAlloy)));
    conduitGeo.dispose();

    // 7. Crown Atmospheric Condenser, Emitter Prongs & Rotating Ionizer Core
    const topW = evalShaftHalfW(1.0) * 2;
    const topD = evalShaftHalfD(1.0) * 2;

    const crownCollar = markNamedPart(makeMesh('monolith_crown_collar', makeRoundedBox(topW + 0.75 * S, 0.72 * S, topD + 0.75 * S, 0.10 * S, 2, 2.5), matAlloy));
    crownCollar.position.set(0, L.spireY - 0.18 * S, 0);
    animGroup.add(crownCollar);

    const corePedestal = makeMesh('monolith_core_pedestal', makeLatheProfile([
        [0, 0], [0.86 * S, 0], [0.72 * S, 0.55 * S], [0.56 * S, 1.15 * S], [0, 1.15 * S]
    ], 12), matTrim);
    corePedestal.position.set(0, L.spireY + 0.08 * S, 0);
    animGroup.add(corePedestal);

    // Zeroed energy core pivot per hardware-contracts.md
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    });

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(0.82, 1.38, 0.82);
    const coreCrystal = markNamedPart(makeMesh('monolith_plasma_core', coreGeo, matCore, false));
    corePivot.add(coreCrystal);
    coreGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.10 * S, 8, 20);
    cageRingGeo.rotateX(Math.PI * 0.5);
    const cageRing = makeMesh('monolith_core_ring', cageRingGeo, matAlloy);
    corePivot.add(cageRing);
    cageRingGeo.dispose();

    const glassShroudGeo = makeLatheProfile([
        [0, -0.75 * S], [0.85 * S, -0.75 * S], [1.08 * S, 0], [0.85 * S, 0.75 * S], [0, 0.75 * S]
    ], 14);
    const glassShroud = makeMesh('monolith_core_glass', glassShroudGeo, matGlass, false);
    glassShroud.position.set(0, L.coreY, 0);
    animGroup.add(glassShroud);
    glassShroudGeo.dispose();

    // 4 Collector Prongs framing the ionizer core
    const prongGeo = makeRoundedBox(0.46 * S, 3.65 * S * spireRatio, 0.54 * S, 0.07 * S, 1, 2.5, 0.48);
    for (const [pi, px, pz, rx, rz] of [
        [1, 0, topD * 0.52, -0.14, 0],
        [2, 0, -topD * 0.52, 0.14, 0],
        [3, topW * 0.52, 0, 0, 0.14],
        [4, -topW * 0.52, 0, 0, -0.14]
    ]) {
        const prong = markNamedPart(makeMesh(`monolith_crown_prong_${pi}`, prongGeo, matMonolith));
        prong.position.set(px, L.spireY + 1.65 * S * spireRatio, pz);
        prong.rotation.set(rx, 0, rz);
        animGroup.add(prong);

        makeStrutBetween(
            `monolith_prong_strut_${pi}`,
            [px * 0.72, L.spireY + 0.10 * S, pz * 0.72],
            [px * 1.12, L.spireY + 2.35 * S * spireRatio, pz * 1.12],
            [0.12 * S, 0.09 * S], matAlloy, { embed: 0.05 * S, radialSeg: 8, parent: animGroup }
        );
    }
    prongGeo.dispose();

    // Upper Spire Cap & Ionizer Needle
    const spireCap = makeMesh('monolith_spire_cap', makeLatheProfile([
        [0, 0], [0.92 * S, 0], [0.68 * S, 0.65 * S], [0.34 * S, 1.35 * S],
        [0.14 * S, 2.65 * S * spireRatio], [0.06 * S, 3.35 * S * spireRatio], [0, 3.45 * S * spireRatio]
    ], 12), matAlloy);
    spireCap.position.set(0, L.coreY + 0.68 * S, 0);
    animGroup.add(spireCap);

    const beaconY = L.coreY + 0.68 * S + 3.48 * S * spireRatio;
    const beacon = markNamedPart(makeMesh('monolith_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matCore, false));
    beacon.position.set(0, beaconY, 0);
    animGroup.add(beacon);

    // 8. Optional Perimeter Uplight Pylons (structure knob: hasFloodlights)
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.62 * S, 0.96 * S, 0.62 * S, 0.08 * S, 1, 2.5, 0.85);
        const hoodGeo = makeRoundedBox(0.74 * S, 0.18 * S, 0.74 * S, 0.04 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        for (const [fi, fx, fz] of [
            [1, -0.78, 0.78], [2, 0.78, 0.78], [3, -0.78, -0.78], [4, 0.78, -0.78]
        ]) {
            const post = makeMesh(`monolith_uplight_post_${fi}`, lampGeo, matTrim);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.34 * S, embed: 0.05 * S });
            animGroup.add(post);

            const hood = makeMesh(`monolith_uplight_hood_${fi}`, hoodGeo, matAlloy);
            hood.position.set(post.position.x, post.position.y + 0.48 * S, post.position.z);
            animGroup.add(hood);

            const lens = makeMesh(`monolith_uplight_lens_${fi}`, lensGeo, matCore, false);
            lens.position.set(post.position.x, post.position.y + 0.56 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        hoodGeo.dispose();
        lensGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.tier2W * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, beaconY + 0.45 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_emitter'] });
    addSocket('rear_manifold', animGroup, [0, L.plinthH + 0.94 * S, -(L.tier2W * 0.5 + 0.55 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([apron, plinth, tier2], { name: 'col_monolith_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaft, { name: 'col_monolith_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([crownCollar, spireCap, beacon], { name: 'col_monolith_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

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