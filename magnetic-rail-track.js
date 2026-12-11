// Asset: magnetic_rail_track | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m maglev linear-induction guideway with flush Z-seams, copper stator coils, and optional acoustic barriers.
// Rig: static_diorama | Pivot: bottom-center | AlignMode: locked (6.0m gridSnap, zero scale knob)

export const meta = {
    id: 'magnetic_rail_track',
    name: 'Magnetic Rail Track',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'maglev_guideway'],
    sceneTags: ['maglev', 'magnetic', 'rail', 'track', 'railway', 'metro', 'futuristic', 'modular', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'maglev_titanium', options: ['maglev_titanium', 'metro_cobalt', 'cyber_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        guidewayHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.02 },
        coilCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasAcousticBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Titanium Maglev Line', values: { colorway: 'maglev_titanium', accentColor: '', guidewayHeight: 0.36, coilCount: 6, hasAcousticBarrier: true, nightMode: false } },
        compact_min: { label: 'Open Low-Profile Track', values: { colorway: 'maglev_titanium', accentColor: '', guidewayHeight: 0.26, coilCount: 4, hasAcousticBarrier: false, nightMode: false } },
        grand_max: { label: 'Heavy High-Flux Viaduct', values: { colorway: 'metro_cobalt', accentColor: '', guidewayHeight: 0.48, coilCount: 8, hasAcousticBarrier: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Express', values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', guidewayHeight: 0.40, coilCount: 7, hasAcousticBarrier: true, nightMode: true } },
        alt_silhouette: { label: 'Open Cobalt Spur', values: { colorway: 'metro_cobalt', accentColor: '#FF9E2C', guidewayHeight: 0.32, coilCount: 5, hasAcousticBarrier: false, nightMode: false } }
    },
    relatedAssets: ['maglev_bullet_train', 'metro_station_canopy', 'railway_signal_gantry', 'elevated_viaduct_pier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['maglev_titanium', 'metro_cobalt', 'cyber_obsidian'], 'maglev_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const guidewayHeight = clamp(options.guidewayHeight, 0.26, 0.48, 0.36);
    const coilCount = clampInt(options.coilCount, 4, 8, 6);
    const hasAcousticBarrier = options.hasAcousticBarrier !== undefined ? Boolean(options.hasAcousticBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, guidewayHeight, coilCount, hasAcousticBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        maglev_titanium: { concrete: '#6F7782', deck: '#CFD7E0', alloy: '#3A424D', rail: '#C4D0DC', copper: '#D4944C', glass: '#8FD3F4', glow: '#00E5FF', signBg: '#1D2530' },
        metro_cobalt: { concrete: '#666E7A', deck: '#3E6596', alloy: '#2D3542', rail: '#BCC8D4', copper: '#D8A24A', glass: '#7CC6F0', glow: '#38D9FF', signBg: '#1A2D46' },
        cyber_obsidian: { concrete: '#2A2F38', deck: '#38404D', alloy: '#1E232B', rail: '#9EB0C2', copper: '#C77A42', glass: '#58C4E8', glow: '#00E5FF', signBg: '#141922' }
    };
    const pal = PALETTES[colorway] || PALETTES.maglev_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const subH = guidewayHeight * 0.44;
    const beamH = guidewayHeight * 0.56;
    const deckTopY = subH + beamH;
    const troughH = 0.07;
    const troughTopY = subH + troughH;
    const railH = 0.11;
    const railCapH = 0.036;
    const railTopY = deckTopY + railH + railCapH;
    const barrierH = 0.72;

    const L = strictLayout({
        snap: 6.0,
        subW: 4.64,
        subH,
        troughW: 2.00,
        troughH,
        troughTopY,
        beamW: 1.26,
        beamH,
        beamCenterX: 1.64,
        deckTopY,
        railX: 1.24,
        railW: 0.20,
        railH,
        railCapW: 0.25,
        railCapH,
        railTopY,
        barrierX: 2.14,
        barrierH,
        coilCount,
        hasAcousticBarrier
    });

    const matConcrete = makeMat('mat_maglev_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matGuideway = makeMat('mat_maglev_guideway', 'primary_surface', {
        color: pal.deck, roughness: 0.54, metalness: 0.14, hdrMetalness: 0.32,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matAlloy = makeMat('mat_maglev_alloy', 'secondary_trim', {
        color: pal.alloy, roughness: 0.40, metalness: 0.42, hdrMetalness: 0.74
    });
    const matRail = makeMat('mat_maglev_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCopper = makeMat('mat_maglev_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_maglev_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matFlux = makeMat('mat_maglev_flux', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDeckStencil = makeCanvasDecal('mat_maglev_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(18, 22, w - 36, 18);
        ctx.fillRect(18, h - 40, w - 36, 18);
        ctx.fillStyle = '#1D2530';
        for (let i = 0; i < 8; i++) {
            const x0 = 26 + i * 62;
            ctx.beginPath();
            ctx.moveTo(x0, 22); ctx.lineTo(x0 + 24, 22); ctx.lineTo(x0 + 10, 40); ctx.lineTo(x0 - 14, 40);
            ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(x0, h - 40); ctx.lineTo(x0 + 24, h - 40); ctx.lineTo(x0 + 10, h - 22); ctx.lineTo(x0 - 14, h - 22);
            ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#E8F4FA';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAGLEV LINE', w * 0.5, h * 0.42, w - 56);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('HIGH FLUX // CLEAR', w * 0.5, h * 0.65, w - 56);
    }, { width: 512, height: 256, roughness: 0.58, metalness: 0.05, alphaTest: 0.2, polygonOffset: true });

    const matSectorSign = makeCanvasDecal('mat_maglev_sector_sign', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAG-04', w * 0.5, h * 0.36, w - 56);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('480 KM/H', w * 0.5, h * 0.72, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.36, metalness: 0.12, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.maglev_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_maglev_concrete) matByName.mat_maglev_concrete.color.set(p.concrete);
        if (matByName.mat_maglev_guideway) matByName.mat_maglev_guideway.color.set(p.deck);
        if (matByName.mat_maglev_alloy) matByName.mat_maglev_alloy.color.set(p.alloy);
        if (matByName.mat_maglev_rail) matByName.mat_maglev_rail.color.set(p.rail);
        if (matByName.mat_maglev_copper) matByName.mat_maglev_copper.color.set(p.copper);
        if (matByName.mat_maglev_glass) matByName.mat_maglev_glass.color.set(p.glass);
        if (matByName.mat_maglev_flux) {
            matByName.mat_maglev_flux.color.set(g);
            setDayEmissive(matByName.mat_maglev_flux, g, 0.28);
            setNightEmissive(matByName.mat_maglev_flux, g, 1.55);
        }
        if (matByName.mat_maglev_sector_sign) {
            setDayEmissive(matByName.mat_maglev_sector_sign, g, 0.12);
            setNightEmissive(matByName.mat_maglev_sector_sign, g, 0.65);
        }
    });

    // 1. Primary Massing: Concrete Sub-Base + Central Induction Trough + Twin Guideway Beams (flush Z seams)
    const subBase = markNamedPart(makeMesh(
        'maglev_subbase_slab',
        makeRoundedBox(L.subW, L.subH, L.snap, 0.022, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcrete
    ));
    subBase.position.set(0, L.subH * 0.5, 0);
    animGroup.add(subBase);

    const troughDeck = markNamedPart(makeMesh(
        'induction_trough_deck',
        makeRoundedBox(L.troughW, L.troughH, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matAlloy
    ));
    troughDeck.position.set(0, L.subH + L.troughH * 0.5, 0);
    animGroup.add(troughDeck);

    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.snap, 0.020, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const railStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const railCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railCapW, L.railCapH, L.snap, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const drainGeo = makeRecessedPanel(0.32, 0.044, 0.54, 0.036, 0.030, 0.006, { upAxis: '+y' });
    const edgeNodeGeo = makeRoundedBox(0.055, 0.020, 0.24, 0.006, 1, 2.5);

    const deckColliders = [subBase, troughDeck];
    let beamL = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beam = markNamedPart(makeMesh(`guideway_beam_${tag}`, beamGeo, matGuideway));
        beam.position.set(sgn * L.beamCenterX, L.subH + L.beamH * 0.5, 0);
        animGroup.add(beam);
        deckColliders.push(beam);
        if (sgn > 0) beamL = beam;

        const railStem = markNamedPart(makeMesh(`mag_rail_stem_${tag}`, railStemGeo, matAlloy));
        railStem.position.set(sgn * L.railX, L.deckTopY + L.railH * 0.5 - 0.006, 0);
        animGroup.add(railStem);

        const railCap = markNamedPart(makeMesh(`mag_rail_cap_${tag}`, railCapGeo, matRail));
        railCap.position.set(sgn * L.railX, L.deckTopY + L.railH + L.railCapH * 0.5 - 0.006, 0);
        animGroup.add(railCap);

        const serviceBay = markNamedPart(makeMesh(`service_junction_bay_${tag}`, drainGeo, matAlloy));
        serviceBay.position.set(sgn * 1.76, L.deckTopY - 0.012, sgn * 1.45);
        animGroup.add(serviceBay);

        for (const ez of [-2.1, -0.7, 0.7, 2.1]) {
            const guideLamp = makeMesh(`flux_guide_node_${tag}_${ez}`, edgeNodeGeo, matFlux, false);
            guideLamp.position.set(sgn * 1.06, L.deckTopY + 0.008, ez);
            animGroup.add(guideLamp);
        }
    }
    beamGeo.dispose(); railStemGeo.dispose(); railCapGeo.dispose(); drainGeo.dispose(); edgeNodeGeo.dispose();

    // 2. Central Linear-Induction Stator Coil Modules & Rail Tie-Clamps
    const coilPitch = L.snap / L.coilCount;
    const cradleDepth = Math.min(0.46, coilPitch * 0.56);
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.56, 0.072, cradleDepth, 0.014, 1, 2.5));
    const windingGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.36, 0.044, cradleDepth * 0.24, 0.010, 1, 2.6));
    const fluxBarGeo = makeRoundedBox(1.22, 0.022, cradleDepth * 0.16, 0.005, 1, 2.5);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.056, 0.18, 0.008, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.024, 6);

    for (let i = 0; i < L.coilCount; i++) {
        const cz = -L.snap * 0.5 + (i + 0.5) * coilPitch;
        const cradle = makeMesh(`stator_cradle_${i + 1}`, cradleGeo, matAlloy);
        cradle.position.set(0, L.troughTopY + 0.028, cz);
        animGroup.add(cradle);

        for (const wz of [-cradleDepth * 0.28, cradleDepth * 0.28]) {
            const winding = makeMesh(`stator_winding_${i + 1}_${wz > 0 ? 'f' : 'b'}`, windingGeo, matCopper);
            winding.position.set(0, L.troughTopY + 0.078, cz + wz);
            animGroup.add(winding);
        }

        const fluxBar = makeMesh(`stator_flux_bar_${i + 1}`, fluxBarGeo, matFlux, false);
        fluxBar.position.set(0, L.troughTopY + 0.072, cz);
        animGroup.add(fluxBar);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const clampMesh = makeMesh(`rail_clamp_${tag}_${i + 1}`, clampGeo, matAlloy);
            clampMesh.position.set(sgn * L.railX, L.deckTopY + 0.022, cz);
            animGroup.add(clampMesh);

            const bolt = makeMesh(`rail_clamp_bolt_${tag}_${i + 1}`, boltGeo, matRail);
            bolt.position.set(sgn * (L.railX + sgn * 0.125), L.deckTopY + 0.056, cz);
            animGroup.add(bolt);
        }
    }
    cradleGeo.dispose(); windingGeo.dispose(); fluxBarGeo.dispose(); clampGeo.dispose(); boltGeo.dispose();

    // 3. Top-Down Warning Stencil Decal on Left Walkway (unobstructed +Y face)
    if (beamL) {
        mountSurfaceDecal('maglev_walkway_stencil', beamL, matDeckStencil, [0.46, 0.92], {
            face: '+y', surfaceOffset: 0.0045, offsetUV: [0.16, 1.35], rollDeg: 90, conformToSurface: 'auto'
        });
    }

    // 4. Optional Acoustic Containment Barriers + Asymmetric Signal Telemetry Pylon
    const barrierNodesL = [];
    const barrierNodesR = [];
    if (L.hasAcousticBarrier) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.barrierH, 0.12, 0.014, 1, 2.5));
        const baseSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.18, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
        const topBusGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.075, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
        const glassPanelGeo = makeRoundedBox(0.036, L.barrierH - 0.28, 1.82, 0.006, 1, 2.5);
        const postZs = [-2.0, 0.0, 2.0];
        const panelZs = [-2.0 + 1.0, 0.0 + 1.0];

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.barrierX;
            const bList = sgn > 0 ? barrierNodesL : barrierNodesR;

            const skirt = markNamedPart(makeMesh(`acoustic_skirt_${tag}`, baseSkirtGeo, matGuideway));
            skirt.position.set(bx, L.deckTopY + 0.08, 0);
            animGroup.add(skirt);
            bList.push(skirt);

            const topBus = markNamedPart(makeMesh(`power_busbar_${tag}`, topBusGeo, matRail));
            topBus.position.set(bx, L.deckTopY + L.barrierH - 0.02, 0);
            animGroup.add(topBus);
            bList.push(topBus);

            for (const pz of postZs) {
                const post = makeMesh(`barrier_stanchion_${tag}_${pz}`, postGeo, matAlloy);
                post.position.set(bx, L.deckTopY + L.barrierH * 0.5 - 0.025, pz);
                animGroup.add(post);
                bList.push(post);
            }

            for (const gz of [-2.48, -1.0, 1.0, 2.48]) {
                const isEnd = Math.abs(gz) > 2.0;
                const gGeo = isEnd ? makeRoundedBox(0.036, L.barrierH - 0.28, 0.88, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }) : glassPanelGeo;
                const gPanel = makeMesh(`acoustic_glass_${tag}_${gz}`, gGeo, matGlass, false);
                gPanel.position.set(bx, L.deckTopY + 0.17 + (L.barrierH - 0.28) * 0.5, gz);
                animGroup.add(gPanel);
                if (isEnd) gGeo.dispose();
            }
        }
        postGeo.dispose(); baseSkirtGeo.dispose(); topBusGeo.dispose(); glassPanelGeo.dispose();

        // Asymmetric Trackside Telemetry & Sector Signal Pylon (Right Side, Z = +1.55)
        const pylonX = -L.barrierX + 0.04;
        const pylonZ = 1.55;
        const pylonMast = markNamedPart(makeMesh(
            'telemetry_pylon_mast',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, 1.38, 0.14, 0.016, 1, 2.5)),
            matAlloy
        ));
        pylonMast.position.set(pylonX, L.deckTopY + 0.66, pylonZ);
        animGroup.add(pylonMast);
        barrierNodesR.push(pylonMast);

        const signHousing = markNamedPart(makeMesh(
            'telemetry_sign_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.34, 0.62, 0.016, 1, 2.5)),
            matGuideway
        ));
        signHousing.position.set(pylonX + 0.05, L.deckTopY + 1.18, pylonZ);
        animGroup.add(signHousing);

        mountSurfaceDecal('telemetry_sector_decal', signHousing, matSectorSign, [0.54, 0.27], {
            face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const beaconLens = makeMesh(
            'telemetry_beacon_lens',
            makeRoundedBox(0.08, 0.09, 0.10, 0.014, 1, 2.5),
            matFlux,
            false
        );
        beaconLens.position.set(pylonX, L.deckTopY + 1.38, pylonZ);
        animGroup.add(beaconLens);
    }

    // 5. Modular 6.0m Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(deckColliders, { name: 'col_maglev_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (L.hasAcousticBarrier && barrierNodesL.length && barrierNodesR.length) {
        addAutoCollider(barrierNodesL, { name: 'col_barrier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
        addAutoCollider(barrierNodesR, { name: 'col_barrier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}