// Asset: hydraulic_pallet_rack_mezzanine_bay | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (#12) | Rig: hinge_mechanism | Grid: 2.000m Locked

export const meta = {
    id: 'hydraulic_pallet_rack_mezzanine_bay',
    name: 'Hydraulic Pallet-Rack Mezzanine Bay',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'hydraulic_pallet_lift', 'openable_safety_gate', 'pallet_storage'],
    sceneTags: ['warehouse', 'logistics', 'mezzanine', 'hydraulic', 'pallet_rack', 'industrial', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'logistics_blue', options: ['logistics_blue', 'industrial_slate', 'heavy_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        cargoLoad: { type: 'select', group: 'structure', default: 'standard', options: ['empty', 'standard', 'full_stack'] },
        hasOverheadGantry: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Standard Mezzanine Bay',
            values: { colorway: 'logistics_blue', accentColor: '', bayHeight: 3.2, cargoLoad: 'standard', hasOverheadGantry: true, openAmount: 0.25, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Structural Bay',
            values: { colorway: 'industrial_slate', accentColor: '', bayHeight: 2.8, cargoLoad: 'empty', hasOverheadGantry: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'High-Bay Full Lift Stack',
            values: { colorway: 'logistics_blue', accentColor: '#FF9E2C', bayHeight: 3.6, cargoLoad: 'full_stack', hasOverheadGantry: true, openAmount: 0.75, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Lit Bay',
            values: { colorway: 'industrial_slate', accentColor: '#00E5FF', bayHeight: 3.2, cargoLoad: 'full_stack', hasOverheadGantry: true, openAmount: 0.5, nightMode: true }
        },
        alt_silhouette: {
            label: 'Heavy Olive Open Gate',
            values: { colorway: 'heavy_olive', accentColor: '#FF9E2C', bayHeight: 3.0, cargoLoad: 'standard', hasOverheadGantry: false, openAmount: 1.0, nightMode: false }
        }
    },
    relatedAssets: [
        'warehouse_electric_forklift',
        'modular_conveyor_roller_bay',
        'industrial_cargo_pallet_stack',
        'warehouse_dock_leveler_gate'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['logistics_blue', 'industrial_slate', 'heavy_olive'], 'logistics_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayHeight = clamp(options.bayHeight, 2.8, 3.6, 3.2);
    const cargoLoad = pick(options.cargoLoad, ['empty', 'standard', 'full_stack'], 'standard');
    const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bayHeight, cargoLoad, hasOverheadGantry, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        logistics_blue: {
            frame: '#2B5B8C',
            beam: '#E87A24',
            safety: '#F2B824',
            deck: '#4E5661',
            concrete: '#767D86',
            wood: '#B48450',
            crate: '#C99E68',
            drum: '#2E6C8A',
            steel: '#B8C4D0',
            darkIron: '#333942',
            glow: '#FF9E2C'
        },
        industrial_slate: {
            frame: '#434C59',
            beam: '#D96B27',
            safety: '#EAB32E',
            deck: '#3C434D',
            concrete: '#6F757D',
            wood: '#A67846',
            crate: '#BFA072',
            drum: '#A84438',
            steel: '#C0CAD4',
            darkIron: '#2A2F37',
            glow: '#00E5FF'
        },
        heavy_olive: {
            frame: '#4A5D46',
            beam: '#D48A28',
            safety: '#E3B62C',
            deck: '#454C47',
            concrete: '#787C75',
            wood: '#9E7342',
            crate: '#B89562',
            drum: '#4E6A58',
            steel: '#B5BFC6',
            darkIron: '#2F3430',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.logistics_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        bayW: 2.0,
        bayH: bayHeight,
        bayD: 1.48,
        floorH: 0.06,
        colW: 0.12,
        colD: 0.12,
        colX: 0.94,
        colFrontZ: 0.62,
        colRearZ: -0.62,
        innerW: 1.76,
        mezzY: bayHeight * 0.56,
        mezzThick: 0.08,
        mezzFrontZ: 0.04,
        mezzRearZ: -0.70,
        lowerBeamY: 0.92,
        liftBaseY: 0.14,
        liftTravel: bayHeight * 0.56 - 0.22,
        liftCenterZ: 0.37,
        liftW: 1.46,
        liftD: 0.58,
        liftThick: 0.075,
        railH: 0.94,
        gantryH: 0.16,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matConcrete = makeMat('mat_bay_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.bayH], weathering: 'subtle'
    });
    const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.30, hdrMetalness: 0.62,
        microKind: 'panel_lines', aoYRange: [0, L.bayH], weathering: 'subtle'
    });
    const matBeam = makeMat('mat_rack_beam', 'secondary_trim', {
        color: pal.beam, roughness: 0.40, metalness: 0.24, hdrMetalness: 0.52, weathering: 'subtle'
    });
    const matSafety = makeMat('mat_safety_yellow', 'secondary_trim', {
        color: pal.safety, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.42
    });
    const matDeck = makeMat('mat_mezz_deck', 'metal_hardware', {
        color: pal.deck, roughness: 0.50, metalness: 0.42, hdrMetalness: 0.74,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matChrome = makeMat('mat_hydraulic_chrome', 'metal_hardware', {
        color: pal.steel, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matCrate = makeMat('mat_cargo_crate', 'wood_natural', {
        color: pal.crate, roughness: 0.74, metalness: 0.02, microKind: 'cork'
    });
    const matDrum = makeMat('mat_cargo_drum', 'primary_surface', {
        color: pal.drum, roughness: 0.38, metalness: 0.36, hdrMetalness: 0.72
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matLamp = makeMat('mat_bay_lamp', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.80 : 0.40,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.40,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.80
    });

    const decalFascia = makeCanvasDecal('decal_mezz_fascia', (ctx, w, h) => {
        ctx.fillStyle = '#262C34';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B824';
        for (let x = -h; x < w + h; x += 44) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 22, h);
            ctx.lineTo(x + 48, 0);
            ctx.lineTo(x + 26, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(w * 0.22, h * 0.12, w * 0.56, h * 0.76);
        ctx.strokeStyle = '#F2B824';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.22 + 3, h * 0.12 + 3, w * 0.56 - 6, h * 0.76 - 6);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY 04  ·  MAX 2500 KG', w * 0.5, h * 0.52, w * 0.50);
    }, { width: 512, height: 128, roughness: 0.48, metalness: 0.08 });

    const decalGauge = makeCanvasDecal('decal_hyd_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F4F7FA';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B313A';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.strokeStyle = '#D94B38';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, -Math.PI * 0.18, Math.PI * 0.18);
        ctx.stroke();
        ctx.strokeStyle = '#2B313A';
        ctx.lineWidth = 4;
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.62, cy + Math.sin(ang) * r * 0.62);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.84, cy + Math.sin(ang) * r * 0.84);
            ctx.stroke();
        }
        ctx.strokeStyle = '#D93B2B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.65) * r * 0.68, cy + Math.sin(-0.65) * r * 0.68);
        ctx.stroke();
        ctx.fillStyle = '#2B313A';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2B313A';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.48, r * 0.9);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.05 });

    const decalCargoLabel = makeCanvasDecal('decal_cargo_label', (ctx, w, h) => {
        ctx.fillStyle = '#F7F1E1';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B313A';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(14, 14, w - 28, 42);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PRIORITY FREIGHT', w * 0.5, 44, w - 36);
        ctx.fillStyle = '#2B313A';
        for (let i = 0; i < 18; i++) {
            const bw = (i % 3 === 0) ? 7 : 3;
            ctx.fillRect(24 + i * 11.5, 76, bw, 56);
        }
        ctx.font = 'bold 22px monospace';
        ctx.fillText('SKU-409B', w * 0.5, 168, w - 32);
    }, { width: 256, height: 192, roughness: 0.68, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.logistics_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bay_concrete) matByName.mat_bay_concrete.color.set(p.concrete);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_beam) matByName.mat_rack_beam.color.set(p.beam);
        if (matByName.mat_safety_yellow) matByName.mat_safety_yellow.color.set(p.safety);
        if (matByName.mat_mezz_deck) matByName.mat_mezz_deck.color.set(p.deck);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.darkIron);
        if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
        if (matByName.mat_cargo_crate) matByName.mat_cargo_crate.color.set(p.crate);
        if (matByName.mat_cargo_drum) matByName.mat_cargo_drum.color.set(p.drum);
        if (matByName.mat_bay_lamp) {
            matByName.mat_bay_lamp.color.set(g);
            setDayEmissive(matByName.mat_bay_lamp, g, 0.22);
            setNightEmissive(matByName.mat_bay_lamp, g, 1.65);
        }
    });

    // ---- 1. Modular 2.000m Floor Slab & Safety Curbs ----
    const floorSlab = markNamedPart(makeMesh(
        'bay_floor_slab',
        makeRoundedBox(L.bayW, L.floorH, L.bayD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    floorSlab.position.set(0, L.floorH * 0.5, 0);
    animGroup.add(floorSlab);

    const curbGeo = makeRoundedBox(L.bayW - 0.016, 0.016, 0.055, 0.004, 1, L.smooth);
    for (const [ci, cz] of [[1, L.bayD * 0.5 - 0.042], [2, -L.bayD * 0.5 + 0.042]]) {
        const curb = makeMesh(`floor_safety_curb_${ci}`, curbGeo, matSafety);
        curb.position.set(0, L.floorH + 0.004, cz);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // ---- 2. Four Structural Uprights, Baseplates & Side X-Bracing ----
    const colH = L.bayH - L.floorH;
    const colGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.colW, colH, L.colD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })
    );
    const basePlateGeo = makeRoundedBox(L.colW + 0.036, 0.022, L.colD + 0.048, 0.006, 1, L.smooth);
    const colGuardGeo = makeRoundedBox(L.colW + 0.024, 0.34, L.colD + 0.024, 0.010, 1, L.smooth);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const cx = sx * L.colX;
            const cz = sz > 0 ? L.colFrontZ : L.colRearZ;
            const col = markNamedPart(makeMesh(`rack_upright_${sideTag}${zTag}`, colGeo, matFrame));
            col.position.set(cx, L.floorH + colH * 0.5, cz);
            animGroup.add(col);

            const plate = makeMesh(`upright_baseplate_${sideTag}${zTag}`, basePlateGeo, matDarkIron);
            plate.position.set(sx * (L.colX - 0.020), L.floorH + 0.011, cz);
            animGroup.add(plate);

            if (sz > 0) {
                const guard = makeMesh(`upright_bumper_${sideTag}`, colGuardGeo, matSafety);
                guard.position.set(sx * (L.colX - 0.014), L.floorH + 0.17, cz + 0.006);
                animGroup.add(guard);
            }
        }

        const braceX = sx * (L.colX - 0.016);
        makeStrutBetween(`side_brace_low_a_${sideTag}`, [braceX, L.floorH + 0.16, L.colRearZ], [braceX, L.mezzY - 0.10, L.colFrontZ], 0.020, matFrame, { embed: 0.018, parent: animGroup });
        makeStrutBetween(`side_brace_low_b_${sideTag}`, [braceX, L.mezzY - 0.10, L.colRearZ], [braceX, L.floorH + 0.16, L.colFrontZ], 0.020, matFrame, { embed: 0.018, parent: animGroup });
        makeStrutBetween(`side_brace_mid_${sideTag}`, [braceX, L.mezzY - 0.06, L.colRearZ], [braceX, L.mezzY - 0.06, L.colFrontZ], 0.028, matFrame, { embed: 0.020, parent: animGroup });
        makeStrutBetween(`side_tie_top_${sideTag}`, [braceX, L.bayH - 0.08, L.colRearZ], [braceX, L.bayH - 0.08, L.colFrontZ], 0.028, matFrame, { embed: 0.020, parent: animGroup });
    }
    colGeo.dispose();
    basePlateGeo.dispose();
    colGuardGeo.dispose();

    // ---- 3. Rear Pallet Rack Beams & Crossbars ----
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.024, 0.088, 0.068, 0.008, 1, L.smooth));
    const lowerRearZ = L.colRearZ + 0.02;
    const lowerMidZ = -0.04;
    for (const [bi, bz] of [[1, lowerRearZ], [2, lowerMidZ]]) {
        const beam = markNamedPart(makeMesh(`rack_load_beam_${bi}`, beamGeo, matBeam));
        beam.position.set(0, L.lowerBeamY, bz);
        animGroup.add(beam);
    }
    beamGeo.dispose();

    const crossbarGeo = makeRoundedBox(0.052, 0.036, Math.abs(lowerMidZ - lowerRearZ) + 0.04, 0.005, 1, L.smooth);
    const crossbarXs = [-0.66, -0.34, 0.0, 0.34, 0.66];
    for (let i = 0; i < crossbarXs.length; i++) {
        const cb = makeMesh(`rack_crossbar_${i + 1}`, crossbarGeo, matDarkIron);
        cb.position.set(crossbarXs[i], L.lowerBeamY + 0.024, (lowerRearZ + lowerMidZ) * 0.5);
        animGroup.add(cb);
    }
    crossbarGeo.dispose();

    // ---- 4. Upper Mezzanine Deck, Fascia & Underside Joists ----
    const mezzD = L.mezzFrontZ - L.mezzRearZ;
    const mezzCenterZ = (L.mezzFrontZ + L.mezzRearZ) * 0.5;
    const mezzDeck = markNamedPart(makeMesh(
        'mezzanine_deck_slab',
        makeRoundedBox(L.bayW, L.mezzThick, mezzD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matDeck
    ));
    mezzDeck.position.set(0, L.mezzY, mezzCenterZ);
    animGroup.add(mezzDeck);

    const fasciaMesh = markNamedPart(makeMesh(
        'mezzanine_front_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.024, 0.13, 0.056, 0.008, 1, L.smooth)),
        matBeam
    ));
    fasciaMesh.position.set(0, L.mezzY - 0.022, L.mezzFrontZ + 0.020);
    animGroup.add(fasciaMesh);
    mountSurfaceDecal('decal_mezz_bay_sign', fasciaMesh, decalFascia, [1.08, 0.11], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const joistGeo = makeRoundedBox(0.062, 0.095, mezzD - 0.04, 0.006, 1, L.smooth);
    for (const [ji, jx] of [[1, -0.56], [2, 0.0], [3, 0.56]]) {
        const joist = makeMesh(`mezz_joist_${ji}`, joistGeo, matDarkIron);
        joist.position.set(jx, L.mezzY - L.mezzThick * 0.5 - 0.044, mezzCenterZ);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    // ---- 5. Rear & Side Mezzanine Guardrails (Back-3/4 & Top-Down Detail) ----
    const deckTopY = L.mezzY + L.mezzThick * 0.5;
    const railPostGeo = makeRoundedBox(0.044, L.railH, 0.044, 0.006, 1, L.smooth);
    for (const [pi, px] of [[1, -0.82], [2, 0.0], [3, 0.82]]) {
        const post = makeMesh(`mezz_rear_post_${pi}`, railPostGeo, matSafety);
        post.position.set(px, deckTopY + L.railH * 0.5 - 0.012, L.mezzRearZ + 0.04);
        animGroup.add(post);
    }
    railPostGeo.dispose();

    const rearRailGeo = makeRoundedBox(L.bayW - 0.04, 0.036, 0.036, 0.008, 1, L.smooth);
    for (const [ri, ry] of [[1, deckTopY + L.railH - 0.03], [2, deckTopY + L.railH * 0.52]]) {
        const rail = makeMesh(`mezz_rear_rail_${ri}`, rearRailGeo, matSafety);
        rail.position.set(0, ry, L.mezzRearZ + 0.04);
        animGroup.add(rail);
    }
    rearRailGeo.dispose();

    const rearToe = makeMesh('mezz_rear_toeboard', makeRoundedBox(L.bayW - 0.04, 0.11, 0.024, 0.004, 1, L.smooth), matSafety);
    rearToe.position.set(0, deckTopY + 0.05, L.mezzRearZ + 0.042);
    animGroup.add(rearToe);

    const sideRailGeo = makeRoundedBox(0.036, 0.036, mezzD - 0.06, 0.008, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rTop = makeMesh(`mezz_side_rail_top_${tag}`, sideRailGeo, matSafety);
        rTop.position.set(sx * 0.86, deckTopY + L.railH - 0.03, mezzCenterZ);
        const rMid = makeMesh(`mezz_side_rail_mid_${tag}`, sideRailGeo, matSafety);
        rMid.position.set(sx * 0.86, deckTopY + L.railH * 0.52, mezzCenterZ);
        animGroup.add(rTop, rMid);
    }
    sideRailGeo.dispose();

    // ---- 6. Hinged Mezzanine Safety Gate (door_l_pivot) ----
    const gateW = 1.56;
    const gatePivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-gateW * 0.5, deckTopY, L.mezzFrontZ - 0.015], {
        role: 'safety_gate_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-95, 0] },
        defaultOpenRatio: openAmount
    }));
    const gateOpenRad = -openAmount * 1.48;
    const gateOff = makeOffsetGroup(gatePivot, 'gate_open_offset', { rot: [0, gateOpenRad, 0] });

    const hingeKnuckleGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.10, 10);
    for (const [ki, ky] of [[1, 0.22], [2, 0.72]]) {
        const kn = makeMesh(`gate_hinge_knuckle_${ki}`, hingeKnuckleGeo, matDarkIron);
        kn.position.set(0, ky, 0);
        gateOff.add(kn);
    }
    hingeKnuckleGeo.dispose();

    const gateStileGeo = makeRoundedBox(0.042, 0.88, 0.042, 0.008, 1, L.smooth);
    for (const [si, sx] of [[1, 0.03], [2, gateW - 0.03]]) {
        const stile = makeMesh(`gate_stile_${si}`, gateStileGeo, matSafety);
        stile.position.set(sx, 0.45, 0);
        gateOff.add(stile);
    }
    gateStileGeo.dispose();

    const gateBarGeo = makeRoundedBox(gateW - 0.04, 0.036, 0.036, 0.008, 1, L.smooth);
    for (const [bi, by] of [[1, 0.86], [2, 0.48], [3, 0.12]]) {
        const bar = makeMesh(`gate_bar_${bi}`, gateBarGeo, matSafety);
        bar.position.set(gateW * 0.5, by, 0);
        gateOff.add(bar);
    }
    gateBarGeo.dispose();

    const gateLatch = markNamedPart(makeMesh('gate_latch_plate', makeRoundedBox(0.11, 0.14, 0.056, 0.008, 1, L.smooth), matDarkIron));
    gateLatch.position.set(gateW - 0.06, 0.48, 0.012);
    gateOff.add(gateLatch);

    // ---- 7. Hydraulic Lift Guide Masts & Prismatic Lift Deck ----
    const mastH = L.mezzY + 0.74;
    const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, mastH, 0.072, 0.008, 1, L.smooth));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const mast = markNamedPart(makeMesh(`lift_guide_mast_${tag}`, mastGeo, matDarkIron));
        mast.position.set(sx * 0.82, L.floorH + mastH * 0.5 - 0.008, L.liftCenterZ);
        animGroup.add(mast);

        makeStrutBetween(`mast_tie_brace_${tag}`, [sx * 0.82, L.mezzY + 0.58, L.liftCenterZ], [sx * 0.92, L.mezzY + 0.58, L.colFrontZ], 0.022, matFrame, { embed: 0.016, parent: animGroup });
    }
    mastGeo.dispose();

    const liftPivot = markNamedPart(mountPivotAtLocal('lift_deck_pivot', animGroup, [0, L.liftBaseY, L.liftCenterZ], {
        role: 'hydraulic_lift_deck',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.liftTravel] },
        defaultOpenRatio: openAmount
    }));
    const liftDeckOff = makeOffsetGroup(liftPivot, 'lift_deck_offset', { pos: [0, openAmount * L.liftTravel, 0] });

    const liftPlatform = markNamedPart(makeMesh(
        'hydraulic_lift_platform',
        bakeConvexEdgeHighlight(makeRoundedBox(L.liftW, L.liftThick, L.liftD, 0.010, 1, L.smooth)),
        matDeck
    ));
    liftPlatform.position.set(0, 0, 0);
    liftDeckOff.add(liftPlatform);

    const liftLipGeo = makeRoundedBox(L.liftW - 0.02, 0.032, 0.044, 0.006, 1, L.smooth);
    const liftLipFront = makeMesh('lift_safety_lip_f', liftLipGeo, matSafety);
    liftLipFront.position.set(0, 0.028, L.liftD * 0.5 - 0.022);
    const liftLipRear = makeMesh('lift_safety_lip_b', liftLipGeo, matSafety);
    liftLipRear.position.set(0, 0.028, -L.liftD * 0.5 + 0.022);
    liftDeckOff.add(liftLipFront, liftLipRear);
    liftLipGeo.dispose();

    const shoeGeo = makeRoundedBox(0.088, 0.16, 0.11, 0.008, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const shoe = makeMesh(`lift_carriage_shoe_${tag}`, shoeGeo, matBeam);
        shoe.position.set(sx * (L.liftW * 0.5 + 0.032), 0.02, 0);
        liftDeckOff.add(shoe);

        buildTelescopingPiston(
            `hyd_piston_${tag}`,
            animGroup,
            [sx * 0.84, L.mezzY + 0.62, 0.16],
            liftDeckOff,
            [sx * 0.76, 0.04, 0.02],
            [0.036, 0.020],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.02, overlapRatio: 0.36, maxExtensionMeters: 2.5 }
        );
    }
    shoeGeo.dispose();

    // ---- 8. Asymmetric Hydraulic Control Cabinet, Pressure Gauge & Beacon ----
    const ctrlCab = markNamedPart(makeMesh(
        'hyd_control_cabinet',
        makeRecessedPanel(0.24, 0.42, 0.16, 0.028, 0.032, 0.008, { upAxis: '+z' }),
        matFrame
    ));
    ctrlCab.position.set(-0.78, 1.18, L.colFrontZ + 0.04);
    animGroup.add(ctrlCab);

    const rGauge = 0.052;
    const gaugeGeo = makeLatheProfile([
        [0, 0], [rGauge, 0], [rGauge, 0.026], [rGauge * 0.92, 0.032], [0, 0.032]
    ], 16);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('hyd_pressure_gauge', gaugeGeo, matDarkIron));
    gaugeBody.position.set(-0.78, 1.28, L.colFrontZ + 0.105);
    animGroup.add(gaugeBody);
    mountSurfaceDecal('decal_hyd_pressure_dial', gaugeBody, decalGauge, [rGauge * 1.72, rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-0.78, 1.10, L.colFrontZ + 0.10], {
        role: 'hydraulic_valve_lever',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 35] },
        defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(openAmount - 0.5) * 0.9, 0, 0] });
    const leverStem = makeMesh('hyd_lever_stem', new THREE.CylinderGeometry(0.009, 0.011, 0.14, 8), matChrome);
    leverStem.rotation.x = Math.PI * 0.5;
    leverStem.position.set(0, 0, 0.065);
    const leverKnob = makeMesh('hyd_lever_knob', new THREE.SphereGeometry(0.022, 10, 8), matBeam);
    leverKnob.position.set(0, 0, 0.135);
    leverOff.add(leverStem, leverKnob);

    const beaconBase = makeMesh('warning_beacon_base', new THREE.CylinderGeometry(0.048, 0.056, 0.04, 12), matDarkIron);
    beaconBase.position.set(-0.78, 1.41, L.colFrontZ + 0.04);
    const beaconCore = makeMesh('warning_beacon_core', new THREE.CylinderGeometry(0.026, 0.030, 0.062, 10), matBeaconCore, false);
    beaconCore.position.set(-0.78, 1.46, L.colFrontZ + 0.04);
    const beaconDome = makeMesh('warning_beacon_dome', new THREE.CylinderGeometry(0.038, 0.044, 0.082, 12), matGlass, false);
    beaconDome.position.set(-0.78, 1.468, L.colFrontZ + 0.04);
    animGroup.add(beaconBase, beaconCore, beaconDome);

    // ---- 9. Seated Wooden Pallets & Cargo Stacks (Structure Knob: cargoLoad) ----
    const buildSeatedPalletWithCargo = (prefix, host, pos, mode) => {
        const pGroup = new THREE.Group();
        pGroup.name = `${prefix}_group`;
        pGroup.position.set(pos[0], pos[1], pos[2]);
        host.add(pGroup);

        const palW = 0.72;
        const palD = 0.50;
        const strH = 0.056;
        const deckH = 0.022;
        const strGeo = makeRoundedBox(0.062, strH, palD, 0.006, 1, L.smooth);
        for (const [si, sx] of [[1, -0.30], [2, 0.0], [3, 0.30]]) {
            const st = makeMesh(`${prefix}_stringer_${si}`, strGeo, matWood);
            st.position.set(sx, strH * 0.5 - 0.010, 0);
            pGroup.add(st);
        }
        strGeo.dispose();

        const slatGeo = makeRoundedBox(palW, deckH, 0.092, 0.005, 1, L.smooth);
        for (const [di, dz] of [[1, -0.19], [2, -0.063], [3, 0.063], [4, 0.19]]) {
            const slat = makeMesh(`${prefix}_slat_${di}`, slatGeo, matWood);
            slat.position.set(0, strH - 0.012 + deckH * 0.5, dz);
            pGroup.add(slat);
        }
        slatGeo.dispose();

        const topY = strH - 0.012 + deckH;
        if (mode === 'crate') {
            const crate = markNamedPart(makeMesh(`${prefix}_crate_main`, makeRoundedBox(0.58, 0.44, 0.42, 0.012, 1, L.smooth), matCrate));
            crate.position.set(0, topY + 0.22 - 0.008, 0);
            pGroup.add(crate);

            const bandGeo = makeRoundedBox(0.024, 0.452, 0.432, 0.003, 1, L.smooth);
            for (const [bi, bx] of [[1, -0.17], [2, 0.17]]) {
                const band = makeMesh(`${prefix}_strap_${bi}`, bandGeo, matDarkIron);
                band.position.set(bx, topY + 0.22 - 0.008, 0);
                pGroup.add(band);
            }
            bandGeo.dispose();

            mountSurfaceDecal(`${prefix}_decal_label`, crate, decalCargoLabel, [0.22, 0.16], {
                face: '+z', surfaceOffset: 0.0045, offsetUV: [0.06, 0.02], parent: pGroup
            });
        } else if (mode === 'drums') {
            const rDrum = 0.145;
            const drumH = 0.48;
            const drumGeo = makeLatheProfile([
                [0, 0], [rDrum, 0], [rDrum, 0.13], [rDrum * 1.05, 0.15], [rDrum, 0.17],
                [rDrum, 0.31], [rDrum * 1.05, 0.33], [rDrum, 0.35], [rDrum, drumH], [0, drumH]
            ], 16);
            for (const [di, dx] of [[1, -0.17], [2, 0.17]]) {
                const drum = makeMesh(`${prefix}_drum_${di}`, drumGeo, matDrum);
                drum.position.set(dx, topY - 0.008, 0);
                pGroup.add(drum);
            }
            drumGeo.dispose();
        }
    };

    if (cargoLoad === 'standard' || cargoLoad === 'full_stack') {
        buildSeatedPalletWithCargo('pallet_lower_l', animGroup, [-0.42, L.lowerBeamY + 0.042, (lowerRearZ + lowerMidZ) * 0.5], 'crate');
        buildSeatedPalletWithCargo('pallet_lift_hero', liftDeckOff, [0.0, L.liftThick * 0.5, 0.0], 'crate');
    }
    if (cargoLoad === 'full_stack') {
        buildSeatedPalletWithCargo('pallet_lower_r', animGroup, [0.42, L.lowerBeamY + 0.042, (lowerRearZ + lowerMidZ) * 0.5], 'drums');
        buildSeatedPalletWithCargo('pallet_mezz_top', animGroup, [0.38, deckTopY, mezzCenterZ], 'crate');
    }

    // ---- 10. Optional Overhead I-Beam Hoist Gantry & High-Bay LED Lamps ----
    if (hasOverheadGantry) {
        const gantryY = L.bayH - L.gantryH * 0.5;
        const gantryBeam = markNamedPart(makeMesh(
            'overhead_gantry_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.gantryH, 0.14, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
            matBeam
        ));
        gantryBeam.position.set(0, gantryY, L.liftCenterZ);
        animGroup.add(gantryBeam);

        const trolley = markNamedPart(makeMesh(
            'hoist_trolley_housing',
            makeRoundedBox(0.32, 0.18, 0.22, 0.012, 1, L.smooth),
            matDarkIron
        ));
        trolley.position.set(0.14, gantryY - L.gantryH * 0.5 - 0.08, L.liftCenterZ);
        animGroup.add(trolley);

        const hookBlock = makeMesh('hoist_hook_block', makeRoundedBox(0.10, 0.14, 0.08, 0.010, 1, L.smooth), matSafety);
        hookBlock.position.set(0.14, gantryY - L.gantryH * 0.5 - 0.24, L.liftCenterZ);
        animGroup.add(hookBlock);

        const hookPts = [[-0.015, 0.04], [0.015, 0.04], [0.025, -0.02], [0.0, -0.055], [-0.032, -0.035], [-0.022, -0.015], [0.0, -0.028], [0.008, -0.01]];
        const hookGeo = makeBeveledExtrude(hookPts, 0.024, 0.004, { axis: 'z', cornerRadius: 0.004 });
        const hookMesh = makeMesh('hoist_steel_hook', hookGeo, matChrome);
        hookMesh.position.set(0.14, gantryY - L.gantryH * 0.5 - 0.34, L.liftCenterZ);
        animGroup.add(hookMesh);
        hookGeo.dispose();

        const lampHousingGeo = makeRoundedBox(0.36, 0.056, 0.12, 0.008, 1, L.smooth);
        const lampLensGeo = makeRoundedBox(0.30, 0.018, 0.084, 0.004, 1, L.smooth);
        for (const [li, lx] of [[1, -0.48], [2, 0.48]]) {
            const lh = makeMesh(`highbay_lamp_housing_${li}`, lampHousingGeo, matDarkIron);
            lh.position.set(lx, gantryY - L.gantryH * 0.5 - 0.024, L.liftCenterZ - 0.02);
            const ll = makeMesh(`highbay_lamp_lens_${li}`, lampLensGeo, matLamp, false);
            ll.position.set(lx, gantryY - L.gantryH * 0.5 - 0.056, L.liftCenterZ - 0.02);
            animGroup.add(lh, ll);
        }
        lampHousingGeo.dispose();
        lampLensGeo.dispose();
    }

    // ---- 11. Modular 2m Snap Sockets & Cargo Sockets ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('cargo_slot_1', liftDeckOff, [0, L.liftThick * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', animGroup, [-0.36, deckTopY, mezzCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // ---- 12. Analytical Physics Colliders (5 Primitives) ----
    addAutoCollider(floorSlab, { name: 'col_bay_floor', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(mezzDeck, { name: 'col_mezz_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(liftPlatform, { name: 'col_lift_deck', type: 'box', parentNode: liftDeckOff, layer: 'mechanism' });
    addAutoCollider(gateLatch, { name: 'col_safety_gate', type: 'box', parentNode: gateOff, pad: 0.04, layer: 'mechanism' });
    addAutoCollider(ctrlCab, { name: 'col_control_cabinet', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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