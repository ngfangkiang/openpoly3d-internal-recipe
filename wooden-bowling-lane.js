// Asset: wooden_bowling_lane | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_bowling_lane',
    name: 'Wooden Bowling Lane',
    pack: 'casual_minigame_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface'],
    sceneTags: ['bowling', 'lane', 'wood', 'arcade', 'minigame', 'track', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_maple', options: ['classic_maple', 'cosmic_neon', 'retro_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gutterHeight: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        arrowCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasBumpers: { type: 'boolean', group: 'structure', default: true },
        hasBallReturn: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Classic Maple Lane', values: { colorway: 'classic_maple', accentColor: '', gutterHeight: 0.22, arrowCount: 5, hasBumpers: true, hasBallReturn: true, nightMode: false } },
        compact_min: { label: 'Open Pro Lane', values: { colorway: 'classic_maple', accentColor: '', gutterHeight: 0.16, arrowCount: 3, hasBumpers: false, hasBallReturn: false, nightMode: false } },
        grand_max: { label: 'Walnut Deluxe Alley', values: { colorway: 'retro_walnut', accentColor: '', gutterHeight: 0.30, arrowCount: 7, hasBumpers: true, hasBallReturn: true, nightMode: false } },
        night_or_state: { label: 'Cosmic Neon Night', values: { colorway: 'cosmic_neon', accentColor: '#00E5FF', gutterHeight: 0.24, arrowCount: 5, hasBumpers: true, hasBallReturn: true, nightMode: true } },
        alt_silhouette: { label: 'Retro Walnut Return', values: { colorway: 'retro_walnut', accentColor: '#FF9E2C', gutterHeight: 0.20, arrowCount: 5, hasBumpers: false, hasBallReturn: true, nightMode: false } }
    },
    relatedAssets: ['bowling_pin_set', 'bowling_ball_rack', 'arcade_scoreboard_gantry', 'minigame_bumper_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLoftSurface, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_maple', 'cosmic_neon', 'retro_walnut'], 'classic_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gutterHeight = clamp(options.gutterHeight, 0.16, 0.30, 0.22);
    const arrowCount = clampInt(options.arrowCount, 3, 7, 5);
    const hasBumpers = options.hasBumpers !== undefined ? Boolean(options.hasBumpers) : true;
    const hasBallReturn = options.hasBallReturn !== undefined ? Boolean(options.hasBallReturn) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, gutterHeight, arrowCount, hasBumpers, hasBallReturn, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_maple: {
            lane: '#D8A86C', laneDark: '#B98349', curb: '#7B4E2B', cap: '#9C6B3F',
            gutter: '#343A44', subBase: '#282D35', bumper: '#C93B4B', metal: '#B8C4D0',
            brass: '#D4A24C', mark: '#4E2E18', glow: '#FF9E2C', decalBg: '#D8A86C'
        },
        cosmic_neon: {
            lane: '#3A2E52', laneDark: '#2A2140', curb: '#262B3A', cap: '#3B4258',
            gutter: '#1D212C', subBase: '#181B24', bumper: '#2F6FD6', metal: '#9AA8BA',
            brass: '#00E5FF', mark: '#00E5FF', glow: '#00E5FF', decalBg: '#3A2E52'
        },
        retro_walnut: {
            lane: '#B37C4C', laneDark: '#8F5D34', curb: '#5E391F', cap: '#7E502E',
            gutter: '#3B3734', subBase: '#2A2725', bumper: '#3B8C5A', metal: '#B8C4D0',
            brass: '#D4A24C', mark: '#FFF6E5', glow: '#FF9E2C', decalBg: '#B37C4C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        totalW: 3.60,
        laneW: 2.00,
        gutterW: 0.34,
        curbW: 0.45,
        subH: 0.14,
        deckH: 0.12,
        laneTopY: 0.26,
        gutterH: gutterHeight,
        capH: 0.045,
        foulZ: -2.65,
        rSpot: 0.048,
        rRail: 0.022
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matSubBase = makeMat('mat_lane_subbase', 'stone_mineral', {
        color: pal.subBase, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matLaneWood = makeMat('mat_lane_wood', 'wood_natural', {
        color: pal.lane, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'wood',
        clearcoat: 0.35, clearcoatRoughness: 0.24
    });
    const matCurbWood = makeMat('mat_lane_curb_wood', 'wood_natural', {
        color: pal.curb, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matCapWood = makeMat('mat_lane_cap_wood', 'secondary_trim', {
        color: pal.cap, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'wood'
    });
    const matGutter = makeMat('mat_lane_gutter', 'secondary_trim', {
        color: pal.gutter, roughness: 0.78, metalness: 0.08, microTexture: true, microKind: 'rubber'
    });
    const matBumper = makeMat('mat_lane_bumper', 'primary_surface', {
        color: pal.bumper, roughness: 0.46, metalness: 0.05
    });
    const matMark = makeMat('mat_lane_mark', 'primary_surface', {
        color: pal.mark, roughness: 0.56, metalness: 0.04
    });
    const matSteel = makeMat('mat_lane_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_lane_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_lane_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matLaneDecal = makeCanvasDecal('mat_lane_planks_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const plankCount = 18;
        const pw = w / plankCount;
        for (let i = 0; i < plankCount; i++) {
            ctx.fillStyle = i % 2 === 0 ? 'rgba(255,244,224,0.14)' : 'rgba(56,30,10,0.16)';
            ctx.fillRect(i * pw, 0, pw, h);
            ctx.strokeStyle = 'rgba(42,22,8,0.34)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(i * pw, 0);
            ctx.lineTo(i * pw, h);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fillRect(w * 0.18, h * 0.18, w * 0.64, h * 0.62);
        const foulY = h * 0.83;
        ctx.fillStyle = 'rgba(180,32,32,0.55)';
        ctx.fillRect(0, foulY - 6, w, 12);
        ctx.fillStyle = 'rgba(40,20,8,0.72)';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APPROACH ZONE', w * 0.5, h * 0.92, w * 0.72);
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.02,
        transparent: true, polygonOffset: true
    });

    const matHoodDecal = makeCanvasDecal('mat_hood_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 76px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LANE 01', w * 0.5, h * 0.54, w * 0.80);
    }, {
        width: 512, height: 256, roughness: 0.34, metalness: 0.12,
        transparent: false, polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lane_subbase) matByName.mat_lane_subbase.color.set(p.subBase);
        if (matByName.mat_lane_wood) matByName.mat_lane_wood.color.set(p.lane);
        if (matByName.mat_lane_curb_wood) matByName.mat_lane_curb_wood.color.set(p.curb);
        if (matByName.mat_lane_cap_wood) matByName.mat_lane_cap_wood.color.set(p.cap);
        if (matByName.mat_lane_gutter) matByName.mat_lane_gutter.color.set(p.gutter);
        if (matByName.mat_lane_bumper) matByName.mat_lane_bumper.color.set(p.bumper);
        if (matByName.mat_lane_mark) matByName.mat_lane_mark.color.set(p.mark);
        if (matByName.mat_lane_brass) matByName.mat_lane_brass.color.set(p.brass);
        if (matByName.mat_lane_led) {
            matByName.mat_lane_led.color.set(g);
            setDayEmissive(matByName.mat_lane_led, g, 0.24);
            setNightEmissive(matByName.mat_lane_led, g, 1.45);
        }
        if (matByName.mat_hood_badge_decal) {
            setDayEmissive(matByName.mat_hood_badge_decal, g, 0.18);
            setNightEmissive(matByName.mat_hood_badge_decal, g, 0.85);
        }
    });

    const subBase = markNamedPart(makeMesh(
        'lane_subbase_slab',
        makeRoundedBox(L.totalW, L.subH, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matSubBase
    ));
    subBase.position.set(0, L.subH * 0.5, 0);
    animGroup.add(subBase);

    const laneDeck = markNamedPart(makeMesh(
        'lane_wood_deck',
        makeRoundedBox(L.laneW, L.deckH, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matLaneWood
    ));
    laneDeck.position.set(0, L.subH + L.deckH * 0.5, 0);
    animGroup.add(laneDeck);

    mountSurfaceDecal('lane_planks_decal', laneDeck, matLaneDecal, [L.laneW - 0.04, L.snap - 0.04], {
        face: '+y', surfaceOffset: 0.0045
    });

    const foulLine = markNamedPart(makeMesh(
        'lane_foul_line',
        makeRoundedBox(L.laneW - 0.08, 0.014, 0.09, 0.003, { segments: 1, smoothness: 2.6 }),
        matBumper
    ));
    foulLine.position.set(0, L.laneTopY + 0.007, L.foulZ);
    animGroup.add(foulLine);

    const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.laneW - 0.10, 0.014, 0.07, 0.003, { segments: 1, smoothness: 2.6 }));
    const threshEntry = makeMesh('lane_threshold_entry', threshGeo, matBrass);
    threshEntry.position.set(0, L.laneTopY + 0.007, -L.snap * 0.5 + 0.09);
    animGroup.add(threshEntry);
    const threshExit = makeMesh('lane_threshold_exit', threshGeo, matBrass);
    threshExit.position.set(0, L.laneTopY + 0.007, L.snap * 0.5 - 0.09);
    animGroup.add(threshExit);
    threshGeo.dispose();

    const arrowPts = [[0, 0.14], [0.065, -0.09], [0, -0.04], [-0.065, -0.09]];
    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.014, 0.003, { axis: 'y', bevelSegments: 1 }));
    const halfArrows = Math.floor(arrowCount / 2);
    const arrowSpanX = Math.min(L.laneW * 0.72, (arrowCount - 1) * 0.24);
    for (let i = 0; i < arrowCount; i++) {
        const idx = i - halfArrows;
        const ax = arrowCount > 1 ? (idx / halfArrows) * (arrowSpanX * 0.5) : 0;
        const az = -0.35 - Math.abs(idx) * 0.18;
        const arrow = makeMesh(`lane_arrow_${i + 1}`, arrowGeo, matMark);
        arrow.position.set(ax, L.laneTopY + 0.007, az);
        animGroup.add(arrow);
    }
    arrowGeo.dispose();

    const spotGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rSpot, L.rSpot, 0.014, 10));
    const pinRows = [
        [0, 2.25],
        [-0.22, 2.62], [0.22, 2.62],
        [-0.44, 2.99], [0, 2.99], [0.44, 2.99]
    ];
    for (let i = 0; i < pinRows.length; i++) {
        const spot = makeMesh(`pin_spot_${i + 1}`, spotGeo, matBrass);
        spot.position.set(pinRows[i][0], L.laneTopY + 0.007, pinRows[i][1]);
        animGroup.add(spot);
    }
    spotGeo.dispose();

    const gutterHalfW = (L.gutterW - 0.016) * 0.5;
    const gutterProfile = [
        [-gutterHalfW, 0.12],
        [-gutterHalfW + 0.03, 0.04],
        [-gutterHalfW * 0.45, 0.015],
        [gutterHalfW * 0.45, 0.015],
        [gutterHalfW - 0.03, 0.04],
        [gutterHalfW, 0.12],
        [gutterHalfW, 0.0],
        [-gutterHalfW, 0.0]
    ];
    const gutterGeo = makeLoftSurface(
        [[0, 0, -L.snap * 0.5], [0, 0, L.snap * 0.5]],
        [{ t: 0, profile: gutterProfile }, { t: 1, profile: gutterProfile }],
        { tubularSeg: 4, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    const drainGeo = makeRecessedPanel(0.20, 0.04, 0.46, 0.03, 0.026, 0.005, { upAxis: '+y' });
    const bollardGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.038, 0.046, 0.042, 8));
    const sensorBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.09, 0.14, 0.014, { segments: 1, smoothness: smoothVal }));
    const sensorLensGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.024, 8);
    const bumperPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05, 0.18, 0.06, 0.008, { segments: 1, smoothness: 2.5 }));
    const bumperRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.11, L.snap, 0.04, { segments: 2, smoothness: 2.4, flatAxes: ['z'] }));
    const ledStripGeo = makeRoundedBox(0.022, 0.028, L.snap, 0.005, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });

    const curbH = L.deckH + L.gutterH;
    const curbTopY = L.subH + curbH;
    const capTopY = curbTopY + L.capH;
    let curbL = null;
    let curbR = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * (L.laneW * 0.5 + L.gutterW * 0.5);
        const gutter = markNamedPart(makeMesh(`gutter_channel_${tag}`, gutterGeo, matGutter));
        gutter.position.set(gx, L.subH, 0);
        animGroup.add(gutter);

        const drain = makeMesh(`gutter_drain_${tag}`, drainGeo, matSteel);
        drain.position.set(gx, L.subH + 0.004, 3.15);
        animGroup.add(drain);

        const curbX = sgn * (L.laneW * 0.5 + L.gutterW + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(
            `lane_curb_${tag}`,
            makeRoundedBox(L.curbW, curbH, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matCurbWood
        ));
        curb.position.set(curbX, L.subH + curbH * 0.5, 0);
        animGroup.add(curb);
        if (sgn > 0) curbL = curb;
        else curbR = curb;

        const cap = markNamedPart(makeMesh(
            `curb_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.curbW - 0.03, L.capH, L.snap, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] })),
            matCapWood
        ));
        cap.position.set(curbX, curbTopY + L.capH * 0.5, 0);
        animGroup.add(cap);

        const innerCurbFaceX = curbX - sgn * (L.curbW * 0.5);
        const ledStrip = markNamedPart(makeMesh(`lane_led_strip_${tag}`, ledStripGeo, matGlow, false));
        ledStrip.position.set(innerCurbFaceX - sgn * 0.009, L.laneTopY + L.gutterH * 0.55, 0);
        animGroup.add(ledStrip);

        const sensorPod = makeMesh(`foul_sensor_${tag}`, sensorBodyGeo, matBrass);
        sensorPod.position.set(innerCurbFaceX - sgn * 0.022, L.laneTopY + 0.055, L.foulZ);
        animGroup.add(sensorPod);

        const lens = makeMesh(`foul_sensor_lens_${tag}`, sensorLensGeo, matGlow, false);
        lens.rotation.z = Math.PI * 0.5;
        lens.position.set(innerCurbFaceX - sgn * 0.066, L.laneTopY + 0.055, L.foulZ);
        animGroup.add(lens);

        for (const bz of [-3.2, -1.05, 1.05, 3.2]) {
            const bollard = makeMesh(`curb_bollard_${tag}_${bz}`, bollardGeo, matBrass);
            bollard.position.set(curbX + sgn * 0.12, capTopY + 0.016, bz);
            animGroup.add(bollard);
        }

        if (hasBumpers) {
            const bumperX = sgn * (L.laneW * 0.5 + 0.065);
            const bumperY = L.laneTopY + 0.125;
            const bumper = markNamedPart(makeMesh(`bumper_rail_${tag}`, bumperRailGeo, matBumper));
            bumper.position.set(bumperX, bumperY, 0);
            animGroup.add(bumper);

            for (const pz of [-2.8, -0.95, 0.95, 2.8]) {
                const post = makeMesh(`bumper_post_${tag}_${pz}`, bumperPostGeo, matSteel);
                post.position.set(bumperX + sgn * 0.02, L.laneTopY + 0.03, pz);
                animGroup.add(post);

                makeStrutBetween(
                    `bumper_arm_${tag}_${pz}`,
                    [innerCurbFaceX + sgn * 0.02, L.laneTopY + 0.09, pz],
                    [bumperX, bumperY, pz],
                    0.018, matSteel, { embed: 0.015, radialSeg: 6, parent: animGroup }
                );
            }
        }
    }
    gutterGeo.dispose(); drainGeo.dispose(); bollardGeo.dispose();
    sensorBodyGeo.dispose(); sensorLensGeo.dispose();
    bumperPostGeo.dispose(); bumperRailGeo.dispose(); ledStripGeo.dispose();

    if (hasBallReturn) {
        const retX = L.laneW * 0.5 + L.gutterW + L.curbW * 0.5;
        const railY = capTopY + 0.11;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRail * 2, L.rRail * 2, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
        const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.09, 0.08, 0.012, { segments: 1, smoothness: 2.5 }));

        for (const rOff of [-0.075, 0.075]) {
            const railTag = rOff < 0 ? 'inner' : 'outer';
            const retRail = markNamedPart(makeMesh(`ball_return_rail_${railTag}`, railGeo, matSteel));
            retRail.position.set(retX + rOff, railY, 0);
            animGroup.add(retRail);
        }

        for (const cz of [-3.4, -0.8, 1.4, 3.4]) {
            const cradle = makeMesh(`ball_return_cradle_${cz}`, cradleGeo, matBrass);
            cradle.position.set(retX, capTopY + 0.035, cz);
            animGroup.add(cradle);
        }
        railGeo.dispose();
        cradleGeo.dispose();

        const hoodW = 0.34;
        const hoodH = 0.28;
        const hoodD = 0.72;
        const hoodZ = -2.35;
        const hood = markNamedPart(makeMesh(
            'ball_return_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(hoodW, hoodH, hoodD, 0.045, { segments: 2, smoothness: smoothVal })),
            matCurbWood
        ));
        hood.position.set(retX, capTopY + hoodH * 0.5 - 0.015, hoodZ);
        animGroup.add(hood);

        const hoodMouth = markNamedPart(makeMesh(
            'ball_return_mouth',
            makeRecessedPanel(0.24, 0.18, 0.06, 0.03, 0.04, 0.008, { upAxis: '+z' }),
            matGutter
        ));
        hoodMouth.position.set(retX, capTopY + 0.11, hoodZ + hoodD * 0.5 + 0.015);
        animGroup.add(hoodMouth);

        const hoodTrim = makeMesh(
            'ball_return_trim',
            bakeConvexEdgeHighlight(makeRoundedBox(hoodW + 0.025, 0.032, hoodD + 0.02, 0.008, { segments: 1, smoothness: 2.6 })),
            matBrass
        );
        hoodTrim.position.set(retX, capTopY + 0.016, hoodZ);
        animGroup.add(hoodTrim);

        mountSurfaceDecal('ball_return_badge', hood, matHoodDecal, [0.24, 0.12], {
            face: '+y', surfaceOffset: 0.005
        });
    }

    addSocket('entry_port', animGroup, [0, L.laneTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.laneTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('tile_center', animGroup, [0, L.laneTopY, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([subBase, laneDeck], { name: 'col_lane_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (curbL) addAutoCollider(curbL, { name: 'col_curb_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (curbR) addAutoCollider(curbR, { name: 'col_curb_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}