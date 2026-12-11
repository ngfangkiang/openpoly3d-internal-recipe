// Asset: table_tennis_table | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Dual-hinge rollaway tournament table tennis table with central caster trolley,
// prismatic ball drawer, clamped mesh net, ITTF court decals, and optional scoreboard/paddles.

export const meta = {
    id: 'table_tennis_table',
    name: 'Tournament Table Tennis Table',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sports_table', 'foldable_wings', 'openable_drawer', 'surface_placement'],
    sceneTags: ['table_tennis', 'ping_pong', 'sports', 'gym', 'recreation', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tournament_blue', options: ['tournament_blue', 'club_emerald', 'midnight_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.74, min: 2.20, max: 2.74, step: 0.18 },
        hasScoreboard: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tournament Pro Blue', values: { colorway: 'tournament_blue', accentColor: '', widthSpan: 2.74, hasScoreboard: true, foldAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Club Emerald', values: { colorway: 'club_emerald', accentColor: '', widthSpan: 2.20, hasScoreboard: false, foldAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Championship Grand', values: { colorway: 'tournament_blue', accentColor: '#FF9E2C', widthSpan: 2.74, hasScoreboard: true, foldAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arena Night Match', values: { colorway: 'midnight_carbon', accentColor: '#00E5FF', widthSpan: 2.56, hasScoreboard: true, foldAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Folded Rollaway Storage', values: { colorway: 'club_emerald', accentColor: '#FF3B6B', widthSpan: 2.74, hasScoreboard: false, foldAmount: 0.85, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gym_weight_rack', 'scoreboard_stand', 'locker_room_bench', 'athletic_equipment_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tournament_blue', 'club_emerald', 'midnight_carbon'], 'tournament_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 2.20, 2.74, 2.74);
    const hasScoreboard = options.hasScoreboard !== undefined ? Boolean(options.hasScoreboard) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasScoreboard, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tournament_blue: { surface: '#1E549F', trim: '#EEF4FA', frame: '#2B313B', chrome: '#C4CED8', rubber: '#262A30', net: '#1E232A', glow: '#00E5FF', apronAccent: '#D94436' },
        club_emerald: { surface: '#1F6A4A', trim: '#F4F6EE', frame: '#2E343C', chrome: '#BFC9D2', rubber: '#25292E', net: '#1C2224', glow: '#FF9E2C', apronAccent: '#E0A83B' },
        midnight_carbon: { surface: '#283244', trim: '#DCE6F2', frame: '#1C2028', chrome: '#B4C0CE', rubber: '#1F2227', net: '#171B22', glow: '#00E5FF', apronAccent: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tournament_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableD: 1.525 * S,
        tableH: 0.76 * S,
        topThick: 0.036 * S,
        apronH: 0.056 * S,
        centerGap: 0.022 * S,
        halfW: (widthSpan * 0.5 - 0.022) * S,
        netH: 0.1525 * S,
        netOverhang: 0.11 * S,
        trolleyHalfX: 0.34 * S,
        trolleyHalfZ: 0.58 * S,
        trolleyBeamY: 0.20 * S,
        rWheel: 0.055 * S,
        wheelW: 0.032 * S,
        rLeg: 0.026 * S,
        rPost: 0.015 * S,
        rBall: 0.022 * S,
        drawerW: 0.42 * S,
        drawerH: 0.11 * S,
        drawerD: 0.38 * S,
        drawerStroke: 0.24 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matSurface = makeMat('mat_tt_surface', 'primary_surface', {
        color: pal.surface, roughness: 0.54, metalness: 0.04, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_tt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.40, metalness: 0.06
    });
    const matFrame = makeMat('mat_tt_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_tt_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_tt_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matNet = makeMat('mat_tt_net', 'cloth_accent', {
        color: pal.net, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matApronAccent = makeMat('mat_tt_apron_accent', 'cloth_accent', {
        color: pal.apronAccent, roughness: 0.46, metalness: 0.08
    });
    const matPaddleWood = makeMat('mat_tt_paddle_wood', 'wood_natural', {
        color: '#C79863', roughness: 0.72, metalness: 0.02
    });
    const matPaddleRed = makeMat('mat_tt_paddle_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.68, metalness: 0.02, microKind: 'rubber'
    });
    const matBall = makeMat('mat_tt_ball', 'secondary_trim', {
        color: '#FFF6E5', roughness: 0.14, metalness: 0.04
    });
    const matGlow = makeMat('mat_tt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const makeCourtDecal = (side) => makeCanvasDecal(`decal_tt_court_${side}`, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const bw = Math.round(w * 0.026);
        const bh = Math.round(h * 0.024);
        ctx.fillStyle = '#F4F8FC';
        ctx.fillRect(0, 0, w, bh);
        ctx.fillRect(0, h - bh, w, bh);
        if (side === 'l') {
            ctx.fillRect(w - bw, 0, bw, h);
        } else {
            ctx.fillRect(0, 0, bw, h);
        }
        const midH = Math.max(4, Math.round(h * 0.012));
        ctx.fillRect(0, Math.round(h * 0.5 - midH * 0.5), w, midH);
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.02, transparent: true });

    const decalCourtL = makeCourtDecal('l');
    const decalCourtR = makeCourtDecal('r');

    const decalBadge = makeCanvasDecal('decal_tt_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6EEF6';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRO TOUR 25', w * 0.5, h * 0.52, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08, transparent: false });

    const decalScore = makeCanvasDecal('decal_tt_score', (ctx, w, h) => {
        ctx.fillStyle = '#171C24';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#242C38';
        ctx.fillRect(14, 18, w * 0.42, h - 36);
        ctx.fillRect(w * 0.58 - 14, 18, w * 0.42, h - 36);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('11', w * 0.26, h * 0.54, w * 0.36);
        ctx.fillStyle = '#00E5FF';
        ctx.fillText('09', w * 0.74, h * 0.54, w * 0.36);
        ctx.fillStyle = '#E6EEF6';
        ctx.font = 'bold 44px sans-serif';
        ctx.fillText(':', w * 0.5, h * 0.50, w * 0.12);
    }, {
        width: 256, height: 128, roughness: 0.22, metalness: 0.05, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tournament_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tt_surface) matByName.mat_tt_surface.color.set(p.surface);
        if (matByName.mat_tt_trim) matByName.mat_tt_trim.color.set(p.trim);
        if (matByName.mat_tt_frame) matByName.mat_tt_frame.color.set(p.frame);
        if (matByName.mat_tt_chrome) matByName.mat_tt_chrome.color.set(p.chrome);
        if (matByName.mat_tt_apron_accent) matByName.mat_tt_apron_accent.color.set(p.apronAccent);
        if (matByName.mat_tt_glow) {
            matByName.mat_tt_glow.color.set(g);
            setDayEmissive(matByName.mat_tt_glow, g, 0.20);
            setNightEmissive(matByName.mat_tt_glow, g, 1.45);
        }
    });

    // ---- 1. Central Stationary Rollaway Trolley & Lockable Casters ----
    const trolleyGroup = markNamedPart(K.makeGroup('trolley_base_group'));
    animGroup.add(trolleyGroup);

    const beamY = L.trolleyBeamY;
    const deckH = 0.048 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideBeam = makeMesh(`trolley_beam_z_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, deckH, L.trolleyHalfZ * 2 + 0.06 * S, 0.010 * S, 2, L.smooth)), matFrame);
        sideBeam.position.set(sx * L.trolleyHalfX, beamY, 0);
        trolleyGroup.add(sideBeam);
    }
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const crossBeam = makeMesh(`trolley_beam_x_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trolleyHalfX * 2 - 0.04 * S, deckH * 0.88, 0.048 * S, 0.008 * S, 2, L.smooth)), matFrame);
        crossBeam.position.set(0, beamY, sz * (L.trolleyHalfZ - 0.05 * S));
        trolleyGroup.add(crossBeam);

        const uprightH = L.tableH - L.topThick - beamY + 0.015 * S;
        const upright = markNamedPart(makeMesh(`trolley_column_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, uprightH, 0.064 * S, 0.012 * S, 2, L.smooth)), matFrame));
        upright.position.set(0, beamY + uprightH * 0.5 - 0.01 * S, sz * (L.trolleyHalfZ - 0.05 * S));
        trolleyGroup.add(upright);

        makeStrutBetween(`trolley_gusset_l_${tag}`, [0.02 * S, beamY + 0.22 * S, sz * (L.trolleyHalfZ - 0.05 * S)], [L.trolleyHalfX - 0.01 * S, beamY, sz * (L.trolleyHalfZ - 0.05 * S)], 0.014 * S, matChrome, { parent: trolleyGroup, embed: 0.014 * S });
        makeStrutBetween(`trolley_gusset_r_${tag}`, [-0.02 * S, beamY + 0.22 * S, sz * (L.trolleyHalfZ - 0.05 * S)], [-L.trolleyHalfX + 0.01 * S, beamY, sz * (L.trolleyHalfZ - 0.05 * S)], 0.014 * S, matChrome, { parent: trolleyGroup, embed: 0.014 * S });
    }

    const spineBeamY = L.tableH - L.topThick - 0.045 * S;
    const spineBeam = markNamedPart(makeMesh('trolley_top_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.062 * S, L.tableD - 0.14 * S, 0.012 * S, 2, L.smooth)), matFrame));
    spineBeam.position.set(0, spineBeamY, 0);
    trolleyGroup.add(spineBeam);

    // Front branding plate & LED accent strip on central trolley
    const frontPlate = makeMesh('trolley_front_plaque', makeRoundedBox(0.28 * S, 0.12 * S, 0.024 * S, 0.006 * S, 2, L.smooth), matFrame);
    frontPlate.position.set(0, beamY + 0.26 * S, L.trolleyHalfZ - 0.02 * S);
    trolleyGroup.add(frontPlate);
    mountSurfaceDecal('trolley_badge_decal', frontPlate, decalBadge, [0.24 * S, 0.095 * S], { face: '+z', surfaceOffset: 0.0045 });

    for (const sz of [-1, 1]) {
        const ledBar = makeMesh(`trolley_led_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.24 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
        ledBar.position.set(0, beamY + 0.036 * S, sz * (L.trolleyHalfZ - 0.02 * S));
        trolleyGroup.add(ledBar);
    }

    // Rear service/storage recessed panel on -Z for BACK 3/4 detail
    const rearPanel = markNamedPart(makeMesh('trolley_rear_panel', makeRecessedPanel(0.46 * S, 0.24 * S, 0.05 * S, 0.024 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' }), matFrame));
    rearPanel.position.set(0, beamY + 0.22 * S, -L.trolleyHalfZ + 0.02 * S);
    trolleyGroup.add(rearPanel);

    // 4 Lockable Swivel Caster Wheels resting cleanly on y = 0
    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.72, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.36], [L.rWheel, L.wheelW * 0.36],
        [L.rWheel * 0.72, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 14);
    wheelGeo.rotateZ(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.58], [L.rWheel * 0.42, -L.wheelW * 0.58],
        [L.rWheel * 0.42, L.wheelW * 0.58], [0, L.wheelW * 0.58]
    ], 10);
    hubGeo.rotateZ(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * L.trolleyHalfX;
            const cz = sz * (L.trolleyHalfZ - 0.05 * S);
            const wheel = markNamedPart(makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber));
            wheel.position.set(cx, L.rWheel, cz);
            const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matChrome);
            hub.position.set(cx, L.rWheel, cz);
            const forkH = beamY - L.rWheel;
            const fork = makeMesh(`caster_fork_${tag}`, makeRoundedBox(L.wheelW + 0.022 * S, forkH + 0.015 * S, 0.044 * S, 0.008 * S, 1, 2.4), matChrome);
            fork.position.set(cx, L.rWheel + forkH * 0.5 + 0.005 * S, cz);
            const brake = makeMesh(`caster_brake_${tag}`, makeRoundedBox(0.026 * S, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.4), matApronAccent);
            brake.position.set(cx, L.rWheel + 0.048 * S, cz + sz * 0.032 * S);
            trolleyGroup.add(wheel, hub, fork, brake);
        }
    }
    wheelGeo.dispose();
    hubGeo.dispose();

    // ---- 2. Prismatic Sliding Ball & Accessory Drawer (+Z) ----
    const drawerY = beamY + 0.08 * S;
    const drawerCavity = makeMesh('trolley_drawer_housing', makeRecessedPanel(L.drawerW + 0.04 * S, L.drawerH + 0.03 * S, L.drawerD + 0.04 * S, 0.018 * S, L.drawerD * 0.85, 0.006 * S, { upAxis: '+z' }), matFrame);
    drawerCavity.position.set(0, drawerY, L.trolleyHalfZ - 0.06 * S - L.drawerD * 0.5);
    trolleyGroup.add(drawerCavity);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', trolleyGroup, [0, drawerY, L.trolleyHalfZ - 0.06 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: 0.0
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, 0] });
    const drawerBox = markNamedPart(makeMesh('tt_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matFrame));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('tt_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, L.smooth)), matTrim);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('tt_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matChrome);
    drawerPull.position.set(0, 0, 0.022 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const ballGeo = new THREE.SphereGeometry(L.rBall, 12, 10);
    for (let i = -1; i <= 1; i++) {
        const spareBall = makeMesh(`drawer_ball_${i + 2}`, ballGeo, matBall);
        spareBall.position.set(i * 0.065 * S, -L.drawerH * 0.25 + L.rBall, -L.drawerD * 0.35);
        drawerOff.add(spareBall);
    }

    // ---- 3. Clamped Tournament Net Assembly at X = 0 ----
    const netGroup = markNamedPart(K.makeGroup('net_assembly_group'));
    trolleyGroup.add(netGroup);

    const netSpanZ = L.tableD + L.netOverhang * 2;
    const netBaseY = L.tableH;
    const postGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.15, 0], [L.rPost, 0.02 * S],
        [L.rPost * 0.85, L.netH + 0.015 * S], [0, L.netH + 0.015 * S]
    ], 12);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const pz = sz * (L.tableD * 0.5 + L.netOverhang * 0.82);
        const post = markNamedPart(makeMesh(`net_post_${tag}`, postGeo, matChrome));
        post.position.set(0, netBaseY - 0.012 * S, pz);
        const clampArm = makeMesh(`net_clamp_arm_${tag}`, makeRoundedBox(0.038 * S, 0.032 * S, L.netOverhang + 0.14 * S, 0.007 * S, 1, 2.4), matFrame);
        clampArm.position.set(0, spineBeamY + 0.012 * S, sz * (L.tableD * 0.5 + L.netOverhang * 0.32 - 0.05 * S));
        const clampRiser = makeMesh(`net_clamp_riser_${tag}`, makeRoundedBox(0.032 * S, (netBaseY - spineBeamY) + 0.02 * S, 0.032 * S, 0.007 * S, 1, 2.4), matFrame);
        clampRiser.position.set(0, (netBaseY + spineBeamY) * 0.5, pz);
        const tensionKnob = makeMesh(`net_tension_knob_${tag}`, makeRoundedBox(0.028 * S, 0.024 * S, 0.028 * S, 0.008 * S, 1, 2.5), matApronAccent);
        tensionKnob.position.set(0, spineBeamY - 0.018 * S, pz);
        netGroup.add(post, clampArm, clampRiser, tensionKnob);
    }
    postGeo.dispose();

    const netMesh = markNamedPart(makeMesh('table_net_mesh', makeRoundedBox(0.008 * S, L.netH - 0.022 * S, netSpanZ - 0.04 * S, 0.002 * S, 1, 2.6), matNet));
    netMesh.position.set(0, netBaseY + (L.netH - 0.022 * S) * 0.5 + 0.004 * S, 0);
    const netTape = makeMesh('table_net_tape', makeRoundedBox(0.012 * S, 0.022 * S, netSpanZ - 0.03 * S, 0.004 * S, 1, 2.5), matTrim);
    netTape.position.set(0, netBaseY + L.netH - 0.008 * S, 0);
    netGroup.add(netMesh, netTape);

    // ---- 4. Dual Hinged Folding Table Halves (leaf_l_pivot / leaf_r_pivot) ----
    const foldRad = foldAmount * (80 * Math.PI / 180);
    const hingeY = L.tableH - L.topThick;

    const buildTableHalf = (side) => {
        const sgn = side === 'l' ? 1 : -1;
        const limits = side === 'l' ? { z: [0, 82] } : { z: [-82, 0] };
        const pivot = markNamedPart(mountPivotAtLocal(`leaf_${side}_pivot`, trolleyGroup, [sgn * L.centerGap, hingeY, 0], {
            role: 'table_leaf_fold', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: limits, defaultOpenRatio: foldAmount
        }));
        const off = makeOffsetGroup(pivot, `leaf_${side}_fold_offset`, { rot: [0, 0, sgn * foldRad] });

        const topSlab = markNamedPart(makeMesh(`table_top_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.halfW, L.topThick, L.tableD, 0.010 * S, 2, L.smooth)), matSurface));
        topSlab.position.set(sgn * L.halfW * 0.5, L.topThick * 0.5, 0);
        off.add(topSlab);

        mountSurfaceDecal(`table_court_${side}`, topSlab, side === 'l' ? decalCourtL : decalCourtR, [L.halfW - 0.026 * S, L.tableD - 0.026 * S], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Perimeter steel apron rails under tabletop
        const apronY = -L.apronH * 0.5 + 0.008 * S;
        const apronOut = makeMesh(`apron_outer_${side}`, makeRoundedBox(0.032 * S, L.apronH, L.tableD - 0.06 * S, 0.007 * S, 1, 2.5), matFrame);
        apronOut.position.set(sgn * (L.halfW - 0.036 * S), apronY, 0);
        off.add(apronOut);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const apronSide = makeMesh(`apron_side_${side}_${zTag}`, makeRoundedBox(L.halfW - 0.04 * S, L.apronH, 0.032 * S, 0.007 * S, 1, 2.5), matFrame);
            apronSide.position.set(sgn * L.halfW * 0.5, apronY, sz * (L.tableD * 0.5 - 0.038 * S));
            const accentStripe = makeMesh(`apron_stripe_${side}_${zTag}`, makeRoundedBox(L.halfW * 0.42, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.5), matApronAccent);
            accentStripe.position.set(sgn * L.halfW * 0.52, apronY, sz * (L.tableD * 0.5 - 0.019 * S));
            const hingeKnuckle = makeMesh(`hinge_knuckle_${side}_${zTag}`, makeRoundedBox(0.056 * S, 0.042 * S, 0.056 * S, 0.010 * S, 1, 2.5), matChrome);
            hingeKnuckle.position.set(sgn * 0.018 * S, -0.022 * S, sz * (L.trolleyHalfZ - 0.05 * S));
            off.add(apronSide, accentStripe, hingeKnuckle);
        }

        // Outer folding U-leg assembly rigidly mounted to table half (clears floor cleanly when folded)
        const legX = sgn * (L.halfW - 0.22 * S);
        const legZSpan = L.tableD * 0.5 - 0.16 * S;
        const legH = hingeY - 0.032 * S;
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const legPost = markNamedPart(makeMesh(`outer_leg_${side}_${zTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.rLeg * 2, legH, L.rLeg * 2, 0.009 * S, 2, L.smooth)), matFrame));
            legPost.position.set(legX, -legH * 0.5 - 0.004 * S, sz * legZSpan);
            const levelFoot = makeMesh(`level_foot_${side}_${zTag}`, makeLatheProfile([
                [0, 0], [L.rLeg * 1.35, 0], [L.rLeg * 1.25, 0.022 * S], [L.rLeg * 0.72, 0.036 * S], [0, 0.036 * S]
            ], 10), matRubber);
            levelFoot.position.set(legX, -hingeY, sz * legZSpan);
            off.add(legPost, levelFoot);

            makeStrutBetween(`leg_brace_${side}_${zTag}`,
                [legX, -legH * 0.52, sz * legZSpan],
                [sgn * (L.halfW * 0.36), -0.022 * S, sz * legZSpan],
                0.013 * S, matChrome, { parent: off, embed: 0.014 * S }
            );
        }
        const legCrossbar = makeMesh(`outer_leg_crossbar_${side}`, makeRoundedBox(0.038 * S, 0.038 * S, legZSpan * 2, 0.008 * S, 1, 2.5), matFrame);
        legCrossbar.position.set(legX, -legH * 0.68, 0);
        off.add(legCrossbar);

        return { pivot, off };
    };

    const leafL = buildTableHalf('l');
    const leafR = buildTableHalf('r');

    // ---- 5. Optional Scoreboard, Side Paddle Caddy, Paddles & Match Ball ----
    const buildPaddle = (name, parent, pos, rot) => {
        const g = K.makeGroup(name);
        g.position.set(pos[0], pos[1], pos[2]);
        g.rotation.set(rot[0], rot[1], rot[2]);
        const blade = makeMesh(`${name}_blade`, makeRoundedBox(0.155 * S, 0.009 * S, 0.165 * S, 0.042 * S, 2, 2.2), matPaddleWood);
        const rubberTop = makeMesh(`${name}_rub_top`, makeRoundedBox(0.144 * S, 0.004 * S, 0.152 * S, 0.038 * S, 2, 2.2), matPaddleRed);
        rubberTop.position.set(0, 0.005 * S, 0);
        const rubberBot = makeMesh(`${name}_rub_bot`, makeRoundedBox(0.144 * S, 0.004 * S, 0.152 * S, 0.038 * S, 2, 2.2), matRubber);
        rubberBot.position.set(0, -0.005 * S, 0);
        const handle = makeMesh(`${name}_handle`, makeRoundedBox(0.032 * S, 0.022 * S, 0.105 * S, 0.008 * S, 2, 2.4), matPaddleWood);
        handle.position.set(0, 0, 0.12 * S);
        g.add(blade, rubberTop, rubberBot, handle);
        parent.add(g);
        return g;
    };

    if (hasScoreboard) {
        // Flip scoreboard mounted cleanly on a stationary bracket extending from the +Z net post
        const sbZ = L.tableD * 0.5 + L.netOverhang + 0.055 * S;
        const sbY = L.tableH + 0.02 * S;
        const sbBracket = makeMesh('scoreboard_bracket', makeRoundedBox(0.044 * S, 0.028 * S, 0.11 * S, 0.006 * S, 1, 2.5), matFrame);
        sbBracket.position.set(0, L.tableH - 0.012 * S, sbZ - 0.04 * S);
        const sbFrame = markNamedPart(makeMesh('scoreboard_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.15 * S, 0.044 * S, 0.010 * S, 2, L.smooth)), matFrame));
        sbFrame.position.set(0, sbY + 0.068 * S, sbZ);
        trolleyGroup.add(sbBracket, sbFrame);

        mountSurfaceDecal('scoreboard_face_f', sbFrame, decalScore, [0.24 * S, 0.115 * S], { face: '+z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('scoreboard_face_b', sbFrame, decalScore, [0.24 * S, 0.115 * S], { face: '-z', surfaceOffset: 0.0045 });

        for (let i = -1; i <= 1; i += 2) {
            const ring = makeMesh(`scoreboard_ring_${i > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.022 * S, 0.056 * S, 0.005 * S, 1, 2.5), matChrome);
            ring.position.set(i * 0.065 * S, sbY + 0.145 * S, sbZ);
            trolleyGroup.add(ring);
        }

        // Side paddle holster caddy on -Z rear trolley
        const caddy = markNamedPart(makeMesh('rear_paddle_caddy', makeRecessedPanel(0.32 * S, 0.14 * S, 0.09 * S, 0.016 * S, 0.11 * S, 0.006 * S, { upAxis: '+y' }), matFrame));
        caddy.position.set(0, beamY + 0.12 * S, -L.trolleyHalfZ - 0.03 * S);
        trolleyGroup.add(caddy);

        if (foldAmount <= 0.05) {
            buildPaddle('paddle_hero_l', leafL.off, [L.halfW * 0.62, L.topThick + 0.008 * S, 0.24 * S], [0, -0.45, 0]);
            buildPaddle('paddle_hero_r', leafR.off, [-L.halfW * 0.56, L.topThick + 0.008 * S, -0.20 * S], [0, 2.55, 0]);
            const matchBall = makeMesh('match_ball_top', ballGeo, matBall);
            matchBall.position.set(L.halfW * 0.34, L.topThick + L.rBall, -0.14 * S);
            leafL.off.add(matchBall);
        } else {
            buildPaddle('paddle_stowed_l', trolleyGroup, [0.06 * S, beamY + 0.21 * S, -L.trolleyHalfZ - 0.03 * S], [Math.PI * 0.5, 0, 0.08]);
            buildPaddle('paddle_stowed_r', trolleyGroup, [-0.06 * S, beamY + 0.21 * S, -L.trolleyHalfZ - 0.03 * S], [Math.PI * 0.5, 0, -0.08]);
        }
    }
    ballGeo.dispose();

    // ---- 6. Standard Sockets & Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', leafL.off, [L.halfW * 0.5, L.topThick, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', leafR.off, [-L.halfW * 0.5, L.topThick, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(trolleyGroup, { name: 'col_tt_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}