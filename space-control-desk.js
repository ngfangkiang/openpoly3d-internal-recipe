// Asset: space_control_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (workstation_pro_rig) | Rig: hinge_mechanism
// Features: Ergonomic cockpit tabletop, prismatic keyboard tray, hinged override hatch, 512px telemetry screens

export const meta = {
    id: 'space_control_desk',
    name: 'Space Control Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'hinged_console_hood', 'surface_placement', 'telemetry_display'],
    sceneTags: ['space', 'scifi', 'control_desk', 'workstation', 'console', 'office', 'telemetry', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_navy', 'lunar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.75, step: 0.10 },
        monitorTier: { type: 'select', group: 'structure', default: 'triple_arc', options: ['single_wide', 'triple_arc'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Command Triple',
            values: { colorway: 'orbital_white', accentColor: '', widthSpan: 1.50, monitorTier: 'triple_arc', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Telemetry Pod',
            values: { colorway: 'deep_navy', accentColor: '', widthSpan: 1.25, monitorTier: 'single_wide', openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Mission Director Bay',
            values: { colorway: 'lunar_amber', accentColor: '', widthSpan: 1.75, monitorTier: 'triple_arc', openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Watch Orbit',
            values: { colorway: 'deep_navy', accentColor: '#00E5FF', widthSpan: 1.55, monitorTier: 'triple_arc', openAmount: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Single Console',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', widthSpan: 1.45, monitorTier: 'single_wide', openAmount: 0.3, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_command_chair', 'holographic_star_table', 'sci_fi_server_rack', 'astro_flight_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_navy', 'lunar_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.75, 1.50);
    const monitorTier = pick(options.monitorTier, ['single_wide', 'triple_arc'], 'triple_arc');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, monitorTier, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E5ECF2', trim: '#2E343E', frame: '#485362', chrome: '#C2CDD8', stripe: '#FF6D3B', glow: '#00E5FF', glass: '#7FD8F5' },
        deep_navy: { hull: '#2C394B', trim: '#1B222C', frame: '#3E4C5E', chrome: '#B8C4D0', stripe: '#E8A838', glow: '#00E5FF', glass: '#6BC5E8' },
        lunar_amber: { hull: '#D8D2C5', trim: '#2F333B', frame: '#4C525C', chrome: '#D4A24C', stripe: '#C93B4B', glow: '#FF9E2C', glass: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
    const isTriple = monitorTier === 'triple_arc';
    const deskW = widthSpan * S;
    const deskH = 0.76 * S;
    const deskD = 0.78 * S;
    const topThick = 0.060 * S;
    const pedestalW = 0.28 * S;
    const pedestalH = deskH - topThick;
    const pedestalD = 0.64 * S;
    const apronH = 0.125 * S;

    const L = strictLayout({
        S,
        deskW, deskH, deskD, topThick,
        pedestalW, pedestalH, pedestalD,
        pedestalX: deskW * 0.5 - pedestalW * 0.5 - 0.04 * S,
        apronH,
        apronY: deskH - topThick - apronH * 0.5 + 0.008 * S,
        drawerW: Math.min(0.54 * S, deskW - pedestalW * 2 - 0.16 * S),
        drawerH: 0.088 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S,
        riserW: deskW - 0.12 * S,
        riserH: 0.135 * S,
        riserD: 0.23 * S,
        riserZ: -deskD * 0.5 + 0.145 * S,
        monCenterW: (isTriple ? 0.54 : 0.78) * S,
        monCenterH: 0.32 * S,
        monCenterD: 0.044 * S,
        monCenterY: deskH + 0.135 * S + 0.27 * S,
        monSideW: 0.34 * S,
        monSideH: 0.25 * S,
        monSideD: 0.038 * S,
        hatchW: 0.24 * S,
        hatchH: 0.022 * S,
        hatchD: 0.16 * S,
        hatchX: deskW * 0.34,
        hatchZ: 0.06 * S,
        rButton: 0.024 * S,
        rDish: 0.085 * S,
        rBolt: 0.009 * S
    });

    const matHull = makeMat('mat_desk_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.35
    });
    const matTrim = makeMat('mat_desk_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'rubber', normalScale: 0.45
    });
    const matFrame = makeMat('mat_desk_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', normalScale: 0.3
    });
    const matChrome = makeMat('mat_desk_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matStripe = makeMat('mat_desk_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.52, metalness: 0.06
    });
    const matGlass = makeMat('mat_desk_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matAlert = makeMat('mat_desk_alert', 'emissive_core', {
        color: '#FF4B3E', roughness: 0.16, metalness: 0.05,
        emissive: '#FF4B3E', emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: '#FF4B3E', dayEmissiveIntensity: 0.32,
        nightEmissive: '#FF4B3E', nightEmissiveIntensity: 1.35
    });

    const matScreenMain = makeCanvasDecal('mat_screen_main', (ctx, w, h) => {
        ctx.fillStyle = '#071320';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.22)';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx.beginPath(); ctx.moveTo(gx, 24); ctx.lineTo(gx, h - 24); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 48) {
            ctx.beginPath(); ctx.moveTo(24, gy); ctx.lineTo(w - 24, gy); ctx.stroke();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.52, w * 0.34, h * 0.26, -0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#1C6EA4';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, h * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#7CEEFF';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(w * 0.77, h * 0.38, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('ORBITAL TELEMETRY // APOGEE 418 KM', 28, 42, w - 56);
        ctx.fillStyle = '#8CF0FF';
        ctx.font = '18px monospace';
        ctx.fillText('VEL 7.66 KM/S   INC 51.6 DEG   SYNC OK', 28, h - 24, w - 56);
    }, {
        width: 512, height: 288, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.42,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
    });

    const matScreenSideL = makeCanvasDecal('mat_screen_side_l', (ctx, w, h) => {
        ctx.fillStyle = '#091624';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('REACTOR & PWR', 18, 34, w - 36);
        const bars = [0.86, 0.72, 0.94, 0.64, 0.88];
        bars.forEach((v, i) => {
            const by = 58 + i * 36;
            ctx.fillStyle = '#142B42';
            ctx.fillRect(18, by, w - 36, 20);
            ctx.fillStyle = i === 3 ? '#FF9E2C' : '#00E5FF';
            ctx.fillRect(18, by, (w - 36) * v, 20);
        });
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.0 : 0.38,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.38,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.0
    });

    const matScreenSideR = makeCanvasDecal('mat_screen_side_r', (ctx, w, h) => {
        ctx.fillStyle = '#091624';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('COMMS RADAR', 18, 34, w - 36);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.45)';
        ctx.lineWidth = 2;
        for (const r of [26, 52, 78]) {
            ctx.beginPath(); ctx.arc(w * 0.5, h * 0.58, r, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.58);
        ctx.lineTo(w * 0.76, h * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath(); ctx.arc(w * 0.66, h * 0.46, 6, 0, Math.PI * 2); ctx.fill();
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.0 : 0.38,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.38,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.0
    });

    const matKeyMatrix = makeCanvasDecal('mat_key_matrix', (ctx, w, h) => {
        ctx.fillStyle = '#1A2029';
        ctx.fillRect(0, 0, w, h);
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 10; col++) {
                ctx.fillStyle = (row === 0 && col > 6) ? '#FF9E2C' : '#354152';
                ctx.fillRect(14 + col * 23, 18 + row * 24, 18, 17);
                ctx.fillStyle = '#00E5FF';
                ctx.fillRect(17 + col * 23, 21 + row * 24, 6, 3);
            }
        }
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.48, metalness: 0.12,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.65 : 0.18,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_hull) matByName.mat_desk_hull.color.set(p.hull);
        if (matByName.mat_desk_trim) matByName.mat_desk_trim.color.set(p.trim);
        if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
        if (matByName.mat_desk_chrome) matByName.mat_desk_chrome.color.set(p.chrome);
        if (matByName.mat_desk_stripe) matByName.mat_desk_stripe.color.set(p.stripe);
        if (matByName.mat_desk_glass) matByName.mat_desk_glass.color.set(p.glass);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.28);
            setNightEmissive(matByName.mat_desk_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Cockpit-Cutout Tabletop (Primary Massing)
    const hw = L.deskW * 0.5;
    const hd = L.deskD * 0.5;
    const cutW = L.deskW * 0.24;
    const cutD = 0.085 * S;
    const topPts = [
        [-hw + 0.05 * S, -hd],
        [hw - 0.05 * S, -hd],
        [hw, -hd + 0.06 * S],
        [hw, hd - 0.08 * S],
        [hw - 0.07 * S, hd],
        [cutW + 0.05 * S, hd],
        [cutW, hd - cutD],
        [-cutW, hd - cutD],
        [-cutW - 0.05 * S, hd],
        [-hw + 0.07 * S, hd],
        [-hw, hd - 0.08 * S],
        [-hw, -hd + 0.06 * S]
    ];
    const topGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topPts, L.topThick, 0.014 * S, {
        axis: 'y', cornerRadius: 0.025 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const topMesh = markNamedPart(makeMesh('desk_tabletop', topGeo, matHull));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const wristRest = makeMesh('desk_wrist_rest', makeRoundedBox(cutW * 1.85, 0.016 * S, 0.065 * S, 0.007 * S, 2, 2.5), matTrim);
    wristRest.position.set(0, L.deskH + 0.006 * S, hd - cutD - 0.055 * S);
    const deskPad = makeMesh('desk_work_pad', makeRoundedBox(L.deskW * 0.42, 0.007 * S, 0.30 * S, 0.003 * S, 1, 2.6), matTrim);
    deskPad.position.set(0, L.deskH + 0.0035 * S, 0.06 * S);
    animGroup.add(wristRest, deskPad);

    // 2. Twin Structural Pedestals + Recessed Side Bays + Continuous Under-Top Apron
    const footGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.046 * S, 0.016 * S], [0.032 * S, 0.032 * S], [0, 0.032 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pedestalX;
        const pedBody = markNamedPart(makeMesh(
            `desk_pedestal_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH - 0.024 * S, L.pedestalD, 0.024 * S, 2, smooth, 0.94)),
            matHull
        ));
        pedBody.position.set(px, 0.024 * S + (L.pedestalH - 0.024 * S) * 0.5, -0.02 * S);
        animGroup.add(pedBody);

        const sideBay = makeMesh(
            `desk_pedestal_bay_${tag}`,
            makeRecessedPanel(0.036 * S, L.pedestalH * 0.62, L.pedestalD * 0.66, 0.026 * S, 0.020 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        sideBay.position.set(px + sgn * (L.pedestalW * 0.5 - 0.004 * S), L.pedestalH * 0.50, -0.02 * S);
        animGroup.add(sideBay);

        const stripe = makeMesh(`desk_pedestal_stripe_${tag}`, makeRoundedBox(0.012 * S, 0.032 * S, L.pedestalD * 0.72, 0.004 * S, 1, 2.6), matStripe);
        stripe.position.set(px + sgn * (L.pedestalW * 0.5 + 0.002 * S), L.pedestalH * 0.84, -0.02 * S);
        animGroup.add(stripe);

        const frontVent = makeMesh(
            `desk_pedestal_vent_${tag}`,
            makeRecessedPanel(L.pedestalW * 0.68, L.pedestalH * 0.42, 0.032 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' }),
            matTrim
        );
        frontVent.position.set(px, L.pedestalH * 0.42, -0.02 * S + L.pedestalD * 0.5 - 0.004 * S);
        animGroup.add(frontVent);

        for (const sz of [-1, 1]) {
            const fz = -0.02 * S + sz * (L.pedestalD * 0.36);
            const foot = makeMesh(`desk_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(px, 0, fz);
            animGroup.add(foot);
        }

        makeStrutBetween(
            `desk_knee_brace_${tag}`,
            [px - sgn * (L.pedestalW * 0.42), L.pedestalH * 0.45, -L.deskD * 0.24],
            [px - sgn * (L.pedestalW * 0.42 + 0.16 * S), L.apronY - 0.01 * S, -L.deskD * 0.24],
            0.018 * S, matChrome, { parent: animGroup, embed: 0.018 * S }
        );
    }
    footGeo.dispose();

    // Continuous Structural Apron & Rear Service Bay (Back 3/4 Polish)
    const spanInnerW = L.deskW - L.pedestalW * 2 - 0.04 * S;
    const apronBeam = markNamedPart(makeMesh('desk_apron_beam', makeRoundedBox(spanInnerW + 0.08 * S, L.apronH, 0.14 * S, 0.012 * S, 2, 2.5), matFrame));
    apronBeam.position.set(0, L.apronY, -L.deskD * 0.28);
    animGroup.add(apronBeam);

    const rearPanel = markNamedPart(makeMesh(
        'desk_rear_service_bay',
        makeRecessedPanel(spanInnerW + 0.04 * S, L.pedestalH * 0.64, 0.046 * S, 0.032 * S, 0.022 * S, 0.007 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearPanel.position.set(0, L.pedestalH * 0.58, -L.deskD * 0.5 + 0.08 * S);
    animGroup.add(rearPanel);

    const cableTray = makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(spanInnerW * 0.78, 0.075 * S, 0.095 * S, 0.012 * S, 0.060 * S, 0.005 * S, { upAxis: '+y' }),
        matTrim
    );
    cableTray.position.set(0, L.apronY - 0.06 * S, -L.deskD * 0.5 + 0.14 * S);
    animGroup.add(cableTray);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`desk_rear_louver_${i + 1}`, makeRoundedBox(spanInnerW * 0.52, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5), matChrome);
        louver.position.set(0, L.pedestalH * 0.44 + i * 0.055 * S, -L.deskD * 0.5 + 0.062 * S);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`desk_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (spanInnerW * 0.44), L.pedestalH * 0.58 + sy * (L.pedestalH * 0.24), -L.deskD * 0.5 + 0.056 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const conduitPts = [
        [L.pedestalX * 0.45, L.deskH + L.riserH * 0.45, -L.deskD * 0.5 + 0.06 * S],
        [L.pedestalX * 0.65, L.deskH - 0.05 * S, -L.deskD * 0.5 + 0.03 * S],
        [L.pedestalX * 0.82, L.pedestalH * 0.52, -L.deskD * 0.5 + 0.05 * S],
        [L.pedestalX * 0.92, L.pedestalH * 0.28, -L.deskD * 0.5 + 0.08 * S]
    ];
    const conduit = makeMesh('desk_rear_conduit', makeTaperedTube(conduitPts, 0.018 * S, 16, 8), matTrim);
    animGroup.add(conduit);

    // 3. Sliding Keyboard & Datapad Tray (Prismatic Slide Joint)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronY + 0.008 * S, hd - cutD - 0.03 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'desk_drawer_tray',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('desk_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matHull);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('desk_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matChrome);
    drawerPull.position.set(0, 0, 0.024 * S);
    const kbSlab = makeMesh('desk_keyboard_unit', makeRoundedBox(L.drawerW * 0.76, 0.018 * S, L.drawerD * 0.44, 0.005 * S, 1, 2.5), matTrim);
    kbSlab.position.set(-0.02 * S, -L.drawerH * 0.08, -L.drawerD * 0.34);
    drawerOff.add(drawerBox, drawerFront, drawerPull, kbSlab);
    mountSurfaceDecal('decal_keyboard_keys', kbSlab, matKeyMatrix, [L.drawerW * 0.70, L.drawerD * 0.38], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: drawerOff
    });

    // 4. Hinged Security Override Console Bay (Right Wing, Hinge Mechanism)
    const bayRecess = markNamedPart(makeMesh(
        'desk_override_bay',
        makeRecessedPanel(L.hatchW, 0.036 * S, L.hatchD, 0.018 * S, 0.026 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    bayRecess.position.set(L.hatchX, L.deskH + 0.012 * S, L.hatchZ);
    animGroup.add(bayRecess);

    const launchBtnGeo = makeLatheProfile([[0, 0], [L.rButton, 0], [L.rButton * 0.92, 0.014 * S], [L.rButton * 0.65, 0.022 * S], [0, 0.024 * S]], 12);
    const launchBtn = makeMesh('desk_override_button', launchBtnGeo, matAlert);
    launchBtn.position.set(L.hatchX - 0.045 * S, L.deskH + 0.008 * S, L.hatchZ);
    animGroup.add(launchBtn);
    launchBtnGeo.dispose();

    for (let t = 0; t < 3; t++) {
        const sw = makeMesh(`desk_override_switch_${t + 1}`, makeRoundedBox(0.014 * S, 0.020 * S, 0.026 * S, 0.004 * S, 1, 2.5), matChrome);
        sw.position.set(L.hatchX + 0.025 * S + t * 0.028 * S, L.deskH + 0.016 * S, L.hatchZ);
        animGroup.add(sw);
    }

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.hatchX, L.deskH + 0.032 * S, L.hatchZ - L.hatchD * 0.5], {
        role: 'console_hatch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-72, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (72 * Math.PI / 180), 0, 0] });
    const lidFrame = markNamedPart(makeMesh(
        'desk_override_lid_frame',
        makeRecessedPanel(L.hatchW + 0.008 * S, L.hatchH, L.hatchD + 0.008 * S, 0.024 * S, L.hatchH * 0.65, 0.005 * S, { upAxis: '+y' }),
        matHull
    ));
    lidFrame.position.set(0, L.hatchH * 0.5, L.hatchD * 0.5);
    const lidGlass = makeMesh('desk_override_lid_glass', makeRoundedBox(L.hatchW - 0.042 * S, 0.008 * S, L.hatchD - 0.042 * S, 0.003 * S, 1, 2.5), matGlass, false);
    lidGlass.position.set(0, L.hatchH * 0.55, L.hatchD * 0.5);
    const lidTab = makeMesh('desk_override_lid_tab', makeRoundedBox(0.065 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5), matStripe);
    lidTab.position.set(0, L.hatchH * 0.45, L.hatchD + 0.008 * S);
    lidOff.add(lidFrame, lidGlass, lidTab);

    for (const sx of [-1, 1]) {
        const kn = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5), matChrome);
        kn.position.set(L.hatchX + sx * (L.hatchW * 0.34), L.deskH + 0.032 * S, L.hatchZ - L.hatchD * 0.5);
        animGroup.add(kn);
    }

    // 5. Left Wing Thruster Throttle Quadrant (Tactile Sci-Fi Storytelling)
    const thX = -L.deskW * 0.35;
    const thZ = 0.08 * S;
    const thBase = markNamedPart(makeMesh('desk_throttle_base', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.042 * S, 0.19 * S, 0.012 * S, 2, 2.5)), matFrame));
    thBase.position.set(thX, L.deskH + 0.020 * S, thZ);
    const thGrip = makeMesh('desk_throttle_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.046 * S, 0.010 * S, 2, 2.4)), matTrim);
    thGrip.position.set(thX, L.deskH + 0.115 * S, thZ - 0.025 * S);
    thGrip.rotation.x = -0.35;
    animGroup.add(thBase, thGrip);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`desk_throttle_arm_${sx > 0 ? 'l' : 'r'}`, [thX + sx * 0.038 * S, L.deskH + 0.035 * S, thZ + 0.015 * S], [thX + sx * 0.038 * S, L.deskH + 0.110 * S, thZ - 0.022 * S], 0.009 * S, matChrome, { parent: animGroup });
    }

    // 6. Rear Instrument Riser Bridge + Localized Status LED Bar
    const riserMesh = markNamedPart(makeMesh(
        'desk_riser_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.riserW, L.riserH, L.riserD, 0.018 * S, 2, smooth)),
        matHull
    ));
    riserMesh.position.set(0, L.deskH + L.riserH * 0.5 - 0.008 * S, L.riserZ);
    animGroup.add(riserMesh);

    const riserLed = makeMesh('desk_riser_status_strip', makeRoundedBox(L.riserW * 0.42, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.6), matGlow, false);
    riserLed.position.set(0, L.deskH + L.riserH * 0.72, L.riserZ + L.riserD * 0.5 + 0.002 * S);
    animGroup.add(riserLed);

    // 7. Primary Telemetry Monitor & Articulated Spine Mast
    const mastZ = L.riserZ - 0.02 * S;
    const mastBase = makeMesh('monitor_mast_base', makeRoundedBox(0.22 * S, 0.032 * S, 0.14 * S, 0.010 * S, 2, 2.5), matFrame);
    mastBase.position.set(0, L.deskH + L.riserH + 0.006 * S, mastZ);
    animGroup.add(mastBase);
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `monitor_mast_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.055 * S, L.deskH + L.riserH + 0.01 * S, mastZ],
            [sx * 0.045 * S, L.monCenterY, mastZ + 0.02 * S],
            0.018 * S, matChrome, { parent: animGroup, embed: 0.02 * S }
        );
    }

    const monMainGroup = makeGroup('monitor_center_assembly');
    monMainGroup.position.set(0, L.monCenterY, mastZ + 0.055 * S);
    monMainGroup.rotation.x = -0.08;
    const monMainHousing = markNamedPart(makeMesh(
        'monitor_center_housing',
        makeRecessedPanel(L.monCenterW, L.monCenterH, L.monCenterD, 0.022 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    ));
    const monMainBackPod = makeMesh('monitor_center_back_pod', makeRoundedBox(L.monCenterW * 0.56, L.monCenterH * 0.52, 0.028 * S, 0.009 * S, 2, 2.5), matHull);
    monMainBackPod.position.set(0, 0, -L.monCenterD * 0.5 - 0.008 * S);
    const monMainSensor = makeMesh('monitor_center_sensor', makeRoundedBox(0.11 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5), matTrim);
    monMainSensor.position.set(0, L.monCenterH * 0.5 + 0.009 * S, 0.006 * S);
    const monMainSensorLed = makeMesh('monitor_center_sensor_led', makeRoundedBox(0.028 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow, false);
    monMainSensorLed.position.set(0, L.monCenterH * 0.5 + 0.009 * S, 0.019 * S);
    monMainGroup.add(monMainHousing, monMainBackPod, monMainSensor, monMainSensorLed);
    animGroup.add(monMainGroup);

    mountSurfaceDecal('decal_monitor_center', monMainHousing, matScreenMain, [L.monCenterW - 0.050 * S, L.monCenterH - 0.050 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.0045, conformToSurface: 'auto', parent: monMainGroup
    });

    // 8. Optional Triple-Arc Wing Monitors + Asymmetric Comms Dish & Mic (Structure Knob)
    if (isTriple) {
        const wingOffsetX = L.monCenterW * 0.5 + L.monSideW * 0.48 + 0.032 * S;
        const wingOffsetZ = mastZ + 0.125 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wingG = makeGroup(`monitor_side_${tag}_assembly`);
            wingG.position.set(sgn * wingOffsetX, L.monCenterY - 0.015 * S, wingOffsetZ);
            wingG.rotation.set(-0.08, -sgn * 0.42, 0);

            const wingHousing = markNamedPart(makeMesh(
                `monitor_side_${tag}_housing`,
                makeRecessedPanel(L.monSideW, L.monSideH, L.monSideD, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
                matFrame
            ));
            const wingBack = makeMesh(`monitor_side_${tag}_back`, makeRoundedBox(L.monSideW * 0.58, L.monSideH * 0.48, 0.022 * S, 0.007 * S, 1, 2.5), matHull);
            wingBack.position.set(0, 0, -L.monSideD * 0.5 - 0.006 * S);
            wingG.add(wingHousing, wingBack);
            animGroup.add(wingG);

            mountSurfaceDecal(
                `decal_monitor_side_${tag}`,
                wingHousing,
                sgn > 0 ? matScreenSideL : matScreenSideR,
                [L.monSideW - 0.042 * S, L.monSideH - 0.042 * S],
                { face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.0045, conformToSurface: 'auto', parent: wingG }
            );

            makeStrutBetween(
                `monitor_wing_arm_${tag}`,
                [sgn * 0.055 * S, L.monCenterY - 0.02 * S, mastZ + 0.01 * S],
                [sgn * (wingOffsetX - 0.02 * S), L.monCenterY - 0.015 * S, wingOffsetZ - 0.025 * S],
                0.014 * S, matChrome, { parent: animGroup, embed: 0.018 * S }
            );
        }

        // Asymmetric Left Comms Transceiver Dish + Gooseneck Mic Boom
        const commX = -L.riserW * 0.44;
        const commZ = L.riserZ - 0.02 * S;
        const commBase = makeMesh('comms_transceiver_base', makeRoundedBox(0.08 * S, 0.045 * S, 0.08 * S, 0.010 * S, 2, 2.5), matFrame);
        commBase.position.set(commX, L.deskH + L.riserH + 0.014 * S, commZ);
        animGroup.add(commBase);

        makeStrutBetween('comms_mast_pole', [commX, L.deskH + L.riserH + 0.02 * S, commZ], [commX - 0.02 * S, L.deskH + L.riserH + 0.34 * S, commZ - 0.03 * S], 0.011 * S, matChrome, { parent: animGroup });

        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.25, 0.004 * S], [L.rDish * 0.72, 0.018 * S],
            [L.rDish, 0.042 * S], [L.rDish * 0.92, 0.046 * S], [L.rDish * 0.65, 0.024 * S],
            [0, 0.010 * S]
        ], 16);
        const dishMesh = markNamedPart(makeMesh('comms_dish', dishGeo, matHull));
        dishMesh.position.set(commX - 0.02 * S, L.deskH + L.riserH + 0.34 * S, commZ - 0.03 * S);
        dishMesh.rotation.set(0.65, 0.35, 0.22);
        const dishTip = makeMesh('comms_dish_beacon', new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
        dishTip.position.set(commX - 0.005 * S, L.deskH + L.riserH + 0.365 * S, commZ + 0.005 * S);
        animGroup.add(dishMesh, dishTip);
        dishGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOff, [0, L.hatchH, L.hatchD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [0, L.deskH + L.riserH, L.riserZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cup_slot', animGroup, [L.deskW * 0.36, L.deskH, 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([topMesh, apronBeam, rearPanel], { name: 'col_desk_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(monMainGroup, { name: 'col_desk_monitors', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}