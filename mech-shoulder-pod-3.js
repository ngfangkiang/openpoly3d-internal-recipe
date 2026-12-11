// Asset: mech_shoulder_pod | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Articulated mech shoulder-mounted salvo missile pod with hinged blast door, hydraulic elevation piston & sensor radar.

export const meta = {
    id: 'mech_shoulder_pod',
    name: 'Mech Shoulder Missile Pod',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hinged_salvo_door', 'pipe_ports'],
    sceneTags: ['mech', 'mecha', 'shoulder_pod', 'missile_pod', 'weapon_pod', 'scifi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_cobalt', options: ['vanguard_cobalt', 'titan_olive', 'crimson_ace'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cellRows: { type: 'number', group: 'proportion', default: 2, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        hasSensorPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard 6-Cell Ready', values: { colorway: 'vanguard_cobalt', accentColor: '', cellRows: 2, openAmount: 0.75, hasSensorPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Compact Pod', values: { colorway: 'titan_olive', accentColor: '', cellRows: 2, openAmount: 0.0, hasSensorPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson 9-Cell Salvo', values: { colorway: 'crimson_ace', accentColor: '', cellRows: 3, openAmount: 1.0, hasSensorPod: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Target Lock', values: { colorway: 'vanguard_cobalt', accentColor: '#00E5FF', cellRows: 2, openAmount: 0.75, hasSensorPod: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Heavy 9-Cell No-Sensor', values: { colorway: 'titan_olive', accentColor: '#FF9E2C', cellRows: 3, openAmount: 0.5, hasSensorPod: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_assault_mech', 'mech_gatling_arm', 'homing_micro_missile', 'mech_hangar_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferHeroMechVehicleRoleProfile, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_cobalt', 'titan_olive', 'crimson_ace'], 'vanguard_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cellRows = clampInt(options.cellRows, 2, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
    const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cellRows, openAmount, hasSensorPod, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_cobalt: { armor: '#355D96', trim: '#DCE4EC', frame: '#363D47', chrome: '#B8C4D0', warhead: '#D9433E', glow: '#00E5FF', unit: 'UNIT-04' },
        titan_olive: { armor: '#4E5D47', trim: '#D4A24C', frame: '#32373E', chrome: '#AAB5C0', warhead: '#E27D32', glow: '#FF9E2C', unit: 'HVY-09' },
        crimson_ace: { armor: '#A8323E', trim: '#F2E8D5', frame: '#2E333C', chrome: '#C5CFD8', warhead: '#E8B838', glow: '#FF3B6B', unit: 'ACE-01' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hullH = (cellRows === 3 ? 0.66 : 0.48) * S;
    const bayH = hullH - 0.06 * S;
    const L = strictLayout({
        S,
        cellRows,
        baseW: 0.72 * S,
        baseH: 0.14 * S,
        baseD: 0.66 * S,
        slewY: 0.21 * S,
        rSlew: 0.25 * S,
        trunnionRelY: (cellRows === 3 ? 0.48 : 0.40) * S,
        trunnionZ: 0.02 * S,
        yokeHalfW: 0.41 * S,
        hullW: 0.68 * S,
        hullH,
        hullD: 0.68 * S,
        hullHalfW: 0.34 * S,
        hullHalfH: hullH * 0.5,
        hullHalfD: 0.34 * S,
        bayW: 0.58 * S,
        bayH,
        bayD: 0.16 * S,
        bayRecess: 0.11 * S,
        bayCenterZ: 0.38 * S,
        bayFrontZ: 0.46 * S,
        rearBayW: 0.48 * S,
        rearBayH: hullH * 0.64,
        rearBayD: 0.12 * S,
        rearRecess: 0.075 * S,
        rearBayCenterZ: -0.365 * S,
        lidThick: 0.042 * S,
        lidHingeY: bayH * 0.5 + 0.014 * S,
        lidHingeZ: 0.474 * S,
        rTube: 0.062 * S,
        rWarhead: 0.044 * S,
        sensorX: 0.44 * S,
        sensorY: hullH * 0.12,
        sensorZ: 0.06 * S,
        sensorTopY: hullH * 0.12 + 0.12 * S,
        rRadar: 0.095 * S
    });

    const matArmor = makeMat('mat_pod_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.32, hdrMetalness: 0.62,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.46
    });
    const matFrame = makeMat('mat_pod_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
    });
    const matChrome = makeMat('mat_pod_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRadar = makeMat('mat_pod_radar', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matWarhead = makeMat('mat_pod_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.32, metalness: 0.18, hdrMetalness: 0.40
    });
    const matRubber = makeMat('mat_pod_rubber', 'stone_mineral', {
        color: '#23272F', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_pod_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B32E';
        const stripeH = h * 0.16;
        ctx2d.fillRect(0, h - stripeH, w, stripeH);
        ctx2d.fillStyle = '#1E222A';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, h);
            ctx2d.lineTo(i * 64 + 32, h);
            ctx2d.lineTo(i * 64 + 54, h - stripeH);
            ctx2d.lineTo(i * 64 + 22, h - stripeH);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText(pal.unit, 26, h * 0.46, w - 52);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(26, h * 0.56, w * 0.42, 12);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('SALVO // ORD-M8', 26, h * 0.74, w - 52);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12 });

    const matTopWarning = makeCanvasDecal('mat_pod_top_warn', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B32E';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#E6B32E';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DANGER BACKBLAST', w * 0.5, h * 0.48, w - 44);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('NO STEP // LOCKED', w * 0.5, h * 0.76, w - 44);
    }, { width: 512, height: 192, roughness: 0.52, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_armor) matByName.mat_pod_armor.color.set(p.armor);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
        if (matByName.mat_pod_chrome) matByName.mat_pod_chrome.color.set(p.chrome);
        if (matByName.mat_pod_radar) matByName.mat_pod_radar.color.set(p.chrome);
        if (matByName.mat_pod_warhead) matByName.mat_pod_warhead.color.set(p.warhead);
        if (matByName.mat_pod_glow) {
            matByName.mat_pod_glow.color.set(g);
            setDayEmissive(matByName.mat_pod_glow, g, 0.32);
            setNightEmissive(matByName.mat_pod_glow, g, 1.55);
        }
    });

    // 1. Static Shoulder Hardpoint Base & Slew Ring
    const rubberPad = markNamedPart(makeMesh('pod_base_gasket', makeRoundedBox(L.baseW, 0.045 * S, L.baseD, 0.014 * S, 2, 2.4), matRubber));
    rubberPad.position.set(0, 0.0225 * S, 0);
    animGroup.add(rubberPad);

    const basePlinth = markNamedPart(makeMesh('pod_shoulder_clamp', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.04 * S, L.baseH - 0.03 * S, L.baseD - 0.04 * S, 0.022 * S, 2, 2.45)), matFrame));
    basePlinth.position.set(0, 0.04 * S + (L.baseH - 0.03 * S) * 0.5, 0);
    animGroup.add(basePlinth);

    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`pod_clamp_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.37), L.baseH + 0.004 * S, sz * (L.baseD * 0.35));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const slewRingGeo = makeLatheProfile([
        [0, 0], [L.rSlew, 0], [L.rSlew, 0.042 * S], [L.rSlew * 0.86, 0.056 * S],
        [L.rSlew * 0.86, 0.082 * S], [0, 0.082 * S]
    ], 16);
    const slewRing = markNamedPart(makeMesh('pod_slew_ring', slewRingGeo, matFrame));
    slewRing.position.set(0, L.baseH - 0.008 * S, 0);
    animGroup.add(slewRing);
    slewRingGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.028 * S], [0.052 * S, 0.028 * S],
        [0.052 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    const portFlange = markNamedPart(makeMesh('pod_power_port', portFlangeGeo, matChrome));
    portFlange.rotation.x = -Math.PI * 0.5;
    portFlange.position.set(0, L.baseH * 0.58, -L.baseD * 0.45);
    animGroup.add(portFlange);
    portFlangeGeo.dispose();

    // 2. Turret Yaw Gimbal Yoke
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const yokeDeck = markNamedPart(makeMesh('pod_yoke_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.06 * S, 0.075 * S, 0.34 * S, 0.018 * S, 2, 2.45)), matFrame));
    yokeDeck.position.set(0, 0.032 * S, 0);
    turretYawPivot.add(yokeDeck);

    const cheekH = L.trunnionRelY + 0.06 * S;
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, cheekH, 0.22 * S, 0.016 * S, 2, 2.45));
    const trunnionCapGeo = makeLatheProfile([[0, 0], [0.078 * S, 0], [0.078 * S, 0.026 * S], [0.052 * S, 0.042 * S], [0, 0.042 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`pod_yoke_cheek_${tag}`, cheekGeo, matFrame));
        cheek.position.set(sgn * L.yokeHalfW, cheekH * 0.5 + 0.02 * S, L.trunnionZ);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`pod_trunnion_cap_${tag}`, trunnionCapGeo, matChrome);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.026 * S), L.trunnionRelY, L.trunnionZ);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    const rearPistonBracket = makeMesh('pod_piston_lug_base', makeRoundedBox(0.14 * S, 0.08 * S, 0.12 * S, 0.014 * S, 2, 2.4), matFrame);
    rearPistonBracket.position.set(0, 0.06 * S, -0.18 * S);
    turretYawPivot.add(rearPistonBracket);

    // 3. Elevating Missile Pod Housing
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionRelY, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 12] }
    }));

    const trunnionAxle = makeMesh('pod_trunnion_axle', makeStrutBetween('pod_axle_tmp', [-L.yokeHalfW + 0.02 * S, 0, 0], [L.yokeHalfW - 0.02 * S, 0, 0], 0.042 * S, matChrome, { embed: 0.02 * S, radialSeg: 10 }).geometry, matChrome);
    barrelPitchPivot.add(trunnionAxle);

    const podHull = markNamedPart(makeMesh('pod_main_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.036 * S, 2, 2.38)), matArmor));
    barrelPitchPivot.add(podHull);

    // Top-down detail: stepped top armor cowling + twin lifting handles + warning decal
    const topCowl = markNamedPart(makeMesh('pod_top_cowl', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW - 0.10 * S, 0.048 * S, L.hullD - 0.14 * S, 0.014 * S, 2, 2.4)), matTrim));
    topCowl.position.set(0, L.hullHalfH + 0.018 * S, -0.02 * S);
    barrelPitchPivot.add(topCowl);

    mountSurfaceDecal('pod_top_warning_decal', topCowl, matTopWarning, [0.42 * S, 0.16 * S], {
        face: '+y', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: barrelPitchPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lugGeo = makeTaperedTube([
            [sgn * 0.21 * S, L.hullHalfH + 0.03 * S, -0.20 * S],
            [sgn * 0.21 * S, L.hullHalfH + 0.095 * S, -0.17 * S],
            [sgn * 0.21 * S, L.hullHalfH + 0.095 * S, 0.09 * S],
            [sgn * 0.21 * S, L.hullHalfH + 0.03 * S, 0.12 * S]
        ], 0.014 * S, 12, 8);
        barrelPitchPivot.add(makeMesh(`pod_lift_handle_${tag}`, lugGeo, matChrome));
    }

    // Flank armor plates + tactical unit stencils
    const flankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.hullH * 0.72, L.hullD * 0.76, 0.012 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flank = markNamedPart(makeMesh(`pod_flank_plate_${tag}`, flankGeo, matArmor));
        flank.position.set(sgn * (L.hullHalfW + 0.012 * S), 0, -0.02 * S);
        barrelPitchPivot.add(flank);
        mountSurfaceDecal(`pod_unit_stencil_${tag}`, flank, matStencil, [0.36 * S, 0.18 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: barrelPitchPivot
        });
    }
    flankGeo.dispose();

    // Front recessed missile launcher bay & individual warheads
    const frontBayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.038 * S, L.bayRecess, 0.012 * S, { upAxis: '+z' });
    const frontBay = markNamedPart(makeMesh('pod_launcher_bay', frontBayGeo, matFrame));
    frontBay.position.set(0, 0, L.bayCenterZ);
    barrelPitchPivot.add(frontBay);

    const tubeGeo = makeLatheProfile([
        [0, 0], [L.rTube, 0], [L.rTube, 0.075 * S], [L.rTube * 0.84, 0.075 * S],
        [L.rTube * 0.84, 0.015 * S], [0, 0.015 * S]
    ], 12);
    const warheadGeo = makeLatheProfile([
        [0, 0], [L.rWarhead, 0], [L.rWarhead, 0.048 * S], [L.rWarhead * 0.74, 0.088 * S],
        [L.rWarhead * 0.28, 0.118 * S], [0, 0.128 * S]
    ], 12);

    const colSpacing = 0.165 * S;
    const rowSpacing = (L.bayH - 0.11 * S) / Math.max(1, L.cellRows);
    const tubeBackZ = L.bayCenterZ + L.bayD * 0.5 - L.bayRecess - 0.008 * S;
    for (let r = 0; r < L.cellRows; r++) {
        const cy = (r - (L.cellRows - 1) * 0.5) * rowSpacing;
        for (let c = 0; c < 3; c++) {
            const cx = (c - 1) * colSpacing;
            const tube = makeMesh(`pod_launch_tube_${r + 1}_${c + 1}`, tubeGeo, matChrome);
            tube.rotation.x = Math.PI * 0.5;
            tube.position.set(cx, cy, tubeBackZ);
            barrelPitchPivot.add(tube);

            const warhead = makeMesh(`pod_missile_warhead_${r + 1}_${c + 1}`, warheadGeo, matWarhead);
            warhead.rotation.x = Math.PI * 0.5;
            warhead.position.set(cx, cy, tubeBackZ + 0.004 * S);
            barrelPitchPivot.add(warhead);
        }
    }
    tubeGeo.dispose();
    warheadGeo.dispose();

    // Status LED bar above launcher brow
    const statusBar = makeMesh('pod_ammo_status_led', makeRoundedBox(0.24 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5), matGlow, false);
    statusBar.position.set(-0.12 * S, L.hullHalfH - 0.016 * S, L.bayFrontZ - 0.028 * S);
    barrelPitchPivot.add(statusBar);

    // Back-3/4 Polish: recessed backblast exhaust shroud + louvers + heat-sink fins
    const rearBayGeo = makeRecessedPanel(L.rearBayW, L.rearBayH, L.rearBayD, 0.036 * S, L.rearRecess, 0.010 * S, { upAxis: '-z' });
    const rearBay = markNamedPart(makeMesh('pod_exhaust_shroud', rearBayGeo, matFrame));
    rearBay.position.set(0, 0.01 * S, L.rearBayCenterZ);
    barrelPitchPivot.add(rearBay);

    const louverGeo = makeRoundedBox(L.rearBayW - 0.09 * S, 0.022 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    const louverCount = L.cellRows + 1;
    for (let i = 0; i < louverCount; i++) {
        const ly = (i - (louverCount - 1) * 0.5) * (L.rearBayH * 0.65 / Math.max(1, louverCount - 1));
        const louver = makeMesh(`pod_exhaust_louver_${i + 1}`, louverGeo, matChrome);
        louver.position.set(0, 0.01 * S + ly, L.rearBayCenterZ - 0.026 * S);
        louver.rotation.x = 0.32;
        barrelPitchPivot.add(louver);
    }
    louverGeo.dispose();

    const heatFinGeo = makeRoundedBox(0.026 * S, L.hullH * 0.56, 0.08 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`pod_rear_heatsink_${sgn > 0 ? 'l' : 'r'}`, heatFinGeo, matFrame);
        fin.position.set(sgn * (L.rearBayW * 0.5 + 0.038 * S), 0.01 * S, -L.hullHalfD - 0.024 * S);
        barrelPitchPivot.add(fin);
    }
    heatFinGeo.dispose();

    const rearBeacon = makeMesh('pod_rear_status_led', makeRoundedBox(0.14 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.5), matGlow, false);
    rearBeacon.position.set(0, L.hullHalfH - 0.04 * S, -L.hullHalfD - 0.016 * S);
    barrelPitchPivot.add(rearBeacon);

    // 4. Hinged Armored Salvo Blast Door (Zeroed Rest Pose via makeOffsetGroup)
    const podLidPivot = markNamedPart(mountPivotAtLocal('pod_lid_pivot', barrelPitchPivot, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'hinge_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-115, 0] }, defaultOpenRatio: openAmount
    }));
    const podLidOffset = makeOffsetGroup(podLidPivot, 'pod_lid_offset', { rot: [-openAmount * (105 * Math.PI / 180), 0, 0] });

    const doorPanel = markNamedPart(makeMesh('pod_salvo_door', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.02 * S, L.bayH + 0.015 * S, L.lidThick, 0.014 * S, 2, 2.45)), matTrim));
    doorPanel.position.set(0, -(L.bayH * 0.5 + 0.012 * S), L.lidThick * 0.35);
    podLidOffset.add(doorPanel);

    const doorRib = makeMesh('pod_door_rib', makeRoundedBox(L.bayW * 0.72, 0.055 * S, 0.026 * S, 0.008 * S, 1, 2.5), matArmor);
    doorRib.position.set(0, -(L.bayH * 0.5 + 0.012 * S), L.lidThick * 0.78);
    podLidOffset.add(doorRib);

    const knuckleGeo = makeLatheProfile([[0, -0.032 * S], [0.024 * S, -0.032 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]], 10);
    for (const sgn of [-1, 1]) {
        const kn = makeMesh(`pod_door_hinge_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matChrome);
        kn.rotation.z = Math.PI * 0.5;
        kn.position.set(sgn * (L.bayW * 0.34), 0, -0.006 * S);
        podLidOffset.add(kn);
    }
    knuckleGeo.dispose();

    // 5. Coupled Hydraulic Elevation Piston (Turret Yoke -> Pod Housing)
    buildTelescopingPiston(
        'pod_elev_piston',
        turretYawPivot, [0, 0.08 * S, -0.18 * S],
        barrelPitchPivot, [0, -L.hullHalfH + 0.02 * S, -0.22 * S],
        [0.030 * S, 0.017 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.022 * S, maxStrokeRatio: 0.45 }
    );

    // 6. Asymmetric Side Targeting Sensor Pod & Spinning Radar (Structure Knob)
    if (hasSensorPod) {
        makeStrutBetween('pod_sensor_arm_top', [L.hullHalfW - 0.02 * S, L.sensorY + 0.05 * S, L.sensorZ], [L.sensorX - 0.03 * S, L.sensorY + 0.05 * S, L.sensorZ], 0.022 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: barrelPitchPivot });
        makeStrutBetween('pod_sensor_arm_bot', [L.hullHalfW - 0.02 * S, L.sensorY - 0.05 * S, L.sensorZ], [L.sensorX - 0.03 * S, L.sensorY - 0.05 * S, L.sensorZ], 0.022 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: barrelPitchPivot });

        const sensorBody = markNamedPart(makeMesh('pod_sensor_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.28 * S, 0.022 * S, 2, 2.45)), matArmor));
        sensorBody.position.set(L.sensorX, L.sensorY, L.sensorZ);
        barrelPitchPivot.add(sensorBody);

        const opticBezel = makeMesh('pod_optic_bezel', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0.044 * S, 0.044 * S], [0, 0.044 * S]], 14), matFrame);
        opticBezel.rotation.x = Math.PI * 0.5;
        opticBezel.position.set(L.sensorX, L.sensorY + 0.02 * S, L.sensorZ + 0.132 * S);
        barrelPitchPivot.add(opticBezel);

        const opticCore = makeMesh('pod_optic_emitter', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
        opticCore.position.set(L.sensorX, L.sensorY + 0.02 * S, L.sensorZ + 0.156 * S);
        barrelPitchPivot.add(opticCore);

        const opticLens = makeMesh('pod_optic_lens', new THREE.SphereGeometry(0.044 * S, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), matGlass, false);
        opticLens.rotation.x = Math.PI * 0.5;
        opticLens.position.set(L.sensorX, L.sensorY + 0.02 * S, L.sensorZ + 0.162 * S);
        barrelPitchPivot.add(opticLens);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', barrelPitchPivot, [L.sensorX, L.sensorTopY, L.sensorZ - 0.02 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const radarMast = makeMesh('pod_radar_spindle', makeLatheProfile([[0, -0.02 * S], [0.028 * S, -0.02 * S], [0.028 * S, 0.055 * S], [0, 0.055 * S]], 10), matRadar);
        const radarBar = makeMesh('pod_radar_scanner', bakeConvexEdgeHighlight(makeRoundedBox(L.rRadar * 2.1, 0.036 * S, 0.048 * S, 0.010 * S, 2, 2.5)), matRadar);
        radarBar.position.set(0, 0.062 * S, 0);
        rotorPivot.add(radarMast, radarBar);

        const whipGeo = makeTaperedTube([[0, 0, 0], [0.02 * S, 0.24 * S, -0.05 * S]], [0.008 * S, 0.0025 * S], 8, 6);
        const whip = makeMesh('pod_comms_antenna', whipGeo, matChrome);
        whip.position.set(L.sensorX + 0.04 * S, L.sensorY + 0.09 * S, L.sensorZ - 0.10 * S);
        barrelPitchPivot.add(whip);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0, L.bayFrontZ + 0.025 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx', barrelPitchPivot, [0, 0.01 * S, L.rearBayCenterZ - L.rearBayD * 0.5 - 0.015 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('port_a', animGroup, [0, L.baseH * 0.58, -L.baseD * 0.45 - 0.11 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_mech_pod_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(barrelPitchPivot, { name: 'col_mech_pod_housing', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}