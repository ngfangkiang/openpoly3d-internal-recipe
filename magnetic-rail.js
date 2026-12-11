// Asset: magnetic_rail | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6m modular maglev linear-induction rail with terraced box-girder, copper stator coils, gleaming levitation rails, and optional acoustic containment walls.
// Rig: static_diorama | Pivot: bottom-center (locked 6.0m) | Sockets: entry_port, exit_port

export const meta = {
    id: 'magnetic_rail',
    name: 'Magnetic Rail',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_rail_6m', 'tiling_surface', 'maglev_guideway'],
    sceneTags: ['magnetic', 'rail', 'maglev', 'track', 'railway', 'metro', 'scifi', 'modular', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_titanium', options: ['metro_titanium', 'cyber_obsidian', 'industrial_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        guidewayHeight: { type: 'number', group: 'proportion', default: 0.38, min: 0.26, max: 0.54, step: 0.04 },
        coilCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasSafetyWall: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Metro Titanium Maglev', values: { colorway: 'metro_titanium', accentColor: '', guidewayHeight: 0.38, coilCount: 6, hasSafetyWall: true, nightMode: false } },
        compact_min: { label: 'Low-Profile Open Rail', values: { colorway: 'metro_titanium', accentColor: '', guidewayHeight: 0.26, coilCount: 4, hasSafetyWall: false, nightMode: false } },
        grand_max: { label: 'Heavy Hazard Guideway', values: { colorway: 'industrial_hazard', accentColor: '', guidewayHeight: 0.54, coilCount: 8, hasSafetyWall: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Express', values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', guidewayHeight: 0.46, coilCount: 6, hasSafetyWall: true, nightMode: true } },
        alt_silhouette: { label: 'Open High-Density Stator', values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', guidewayHeight: 0.34, coilCount: 8, hasSafetyWall: false, nightMode: false } }
    },
    relatedAssets: ['maglev_express_train', 'magnetic_rail_curve', 'maglev_station_platform', 'magnetic_rail_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_titanium', 'cyber_obsidian', 'industrial_hazard'], 'metro_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const guidewayHeight = clamp(options.guidewayHeight, 0.26, 0.54, 0.38);
    const coilCount = clampInt(options.coilCount, 4, 8, 6);
    const hasSafetyWall = options.hasSafetyWall !== undefined ? Boolean(options.hasSafetyWall) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, guidewayHeight, coilCount, hasSafetyWall, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const weather = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

    const PALETTES = {
        metro_titanium: {
            bed: '#68707C', beam: '#C8D1DC', trim: '#343B46',
            steel: '#C4D0DC', copper: '#C97B3C', wall: '#AEB8C4', glow: '#00E5FF', stripe: '#2F6FD6'
        },
        cyber_obsidian: {
            bed: '#282E38', beam: '#3B4454', trim: '#1E232C',
            steel: '#9AA8B8', copper: '#B86E42', wall: '#2F3745', glow: '#00E5FF', stripe: '#FF3B6B'
        },
        industrial_hazard: {
            bed: '#5E6268', beam: '#8A919C', trim: '#2E333B',
            steel: '#B8C4D0', copper: '#D48A3B', wall: '#D4A24C', glow: '#FF9E2C', stripe: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        subW: 4.40,
        subH: 0.14,
        walkwayW: 0.56,
        walkwayX: 1.82,
        walkwayH: 0.18,
        girderW: 3.04,
        guidewayH: guidewayHeight,
        deckTopY: 0.14 + guidewayHeight,
        shoulderW: 0.44,
        shoulderH: 0.10,
        shoulderX: 1.28,
        railX: 0.84,
        insulatorW: 0.20,
        insulatorH: 0.055,
        railW: 0.14,
        railH: 0.082,
        coilW: 0.92,
        coilH: 0.048,
        wallX: 1.76,
        wallW: 0.14,
        wallH: 0.36
    });

    const matBed = makeMat('mat_rail_bed', 'stone_mineral', {
        color: pal.bed, roughness: 0.89, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: weather
    });
    const matBeam = makeMat('mat_rail_beam', 'primary_surface', {
        color: pal.beam, roughness: 0.54, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines', weathering: weather
    });
    const matTrim = makeMat('mat_rail_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08,
        microTexture: true, microKind: 'carbon_weave', weathering: weather
    });
    const matWall = makeMat('mat_rail_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.58, metalness: 0.12,
        microTexture: true, microKind: 'panel_lines', weathering: weather
    });
    const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matCopper = makeMat('mat_rail_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matFlux = makeMat('mat_rail_flux', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_rail_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 30, 38, 0.82)';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 3; i++) {
            const cy = 62 + i * 38;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, cy);
            ctx.lineTo(w * 0.78, cy + 26);
            ctx.lineTo(w * 0.66, cy + 26);
            ctx.lineTo(w * 0.5, cy + 11);
            ctx.lineTo(w * 0.34, cy + 26);
            ctx.lineTo(w * 0.22, cy + 26);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAG-LEV', w * 0.5, h - 68, w - 64);
        ctx.fillStyle = pal.glow;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('HV 480V', w * 0.5, h - 34, w - 64);
    }, { width: 256, height: 320, roughness: 0.46, metalness: 0.06, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rail_bed) matByName.mat_rail_bed.color.set(p.bed);
        if (matByName.mat_rail_beam) matByName.mat_rail_beam.color.set(p.beam);
        if (matByName.mat_rail_trim) matByName.mat_rail_trim.color.set(p.trim);
        if (matByName.mat_rail_wall) matByName.mat_rail_wall.color.set(p.wall);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
        if (matByName.mat_rail_copper) matByName.mat_rail_copper.color.set(p.copper);
        if (matByName.mat_rail_flux) {
            matByName.mat_rail_flux.color.set(g);
            setDayEmissive(matByName.mat_rail_flux, g, 0.28);
            setNightEmissive(matByName.mat_rail_flux, g, 1.48);
        }
    });

    // Layer 1: Sub-base concrete plinth (strictly 6.0m flush along Z)
    const subBase = markNamedPart(makeMesh(
        'rail_subbase_slab',
        makeRoundedBox(L.subW, L.subH, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matBed
    ));
    subBase.position.set(0, L.subH * 0.5, 0);
    animGroup.add(subBase);

    // Layer 2: Elevated maglev box-girder guideway
    const girderH = L.guidewayH + 0.02;
    const girder = markNamedPart(makeMesh(
        'rail_guideway_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(L.girderW, girderH, L.snap, 0.022, { segments: 1, smoothness: smooth, flatAxes: ['z'] })),
        matBeam
    ));
    girder.position.set(0, L.subH - 0.02 + girderH * 0.5, 0);
    animGroup.add(girder);

    // Structural cross-rib piers under girder shoulders
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.girderW + 0.16, L.guidewayH * 0.72, 0.24, 0.014, 1, smooth));
    for (const [idx, rz] of [-2.0, 0, 2.0].entries()) {
        const rib = makeMesh(`rail_pier_rib_${idx + 1}`, ribGeo, matTrim);
        rib.position.set(0, L.subH + L.guidewayH * 0.34, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Central linear-induction stator coil array
    const coilPitch = L.snap / coilCount;
    const coilLen = Math.min(0.62, coilPitch * 0.62);
    const coilHouseGeo = makeRoundedBox(L.coilW, L.coilH, coilLen, 0.009, 1, smooth);
    const coilCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coilW * 0.76, L.coilH + 0.018, coilLen * 0.54, 0.008, 1, smooth));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.044, 0.14, 0.006, 1, smooth));

    for (let i = 0; i < coilCount; i++) {
        const cz = -L.snap * 0.5 + (i + 0.5) * coilPitch;
        const house = makeMesh(`stator_coil_housing_${i + 1}`, coilHouseGeo, matTrim);
        house.position.set(0, L.deckTopY + L.coilH * 0.5 - 0.008, cz);
        animGroup.add(house);

        const core = makeMesh(`stator_coil_core_${i + 1}`, coilCoreGeo, matCopper);
        core.position.set(0, L.deckTopY + (L.coilH + 0.018) * 0.5 - 0.004, cz);
        animGroup.add(core);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cl = makeMesh(`stator_clamp_${tag}_${i + 1}`, clampGeo, matSteel);
            cl.position.set(sgn * (L.coilW * 0.5 + 0.04), L.deckTopY + 0.014, cz);
            animGroup.add(cl);
        }
    }
    coilHouseGeo.dispose();
    coilCoreGeo.dispose();
    clampGeo.dispose();

    // Modular inductive bus-bar couplers at front & rear boundaries (inside ±3.0m)
    const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18, 0.036, 0.10, 0.006, 1, smooth));
    for (const [idx, cz] of [-2.93, 2.93].entries()) {
        const cpl = makeMesh(idx === 0 ? 'rail_coupler_rear' : 'rail_coupler_front', couplerGeo, matSteel);
        cpl.position.set(0, L.deckTopY + 0.010, cz);
        animGroup.add(cpl);
    }
    couplerGeo.dispose();

    // Shared side hardware geometries
    const hatchGeo = makeRecessedPanel(0.34, 0.05, 0.48, 0.04, 0.032, 0.006, { upAxis: '+y' });
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.wallH + 0.16, 0.16, 0.012, 1, smooth));
    const beaconGeo = makeRoundedBox(0.09, 0.032, 0.09, 0.006, 1, smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        // Side service walkway / cable duct
        const duct = markNamedPart(makeMesh(
            `rail_cable_duct_${tag}`,
            makeRoundedBox(L.walkwayW, L.walkwayH, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matTrim
        ));
        duct.position.set(sgn * L.walkwayX, L.subH - 0.02 + L.walkwayH * 0.5, 0);
        animGroup.add(duct);

        // Recessed inspection hatches on service walkways
        for (const [hIdx, hz] of [-1.6, 1.6].entries()) {
            const hatch = makeMesh(`rail_hatch_${tag}_${hIdx + 1}`, hatchGeo, matSteel);
            hatch.position.set(sgn * L.walkwayX, L.subH + L.walkwayH - 0.032, hz);
            animGroup.add(hatch);
        }

        // Raised outer shoulder curb framing the stator trough
        const shoulder = markNamedPart(makeMesh(
            `rail_shoulder_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderW, L.shoulderH, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] })),
            matBeam
        ));
        shoulder.position.set(sgn * L.shoulderX, L.deckTopY + L.shoulderH * 0.5 - 0.012, 0);
        animGroup.add(shoulder);

        // Unobstructed top-surface safety stencil decal on shoulder curbs
        mountSurfaceDecal(`rail_deck_stencil_${tag}`, shoulder, matStencil, [0.34, 0.42], {
            face: '+y', surfaceOffset: 0.0045, offsetUV: [0, sgn * 1.45]
        });

        // Elastomer insulator base + gleaming steel magnetic levitation rail + inward flux strip
        const insul = makeMesh(
            `mag_insulator_${tag}`,
            makeRoundedBox(L.insulatorW, L.insulatorH, L.snap, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matTrim
        );
        insul.position.set(sgn * L.railX, L.deckTopY + L.insulatorH * 0.5 - 0.010, 0);
        animGroup.add(insul);

        const railTrack = markNamedPart(makeMesh(
            `mag_rail_track_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.snap, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['z'] })),
            matSteel
        ));
        railTrack.position.set(sgn * L.railX, L.deckTopY + L.insulatorH + L.railH * 0.5 - 0.018, 0);
        animGroup.add(railTrack);

        const fluxStrip = markNamedPart(makeMesh(
            `mag_flux_strip_${tag}`,
            makeRoundedBox(0.028, 0.026, L.snap, 0.005, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matFlux, false
        ));
        fluxStrip.position.set(sgn * (L.railX - L.railW * 0.5 - 0.006), L.deckTopY + L.insulatorH + L.railH * 0.44 - 0.018, 0);
        animGroup.add(fluxStrip);

        // Optional aerodynamic acoustic/safety containment wall
        if (hasSafetyWall) {
            const wallBaseY = L.subH + L.walkwayH - 0.02;
            const wall = markNamedPart(makeMesh(
                `safety_wall_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] })),
                matWall
            ));
            wall.position.set(sgn * L.wallX, wallBaseY + L.wallH * 0.5 + 0.06, 0);
            animGroup.add(wall);

            const handrail = makeMesh(
                `safety_handrail_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.048, L.snap, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['z'] })),
                matSteel
            );
            handrail.position.set(sgn * L.wallX, wallBaseY + L.wallH + 0.075, 0);
            animGroup.add(handrail);

            for (const [pIdx, pz] of [-2.0, 0, 2.0].entries()) {
                const st = makeMesh(`safety_stanchion_${tag}_${pIdx + 1}`, stanchionGeo, matTrim);
                st.position.set(sgn * L.wallX, wallBaseY + (L.wallH + 0.16) * 0.5 - 0.04, pz);
                animGroup.add(st);

                const bcn = makeMesh(`safety_beacon_${tag}_${pIdx + 1}`, beaconGeo, matFlux, false);
                bcn.position.set(sgn * L.wallX, wallBaseY + L.wallH + 0.112, pz);
                animGroup.add(bcn);
            }
        }
    }
    hatchGeo.dispose();
    stanchionGeo.dispose();
    beaconGeo.dispose();

    // Asymmetric hero focal detail: +X trackside magnetic telemetry & power relay cabinet
    const relayBaseY = L.subH + L.walkwayH - 0.02;
    const relayBox = markNamedPart(makeMesh(
        'trackside_relay_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.42, 0.48, 0.014, 1, smooth)),
        matTrim
    ));
    relayBox.position.set(2.01, relayBaseY + 0.20, 0.18);
    animGroup.add(relayBox);

    const relayFace = makeMesh(
        'trackside_relay_face',
        makeRecessedPanel(0.04, 0.24, 0.30, 0.032, 0.024, 0.005, { upAxis: '+x' }),
        matSteel
    );
    relayFace.position.set(2.125, relayBaseY + 0.22, 0.18);
    animGroup.add(relayFace);

    const relayLed = makeMesh(
        'trackside_relay_led',
        makeRoundedBox(0.024, 0.042, 0.14, 0.005, 1, smooth),
        matFlux, false
    );
    relayLed.position.set(2.132, relayBaseY + 0.35, 0.18);
    animGroup.add(relayLed);

    makeStrutBetween(
        'trackside_relay_conduit',
        [1.90, relayBaseY + 0.14, 0.18],
        [1.48, L.subH + L.guidewayH * 0.55, 0.18],
        [0.028, 0.028],
        matCopper,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
    );

    const railTopY = L.deckTopY + L.insulatorH + L.railH - 0.018;
    addSocket('entry_port', animGroup, [0, railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(animGroup, { name: 'col_magnetic_rail', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}