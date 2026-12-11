// Asset: moving_minecart_track | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6m mining railway track with powered haulage channel, articulated sliding minecart, and optional timber shaft arch.
export const meta = {
    id: 'moving_minecart_track',
    name: 'Moving Minecart Track',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_6m', 'sliding_minecart', 'powered_haulage', 'tiling_surface'],
    sceneTags: ['minecart', 'track', 'railway', 'mining', 'cave', 'modular', 'moving', 'cart'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_mine', options: ['iron_mine', 'gold_rush', 'crystal_cavern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballastHeight: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        cartPosition: { type: 'number', group: 'proportion', default: 0.0, min: -1.4, max: 1.4, step: 0.2 },
        sleeperCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasSupportArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Iron Mine Haulage',
            values: { colorway: 'iron_mine', accentColor: '', ballastHeight: 0.22, cartPosition: 0.0, sleeperCount: 8, hasSupportArch: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Low-Bed Track',
            values: { colorway: 'iron_mine', accentColor: '', ballastHeight: 0.16, cartPosition: -1.0, sleeperCount: 6, hasSupportArch: false, nightMode: false }
        },
        grand_max: {
            label: 'Gold Rush Heavy Line',
            values: { colorway: 'gold_rush', accentColor: '', ballastHeight: 0.30, cartPosition: 0.6, sleeperCount: 10, hasSupportArch: true, nightMode: false }
        },
        night_or_state: {
            label: 'Crystal Cavern Night',
            values: { colorway: 'crystal_cavern', accentColor: '#00E5FF', ballastHeight: 0.24, cartPosition: 1.2, sleeperCount: 8, hasSupportArch: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Unarched Timber Spur',
            values: { colorway: 'gold_rush', accentColor: '#FF9E2C', ballastHeight: 0.20, cartPosition: -0.4, sleeperCount: 8, hasSupportArch: false, nightMode: false }
        }
    },
    relatedAssets: ['minecart_ore_hopper', 'mine_tunnel_portal_track', 'railway_turntable_switch', 'mine_ore_crusher_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_mine', 'gold_rush', 'crystal_cavern'], 'iron_mine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballastHeight = clamp(options.ballastHeight, 0.16, 0.30, 0.22);
    const cartPosition = clamp(options.cartPosition, -1.4, 1.4, 0.0);
    const sleeperCount = clampInt(options.sleeperCount, 6, 10, 8);
    const hasSupportArch = options.hasSupportArch !== undefined ? Boolean(options.hasSupportArch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ballastHeight, cartPosition, sleeperCount, hasSupportArch, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_mine: {
            ballast: '#5C616B', shoulder: '#474C54', wood: '#7D5432', woodDark: '#5A3A20',
            steel: '#B4C0CC', iron: '#3A414A', brass: '#D4A24C', ore: '#4E5866', glow: '#FF9E2C'
        },
        gold_rush: {
            ballast: '#7A6B56', shoulder: '#5E503F', wood: '#9C6B3F', woodDark: '#6E4726',
            steel: '#C0C8D0', iron: '#443E39', brass: '#E2B44F', ore: '#C9962E', glow: '#FFB833'
        },
        crystal_cavern: {
            ballast: '#3F4656', shoulder: '#2E3442', wood: '#664E46', woodDark: '#473530',
            steel: '#A9B9CC', iron: '#313946', brass: '#8FA8C4', ore: '#266B8A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_mine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        ballastW: 3.10,
        ballastTopW: 2.52,
        ballastH: ballastHeight,
        sleeperW: 2.18,
        sleeperH: 0.11,
        sleeperD: 0.22,
        railHalfGauge: 0.62,
        railFootW: 0.13,
        railFootH: 0.028,
        railWebW: 0.048,
        railWebH: 0.072,
        railHeadW: 0.088,
        railHeadH: 0.044,
        sleeperTopY: ballastHeight + 0.09,
        railTopY: ballastHeight + 0.09 + 0.018 + 0.028 + 0.072 + 0.044 - 0.012,
        rWheel: 0.21,
        wheelW: 0.09,
        axleHalfSpan: 0.56,
        cartLen: 1.84,
        cartW: 1.38,
        cartBodyH: 0.78,
        cartFloorY: 0.34,
        archZ: -1.65,
        archSpanHalf: 1.48,
        archH: 2.65,
        switchX: 1.34,
        switchZ: 1.35,
        switchBaseH: 0.20,
        rRoller: 0.062
    });

    const sm = roleProfile.smoothness || 2.35;
    const matBallast = makeMat('mat_ballast_gravel', 'stone_mineral', {
        color: pal.ballast, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matShoulder = makeMat('mat_ballast_shoulder', 'stone_mineral', {
        color: pal.shoulder, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matWood = makeMat('mat_sleeper_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_timber_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matWheelSteel = makeMat('mat_wheel_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matCartIron = makeMat('mat_cart_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_trim', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChain = makeMat('mat_haulage_chain', 'metal_hardware', {
        color: '#2F353D', roughness: 0.44, metalness: 0.52, hdrMetalness: 0.80, microTexture: true, microKind: 'panel_lines'
    });
    registerMaterialEffect(matChain, { scrollUV: [0, 0.45] });

    const matOre = makeMat('mat_ore_load', 'stone_mineral', {
        color: pal.ore, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.48
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_mine_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E8B838';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B2622';
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.strokeRect(w * 0.05, h * 0.07, w * 0.90, h * 0.86);
        ctx.fillStyle = '#2B2622';
        ctx.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.22);
        ctx.fillStyle = '#FFF4D2';
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION', w * 0.5, h * 0.23, w * 0.78);
        ctx.fillStyle = '#2B2622';
        ctx.font = `bold ${Math.round(h * 0.17)}px sans-serif`;
        ctx.fillText('MOVING CART', w * 0.5, h * 0.54, w * 0.80);
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.fillText('LINE 04 - CLEAR TRACK', w * 0.5, h * 0.78, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.54, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_mine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ballast_gravel) matByName.mat_ballast_gravel.color.set(p.ballast);
        if (matByName.mat_ballast_shoulder) matByName.mat_ballast_shoulder.color.set(p.shoulder);
        if (matByName.mat_sleeper_wood) matByName.mat_sleeper_wood.color.set(p.wood);
        if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.woodDark);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
        if (matByName.mat_wheel_steel) matByName.mat_wheel_steel.color.set(p.steel);
        if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_ore_load) matByName.mat_ore_load.color.set(p.ore);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.30);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Track Bed: 2-tier trapezoidal ballast (flatAxes: ['z'] for seamless 6.0m mating)
    const ballastBaseH = L.ballastH * 0.54;
    const ballastCrownH = L.ballastH - ballastBaseH + 0.015;
    const ballastBase = markNamedPart(makeMesh(
        'track_ballast_base',
        makeRoundedBox(L.ballastW, ballastBaseH, L.snap, 0.025, { segments: 1, smoothness: sm, flatAxes: ['z'] }),
        matShoulder
    ));
    ballastBase.position.set(0, ballastBaseH * 0.5, 0);
    animGroup.add(ballastBase);

    const ballastCrown = markNamedPart(makeMesh(
        'track_ballast_crown',
        makeRoundedBox(L.ballastTopW, ballastCrownH, L.snap, 0.022, { segments: 1, smoothness: sm, taper: 0.90, flatAxes: ['z'] }),
        matBallast
    ));
    ballastCrown.position.set(0, ballastBaseH - 0.015 + ballastCrownH * 0.5, 0);
    animGroup.add(ballastCrown);

    // Recessed center drive-chain trench + scrolling haulage chain + rollers
    const troughBed = markNamedPart(makeMesh(
        'haulage_trough_bed',
        makeRoundedBox(0.42, 0.055, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matCartIron
    ));
    troughBed.position.set(0, L.ballastH + 0.012, 0);
    animGroup.add(troughBed);

    const chainStrip = markNamedPart(makeMesh(
        'haulage_drive_chain',
        makeRoundedBox(0.18, 0.026, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matChain
    ));
    chainStrip.position.set(0, L.ballastH + 0.044, 0);
    animGroup.add(chainStrip);

    const pitGrate = markNamedPart(makeMesh(
        'haulage_inspection_pit',
        makeRecessedPanel(0.46, 0.05, 0.64, 0.045, 0.036, 0.006, { upAxis: '+y' }),
        matCartIron
    ));
    pitGrate.position.set(0, L.ballastH + 0.028, 2.25);
    animGroup.add(pitGrate);

    const rollerGeo = new THREE.CylinderGeometry(L.rRoller, L.rRoller, 0.34, 8);
    rollerGeo.rotateZ(Math.PI * 0.5);
    for (let i = 0; i < 5; i++) {
        const rz = -2.2 + i * 1.1;
        const roller = makeMesh(`haulage_roller_${i + 1}`, rollerGeo, matSteel);
        roller.position.set(0, L.ballastH + 0.052, rz);
        animGroup.add(roller);
    }
    rollerGeo.dispose();

    // 2. Timber Sleepers + Bolted Steel Tie Plates
    const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.014, 1, sm));
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.024, 0.25, 0.005, 1, 2.5));
    const spikeGeo = new THREE.CylinderGeometry(0.014, 0.012, 0.036, 6);

    for (let i = 0; i < sleeperCount; i++) {
        const sz = -L.snap * 0.5 + (i + 0.5) * (L.snap / sleeperCount);
        const tiltY = (rand() - 0.5) * 0.032;
        const sleeper = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, i % 3 === 0 ? matWoodDark : matWood);
        sleeper.position.set(0, L.ballastH + L.sleeperH * 0.5 - 0.02, sz);
        sleeper.rotation.y = tiltY;
        animGroup.add(sleeper);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.railHalfGauge;
            const plate = makeMesh(`rail_tieplate_${tag}_${i + 1}`, tiePlateGeo, matCartIron);
            plate.position.set(px, L.sleeperTopY + 0.008, sz);
            animGroup.add(plate);

            for (const sx of [-0.088, 0.088]) {
                const spike = makeMesh(`rail_spike_${tag}_${i + 1}_${sx > 0 ? 'a' : 'b'}`, spikeGeo, matBrass, false);
                spike.position.set(px + sx, L.sleeperTopY + 0.024, sz);
                animGroup.add(spike);
            }
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();
    spikeGeo.dispose();

    // 3. Twin Steel I-Beam Rails (flush 6.0m seams via flatAxes: ['z'])
    const footGeo = makeRoundedBox(L.railFootW, L.railFootH, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const webGeo = makeRoundedBox(L.railWebW, L.railWebH, L.snap, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railHeadW, L.railHeadH, L.snap, 0.009, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));

    const footY = L.sleeperTopY + 0.018 + L.railFootH * 0.5 - 0.004;
    const webY = footY + L.railFootH * 0.5 + L.railWebH * 0.5 - 0.004;
    const headY = webY + L.railWebH * 0.5 + L.railHeadH * 0.5 - 0.004;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railHalfGauge;
        const foot = makeMesh(`rail_foot_${tag}`, footGeo, matCartIron);
        foot.position.set(rx, footY, 0);
        animGroup.add(foot);

        const web = makeMesh(`rail_web_${tag}`, webGeo, matCartIron);
        web.position.set(rx, webY, 0);
        animGroup.add(web);

        const head = markNamedPart(makeMesh(`rail_head_${tag}`, headGeo, matSteel));
        head.position.set(rx, headY, 0);
        animGroup.add(head);
    }
    footGeo.dispose();
    webGeo.dispose();
    headGeo.dispose();

    // 4. Trackside Switch Box & Articulated Signal Lever (Asymmetric Hero Detail)
    const switchBase = markNamedPart(makeMesh(
        'track_switch_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38, L.switchBaseH, 0.44, 0.018, 1, sm)),
        matCartIron
    ));
    switchBase.position.set(L.switchX, L.ballastH * 0.55 + L.switchBaseH * 0.5, L.switchZ);
    animGroup.add(switchBase);

    const switchBaseTopY = L.ballastH * 0.55 + L.switchBaseH;
    const leverPivot = markNamedPart(mountPivotAtLocal('signal_lever_pivot', animGroup, [L.switchX, switchBaseTopY, L.switchZ], {
        role: 'switch_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-38, 38] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'signal_lever_offset', { rot: [0.26, 0, 0] });

    const leverRod = makeStrutBetween('signal_lever_rod', [0, -0.02, 0], [0, 0.72, 0], [0.026, 0.020], matSteel, { parent: leverOffset, radialSeg: 8 });
    const leverWeight = makeMesh('signal_lever_weight', makeSmoothBlob(0.082, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    leverWeight.position.set(0, 0.28, 0);
    leverOffset.add(leverWeight);
    const leverGrip = makeMesh('signal_lever_grip', makeRoundedBox(0.055, 0.14, 0.055, 0.016, 1, 2.5), matWood);
    leverGrip.position.set(0, 0.74, 0);
    leverOffset.add(leverGrip);
    const beaconLens = makeMesh('signal_beacon_lens', makeRoundedBox(0.11, 0.11, 0.11, 0.022, 1, 2.5), matGlow, false);
    beaconLens.position.set(0, 0.54, 0);
    leverOffset.add(beaconLens);

    // Ballast Accent Rocks along shoulders
    const rockPositions = [
        [-1.38, -2.35, 0.13], [-1.42, 0.85, 0.11], [-1.35, 2.20, 0.14],
        [1.40, -0.95, 0.12], [1.36, 2.38, 0.13]
    ];
    for (let i = 0; i < rockPositions.length; i++) {
        const [rx, rz, rRad] = rockPositions[i];
        const rockGeo = makeFaceted(makeSmoothBlob(rRad, { wSeg: 6, hSeg: 5, amp: 0.24, scaleY: 0.65, seed: 31 + i * 7 }));
        const rock = makeMesh(`ballast_rock_${i + 1}`, rockGeo, i % 2 === 0 ? matShoulder : matBallast);
        rock.position.set(rx, rRad * 0.42, rz);
        rock.rotation.y = rand() * Math.PI * 2;
        animGroup.add(rock);
    }

    // 5. Articulated Moving Minecart (Prismatic Slide along Z + 4 Rolling Wheels)
    const minecartPivot = markNamedPart(mountPivotAtLocal('minecart_pivot', animGroup, [0, L.railTopY, 0], {
        role: 'cart_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-1.5, 1.5] }, slideAxis: [0, 0, 1], defaultOpenRatio: 0
    }));
    const cartOffset = makeOffsetGroup(minecartPivot, 'minecart_offset', { rot: [0, 0, 0], pos: [0, 0, cartPosition] });

    // Undercarriage chassis + axle bearings + bumpers
    const chassisBeam = markNamedPart(makeMesh(
        'minecart_chassis_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(1.06, 0.12, L.cartLen - 0.14, 0.016, 1, sm)),
        matWoodDark
    ));
    chassisBeam.position.set(0, L.cartFloorY - 0.04, 0);
    cartOffset.add(chassisBeam);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.14, 0.11, 0.018, 1, sm));
    for (const sgnZ of [-1, 1]) {
        const tagZ = sgnZ > 0 ? 'front' : 'rear';
        const bumper = makeMesh(`minecart_bumper_${tagZ}`, bumperGeo, matCartIron);
        bumper.position.set(0, L.cartFloorY - 0.03, sgnZ * (L.cartLen * 0.5 - 0.02));
        cartOffset.add(bumper);

        const hook = makeMesh(`minecart_coupler_${tagZ}`, makeRoundedBox(0.14, 0.08, 0.12, 0.015, 1, 2.4), matBrass);
        hook.position.set(0, L.cartFloorY - 0.04, sgnZ * (L.cartLen * 0.5 + 0.06));
        cartOffset.add(hook);
    }
    bumperGeo.dispose();

    // 4 Flanged Steel Wheels + Solid Axles
    const wheelProfile = [
        [0, -L.wheelW * 0.5],
        [L.rWheel * 0.88, -L.wheelW * 0.5],
        [L.rWheel * 1.12, -L.wheelW * 0.42],
        [L.rWheel * 1.12, -L.wheelW * 0.24],
        [L.rWheel, -L.wheelW * 0.20],
        [L.rWheel, L.wheelW * 0.45],
        [L.rWheel * 0.72, L.wheelW * 0.5],
        [L.rWheel * 0.34, L.wheelW * 0.5],
        [L.rWheel * 0.34, L.wheelW * 0.62],
        [0, L.wheelW * 0.62]
    ];
    const wheelGeoL = makeLatheProfile(wheelProfile, 12);
    wheelGeoL.rotateZ(-Math.PI * 0.5);
    const wheelGeoR = makeLatheProfile(wheelProfile, 12);
    wheelGeoR.rotateZ(Math.PI * 0.5);

    const axleGeo = new THREE.CylinderGeometry(0.038, 0.038, L.railHalfGauge * 2 + 0.04, 8);
    axleGeo.rotateZ(Math.PI * 0.5);
    const bearingGeo = makeRoundedBox(0.12, 0.16, 0.16, 0.014, 1, 2.5);

    for (const [zTag, zAxle] of [['f', L.axleHalfSpan], ['r', -L.axleHalfSpan]]) {
        const axle = makeMesh(`minecart_axle_${zTag}`, axleGeo, matCartIron);
        axle.position.set(0, L.rWheel, zAxle);
        cartOffset.add(axle);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const bearing = makeMesh(`minecart_bearing_${zTag}${sideTag}`, bearingGeo, matBrass);
            bearing.position.set(sgn * (L.railHalfGauge - 0.11), L.rWheel + 0.06, zAxle);
            cartOffset.add(bearing);

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${zTag}${sideTag}_pivot`, cartOffset, [sgn * L.railHalfGauge, L.rWheel, zAxle], {
                role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            const wMesh = makeMesh(`minecart_wheel_${zTag}${sideTag}`, sgn > 0 ? wheelGeoL : wheelGeoR, matWheelSteel);
            wPivot.add(wMesh);
        }
    }
    wheelGeoL.dispose();
    wheelGeoR.dispose();
    axleGeo.dispose();
    bearingGeo.dispose();

    // Sculpted Flared Riveted Iron Hopper Tub
    const hopperBody = markNamedPart(makeMesh(
        'minecart_hopper_tub',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cartW * 0.86, L.cartBodyH, L.cartLen * 0.88, 0.045, { segments: 2, smoothness: sm, taper: 1.18 })),
        matCartIron
    ));
    hopperBody.position.set(0, L.cartFloorY + L.cartBodyH * 0.5, 0);
    cartOffset.add(hopperBody);

    const rimTopY = L.cartFloorY + L.cartBodyH;
    const hopperRim = markNamedPart(makeMesh(
        'minecart_hopper_rim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cartW * 1.04, 0.075, L.cartLen * 1.06, 0.022, 1, sm)),
        matSteel
    ));
    hopperRim.position.set(0, rimTopY + 0.015, 0);
    cartOffset.add(hopperRim);

    const ribGeo = makeRoundedBox(0.055, L.cartBodyH * 0.92, 0.095, 0.012, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const rz of [-0.46, 0, 0.46]) {
            const rib = makeMesh(`minecart_rib_${tag}_${rz}`, ribGeo, matBrass);
            rib.position.set(sgn * (L.cartW * 0.46), L.cartFloorY + L.cartBodyH * 0.48, rz);
            rib.rotation.z = -sgn * 0.14;
            cartOffset.add(rib);
        }
    }
    ribGeo.dispose();

    // Ore Mound + Faceted Glowing Crystal/Gold Nuggets inside Hopper
    const oreMoundGeo = makeFaceted(makeSmoothBlob(0.56, { wSeg: 9, hSeg: 6, amp: 0.16, scaleX: 1.02, scaleY: 0.56, scaleZ: 1.32, seed: 19 }));
    const oreMound = markNamedPart(makeMesh('minecart_ore_mound', oreMoundGeo, matOre));
    oreMound.position.set(0, rimTopY + 0.05, -0.02);
    cartOffset.add(oreMound);

    const gemCoords = [
        [-0.24, 0.22, 0.28, 0.12],
        [0.22, 0.25, -0.18, 0.14],
        [0.02, 0.30, 0.06, 0.13],
        [-0.18, 0.19, -0.34, 0.11]
    ];
    for (let i = 0; i < gemCoords.length; i++) {
        const [gx, gy, gz, gRad] = gemCoords[i];
        const crystalGeo = makeFaceted(makeSmoothBlob(gRad, { wSeg: 6, hSeg: 5, amp: 0.26, scaleY: 1.35, seed: 77 + i * 11 }));
        const crystal = makeMesh(`minecart_ore_crystal_${i + 1}`, crystalGeo, i < 2 ? matGlow : matBrass, false);
        crystal.position.set(gx, rimTopY + gy, gz);
        crystal.rotation.set(0.2 * (i - 1.5), i * 1.1, 0.18 * (i % 2 === 0 ? 1 : -1));
        cartOffset.add(crystal);
    }

    // Front Minecart Headlamp Lantern
    const lampHousing = markNamedPart(makeMesh(
        'minecart_headlamp_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.22, 0.18, 0.032, 1, sm)),
        matBrass
    ));
    lampHousing.position.set(0, rimTopY - 0.16, L.cartLen * 0.50);
    cartOffset.add(lampHousing);

    const lampLens = makeMesh('minecart_headlamp_lens', makeRoundedBox(0.14, 0.14, 0.05, 0.018, 1, 2.5), matGlow, false);
    lampLens.position.set(0, rimTopY - 0.16, L.cartLen * 0.50 + 0.085);
    cartOffset.add(lampLens);

    // 6. Optional Timber Mine-Shaft Support Arch + Hanging Lantern + Caution Sign
    let archGroup = null;
    if (hasSupportArch) {
        archGroup = K.makeGroup('mine_support_arch_group');
        animGroup.add(archGroup);

        const postW = 0.24;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW, L.archH, postW, 0.024, 1, sm));
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.24, 0.38, 0.022, 1, sm));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.archSpanHalf;
            const plinth = makeMesh(`arch_plinth_${tag}`, plinthGeo, matShoulder);
            plinth.position.set(px, 0.12, L.archZ);
            archGroup.add(plinth);

            const post = markNamedPart(makeMesh(`arch_timber_post_${tag}`, postGeo, matWood));
            post.position.set(px, 0.18 + L.archH * 0.5, L.archZ);
            archGroup.add(post);

            makeStrutBetween(
                `arch_knee_brace_${tag}`,
                [px - sgn * 0.06, L.archH - 0.54, L.archZ],
                [px - sgn * 0.68, L.archH + 0.06, L.archZ],
                0.085, matWoodDark, { parent: archGroup, radialSeg: 8 }
            );
        }
        postGeo.dispose();
        plinthGeo.dispose();

        const lintel = markNamedPart(makeMesh(
            'arch_timber_lintel',
            bakeConvexEdgeHighlight(makeRoundedBox(L.archSpanHalf * 2 + 0.54, 0.26, 0.28, 0.026, 1, sm)),
            matWoodDark
        ));
        lintel.position.set(0, 0.18 + L.archH + 0.08, L.archZ);
        archGroup.add(lintel);

        // Hanging Brass Lantern on Left Side of Arch
        const lanternX = L.archSpanHalf - 0.54;
        const lanternTopY = 0.18 + L.archH - 0.02;
        makeStrutBetween('arch_lantern_chain', [lanternX, lanternTopY + 0.04, L.archZ], [lanternX, lanternTopY - 0.28, L.archZ], 0.018, matCartIron, { parent: archGroup, radialSeg: 6 });

        const lanternCap = makeMesh('arch_lantern_cap', makeRoundedBox(0.20, 0.06, 0.20, 0.014, 1, 2.5), matBrass);
        lanternCap.position.set(lanternX, lanternTopY - 0.28, L.archZ);
        archGroup.add(lanternCap);

        const lanternCore = makeMesh('arch_lantern_core', makeRoundedBox(0.09, 0.15, 0.09, 0.018, 1, 2.4), matGlow, false);
        lanternCore.position.set(lanternX, lanternTopY - 0.39, L.archZ);
        archGroup.add(lanternCore);

        const lanternGlass = makeMesh('arch_lantern_glass', makeRoundedBox(0.15, 0.18, 0.15, 0.016, 1, 2.4), matGlass, false);
        lanternGlass.position.set(lanternX, lanternTopY - 0.39, L.archZ);
        archGroup.add(lanternGlass);

        const lanternBase = makeMesh('arch_lantern_base', makeRoundedBox(0.19, 0.05, 0.19, 0.012, 1, 2.5), matBrass);
        lanternBase.position.set(lanternX, lanternTopY - 0.50, L.archZ);
        archGroup.add(lanternBase);

        // Caution Sign Board mounted on Arch Lintel (+Z face)
        const signBoard = markNamedPart(makeMesh(
            'arch_caution_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.86, 0.42, 0.06, 0.012, 1, 2.5)),
            matCartIron
        ));
        signBoard.position.set(0, 0.18 + L.archH + 0.10, L.archZ + 0.16);
        archGroup.add(signBoard);

        mountSurfaceDecal('arch_caution_sign_decal', signBoard, matSignDecal, [0.78, 0.36], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: archGroup
        });
    }

    // 7. Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('cargo_slot', cartOffset, [0, rimTopY + 0.18, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([ballastBase, ballastCrown], { name: 'col_track_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(cartOffset, { name: 'col_minecart_body', type: 'box', parentNode: cartOffset, layer: 'mechanism' });
    if (archGroup) {
        addAutoCollider(archGroup, { name: 'col_support_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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