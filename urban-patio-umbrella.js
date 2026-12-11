// Asset: urban_patio_umbrella | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Urban sidewalk cafe patio umbrella with striped vented canopy, brass crank & tilt knuckle, weighted granite base, optional bistro drink tray, and warm night LEDs.

export const meta = {
    id: 'urban_patio_umbrella',
    name: 'Urban Patio Umbrella',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shade_canopy', 'articulated_tilt', 'crank_mechanism', 'surface_placement'],
    sceneTags: ['umbrella', 'patio', 'cafe', 'bistro', 'urban', 'outdoor', 'furniture', 'retail_shop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bistro_terracotta', options: ['bistro_terracotta', 'riviera_navy', 'sage_courtyard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopySpan: { type: 'number', group: 'proportion', default: 2.40, min: 1.90, max: 2.80, step: 0.15 },
        hasBistroTray: { type: 'boolean', group: 'structure', default: true },
        tiltAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Bistro Patio', values: { colorway: 'bistro_terracotta', accentColor: '', canopySpan: 2.40, hasBistroTray: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Courtyard Shade', values: { colorway: 'sage_courtyard', accentColor: '', canopySpan: 1.90, hasBistroTray: false, tiltAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Riviera Canopy', values: { colorway: 'riviera_navy', accentColor: '', canopySpan: 2.80, hasBistroTray: true, tiltAmount: 0.6, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Cafe Lights', values: { colorway: 'bistro_terracotta', accentColor: '#FF9E2C', canopySpan: 2.40, hasBistroTray: true, tiltAmount: 0.25, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tilted Sun Shield', values: { colorway: 'riviera_navy', accentColor: '#FFF2A6', canopySpan: 2.55, hasBistroTray: false, tiltAmount: 0.85, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_bistro_table', 'sidewalk_cafe_chair', 'patio_planter_divider', 'cafe_aframe_chalkboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bistro_terracotta', 'riviera_navy', 'sage_courtyard'], 'bistro_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopySpan = clamp(options.canopySpan, 1.90, 2.80, 2.40);
    const hasBistroTray = options.hasBistroTray !== undefined ? Boolean(options.hasBistroTray) : true;
    const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, canopySpan, hasBistroTray, tiltAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bistro_terracotta: { canopyA: '#C64D35', canopyB: '#F5EAD6', wood: '#8D5B34', stone: '#6A707A', frame: '#2E343E', brass: '#D4A24C', cup: '#F7F3EA', glow: '#FF9E2C' },
        riviera_navy: { canopyA: '#284B7A', canopyB: '#F4F1EA', wood: '#A67546', stone: '#7C838E', frame: '#252B34', brass: '#D9AE59', cup: '#FFF6E5', glow: '#FFF2A6' },
        sage_courtyard: { canopyA: '#467458', canopyB: '#F2EBD9', wood: '#7D5332', stone: '#72767C', frame: '#333A42', brass: '#C99B4B', cup: '#EFE6D5', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.bistro_terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        ribCount: 8,
        rCanopy: canopySpan * 0.5 * S,
        rVent: canopySpan * 0.165 * S,
        rBase: 0.34 * S,
        baseH: 0.115 * S,
        rMast: 0.030 * S,
        knuckleY: 1.66 * S,
        crankY: 1.16 * S,
        trayY: 0.78 * S,
        rTray: 0.31 * S,
        eaveLocalY: 0.34 * S,
        peakLocalY: 0.72 * S,
        ventLocalY: 0.78 * S,
        runnerLocalY: 0.22 * S,
        valanceDrop: 0.135 * S,
        tiltRad: tiltAmount * (26 * Math.PI / 180),
        hasBistroTray
    });

    const matCanopyA = makeMat('mat_umbrella_canopy_a', 'cloth_accent', {
        color: pal.canopyA, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCanopyB = makeMat('mat_umbrella_canopy_b', 'primary_surface', {
        color: pal.canopyB, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_umbrella_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03
    });
    const matStone = makeMat('mat_umbrella_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matRubber = makeMat('mat_umbrella_rubber', 'secondary_trim', {
        color: '#2A2E34', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_umbrella_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_umbrella_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_umbrella_ceramic', 'primary_surface', {
        color: pal.cup, roughness: 0.22, metalness: 0.04
    });
    const matCoffee = makeMat('mat_umbrella_coffee', 'secondary_trim', {
        color: '#3B2314', roughness: 0.14, metalness: 0.04
    });
    const matGlow = makeMat('mat_umbrella_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_patio_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B241D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F5EAD6';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BISTRO PATIO', w * 0.5, h * 0.40, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('URBAN TERRACE · 04', w * 0.5, h * 0.72, w - 56);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bistro_terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_umbrella_canopy_a) matByName.mat_umbrella_canopy_a.color.set(p.canopyA);
        if (matByName.mat_umbrella_canopy_b) matByName.mat_umbrella_canopy_b.color.set(p.canopyB);
        if (matByName.mat_umbrella_wood) matByName.mat_umbrella_wood.color.set(p.wood);
        if (matByName.mat_umbrella_stone) matByName.mat_umbrella_stone.color.set(p.stone);
        if (matByName.mat_umbrella_frame) matByName.mat_umbrella_frame.color.set(p.frame);
        if (matByName.mat_umbrella_brass) matByName.mat_umbrella_brass.color.set(p.brass);
        if (matByName.mat_umbrella_ceramic) matByName.mat_umbrella_ceramic.color.set(p.cup);
        if (matByName.mat_umbrella_glow) {
            matByName.mat_umbrella_glow.color.set(g);
            setDayEmissive(matByName.mat_umbrella_glow, g, 0.18);
            setNightEmissive(matByName.mat_umbrella_glow, g, 1.65);
        }
    });

    // ---- 1. Weighted Granite & Cast-Iron Base ----
    const baseGroup = makeGroup('umbrella_base_group');
    animGroup.add(baseGroup);

    const footGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.046 * S, 0.012 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const foot = makeMesh(`base_foot_${i + 1}`, footGeo, matRubber);
        foot.position.set(Math.cos(ang) * L.rBase * 0.76, 0, Math.sin(ang) * L.rBase * 0.76);
        baseGroup.add(foot);
    }
    footGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.018 * S],
        [L.rBase, 0.018 * S],
        [L.rBase, L.baseH - 0.024 * S],
        [L.rBase * 0.90, L.baseH],
        [L.rBase * 0.42, L.baseH + 0.012 * S],
        [0, L.baseH + 0.012 * S]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('base_granite_plinth', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    baseGroup.add(plinthMesh);

    const flangeGeo = makeLatheProfile([
        [0, L.baseH + 0.002 * S],
        [0.145 * S, L.baseH + 0.002 * S],
        [0.145 * S, L.baseH + 0.024 * S],
        [0.115 * S, L.baseH + 0.042 * S],
        [0.056 * S, L.baseH + 0.068 * S],
        [0.046 * S, L.baseH + 0.220 * S],
        [0.052 * S, L.baseH + 0.236 * S],
        [0, L.baseH + 0.236 * S]
    ], 14);
    const flangeMesh = markNamedPart(makeMesh('base_iron_flange', flangeGeo, matFrame));
    baseGroup.add(flangeMesh);

    const boltGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S], [0.008 * S, 0.019 * S], [0, 0.019 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const bolt = makeMesh(`base_flange_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * 0.112 * S, L.baseH + 0.022 * S, Math.sin(ang) * 0.112 * S);
        baseGroup.add(bolt);
    }
    boltGeo.dispose();

    const thumbGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.028 * S], [0.022 * S, 0.032 * S], [0.022 * S, 0.048 * S], [0, 0.050 * S]], 10);
    for (const sgn of [-1, 1]) {
        const knob = makeMesh(`base_thumbscrew_${sgn > 0 ? 'l' : 'r'}`, thumbGeo, matBrass);
        knob.position.set(sgn * 0.036 * S, L.baseH + 0.165 * S, 0);
        knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        baseGroup.add(knob);
    }
    thumbGeo.dispose();

    const plaqueFrame = markNamedPart(makeMesh(
        'base_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.068 * S, 0.016 * S, 0.004 * S, 2, roleProfile.smoothness)),
        matBrass
    ));
    plaqueFrame.position.set(0, 0.066 * S, L.rBase * Math.cos(Math.PI / 8) + 0.006 * S);
    baseGroup.add(plaqueFrame);
    mountSurfaceDecal('base_plaque_decal', plaqueFrame, matPlaqueDecal, [0.162 * S, 0.054 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // ---- 2. Lower Mast & Articulated Crank Winch ----
    const lowerMastGeo = makeLatheProfile([
        [0, L.baseH + 0.08 * S],
        [L.rMast, L.baseH + 0.08 * S],
        [L.rMast, L.knuckleY - 0.02 * S],
        [0, L.knuckleY - 0.02 * S]
    ], 14);
    const lowerMast = markNamedPart(makeMesh('mast_lower_pole', lowerMastGeo, matWood));
    animGroup.add(lowerMast);

    const mastRingGeo = makeLatheProfile([
        [0, 0], [L.rMast + 0.008 * S, 0], [L.rMast + 0.010 * S, 0.016 * S],
        [L.rMast + 0.008 * S, 0.032 * S], [0, 0.032 * S]
    ], 14);
    for (const [idx, ry] of [L.baseH + 0.24 * S, L.crankY - 0.11 * S, L.knuckleY - 0.075 * S].entries()) {
        const ring = makeMesh(`mast_brass_ring_${idx + 1}`, mastRingGeo, matBrass);
        ring.position.set(0, ry, 0);
        animGroup.add(ring);
    }
    mastRingGeo.dispose();

    const crankHousing = markNamedPart(makeMesh(
        'crank_winch_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.145 * S, 0.105 * S, 0.016 * S, 2, roleProfile.smoothness)),
        matFrame
    ));
    crankHousing.position.set(0, L.crankY, 0.024 * S);
    animGroup.add(crankHousing);

    const crankCapGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.030 * S, 0.018 * S], [0.024 * S, 0.024 * S], [0, 0.024 * S]], 12);
    const crankCap = makeMesh('crank_gear_cap', crankCapGeo, matBrass);
    crankCap.rotation.z = Math.PI * 0.5;
    crankCap.position.set(-0.042 * S, L.crankY, 0.036 * S);
    animGroup.add(crankCap);
    crankCapGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.048 * S, L.crankY, 0.036 * S], {
        role: 'crank_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, defaultOpenRatio: tiltAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_crank_offset', { rot: [tiltAmount * Math.PI * 1.4, 0, 0] });
    const leverHub = makeMesh('crank_lever_hub', makeLatheProfile([[0, -0.016 * S], [0.018 * S, -0.016 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]], 10), matBrass);
    leverHub.rotation.z = -Math.PI * 0.5;
    const leverArm = makeMesh('crank_lever_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.115 * S, 0.024 * S, 0.006 * S, 2, 2.5)), matFrame);
    leverArm.position.set(0.022 * S, -0.048 * S, 0);
    const leverKnob = makeMesh('crank_lever_knob', makeLatheProfile([[0, 0], [0.010 * S, 0], [0.015 * S, 0.042 * S], [0.013 * S, 0.068 * S], [0, 0.072 * S]], 10), matWood);
    leverKnob.rotation.z = -Math.PI * 0.5;
    leverKnob.position.set(0.024 * S, -0.094 * S, 0);
    leverOff.add(leverHub, leverArm, leverKnob);

    // ---- 3. Optional Mid-Pole Bistro Drink Tray (Structure Knob) ----
    if (L.hasBistroTray) {
        const trayClamp = makeMesh('bistro_tray_clamp', makeLatheProfile([
            [0, L.trayY - 0.20 * S], [L.rMast + 0.016 * S, L.trayY - 0.20 * S],
            [L.rMast + 0.018 * S, L.trayY - 0.14 * S], [0, L.trayY - 0.14 * S]
        ], 12), matFrame);
        const trayTop = markNamedPart(makeMesh('bistro_tray_tabletop', makeLatheProfile([
            [0, L.trayY - 0.032 * S], [L.rTray * 0.96, L.trayY - 0.032 * S],
            [L.rTray, L.trayY - 0.016 * S], [L.rTray, L.trayY], [0, L.trayY]
        ], 20), matWood));
        const trayRim = makeMesh('bistro_tray_brass_rim', new THREE.TorusGeometry(L.rTray - 0.010 * S, 0.009 * S, 8, 24), matBrass);
        trayRim.rotation.x = Math.PI * 0.5;
        trayRim.position.set(0, L.trayY + 0.008 * S, 0);
        animGroup.add(trayClamp, trayTop, trayRim);

        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            makeStrutBetween(
                `bistro_tray_bracket_${i + 1}`,
                [Math.cos(ang) * (L.rMast + 0.008 * S), L.trayY - 0.165 * S, Math.sin(ang) * (L.rMast + 0.008 * S)],
                [Math.cos(ang) * (L.rTray * 0.72), L.trayY - 0.022 * S, Math.sin(ang) * (L.rTray * 0.72)],
                0.010 * S, matFrame, { parent: animGroup, embed: 0.014 * S }
            );
        }

        // Asymmetric cozy bistro espresso cup & menu tent card
        const cupX = -0.145 * S, cupZ = 0.115 * S;
        const saucer = makeMesh('bistro_saucer', makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.062 * S, 0.011 * S], [0.056 * S, 0.014 * S], [0, 0.008 * S]
        ], 14), matCeramic);
        saucer.position.set(cupX, L.trayY - 0.002 * S, cupZ);
        const cup = makeMesh('bistro_espresso_cup', makeLatheProfile([
            [0, 0.006 * S], [0.026 * S, 0.006 * S], [0.036 * S, 0.062 * S],
            [0.031 * S, 0.064 * S], [0.025 * S, 0.050 * S], [0, 0.050 * S]
        ], 14), matCeramic);
        cup.position.set(cupX, L.trayY, cupZ);
        const coffee = makeMesh('bistro_espresso_liquid', makeLatheProfile([[0, 0.048 * S], [0.029 * S, 0.048 * S], [0.029 * S, 0.054 * S], [0, 0.054 * S]], 12), matCoffee);
        coffee.position.set(cupX, L.trayY, cupZ);
        const cupHandle = makeMesh('bistro_cup_handle', new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 10, Math.PI * 1.2), matCeramic);
        cupHandle.position.set(cupX + 0.032 * S, L.trayY + 0.036 * S, cupZ);
        cupHandle.rotation.z = -Math.PI * 0.55;

        const menuCard = makeMesh('bistro_reserved_tent', bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.028 * S, 0], [0.028 * S, 0], [0.004 * S, 0.072 * S], [-0.004 * S, 0.072 * S]
        ], 0.082 * S, 0.003 * S, { axis: 'x' })), matBrass);
        menuCard.position.set(0.155 * S, L.trayY - 0.002 * S, -0.055 * S);
        menuCard.rotation.y = 0.48 + (rand() - 0.5) * 0.08;
        animGroup.add(saucer, cup, coffee, cupHandle, menuCard);
    }

    // ---- 4. Tilt Knuckle & Articulated Upper Canopy ----
    const knuckleBase = markNamedPart(makeMesh('tilt_knuckle_collar', makeLatheProfile([
        [0, L.knuckleY - 0.065 * S], [L.rMast + 0.016 * S, L.knuckleY - 0.065 * S],
        [L.rMast + 0.020 * S, L.knuckleY - 0.012 * S], [L.rMast + 0.014 * S, L.knuckleY + 0.016 * S],
        [0, L.knuckleY + 0.016 * S]
    ], 14), matBrass));
    const knuckleBtn = makeMesh('tilt_detent_button', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.024 * S], [0.010 * S, 0.028 * S], [0, 0.028 * S]], 10), matFrame);
    knuckleBtn.rotation.x = Math.PI * 0.5;
    knuckleBtn.position.set(0, L.knuckleY - 0.024 * S, L.rMast + 0.008 * S);
    animGroup.add(knuckleBase, knuckleBtn);

    const canopyTiltPivot = markNamedPart(mountPivotAtLocal('canopy_tilt_pivot', animGroup, [0, L.knuckleY, 0], {
        role: 'canopy_tilt', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 30] }, defaultOpenRatio: tiltAmount
    }));
    const canopyTiltOff = makeOffsetGroup(canopyTiltPivot, 'canopy_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    const upperMast = markNamedPart(makeMesh('mast_upper_pole', makeLatheProfile([
        [0, -0.025 * S], [L.rMast * 0.96, -0.025 * S], [L.rMast * 0.92, L.peakLocalY + 0.09 * S], [0, L.peakLocalY + 0.09 * S]
    ], 14), matWood));
    const crownHub = markNamedPart(makeMesh('canopy_crown_hub', makeLatheProfile([
        [0, L.peakLocalY - 0.055 * S], [0.068 * S, L.peakLocalY - 0.055 * S],
        [0.076 * S, L.peakLocalY - 0.025 * S], [0.058 * S, L.peakLocalY + 0.018 * S], [0, L.peakLocalY + 0.018 * S]
    ], 12), matBrass));
    canopyTiltOff.add(upperMast, crownHub);

    // Prismatic sliding runner hub
    const runnerPivot = markNamedPart(mountPivotAtLocal('runner_slide_pivot', canopyTiltOff, [0, L.runnerLocalY, 0], {
        role: 'runner_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.20 * S, 0.08 * S] }, defaultOpenRatio: 0
    }));
    const runnerOff = makeOffsetGroup(runnerPivot, 'runner_hub_offset');
    const runnerHub = markNamedPart(makeMesh('canopy_runner_hub', makeLatheProfile([
        [0, -0.042 * S], [0.052 * S, -0.042 * S], [0.066 * S, -0.014 * S],
        [0.066 * S, 0.018 * S], [0.048 * S, 0.042 * S], [0, 0.042 * S]
    ], 12), matBrass));
    runnerOff.add(runnerHub);

    // Shared 8-point rounded-rectangle gore profile (exact half-thickness 0.5 along N, half-width 0.5 along B)
    const goreProfile = [
        [-0.50, -0.44], [-0.36, -0.50], [0.36, -0.50], [0.50, -0.44],
        [0.50, 0.44], [0.36, 0.50], [-0.36, 0.50], [-0.50, 0.44]
    ];
    const halfSector = Math.PI / L.ribCount;
    const eaveEdgeZ = L.rCanopy * Math.cos(halfSector);
    const eaveEdgeW = 2 * L.rCanopy * Math.sin(halfSector);

    const goreGeo = makeLoftSurface([
        [0, L.peakLocalY + 0.010 * S, 0.020 * S],
        [0, L.peakLocalY - (L.peakLocalY - L.eaveLocalY) * 0.28, eaveEdgeZ * 0.34],
        [0, L.peakLocalY - (L.peakLocalY - L.eaveLocalY) * 0.62, eaveEdgeZ * 0.68],
        [0, L.eaveLocalY + 0.012 * S, eaveEdgeZ]
    ], [
        { t: 0.0, profile: goreProfile, scaleX: 0.015 * S, scaleY: 0.036 * S },
        { t: 0.34, profile: goreProfile, scaleX: 0.015 * S, scaleY: eaveEdgeW * 0.355 },
        { t: 0.68, profile: goreProfile, scaleX: 0.015 * S, scaleY: eaveEdgeW * 0.695 },
        { t: 1.0, profile: goreProfile, scaleX: 0.016 * S, scaleY: eaveEdgeW * 1.012 }
    ], { tubularSeg: 8, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });

    // Scalloped valance flap shape (centered at X=0, hangs from Y=0 down to -valanceDrop)
    const vw = eaveEdgeW * 0.495;
    const vd = L.valanceDrop;
    const valancePts = [
        [-vw, 0], [vw, 0],
        [vw, -vd * 0.68],
        [vw * 0.66, -vd * 0.96],
        [vw * 0.32, -vd * 0.72],
        [0, -vd * 0.98],
        [-vw * 0.32, -vd * 0.72],
        [-vw * 0.66, -vd * 0.96],
        [-vw, -vd * 0.68]
    ];
    const valanceGeo = makeBeveledExtrude(valancePts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const ribTipGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.026 * S], [0.010 * S, 0.044 * S], [0, 0.048 * S]], 8);
    const bulbSocketGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.022 * S], [0, 0.022 * S]], 8);
    const bulbGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);

    for (let i = 0; i < L.ribCount; i++) {
        const ribAng = i * (Math.PI * 2 / L.ribCount);
        const midAng = ribAng + halfSector;
        const panelMat = i % 2 === 0 ? matCanopyA : matCanopyB;

        // Canopy fabric gore
        const gore = markNamedPart(makeMesh(`canopy_panel_${i + 1}`, goreGeo, panelMat));
        gore.rotation.y = midAng;
        canopyTiltOff.add(gore);

        // Hanging scalloped valance flap + trim bar
        const valGroup = makeGroup(`valance_group_${i + 1}`);
        valGroup.rotation.y = midAng;
        const valFlap = makeMesh(`canopy_valance_${i + 1}`, valanceGeo, panelMat);
        valFlap.position.set(0, L.eaveLocalY + 0.008 * S, eaveEdgeZ - 0.002 * S);
        valFlap.rotation.x = -0.06;
        const valTrim = makeMesh(`canopy_valance_trim_${i + 1}`, makeRoundedBox(eaveEdgeW * 0.98, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
        valTrim.position.set(0, L.eaveLocalY + 0.008 * S, eaveEdgeZ);
        valGroup.add(valFlap, valTrim);
        canopyTiltOff.add(valGroup);

        // Structural main rib & lower stretcher strut
        const rx = Math.sin(ribAng);
        const rz = Math.cos(ribAng);
        const tipPos = [rx * L.rCanopy, L.eaveLocalY - 0.004 * S, rz * L.rCanopy];
        const midPos = [rx * L.rCanopy * 0.48, L.peakLocalY - (L.peakLocalY - L.eaveLocalY) * 0.48 - 0.012 * S, rz * L.rCanopy * 0.48];
        makeStrutBetween(`canopy_rib_${i + 1}`, [rx * 0.04 * S, L.peakLocalY - 0.025 * S, rz * 0.04 * S], tipPos, 0.012 * S, matWood, { parent: canopyTiltOff, embed: 0.016 * S });
        makeStrutBetween(`canopy_strut_${i + 1}`, [rx * 0.042 * S, L.runnerLocalY, rz * 0.042 * S], midPos, 0.009 * S, matFrame, { parent: canopyTiltOff, embed: 0.015 * S });

        // Brass rib tip ferrule
        const tipMesh = makeMesh(`canopy_rib_tip_${i + 1}`, ribTipGeo, matBrass);
        tipMesh.position.set(tipPos[0], tipPos[1], tipPos[2]);
        tipMesh.rotation.set(0, ribAng, 0);
        tipMesh.rotateX(Math.PI * 0.62);
        canopyTiltOff.add(tipMesh);

        // Under-rib warm bistro LED globe
        const bx = rx * L.rCanopy * 0.64;
        const bz = rz * L.rCanopy * 0.64;
        const by = L.peakLocalY - (L.peakLocalY - L.eaveLocalY) * 0.64 - 0.022 * S;
        const sock = makeMesh(`rib_light_socket_${i + 1}`, bulbSocketGeo, matBrass);
        sock.position.set(bx, by - 0.016 * S, bz);
        const bulb = makeMesh(`rib_light_bulb_${i + 1}`, bulbGeo, matGlow, false);
        bulb.position.set(bx, by - 0.032 * S, bz);
        canopyTiltOff.add(sock, bulb);
    }
    goreGeo.dispose(); valanceGeo.dispose(); ribTipGeo.dispose(); bulbSocketGeo.dispose(); bulbGeo.dispose();

    // ---- 5. Upper Wind-Vent Tier & Turned Brass Finial ----
    const ventCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.ventLocalY - 0.065 * S],
        [L.rVent, L.ventLocalY - 0.065 * S],
        [L.rVent * 0.98, L.ventLocalY - 0.048 * S],
        [L.rVent * 0.45, L.ventLocalY + 0.012 * S],
        [0.055 * S, L.ventLocalY + 0.032 * S],
        [0, L.ventLocalY + 0.032 * S]
    ], L.ribCount));
    const ventCap = markNamedPart(makeMesh('canopy_wind_vent_cap', ventCapGeo, matCanopyA));
    const finialGeo = makeLatheProfile([
        [0, L.ventLocalY + 0.022 * S],
        [0.052 * S, L.ventLocalY + 0.022 * S],
        [0.052 * S, L.ventLocalY + 0.042 * S],
        [0.024 * S, L.ventLocalY + 0.058 * S],
        [0.042 * S, L.ventLocalY + 0.094 * S],
        [0.032 * S, L.ventLocalY + 0.128 * S],
        [0.010 * S, L.ventLocalY + 0.148 * S],
        [0, L.ventLocalY + 0.154 * S]
    ], 14);
    const finial = markNamedPart(makeMesh('canopy_brass_finial', finialGeo, matBrass));
    const solarRing = makeMesh('canopy_solar_accent_ring', new THREE.TorusGeometry(0.046 * S, 0.006 * S, 8, 16), matGlow, false);
    solarRing.rotation.x = Math.PI * 0.5;
    solarRing.position.set(0, L.ventLocalY + 0.038 * S, 0);
    canopyTiltOff.add(ventCap, finial, solarRing);

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.trayY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', runnerOff, [0, -0.05 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', canopyTiltOff, [0, L.ventLocalY + 0.154 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([baseGroup, lowerMast, crankHousing], { name: 'col_umbrella_base_mast', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(canopyTiltOff, { name: 'col_umbrella_canopy', type: 'box', parentNode: canopyTiltOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}