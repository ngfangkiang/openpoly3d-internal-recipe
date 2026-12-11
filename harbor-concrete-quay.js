// Asset: harbor_concrete_quay | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m reinforced concrete harbor quay with mooring bollards, marine rubber fenders, crane rails, and dock fixtures.
export const meta = {
    id: 'harbor_concrete_quay',
    name: 'Harbor Concrete Quay',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'waterfront_berth'],
    sceneTags: ['harbor', 'quay', 'dock', 'concrete', 'port', 'bridge', 'modular', 'maritime'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'port_concrete', options: ['port_concrete', 'weathered_granite', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        quayHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        bollardCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCraneRails: { type: 'boolean', group: 'structure', default: true },
        hasHarborFixtures: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Port Concrete Quay', values: { colorway: 'port_concrete', accentColor: '', quayHeight: 1.8, bollardCount: 2, hasCraneRails: true, hasHarborFixtures: true, nightMode: false } },
        compact_min: { label: 'Low Bare Berth', values: { colorway: 'port_concrete', accentColor: '', quayHeight: 1.4, bollardCount: 1, hasCraneRails: false, hasHarborFixtures: false, nightMode: false } },
        grand_max: { label: 'Deep Heavy Terminal', values: { colorway: 'industrial_slate', accentColor: '', quayHeight: 2.2, bollardCount: 3, hasCraneRails: true, hasHarborFixtures: true, nightMode: false } },
        night_or_state: { label: 'Night Harbor Berth', values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', quayHeight: 2.0, bollardCount: 2, hasCraneRails: true, hasHarborFixtures: true, nightMode: true } },
        alt_silhouette: { label: 'Granite Civic Quay', values: { colorway: 'weathered_granite', accentColor: '#00E5FF', quayHeight: 1.6, bollardCount: 3, hasCraneRails: false, hasHarborFixtures: true, nightMode: false } }
    },
    relatedAssets: ['harbor_gantry_crane', 'shipping_container_20ft', 'harbor_tugboat', 'wooden_fishing_pier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['port_concrete', 'weathered_granite', 'industrial_slate'], 'port_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const quayHeight = clamp(options.quayHeight, 1.4, 2.2, 1.8);
    const bollardCount = clampInt(options.bollardCount, 1, 3, 2);
    const hasCraneRails = options.hasCraneRails !== undefined ? Boolean(options.hasCraneRails) : true;
    const hasHarborFixtures = options.hasHarborFixtures !== undefined ? Boolean(options.hasHarborFixtures) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, quayHeight, bollardCount, hasCraneRails, hasHarborFixtures, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'road_track_bridge',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        port_concrete: { concrete: '#8E959E', tidal: '#58616B', steel: '#B8C4D0', iron: '#363D46', rubber: '#282C32', hazard: '#F2B830', lifebuoy: '#D9433B', glow: '#FF9E2C' },
        weathered_granite: { concrete: '#9E9689', tidal: '#625E57', steel: '#A8B2BC', iron: '#3E4248', rubber: '#2B2E33', hazard: '#E5A93B', lifebuoy: '#C93B4B', glow: '#00E5FF' },
        industrial_slate: { concrete: '#6A727E', tidal: '#414954', steel: '#9AA6B4', iron: '#2C323B', rubber: '#22262C', hazard: '#F59E2D', lifebuoy: '#E0483E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.port_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        quayH: quayHeight,
        footingH: 0.36,
        apronH: 0.24,
        footingW: 4.60,
        coreW: 4.42,
        apronW: 4.64,
        copingW: 0.30,
        copingH: 0.14,
        curbW: 0.36,
        curbH: 0.16,
        railGauge: 1.50,
        railCenterX: -0.42,
        rBollard: 0.13,
        rFender: 0.16,
        rPost: 0.055,
        rBuoy: 0.24
    });

    const coreH = L.quayH - L.footingH - L.apronH;
    const wallSeaX = L.coreW * 0.5;
    const apronSeaX = L.apronW * 0.5;
    const apronLandX = -L.apronW * 0.5;

    const matConcrete = makeMat('mat_quay_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTidal = makeMat('mat_quay_tidal', 'stone_mineral', {
        color: pal.tidal, roughness: 0.78, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_quay_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_quay_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_quay_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
    });
    const matHazard = makeMat('mat_quay_hazard', 'primary_surface', {
        color: pal.hazard, roughness: 0.56, metalness: 0.04
    });
    const matLifebuoy = makeMat('mat_quay_lifebuoy', 'cloth_accent', {
        color: pal.lifebuoy, roughness: 0.46, metalness: 0.04
    });
    const matGlass = makeMat('mat_quay_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matBeacon = makeMat('mat_quay_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.port_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_quay_concrete) matByName.mat_quay_concrete.color.set(p.concrete);
        if (matByName.mat_quay_tidal) matByName.mat_quay_tidal.color.set(p.tidal);
        if (matByName.mat_quay_steel) matByName.mat_quay_steel.color.set(p.steel);
        if (matByName.mat_quay_iron) matByName.mat_quay_iron.color.set(p.iron);
        if (matByName.mat_quay_hazard) matByName.mat_quay_hazard.color.set(p.hazard);
        if (matByName.mat_quay_lifebuoy) matByName.mat_quay_lifebuoy.color.set(p.lifebuoy);
        if (matByName.mat_quay_beacon) {
            matByName.mat_quay_beacon.color.set(g);
            setDayEmissive(matByName.mat_quay_beacon, g, 0.28);
            setNightEmissive(matByName.mat_quay_beacon, g, 1.55);
        }
    });

    // Primary 3-tier concrete quay massing (strictly 6.000m along Z with flatAxes: ['z'])
    const footing = markNamedPart(makeMesh('quay_tidal_footing', makeRoundedBox(L.footingW, L.footingH, L.snap, 0.022, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matTidal));
    footing.position.set(0, L.footingH * 0.5, 0);
    animGroup.add(footing);

    const wallCore = markNamedPart(makeMesh('quay_wall_core', makeRoundedBox(L.coreW, coreH + 0.02, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matConcrete));
    wallCore.position.set(0, L.footingH + coreH * 0.5, 0);
    animGroup.add(wallCore);

    const apronSlab = markNamedPart(makeMesh('quay_apron_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.apronW, L.apronH, L.snap, 0.020, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })), matConcrete));
    apronSlab.position.set(0, L.quayH - L.apronH * 0.5, 0);
    animGroup.add(apronSlab);

    const seaCoping = markNamedPart(makeMesh('quay_seaward_coping', bakeConvexEdgeHighlight(makeRoundedBox(L.copingW, L.copingH, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })), matTidal));
    seaCoping.position.set(apronSeaX - L.copingW * 0.5 - 0.015, L.quayH + L.copingH * 0.5 - 0.012, 0);
    animGroup.add(seaCoping);

    const landCurb = markNamedPart(makeMesh('quay_landward_curb', bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })), matTidal));
    landCurb.position.set(apronLandX + L.curbW * 0.5 + 0.015, L.quayH + L.curbH * 0.5 - 0.012, 0);
    animGroup.add(landCurb);

    // Secondary relief: concrete buttress piers on seaward & landward faces + expansion joints
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, coreH + 0.08, 0.34, 0.022, 1, 2.5));
    for (const [bi, bz] of [[1, -2.15], [2, 0.0], [3, 2.15]]) {
        const seaPil = makeMesh(`quay_sea_buttress_${bi}`, buttressGeo, matTidal);
        seaPil.position.set(wallSeaX + 0.06, L.footingH + coreH * 0.5, bz);
        const landPil = makeMesh(`quay_land_buttress_${bi}`, buttressGeo, matTidal);
        landPil.position.set(-wallSeaX - 0.06, L.footingH + coreH * 0.5, bz);
        animGroup.add(seaPil, landPil);
    }
    buttressGeo.dispose();

    const jointGeo = makeRoundedBox(L.apronW - 0.76, 0.016, 0.065, 0.005, 1, 2.6);
    for (const [ji, jz] of [[1, -1.5], [2, 1.5]]) {
        const expJoint = makeMesh(`quay_expansion_joint_${ji}`, jointGeo, matIron);
        expJoint.position.set(-0.04, L.quayH + 0.004, jz);
        animGroup.add(expJoint);
    }
    jointGeo.dispose();

    // Raised solid hazard stripes along seaward apron edge (>= 0.014m, no polygonOffset)
    const stripeGeo = makeRoundedBox(0.18, 0.016, 0.84, 0.005, 1, 2.6);
    for (let si = 0; si < 4; si++) {
        const sz = -2.16 + si * 1.44;
        const stripe = makeMesh(`quay_hazard_stripe_${si + 1}`, stripeGeo, matHazard);
        stripe.position.set(apronSeaX - L.copingW - 0.16, L.quayH + 0.008, sz);
        animGroup.add(stripe);
    }
    stripeGeo.dispose();

    // Recessed storm drainage grate on apron deck
    const drainMesh = markNamedPart(makeMesh('quay_storm_drain', makeRecessedPanel(0.44, 0.06, 0.58, 0.045, 0.040, 0.006, { upAxis: '+y' }), matIron));
    drainMesh.position.set(apronLandX + L.curbW + 0.42, L.quayH - 0.020, -0.82);
    animGroup.add(drainMesh);

    // 512px Berth Stencil Decal on apron top (+Y)
    const matBerthDecal = makeCanvasDecal('mat_quay_berth_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 84px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BERTH 04', w * 0.5, h * 0.44, w - 72);
        ctx2d.fillStyle = '#F2F4F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('KEEP CLEAR - PORT AUTHORITY', w * 0.5, h * 0.78, w - 64);
    }, { width: 512, height: 224, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal('quay_berth_stencil', apronSlab, matBerthDecal, [1.32, 0.58], {
        face: '+y', offsetUV: [0.68, -0.78], surfaceOffset: 0.005, parent: animGroup
    });

    // Seaward recessed steel dock ladder bay (+X face)
    const ladderH = Math.max(0.95, coreH - 0.06);
    const ladderZ = 1.05;
    const ladderAlcove = markNamedPart(makeMesh('quay_ladder_alcove', makeRecessedPanel(0.16, ladderH, 0.58, 0.055, 0.11, 0.010, { upAxis: '+x' }), matTidal));
    ladderAlcove.position.set(wallSeaX + 0.02, L.footingH + coreH * 0.5, ladderZ);
    animGroup.add(ladderAlcove);

    const lRailGeo = new THREE.CylinderGeometry(0.018, 0.018, ladderH - 0.06, 8);
    const lRungGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.36, 8);
    lRungGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`quay_ladder_rail_${sgn > 0 ? 'f' : 'b'}`, lRailGeo, matSteel);
        rail.position.set(wallSeaX + 0.055, L.footingH + coreH * 0.5, ladderZ + sgn * 0.17);
        animGroup.add(rail);
    }
    const rungCount = Math.max(3, Math.round(ladderH / 0.28));
    for (let ri = 0; ri < rungCount; ri++) {
        const ry = L.footingH + 0.16 + (ri + 0.5) * ((ladderH - 0.24) / rungCount);
        const rung = makeMesh(`quay_ladder_rung_${ri + 1}`, lRungGeo, matSteel);
        rung.position.set(wallSeaX + 0.055, ry, ladderZ);
        animGroup.add(rung);
    }
    lRailGeo.dispose(); lRungGeo.dispose();

    // Landward back-3/4 tie-down anchor rings & utility cable cover plates
    const ringGeo = new THREE.TorusGeometry(0.068, 0.016, 6, 12);
    const ringPlateGeo = makeRoundedBox(0.18, 0.04, 0.18, 0.008, 1, 2.5);
    for (const [ti, tz] of [[1, -1.85], [2, 1.85]]) {
        const plate = makeMesh(`quay_tie_plate_${ti}`, ringPlateGeo, matIron);
        plate.position.set(apronLandX + L.curbW * 0.5 + 0.015, L.quayH + L.curbH + 0.005, tz);
        const ring = makeMesh(`quay_tie_ring_${ti}`, ringGeo, matSteel);
        ring.position.set(apronLandX + L.curbW * 0.5 + 0.015, L.quayH + L.curbH + 0.045, tz);
        ring.rotation.y = Math.PI * 0.5;
        animGroup.add(plate, ring);
    }
    ringGeo.dispose(); ringPlateGeo.dispose();

    // Cast-iron twin-horn mooring bollards & heavy rubber marine fenders (bollardCount: 1..3)
    const bollardZs = bollardCount === 1 ? [0.0] : (bollardCount === 2 ? [-1.65, 1.65] : [-2.10, 0.0, 2.10]);
    const bollardBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40, 0.065, 0.52, 0.014, 1, 2.5));
    const bollardPostGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.18, 0], [L.rBollard * 1.15, 0.06], [L.rBollard * 0.92, 0.14],
        [L.rBollard * 0.88, 0.34], [L.rBollard * 1.24, 0.40], [L.rBollard * 1.20, 0.46], [0, 0.48]
    ], 12);
    const bollardHornGeo = makeRoundedBox(0.14, 0.11, 0.46, 0.028, 1, 2.5);
    const fenderBodyGeo = makeLatheProfile([
        [0, -0.34], [L.rFender * 0.72, -0.34], [L.rFender, -0.26], [L.rFender, 0.26], [L.rFender * 0.72, 0.34], [0, 0.34]
    ], 10);
    const fenderBrkGeo = makeRoundedBox(0.26, 0.075, 0.22, 0.012, 1, 2.6);
    const bollardRefGeo = makeRoundedBox(0.06, 0.032, 0.14, 0.006, 1, 2.6);

    for (let bi = 0; bi < bollardZs.length; bi++) {
        const bz = bollardZs[bi];
        const bx = apronSeaX - L.copingW * 0.5 - 0.015;
        const baseY = L.quayH + L.copingH - 0.015;

        const bBase = markNamedPart(makeMesh(`quay_bollard_base_${bi + 1}`, bollardBaseGeo, matIron));
        bBase.position.set(bx, baseY + 0.028, bz);
        const bPost = makeMesh(`quay_bollard_post_${bi + 1}`, bollardPostGeo, matIron);
        bPost.position.set(bx, baseY + 0.045, bz);
        const bHorn = makeMesh(`quay_bollard_horn_${bi + 1}`, bollardHornGeo, matIron);
        bHorn.position.set(bx, baseY + 0.42, bz);
        const bRef = makeMesh(`quay_bollard_reflector_${bi + 1}`, bollardRefGeo, matBeacon, false);
        bRef.position.set(bx + 0.135, baseY + 0.08, bz);
        animGroup.add(bBase, bPost, bHorn, bRef);

        const fz = Math.abs(bz - ladderZ) < 0.75 ? -0.95 : bz;
        const fY = L.footingH + coreH * 0.54;
        const fender = markNamedPart(makeMesh(`quay_marine_fender_${bi + 1}`, fenderBodyGeo, matRubber));
        fender.position.set(wallSeaX + L.rFender * 0.78, fY, fz);
        const brkTop = makeMesh(`quay_fender_bracket_top_${bi + 1}`, fenderBrkGeo, matIron);
        brkTop.position.set(wallSeaX + 0.07, fY + 0.36, fz);
        const brkBot = makeMesh(`quay_fender_bracket_bot_${bi + 1}`, fenderBrkGeo, matIron);
        brkBot.position.set(wallSeaX + 0.07, fY - 0.36, fz);
        animGroup.add(fender, brkTop, brkBot);
    }
    bollardBaseGeo.dispose(); bollardPostGeo.dispose(); bollardHornGeo.dispose();
    fenderBodyGeo.dispose(); fenderBrkGeo.dispose(); bollardRefGeo.dispose();

    // Optional embedded dual steel gantry crane rails (hasCraneRails)
    if (hasCraneRails) {
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.048, L.snap, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
        const channelGeo = makeRoundedBox(0.20, 0.018, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
        const clipGeo = makeRoundedBox(0.14, 0.022, 0.09, 0.004, 1, 2.6);
        for (const [ri, sgn] of [[1, -1], [2, 1]]) {
            const rx = L.railCenterX + sgn * (L.railGauge * 0.5);
            const chan = makeMesh(`quay_rail_channel_${ri}`, channelGeo, matTidal);
            chan.position.set(rx, L.quayH + 0.006, 0);
            const rail = markNamedPart(makeMesh(`quay_crane_rail_${ri}`, railGeo, matSteel));
            rail.position.set(rx, L.quayH + 0.032, 0);
            animGroup.add(chan, rail);
            for (const cz of [-2.25, -0.75, 0.75, 2.25]) {
                const clip = makeMesh(`quay_rail_clip_${ri}_${cz}`, clipGeo, matIron);
                clip.position.set(rx, L.quayH + 0.016, cz);
                animGroup.add(clip);
            }
        }
        railGeo.dispose(); channelGeo.dispose(); clipGeo.dispose();
    }

    // Optional harbor navigation lamp post + life-ring rescue station (hasHarborFixtures)
    if (hasHarborFixtures) {
        const lampX = apronLandX + L.curbW * 0.5 + 0.015;
        const lampZ = -0.35;
        const lampBaseY = L.quayH + L.curbH - 0.015;

        const plinth = makeMesh('quay_lamp_plinth', makeRoundedBox(0.28, 0.24, 0.28, 0.020, 1, 2.5), matIron);
        plinth.position.set(lampX, lampBaseY + 0.11, lampZ);
        const poleGeo = makeLatheProfile([
            [0, 0], [L.rPost * 1.45, 0], [L.rPost * 1.35, 0.35], [L.rPost, 0.55], [L.rPost * 0.82, 2.15], [L.rPost * 1.15, 2.22], [0, 2.24]
        ], 10);
        const pole = markNamedPart(makeMesh('quay_lamp_pole', poleGeo, matSteel));
        pole.position.set(lampX, lampBaseY + 0.20, lampZ);
        poleGeo.dispose();

        const armStart = [lampX, lampBaseY + 2.26, lampZ];
        const armEnd = [lampX + 0.68, lampBaseY + 2.42, lampZ];
        const lampArm = makeStrutBetween('quay_lamp_arm', armStart, armEnd, [0.032, 0.026], matSteel, { embed: 0.025, radialSeg: 8, parent: animGroup });
        const lampHood = makeMesh('quay_lamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.09, 0.24, 0.018, 1, 2.5)), matIron);
        lampHood.position.set(armEnd[0] + 0.06, armEnd[1] - 0.02, lampZ);
        const lampLens = makeMesh('quay_lamp_lens', makeRoundedBox(0.28, 0.065, 0.18, 0.016, 1, 2.5), matBeacon, false);
        lampLens.position.set(armEnd[0] + 0.06, armEnd[1] - 0.075, lampZ);
        const lampGlass = makeMesh('quay_lamp_glass', makeRoundedBox(0.32, 0.095, 0.21, 0.018, 1, 2.5), matGlass, false);
        lampGlass.position.set(armEnd[0] + 0.06, armEnd[1] - 0.080, lampZ);
        animGroup.add(plinth, pole, lampArm, lampHood, lampLens, lampGlass);

        // Life-ring rescue cabinet on landward curb (+Z end)
        const cabZ = 0.85;
        const cabPost = makeMesh('quay_lifering_post', makeRoundedBox(0.08, 0.96, 0.08, 0.012, 1, 2.5), matSteel);
        cabPost.position.set(lampX, lampBaseY + 0.46, cabZ);
        const cabBox = markNamedPart(makeMesh('quay_lifering_cabinet', makeRecessedPanel(0.18, 0.62, 0.62, 0.045, 0.11, 0.014, { upAxis: '+x' }), matHazard));
        cabBox.position.set(lampX + 0.07, lampBaseY + 0.86, cabZ);
        const buoyGeo = new THREE.TorusGeometry(L.rBuoy, 0.058, 8, 16);
        buoyGeo.rotateY(Math.PI * 0.5);
        const lifeRing = makeMesh('quay_lifering_buoy', buoyGeo, matLifebuoy);
        lifeRing.position.set(lampX + 0.12, lampBaseY + 0.86, cabZ);
        buoyGeo.dispose();
        animGroup.add(cabPost, cabBox, lifeRing);
    }

    addSocket('entry_port', animGroup, [0, L.quayH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.quayH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(animGroup, { name: 'col_quay_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}