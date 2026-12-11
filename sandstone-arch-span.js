// Asset: sandstone_arch_span | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m sculpted sandstone arch bridge span with traversable vault, voussoirs & lanterns.
export const meta = {
    id: 'sandstone_arch_span',
    name: 'Sandstone Arch Span',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'bridge_span'],
    sceneTags: ['bridge', 'arch', 'sandstone', 'span', 'viaduct', 'desert', 'modular', 'stone'],
    region: ['arid_desert', 'ancient_egypt', 'arabian_bazaar'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_ochre', options: ['desert_ochre', 'red_canyon', 'sunlit_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.2 },
        ribCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasParapet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Desert Ochre Viaduct', values: { colorway: 'desert_ochre', accentColor: '', archHeight: 2.2, ribCount: 5, hasParapet: true, nightMode: false } },
        compact_min: { label: 'Low Open Causeway', values: { colorway: 'desert_ochre', accentColor: '', archHeight: 1.6, ribCount: 3, hasParapet: false, nightMode: false } },
        grand_max: { label: 'Grand Red Canyon Span', values: { colorway: 'red_canyon', accentColor: '', archHeight: 2.8, ribCount: 7, hasParapet: true, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Night Span', values: { colorway: 'desert_ochre', accentColor: '#FF9E2C', archHeight: 2.4, ribCount: 5, hasParapet: true, nightMode: true } },
        alt_silhouette: { label: 'Sunlit Limestone Arch', values: { colorway: 'sunlit_limestone', accentColor: '#00E5FF', archHeight: 2.0, ribCount: 5, hasParapet: false, nightMode: false } }
    },
    relatedAssets: ['sandstone_bridge_ramp', 'desert_aqueduct_pillar', 'canyon_tunnel_portal', 'sandstone_watch_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_ochre', 'red_canyon', 'sunlit_limestone'], 'desert_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.6, 2.8, 2.2);
    const ribCount = clampInt(options.ribCount, 3, 7, 5);
    const hasParapet = options.hasParapet !== undefined ? Boolean(options.hasParapet) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, ribCount, hasParapet, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        desert_ochre: {
            stone: '#D6A86C', trim: '#B37D45', paving: '#8F7556',
            bronze: '#C99646', iron: '#3A414A', sand: '#E4C588', glow: '#FF9E2C'
        },
        red_canyon: {
            stone: '#C26C4A', trim: '#92482F', paving: '#785648',
            bronze: '#D4A24C', iron: '#383B42', sand: '#D99E72', glow: '#FF8A2C'
        },
        sunlit_limestone: {
            stone: '#DDD0BA', trim: '#B4A286', paving: '#8A8478',
            bronze: '#C29A52', iron: '#434A54', sand: '#E8DEC6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        bridgeW: 5.4,
        roadW: 4.0,
        walkW: 0.7,
        archH: archHeight,
        archHalfSpan: 1.92,
        springY: Math.max(0.55, archHeight * 0.44),
        spandrelCrownH: 0.42,
        deckH: 0.22,
        curbH: 0.18,
        parapetH: 0.76,
        parapetW: 0.34,
        pierD: 1.08,
        footingH: 0.28,
        deckBotY: archHeight + 0.42,
        deckY: archHeight + 0.42 + 0.22,
        walkY: archHeight + 0.42 + 0.22 + 0.18,
        ribCount,
        hasParapet
    });

    const matStone = makeMat('mat_sandstone_main', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, microTexture: true, microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_sandstone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.03, microTexture: true, microKind: 'stone',
        weathering: 'subtle'
    });
    const matPaving = makeMat('mat_paving_road', 'primary_surface', {
        color: pal.paving, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matBronze = makeMat('mat_bronze_hardware', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matSand = makeMat('mat_sand_drift', 'stone_mineral', {
        color: pal.sand, roughness: 0.92, metalness: 0.0, microTexture: true, microKind: 'stone'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#F5DBA0', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_beacon_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalSunburst = makeCanvasDecal('decal_spandrel_sunburst', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.trim, primaryColor: pal.stone, accentColor: pal.bronze
        });
    }, { size: 512, roughness: 0.84, metalness: 0.04, transparent: false });

    const decalCompass = makeCanvasDecal('decal_road_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.paving, primaryColor: pal.stone, accentColor: pal.bronze
        });
    }, { size: 512, roughness: 0.80, metalness: 0.06, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sandstone_main) matByName.mat_sandstone_main.color.set(p.stone);
        if (matByName.mat_sandstone_trim) matByName.mat_sandstone_trim.color.set(p.trim);
        if (matByName.mat_paving_road) matByName.mat_paving_road.color.set(p.paving);
        if (matByName.mat_bronze_hardware) matByName.mat_bronze_hardware.color.set(p.bronze);
        if (matByName.mat_sand_drift) matByName.mat_sand_drift.color.set(p.sand);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(g);
            setDayEmissive(matByName.mat_beacon_core, g, 0.22);
            setNightEmissive(matByName.mat_beacon_core, g, 1.55);
        }
    });

    // Primary: Sculpted sandstone arch vault body (strictly 6.0m along Z)
    const bevelSpandrel = 0.03;
    const halfZ = L.snap * 0.5 - bevelSpandrel;
    const archRise = L.archH - L.springY;
    const spandrelPts = [
        [-halfZ, 0],
        [-L.archHalfSpan, 0],
        [-L.archHalfSpan, L.springY]
    ];
    const archSegs = 14;
    for (let i = 1; i < archSegs; i++) {
        const ang = Math.PI - (i / archSegs) * Math.PI;
        const uz = Math.cos(ang) * L.archHalfSpan;
        const vy = L.springY + Math.sin(ang) * archRise;
        spandrelPts.push([uz, vy]);
    }
    spandrelPts.push(
        [L.archHalfSpan, L.springY],
        [L.archHalfSpan, 0],
        [halfZ, 0],
        [halfZ, L.deckBotY],
        [-halfZ, L.deckBotY]
    );

    const vaultGeo = makeBeveledExtrude(spandrelPts, L.bridgeW - 0.14, bevelSpandrel, {
        axis: 'x', bevelDepth: 0.03, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.08
    });
    const vaultBody = markNamedPart(makeMesh('sandstone_arch_vault', vaultGeo, matStone));
    animGroup.add(vaultBody);

    // Stepped pier footings & springing belt courses (avoid coplanar Z-fighting via stepped widths)
    const footingW = L.bridgeW + 0.22;
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(footingW, L.footingH, L.pierD, 0.025, {
        segments: 1, smoothness: 2.35, flatAxes: ['z']
    }));
    const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.08, 0.14, L.pierD + 0.06, 0.02, {
        segments: 1, smoothness: 2.35, flatAxes: ['z']
    }));
    for (const sgnZ of [-1, 1]) {
        const tagZ = sgnZ < 0 ? 'entry' : 'exit';
        const pz = sgnZ * (L.snap * 0.5 - L.pierD * 0.5);
        const foot = markNamedPart(makeMesh(`pier_footing_${tagZ}`, footingGeo, matTrim));
        foot.position.set(0, L.footingH * 0.5, pz);
        animGroup.add(foot);

        const belt = makeMesh(`pier_spring_belt_${tagZ}`, beltGeo, matTrim);
        belt.position.set(0, L.springY, sgnZ * (L.snap * 0.5 - (L.pierD + 0.06) * 0.5));
        animGroup.add(belt);
    }
    footingGeo.dispose();
    beltGeo.dispose();

    // Underside structural transverse arch ribs
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW - 0.28, 0.16, 0.22, 0.02, 1, 2.4));
    for (let i = 0; i < L.ribCount; i++) {
        const frac = (i + 0.5) / L.ribCount;
        const ang = Math.PI * (0.14 + frac * 0.72);
        const rz = Math.cos(ang) * (L.archHalfSpan - 0.02);
        const ry = L.springY + Math.sin(ang) * (archRise - 0.02);
        const dz = -Math.sin(ang) * L.archHalfSpan;
        const dy = Math.cos(ang) * archRise;
        const rib = makeMesh(`arch_soffit_rib_${i + 1}`, ribGeo, matTrim);
        rib.position.set(0, ry + 0.02, rz);
        rib.rotation.x = Math.atan2(dy, dz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Facade arch voussoir stones & central projecting keystones
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.26, 0.34, 0.022, 1, 2.35));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.42, 0.42, 0.028, 1, 2.35));
    const vCount = 7;
    for (const sgnX of [-1, 1]) {
        const tagX = sgnX > 0 ? 'l' : 'r';
        const faceX = sgnX * (L.bridgeW * 0.5 - 0.06);
        for (let i = 0; i < vCount; i++) {
            const frac = i / (vCount - 1);
            const ang = Math.PI * (0.12 + frac * 0.76);
            if (Math.abs(ang - Math.PI * 0.5) < 0.08) continue;
            const vz = Math.cos(ang) * (L.archHalfSpan + 0.06);
            const vy = L.springY + Math.sin(ang) * (archRise + 0.06);
            const dz = -Math.sin(ang) * L.archHalfSpan;
            const dy = Math.cos(ang) * archRise;
            const vMesh = makeMesh(`arch_voussoir_${tagX}_${i + 1}`, voussoirGeo, matTrim);
            vMesh.position.set(faceX, vy, vz);
            vMesh.rotation.x = Math.atan2(dy, dz);
            animGroup.add(vMesh);
        }

        const key = markNamedPart(makeMesh(`arch_keystone_${tagX}`, keystoneGeo, matTrim));
        key.position.set(sgnX * (L.bridgeW * 0.5 - 0.02), L.archH + 0.10, 0);
        animGroup.add(key);

        // Under-keystone bronze navigation beacon
        const beaconMount = makeMesh(`nav_beacon_mount_${tagX}`, makeRoundedBox(0.14, 0.14, 0.18, 0.016, 1, 2.4), matBronze);
        beaconMount.position.set(sgnX * (L.bridgeW * 0.5 + 0.04), L.archH + 0.10, 0);
        animGroup.add(beaconMount);

        const beaconCore = makeMesh(`nav_beacon_core_${tagX}`, makeRoundedBox(0.08, 0.09, 0.11, 0.014, 1, 2.5), matGlow, false);
        beaconCore.position.set(sgnX * (L.bridgeW * 0.5 + 0.10), L.archH + 0.10, 0);
        animGroup.add(beaconCore);
    }
    voussoirGeo.dispose();
    keystoneGeo.dispose();

    // Recessed spandrel relief medallions + forged bronze tie-rod anchor plates
    const spandrelPanelGeoL = makeRecessedPanel(0.10, 0.54, 0.54, 0.06, 0.05, 0.01, { upAxis: '+x' });
    const spandrelPanelGeoR = makeRecessedPanel(0.10, 0.54, 0.54, 0.06, 0.05, 0.01, { upAxis: '-x' });
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.22, 0.22, 0.014, 1, 2.5));
    const medallionY = Math.min(L.deckBotY - 0.38, L.springY + archRise * 0.58);
    for (const sgnX of [-1, 1]) {
        const tagX = sgnX > 0 ? 'l' : 'r';
        const faceName = sgnX > 0 ? '+x' : '-x';
        const pGeo = sgnX > 0 ? spandrelPanelGeoL : spandrelPanelGeoR;
        for (const sgnZ of [-1, 1]) {
            const tagZ = sgnZ < 0 ? 'entry' : 'exit';
            const panel = markNamedPart(makeMesh(`spandrel_relief_${tagX}_${tagZ}`, pGeo, matTrim));
            panel.position.set(sgnX * (L.bridgeW * 0.5 - 0.05), medallionY, sgnZ * 2.24);
            animGroup.add(panel);

            mountSurfaceDecal(`decal_spandrel_${tagX}_${tagZ}`, panel, decalSunburst, [0.38, 0.38], {
                face: faceName, insideRecess: true, surfaceOffset: 0.0045
            });

            const tie = makeMesh(`bronze_tie_plate_${tagX}_${tagZ}`, tiePlateGeo, matBronze);
            tie.position.set(sgnX * (L.bridgeW * 0.5 - 0.03), L.deckBotY - 0.16, sgnZ * 1.38);
            tie.rotation.x = Math.PI * 0.25;
            animGroup.add(tie);
        }
    }
    spandrelPanelGeoL.dispose();
    spandrelPanelGeoR.dispose();
    tiePlateGeo.dispose();

    // Roadway deck slab (strictly 6.0m with flatAxes: ['z'])
    const roadDeck = markNamedPart(makeMesh('bridge_road_deck', makeRoundedBox(L.roadW, L.deckH, L.snap, 0.015, {
        segments: 1, smoothness: 2.5, flatAxes: ['z']
    }), matPaving));
    roadDeck.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    // Center compass mosaic decal on deck
    mountSurfaceDecal('decal_bridge_center_medallion', roadDeck, decalCompass, [1.15, 1.15], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Raised solid flagstone runner blocks (>= 0.016m thick, no polygonOffset) & bronze expansion joints
    const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.018, 0.88, 0.006, 1, 2.4));
    for (const fz of [-2.12, -1.08, 1.08, 2.12]) {
        const flag = makeMesh(`road_flagstone_${fz > 0 ? 'p' : 'n'}_${Math.round(Math.abs(fz) * 10)}`, flagGeo, matStone);
        flag.position.set((rand() - 0.5) * 0.04, L.deckY + 0.009, fz);
        flag.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(flag);
    }
    flagGeo.dispose();

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.12, 0.018, 0.12, 0.004, 1, 2.6));
    for (const sgnZ of [-1, 1]) {
        const tagZ = sgnZ < 0 ? 'entry' : 'exit';
        const ej = markNamedPart(makeMesh(`expansion_joint_${tagZ}`, expJointGeo, matBronze));
        ej.position.set(0, L.deckY + 0.009, sgnZ * 2.86);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    // Recessed cast-iron storm drains on roadway edges
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.46, 0.04, 0.036, 0.006, { upAxis: '+y' });
    for (const sgnX of [-1, 1]) {
        const tagX = sgnX > 0 ? 'l' : 'r';
        const drain = markNamedPart(makeMesh(`bridge_storm_drain_${tagX}`, drainGeo, matIron));
        drain.position.set(sgnX * (L.roadW * 0.5 - 0.24), L.deckY - 0.016, sgnX * 1.42);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // Flanking sandstone curbs, cornice bands & parapets / bollards
    const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.18, L.snap, 0.02, {
        segments: 1, smoothness: 2.4, flatAxes: ['z']
    }));
    const walkGeo = makeRoundedBox(L.walkW, L.deckH + L.curbH, L.snap, 0.018, {
        segments: 1, smoothness: 2.4, flatAxes: ['z']
    });
    const parapetGeo = makeRoundedBox(L.parapetW, L.parapetH, L.snap, 0.02, {
        segments: 1, smoothness: 2.35, flatAxes: ['z']
    });
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.08, 0.12, L.snap, 0.018, {
        segments: 1, smoothness: 2.35, flatAxes: ['z']
    }));
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.14, L.parapetH + 0.18, 0.44, 0.024, 1, 2.35));
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.16, 0], [0.18, 0.05], [0.11, 0.14], [0.05, 0.24], [0, 0.27]
    ], 8));
    const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.14, 0], [0.13, 0.08], [0.10, 0.34], [0.12, 0.40], [0.07, 0.48], [0, 0.50]
    ], 8));
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.17, 0], [0.14, 0.06], [0.06, 0.14], [0.02, 0.20], [0, 0.22]
    ], 8));

    for (const sgnX of [-1, 1]) {
        const tagX = sgnX > 0 ? 'l' : 'r';
        const walkX = sgnX * (L.roadW * 0.5 + L.walkW * 0.5);
        const walk = markNamedPart(makeMesh(`bridge_walkway_${tagX}`, walkGeo, matStone));
        walk.position.set(walkX, L.deckBotY + (L.deckH + L.curbH) * 0.5, 0);
        animGroup.add(walk);

        const cornice = makeMesh(`bridge_cornice_${tagX}`, corniceGeo, matTrim);
        cornice.position.set(sgnX * (L.bridgeW * 0.5 + 0.04), L.deckBotY + 0.06, 0);
        animGroup.add(cornice);

        const edgeX = sgnX * (L.bridgeW * 0.5 - L.parapetW * 0.5 - 0.02);
        if (L.hasParapet) {
            const parapet = markNamedPart(makeMesh(`parapet_wall_${tagX}`, parapetGeo, matStone));
            parapet.position.set(edgeX, L.walkY + L.parapetH * 0.5 - 0.02, 0);
            animGroup.add(parapet);

            const coping = markNamedPart(makeMesh(`parapet_coping_${tagX}`, copingGeo, matTrim));
            coping.position.set(edgeX, L.walkY + L.parapetH + 0.04, 0);
            animGroup.add(coping);

            for (const pz of [-2.45, 0, 2.45]) {
                const pTag = pz === 0 ? 'mid' : (pz < 0 ? 'entry' : 'exit');
                const pil = makeMesh(`parapet_pilaster_${tagX}_${pTag}`, pilasterGeo, matTrim);
                pil.position.set(edgeX, L.walkY + (L.parapetH + 0.18) * 0.5 - 0.02, pz);
                animGroup.add(pil);

                const pilTopY = L.walkY + L.parapetH + 0.16;
                if (pz === 0) {
                    // Center bronze lantern pedestal & glowing amber core
                    const lBase = makeMesh(`lantern_base_${tagX}`, makeRoundedBox(0.24, 0.08, 0.24, 0.014, 1, 2.5), matBronze);
                    lBase.position.set(edgeX, pilTopY + 0.03, 0);
                    animGroup.add(lBase);

                    const lCore = makeMesh(`lantern_core_${tagX}`, makeRoundedBox(0.11, 0.22, 0.11, 0.016, 1, 2.6), matGlow, false);
                    lCore.position.set(edgeX, pilTopY + 0.18, 0);
                    animGroup.add(lCore);

                    const lGlass = makeMesh(`lantern_glass_${tagX}`, makeRoundedBox(0.18, 0.26, 0.18, 0.016, 1, 2.6), matGlass, false);
                    lGlass.position.set(edgeX, pilTopY + 0.19, 0);
                    animGroup.add(lGlass);

                    const lCap = makeMesh(`lantern_cap_${tagX}`, lanternCapGeo, matBronze);
                    lCap.position.set(edgeX, pilTopY + 0.31, 0);
                    animGroup.add(lCap);

                    for (const cx of [-0.09, 0.09]) {
                        for (const cz of [-0.09, 0.09]) {
                            makeStrutBetween(
                                `lantern_bar_${tagX}_${cx > 0 ? 'p' : 'n'}${cz > 0 ? 'p' : 'n'}`,
                                [edgeX + cx, pilTopY + 0.05, cz],
                                [edgeX + cx, pilTopY + 0.33, cz],
                                0.012, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
                            );
                        }
                    }
                } else {
                    const fin = makeMesh(`pilaster_finial_${tagX}_${pTag}`, finialGeo, matBronze);
                    fin.position.set(edgeX, pilTopY - 0.01, pz);
                    animGroup.add(fin);
                }
            }
        } else {
            // Open causeway silhouette: chunky sandstone bollards + bronze curb lanterns
            for (const bz of [-2.2, 0, 2.2]) {
                const bTag = bz === 0 ? 'mid' : (bz < 0 ? 'entry' : 'exit');
                const bol = makeMesh(`causeway_bollard_${tagX}_${bTag}`, bollardGeo, matTrim);
                bol.position.set(edgeX, L.walkY - 0.02, bz);
                animGroup.add(bol);

                const ring = makeMesh(`bollard_collar_${tagX}_${bTag}`, makeRoundedBox(0.24, 0.05, 0.24, 0.012, 1, 2.6), matBronze);
                ring.position.set(edgeX, L.walkY + 0.34, bz);
                animGroup.add(ring);

                if (bz === 0) {
                    const cGlow = makeMesh(`bollard_beacon_${tagX}`, makeRoundedBox(0.11, 0.07, 0.11, 0.012, 1, 2.6), matGlow, false);
                    cGlow.position.set(edgeX, L.walkY + 0.49, bz);
                    animGroup.add(cGlow);
                }
            }
        }
    }
    corniceGeo.dispose();
    walkGeo.dispose();
    parapetGeo.dispose();
    copingGeo.dispose();
    pilasterGeo.dispose();
    finialGeo.dispose();
    bollardGeo.dispose();
    lanternCapGeo.dispose();

    // Hero asymmetric tertiary accent: windblown desert sand drift tucked against left curb
    const sandDrift = makeMesh('desert_sand_drift', makeSmoothBlob(0.56, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 0.72, scaleY: 0.22, scaleZ: 1.55, seed: 41
    }), matSand);
    sandDrift.position.set(L.roadW * 0.5 - 0.22, L.deckY + 0.02, -0.78);
    animGroup.add(sandDrift);

    // Modular 6.0m road/bridge sockets
    addSocket('entry_port', animGroup, [0, L.deckY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    // Traversable 3-box physics colliders (deck slab + 2 piers, leaving arch vault open)
    const deckColH = L.deckH + L.spandrelCrownH + (L.hasParapet ? L.parapetH * 0.5 : 0);
    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.archH + deckColH * 0.5, 0],
        halfExtents: [L.bridgeW * 0.5, deckColH * 0.5, L.snap * 0.5]
    });
    for (const sgnZ of [-1, 1]) {
        const tagZ = sgnZ < 0 ? 'entry' : 'exit';
        addCollider({
            name: `col_pier_${tagZ}`, type: 'box', parentNode: animGroup, layer: 'architecture',
            center: [0, L.archH * 0.5, sgnZ * (L.snap * 0.5 - L.pierD * 0.5)],
            halfExtents: [L.bridgeW * 0.5, L.archH * 0.5, L.pierD * 0.5]
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}