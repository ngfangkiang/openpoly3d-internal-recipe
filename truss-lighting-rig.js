// Asset: truss_lighting_rig | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Concert box-truss gantry with 3 articulated moving-head spotlights, DMX dimmer rack, and optional side PAR booms.
export const meta = {
    id: 'truss_lighting_rig',
    name: 'Truss Lighting Rig',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stage_lighting', 'articulated_spotlights', 'openable_drawer', 'concert_gantry'],
    sceneTags: ['truss', 'lighting', 'stage', 'concert', 'music', 'spotlight', 'rig'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concert_silver', options: ['concert_silver', 'stealth_black', 'festival_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rigSpan: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.2, step: 0.2 },
        hasSideBooms: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.3, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Concert Silver Gantry', values: { colorway: 'concert_silver', accentColor: '', rigSpan: 2.6, hasSideBooms: true, openAmount: 0.3, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Club Arch', values: { colorway: 'stealth_black', accentColor: '', rigSpan: 2.0, hasSideBooms: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Festival Mainstage Rig', values: { colorway: 'festival_gold', accentColor: '#FF3B6B', rigSpan: 3.2, hasSideBooms: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Live Show Night Beams', values: { colorway: 'stealth_black', accentColor: '#00E5FF', rigSpan: 2.8, hasSideBooms: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Studio Truss', values: { colorway: 'concert_silver', accentColor: '#FF9E2C', rigSpan: 2.4, hasSideBooms: false, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stage_monitor_wedge', 'dj_mixer_booth', 'concert_line_array_speaker', 'stage_fog_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concert_silver', 'stealth_black', 'festival_gold'], 'concert_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rigSpan = clamp(options.rigSpan, 2.0, 3.2, 2.6);
    const hasSideBooms = options.hasSideBooms !== undefined ? Boolean(options.hasSideBooms) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rigSpan, hasSideBooms, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        concert_silver: { truss: '#C2CDD8', housing: '#2D333D', trim: '#4A5260', rubber: '#22262C', accent: '#2F6FD6', glow: '#00E5FF' },
        stealth_black: { truss: '#3A414A', housing: '#1E2229', trim: '#565F6D', rubber: '#171A1F', accent: '#C93B4B', glow: '#FF3B6B' },
        festival_gold: { truss: '#D4A24C', housing: '#282C36', trim: '#424A58', rubber: '#20242A', accent: '#E07A2F', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.concert_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const trussBox = 0.24 * S;
    const towerH = 2.30 * S;
    const baseH = 0.048 * S;
    const footH = 0.022 * S;
    const trussBotY = footH + baseH;
    const cubeY = trussBotY + towerH;
    const halfSpan = rigSpan * 0.5 * S;

    const L = strictLayout({
        S,
        halfSpan,
        trussBox,
        halfTruss: trussBox * 0.5,
        towerH,
        footH,
        baseH,
        baseW: 0.62 * S,
        baseD: 0.62 * S,
        trussBotY,
        cubeSize: trussBox + 0.045 * S,
        cubeY,
        trussTopY: cubeY + (trussBox + 0.045 * S) * 0.5,
        rChord: 0.020 * S,
        rBrace: 0.011 * S,
        rCable: 0.014 * S,
        spotSpacing: Math.max(0.52 * S, (rigSpan * S - 0.85 * S) * 0.34),
        spotHeadLen: 0.24 * S,
        rSpot: 0.082 * S,
        rackW: 0.42 * S,
        rackH: 0.46 * S,
        rackD: 0.36 * S,
        drawerW: 0.34 * S,
        drawerH: 0.10 * S,
        drawerD: 0.28 * S,
        drawerStroke: 0.20 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matTruss = makeMat('mat_rig_truss', 'metal_hardware', {
        color: pal.truss, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matHousing = makeMat('mat_rig_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_rig_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_rig_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_rig_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.52, metalness: 0.08
    });
    const matGlass = makeMat('mat_rig_lens_glass', 'glass_clear', {
        color: '#C8ECFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rig_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDmxScreen = makeCanvasDecal('mat_dmx_screen', (ctx, w, h) => {
        ctx.fillStyle = '#121820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B4A5E';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('DMX-512 RIG', 32, 66, w - 64);
        ctx.fillStyle = '#8FA4BC';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('CH 01-24 ACTIVE', 32, 104, w - 64);
        const bars = [0.78, 0.52, 0.92, 0.64, 0.84, 0.45, 0.88, 0.70];
        for (let i = 0; i < bars.length; i++) {
            const bx = 36 + i * 56;
            const bh = Math.round(110 * bars[i]);
            ctx.fillStyle = '#232D3B';
            ctx.fillRect(bx, 130, 36, 114);
            ctx.fillStyle = i % 2 === 0 ? glowHex : '#FF9E2C';
            ctx.fillRect(bx + 4, 240 - bh, 28, bh);
        }
    }, {
        width: 512, height: 280, roughness: 0.18, metalness: 0.05, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matBadge = makeCanvasDecal('mat_truss_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1C222B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PRO-TRUSS', w * 0.5, h * 0.58, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('LOAD 500KG', w * 0.5, h * 0.84, w - 40);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.20, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concert_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rig_truss) matByName.mat_rig_truss.color.set(p.truss);
        if (matByName.mat_rig_housing) matByName.mat_rig_housing.color.set(p.housing);
        if (matByName.mat_rig_trim) matByName.mat_rig_trim.color.set(p.trim);
        if (matByName.mat_rig_rubber) matByName.mat_rig_rubber.color.set(p.rubber);
        if (matByName.mat_rig_accent) matByName.mat_rig_accent.color.set(p.accent);
        if (matByName.mat_rig_emissive) {
            matByName.mat_rig_emissive.color.set(g);
            setDayEmissive(matByName.mat_rig_emissive, g, 0.30);
            setNightEmissive(matByName.mat_rig_emissive, g, 1.65);
        }
    });

    const footGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, L.footH], [0.022 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]], 10);
    const towerBays = 6;
    const bayH = L.towerH / towerBays;
    const hT = L.halfTruss;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.halfSpan;

        const basePlate = markNamedPart(makeMesh(
            `truss_baseplate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, 2, L.smoothness)),
            matHousing
        ));
        basePlate.position.set(tx, L.footH + L.baseH * 0.5, 0);
        animGroup.add(basePlate);

        const baseCollar = makeMesh(
            `truss_base_collar_${tag}`,
            makeRoundedBox(L.trussBox + 0.07 * S, 0.055 * S, L.trussBox + 0.07 * S, 0.010 * S, 2, L.smoothness),
            matTrim
        );
        baseCollar.position.set(tx, L.trussBotY + 0.022 * S, 0);
        animGroup.add(baseCollar);

        for (const fx of [-1, 1]) {
            for (const fz of [-1, 1]) {
                const foot = makeMesh(`truss_foot_${tag}_${fx > 0 ? 'a' : 'b'}_${fz > 0 ? 'f' : 'r'}`, footGeo, matRubber);
                foot.position.set(tx + fx * (L.baseW * 0.40), 0, fz * (L.baseD * 0.40));
                animGroup.add(foot);
            }
        }

        for (const fz of [-1, 1]) {
            makeStrutBetween(
                `truss_outrigger_${tag}_${fz > 0 ? 'f' : 'r'}`,
                [tx, L.trussBotY + 0.02 * S, fz * (L.baseD * 0.42)],
                [tx, L.trussBotY + 0.36 * S, fz * hT],
                L.rBrace * 1.15, matTrim, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
            );
        }

        const chordOffsets = [[-hT, -hT], [hT, -hT], [hT, hT], [-hT, hT]];
        for (let ci = 0; ci < 4; ci++) {
            const [cx, cz] = chordOffsets[ci];
            makeStrutBetween(
                `tower_chord_${tag}_${ci}`,
                [tx + cx, L.trussBotY, cz],
                [tx + cx, L.cubeY, cz],
                L.rChord, matTruss, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
            );
        }

        for (let b = 0; b < towerBays; b++) {
            const y0 = L.trussBotY + b * bayH;
            const y1 = y0 + bayH;
            const flip = b % 2 === 0;
            const faces = [
                [[tx - hT, hT], [tx + hT, hT]],
                [[tx - hT, -hT], [tx + hT, -hT]],
                [[tx + hT, -hT], [tx + hT, hT]],
                [[tx - hT, -hT], [tx - hT, hT]]
            ];
            for (let fi = 0; fi < faces.length; fi++) {
                const [p0, p1] = faces[fi];
                const a = flip ? [p0[0], y0, p0[1]] : [p1[0], y0, p1[1]];
                const c = flip ? [p1[0], y1, p1[1]] : [p0[0], y1, p0[1]];
                makeStrutBetween(`tower_brace_${tag}_${b}_${fi}`, a, c, L.rBrace, matTruss, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });
            }
        }

        const cornerCube = markNamedPart(makeMesh(
            `truss_corner_cube_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.cubeSize, L.cubeSize, L.cubeSize, 0.016 * S, 2, L.smoothness)),
            matTrim
        ));
        cornerCube.position.set(tx, L.cubeY, 0);
        animGroup.add(cornerCube);

        const hoistBody = markNamedPart(makeMesh(
            `chain_hoist_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.22 * S, 0.022 * S, 2, L.smoothness)),
            matHousing
        ));
        hoistBody.position.set(tx, L.trussTopY + 0.065 * S, 0);
        const hoistRing = makeMesh(`chain_hoist_cap_${tag}`, makeRoundedBox(0.08 * S, 0.045 * S, 0.10 * S, 0.010 * S, 1, 2.4), matAccent);
        hoistRing.position.set(tx, L.trussTopY + 0.15 * S, 0);
        animGroup.add(hoistBody, hoistRing);
    }
    footGeo.dispose();

    const spanLeftX = -L.halfSpan + L.cubeSize * 0.45;
    const spanRightX = L.halfSpan - L.cubeSize * 0.45;
    const spanLen = spanRightX - spanLeftX;
    const spanBays = Math.max(5, Math.round(spanLen / (0.36 * S)));
    const spanStep = spanLen / spanBays;

    const beamOffsets = [[-hT, -hT], [hT, -hT], [hT, hT], [-hT, hT]];
    for (let bi = 0; bi < 4; bi++) {
        const [by, bz] = beamOffsets[bi];
        makeStrutBetween(
            `beam_chord_${bi}`,
            [spanLeftX, L.cubeY + by, bz],
            [spanRightX, L.cubeY + by, bz],
            L.rChord, matTruss, { parent: animGroup, embed: 0.024 * S, radialSeg: 8 }
        );
    }

    for (let b = 0; b < spanBays; b++) {
        const x0 = spanLeftX + b * spanStep;
        const x1 = x0 + spanStep;
        const flip = b % 2 === 0;
        const faces = [
            [[L.cubeY - hT, hT], [L.cubeY + hT, hT]],
            [[L.cubeY - hT, -hT], [L.cubeY + hT, -hT]],
            [[L.cubeY + hT, -hT], [L.cubeY + hT, hT]],
            [[L.cubeY - hT, -hT], [L.cubeY - hT, hT]]
        ];
        for (let fi = 0; fi < faces.length; fi++) {
            const [p0, p1] = faces[fi];
            const a = flip ? [x0, p0[0], p0[1]] : [x0, p1[0], p1[1]];
            const c = flip ? [x1, p1[0], p1[1]] : [x1, p0[0], p0[1]];
            makeStrutBetween(`beam_brace_${b}_${fi}`, a, c, L.rBrace, matTruss, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });
        }
    }

    const badgePlate = markNamedPart(makeMesh(
        'truss_center_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.14 * S, 0.028 * S, 0.008 * S, 2, L.smoothness)),
        matHousing
    ));
    badgePlate.position.set(0, L.cubeY, hT + 0.024 * S);
    animGroup.add(badgePlate);
    mountSurfaceDecal('truss_badge_decal', badgePlate, matBadge, [0.40 * S, 0.11 * S], { face: '+z', surfaceOffset: 0.0045 });

    const spotBarrelGeo = makeLatheProfile([
        [0, 0], [L.rSpot * 0.72, 0], [L.rSpot * 0.92, 0.03 * S],
        [L.rSpot, 0.08 * S], [L.rSpot * 0.96, L.spotHeadLen - 0.03 * S],
        [L.rSpot * 1.04, L.spotHeadLen], [L.rSpot * 0.84, L.spotHeadLen],
        [L.rSpot * 0.76, L.spotHeadLen - 0.024 * S], [0, L.spotHeadLen - 0.024 * S]
    ], 12);
    const lensGeo = makeLatheProfile([[0, 0], [L.rSpot * 0.80, 0], [L.rSpot * 0.78, 0.016 * S], [0, 0.026 * S]], 12);
    const ledDiscGeo = makeLatheProfile([[0, 0], [L.rSpot * 0.56, 0], [L.rSpot * 0.54, 0.010 * S], [0, 0.012 * S]], 10);

    const spotSpecs = [
        { tag: 'l', x: -L.spotSpacing, yawBias: 0.18 },
        { tag: 'c', x: 0, yawBias: 0.0 },
        { tag: 'r', x: L.spotSpacing, yawBias: -0.18 }
    ];
    const clampY = L.cubeY - hT - 0.035 * S;
    const yokePivotY = clampY - 0.21 * S;
    const spotPitchRad = (0.18 + openAmount * 0.62);

    for (let si = 0; si < spotSpecs.length; si++) {
        const sp = spotSpecs[si];
        const clampBox = makeMesh(`spot_clamp_${sp.tag}`, makeRoundedBox(0.11 * S, 0.065 * S, L.trussBox + 0.04 * S, 0.010 * S, 1, 2.4), matTrim);
        clampBox.position.set(sp.x, L.cubeY - hT, 0);
        const headBase = makeMesh(`spot_base_${sp.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.085 * S, 0.17 * S, 0.014 * S, 2, L.smoothness)), matHousing);
        headBase.position.set(sp.x, clampY - 0.04 * S, 0);
        animGroup.add(clampBox, headBase);

        const yokeBridge = makeMesh(`spot_yoke_bridge_${sp.tag}`, makeRoundedBox(0.24 * S, 0.028 * S, 0.055 * S, 0.008 * S, 1, 2.5), matTrim);
        yokeBridge.position.set(sp.x, clampY - 0.095 * S, 0);
        animGroup.add(yokeBridge);
        for (const ys of [-1, 1]) {
            const yokeArm = makeMesh(`spot_yoke_arm_${sp.tag}_${ys > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.145 * S, 0.052 * S, 0.007 * S, 1, 2.5), matTrim);
            yokeArm.position.set(sp.x + ys * 0.108 * S, clampY - 0.16 * S, 0);
            animGroup.add(yokeArm);
        }

        const spotPivot = markNamedPart(mountPivotAtLocal(`spot_${sp.tag}_pivot`, animGroup, [sp.x, yokePivotY, 0], {
            role: 'spotlight_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-35, 75] }, defaultOpenRatio: openAmount
        }));
        const spotOff = makeOffsetGroup(spotPivot, `spot_${sp.tag}_offset`, { rot: [spotPitchRad, sp.yawBias, 0] });

        const barrel = markNamedPart(makeMesh(`spot_barrel_${sp.tag}`, spotBarrelGeo, matHousing));
        barrel.rotation.x = Math.PI * 0.5;
        barrel.position.set(0, 0, -L.spotHeadLen * 0.42);

        const ledCore = makeMesh(`spot_led_core_${sp.tag}`, ledDiscGeo, matGlow, false);
        ledCore.rotation.x = Math.PI * 0.5;
        ledCore.position.set(0, 0, L.spotHeadLen * 0.45);

        const lens = makeMesh(`spot_lens_${sp.tag}`, lensGeo, matGlass, false);
        lens.rotation.x = Math.PI * 0.5;
        lens.position.set(0, 0, L.spotHeadLen * 0.54);

        const rearCap = makeMesh(`spot_heatsink_${sp.tag}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.036 * S, 0.010 * S, 1, 2.4), matAccent);
        rearCap.position.set(0, 0, -L.spotHeadLen * 0.44);

        spotOff.add(barrel, ledCore, lens, rearCap);
        addSocket(`slot_${si + 1}`, spotOff, [0, 0, L.spotHeadLen * 0.62], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });
    }

    const rackX = L.halfSpan - L.baseW * 0.5 - L.rackW * 0.44;
    const rackBaseY = L.footH + L.rackH * 0.5;
    const rackBody = markNamedPart(makeMesh(
        'dmx_rack_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW, L.rackH, L.rackD, 0.018 * S, 2, L.smoothness)),
        matHousing
    ));
    rackBody.position.set(rackX, rackBaseY, 0);
    animGroup.add(rackBody);

    const rackFrontPanel = makeMesh(
        'dmx_rack_front_bay',
        makeRecessedPanel(L.rackW - 0.05 * S, L.rackH * 0.44, 0.032 * S, 0.016 * S, 0.016 * S, 0.005 * S),
        matTrim
    );
    rackFrontPanel.position.set(rackX, rackBaseY + L.rackH * 0.18, L.rackD * 0.5 + 0.006 * S);
    animGroup.add(rackFrontPanel);
    mountSurfaceDecal('dmx_screen_decal', rackFrontPanel, matDmxScreen, [L.rackW - 0.10 * S, L.rackH * 0.34], {
        face: '+z', surfaceOffset: 0.0045
    });

    const rackRearVent = makeMesh(
        'dmx_rack_rear_louvers',
        makeRecessedPanel(L.rackW - 0.08 * S, L.rackH * 0.62, 0.028 * S, 0.018 * S, 0.016 * S, 0.005 * S),
        matTrim
    );
    rackRearVent.rotation.y = Math.PI;
    rackRearVent.position.set(rackX, rackBaseY, -L.rackD * 0.5 - 0.004 * S);
    animGroup.add(rackRearVent);

    const dmxDrawerPivot = markNamedPart(mountPivotAtLocal('drawer_dmx_pivot', animGroup, [rackX, rackBaseY - L.rackH * 0.24, L.rackD * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const dmxDrawerOff = makeOffsetGroup(dmxDrawerPivot, 'drawer_dmx_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const dmxDrawerBox = makeMesh('dmx_drawer_tray', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matTrim);
    dmxDrawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const dmxDrawerFront = makeMesh('dmx_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 2, L.smoothness)), matHousing);
    dmxDrawerFront.position.set(0, 0, 0.008 * S);
    const dmxDrawerHandle = makeMesh('dmx_drawer_handle', makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5), matAccent);
    dmxDrawerHandle.position.set(0, 0, 0.024 * S);
    dmxDrawerOff.add(dmxDrawerBox, dmxDrawerFront, dmxDrawerHandle);

    const cablePts = [
        [rackX, rackBaseY + L.rackH * 0.32, -L.rackD * 0.42],
        [L.halfSpan - hT * 0.4, L.trussBotY + 0.45 * S, -hT - 0.03 * S],
        [L.halfSpan - hT * 0.2, L.trussBotY + 1.35 * S, -hT - 0.025 * S],
        [L.halfSpan - hT * 0.2, L.cubeY - 0.06 * S, -hT - 0.025 * S],
        [0, L.cubeY - 0.04 * S, -hT - 0.025 * S]
    ];
    const trunkCable = markNamedPart(makeMesh('dmx_power_trunk_cable', makeTaperedTube(cablePts, L.rCable, 20, 8), matRubber));
    animGroup.add(trunkCable);

    const ballastX = -L.halfSpan + L.baseW * 0.5 + 0.16 * S;
    const ballastBlock = markNamedPart(makeMesh(
        'stage_ballast_weight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 0.34 * S, 0.024 * S, 2, L.smoothness)),
        matRubber
    ));
    ballastBlock.position.set(ballastX, L.footH + 0.09 * S, -0.02 * S);
    const ballastHandle = makeMesh('stage_ballast_handle', makeRoundedBox(0.14 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.4), matAccent);
    ballastHandle.position.set(ballastX, L.footH + 0.19 * S, -0.02 * S);
    animGroup.add(ballastBlock, ballastHandle);

    if (hasSideBooms) {
        const boomY = L.cubeY - 0.42 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx0 = sgn * (L.halfSpan + hT);
            const bx1 = sgn * (L.halfSpan + 0.46 * S);
            makeStrutBetween(`side_boom_arm_${tag}`, [bx0, boomY, 0], [bx1, boomY + 0.04 * S, 0], L.rChord * 0.85, matTruss, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
            makeStrutBetween(`side_boom_brace_${tag}`, [bx0, boomY - 0.24 * S, 0], [bx0 + sgn * 0.26 * S, boomY + 0.01 * S, 0], L.rBrace, matTrim, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 });

            const parCan = markNamedPart(makeMesh(`side_par_can_${tag}`, spotBarrelGeo, matHousing));
            parCan.scale.set(0.82, 0.82, 0.82);
            parCan.rotation.set(Math.PI * 0.5 + 0.32, 0, -sgn * 0.22);
            parCan.position.set(bx1, boomY - 0.06 * S, -0.04 * S);
            const parLed = makeMesh(`side_par_led_${tag}`, ledDiscGeo, matGlow, false);
            parLed.scale.set(0.80, 0.80, 0.80);
            parLed.rotation.set(Math.PI * 0.5 + 0.32, 0, -sgn * 0.22);
            parLed.position.set(bx1 - sgn * 0.035 * S, boomY - 0.105 * S, 0.125 * S);
            const parLens = makeMesh(`side_par_lens_${tag}`, lensGeo, matGlass, false);
            parLens.scale.set(0.80, 0.80, 0.80);
            parLens.rotation.set(Math.PI * 0.5 + 0.32, 0, -sgn * 0.22);
            parLens.position.set(bx1 - sgn * 0.04 * S, boomY - 0.112 * S, 0.14 * S);
            animGroup.add(parCan, parLed, parLens);
        }

        const strobeBar = markNamedPart(makeMesh(
            'top_led_strobe_bar',
            makeRecessedPanel(0.92 * S, 0.11 * S, 0.12 * S, 0.018 * S, 0.022 * S, 0.008 * S),
            matHousing
        ));
        strobeBar.position.set(0, L.trussTopY + 0.052 * S, 0);
        animGroup.add(strobeBar);
        for (let ci = 0; ci < 4; ci++) {
            const cx = (-0.30 + ci * 0.20) * S;
            const cell = makeMesh(`strobe_led_cell_${ci}`, makeRoundedBox(0.14 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.4), matGlow, false);
            cell.position.set(cx, L.trussTopY + 0.052 * S, 0.052 * S);
            animGroup.add(cell);
        }
    }

    spotBarrelGeo.dispose();
    lensGeo.dispose();
    ledDiscGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.trussTopY + (hasSideBooms ? 0.11 * S : 0), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', dmxDrawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_tower_l', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [L.halfSpan, L.cubeY * 0.5, 0], halfExtents: [L.baseW * 0.5, L.cubeY * 0.5, L.baseD * 0.5]
    });
    addCollider({
        name: 'col_tower_r', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [-L.halfSpan, L.cubeY * 0.5, 0], halfExtents: [L.baseW * 0.5, L.cubeY * 0.5, L.baseD * 0.5]
    });
    addCollider({
        name: 'col_overhead_truss', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [0, L.cubeY, 0], halfExtents: [L.halfSpan + L.cubeSize * 0.5, L.cubeSize * 0.55, L.cubeSize * 0.55]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}