// Asset: crew_sleep_pod | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated crew hibernation sleep pod with hinged panoramic canopy, sliding gear drawer, and life-support pack.

export const meta = {
    id: 'crew_sleep_pod',
    name: 'Crew Sleep Pod',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleep_capsule', 'openable_canopy', 'openable_drawer', 'surface_placement'],
    sceneTags: ['sleep_pod', 'crew_quarters', 'scifi', 'bed', 'capsule', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'cobalt_fleet', 'amber_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podLength: { type: 'number', group: 'proportion', default: 2.10, min: 1.85, max: 2.35, step: 0.10 },
        hasLifeSupportPack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Pod', values: { colorway: 'orbital_white', accentColor: '', podLength: 2.10, hasLifeSupportPack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Crew Bunk', values: { colorway: 'cobalt_fleet', accentColor: '', podLength: 1.85, hasLifeSupportPack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Extended Open Capsule', values: { colorway: 'amber_industrial', accentColor: '', podLength: 2.35, hasLifeSupportPack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Hibernation Cycle', values: { colorway: 'orbital_white', accentColor: '#00E5FF', podLength: 2.15, hasLifeSupportPack: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Fleet Sleeper', values: { colorway: 'cobalt_fleet', accentColor: '#FF9E2C', podLength: 2.05, hasLifeSupportPack: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_cryo_console', 'crew_locker_bay', 'medbay_diagnostic_cart', 'zero_g_workbench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'cobalt_fleet', 'amber_industrial'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podLength = clamp(options.podLength, 1.85, 2.35, 2.10);
    const hasLifeSupportPack = options.hasLifeSupportPack !== undefined ? Boolean(options.hasLifeSupportPack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, podLength, hasLifeSupportPack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#E8EEF4', frame: '#363E4A', metal: '#B8C4D0', fabric: '#D8E0E8',
            blanket: '#2F6FD6', tank: '#DDE6EE', glass: '#8FD3F4', glow: '#00E5FF'
        },
        cobalt_fleet: {
            hull: '#385C8E', frame: '#27303C', metal: '#C6CFD8', fabric: '#CFD8E2',
            blanket: '#C93B4B', tank: '#526A84', glass: '#9CE0FF', glow: '#FF9E2C'
        },
        amber_industrial: {
            hull: '#D49438', frame: '#2D323A', metal: '#B4BCC6', fabric: '#CFC8BC',
            blanket: '#3B6E5C', tank: '#C87E2A', glass: '#A2D8E8', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const podW = podLength * S;
    const podD = 1.02 * S;
    const footH = 0.09 * S;
    const skirtH = 0.25 * S;
    const tubH = 0.16 * S;
    const wallT = 0.055 * S;
    const rimY = footH + skirtH + tubH - 0.015 * S;
    const lidDepth = podD - 0.06 * S;
    const hingeZ = -podD * 0.5 + 0.03 * S;
    const canopyH = 0.58 * S;
    const drawerW = Math.min(podW * 0.44, 0.88 * S);
    const drawerH = 0.155 * S;
    const drawerD = 0.52 * S;
    const drawerStroke = 0.34 * S;

    const L = strictLayout({
        S, podW, podD, footH, skirtH, tubH, wallT, rimY,
        lidW: podW - 0.04 * S, lidDepth, hingeZ, canopyH,
        mattressTopY: footH + skirtH + 0.125 * S,
        drawerW, drawerH, drawerD, drawerStroke,
        drawerY: footH + skirtH * 0.48,
        drawerX: -podW * 0.12,
        rTank: 0.072 * S, rHinge: 0.028 * S, rGauge: 0.044 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45),
        hasLifeSupportPack
    });

    const matHull = makeMat('mat_pod_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.06,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_pod_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.18,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_pod_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTank = makeMat('mat_pod_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.48
    });
    const matFabric = makeMat('mat_pod_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matBlanket = makeMat('mat_pod_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_pod_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matVitalsDecal = makeCanvasDecal('mat_vitals_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1722';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A54';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('POD-04 // CRYO STANDBY', 26, 52, w - 52);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(26, 130);
        ctx.lineTo(120, 130);
        ctx.lineTo(146, 86);
        ctx.lineTo(172, 162);
        ctx.lineTo(198, 114);
        ctx.lineTo(222, 130);
        ctx.lineTo(320, 130);
        ctx.stroke();
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('O2 98.4%', 344, 112, 145);
        ctx.fillText('21.2 C', 344, 150, 145);
        ctx.fillStyle = '#193044';
        ctx.fillRect(26, 192, w - 52, 28);
        ctx.fillStyle = '#22D3EE';
        ctx.fillRect(26, 192, (w - 52) * 0.72, 28);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.06,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#EEF3F7';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2E343E';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#C93B4B' : '#2E343E';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.68, cy + Math.sin(ang) * rad * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.88, cy + Math.sin(ang) * rad * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.55, cy - rad * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#2E343E';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.56, rad * 0.9);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
        if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
        if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
        if (matByName.mat_pod_tank) matByName.mat_pod_tank.color.set(p.tank);
        if (matByName.mat_pod_fabric) matByName.mat_pod_fabric.color.set(p.fabric);
        if (matByName.mat_pod_blanket) matByName.mat_pod_blanket.color.set(p.blanket);
        if (matByName.mat_pod_glass) matByName.mat_pod_glass.color.set(p.glass);
        if (matByName.mat_pod_glow) {
            matByName.mat_pod_glow.color.set(g);
            setDayEmissive(matByName.mat_pod_glow, g, 0.28);
            setNightEmissive(matByName.mat_pod_glow, g, 1.55);
        }
        if (matByName.mat_vitals_decal) {
            setDayEmissive(matByName.mat_vitals_decal, g, 0.35);
            setNightEmissive(matByName.mat_vitals_decal, g, 1.15);
        }
    });

    // 1. Plinth Cradle & Splayed Shock-Absorber Feet
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.footH, 0.18 * S, 0.018 * S, 2, L.smooth));
    const padGeo = makeRoundedBox(0.26 * S, 0.022 * S, 0.20 * S, 0.008 * S, 1, 2.5);
    const footX = L.podW * 0.37;
    const footZ = L.podD * 0.34;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`pod_foot_${tag}`, footGeo, matFrame));
            foot.position.set(sx * footX, L.footH * 0.5 + 0.012 * S, sz * footZ);
            const pad = makeMesh(`pod_foot_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * footX, 0.011 * S, sz * footZ);
            animGroup.add(foot, pad);
        }
        makeStrutBetween(
            `pod_end_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * footX, L.footH * 0.55, -footZ],
            [sx * footX, L.footH * 0.55, footZ],
            0.022 * S, matMetal, { parent: animGroup, embed: 0.02 * S }
        );
    }
    footGeo.dispose();
    padGeo.dispose();

    const subRailGeo = makeRoundedBox(L.podW * 0.86, 0.048 * S, L.podD * 0.72, 0.014 * S, 2, L.smooth);
    const subRail = makeMesh('pod_subframe_plinth', subRailGeo, matFrame);
    subRail.position.set(0, L.footH + 0.01 * S, 0);
    animGroup.add(subRail);

    // 2. Lower Chassis Skirt, Recessed Drawer Bay & Detailed Rear Service Bulkhead
    const skirtY = L.footH + L.skirtH * 0.5;
    const skirtBody = markNamedPart(makeMesh(
        'pod_lower_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podW - 0.04 * S, L.skirtH, L.podD - 0.06 * S, 0.032 * S, 2, L.smooth)),
        matFrame
    ));
    skirtBody.position.set(0, skirtY, 0);
    animGroup.add(skirtBody);

    const drawerBayFrame = makeMesh(
        'pod_drawer_bay_recess',
        makeRecessedPanel(L.drawerW + 0.06 * S, L.drawerH + 0.04 * S, 0.06 * S, 0.024 * S, 0.045 * S, 0.008 * S, { upAxis: '+z' }),
        matHull
    );
    drawerBayFrame.position.set(L.drawerX, L.drawerY, L.podD * 0.5 - 0.042 * S);
    animGroup.add(drawerBayFrame);

    // Rear -Z service panel, cooling louvers, junction box & coolant ports
    const rearPanelW = L.podW * 0.58;
    const rearPanelH = L.skirtH * 0.78;
    const rearServiceBay = markNamedPart(makeMesh(
        'pod_rear_service_bay',
        makeRecessedPanel(rearPanelW, rearPanelH, 0.045 * S, 0.024 * S, 0.028 * S, 0.008 * S, { upAxis: '-z' }),
        matHull
    ));
    rearServiceBay.position.set(-0.08 * S, skirtY, -L.podD * 0.5 + 0.018 * S);
    animGroup.add(rearServiceBay);

    const louverGeo = makeRoundedBox(rearPanelW * 0.54, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`pod_rear_louver_${i + 1}`, louverGeo, matFrame);
        louver.position.set(-0.22 * S, skirtY - 0.048 * S + i * 0.032 * S, -L.podD * 0.5 + 0.004 * S);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const rearJBox = makeMesh('pod_rear_junction_box', makeRoundedBox(0.24 * S, 0.14 * S, 0.055 * S, 0.012 * S, 2, 2.5), matFrame);
    rearJBox.position.set(L.podW * 0.30, skirtY, -L.podD * 0.5 + 0.010 * S);
    animGroup.add(rearJBox);

    const portGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.036 * S], [0.016 * S, 0.046 * S], [0, 0.046 * S]], 10);
    for (const [idx, ox] of [-0.05 * S, 0.05 * S].entries()) {
        const port = makeMesh(`pod_rear_port_${idx + 1}`, portGeo, matMetal);
        port.rotation.x = -Math.PI * 0.5;
        port.position.set(L.podW * 0.30 + ox, skirtY - 0.01 * S, -L.podD * 0.5 - 0.012 * S);
        animGroup.add(port);
    }
    portGeo.dispose();

    const rearCableGeo = makeTaperedTube([
        [L.podW * 0.30 - 0.05 * S, skirtY - 0.01 * S, -L.podD * 0.5 - 0.042 * S],
        [L.podW * 0.16, skirtY - 0.06 * S, -L.podD * 0.5 - 0.065 * S],
        [L.podW * 0.04, skirtY - 0.02 * S, -L.podD * 0.5 - 0.012 * S]
    ], 0.013 * S, 12, 8);
    const rearCable = makeMesh('pod_rear_umbilical', rearCableGeo, matRubber);
    animGroup.add(rearCable);

    // 3. Upper Recessed Bunk Tub & Ergonomic Interior
    const tubY = L.footH + L.skirtH + L.tubH * 0.5 - 0.015 * S;
    const bunkTub = markNamedPart(makeMesh(
        'pod_bunk_tub',
        makeRecessedPanel(L.podW, L.tubH, L.podD, L.wallT, L.tubH * 0.78, 0.016 * S, { upAxis: '+y' }),
        matHull
    ));
    bunkTub.position.set(0, tubY, 0);
    animGroup.add(bunkTub);

    const gasketStrip = makeMesh(
        'pod_rim_gasket',
        makeRecessedPanel(L.podW - 0.012 * S, 0.022 * S, L.podD - 0.012 * S, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }),
        matRubber
    );
    gasketStrip.position.set(0, L.rimY - 0.004 * S, 0);
    animGroup.add(gasketStrip);

    // Side safety grab rails along outer +Z and -Z rim shoulders
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        makeStrutBetween(
            `pod_grab_rail_${tag}`,
            [-L.podW * 0.32, L.rimY - 0.045 * S, sz * (L.podD * 0.5 + 0.018 * S)],
            [L.podW * 0.32, L.rimY - 0.045 * S, sz * (L.podD * 0.5 + 0.018 * S)],
            0.011 * S, matMetal, { parent: animGroup }
        );
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `pod_grab_post_${tag}_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.podW * 0.30, L.rimY - 0.045 * S, sz * (L.podD * 0.5 - 0.015 * S)],
                [sx * L.podW * 0.30, L.rimY - 0.045 * S, sz * (L.podD * 0.5 + 0.018 * S)],
                0.010 * S, matMetal, { parent: animGroup }
            );
        }
    }

    const innerW = L.podW - L.wallT * 2.2;
    const innerD = L.podD - L.wallT * 2.2;
    const mattressH = 0.105 * S;
    const mattress = markNamedPart(makeMesh(
        'pod_mattress',
        makeRoundedBox(innerW, mattressH, innerD, 0.040 * S, 3, 2.2),
        matFabric
    ));
    mattress.position.set(0, L.mattressTopY - mattressH * 0.5, 0);
    animGroup.add(mattress);

    const pillow = markNamedPart(makeMesh(
        'pod_pillow',
        makeRoundedBox(0.32 * S, 0.095 * S, innerD * 0.68, 0.042 * S, 3, 2.15),
        matFabric
    ));
    pillow.position.set(innerW * 0.5 - 0.20 * S, L.mattressTopY + 0.038 * S, 0);
    pillow.rotation.set(0, 0.04, 0.16);
    animGroup.add(pillow);

    const blanket = markNamedPart(makeMesh(
        'pod_thermal_blanket',
        makeRoundedBox(innerW * 0.56, 0.042 * S, innerD * 0.94, 0.018 * S, 2, 2.2),
        matBlanket
    ));
    blanket.position.set(-innerW * 0.21, L.mattressTopY + 0.016 * S, 0);
    animGroup.add(blanket);

    const headPad = makeMesh(
        'pod_headboard_pad',
        makeRoundedBox(0.055 * S, 0.14 * S, innerD * 0.78, 0.018 * S, 2, 2.3),
        matBlanket
    );
    headPad.position.set(innerW * 0.5 - 0.018 * S, L.mattressTopY + 0.075 * S, 0);
    animGroup.add(headPad);

    const readingBar = makeMesh(
        'pod_interior_reading_light',
        makeRoundedBox(0.018 * S, 0.022 * S, innerD * 0.54, 0.006 * S, 1, 2.5),
        matGlow, false
    );
    readingBar.position.set(innerW * 0.5 - 0.048 * S, L.mattressTopY + 0.12 * S, 0);
    animGroup.add(readingBar);

    // 4. Front Vitals Telemetry Console (+X side of +Z face)
    const consoleHousing = markNamedPart(makeMesh(
        'pod_vitals_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.08 * S, 0.016 * S, 2, L.smooth)),
        matFrame
    ));
    consoleHousing.position.set(L.podW * 0.30, L.drawerY + 0.015 * S, L.podD * 0.5 - 0.004 * S);
    consoleHousing.rotation.x = -0.18;
    animGroup.add(consoleHousing);
    mountSurfaceDecal('pod_vitals_screen', consoleHousing, matVitalsDecal, [0.26 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 5. Under-Bunk Sliding Gear Drawer (prismatic_slide along +Z)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [L.drawerX, L.drawerY, L.podD * 0.5 - 0.03 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_gear_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'pod_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'pod_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.028 * S, 0.010 * S, 2, L.smooth)),
        matHull
    );
    drawerFront.position.set(0, 0, 0.010 * S);

    const drawerHandle = makeMesh(
        'pod_drawer_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.022 * S, 0.020 * S, 0.007 * S, 1, 2.6)),
        matMetal
    );
    drawerHandle.position.set(0, 0.01 * S, 0.044 * S);
    drawerOff.add(drawerBox, drawerFront, drawerHandle);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `pod_drawer_handle_post_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.075 * S, 0.01 * S, 0.018 * S],
            [sx * 0.075 * S, 0.01 * S, 0.044 * S],
            0.009 * S, matMetal, { parent: drawerOff }
        );
    }

    const gearPouchA = makeMesh('pod_drawer_pouch_a', makeRoundedBox(0.22 * S, 0.068 * S, 0.18 * S, 0.020 * S, 2, 2.2), matBlanket);
    gearPouchA.position.set(-0.14 * S, -0.012 * S, -0.18 * S);
    gearPouchA.rotation.y = 0.08;
    const gearPouchB = makeMesh('pod_drawer_pouch_b', makeRoundedBox(0.18 * S, 0.062 * S, 0.24 * S, 0.018 * S, 2, 2.2), matTank);
    gearPouchB.position.set(0.14 * S, -0.015 * S, -0.22 * S);
    gearPouchB.rotation.y = -0.05;
    drawerOff.add(gearPouchA, gearPouchB);

    // 6. Hinged Panoramic Canopy Hatch (lid_pivot at upper-rear rim, opens -X upward)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, L.hingeZ], {
        role: 'canopy_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-72, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOpenRad = -openAmount * (68 * Math.PI / 180);
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [lidOpenRad, 0, 0] });

    // 2D Canopy Cross-Section Profile (axis: 'x' maps [u, v] -> local [+Z, +Y])
    const archPts = [];
    const arcSegs = 12;
    for (let i = 0; i <= arcSegs; i++) {
        const t = i / arcSegs;
        const u = t * L.lidDepth;
        const v = L.canopyH * Math.sin(Math.pow(t, 0.72) * Math.PI * 0.92);
        archPts.push([u, Math.max(0.012 * S, v)]);
    }
    archPts.push([L.lidDepth, 0], [0, 0]);

    const endArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.075 * S, 0.016 * S, {
        axis: 'x', bevelSegments: 2, smoothBevel: true
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arch = markNamedPart(makeMesh(`pod_canopy_arch_${tag}`, endArchGeo, matHull));
        arch.position.set(sgn * (L.lidW * 0.5 - 0.038 * S), 0, 0);
        lidOff.add(arch);
    }
    endArchGeo.dispose();

    // Solid Rear-Top Canopy Spine Fairing (t in [0.0, 0.34])
    const spinePts = [];
    for (let i = 0; i <= 6; i++) {
        const t = (i / 6) * 0.34;
        const u = t * L.lidDepth;
        const v = L.canopyH * Math.sin(Math.pow(t, 0.72) * Math.PI * 0.92) + 0.012 * S;
        spinePts.push([u, v]);
    }
    for (let i = 6; i >= 0; i--) {
        const t = (i / 6) * 0.34;
        const u = t * L.lidDepth;
        const v = Math.max(0, L.canopyH * Math.sin(Math.pow(t, 0.72) * Math.PI * 0.92) - 0.042 * S);
        spinePts.push([u, v]);
    }
    const spineSpan = L.lidW - 0.08 * S;
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, spineSpan, 0.012 * S, {
        axis: 'x', bevelSegments: 2, smoothBevel: true
    }));
    const canopySpine = markNamedPart(makeMesh('pod_canopy_spine', spineGeo, matHull));
    lidOff.add(canopySpine);

    // Curved Panoramic Tinted Glass Viewport (t in [0.30, 0.94])
    const glassOuter = [];
    const glassInner = [];
    const glassThick = 0.018 * S;
    for (let i = 0; i <= 10; i++) {
        const t = 0.30 + (i / 10) * 0.64;
        const u = t * L.lidDepth;
        const v = L.canopyH * Math.sin(Math.pow(t, 0.72) * Math.PI * 0.92) - 0.008 * S;
        glassOuter.push([u, v]);
        glassInner.push([u - glassThick * 0.55, Math.max(0.012 * S, v - glassThick)]);
    }
    const glassPts = [...glassOuter, ...glassInner.reverse()];
    const glassSpan = L.lidW - 0.10 * S;
    const glassGeo = makeBeveledExtrude(glassPts, glassSpan, 0.004 * S, { axis: 'x', bevelSegments: 1 });
    const canopyGlass = markNamedPart(makeMesh('pod_canopy_glass', glassGeo, matGlass, false));
    lidOff.add(canopyGlass);

    // Central Structural Arch Rib & Front Latch Sill
    const ribPts = [];
    for (let i = 0; i <= 8; i++) {
        const t = 0.28 + (i / 8) * 0.68;
        const u = t * L.lidDepth;
        const v = L.canopyH * Math.sin(Math.pow(t, 0.72) * Math.PI * 0.92) + 0.010 * S;
        ribPts.push([0, v, u]);
    }
    const centerRib = makeMesh('pod_canopy_center_rib', makeTaperedTube(ribPts, 0.022 * S, 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matFrame);
    lidOff.add(centerRib);

    const frontSill = markNamedPart(makeMesh(
        'pod_canopy_front_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lidW - 0.06 * S, 0.072 * S, 0.088 * S, 0.016 * S, 2, L.smooth)),
        matFrame
    ));
    frontSill.position.set(0, 0.036 * S, L.lidDepth - 0.034 * S);
    lidOff.add(frontSill);

    const latchHandle = makeMesh(
        'pod_canopy_latch_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.026 * S, 0.028 * S, 0.008 * S, 1, 2.6)),
        matMetal
    );
    latchHandle.position.set(0, 0.042 * S, L.lidDepth + 0.026 * S);
    lidOff.add(latchHandle);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`pod_latch_post_${tag}`, [sx * 0.095 * S, 0.042 * S, L.lidDepth - 0.005 * S], [sx * 0.095 * S, 0.042 * S, L.lidDepth + 0.026 * S], 0.010 * S, matMetal, { parent: lidOff });
        const clasp = makeMesh(`pod_canopy_clasp_${tag}`, makeRoundedBox(0.062 * S, 0.052 * S, 0.032 * S, 0.008 * S, 1, 2.5), matMetal);
        clasp.position.set(sx * (L.lidW * 0.34), 0.022 * S, L.lidDepth + 0.012 * S);
        lidOff.add(clasp);
    }

    // Top Dorsal Status Light Strip on Rear Canopy Spine
    const dorsalLight = makeMesh('pod_canopy_status_bar', makeRoundedBox(0.34 * S, 0.018 * S, 0.032 * S, 0.006 * S, 1, 2.5), matGlow, false);
    dorsalLight.position.set(0, L.canopyH * 0.88, L.lidDepth * 0.24);
    lidOff.add(dorsalLight);

    // 7. Twin Rear Hinge Knuckles & Coupled Hydraulic Gas Struts
    const hingeBarrelGeo = makeLatheProfile([[0, -0.075 * S], [L.rHinge, -0.075 * S], [L.rHinge, 0.075 * S], [0, 0.075 * S]], 10);
    const hingeBracketGeo = makeRoundedBox(0.11 * S, 0.075 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * (L.podW * 0.31);
        const barrel = makeMesh(`pod_hinge_barrel_${tag}`, hingeBarrelGeo, matMetal);
        barrel.rotation.z = Math.PI * 0.5;
        barrel.position.set(hx, L.rimY, L.hingeZ - 0.018 * S);
        const bracket = makeMesh(`pod_hinge_bracket_${tag}`, hingeBracketGeo, matFrame);
        bracket.position.set(hx, L.rimY - 0.028 * S, L.hingeZ - 0.012 * S);
        animGroup.add(barrel, bracket);

        const strutX = sgn * (L.lidW * 0.5 - 0.085 * S);
        buildTelescopingPiston(
            `canopy_strut_${tag}`,
            animGroup, [strutX, L.rimY - 0.055 * S, L.hingeZ + 0.22 * S],
            lidOff, [strutX, 0.14 * S, 0.24 * S],
            [0.014 * S, 0.009 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.012 * S, maxStrokeRatio: 1.95 }
        );
    }
    hingeBarrelGeo.dispose();
    hingeBracketGeo.dispose();

    // 8. Hero Asymmetric Life-Support & Oxygen Scrubber Pack (+X Head End, Clear of Lid Sweep)
    if (L.hasLifeSupportPack) {
        const packX = L.podW * 0.5 + 0.022 * S;
        const packY = L.footH + L.skirtH * 0.72;
        const packBracket = markNamedPart(makeMesh(
            'pod_lifesupport_bracket',
            makeRecessedPanel(0.068 * S, 0.36 * S, 0.52 * S, 0.022 * S, 0.036 * S, 0.010 * S, { upAxis: '+x' }),
            matFrame
        ));
        packBracket.position.set(packX, packY, -0.02 * S);
        animGroup.add(packBracket);

        const tankH = 0.44 * S;
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.85, 0], [L.rTank, 0.04 * S],
            [L.rTank, tankH - 0.08 * S], [L.rTank * 0.42, tankH - 0.02 * S],
            [L.rTank * 0.38, tankH], [0, tankH]
        ], 12);
        const valveGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.024 * S, 0.032 * S],
            [0.038 * S, 0.038 * S], [0.038 * S, 0.052 * S], [0, 0.052 * S]
        ], 10);
        const strapGeo = makeRoundedBox(L.rTank * 2.18, 0.028 * S, L.rTank * 2.18, 0.008 * S, 1, 2.5);

        for (const [idx, tz] of [-0.12 * S, 0.08 * S].entries()) {
            const tankX = packX + 0.072 * S;
            const tankBotY = L.footH + 0.04 * S;
            const tank = markNamedPart(makeMesh(`pod_o2_tank_${idx + 1}`, tankGeo, matTank));
            tank.position.set(tankX, tankBotY, tz);
            const valve = makeMesh(`pod_o2_valve_${idx + 1}`, valveGeo, matMetal);
            valve.position.set(tankX, tankBotY + tankH - 0.006 * S, tz);
            const strapLow = makeMesh(`pod_o2_strap_low_${idx + 1}`, strapGeo, matFrame);
            strapLow.position.set(tankX - 0.014 * S, tankBotY + 0.11 * S, tz);
            const strapHigh = makeMesh(`pod_o2_strap_high_${idx + 1}`, strapGeo, matFrame);
            strapHigh.position.set(tankX - 0.014 * S, tankBotY + 0.31 * S, tz);
            animGroup.add(tank, valve, strapLow, strapHigh);
        }
        tankGeo.dispose();
        valveGeo.dispose();
        strapGeo.dispose();

        // Manifold Umbilical Hose into Rear Chassis Intake
        const hoseGeo = makeTaperedTube([
            [packX + 0.072 * S, L.footH + 0.46 * S, -0.12 * S],
            [packX + 0.095 * S, L.footH + 0.48 * S, -0.32 * S],
            [L.podW * 0.46, L.footH + 0.26 * S, -L.podD * 0.48]
        ], 0.016 * S, 12, 8);
        animGroup.add(makeMesh('pod_o2_umbilical_hose', hoseGeo, matRubber));

        // Circular Pressure Gauge with Circular Canvas Decal
        const gaugeGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S], [L.rGauge * 0.90, 0.042 * S], [0, 0.042 * S]], 14);
        const gaugeMesh = markNamedPart(makeMesh('pod_o2_pressure_gauge', gaugeGeo, matMetal));
        gaugeMesh.rotation.x = Math.PI * 0.5;
        gaugeMesh.position.set(packX + 0.068 * S, L.footH + 0.46 * S, 0.17 * S);
        animGroup.add(gaugeMesh);
        gaugeGeo.dispose();
        mountSurfaceDecal('pod_o2_gauge_dial', gaugeMesh, matGaugeDecal, [L.rGauge * 1.68, L.rGauge * 1.68], {
            face: '+z', shape: 'circle', surfaceOffset: 0.004
        });

        // Compact Life-Support Status Beacon Mast
        const mastBase = makeMesh('pod_beacon_mast', makeRoundedBox(0.034 * S, 0.16 * S, 0.034 * S, 0.008 * S, 1, 2.5), matFrame);
        mastBase.position.set(packX + 0.025 * S, L.footH + 0.46 * S, -0.22 * S);
        const beaconLens = makeMesh('pod_beacon_lamp', makeRoundedBox(0.038 * S, 0.048 * S, 0.038 * S, 0.012 * S, 2, 2.2), matGlow, false);
        beaconLens.position.set(packX + 0.025 * S, L.footH + 0.56 * S, -0.22 * S);
        animGroup.add(mastBase, beaconLens);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [innerW * 0.36, L.mattressTopY + 0.02 * S, -innerD * 0.24], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', lidOff, [0, L.canopyH * 0.90, L.lidDepth * 0.24], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([skirtBody, bunkTub], { name: 'col_pod_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidOff, { name: 'col_pod_canopy', type: 'box', parentNode: lidOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}