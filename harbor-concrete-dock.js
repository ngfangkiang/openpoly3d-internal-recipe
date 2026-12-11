// Asset: harbor_concrete_dock | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m industrial harbor concrete dock / quay segment with pilings, bollards, fenders, drain grates & dockside safety gear.
// Grid-locked 6.0m Z-span (entry_port / exit_port) with watertight flat Z mating faces and 5-tier PBR roughness separation.

export const meta = {
    id: 'harbor_concrete_dock',
    name: 'Harbor Concrete Dock',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'maritime_dock'],
    sceneTags: ['harbor', 'dock', 'pier', 'concrete', 'port', 'maritime', 'bridge', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_port', options: ['industrial_port', 'weathered_coastal', 'naval_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.1 },
        curbHeight: { type: 'number', group: 'proportion', default: 0.18, min: 0.12, max: 0.24, step: 0.02 },
        bollardCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSafetyGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Industrial Port Pier', values: { colorway: 'industrial_port', accentColor: '', deckHeight: 1.25, curbHeight: 0.18, bollardCount: 2, hasSafetyGear: true, nightMode: false } },
        compact_min: { label: 'Low-Profile Quay', values: { colorway: 'weathered_coastal', accentColor: '', deckHeight: 0.95, curbHeight: 0.12, bollardCount: 1, hasSafetyGear: false, nightMode: false } },
        grand_max: { label: 'Heavy Cargo Wharf', values: { colorway: 'industrial_port', accentColor: '', deckHeight: 1.55, curbHeight: 0.24, bollardCount: 3, hasSafetyGear: true, nightMode: false } },
        night_or_state: { label: 'Night Harbor Berth', values: { colorway: 'naval_slate', accentColor: '#00E5FF', deckHeight: 1.25, curbHeight: 0.20, bollardCount: 2, hasSafetyGear: true, nightMode: true } },
        alt_silhouette: { label: 'Open Naval Pier', values: { colorway: 'naval_slate', accentColor: '#FF9E2C', deckHeight: 1.15, curbHeight: 0.16, bollardCount: 3, hasSafetyGear: false, nightMode: false } }
    },
    relatedAssets: ['harbor_container_crane', 'harbor_wooden_jetty', 'coastal_lighthouse_beacon', 'port_cargo_container'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_port', 'weathered_coastal', 'naval_slate'], 'industrial_port');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckHeight = clamp(options.deckHeight, 0.95, 1.55, 1.25);
    const curbHeight = clamp(options.curbHeight, 0.12, 0.24, 0.18);
    const bollardCount = clampInt(options.bollardCount, 1, 3, 2);
    const hasSafetyGear = options.hasSafetyGear !== undefined ? Boolean(options.hasSafetyGear) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckHeight, curbHeight, bollardCount, hasSafetyGear, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_port: {
            concrete: '#8D949C', concreteDark: '#5A616A', trim: '#E5B83B',
            rubber: '#2B3038', iron: '#434B56', steel: '#A8B4C0', safety: '#D94B3D', glow: '#FF9E2C'
        },
        weathered_coastal: {
            concrete: '#9A968C', concreteDark: '#62635D', trim: '#D6A044',
            rubber: '#303338', iron: '#4E4B47', steel: '#9EA8AE', safety: '#C9493B', glow: '#FFB74D'
        },
        naval_slate: {
            concrete: '#6F7A88', concreteDark: '#434C58', trim: '#D8E0E8',
            rubber: '#232830', iron: '#343D48', steel: '#B4C2D0', safety: '#E0533C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_port;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        deckW: 5.2,
        deckH: deckHeight,
        slabThick: 0.34,
        apronH: 0.42,
        apronW: 0.18,
        curbW: 0.30,
        curbH: curbHeight,
        beamW: 0.38,
        beamH: 0.32,
        pilingX: 1.98,
        rPile: 0.23,
        pileCapW: 4.72,
        pileCapH: 0.28,
        pileCapD: 0.56,
        bollardCount,
        hasSafetyGear
    });

    const matConcrete = makeMat('mat_dock_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matConcreteDark = makeMat('mat_dock_substructure', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.90, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_dock_hazard_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.04
    });
    const matRubber = makeMat('mat_dock_fender_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matIron = makeMat('mat_dock_cast_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matSteel = makeMat('mat_dock_galv_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matSafety = makeMat('mat_dock_safety_buoy', 'cloth_accent', {
        color: pal.safety, roughness: 0.44, metalness: 0.06
    });
    const matBeacon = makeMat('mat_dock_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_port;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_concrete) matByName.mat_dock_concrete.color.set(p.concrete);
        if (matByName.mat_dock_substructure) matByName.mat_dock_substructure.color.set(p.concreteDark);
        if (matByName.mat_dock_hazard_trim) matByName.mat_dock_hazard_trim.color.set(p.trim);
        if (matByName.mat_dock_fender_rubber) matByName.mat_dock_fender_rubber.color.set(p.rubber);
        if (matByName.mat_dock_cast_iron) matByName.mat_dock_cast_iron.color.set(p.iron);
        if (matByName.mat_dock_galv_steel) matByName.mat_dock_galv_steel.color.set(p.steel);
        if (matByName.mat_dock_safety_buoy) matByName.mat_dock_safety_buoy.color.set(p.safety);
        if (matByName.mat_dock_beacon_glow) {
            matByName.mat_dock_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_beacon_glow, g, 0.28);
            setNightEmissive(matByName.mat_dock_beacon_glow, g, 1.60);
        }
    });

    // ---- 1. Primary Reinforced Concrete Deck & Apron Fascia (Exact 6.000m Z-Lock) ----
    const deckBottomY = L.deckH - L.slabThick;
    const deckSlab = markNamedPart(makeMesh(
        'dock_deck_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.slabThick, L.snap, 0.024, { segments: 2, smoothness: 2.5, flatAxes: ['z'] })),
        matConcrete
    ));
    deckSlab.position.set(0, L.deckH - L.slabThick * 0.5, 0);
    animGroup.add(deckSlab);

    const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronW, L.apronH, L.snap, 0.02, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.snap, 0.022, { segments: 2, smoothness: 2.4, flatAxes: ['z'] }));
    const stripeGeo = makeRoundedBox(0.11, 0.015, L.snap - 0.04, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const stringerGeo = makeRoundedBox(L.beamW, L.beamH, L.snap, 0.018, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const apron = markNamedPart(makeMesh(`dock_apron_fascia_${tag}`, apronGeo, matConcreteDark));
        apron.position.set(sgn * (L.deckW * 0.5 + L.apronW * 0.5 - 0.03), L.deckH - L.apronH * 0.5 - 0.02, 0);
        animGroup.add(apron);

        const curb = markNamedPart(makeMesh(`dock_safety_curb_${tag}`, curbGeo, matConcrete));
        curb.position.set(sgn * (L.deckW * 0.5 - L.curbW * 0.5 - 0.04), L.deckH + L.curbH * 0.5 - 0.015, 0);
        animGroup.add(curb);

        const curbCap = makeMesh(
            `dock_curb_hazard_cap_${tag}`,
            makeRoundedBox(L.curbW - 0.04, 0.026, L.snap - 0.02, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matTrim
        );
        curbCap.position.set(sgn * (L.deckW * 0.5 - L.curbW * 0.5 - 0.04), L.deckH + L.curbH - 0.005, 0);
        animGroup.add(curbCap);

        const stripe = makeMesh(`dock_safety_stripe_${tag}`, stripeGeo, matTrim);
        stripe.position.set(sgn * (L.deckW * 0.5 - L.curbW - 0.24), L.deckH + 0.0075, 0);
        animGroup.add(stripe);

        const stringer = markNamedPart(makeMesh(`dock_stringer_beam_${tag}`, stringerGeo, matConcreteDark));
        stringer.position.set(sgn * L.pilingX, deckBottomY - L.beamH * 0.5 + 0.03, 0);
        animGroup.add(stringer);
    }
    apronGeo.dispose(); curbGeo.dispose(); stripeGeo.dispose(); stringerGeo.dispose();

    // ---- 2. Under-Deck Pile Caps, Cylindrical Concrete Pilings & Cross-Braces ----
    const pileTopY = deckBottomY - L.beamH + 0.06;
    const pileCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pileCapW, L.pileCapH, L.pileCapD, 0.024, 1, 2.5));
    const pileGeo = makeLatheProfile([
        [0, 0],
        [L.rPile * 1.32, 0],
        [L.rPile * 1.28, 0.10],
        [L.rPile * 1.04, 0.18],
        [L.rPile * 0.96, pileTopY - 0.12],
        [L.rPile * 1.12, pileTopY - 0.04],
        [L.rPile * 1.12, pileTopY + 0.06],
        [0, pileTopY + 0.06]
    ], 12);

    const pileZList = [-2.05, 0, 2.05];
    for (let pi = 0; pi < pileZList.length; pi++) {
        const pz = pileZList[pi];
        const cap = markNamedPart(makeMesh(`dock_pile_cap_${pi + 1}`, pileCapGeo, matConcreteDark));
        cap.position.set(0, deckBottomY - L.beamH * 0.5 - 0.02, pz);
        animGroup.add(cap);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pile = markNamedPart(makeMesh(`dock_concrete_piling_${tag}_${pi + 1}`, pileGeo, matConcreteDark));
            pile.position.set(sgn * L.pilingX, 0, pz);
            animGroup.add(pile);
        }
    }
    pileCapGeo.dispose(); pileGeo.dispose();

    const braceLowY = Math.max(0.24, pileTopY * 0.28);
    const braceHighY = Math.max(braceLowY + 0.28, pileTopY * 0.84);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.pilingX;
        makeStrutBetween(`dock_piling_brace_${tag}_1`, [bx, braceLowY, -2.05], [bx, braceHighY, 0], [0.042, 0.042], matIron, { embed: 0.04, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`dock_piling_brace_${tag}_2`, [bx, braceHighY, 0], [bx, braceLowY, 2.05], [0.042, 0.042], matIron, { embed: 0.04, radialSeg: 8, parent: animGroup });
    }

    // ---- 3. Deck Expansion Joints, Recessed Storm Drains & 512px Berth Stencil ----
    const expJointGeo = makeRoundedBox(L.deckW - L.curbW * 2 - 0.36, 0.014, 0.09, 0.003, 1, 2.6);
    for (const [ji, jz] of [[1, -1.55], [2, 1.55]]) {
        const ej = makeMesh(`dock_expansion_joint_${ji}`, expJointGeo, matIron);
        ej.position.set(0, L.deckH + 0.006, jz);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const drainGeo = makeRecessedPanel(0.36, 0.06, 0.72, 0.045, 0.04, 0.007, { upAxis: '+y' });
    const slatGeo = makeRoundedBox(0.26, 0.016, 0.045, 0.003, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dx = sgn * (L.deckW * 0.5 - L.curbW - 0.56);
        const dz = sgn * 1.15;
        const drain = markNamedPart(makeMesh(`dock_drain_grate_${tag}`, drainGeo, matIron));
        drain.position.set(dx, L.deckH - 0.022, dz);
        animGroup.add(drain);
        for (let si = -2; si <= 2; si++) {
            const slat = makeMesh(`dock_drain_slat_${tag}_${si + 3}`, slatGeo, matSteel);
            slat.position.set(dx, L.deckH + 0.002, dz + si * 0.11);
            animGroup.add(slat);
        }
    }
    drainGeo.dispose(); slatGeo.dispose();

    const matStencil = makeCanvasDecal('mat_dock_berth_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = pal.trim;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(46 + i * 74, 46, 46, 22);
            ctx2d.fillRect(46 + i * 74, h - 68, 46, 22);
        }
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BERTH 04', w * 0.5, h * 0.44, w - 96);
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('KEEP CLEAR', w * 0.5, h * 0.68, w - 120);
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.02, transparent: true });
    mountSurfaceDecal('dock_berth_stencil', deckSlab, matStencil, [1.85, 1.85], {
        face: '+y', surfaceOffset: 0.0045, parent: animGroup
    });

    // ---- 4. Cast-Iron Mooring Bollards & Waterside Rubber D-Fenders / Tire Bumpers ----
    const bollardBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.07, 0.44, 0.012, 1, 2.5));
    const bollardBodyGeo = makeLatheProfile([
        [0, 0],
        [0.125, 0],
        [0.118, 0.06],
        [0.095, 0.14],
        [0.092, 0.26],
        [0.155, 0.31],
        [0.158, 0.38],
        [0.120, 0.42],
        [0, 0.42]
    ], 12);
    const boltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.032, 6);
    const fenderBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.34, 0.76, 0.035, 2, 2.4));
    const fenderPlateGeo = makeRoundedBox(0.05, 0.38, 0.84, 0.008, 1, 2.6);
    const tireGeo = new THREE.TorusGeometry(0.22, 0.082, 7, 12);
    tireGeo.rotateY(Math.PI * 0.5);

    const bollardZSlots = bollardCount === 1 ? [0] : bollardCount === 2 ? [-1.65, 1.65] : [-2.05, 0, 2.05];
    const apronOuterX = L.deckW * 0.5 + L.apronW - 0.03;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.deckW * 0.5 - L.curbW * 0.5 - 0.04);
        const by = L.deckH + L.curbH - 0.01;

        for (let bi = 0; bi < bollardZSlots.length; bi++) {
            const bz = bollardZSlots[bi];
            const bBase = makeMesh(`dock_bollard_base_${tag}_${bi + 1}`, bollardBaseGeo, matIron);
            bBase.position.set(bx, by + 0.025, bz);
            animGroup.add(bBase);

            const bBody = markNamedPart(makeMesh(`dock_mooring_bollard_${tag}_${bi + 1}`, bollardBodyGeo, matIron));
            bBody.position.set(bx, by + 0.045, bz);
            animGroup.add(bBody);

            for (const ox of [-0.12, 0.12]) {
                for (const oz of [-0.15, 0.15]) {
                    const bolt = makeMesh(`dock_bollard_bolt_${tag}_${bi + 1}_${ox > 0 ? 'a' : 'b'}_${oz > 0 ? 'f' : 'r'}`, boltGeo, matSteel);
                    bolt.position.set(bx + ox, by + 0.062, bz + oz);
                    animGroup.add(bolt);
                }
            }

            const fPlate = makeMesh(`dock_fender_plate_${tag}_${bi + 1}`, fenderPlateGeo, matIron);
            fPlate.position.set(sgn * (apronOuterX + 0.01), L.deckH - 0.20, bz);
            animGroup.add(fPlate);

            const fender = markNamedPart(makeMesh(`dock_rubber_fender_${tag}_${bi + 1}`, fenderBlockGeo, matRubber));
            fender.position.set(sgn * (apronOuterX + 0.095), L.deckH - 0.20, bz);
            animGroup.add(fender);

            if (bi === 0 || bollardCount === 3 && bi === 2) {
                const tz = bz + (bz >= 0 ? -0.78 : 0.78);
                const tireY = Math.max(0.32, L.deckH - 0.56);
                const tire = markNamedPart(makeMesh(`dock_bumper_tire_${tag}_${bi + 1}`, tireGeo, matRubber));
                tire.position.set(sgn * (apronOuterX + 0.08), tireY, tz);
                animGroup.add(tire);
                makeStrutBetween(
                    `dock_tire_chain_${tag}_${bi + 1}`,
                    [sgn * (apronOuterX - 0.02), L.deckH - 0.10, tz],
                    [sgn * (apronOuterX + 0.08), tireY + 0.18, tz],
                    [0.018, 0.018], matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
            }
        }
    }
    bollardBaseGeo.dispose(); bollardBodyGeo.dispose(); boltGeo.dispose();
    fenderBlockGeo.dispose(); fenderPlateGeo.dispose(); tireGeo.dispose();

    // ---- 5. Optional Dockside Safety Gear & Night Navigation Fixtures (Hero Asymmetry) ----
    const ledGeo = makeRoundedBox(0.06, 0.032, 0.16, 0.008, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [li, lz] of [[1, -2.55], [2, 0], [3, 2.55]]) {
            const led = makeMesh(`dock_curb_led_${tag}_${li}`, ledGeo, matBeacon, false);
            led.position.set(sgn * (L.deckW * 0.5 - L.curbW - 0.03), L.deckH + L.curbH * 0.52, lz);
            animGroup.add(led);
        }
    }
    ledGeo.dispose();

    if (hasSafetyGear) {
        // 5A. Waterside Galvanized Steel Access Ladder (-X right waterside face, z = 0.85)
        const ladX = -(apronOuterX + 0.08);
        const ladZ = 0.85;
        const ladBotY = 0.16;
        const ladTopY = L.deckH + L.curbH + 0.52;
        const rRail = 0.022;
        for (const [ri, rz] of [['f', ladZ + 0.24], ['b', ladZ - 0.24]]) {
            makeStrutBetween(`dock_ladder_rail_${ri}`, [ladX, ladBotY, rz], [ladX, ladTopY, rz], [rRail, rRail], matSteel, { embed: 0.01, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`dock_ladder_return_${ri}`, [ladX, ladTopY, rz], [-(L.deckW * 0.5 - L.curbW * 0.5 - 0.04), ladTopY, rz], [rRail, rRail], matSteel, { embed: 0.015, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`dock_ladder_post_${ri}`, [-(L.deckW * 0.5 - L.curbW * 0.5 - 0.04), L.deckH + L.curbH - 0.02, rz], [-(L.deckW * 0.5 - L.curbW * 0.5 - 0.04), ladTopY, rz], [rRail, rRail], matSteel, { embed: 0.02, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`dock_ladder_bracket_${ri}`, [-(apronOuterX - 0.04), L.deckH - 0.22, rz], [ladX, L.deckH - 0.22, rz], [0.02, 0.02], matIron, { embed: 0.02, radialSeg: 6, parent: animGroup });
        }
        const rungCount = Math.max(3, Math.round((L.deckH - ladBotY) / 0.26));
        for (let k = 0; k < rungCount; k++) {
            const ry = ladBotY + 0.14 + k * ((L.deckH - ladBotY - 0.18) / Math.max(1, rungCount - 1));
            makeStrutBetween(`dock_ladder_rung_${k + 1}`, [ladX, ry, ladZ - 0.24], [ladX, ry, ladZ + 0.24], [0.016, 0.016], matSteel, { embed: 0.015, radialSeg: 6, parent: animGroup });
        }

        // 5B. Harbor Navigation Beacon Lamp Post (+X left side, z = -2.45)
        const lampX = L.deckW * 0.5 - L.curbW - 0.42;
        const lampZ = -2.45;
        const lampPostGeo = makeLatheProfile([
            [0, 0],
            [0.18, 0],
            [0.16, 0.08],
            [0.11, 0.16],
            [0.075, 0.48],
            [0.055, 1.85],
            [0.11, 1.92],
            [0.11, 1.98],
            [0, 1.98]
        ], 10);
        const lampPost = markNamedPart(makeMesh('dock_beacon_post', lampPostGeo, matIron));
        lampPost.position.set(lampX, L.deckH - 0.015, lampZ);
        animGroup.add(lampPost);
        lampPostGeo.dispose();

        const lampGlobe = markNamedPart(makeMesh('dock_beacon_globe', new THREE.SphereGeometry(0.115, 10, 8), matBeacon, false));
        lampGlobe.position.set(lampX, L.deckH + 2.08, lampZ);
        animGroup.add(lampGlobe);

        const lampCapGeo = makeLatheProfile([
            [0, 0],
            [0.17, 0],
            [0.15, 0.04],
            [0.06, 0.12],
            [0, 0.14]
        ], 10);
        const lampCap = makeMesh('dock_beacon_cap', lampCapGeo, matIron);
        lampCap.position.set(lampX, L.deckH + 2.18, lampZ);
        animGroup.add(lampCap);
        lampCapGeo.dispose();

        for (let ci = 0; ci < 4; ci++) {
            const ang = ci * Math.PI * 0.5 + Math.PI * 0.25;
            const cx = lampX + Math.cos(ang) * 0.125;
            const cz = lampZ + Math.sin(ang) * 0.125;
            makeStrutBetween(`dock_beacon_cage_${ci + 1}`, [cx, L.deckH + 1.95, cz], [cx, L.deckH + 2.20, cz], [0.012, 0.012], matSteel, { embed: 0.015, radialSeg: 6, parent: animGroup });
        }

        // 5C. Shore-Power Pedestal & Life-Ring Safety Post (+X left side, z = 2.38)
        const utilX = L.deckW * 0.5 - L.curbW - 0.44;
        const utilZ = 2.38;
        const utilBox = markNamedPart(makeMesh('dock_shore_power_box', makeRecessedPanel(0.38, 0.88, 0.34, 0.045, 0.06, 0.012, { upAxis: '-x' }), matSteel));
        utilBox.position.set(utilX, L.deckH + 0.43, utilZ);
        animGroup.add(utilBox);

        const utilCap = makeMesh('dock_shore_power_cap', makeRoundedBox(0.44, 0.06, 0.40, 0.012, 1, 2.5), matIron);
        utilCap.position.set(utilX, L.deckH + 0.89, utilZ);
        animGroup.add(utilCap);

        const utilLed = makeMesh('dock_shore_power_led', makeRoundedBox(0.03, 0.05, 0.14, 0.006, 1, 2.6), matBeacon, false);
        utilLed.position.set(utilX - 0.185, L.deckH + 0.72, utilZ);
        animGroup.add(utilLed);

        const buoyX = utilX;
        const buoyZ = utilZ - 0.34;
        const buoyStanchion = makeMesh('dock_lifering_post', makeRoundedBox(0.06, 1.06, 0.06, 0.01, 1, 2.6), matSteel);
        buoyStanchion.position.set(buoyX, L.deckH + 0.52, buoyZ);
        animGroup.add(buoyStanchion);

        const buoyGeo = new THREE.TorusGeometry(0.24, 0.062, 8, 14);
        buoyGeo.rotateY(Math.PI * 0.5);
        const lifeRing = markNamedPart(makeMesh('dock_life_ring', buoyGeo, matSafety));
        lifeRing.position.set(buoyX - 0.065, L.deckH + 0.72, buoyZ);
        animGroup.add(lifeRing);
        buoyGeo.dispose();

        const bandGeo = makeRoundedBox(0.135, 0.075, 0.095, 0.014, 1, 2.6);
        for (const [bi, byOff, bzOff] of [[1, 0.24, 0], [2, -0.24, 0], [3, 0, 0.24], [4, 0, -0.24]]) {
            const band = makeMesh(`dock_lifering_band_${bi}`, bandGeo, matTrim);
            band.position.set(buoyX - 0.065, L.deckH + 0.72 + byOff, buoyZ + bzOff);
            animGroup.add(band);
        }
        bandGeo.dispose();
    }

    // ---- 6. Modular 6m Port Sockets & Analytical Colliders ----
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_dock_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH - L.slabThick * 0.5, 0],
        halfExtents: [L.deckW * 0.5 + L.apronW, L.slabThick * 0.5 + L.curbH * 0.5, L.snap * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_dock_pilings',
        type: 'box',
        parentNode: animGroup,
        center: [0, deckBottomY * 0.5, 0],
        halfExtents: [L.pilingX + L.rPile * 1.2, deckBottomY * 0.5, 2.35],
        layer: 'architecture'
    });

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