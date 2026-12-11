// Asset: floating_walkway_slab | Pack: platformer | OpenPoly3D V1.0 Recipe
// Modular 2.0m top-center floating walkway slab with anti-grav hover core, side guards & directional deck decals
// Archetype: modular_2m_kit | RigClass: static_diorama | Pivot: top-center | AlignMode: locked

export const meta = {
    id: 'floating_walkway_slab',
    name: 'Floating Walkway Slab',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_platform', 'floating_hover', 'tiling_walkway'],
    sceneTags: ['platformer', 'floating', 'walkway', 'slab', 'bridge', 'modular', 'hover', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sky_citadel', options: ['sky_citadel', 'arcane_basalt', 'industrial_deck'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        slabDepth: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.0, step: 0.2 },
        edgeGuardStyle: { type: 'select', group: 'structure', default: 'rail_posts', options: ['rail_posts', 'curb_only', 'energy_barriers'] },
        hasHoverThrusters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sky Citadel Walkway',
            values: { colorway: 'sky_citadel', accentColor: '', slabThickness: 0.34, slabDepth: 1.8, edgeGuardStyle: 'rail_posts', hasHoverThrusters: true, nightMode: false }
        },
        compact_min: {
            label: 'Slim Bare Jump Slab',
            values: { colorway: 'sky_citadel', accentColor: '', slabThickness: 0.24, slabDepth: 1.4, edgeGuardStyle: 'curb_only', hasHoverThrusters: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Barrier Deck',
            values: { colorway: 'industrial_deck', accentColor: '#FF9E2C', slabThickness: 0.44, slabDepth: 2.0, edgeGuardStyle: 'energy_barriers', hasHoverThrusters: true, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Night Walkway',
            values: { colorway: 'arcane_basalt', accentColor: '#00E5FF', slabThickness: 0.36, slabDepth: 1.8, edgeGuardStyle: 'energy_barriers', hasHoverThrusters: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Basalt Rail Span',
            values: { colorway: 'arcane_basalt', accentColor: '#FF3B6B', slabThickness: 0.32, slabDepth: 1.6, edgeGuardStyle: 'rail_posts', hasHoverThrusters: false, nightMode: false }
        }
    },
    relatedAssets: ['floating_jump_pad', 'hover_bridge_pylon', 'sky_checkpoint_gate', 'moving_platform_rail'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sky_citadel', 'arcane_basalt', 'industrial_deck'], 'sky_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.24, 0.44, 0.34);
    const slabDepth = clamp(options.slabDepth, 1.4, 2.0, 1.8);
    const edgeGuardStyle = pick(options.edgeGuardStyle, ['rail_posts', 'curb_only', 'energy_barriers'], 'rail_posts');
    const hasHoverThrusters = options.hasHoverThrusters !== undefined ? Boolean(options.hasHoverThrusters) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, slabDepth, edgeGuardStyle, hasHoverThrusters, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sky_citadel: { primary: '#CBD4DF', trim: '#6B7787', metal: '#4A5464', brass: '#D4A24C', glow: '#00E5FF', glass: '#8FD3F4' },
        arcane_basalt: { primary: '#565E6D', trim: '#383F4D', metal: '#2D333E', brass: '#C99B4E', glow: '#00E5FF', glass: '#7CE4FF' },
        industrial_deck: { primary: '#7A828E', trim: '#4E5560', metal: '#3A414A', brass: '#D49A3A', glow: '#FF9E2C', glass: '#FFD08A' }
    };
    const pal = PALETTES[colorway] || PALETTES.sky_citadel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        slabW: 2.0,
        slabD: slabDepth,
        slabH: slabThickness,
        deckH: slabThickness * 0.46,
        hullH: slabThickness * 0.54,
        curbH: 0.085,
        curbD: 0.14,
        curbW: 1.988,
        guardH: edgeGuardStyle === 'energy_barriers' ? 0.56 : 0.48,
        guardZ: slabDepth * 0.5 - 0.075,
        treadH: 0.016,
        keelH: 0.09,
        rPod: 0.135,
        rCore: 0.115,
        rRail: 0.022,
        rRivet: 0.018
    });

    const aoRange = [-L.slabH - 0.18, L.guardH + 0.08];
    const smoothVal = roleProfile.smoothness || 2.4;

    const matPrimary = makeMat('mat_slab_primary', 'stone_mineral', {
        color: pal.primary, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: aoRange
    });
    const matTrim = makeMat('mat_slab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle', aoYRange: aoRange
    });
    const matMetal = makeMat('mat_slab_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', aoYRange: aoRange
    });
    const matBrass = makeMat('mat_slab_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_slab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_slab_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    const decalDeckMat = makeCanvasDecal('mat_decal_walkway_chevron', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EBF3FA';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 28, w - 36, h - 56);
        ctx.fillStyle = glowHex;
        const chevrons = [0.28, 0.50, 0.72];
        for (const cx of chevrons) {
            const x0 = w * cx;
            ctx.beginPath();
            ctx.moveTo(x0 - 38, h * 0.26);
            ctx.lineTo(x0 + 18, h * 0.50);
            ctx.lineTo(x0 - 38, h * 0.74);
            ctx.lineTo(x0 - 8, h * 0.74);
            ctx.lineTo(x0 + 48, h * 0.50);
            ctx.lineTo(x0 - 8, h * 0.26);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#DCE6F0';
        ctx.font = '700 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DECK-2M', w * 0.5, h * 0.17, w - 60);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.10 });

    const decalFlankMat = makeCanvasDecal('mat_decal_flank_stripe', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A303A';
        ctx.fillRect(8, 12, w - 16, h - 24);
        ctx.fillStyle = pal.brass;
        for (let i = 0; i < 6; i++) {
            const x = 24 + i * 76;
            ctx.beginPath();
            ctx.moveTo(x, h - 20);
            ctx.lineTo(x + 28, 20);
            ctx.lineTo(x + 52, 20);
            ctx.lineTo(x + 24, h - 20);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = '700 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SPAN 02', w * 0.5, h * 0.62, w - 40);
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sky_citadel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_slab_primary) matByName.mat_slab_primary.color.set(p.primary);
        if (matByName.mat_slab_trim) matByName.mat_slab_trim.color.set(p.trim);
        if (matByName.mat_slab_metal) matByName.mat_slab_metal.color.set(p.metal);
        if (matByName.mat_slab_brass) matByName.mat_slab_brass.color.set(p.brass);
        if (matByName.mat_slab_glow) {
            matByName.mat_slab_glow.color.set(g);
            setDayEmissive(matByName.mat_slab_glow, g, 0.42);
            setNightEmissive(matByName.mat_slab_glow, g, 1.65);
        }
        if (matByName.mat_slab_glass) {
            matByName.mat_slab_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_slab_glass, g, 0.12);
            setNightEmissive(matByName.mat_slab_glass, g, 0.45);
        }
    });

    // 1. Primary 2.000m Grid-Locked Deck Slab (flatAxes: ['x'] for seamless tiling, top surface at y = 0)
    const deckGeo = makeRoundedBox(L.slabW, L.deckH, L.slabD, 0.014, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
    const deckMain = markNamedPart(makeMesh('walkway_deck_main', deckGeo, matPrimary));
    deckMain.position.set(0, -L.deckH * 0.5, 0);
    animGroup.add(deckMain);
    deckGeo.dispose();

    // 2. Tapered Underside Structural Hull (strictly inset in X to prevent inter-tile Z-fighting)
    const hullGeo = makeRoundedBox(1.88, L.hullH + 0.02, L.slabD - 0.18, 0.022, { segments: 2, smoothness: smoothVal, taper: 1.12, taperAnchor: 'bottom' });
    const hullMain = markNamedPart(makeMesh('walkway_subframe_chassis', hullGeo, matTrim));
    hullMain.position.set(0, -L.deckH - L.hullH * 0.5 + 0.01, 0);
    animGroup.add(hullMain);
    hullGeo.dispose();

    // 3. Underside Central Structural Spine Keel (ensures rich underside even without thrusters)
    const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.56, L.keelH, 0.28, 0.016, { segments: 2, smoothness: smoothVal, taper: 1.18, taperAnchor: 'bottom' }));
    const underKeel = markNamedPart(makeMesh('walkway_under_keel', keelGeo, matMetal));
    underKeel.position.set(0, -L.slabH - L.keelH * 0.5 + 0.02, 0);
    animGroup.add(underKeel);
    keelGeo.dispose();

    // 4. Top Walkable Anti-Slip Runner & Side Tread Plates (stepped >= 0.008m above y = 0 deck)
    const runnerW = 1.984;
    const runnerD = L.slabD * 0.42;
    const runnerGeo = makeRoundedBox(runnerW, L.treadH, runnerD, 0.006, { segments: 1, smoothness: 2.5 });
    const centerRunner = markNamedPart(makeMesh('walkway_center_runner', runnerGeo, matTrim));
    centerRunner.position.set(0, L.treadH * 0.5 - 0.004, 0);
    animGroup.add(centerRunner);
    runnerGeo.dispose();

    const sideTreadD = (L.slabD - L.curbD * 2 - runnerD) * 0.42;
    const sideTreadGeo = makeRoundedBox(1.76, L.treadH * 0.85, Math.max(0.14, sideTreadD), 0.006, { segments: 1, smoothness: 2.5 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        const tread = markNamedPart(makeMesh(`walkway_tread_plate_${tag}`, sideTreadGeo, matMetal));
        tread.position.set(0, L.treadH * 0.42 - 0.004, sgn * (runnerD * 0.5 + sideTreadD * 0.52 + 0.03));
        animGroup.add(tread);
    }
    sideTreadGeo.dispose();

    mountSurfaceDecal('decal_walkway_chevron', centerRunner, decalDeckMat, [1.28, runnerD * 0.82], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Front & Rear Side Curbs + Runway Glow Strips (inset |x| <= 0.994m)
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.014, { segments: 2, smoothness: smoothVal }));
    const stripGeo = makeRoundedBox(1.52, 0.018, 0.022, 0.005, { segments: 1, smoothness: 2.4 });
    const curbMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        const curb = markNamedPart(makeMesh(`walkway_curb_${tag}`, curbGeo, matTrim));
        curb.position.set(0, L.curbH * 0.5 - 0.015, sgn * L.guardZ);
        animGroup.add(curb);
        curbMeshes.push({ mesh: curb, sgn, tag });

        const strip = makeMesh(`walkway_runway_strip_${tag}`, stripGeo, matGlow, false);
        strip.position.set(0, L.curbH * 0.5 - 0.012, sgn * (L.guardZ - L.curbD * 0.5 - 0.004));
        animGroup.add(strip);

        mountSurfaceDecal(`decal_flank_${tag}`, curb, decalFlankMat, [0.46, 0.056], {
            face: sgn > 0 ? '+z' : '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    curbGeo.dispose();
    stripGeo.dispose();

    // 6. Sculpted Side Girder Ribs & Modular Mating Couplers (4x each)
    const ribPts = [[-0.08, 0.02], [0.08, 0.02], [0.05, -L.hullH - 0.02], [-0.05, -L.hullH - 0.02]];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.14, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.036, 0.14, 0.008, { segments: 1, smoothness: 2.5 }));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const rib = makeMesh(`walkway_rib_${tag}`, ribGeo, matMetal);
            rib.position.set(sx * 0.58, -L.deckH + 0.01, sz * (L.slabD * 0.5 - 0.10));
            animGroup.add(rib);

            const coupler = makeMesh(`walkway_coupler_${tag}`, couplerGeo, matBrass);
            coupler.position.set(sx * 0.915, 0.004, sz * (L.slabD * 0.34));
            animGroup.add(coupler);
        }
    }
    ribGeo.dispose();
    couplerGeo.dispose();

    // 7. Chunky Corner Brass Rivets on Curbs
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.018, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const rivet = makeMesh(`walkway_rivet_${tag}`, rivetGeo, matBrass);
            rivet.position.set(sx * 0.91, L.curbH - 0.014, sz * L.guardZ);
            animGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    // 8. Structure Knob A: Edge Guard Variants (rail_posts | energy_barriers | curb_only)
    const guardNodesFront = [];
    const guardNodesRear = [];
    if (edgeGuardStyle === 'rail_posts') {
        const postBaseGeo = makeRoundedBox(0.11, 0.055, 0.11, 0.010, { segments: 1, smoothness: 2.5 });
        const postShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.guardH, 0.068, 0.012, { segments: 2, smoothness: smoothVal, taper: 0.86, taperAnchor: 'bottom' }));
        const postCapGeo = makeRoundedBox(0.088, 0.042, 0.088, 0.010, { segments: 1, smoothness: 2.4 });
        const beaconGeo = makeFaceted(new THREE.OctahedronGeometry(0.028, 0));

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const zPos = sz * L.guardZ;
            const list = sz > 0 ? guardNodesFront : guardNodesRear;
            for (const sx of [-1, 1]) {
                const xTag = sx > 0 ? 'l' : 'r';
                const xPos = sx * 0.72;

                const base = makeMesh(`guard_base_${zTag}${xTag}`, postBaseGeo, matBrass);
                base.position.set(xPos, L.curbH - 0.005, zPos);
                const shaft = markNamedPart(makeMesh(`guard_post_${zTag}${xTag}`, postShaftGeo, matMetal));
                shaft.position.set(xPos, L.curbH + L.guardH * 0.5 - 0.015, zPos);
                const cap = makeMesh(`guard_cap_${zTag}${xTag}`, postCapGeo, matBrass);
                cap.position.set(xPos, L.curbH + L.guardH - 0.005, zPos);
                const beacon = makeMesh(`guard_beacon_${zTag}${xTag}`, beaconGeo, matGlow, false);
                beacon.position.set(xPos, L.curbH + L.guardH + 0.024, zPos);
                animGroup.add(base, shaft, cap, beacon);
                list.push(shaft);
            }

            const topRail = markNamedPart(makeStrutBetween(
                `guard_rail_top_${zTag}`,
                [-0.72, L.curbH + L.guardH - 0.06, zPos],
                [0.72, L.curbH + L.guardH - 0.06, zPos],
                L.rRail, matBrass, { embed: 0.015, radialSeg: 8, parent: animGroup }
            ));
            const midRail = makeStrutBetween(
                `guard_rail_mid_${zTag}`,
                [-0.72, L.curbH + L.guardH * 0.46, zPos],
                [0.72, L.curbH + L.guardH * 0.46, zPos],
                L.rRail * 0.78, matMetal, { embed: 0.015, radialSeg: 8, parent: animGroup }
            );
            list.push(topRail, midRail);
        }
        postBaseGeo.dispose();
        postShaftGeo.dispose();
        postCapGeo.dispose();
        beaconGeo.dispose();
    } else if (edgeGuardStyle === 'energy_barriers') {
        const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.guardH, 0.12, 0.016, { segments: 2, smoothness: smoothVal, taper: 0.78, taperAnchor: 'bottom' }));
        const emitterGeo = makeRoundedBox(0.055, L.guardH * 0.68, 0.045, 0.008, { segments: 1, smoothness: 2.4 });
        const paneGeo = makeRoundedBox(1.42, L.guardH * 0.62, 0.014, 0.004, { segments: 1, smoothness: 2.4 });
        const beamGeo = makeRoundedBox(1.44, 0.026, 0.026, 0.006, { segments: 1, smoothness: 2.4 });

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const zPos = sz * L.guardZ;
            const list = sz > 0 ? guardNodesFront : guardNodesRear;
            for (const sx of [-1, 1]) {
                const xTag = sx > 0 ? 'l' : 'r';
                const xPos = sx * 0.76;
                const pylon = markNamedPart(makeMesh(`barrier_pylon_${zTag}${xTag}`, pylonGeo, matMetal));
                pylon.position.set(xPos, L.curbH + L.guardH * 0.5 - 0.02, zPos);
                const emitter = makeMesh(`barrier_emitter_${zTag}${xTag}`, emitterGeo, matGlow, false);
                emitter.position.set(xPos - sx * 0.042, L.curbH + L.guardH * 0.52 - 0.02, zPos);
                animGroup.add(pylon, emitter);
                list.push(pylon);
            }
            const pane = markNamedPart(makeMesh(`barrier_pane_${zTag}`, paneGeo, matGlass, false));
            pane.position.set(0, L.curbH + L.guardH * 0.50 - 0.02, zPos);
            const topBeam = makeMesh(`barrier_beam_${zTag}`, beamGeo, matGlow, false);
            topBeam.position.set(0, L.curbH + L.guardH * 0.84 - 0.02, zPos);
            animGroup.add(pane, topBeam);
            list.push(pane);
        }
        pylonGeo.dispose();
        emitterGeo.dispose();
        paneGeo.dispose();
        beamGeo.dispose();
    } else {
        const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.048, 0.10, 0.010, { segments: 1, smoothness: 2.5, taper: 0.82, taperAnchor: 'bottom' }));
        const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.022, 0));
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const zPos = sz * L.guardZ;
            for (const sx of [-1, 1]) {
                const xTag = sx > 0 ? 'l' : 'r';
                const cleat = makeMesh(`walkway_cleat_${zTag}${xTag}`, cleatGeo, matBrass);
                cleat.position.set(sx * 0.64, L.curbH + 0.008, zPos);
                const stud = makeMesh(`walkway_stud_${zTag}${xTag}`, studGeo, matGlow, false);
                stud.position.set(sx * 0.64, L.curbH + 0.042, zPos);
                animGroup.add(cleat, stud);
            }
        }
        cleatGeo.dispose();
        studGeo.dispose();
    }

    // 9. Structure Knob B: Underside Anti-Grav Hover Core & 4 Corner Repulsor Thrusters
    if (hasHoverThrusters) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, -L.slabH - L.keelH * 0.65, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y' }
        }));
        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
        const crystal = markNamedPart(makeMesh('core_crystal', crystalGeo, matGlow, false));
        crystal.scale.set(1.0, 0.72, 1.0);
        corePivot.add(crystal);
        crystalGeo.dispose();

        const gyroGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.016, 8, 18);
        const gyroRing = markNamedPart(makeMesh('core_gyro_ring', gyroGeo, matBrass));
        gyroRing.rotation.x = Math.PI * 0.5;
        corePivot.add(gyroRing);
        gyroGeo.dispose();

        const podGeo = makeLatheProfile([
            [0, 0.04], [L.rPod * 0.88, 0.04], [L.rPod, -0.02],
            [L.rPod * 0.92, -0.09], [L.rPod * 0.68, -0.11], [0, -0.11]
        ], 12);
        const lensGeo = makeLatheProfile([
            [0, 0.012], [L.rPod * 0.56, 0.012], [L.rPod * 0.52, -0.014], [0, -0.014]
        ], 12);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
                const px = sx * 0.64;
                const pz = sz * (L.slabD * 0.30);
                const py = -L.slabH + 0.01;

                const pod = markNamedPart(makeMesh(`thruster_pod_${tag}`, podGeo, matMetal));
                pod.position.set(px, py, pz);
                const lens = makeMesh(`thruster_glow_${tag}`, lensGeo, matGlow, false);
                lens.position.set(px, py - 0.105, pz);
                animGroup.add(pod, lens);

                makeStrutBetween(
                    `thruster_brace_${tag}`,
                    [px, py - 0.03, pz],
                    [0, -L.slabH - L.keelH * 0.4, 0],
                    0.020, matBrass, { embed: 0.018, radialSeg: 6, parent: animGroup }
                );
            }
        }
        podGeo.dispose();
        lensGeo.dispose();

        addSocket('thruster_fx', animGroup, [0, -L.slabH - L.keelH - 0.04, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    }

    // 10. Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([deckMain, hullMain, underKeel], { name: 'col_walkway_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (guardNodesFront.length > 0) {
        addAutoCollider(guardNodesFront, { name: 'col_guard_front', type: 'box', parentNode: animGroup, layer: 'architecture' });
        addAutoCollider(guardNodesRear, { name: 'col_guard_rear', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}