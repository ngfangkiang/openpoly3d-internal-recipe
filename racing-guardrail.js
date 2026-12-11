// Asset: racing_guardrail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m FIA-style motorsport Armco guardrail with optional catch-fence & tire bumper.
// Rig: static_diorama | Grid-Locked 2.0m X-tiling (snap_left / snap_right)

export const meta = {
    id: 'racing_guardrail',
    name: 'Racing Guardrail',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'trackside_barrier', 'tiling_fence'],
    sceneTags: ['racing', 'guardrail', 'barrier', 'motorsport', 'track', 'modular', 'fence'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_red_white', options: ['apex_red_white', 'gt_blue_yellow', 'night_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.1 },
        railTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCatchFence: { type: 'boolean', group: 'structure', default: true },
        hasTireBumper: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Apex Double Armco + Fence',
            values: { colorway: 'apex_red_white', accentColor: '', railHeight: 1.05, railTiers: 2, hasCatchFence: true, hasTireBumper: false, nightMode: false }
        },
        compact_min: {
            label: 'Low Single-Tier Rail',
            values: { colorway: 'apex_red_white', accentColor: '', railHeight: 0.85, railTiers: 1, hasCatchFence: false, hasTireBumper: false, nightMode: false }
        },
        grand_max: {
            label: 'GT Triple-Tier + Tire Wall',
            values: { colorway: 'gt_blue_yellow', accentColor: '', railHeight: 1.25, railTiers: 3, hasCatchFence: true, hasTireBumper: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Circuit Marshal Mode',
            values: { colorway: 'night_stealth', accentColor: '#00E5FF', railHeight: 1.05, railTiers: 2, hasCatchFence: true, hasTireBumper: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'GT Bumper Chicane Wall',
            values: { colorway: 'gt_blue_yellow', accentColor: '#FF9E2C', railHeight: 0.95, railTiers: 2, hasCatchFence: false, hasTireBumper: true, nightMode: false }
        }
    },
    relatedAssets: ['racing_tire_barrier', 'racing_pit_wall', 'racing_start_gantry', 'racing_apex_kerb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_red_white', 'gt_blue_yellow', 'night_stealth'], 'apex_red_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.85, 1.25, 1.05);
    const railTiers = clampInt(options.railTiers, 1, 3, 2);
    const hasCatchFence = options.hasCatchFence !== undefined ? Boolean(options.hasCatchFence) : true;
    const hasTireBumper = Boolean(options.hasTireBumper);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, railTiers, hasCatchFence, hasTireBumper, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_red_white: {
            concrete: '#7D848E', steel: '#B8C4D0', iron: '#3A414A',
            primary: '#C93B4B', trim: '#EEF5FB', rubber: '#262A30', led: '#FF9E2C'
        },
        gt_blue_yellow: {
            concrete: '#757E8A', steel: '#BCC8D4', iron: '#363D47',
            primary: '#2F6FD6', trim: '#F2C13A', rubber: '#252930', led: '#FF9E2C'
        },
        night_stealth: {
            concrete: '#5A616C', steel: '#95A2B0', iron: '#2B313A',
            primary: '#323A46', trim: '#D6DEE8', rubber: '#1F2329', led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_red_white;
    const ledHex = resolveHex(accentColor, pal.led);

    const fenceExtraH = hasCatchFence ? 0.92 : 0.0;
    const L = strictLayout({
        tileW: 2.0,
        curbH: 0.16,
        curbD: 0.44,
        railH: railHeight,
        totalH: railHeight + fenceExtraH + 0.18,
        postX: 0.66,
        postZ: -0.02,
        postW: 0.11,
        postD: 0.12,
        beamZ: 0.13,
        beamH: railTiers === 3 ? 0.24 : 0.28,
        fenceTopY: railHeight + 0.92,
        fenceOverhangZ: 0.24,
        rBolt: 0.014,
        rCable: 0.011,
        rTire: 0.22,
        rTireTube: 0.088
    });

    const matConcrete = makeMat('mat_curb_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.totalH]
    });
    const matSteel = makeMat('mat_armco_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_post_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82,
        aoYRange: [0, L.totalH]
    });
    const matPrimary = makeMat('mat_paint_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.08,
        aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_paint_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.06,
        aoYRange: [0, L.totalH]
    });
    const matRubber = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLed = makeMat('mat_beacon_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matChevronDecal = makeCanvasDecal('mat_chevron_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.trim;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.primary;
        const stripeW = 54;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + h * 0.65, 0);
            ctx.lineTo(sx + h * 0.65 + stripeW, 0);
            ctx.lineTo(sx + stripeW, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1D222A';
        ctx.fillRect(w * 0.30, h * 0.16, w * 0.40, h * 0.68);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.30 + 3, h * 0.16 + 3, w * 0.40 - 6, h * 0.68 - 6);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX // S-04', w * 0.5, h * 0.52, w * 0.36);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_red_white;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_curb_concrete) matByName.mat_curb_concrete.color.set(p.concrete);
        if (matByName.mat_armco_steel) matByName.mat_armco_steel.color.set(p.steel);
        if (matByName.mat_post_iron) matByName.mat_post_iron.color.set(p.iron);
        if (matByName.mat_paint_primary) matByName.mat_paint_primary.color.set(p.primary);
        if (matByName.mat_paint_trim) matByName.mat_paint_trim.color.set(p.trim);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
        if (matByName.mat_beacon_led) {
            matByName.mat_beacon_led.color.set(lHex);
            setDayEmissive(matByName.mat_beacon_led, lHex, 0.28);
            setNightEmissive(matByName.mat_beacon_led, lHex, 1.55);
        }
    });

    // 1. Concrete Trackside Curb Plinth (Exact 2.000m flat X mating)
    const curbBase = markNamedPart(makeMesh(
        'curb_base',
        makeRoundedBox(L.tileW, L.curbH, L.curbD, 0.014, { segments: 2, smoothness: 2.4, flatAxes: ['x'] }),
        matConcrete
    ));
    curbBase.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbBase);

    const curbToe = makeMesh(
        'curb_front_toe',
        makeRoundedBox(L.tileW, 0.065, 0.11, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matConcrete
    );
    curbToe.position.set(0, 0.0325, L.curbD * 0.5 + 0.045);
    animGroup.add(curbToe);

    const drainGeo = makeRecessedPanel(0.24, 0.072, 0.036, 0.022, 0.024, 0.005, { upAxis: '+z' });
    for (const [sgn, tag] of [[-1, 'l'], [1, 'r']]) {
        const drain = makeMesh(`curb_drain_${tag}`, drainGeo, matIron);
        drain.position.set(sgn * 0.36, 0.095, L.curbD * 0.5 + 0.012);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // 2. Heavy I-Beam Stanchions, Baseplates & Rear Structural Bracing
    const postH = L.railH - L.curbH + 0.04;
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.026, 0.24, 0.006, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024, 6);
    const webGeo = makeRoundedBox(0.026, postH, L.postD - 0.036, 0.004, 1, 2.5);
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, 0.022, 0.005, 1, 2.5));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, 0.026, L.postD + 0.018, 0.006, 1, 2.5));
    const blockoutGeo = makeRoundedBox(0.085, L.beamH * 0.78, 0.085, 0.008, 1, 2.5);
    const heelGeo = makeRoundedBox(0.15, 0.11, 0.16, 0.010, 1, 2.4);

    for (const [sgn, tag] of [[-1, 'l'], [1, 'r']]) {
        const px = sgn * L.postX;

        const basePlate = markNamedPart(makeMesh(`post_baseplate_${tag}`, basePlateGeo, matIron));
        basePlate.position.set(px, L.curbH + 0.008, L.postZ);
        animGroup.add(basePlate);

        for (const [bx, bz, bi] of [[-0.075, -0.08, 1], [0.075, -0.08, 2], [-0.075, 0.08, 3], [0.075, 0.08, 4]]) {
            const bolt = makeMesh(`base_bolt_${tag}_${bi}`, boltGeo, matSteel);
            bolt.position.set(px + bx, L.curbH + 0.026, L.postZ + bz);
            animGroup.add(bolt);
        }

        const postCenterY = L.curbH - 0.015 + postH * 0.5;
        const web = markNamedPart(makeMesh(`post_web_${tag}`, webGeo, matIron));
        web.position.set(px, postCenterY, L.postZ);
        const flangeF = makeMesh(`post_flange_f_${tag}`, flangeGeo, matIron);
        flangeF.position.set(px, postCenterY, L.postZ + (L.postD - 0.022) * 0.5);
        const flangeB = makeMesh(`post_flange_b_${tag}`, flangeGeo, matIron);
        flangeB.position.set(px, postCenterY, L.postZ - (L.postD - 0.022) * 0.5);
        const cap = makeMesh(`post_cap_${tag}`, capGeo, matPrimary);
        cap.position.set(px, L.railH + 0.028, L.postZ);
        animGroup.add(web, flangeF, flangeB, cap);

        // Rear infield diagonal support buttress (back-3/4 detail)
        const heel = makeMesh(`rear_anchor_heel_${tag}`, heelGeo, matConcrete);
        heel.position.set(px, 0.055, -L.curbD * 0.5 - 0.09);
        animGroup.add(heel);

        makeStrutBetween(
            `rear_brace_${tag}`,
            [px, L.railH * 0.78, L.postZ - L.postD * 0.42],
            [px, 0.085, -L.curbD * 0.5 - 0.11],
            0.024,
            matIron,
            { embed: 0.02, radialSeg: 8, parent: animGroup }
        );
    }

    // Rear horizontal structural tie-bar connecting both stanchions
    makeStrutBetween(
        'rear_tie_bar',
        [-L.postX, L.curbH + postH * 0.45, L.postZ - L.postD * 0.46],
        [L.postX, L.curbH + postH * 0.45, L.postZ - L.postD * 0.46],
        0.020,
        matIron,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
    );

    basePlateGeo.dispose();
    boltGeo.dispose();
    webGeo.dispose();
    flangeGeo.dispose();
    capGeo.dispose();
    heelGeo.dispose();

    // 3. Corrugated Armco W-Beam Guardrail Tiers (Exact 2.000m flat X mating)
    const halfBH = L.beamH * 0.5;
    const wBeamPts = [
        [0.012, -halfBH],
        [0.046, -halfBH * 0.62],
        [0.046, -halfBH * 0.24],
        [-0.008, -halfBH * 0.08],
        [-0.008, halfBH * 0.08],
        [0.046, halfBH * 0.24],
        [0.046, halfBH * 0.62],
        [0.012, halfBH],
        [-0.014, halfBH],
        [0.020, halfBH * 0.58],
        [0.020, halfBH * 0.28],
        [-0.032, halfBH * 0.10],
        [-0.032, -halfBH * 0.10],
        [0.020, -halfBH * 0.28],
        [0.020, -halfBH * 0.58],
        [-0.014, -halfBH]
    ];
    const wBeamGeo = makeBeveledExtrude(wBeamPts, L.tileW, 0, { axis: 'x', cornerRadius: 0.005, creaseDeg: 45 });
    const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.beamH * 0.88, 0.024, 0.005, 1, 2.5));
    const carriageBoltGeo = new THREE.CylinderGeometry(L.rBolt * 1.05, L.rBolt * 1.05, 0.028, 8);
    carriageBoltGeo.rotateX(Math.PI * 0.5);

    const beamUsableTop = L.railH - halfBH - 0.02;
    const beamUsableBot = L.curbH + halfBH + 0.08;
    const tierYs = [];
    if (railTiers === 1) {
        tierYs.push(beamUsableTop - 0.06);
    } else {
        for (let ti = 0; ti < railTiers; ti++) {
            const frac = ti / (railTiers - 1);
            tierYs.push(beamUsableBot + frac * (beamUsableTop - beamUsableBot));
        }
    }

    for (let ti = 0; ti < tierYs.length; ti++) {
        const ty = tierYs[ti];
        const beamMat = ti === tierYs.length - 1 ? matSteel : (ti % 2 === 0 ? matPrimary : matTrim);
        const beam = markNamedPart(makeMesh(`armco_beam_${ti + 1}`, wBeamGeo, beamMat));
        beam.position.set(0, ty, L.beamZ);
        animGroup.add(beam);

        for (const [sgn, tag] of [[-1, 'l'], [1, 'r']]) {
            const blockout = makeMesh(`beam_blockout_${ti + 1}_${tag}`, blockoutGeo, matIron);
            blockout.position.set(sgn * L.postX, ty, (L.postZ + L.beamZ) * 0.5 + 0.01);
            const splice = makeMesh(`beam_splice_${ti + 1}_${tag}`, spliceGeo, matIron);
            splice.position.set(sgn * L.postX, ty, L.beamZ + 0.004);
            const cBolt = makeMesh(`beam_bolt_${ti + 1}_${tag}`, carriageBoltGeo, matSteel);
            cBolt.position.set(sgn * L.postX, ty, L.beamZ + 0.018);
            animGroup.add(blockout, splice, cBolt);
        }
    }

    // Trackside Reflective Delineators tucked into top W-beam trough
    const topTierY = tierYs[tierYs.length - 1];
    const delinGeo = makeRoundedBox(0.095, 0.044, 0.026, 0.006, 1, 2.5);
    for (const [sgn, tag] of [[-1, 'l'], [1, 'r']]) {
        const delin = makeMesh(`delineator_${tag}`, delinGeo, matLed, false);
        delin.position.set(sgn * 0.34, topTierY, L.beamZ + 0.010);
        animGroup.add(delin);
    }

    wBeamGeo.dispose();
    blockoutGeo.dispose();
    spliceGeo.dispose();
    carriageBoltGeo.dispose();
    delinGeo.dispose();

    // 4. Trackside Chevron / Sector Fascia Plaque + Crisp 512px Canvas Decal
    const fasciaY = L.railH + 0.085;
    const signFascia = markNamedPart(makeMesh(
        'sign_fascia_board',
        bakeConvexEdgeHighlight(makeRoundedBox(1.52, 0.22, 0.036, 0.008, 1, 2.5)),
        matIron
    ));
    signFascia.position.set(0, fasciaY, L.postZ + L.postD * 0.5 + 0.032);
    animGroup.add(signFascia);

    for (const [sgn, tag] of [[-1, 'l'], [1, 'r']]) {
        makeStrutBetween(
            `fascia_mount_${tag}`,
            [sgn * L.postX, L.railH - 0.02, L.postZ + L.postD * 0.35],
            [sgn * L.postX, fasciaY, L.postZ + L.postD * 0.5 + 0.025],
            0.018,
            matIron,
            { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
    }

    mountSurfaceDecal('chevron_sector_decal', signFascia, matChevronDecal, [1.44, 0.18], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 5. Asymmetric Trackside Marshal LED Beacon + Rear Electrical Junction Box
    const jBox = markNamedPart(makeMesh(
        'marshal_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.20, 0.11, 0.010, 1, 2.5)),
        matIron
    ));
    jBox.position.set(L.postX, L.curbH + postH * 0.52, L.postZ - L.postD * 0.5 - 0.055);
    animGroup.add(jBox);

    makeStrutBetween(
        'marshal_conduit',
        [L.postX, L.curbH + postH * 0.62, L.postZ - L.postD * 0.5 - 0.035],
        [L.postX, L.railH + 0.18, L.postZ - 0.01],
        0.012,
        matSteel,
        { embed: 0.015, radialSeg: 6, parent: animGroup }
    );

    const beaconY = L.railH + 0.23;
    const beaconPedestal = makeMesh('beacon_pedestal', new THREE.CylinderGeometry(0.024, 0.030, 0.17, 8), matIron);
    beaconPedestal.position.set(L.postX, L.railH + 0.105, L.postZ);
    const beaconHousing = markNamedPart(makeMesh(
        'beacon_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.14, 0.12, 0.014, 2, 2.4)),
        matIron
    ));
    beaconHousing.position.set(L.postX, beaconY, L.postZ + 0.01);
    const beaconHood = makeMesh(
        'beacon_visor_hood',
        makeRoundedBox(0.16, 0.024, 0.095, 0.006, 1, 2.5),
        matPrimary
    );
    beaconHood.position.set(L.postX, beaconY + 0.068, L.postZ + 0.055);
    const beaconLed = markNamedPart(makeMesh(
        'beacon_led_core',
        makeRoundedBox(0.105, 0.090, 0.026, 0.008, 1, 2.5),
        matLed,
        false
    ));
    beaconLed.position.set(L.postX, beaconY, L.postZ + 0.064);
    const beaconLens = makeMesh(
        'beacon_lens_glass',
        makeRoundedBox(0.118, 0.102, 0.018, 0.008, 1, 2.4),
        matGlass,
        false
    );
    beaconLens.position.set(L.postX, beaconY, L.postZ + 0.078);
    animGroup.add(beaconPedestal, beaconHousing, beaconHood, beaconLed, beaconLens);

    // 6. Optional FIA Upper Debris Catch-Fence (Exact 2.000m flat X cable/rail mating)
    if (hasCatchFence) {
        const fenceBaseY = L.railH + 0.01;
        const bendY = L.railH + 0.64;
        const fenceZ = L.postZ - 0.045;

        for (const [sgn, tag] of [[-1, 'l'], [1, 'r']]) {
            const fx = sgn * L.postX;
            makeStrutBetween(
                `fence_post_lower_${tag}`,
                [fx, fenceBaseY - 0.04, fenceZ],
                [fx, bendY, fenceZ],
                0.024,
                matSteel,
                { embed: 0.02, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `fence_post_cant_${tag}`,
                [fx, bendY, fenceZ],
                [fx, L.fenceTopY, fenceZ + L.fenceOverhangZ],
                0.022,
                matSteel,
                { embed: 0.02, radialSeg: 8, parent: animGroup }
            );
        }

        const cableGeo = new THREE.CylinderGeometry(L.rCable, L.rCable, L.tileW, 6);
        cableGeo.rotateZ(Math.PI * 0.5);
        const cableRows = [
            [L.railH + 0.24, fenceZ + 0.016],
            [L.railH + 0.44, fenceZ + 0.016],
            [bendY, fenceZ + 0.016],
            [L.railH + 0.78, fenceZ + L.fenceOverhangZ * 0.5 + 0.016]
        ];
        for (let ci = 0; ci < cableRows.length; ci++) {
            const cable = makeMesh(`fence_cable_${ci + 1}`, cableGeo, matSteel);
            cable.position.set(0, cableRows[ci][0], cableRows[ci][1]);
            animGroup.add(cable);
        }
        cableGeo.dispose();

        const topOverhangBar = markNamedPart(makeMesh(
            'fence_top_bar',
            makeRoundedBox(L.tileW, 0.042, 0.046, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matPrimary
        ));
        topOverhangBar.position.set(0, L.fenceTopY, fenceZ + L.fenceOverhangZ);
        animGroup.add(topOverhangBar);

        const meshRibXs = [-0.33, 0.0, 0.33];
        for (let ri = 0; ri < meshRibXs.length; ri++) {
            const rx = meshRibXs[ri];
            makeStrutBetween(
                `fence_rib_low_${ri + 1}`,
                [rx, L.railH + 0.20, fenceZ + 0.028],
                [rx, bendY, fenceZ + 0.028],
                0.008,
                matIron,
                { embed: 0.01, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `fence_rib_top_${ri + 1}`,
                [rx, bendY, fenceZ + 0.028],
                [rx, L.fenceTopY, fenceZ + L.fenceOverhangZ + 0.012],
                0.008,
                matIron,
                { embed: 0.01, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 7. Optional Trackside Belted Racing Tire Bumper (+Z Front Impact Cushion)
    if (hasTireBumper) {
        const tireGeo = new THREE.TorusGeometry(L.rTire, L.rTireTube, 7, 12);
        tireGeo.rotateX(Math.PI * 0.5);
        const tireZ = L.curbD * 0.5 + L.rTire * 0.62;
        const tireXs = [-0.64, 0.0, 0.64];
        const stackRows = [0.06 + L.rTireTube, 0.06 + L.rTireTube * 3.0];

        for (let xi = 0; xi < tireXs.length; xi++) {
            for (let si = 0; si < stackRows.length; si++) {
                const tire = makeMesh(`bumper_tire_${xi + 1}_${si + 1}`, tireGeo, matRubber);
                tire.position.set(tireXs[xi], stackRows[si], tireZ);
                animGroup.add(tire);
            }
            makeStrutBetween(
                `tire_tie_rod_${xi + 1}`,
                [tireXs[xi], 0.06, tireZ - L.rTire * 0.45],
                [tireXs[xi], stackRows[1] + L.rTireTube, tireZ - L.rTire * 0.45],
                0.014,
                matIron,
                { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
        }
        tireGeo.dispose();

        const beltFascia = markNamedPart(makeMesh(
            'bumper_belt_fascia',
            makeRoundedBox(1.92, L.rTireTube * 3.6, 0.034, 0.008, 1, 2.5),
            matTrim
        ));
        beltFascia.position.set(0, 0.06 + L.rTireTube * 2.0, tireZ + L.rTire + L.rTireTube * 0.72);
        animGroup.add(beltFascia);

        const beltStripe = makeMesh(
            'bumper_belt_stripe',
            makeRoundedBox(1.90, 0.052, 0.042, 0.006, 1, 2.5),
            matPrimary
        );
        beltStripe.position.set(0, 0.06 + L.rTireTube * 2.0, tireZ + L.rTire + L.rTireTube * 0.75);
        animGroup.add(beltStripe);
    }

    // 8. Standard 2m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_guardrail_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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